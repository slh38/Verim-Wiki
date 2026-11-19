using Dapper;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Fatura;

/// <summary>
/// Fatura modülünün bütün SQL'i (yalnız SELECT, SQL 2014 uyumlu). Kurallar: docs/api/fatura.md.
/// - Genel toplam: borç yönlü türlerde NETBORC, diğerlerinde NETALACAK (= ARATOPLAM + KDV); TL karşılığı TLBORC/TLALACAK.
/// - İptal faturalar varsayılan olarak hariç.
/// - Yetki: kullanıcı yalnız "{ISLEMKODU}Izleme" yetkisi olan fatura türlerini görür (Verim kuralı).
/// </summary>
public sealed class FaturaSorgulari(Veritabani db)
{
    public const int AzamiBoyut = 500;

    public static readonly string[] Turler =
        ["FT_Satis", "FT_Alis", "FT_SatisIade", "FT_AlisIade", "FT_SatisIK", "FT_AlisIK", "FT_Ihracat", "FT_Mustahsil", "FT_VerilenFF", "FT_AlinanFF"];
    private const string BorcYonlu = "('FT_Satis','FT_SatisIK','FT_Ihracat','FT_AlisIade','FT_VerilenFF')";
    private const string SatisTurleri = "('FT_Satis','FT_SatisIK','FT_Ihracat')";
    private const string AlisTurleri = "('FT_Alis','FT_AlisIK','FT_Mustahsil')";

    /// <summary>UUID'li ama senaryosu boş faturalar (547, CNB, BH9 serileri; büyük olasılıkla pazar yerinin kestiği) ayrı sınıf.</summary>
    private const string EBelgeSinifi = "CASE WHEN f.UUID IS NULL THEN 'e-Belgesiz' WHEN f.EFaturaSenaryo LIKE 'EAr%' THEN 'e-Arşiv' WHEN COALESCE(f.EFaturaSenaryo, '') = '' THEN 'Senaryosuz (UUID var)' ELSE 'e-Fatura' END";
    private const string Doviz = "CASE WHEN f.PARABIRIMI IS NULL OR f.PARABIRIMI IN ('', 'TL', 'TRY') THEN 'TL' ELSE f.PARABIRIMI END";
    private const string Kur = "CASE WHEN f.PARABIRIMI IS NULL OR f.PARABIRIMI IN ('', 'TL', 'TRY') THEN 1 ELSE COALESCE(NULLIF(f.ISLEMKURU, 0), 1) END";
    private const string Genel = $"CASE WHEN f.ISLEMKODU IN {BorcYonlu} THEN COALESCE(f.NETBORC, 0) ELSE COALESCE(f.NETALACAK, 0) END";
    private const string GenelTL = $"CASE WHEN f.ISLEMKODU IN {BorcYonlu} THEN COALESCE(f.TLBORC, 0) ELSE COALESCE(f.TLALACAK, 0) END";
    private const string AraTL = $"COALESCE(f.ARATOPLAM, 0) * {Kur}";
    private const string KdvTL = $"COALESCE(f.KDV, 0) * {Kur}";

    private const string Secim = $"""
        SELECT f.Fatura_ID AS Id, f.TARIH AS Tarih, f.VADESI AS Vade, f.FATURANO AS No, f.BELGENO AS BelgeNo, f.ISLEMKODU AS Tur,
               f.CariKart_FID AS CariId, f.HESAPKODU AS CariKod, f.HESAPADI AS CariAd, f.OZELKOD AS Kanal, f.KAPATMA AS Odeme,
               sb.SubeAdi AS Sube, pl.KISAADI AS Plasiyer, {Doviz} AS Doviz,
               COALESCE(f.ARATOPLAM, 0) AS AraToplam, COALESCE(f.INDIRIM, 0) AS Iskonto, COALESCE(f.KDV, 0) AS Kdv,
               {Genel} AS GenelToplam, {GenelTL} AS GenelToplamTL,
               CAST(COALESCE(f.Iptal, 0) AS bit) AS Iptal, CAST(CASE WHEN f.UUID IS NOT NULL THEN 1 ELSE 0 END AS bit) AS EBelge,
               f.EFaturaSenaryo AS Senaryo, f.EFaturaDurumu AS EDurum
        FROM FATURA f
        LEFT JOIN SUBE sb ON sb.Sube_ID = f.Sube_FID
        LEFT JOIN PLASIYER pl ON pl.Plasiyer_ID = f.Plasiyer_FID
        """;

