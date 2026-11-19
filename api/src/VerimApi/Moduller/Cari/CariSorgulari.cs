using Dapper;
using Microsoft.Extensions.Caching.Memory;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Cari;

/// <summary>
/// Cari modülünün bütün SQL'i (yalnız SELECT, SQL 2014 uyumlu). Kurallar: docs/api/cari.md.
/// - Hareketler Verim'in CARIEXTR / FN$CariHesapExtresi kuralıyla 7 kaynaktan; kasa, banka ve POS'ta borç/alacak ters.
/// - Tutarlar cari dövizinde (DOVIZBORC/DOVIZALACAK). Kart bakiyesi CARIKART.BORC − ALACAK (= hareket toplamı, doğrulandı).
/// - Vade analizi FN$CariValor kuralı: toplam alacak, vadesi en eski borçtan başlayarak düşülür (FIFO).
/// - Kişisel veri (TC, telefon, adres, e-posta) hiçbir sorguda seçilmez.
/// </summary>
public sealed class CariSorgulari(Veritabani db, IMemoryCache onbellek)
{
    public const int AzamiBoyut = 500;
    private const string SatisKodlari = "('FT_Satis','FT_SatisIK','FT_Ihracat','FT_SatisIade')";

    /// <summary>Ekstre kaynağı: (CariKart_FID, Kaynak, BelgeId, Tarih, Vade, BelgeNo, IslemKodu, Aciklama, Borc, Alacak).</summary>
    private static string Hareketler(string kosul)
    {
        const string vade = "CASE WHEN VADESI IS NULL OR VADESI < '19010101' THEN TARIH ELSE VADESI END";
        return $"""
            SELECT CariKart_FID, 'FATURA' AS Kaynak, Fatura_ID AS BelgeId, TARIH AS Tarih, {vade} AS Vade,
                   COALESCE(NULLIF(FATURANO, ''), BELGENO) AS BelgeNo, ISLEMKODU AS IslemKodu, ACIKLAMA AS Aciklama,
                   COALESCE(DOVIZBORC, 0) AS Borc, COALESCE(DOVIZALACAK, 0) AS Alacak FROM FATURA WHERE {kosul}
            UNION ALL SELECT CariKart_FID, 'DEKONT', DekontIsl_ID, TARIH, {vade}, COALESCE(NULLIF(SERINO, ''), BELGENO), ISLEMKODU, ACIKLAMA,
                   COALESCE(DOVIZBORC, 0), COALESCE(DOVIZALACAK, 0) FROM DEKONTISL WHERE {kosul}
            UNION ALL SELECT CariKart_FID, 'KASA', KasaIslem_ID, TARIH, TARIH, COALESCE(NULLIF(SERINO, ''), BELGENO), ISLEMKODU, ACIKLAMA,
                   COALESCE(DOVIZALACAK, 0), COALESCE(DOVIZBORC, 0) FROM KASAISLEM WHERE {kosul}
            UNION ALL SELECT CariKart_FID, 'CEK', CekBordro_ID, TARIHI, CASE WHEN ORTALAMAVADE IS NULL OR ORTALAMAVADE < '19010101' THEN TARIHI ELSE ORTALAMAVADE END,
                   COALESCE(NULLIF(SERINO, ''), BELGENO), ISLEMKODU, ACIKLAMA, COALESCE(DOVIZBORC, 0), COALESCE(DOVIZALACAK, 0) FROM CEKBORDRO WHERE {kosul}
            UNION ALL SELECT CariKart_FID, 'BANKA', BankaIslem_ID, TARIH, TARIH, COALESCE(NULLIF(SERINO, ''), BELGENO), ISLEMKODU, ACIKLAMA,
                   COALESCE(DOVIZALACAK, 0), COALESCE(DOVIZBORC, 0) FROM BANKAISLEM WHERE {kosul}
            UNION ALL SELECT CariKart_FID, 'TAKSIT', TaksitPlani_ID, TARIH, {vade}, COALESCE(NULLIF(SERINO, ''), BELGENO), ISLEMKODU, ACIKLAMA,
                   COALESCE(DOVIZBORC, 0), COALESCE(DOVIZALACAK, 0) FROM TAKSITPLANI WHERE {kosul}
            UNION ALL SELECT CariKart_FID, 'POS', Postahsil_ID, TARIH, TARIH, COALESCE(NULLIF(SERINO, ''), BELGENO), ISLEMKODU, ACIKLAMA,
                   COALESCE(DOVIZALACAK, 0), COALESCE(DOVIZBORC, 0) FROM POSTAHSIL WHERE {kosul}
            """;
    }

    private const string Doviz = "CASE WHEN c.CARIDOVIZI IS NULL OR c.CARIDOVIZI IN ('', 'TL', 'TRY') THEN 'TL' ELSE c.CARIDOVIZI END";
    private const string Bakiye = "(COALESCE(c.BORC, 0) - COALESCE(c.ALACAK, 0))";

    private static string? Bos(string? s) => string.IsNullOrWhiteSpace(s) ? null : s.Trim();
    private static string Like(string s) => s.Replace("[", "[[]").Replace("%", "[%]").Replace("_", "[_]");
    private static int Boyut(int b) => b is < 1 or > AzamiBoyut ? throw new IstekHatasi($"boyut 1–{AzamiBoyut} arası olmalı.") : b;

    // ---------- işlem kodu açıklamaları (VerimSQL.ISLEMKODU) ----------

    private Task<Dictionary<string, string>> IslemAdlari(CancellationToken ct) =>
        onbellek.GetOrCreateAsync("islemkodlari", async e =>
        {
            e.AbsoluteExpirationRelativeToNow = TimeSpan.FromHours(1);
            var l = await db.SistemListe<(string Kod, string? Ad)>("SELECT ReferansAdi, Aciklama FROM ISLEMKODU WHERE ReferansAdi IS NOT NULL", ct: ct);
            return l.GroupBy(x => x.Kod.Trim(), StringComparer.OrdinalIgnoreCase)
                    .ToDictionary(g => g.Key, g => g.First().Ad?.Trim() ?? g.Key, StringComparer.OrdinalIgnoreCase);
        })!;

    // ---------- liste ----------

    public async Task<Sayfali<CariSatiri>> Liste(Oturum o, CariSuzgeci s, int[]? idler = null, CancellationToken ct = default)
    {
        var durum = Bos(s.Durum);
        if (durum is not (null or "Aktif" or "Pasif")) throw new IstekHatasi("durum 'Aktif' ya da 'Pasif' olmalı.");
        var bakiye = Bos(s.Bakiye);
        if (bakiye is not (null or "borclu" or "alacakli" or "sifir" or "bakiyeli"))
            throw new IstekHatasi("bakiye: borclu | alacakli | sifir | bakiyeli.");
        var sira = (Bos(s.Siralama) ?? "bakiye") switch
        {
            "bakiye" => $"ABS({Bakiye}) DESC, c.HESAPKODU",
            "kod" => "c.HESAPKODU",
            "ad" => "c.HESAPADI",
            "sonislem" => "c.SONISLEMTRH DESC",
            _ => throw new IstekHatasi("siralama: bakiye | kod | ad | sonislem."),
        };
        var sayfa = Math.Max(1, s.Sayfa);
        var boyut = Boyut(s.Boyut);

        var w = new List<string>();
        var p = new DynamicParameters(new { atla = (sayfa - 1) * boyut, boyut });
        if (Bos(s.Tur) is { } tur) { w.Add("c.IslemKodu = @tur"); p.Add("tur", Veritabani.Ansi(tur, 25)); }
        if (s.Grup is not null) { w.Add("c.CariGrubu_FID = @grup"); p.Add("grup", s.Grup); }
        if (durum is not null) { w.Add("c.DurumKodu = @durum"); p.Add("durum", Veritabani.Ansi(durum, 25)); }
        if (bakiye == "borclu") w.Add($"{Bakiye} > 0.005");
        if (bakiye == "alacakli") w.Add($"{Bakiye} < -0.005");
        if (bakiye == "sifir") w.Add($"ABS({Bakiye}) <= 0.005");
        if (bakiye == "bakiyeli") w.Add($"ABS({Bakiye}) > 0.005");
        if (Bos(s.Ara) is { } ara)
        {
            w.Add("(c.HESAPKODU LIKE @araBas OR c.HESAPADI LIKE @araIc)");
            p.Add("araBas", Veritabani.Ansi(Like(ara) + "%", 30));
            p.Add("araIc", Veritabani.Ansi("%" + Like(ara) + "%", 90));
        }
        if (idler is not null) { w.Add("c.CariKart_ID IN @idler"); p.Add("idler", idler); }

        var satirlar = await db.Liste<CariSatiri>(o.FirmaId, $"""
            SELECT c.CariKart_ID AS Id, c.HESAPKODU AS Kod, c.HESAPADI AS Ad, c.IslemKodu AS Tur, c.DurumKodu AS Durum,
                   c.CariGrubu_FID AS GrupId, g.OZELKOD AS Grup, c.IL AS Il, pl.KISAADI AS Plasiyer, {Doviz} AS Doviz,
                   COALESCE(c.BORC, 0) AS Borc, COALESCE(c.ALACAK, 0) AS Alacak, {Bakiye} AS Bakiye,
                   c.SONISLEMTRH AS SonIslem, c.RISKLIMITI AS RiskLimiti, c.VADEGUNU AS VadeGunu,
                   COUNT(*) OVER () AS Toplam
            FROM CARIKART c
            LEFT JOIN OZELLIST g ON g.OzelList_ID = c.CariGrubu_FID
            LEFT JOIN PLASIYER pl ON pl.Plasiyer_ID = c.Plasiyer_FID
            {(w.Count > 0 ? "WHERE " + string.Join("\n  AND ", w) : "")}
            ORDER BY {sira}
            OFFSET @atla ROWS FETCH NEXT @boyut ROWS ONLY
            """, p, ct: ct);
        return new Sayfali<CariSatiri>(satirlar, satirlar.FirstOrDefault()?.Toplam ?? 0, sayfa, boyut);
    }