    private static string? Bos(string? s) => string.IsNullOrWhiteSpace(s) ? null : s.Trim();
    private static string Like(string s) => s.Replace("[", "[[]").Replace("%", "[%]").Replace("_", "[_]");

    /// <summary>Kullanıcının izleyebildiği türler; hiç yoksa 403.</summary>
    public static string[] IzinliTurler(Oturum o)
    {
        var t = Turler.Where(k => o.Yetki.Var(k + "Izleme")).ToArray();
        return t.Length > 0 ? t : throw new YetkiHatasi("FT_SatisIzleme");
    }

    private static (DateTime Bas, DateTime Bit) Donem(int yil, DateTime? bas, DateTime? bit)
    {
        var b = bas ?? new DateTime(yil, 1, 1);
        var e = bit ?? new DateTime(yil + 1, 1, 1);
        return e > b ? (b, e) : throw new IstekHatasi("bit, bas'tan sonra olmalı.");
    }

    /// <summary>Ortak süzgeç: dönem, izinli türler, şube yetkisi.</summary>
    private static (List<string> W, DynamicParameters P) Taban(Oturum o, DateTime b, DateTime e, string[] turler)
    {
        var w = new List<string> { "f.TARIH >= @bas", "f.TARIH < @bit", "f.ISLEMKODU IN @turler" };
        var p = new DynamicParameters(new { bas = b, bit = e, turler });
        if (o.Yetki.Subeler is not null) { w.Add("f.Sube_FID IN @subeler"); p.Add("subeler", o.Yetki.Subeler); }
        return (w, p);
    }

    // ---------- liste ----------