    // ---------- ekstre ----------

    public async Task<Ekstre> Ekstre(Oturum o, int id, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        const int azami = 5000;
        var kart = (await Liste(o, new CariSuzgeci(Boyut: 1), [id], ct)).Kayitlar.FirstOrDefault()
                   ?? throw new BulunamadiHatasi($"Cari {id} bulunamadı.");
        var tum = await db.Liste<EkstreSatiri>(o.FirmaId,
            $"SELECT * FROM ({Hareketler("CariKart_FID = @id")}) h ORDER BY Tarih, Kaynak, BelgeId", new { id }, ct: ct);
        var adlar = await IslemAdlari(ct);

        decimal bakiye = 0, devreden = 0, tb = 0, ta = 0;
        var sonuc = new List<EkstreSatiri>();
        foreach (var h in tum)
        {
            bakiye += h.Borc - h.Alacak;
            h.Bakiye = bakiye;
            h.Islem = h.IslemKodu is not null && adlar.TryGetValue(h.IslemKodu.Trim(), out var a) ? a : h.IslemKodu;
            if (bas is not null && h.Tarih < bas) { devreden = bakiye; continue; }
            if (bit is not null && h.Tarih >= bit) continue;
            tb += h.Borc; ta += h.Alacak;
            sonuc.Add(h);
        }
        var kesildi = sonuc.Count > azami;
        if (kesildi) sonuc = sonuc[^azami..];
        return new Ekstre(id, kart.Doviz, bas, bit, devreden, tb, ta, bakiye, sonuc, kesildi);
    }

    // ---------- vade analizi (yaşlandırma) ----------

    /// <summary>Cari başına vade kovaları. kosul: hareket süzgeci ("CariKart_FID > 0" ya da "= @id").</summary>
    private static string YaslandirmaSql(string kosul) => $"""
        WITH h AS ({Hareketler(kosul)}),
        a AS (SELECT CariKart_FID, SUM(Borc) AS Borc, SUM(Alacak) AS Alacak FROM h GROUP BY CariKart_FID),
        b AS (
            SELECT h.CariKart_FID, h.Vade, h.Borc,
                   SUM(h.Borc) OVER (PARTITION BY h.CariKart_FID ORDER BY h.Vade, h.Kaynak, h.BelgeId ROWS UNBOUNDED PRECEDING) AS Kum
            FROM h WHERE h.Borc > 0),
        k AS (
            SELECT b.CariKart_FID, b.Vade,
                   CASE WHEN b.Kum <= a.Alacak THEN 0 WHEN b.Kum - b.Borc >= a.Alacak THEN b.Borc ELSE b.Kum - a.Alacak END AS Kalan
            FROM b JOIN a ON a.CariKart_FID = b.CariKart_FID),
        y AS (
            SELECT CariKart_FID,
                   SUM(CASE WHEN Vade >= @bugun THEN Kalan ELSE 0 END) AS Vadesiz,
                   SUM(CASE WHEN Vade < @bugun AND DATEDIFF(day, Vade, @bugun) <= 30 THEN Kalan ELSE 0 END) AS G0_30,
                   SUM(CASE WHEN DATEDIFF(day, Vade, @bugun) BETWEEN 31 AND 60 THEN Kalan ELSE 0 END) AS G31_60,
                   SUM(CASE WHEN DATEDIFF(day, Vade, @bugun) BETWEEN 61 AND 90 THEN Kalan ELSE 0 END) AS G61_90,
                   SUM(CASE WHEN DATEDIFF(day, Vade, @bugun) > 90 THEN Kalan ELSE 0 END) AS G90,
                   SUM(CASE WHEN Vade < @bugun THEN Kalan ELSE 0 END) AS Geciken,
                   MAX(CASE WHEN Vade < @bugun THEN DATEDIFF(day, Vade, @bugun) ELSE 0 END) AS EnEskiGun
            FROM k WHERE Kalan > 0 GROUP BY CariKart_FID)
        """;