    public async Task<FaturaListesi> Liste(Oturum o, int yil, FaturaSuzgeci s, CancellationToken ct)
    {
        var izinli = IzinliTurler(o);
        var turler = (Bos(s.Tur)) switch
        {
            null => izinli,
            "satis" => izinli.Where(t => t is "FT_Satis" or "FT_SatisIK" or "FT_Ihracat").ToArray(),
            "alis" => izinli.Where(t => t is "FT_Alis" or "FT_AlisIK" or "FT_Mustahsil").ToArray(),
            "iade" => izinli.Where(t => t is "FT_SatisIade" or "FT_AlisIade").ToArray(),
            var k when Turler.Contains(k) => izinli.Contains(k) ? [k] : throw new YetkiHatasi(k + "Izleme"),
            _ => throw new IstekHatasi("tur: satis | alis | iade ya da işlem kodu (FT_Satis…)."),
        };
        if (turler.Length == 0) turler = ["-"];
        var (b, e) = Donem(yil, s.Bas, s.Bit);
        var sayfa = Math.Max(1, s.Sayfa);
        var boyut = s.Boyut is < 1 or > AzamiBoyut ? throw new IstekHatasi($"boyut 1–{AzamiBoyut} arası olmalı.") : s.Boyut;
        var (w, p) = Taban(o, b, e, turler);
        p.Add("atla", (sayfa - 1) * boyut); p.Add("boyut", boyut);

        switch (Bos(s.Iptal) ?? "haric")
        {
            case "haric": w.Add("COALESCE(f.Iptal, 0) = 0"); break;
            case "yalniz": w.Add("f.Iptal = 1"); break;
            case "dahil": break;
            default: throw new IstekHatasi("iptal: haric | dahil | yalniz.");
        }
        switch (Bos(s.Ebelge))
        {
            case null: break;
            case "earsiv": w.Add("f.UUID IS NOT NULL AND f.EFaturaSenaryo LIKE 'EAr%'"); break;
            case "efatura": w.Add("f.UUID IS NOT NULL AND COALESCE(f.EFaturaSenaryo, '') <> '' AND f.EFaturaSenaryo NOT LIKE 'EAr%'"); break;
            case "senaryosuz": w.Add("f.UUID IS NOT NULL AND COALESCE(f.EFaturaSenaryo, '') = ''"); break;
            case "var": w.Add("f.UUID IS NOT NULL"); break;
            case "yok": w.Add("f.UUID IS NULL"); break;
            default: throw new IstekHatasi("ebelge: efatura | earsiv | senaryosuz | var | yok.");
        }
        if (Bos(s.Durum) is { } du) { w.Add("f.EFaturaDurumu = @durum"); p.Add("durum", Veritabani.Ansi(du, 50)); }
        if (Bos(s.Kanal) is { } ka) { w.Add(ka == "-" ? "COALESCE(f.OZELKOD, '') = ''" : "f.OZELKOD = @kanal"); p.Add("kanal", Veritabani.Ansi(ka, 50)); }
        if (Bos(s.Odeme) is { } od) { w.Add(od == "-" ? "COALESCE(f.KAPATMA, '') = ''" : "f.KAPATMA = @odeme"); p.Add("odeme", Veritabani.Ansi(od, 50)); }
        if (s.Sube is not null) { w.Add("f.Sube_FID = @sube"); p.Add("sube", s.Sube); }
        if (s.Cari is not null) { w.Add("f.CariKart_FID = @cari"); p.Add("cari", s.Cari); }
        if (Bos(s.Ara) is { } ara)
        {
            w.Add("(f.FATURANO LIKE @araBas OR f.BELGENO = @ara OR f.HESAPKODU LIKE @araBas OR f.HESAPADI LIKE @araIc OR f.ACIKLAMA = @ara)");
            p.Add("ara", Veritabani.Ansi(ara, 100));
            p.Add("araBas", Veritabani.Ansi(Like(ara) + "%", 40));
            p.Add("araIc", Veritabani.Ansi("%" + Like(ara) + "%", 120));
        }
        var sira = (Bos(s.Siralama) ?? "tarih") switch
        {
            "tarih" => "f.TARIH DESC, f.Fatura_ID DESC",
            "tutar" => $"{GenelTL} DESC",
            _ => throw new IstekHatasi("siralama: tarih | tutar."),
        };
        var kosul = string.Join("\n  AND ", w);
        var sql = $"""
            {Secim}
            WHERE {kosul}
            ORDER BY {sira}
            OFFSET @atla ROWS FETCH NEXT @boyut ROWS ONLY;

            SELECT COUNT(*) AS Adet, SUM({AraTL}) AS AraToplamTL, SUM({KdvTL}) AS KdvTL, SUM({GenelTL}) AS GenelToplamTL
            FROM FATURA f WHERE {kosul};
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var satirlar = (await g.ReadAsync<FaturaSatiri>()).AsList();
            var t = await g.ReadFirstAsync<Toplamlar>();
            return new FaturaListesi(satirlar, t.Adet, sayfa, boyut, t, izinli,
                "Genel toplam KDV dahil; toplamlar TL (dövizli faturalar işlem kuruyla). Satış ile iadeler ayrı türdür, toplamda işaretsiz toplanır; net için türe göre süzün.");
        }, ct: ct);
    }

    // ---------- ayrıntı ----------

    public async Task<FaturaAyrintisi> Ayrinti(Oturum o, int id, CancellationToken ct)
    {
        var izinli = IzinliTurler(o);
        var p = new DynamicParameters(new { id, turler = izinli });
        var subeSuz = "";
        if (o.Yetki.Subeler is not null) { subeSuz = " AND f.Sube_FID IN @subeler"; p.Add("subeler", o.Yetki.Subeler); }
        var sql = $"""
            {Secim}
            WHERE f.Fatura_ID = @id AND f.ISLEMKODU IN @turler{subeSuz};

            SELECT d.SATIR AS Sira, d.StokKart_FID AS StokId, COALESCE(s.STOKKODU, d.KODU) AS Kod,
                   COALESCE(s.STOKADI, d.ACIKLAMA) AS Ad, NULLIF(d.EKACIKLAMA, '') AS Varyant,
                   COALESCE(d.MIKTARI, 0) AS Miktar, d.BIRIMI AS Birim, d.BIRIMFIYAT AS BirimFiyat, d.IND AS IskontoYuzde,
                   COALESCE(d.INDTL, 0) AS Iskonto, d.KDV AS KdvOrani, COALESCE(d.KdvEderiTL, 0) AS Kdv,
                   COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM - COALESCE(d.INDTL, 0), 0) AS Tutar, dp.DEPOADI AS Depo,
                   CAST(CASE WHEN COALESCE(d.StokKart_FID, 0) <= 0 THEN 1 ELSE 0 END AS bit) AS Hizmet
            FROM FATURADT d
            LEFT JOIN STOKKART s ON s.StokKart_ID = d.StokKart_FID
            LEFT JOIN DEPOLAR dp ON dp.Depolar_ID = d.Depolar_FID
            WHERE d.Fatura_FID = @id
            ORDER BY d.SATIR, d.FaturaDT_ID;

            SELECT f.UUID AS Uuid, f.EFaturaSenaryo AS Senaryo, f.EFaturaTipi AS Tipi, f.EFaturaTuru AS Profil, f.EFaturaDurumu AS Durum,
                   CASE WHEN f.EFaturaDurumu IN ('Reddedildi', 'Gönderilemedi') THEN f.EFaturaAltDurumu END AS Mesaj,
                   f.ACIKLAMA AS Aciklama
            FROM FATURA f WHERE f.Fatura_ID = @id;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var baslik = await g.ReadFirstOrDefaultAsync<FaturaSatiri>() ?? throw new BulunamadiHatasi($"Fatura {id} bulunamadı.");
            var kalemler = (await g.ReadAsync<FaturaKalemi>()).AsList();
            var eb = await g.ReadFirstAsync<(string? Uuid, string? Senaryo, string? Tipi, string? Profil, string? Durum, string? Mesaj, string? Aciklama)>();
            var ebelge = eb.Uuid is null && eb.Durum is null ? null
                : new EBelgeBilgisi { Uuid = eb.Uuid, Senaryo = eb.Senaryo, Tipi = eb.Tipi, Profil = eb.Profil, Durum = eb.Durum, Mesaj = eb.Mesaj };
            return new FaturaAyrintisi(baslik, kalemler, ebelge, eb.Aciklama, kalemler.Sum(k => k.Tutar), kalemler.Sum(k => k.Kdv));
        }, ct: ct);
    }

    // ---------- özet ----------

    public async Task<FaturaOzeti> Ozet(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var izinli = IzinliTurler(o);
        var (b, e) = Donem(yil, bas, bit);
        var (w, p) = Taban(o, b, e, izinli);
        p.Add("yb", new DateTime(yil, 1, 1)); p.Add("ys", new DateTime(yil + 1, 1, 1));
        var kosul = string.Join(" AND ", w);
        var gecerli = $"{kosul} AND COALESCE(f.Iptal, 0) = 0";
        var yilKosul = kosul.Replace("f.TARIH >= @bas AND f.TARIH < @bit", "f.TARIH >= @yb AND f.TARIH < @ys") + " AND COALESCE(f.Iptal, 0) = 0";
        var sql = $"""
            SELECT f.ISLEMKODU AS Tur, COUNT(*) AS Adet, SUM({AraTL}) AS AraToplamTL, SUM({KdvTL}) AS KdvTL, SUM({GenelTL}) AS GenelToplamTL
            FROM FATURA f WHERE {gecerli} GROUP BY f.ISLEMKODU ORDER BY SUM({GenelTL}) DESC;

            SELECT CONVERT(char(7), f.TARIH, 120) AS Ay,
                   SUM(CASE WHEN f.ISLEMKODU IN {SatisTurleri} THEN {AraTL} ELSE 0 END) AS Satis,
                   SUM(CASE WHEN f.ISLEMKODU IN {AlisTurleri} THEN {AraTL} ELSE 0 END) AS Alis,
                   SUM(CASE WHEN f.ISLEMKODU = 'FT_SatisIade' THEN {AraTL} ELSE 0 END) AS SatisIade,
                   SUM(CASE WHEN f.ISLEMKODU = 'FT_AlisIade' THEN {AraTL} ELSE 0 END) AS AlisIade
            FROM FATURA f WHERE {yilKosul}
            GROUP BY CONVERT(char(7), f.TARIH, 120) ORDER BY Ay;

            SELECT COALESCE(NULLIF(f.OZELKOD, ''), '(kanalsız)') AS Ad, COUNT(*) AS Adet, SUM({AraTL}) AS Tutar
            FROM FATURA f WHERE {gecerli} AND f.ISLEMKODU IN {SatisTurleri}
            GROUP BY COALESCE(NULLIF(f.OZELKOD, ''), '(kanalsız)') ORDER BY Tutar DESC;

            SELECT COALESCE(NULLIF(f.KAPATMA, ''), '(belirtilmemiş)') AS Ad, COUNT(*) AS Adet, SUM({GenelTL}) AS Tutar
            FROM FATURA f WHERE {gecerli} AND f.ISLEMKODU IN {SatisTurleri}
            GROUP BY COALESCE(NULLIF(f.KAPATMA, ''), '(belirtilmemiş)') ORDER BY Tutar DESC;

            SELECT COALESCE(sb.SubeAdi, '(şubesiz)') AS Ad, COUNT(*) AS Adet, SUM({AraTL}) AS Tutar
            FROM FATURA f LEFT JOIN SUBE sb ON sb.Sube_ID = f.Sube_FID
            WHERE {gecerli} AND f.ISLEMKODU IN {SatisTurleri}
            GROUP BY COALESCE(sb.SubeAdi, '(şubesiz)') ORDER BY Tutar DESC;

            SELECT {EBelgeSinifi} AS Ad,
                   COUNT(*) AS Adet, SUM({GenelTL}) AS Tutar
            FROM FATURA f WHERE {gecerli} AND f.ISLEMKODU IN {SatisTurleri}
            GROUP BY {EBelgeSinifi}
            ORDER BY Adet DESC;

            SELECT 'İptal' AS Ad, COUNT(*) AS Adet, COALESCE(SUM({GenelTL}), 0) AS Tutar FROM FATURA f WHERE {kosul} AND f.Iptal = 1;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g => new FaturaOzeti(b, e,
            (await g.ReadAsync<TurOzeti>()).AsList(), (await g.ReadAsync<AyOzeti>()).AsList(),
            (await g.ReadAsync<DagilimSatiri>()).AsList(), (await g.ReadAsync<DagilimSatiri>()).AsList(),
            (await g.ReadAsync<DagilimSatiri>()).AsList(), (await g.ReadAsync<DagilimSatiri>()).AsList(),
            await g.ReadFirstAsync<DagilimSatiri>(),
            "Tutarlar TL. Aylık trend, kanal ve şube KDV hariç (ara toplam); ödeme şekli ve e-belge KDV dahil (genel toplam). İptal faturalar hariç."), ct: ct);
    }

    // ---------- KDV ----------

    public async Task<KdvRaporu> Kdv(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var izinli = IzinliTurler(o);
        var (b, e) = Donem(yil, bas, bit);
        var (w, p) = Taban(o, b, e, izinli);
        var kosul = string.Join(" AND ", w) + " AND COALESCE(f.Iptal, 0) = 0";
        const string yon = """
            CASE WHEN f.ISLEMKODU IN ('FT_Satis','FT_SatisIK','FT_Ihracat','FT_SatisIade','FT_VerilenFF') THEN 'satis' ELSE 'alis' END
            """;
        const string isaret = "CASE WHEN f.ISLEMKODU IN ('FT_SatisIade','FT_AlisIade') THEN -1 ELSE 1 END";
        var sql = $"""
            SELECT {yon} AS Yon, d.KDV AS Oran,
                   SUM({isaret} * COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM - COALESCE(d.INDTL, 0), 0)) AS Matrah,
                   SUM({isaret} * COALESCE(d.KdvEderiTL, 0)) AS Kdv, COUNT(*) AS Satir
            FROM FATURADT d JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
            WHERE {kosul}
            GROUP BY {yon}, d.KDV
            ORDER BY Yon DESC, Oran;

            SELECT SUM(CASE WHEN {yon} = 'satis' THEN {isaret} * {KdvTL} ELSE 0 END) AS Satis,
                   SUM(CASE WHEN {yon} = 'alis' THEN {isaret} * {KdvTL} ELSE 0 END) AS Alis
            FROM FATURA f WHERE {kosul};
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var satirlar = (await g.ReadAsync<KdvSatiri>()).AsList();
            var bs = await g.ReadFirstAsync<(decimal? Satis, decimal? Alis)>();
            var h = satirlar.Where(x => x.Yon == "satis").Sum(x => x.Kdv);
            var i = satirlar.Where(x => x.Yon == "alis").Sum(x => x.Kdv);
            return new KdvRaporu(b, e, satirlar, h, i, h - i, bs.Satis ?? 0, bs.Alis ?? 0,
                "Ön kontrol içindir, resmi beyanname değildir: yalnız fatura satırları (iadeler düşülmüş, iptaller hariç). Masraf/fiş KDV'si, tevkifat ve devreden KDV dahil değildir.");
        }, ct: ct);
    }

    // ---------- başlık ↔ satır tutarlılığı ----------

    public async Task<TutarsizlikRaporu> Tutarsizlar(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var izinli = IzinliTurler(o);
        var (b, e) = Donem(yil, bas, bit);
        var (w, p) = Taban(o, b, e, izinli);
        var kosul = string.Join(" AND ", w) + " AND COALESCE(f.Iptal, 0) = 0";
        var sql = $"""
            WITH t AS (
                SELECT f.Fatura_ID AS Id, f.TARIH AS Tarih, f.FATURANO AS No, f.ISLEMKODU AS Tur, f.HESAPADI AS CariAd, {Doviz} AS Doviz,
                       {AraTL} AS BaslikAraToplamTL, l.E AS SatirToplamiTL, {AraTL} - l.E AS Fark, l.N AS Satir
                FROM FATURA f
                CROSS APPLY (SELECT COALESCE(SUM(COALESCE(d.SatirEderiTL, 0)), 0) AS E, COUNT(*) AS N FROM FATURADT d WHERE d.Fatura_FID = f.Fatura_ID) l
                WHERE {kosul})
            SELECT COUNT(*) AS Adet, COALESCE(SUM(Fark), 0) AS ToplamFark FROM t WHERE ABS(Fark) >= 1;

            WITH t AS (
                SELECT f.Fatura_ID AS Id, f.TARIH AS Tarih, f.FATURANO AS No, f.ISLEMKODU AS Tur, f.HESAPADI AS CariAd, {Doviz} AS Doviz,
                       {AraTL} AS BaslikAraToplamTL, l.E AS SatirToplamiTL, {AraTL} - l.E AS Fark, l.N AS Satir
                FROM FATURA f
                CROSS APPLY (SELECT COALESCE(SUM(COALESCE(d.SatirEderiTL, 0)), 0) AS E, COUNT(*) AS N FROM FATURADT d WHERE d.Fatura_FID = f.Fatura_ID) l
                WHERE {kosul})
            SELECT TOP 500 * FROM t WHERE ABS(Fark) >= 1 ORDER BY ABS(Fark) DESC;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var ozet = await g.ReadFirstAsync<(int Adet, decimal ToplamFark)>();
            var liste = (await g.ReadAsync<TutarsizFatura>()).AsList();
            return new TutarsizlikRaporu(b, e, ozet.Adet, ozet.ToplamFark, liste,
                "Başlık ara toplamı (TL'ye çevrilmiş) ile satırların TL toplamı arasında 1 TL'den büyük fark. Cari bakiyesine başlıktaki tutar yansır; fark genellikle satırlara dağıtılmamış dip iskonto ya da elle düzeltilmiş başlıktır. En büyük 500 fark listelenir.");
        }, ct: ct);
    }

    // ---------- e-belge takibi ----------

    public async Task<EBelgeRaporu> EBelge(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var izinli = IzinliTurler(o);
        var (b, e) = Donem(yil, bas, bit);
        var (w, p) = Taban(o, b, e, izinli);
        var kosul = string.Join(" AND ", w) + " AND COALESCE(f.Iptal, 0) = 0";
        var sql = $"""
            SELECT {EBelgeSinifi} AS Senaryo,
                   COALESCE(NULLIF(f.EFaturaDurumu, ''), '(durum yok)') AS Durum, COUNT(*) AS Adet, SUM({GenelTL}) AS Tutar
            FROM FATURA f WHERE {kosul} AND f.ISLEMKODU IN {SatisTurleri}
            GROUP BY {EBelgeSinifi},
                     COALESCE(NULLIF(f.EFaturaDurumu, ''), '(durum yok)')
            ORDER BY Adet DESC;

            {Secim}
            WHERE {kosul} AND f.EFaturaDurumu IN ('Reddedildi', 'Gönderilemedi', 'Onay Bekliyor', 'Cevap Verilmedi')
            ORDER BY f.TARIH DESC;

            SELECT COALESCE(NULLIF(LEFT(f.FATURANO, 3), ''), '(numarasız)') AS Seri, COUNT(*) AS Adet, SUM({GenelTL}) AS Tutar
            FROM FATURA f WHERE {kosul} AND f.ISLEMKODU IN {SatisTurleri} AND f.UUID IS NULL
            GROUP BY COALESCE(NULLIF(LEFT(f.FATURANO, 3), ''), '(numarasız)') ORDER BY Adet DESC;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g => new EBelgeRaporu(b, e,
            (await g.ReadAsync<EBelgeDurumu>()).AsList(), (await g.ReadAsync<FaturaSatiri>()).AsList(), (await g.ReadAsync<SeriOzeti>()).AsList(),
            "Durumlar yalnız gönderim anında sorgulanıyor; 'Kuyrukta' sonradan güncellenmemiş durumdur, hata değildir. Seri = fatura numarasının ilk 3 karakteri."), ct: ct);
    }
}