    private const string YaslandirmaSecim = $"""
        SELECT c.CariKart_ID AS CariId, c.HESAPKODU AS Kod, c.HESAPADI AS Ad, {Doviz} AS Doviz, a.Borc - a.Alacak AS Bakiye,
               y.Vadesiz, y.G0_30, y.G31_60, y.G61_90, y.G90, y.Geciken, y.EnEskiGun
        FROM y JOIN a ON a.CariKart_FID = y.CariKart_FID JOIN CARIKART c ON c.CariKart_ID = y.CariKart_FID
        """;

    public async Task<YaslandirmaRaporu> YaslandirmaRaporu(Oturum o, DateTime? tarih, string? tur, int? grup, string? ara, string? siralama, int sayfa, int boyut, CancellationToken ct)
    {
        var bugun = (tarih ?? DateTime.Today).Date;
        sayfa = Math.Max(1, sayfa); boyut = Boyut(boyut);
        var sira = (Bos(siralama) ?? "geciken") switch
        {
            "geciken" => "Geciken DESC", "bakiye" => "Bakiye DESC", "gun" => "EnEskiGun DESC",
            _ => throw new IstekHatasi("siralama: geciken | bakiye | gun."),
        };
        var w = new List<string>();
        var p = new DynamicParameters(new { bugun, atla = (sayfa - 1) * boyut, boyut });
        if (Bos(tur) is { } t) { w.Add("c.IslemKodu = @tur"); p.Add("tur", Veritabani.Ansi(t, 25)); }
        if (grup is not null) { w.Add("c.CariGrubu_FID = @grup"); p.Add("grup", grup); }
        if (Bos(ara) is { } a)
        {
            w.Add("(c.HESAPKODU LIKE @araBas OR c.HESAPADI LIKE @araIc)");
            p.Add("araBas", Veritabani.Ansi(Like(a) + "%", 30));
            p.Add("araIc", Veritabani.Ansi("%" + Like(a) + "%", 90));
        }
        var kosul = w.Count > 0 ? "WHERE " + string.Join(" AND ", w) : "";
        var sql = $"""
            {YaslandirmaSql("CariKart_FID > 0")},
            r AS ({YaslandirmaSecim} {kosul})
            SELECT Doviz, SUM(Bakiye) AS Bakiye, SUM(Vadesiz) AS Vadesiz, SUM(G0_30) AS G0_30, SUM(G31_60) AS G31_60,
                   SUM(G61_90) AS G61_90, SUM(G90) AS G90, SUM(Geciken) AS Geciken, MAX(EnEskiGun) AS EnEskiGun, COUNT(*) AS Toplam
            FROM r GROUP BY Doviz ORDER BY CASE WHEN Doviz = 'TL' THEN 0 ELSE 1 END, Doviz;

            {YaslandirmaSql("CariKart_FID > 0")},
            r AS ({YaslandirmaSecim} {kosul})
            SELECT *, COUNT(*) OVER () AS Toplam FROM r
            ORDER BY {sira}, CariId
            OFFSET @atla ROWS FETCH NEXT @boyut ROWS ONLY;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var toplamlar = (await g.ReadAsync<Yaslandirma>()).AsList();
            var cariler = (await g.ReadAsync<Yaslandirma>()).AsList();
            return new YaslandirmaRaporu(bugun, toplamlar, cariler, cariler.FirstOrDefault()?.Toplam ?? 0, sayfa, boyut,
                "Tutarlar cari dövizinde. Kural Verim FN$CariValor: toplam alacak vadesi en eski borçtan başlayarak düşülür; kalan borç vadesine göre gruplanır (vade yoksa işlem tarihi). Yalnız açık borcu olan cariler listelenir.");
        }, ct: ct);
    }

    // ---------- cari kartı ----------

    public async Task<CariAyrintisi> Ayrinti(Oturum o, int id, int yil, CancellationToken ct)
    {
        var kart = (await Liste(o, new CariSuzgeci(Boyut: 1), [id], ct)).Kayitlar.FirstOrDefault()
                   ?? throw new BulunamadiHatasi($"Cari {id} bulunamadı.");
        var satisYetki = o.Yetki.Var("GenelRaporlar");
        var depoSuz = o.Yetki.Depolar is null ? "" : " AND d.Depolar_FID IN @depolar";
        var subeSuz = o.Yetki.Subeler is null ? "" : " AND f.Sube_FID IN @subeler";
        const string tutar = "SUM(CASE WHEN d.ISLEMKODU = 'FT_SatisIade' THEN -1 ELSE 1 END * COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM - COALESCE(d.INDTL, 0), 0))";
        const string miktar = "SUM(CASE WHEN d.ISLEMKODU = 'FT_SatisIade' THEN -COALESCE(d.GIRENMIKTAR, 0) ELSE COALESCE(d.CIKANMIKTAR, 0) END)";
        var satisKaynak = $"""
            FROM FATURADT d JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
            WHERE f.CariKart_FID = @id AND d.StokKart_FID > 0 AND d.ISLEMKODU IN {SatisKodlari} AND COALESCE(f.Iptal, 0) = 0
              AND d.ISLEMTARIHI >= @yb AND d.ISLEMTARIHI < @ys{depoSuz}{subeSuz}
            """;
        var sql = $"""
            SELECT CONVERT(char(7), Tarih, 120) AS Ay, SUM(Borc) AS Borc, SUM(Alacak) AS Alacak
            FROM ({Hareketler("CariKart_FID = @id")}) h
            WHERE Tarih >= @yb AND Tarih < @ys
            GROUP BY CONVERT(char(7), Tarih, 120) ORDER BY Ay;

            {YaslandirmaSql("CariKart_FID = @id")}
            {YaslandirmaSecim};

            {(satisYetki ? $"""
                SELECT {tutar} AS Tutar, {miktar} AS Miktar {satisKaynak};
                SELECT TOP 10 d.StokKart_FID AS Id, MAX(s.STOKKODU) AS Kod, MAX(s.STOKADI) AS Ad, {miktar} AS Miktar, {tutar} AS Tutar
                {satisKaynak.Replace("FROM FATURADT d JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID", "FROM FATURADT d JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID JOIN STOKKART s ON s.StokKart_ID = d.StokKart_FID")}
                GROUP BY d.StokKart_FID ORDER BY Tutar DESC;
                """ : "")}
            """;
        var p = new { id, bugun = DateTime.Today, yb = new DateTime(yil, 1, 1), ys = new DateTime(yil + 1, 1, 1), depolar = o.Yetki.Depolar, subeler = o.Yetki.Subeler };
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var aylik = (await g.ReadAsync<AyHareket>()).AsList();
            var vade = await g.ReadFirstOrDefaultAsync<Yaslandirma>();
            decimal? st = null, sm = null;
            List<UrunSatisi> urunler = [];
            if (satisYetki)
            {
                var t = await g.ReadFirstAsync<(decimal? Tutar, decimal? Miktar)>();
                st = t.Tutar ?? 0; sm = t.Miktar ?? 0;
                urunler = (await g.ReadAsync<UrunSatisi>()).AsList();
            }
            return new CariAyrintisi(kart, aylik, vade, st, sm, urunler);
        }, ct: ct);
    }

    // ---------- bakiye özeti ----------

    public Task<CariOzeti> Ozet(Oturum o, CancellationToken ct) =>
        onbellek.GetOrCreateAsync($"cari-ozet:{o.FirmaId}", async e =>
        {
            e.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(2);
            var sql = $"""
                SELECT Doviz,
                       SUM(CASE WHEN B > 0.005 THEN 1 ELSE 0 END) AS BorcluSayisi, SUM(CASE WHEN B > 0.005 THEN B ELSE 0 END) AS BorcluToplam,
                       SUM(CASE WHEN B < -0.005 THEN 1 ELSE 0 END) AS AlacakliSayisi, SUM(CASE WHEN B < -0.005 THEN -B ELSE 0 END) AS AlacakliToplam
                FROM (SELECT {Doviz} AS Doviz, {Bakiye} AS B FROM CARIKART c) x
                GROUP BY Doviz ORDER BY CASE WHEN Doviz = 'TL' THEN 0 ELSE 1 END, Doviz;

                SELECT TOP 5 c.CariKart_ID AS Id, c.HESAPKODU AS Kod, c.HESAPADI AS Ad, c.IslemKodu AS Tur, {Doviz} AS Doviz, COALESCE(c.BORC, 0) AS Borc, COALESCE(c.ALACAK, 0) AS Alacak, {Bakiye} AS Bakiye, c.SONISLEMTRH AS SonIslem
                FROM CARIKART c WHERE {Doviz} = 'TL' AND {Bakiye} > 0.005 ORDER BY {Bakiye} DESC;

                SELECT TOP 5 c.CariKart_ID AS Id, c.HESAPKODU AS Kod, c.HESAPADI AS Ad, c.IslemKodu AS Tur, {Doviz} AS Doviz, COALESCE(c.BORC, 0) AS Borc, COALESCE(c.ALACAK, 0) AS Alacak, {Bakiye} AS Bakiye, c.SONISLEMTRH AS SonIslem
                FROM CARIKART c WHERE {Doviz} = 'TL' AND {Bakiye} < -0.005 ORDER BY {Bakiye};

                SELECT TOP 8 COALESCE(g.OZELKOD, '(grupsuz)') AS Grup, SUM({Bakiye}) AS Bakiye, COUNT(*) AS Cari
                FROM CARIKART c LEFT JOIN OZELLIST g ON g.OzelList_ID = c.CariGrubu_FID
                WHERE {Doviz} = 'TL' AND ABS({Bakiye}) > 0.005
                GROUP BY COALESCE(g.OZELKOD, '(grupsuz)') ORDER BY ABS(SUM({Bakiye})) DESC;

                {YaslandirmaSql("CariKart_FID > 0")}
                SELECT 'TL' AS Doviz, SUM(a.Borc - a.Alacak) AS Bakiye, SUM(y.Vadesiz) AS Vadesiz, SUM(y.G0_30) AS G0_30, SUM(y.G31_60) AS G31_60,
                       SUM(y.G61_90) AS G61_90, SUM(y.G90) AS G90, SUM(y.Geciken) AS Geciken, MAX(y.EnEskiGun) AS EnEskiGun
                FROM y JOIN a ON a.CariKart_FID = y.CariKart_FID JOIN CARIKART c ON c.CariKart_ID = y.CariKart_FID
                WHERE {Doviz} = 'TL';
                """;
            return await db.Coklu(o.FirmaId, sql, new { bugun = DateTime.Today }, async g => new CariOzeti(
                (await g.ReadAsync<DovizOzeti>()).AsList(),
                (await g.ReadAsync<CariSatiri>()).AsList(),
                (await g.ReadAsync<CariSatiri>()).AsList(),
                (await g.ReadAsync<GrupBakiyesi>()).AsList(),
                await g.ReadFirstOrDefaultAsync<Yaslandirma>() ?? new Yaslandirma(),
                "Bakiye cari dövizinde (Verim CARIKART.BORC − ALACAK). En çok borçlu/alacaklı ve grup dağılımı TL cariler içindir; dövizli cariler döviz satırlarında."), ct: ct);
        })!;

    // ---------- tanımlar ----------

    public Task<List<Tanim>> Gruplar(Oturum o, CancellationToken ct) =>
        onbellek.GetOrCreateAsync($"cari-grup:{o.FirmaId}", async e =>
        {
            e.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10);
            return await db.Liste<Tanim>(o.FirmaId, """
                SELECT g.OzelList_ID AS Id, g.OZELKOD AS Ad, COUNT(*) AS Cari
                FROM CARIKART c JOIN OZELLIST g ON g.OzelList_ID = c.CariGrubu_FID
                GROUP BY g.OzelList_ID, g.OZELKOD ORDER BY g.OZELKOD
                """, ct: ct);
        })!;
}

public sealed class Tanim
{
    public int Id { get; set; }
    public string? Ad { get; set; }
    public int Cari { get; set; }
}
