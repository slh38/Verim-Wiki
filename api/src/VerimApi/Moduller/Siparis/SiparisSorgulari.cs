using Dapper;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Siparis;

/// <summary>
/// Sipariş modülünün bütün SQL'i (yalnız SELECT, SQL 2014 uyumlu). Kurallar: docs/api/siparis.md.
/// - Durum yalnız DURUMKODU; kapalı = Karşılandı / Tamamlandı / İptal; diğerleri açık.
/// - Genel toplam: alınanlarda NETBORC, verilenlerde NETALACAK (= ARATOPLAM + KDV); TL: TLBORC / TLALACAK.
/// - Yetki: tür bazında "{ISLEMKODU}Izleme".
/// - ACIKLAMA2 (e-ticarette alıcı adı / paket no) hiçbir uçta dönmez.
/// </summary>
public sealed class SiparisSorgulari(Veritabani db)
{
    public const int AzamiBoyut = 500;
    public static readonly string[] Turler = ["SP_AlinanSiparis", "SP_VerilenSiparis", "SP_AlinanTeklif", "SP_VerilenTeklif", "SP_Tedarik"];
    private const string Kapali = "('SP_Karsilandi','SP_Tamamlandi','SP_IptalEdildi')";
    private const string Alinan = "('SP_AlinanSiparis','SP_AlinanTeklif')";

    private const string Doviz = "CASE WHEN s.PARABIRIMI IS NULL OR s.PARABIRIMI IN ('', 'TL', 'TRY') THEN 'TL' ELSE s.PARABIRIMI END";
    private const string Kur = "CASE WHEN s.PARABIRIMI IS NULL OR s.PARABIRIMI IN ('', 'TL', 'TRY') THEN 1 ELSE COALESCE(NULLIF(s.ISLEMKURU, 0), 1) END";
    private const string Genel = $"CASE WHEN s.ISLEMKODU IN {Alinan} THEN COALESCE(s.NETBORC, 0) ELSE COALESCE(s.NETALACAK, 0) END";
    private const string GenelTL = $"COALESCE(NULLIF(CASE WHEN s.ISLEMKODU IN {Alinan} THEN s.TLBORC ELSE s.TLALACAK END, 0), {Genel} * {Kur})";
    private const string AraTL = $"COALESCE(s.ARATOPLAM, 0) * {Kur}";
    private const string KdvTL = $"COALESCE(s.KDV, 0) * {Kur}";

    private const string Baslik = $"""
        s.Siparis_ID AS Id, s.TARIH AS Tarih, s.SIPARISNO AS No, s.ISLEMKODU AS Tur, s.CariKart_FID AS CariId, s.HESAPKODU AS CariKod,
        s.HESAPADI AS CariAd, s.OZELKOD AS Kanal, s.ACIKLAMA AS PazarYeriNo, s.URTGRUBU AS Kargo, s.ACIKLAMA3 AS KargoTakip,
        s.DURUMKODU AS Durum, s.TESLIMTARIHI AS Teslim, {Doviz} AS Doviz,
        COALESCE(s.ARATOPLAM, 0) AS AraToplam, COALESCE(s.KDV, 0) AS Kdv, {Genel} AS GenelToplam, {GenelTL} AS GenelToplamTL
        """;

    private static string? Bos(string? s) => string.IsNullOrWhiteSpace(s) ? null : s.Trim();
    private static string Like(string s) => s.Replace("[", "[[]").Replace("%", "[%]").Replace("_", "[_]");

    public static string[] IzinliTurler(Oturum o)
    {
        var t = Turler.Where(k => o.Yetki.Var(k + "Izleme")).ToArray();
        return t.Length > 0 ? t : throw new YetkiHatasi("SP_AlinanSiparisIzleme");
    }

    private static string[] TurSec(string[] izinli, string? tur) => Bos(tur) switch
    {
        null => izinli,
        "alinan" => izinli.Where(t => t == "SP_AlinanSiparis").ToArray(),
        "verilen" => izinli.Where(t => t == "SP_VerilenSiparis").ToArray(),
        "teklif" => izinli.Where(t => t is "SP_AlinanTeklif" or "SP_VerilenTeklif").ToArray(),
        var k when Turler.Contains(k) => izinli.Contains(k) ? [k] : throw new YetkiHatasi(k + "Izleme"),
        _ => throw new IstekHatasi("tur: alinan | verilen | teklif ya da işlem kodu (SP_AlinanSiparis…)."),
    } is { Length: > 0 } x ? x : ["-"];

    private static (DateTime, DateTime) Donem(int yil, DateTime? bas, DateTime? bit)
    {
        var b = bas ?? new DateTime(yil, 1, 1);
        var e = bit ?? new DateTime(yil + 1, 1, 1);
        return e > b ? (b, e) : throw new IstekHatasi("bit, bas'tan sonra olmalı.");
    }

    private static void SubeSuz(Oturum o, List<string> w, DynamicParameters p)
    {
        if (o.Yetki.Subeler is null) return;
        w.Add("s.Sube_FID IN @subeler");
        p.Add("subeler", o.Yetki.Subeler);
    }

    // ---------- liste ----------

    public async Task<SiparisListesi> Liste(Oturum o, int yil, SiparisSuzgeci f, CancellationToken ct)
    {
        var izinli = IzinliTurler(o);
        var turler = TurSec(izinli, f.Tur);
        var (b, e) = Donem(yil, f.Bas, f.Bit);
        var sayfa = Math.Max(1, f.Sayfa);
        var boyut = f.Boyut is < 1 or > AzamiBoyut ? throw new IstekHatasi($"boyut 1–{AzamiBoyut} arası olmalı.") : f.Boyut;
        var w = new List<string> { "s.TARIH >= @bas", "s.TARIH < @bit", "s.ISLEMKODU IN @turler" };
        var p = new DynamicParameters(new { bas = b, bit = e, turler, atla = (sayfa - 1) * boyut, boyut });
        SubeSuz(o, w, p);
        switch (Bos(f.Durum))
        {
            case null: break;
            case "acik": w.Add($"COALESCE(s.DURUMKODU, '') NOT IN {Kapali}"); break;
            case "kapali": w.Add($"s.DURUMKODU IN {Kapali}"); break;
            case var d: w.Add("s.DURUMKODU = @durum"); p.Add("durum", Veritabani.Ansi(d, 25)); break;
        }
        if (Bos(f.Kanal) is { } ka) { w.Add(ka == "-" ? "COALESCE(s.OZELKOD, '') = ''" : "s.OZELKOD = @kanal"); p.Add("kanal", Veritabani.Ansi(ka, 50)); }
        if (Bos(f.Kargo) is { } kg) { w.Add(kg == "-" ? "COALESCE(s.URTGRUBU, '') = ''" : "s.URTGRUBU = @kargo"); p.Add("kargo", Veritabani.Ansi(kg, 20)); }
        if (f.Cari is not null) { w.Add("s.CariKart_FID = @cari"); p.Add("cari", f.Cari); }
        if (Bos(f.Ara) is { } ara)
        {
            w.Add("(s.SIPARISNO LIKE @araBas OR s.ACIKLAMA = @ara OR s.ACIKLAMA3 = @ara OR s.HESAPKODU LIKE @araBas OR s.HESAPADI LIKE @araIc)");
            p.Add("ara", Veritabani.Ansi(ara, 100));
            p.Add("araBas", Veritabani.Ansi(Like(ara) + "%", 40));
            p.Add("araIc", Veritabani.Ansi("%" + Like(ara) + "%", 120));
        }
        var sira = (Bos(f.Siralama) ?? "tarih") switch
        {
            "tarih" => "s.TARIH DESC, s.Siparis_ID DESC",
            "teslim" => "COALESCE(s.TESLIMTARIHI, '99991231'), s.Siparis_ID",
            "tutar" => $"{GenelTL} DESC",
            _ => throw new IstekHatasi("siralama: tarih | teslim | tutar."),
        };
        var kosul = string.Join("\n  AND ", w);
        var sql = $"""
            WITH sayfa AS (
                SELECT s.Siparis_ID FROM SIPARIS s WHERE {kosul}
                ORDER BY {sira} OFFSET @atla ROWS FETCH NEXT @boyut ROWS ONLY)
            SELECT {Baslik}, l.Satir, l.Miktar, l.Karsilanan, l.Kalan, fa.IlkFatura
            FROM SIPARIS s JOIN sayfa ON sayfa.Siparis_ID = s.Siparis_ID
            OUTER APPLY (SELECT COUNT(*) AS Satir, SUM(COALESCE(d.MIKTARI, 0)) AS Miktar, SUM(COALESCE(d.KARSILANAN, 0)) AS Karsilanan,
                                SUM(COALESCE(d.KALAN, 0)) AS Kalan FROM SIPARISDT d WHERE d.Siparis_FID = s.Siparis_ID) l
            LEFT JOIN (SELECT d.Siparis_FID, MIN(fx.TARIH) AS IlkFatura FROM sayfa sy JOIN SIPARISDT d ON d.Siparis_FID = sy.Siparis_ID
                       JOIN FATURADT fd ON fd.SiparisDT_FID = d.SiparisDT_ID JOIN FATURA fx ON fx.Fatura_ID = fd.Fatura_FID
                       GROUP BY d.Siparis_FID) fa ON fa.Siparis_FID = s.Siparis_ID
            ORDER BY {sira};

            SELECT COUNT(*) AS Adet, SUM({AraTL}) AS AraToplamTL, SUM({KdvTL}) AS KdvTL, SUM({GenelTL}) AS GenelToplamTL
            FROM SIPARIS s WHERE {kosul};
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var satirlar = (await g.ReadAsync<SiparisSatiri>()).AsList();
            var t = await g.ReadFirstAsync<SiparisToplamlari>();
            return new SiparisListesi(satirlar, t.Adet, sayfa, boyut, t, izinli,
                "Durum DURUMKODU'dan. Genel toplam KDV dahil; toplamlar TL (dövizli siparişler işlem kuruyla).");
        }, ct: ct);
    }

    // ---------- ayrıntı ----------

    public async Task<SiparisAyrintisi> Ayrinti(Oturum o, int id, CancellationToken ct)
    {
        var p = new DynamicParameters(new { id, turler = IzinliTurler(o) });
        var w = new List<string> { "s.Siparis_ID = @id", "s.ISLEMKODU IN @turler" };
        SubeSuz(o, w, p);
        var sql = $"""
            SELECT {Baslik}, 0 AS Satir FROM SIPARIS s WHERE {string.Join(" AND ", w)};

            SELECT d.SiparisDT_ID AS Id, d.StokKart_FID AS StokId, COALESCE(st.STOKKODU, d.KODU) AS Kod, COALESCE(st.STOKADI, d.ACIKLAMA) AS Ad,
                   NULLIF(d.EKACIKLAMA, '') AS Varyant, d.BIRIMI AS Birim, COALESCE(d.MIKTARI, 0) AS Miktar, COALESCE(d.KARSILANAN, 0) AS Karsilanan,
                   COALESCE(d.KALAN, 0) AS Kalan, d.BIRIMFIYAT AS BirimFiyat, COALESCE(d.SATIRTUTARI, d.KDVSIZTOPLAM, 0) AS Tutar, d.KDV AS KdvOrani,
                   d.DURUMKODU AS Durum, d.TESLIMTARIHI AS Teslim
            FROM SIPARISDT d LEFT JOIN STOKKART st ON st.StokKart_ID = d.StokKart_FID
            WHERE d.Siparis_FID = @id ORDER BY d.SiparisDT_ID;

            SELECT fx.Fatura_ID AS Id, fx.FATURANO AS No, fx.TARIH AS Tarih, fx.ISLEMKODU AS Tur,
                   SUM(COALESCE(fd.CIKANMIKTAR, 0) + COALESCE(fd.GIRENMIKTAR, 0)) AS Miktar
            FROM SIPARISDT d JOIN FATURADT fd ON fd.SiparisDT_FID = d.SiparisDT_ID JOIN FATURA fx ON fx.Fatura_ID = fd.Fatura_FID
            WHERE d.Siparis_FID = @id
            GROUP BY fx.Fatura_ID, fx.FATURANO, fx.TARIH, fx.ISLEMKODU ORDER BY fx.TARIH;

            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var b = await g.ReadFirstOrDefaultAsync<SiparisSatiri>() ?? throw new BulunamadiHatasi($"Sipariş {id} bulunamadı.");
            var k = (await g.ReadAsync<SiparisKalemi>()).AsList();
            var fa = (await g.ReadAsync<BagliFatura>()).AsList();
            b.Satir = k.Count; b.Miktar = k.Sum(x => x.Miktar); b.Karsilanan = k.Sum(x => x.Karsilanan); b.Kalan = k.Sum(x => x.Kalan);
            b.IlkFatura = fa.FirstOrDefault()?.Tarih;
            return new SiparisAyrintisi(b, k, fa, null);
        }, ct: ct);
    }

    // ---------- özet ----------

    public async Task<SiparisOzeti> Ozet(Oturum o, int yil, DateTime? bas, DateTime? bit, string? tur, CancellationToken ct)
    {
        var turler = TurSec(IzinliTurler(o), tur ?? "alinan");
        var (b, e) = Donem(yil, bas, bit);
        var w = new List<string> { "s.TARIH >= @bas", "s.TARIH < @bit", "s.ISLEMKODU IN @turler" };
        var p = new DynamicParameters(new { bas = b, bit = e, turler, yb = new DateTime(yil, 1, 1), ys = new DateTime(yil + 1, 1, 1) });
        SubeSuz(o, w, p);
        var kosul = string.Join(" AND ", w);
        var yilKosul = kosul.Replace("s.TARIH >= @bas AND s.TARIH < @bit", "s.TARIH >= @yb AND s.TARIH < @ys");
        // Faturalama süresi: sipariş tarihi → ilk bağlı fatura tarihi (gün).
        // FATURADT.SiparisDT_FID indekssiz: satır satır aramak yerine bütün siparişler için tek toplu sorgu.
        const string ilkFatura = """
            ilk AS (SELECT d.Siparis_FID, MIN(fx.TARIH) AS F FROM FATURADT fd JOIN SIPARISDT d ON d.SiparisDT_ID = fd.SiparisDT_FID
                    JOIN FATURA fx ON fx.Fatura_ID = fd.Fatura_FID WHERE fd.SiparisDT_FID > 0 GROUP BY d.Siparis_FID)
            """;
        const string gun = "LEFT JOIN ilk fa ON fa.Siparis_FID = s.Siparis_ID";
        var sql = $"""
            SELECT s.ISLEMKODU AS Tur, COALESCE(s.DURUMKODU, '(yok)') AS Durum, COUNT(*) AS Adet, SUM({GenelTL}) AS Tutar
            FROM SIPARIS s WHERE {kosul} GROUP BY s.ISLEMKODU, COALESCE(s.DURUMKODU, '(yok)') ORDER BY Adet DESC;

            SELECT CONVERT(char(7), s.TARIH, 120) AS Ay, COUNT(*) AS Adet, SUM({AraTL}) AS Tutar,
                   SUM(CASE WHEN s.DURUMKODU = 'SP_IptalEdildi' THEN 1 ELSE 0 END) AS Iptal,
                   SUM(CASE WHEN s.DURUMKODU = 'SP_Karsilandi' THEN 1 ELSE 0 END) AS Karsilanan
            FROM SIPARIS s WHERE {yilKosul} GROUP BY CONVERT(char(7), s.TARIH, 120) ORDER BY Ay;

            WITH {ilkFatura}
            SELECT COALESCE(NULLIF(s.OZELKOD, ''), '(kanalsız)') AS Kanal, COUNT(*) AS Adet, SUM({AraTL}) AS Tutar,
                   SUM(CASE WHEN s.DURUMKODU = 'SP_IptalEdildi' THEN 1 ELSE 0 END) AS Iptal,
                   CAST(100.0 * SUM(CASE WHEN s.DURUMKODU = 'SP_IptalEdildi' THEN 1 ELSE 0 END) / COUNT(*) AS decimal(9, 2)) AS IptalOrani,
                   CAST(AVG(CAST(CASE WHEN fa.F >= s.TARIH THEN DATEDIFF(day, s.TARIH, fa.F) END AS decimal(9, 2))) AS decimal(9, 2)) AS OrtGun
            FROM SIPARIS s {gun} WHERE {kosul}
            GROUP BY COALESCE(NULLIF(s.OZELKOD, ''), '(kanalsız)') ORDER BY Adet DESC;

            SELECT TOP 12 COALESCE(NULLIF(s.URTGRUBU, ''), '(belirtilmemiş)') AS Kargo, COUNT(*) AS Adet
            FROM SIPARIS s WHERE {kosul} GROUP BY COALESCE(NULLIF(s.URTGRUBU, ''), '(belirtilmemiş)') ORDER BY Adet DESC;

            WITH {ilkFatura}
            SELECT CAST(AVG(CAST(CASE WHEN fa.F >= s.TARIH THEN DATEDIFF(day, s.TARIH, fa.F) END AS decimal(9, 2))) AS decimal(9, 2))
            FROM SIPARIS s {gun} WHERE {kosul};
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g => new SiparisOzeti(b, e,
            (await g.ReadAsync<DurumOzeti>()).AsList(), (await g.ReadAsync<AySiparis>()).AsList(),
            (await g.ReadAsync<KanalOzeti>()).AsList(), (await g.ReadAsync<KargoOzeti>()).AsList(),
            await g.ReadFirstOrDefaultAsync<decimal?>(),
            "Varsayılan tür: alınan sipariş. Tutar TL; aylık ve kanal KDV hariç, durumlar KDV dahil. Faturalama süresi: sipariş tarihinden ilk bağlı fatura tarihine (gün)."), ct: ct);
    }

    // ---------- açık siparişler ----------

    public async Task<AcikRaporu> Acik(Oturum o, string? tur, int? cari, string? ara, CancellationToken ct)
    {
        var turler = TurSec(IzinliTurler(o), tur ?? "alinan");
        var w = new List<string> { "s.ISLEMKODU IN @turler", $"COALESCE(d.DURUMKODU, '') NOT IN {Kapali}", $"COALESCE(s.DURUMKODU, '') NOT IN {Kapali}", "COALESCE(d.KALAN, 0) > 0" };
        var p = new DynamicParameters(new { turler, bugun = DateTime.Today });
        SubeSuz(o, w, p);
        if (cari is not null) { w.Add("s.CariKart_FID = @cari"); p.Add("cari", cari); }
        if (Bos(ara) is { } a)
        {
            w.Add("(st.STOKKODU LIKE @araBas OR st.STOKADI LIKE @araIc OR s.SIPARISNO LIKE @araBas OR s.HESAPADI LIKE @araIc)");
            p.Add("araBas", Veritabani.Ansi(Like(a) + "%", 40)); p.Add("araIc", Veritabani.Ansi("%" + Like(a) + "%", 120));
        }
        var stokYetki = o.Yetki.Var("StokIzleme");
        var depoSuz = o.Yetki.Depolar is null ? "" : " AND Depolar_FID IN @depolar";
        if (o.Yetki.Depolar is not null) p.Add("depolar", o.Yetki.Depolar);
        var kosul = string.Join("\n  AND ", w);
        const string teslim = "COALESCE(d.TESLIMTARIHI, s.TESLIMTARIHI)";
        var kaynak = $"""
            FROM SIPARISDT d JOIN SIPARIS s ON s.Siparis_ID = d.Siparis_FID LEFT JOIN STOKKART st ON st.StokKart_ID = d.StokKart_FID
            WHERE {kosul}
            """;
        const string kalanTutar = "CASE WHEN COALESCE(d.MIKTARI, 0) <> 0 THEN COALESCE(d.SATIRTUTARI, d.KDVSIZTOPLAM, 0) * d.KALAN / d.MIKTARI ELSE 0 END";
        var sql = $"""
            SELECT COUNT(*) AS SatirSayisi, COALESCE(SUM({kalanTutar} * {Kur}), 0) AS KalanTutar,
                   SUM(CASE WHEN {teslim} < @bugun THEN 1 ELSE 0 END) AS Geciken
            {kaynak};

            SELECT TOP 1000 s.Siparis_ID AS SiparisId, s.SIPARISNO AS No, s.ISLEMKODU AS Tur, s.TARIH AS Tarih, {teslim} AS Teslim,
                   CASE WHEN {teslim} < @bugun THEN DATEDIFF(day, {teslim}, @bugun) END AS Gecikme, s.HESAPADI AS CariAd,
                   d.StokKart_FID AS StokId, COALESCE(st.STOKKODU, d.KODU) AS Kod, COALESCE(st.STOKADI, d.ACIKLAMA) AS Ad, NULLIF(d.EKACIKLAMA, '') AS Varyant,
                   d.DURUMKODU AS Durum, COALESCE(d.MIKTARI, 0) AS Miktar, d.KALAN AS Kalan, d.BIRIMI AS Birim, {kalanTutar} * {Kur} AS KalanTutar
            {kaynak}
            ORDER BY CASE WHEN {teslim} IS NULL THEN 1 ELSE 0 END, {teslim}, s.TARIH;

            WITH b AS (
                SELECT d.StokKart_FID AS StokId, MAX(st.STOKKODU) AS Kod, MAX(st.STOKADI) AS Ad, SUM(d.KALAN) AS Kalan,
                       COUNT(DISTINCT s.Siparis_ID) AS Siparis, MIN({teslim}) AS EnErkenTeslim
                {kaynak} AND d.StokKart_FID > 0
                GROUP BY d.StokKart_FID)
            SELECT TOP 500 b.*, {(stokYetki ? "COALESCE(h.M, 0)" : "NULL")} AS Mevcut,
                   {(stokYetki ? "CASE WHEN b.Kalan > COALESCE(h.M, 0) THEN b.Kalan - COALESCE(h.M, 0) ELSE 0 END" : "NULL")} AS Eksik
            FROM b
            {(stokYetki ? $"""
                OUTER APPLY (SELECT SUM(COALESCE(GIRENMIKTAR, 0) - COALESCE(CIKANMIKTAR, 0)) AS M FROM (
                    SELECT GIRENMIKTAR, CIKANMIKTAR FROM FATURADT WHERE StokKart_FID = b.StokId{depoSuz}
                    UNION ALL SELECT GIRENMIKTAR, CIKANMIKTAR FROM STOKFISIDT WHERE StokKart_FID = b.StokId{depoSuz}) x) h
                """ : "")}
            ORDER BY b.Kalan DESC;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var t = await g.ReadFirstAsync<(int SatirSayisi, decimal KalanTutar, int Geciken)>();
            return new AcikRaporu(string.Join(",", turler), t.SatirSayisi, t.KalanTutar, t.Geciken,
                (await g.ReadAsync<AcikSatir>()).AsList(), (await g.ReadAsync<StokBekleyen>()).AsList(),
                "Açık satır: sipariş ve satır durumu kapalı değil (Karşılandı/Tamamlandı/İptal dışı) ve kalan > 0. Teslim tarihi satırda yoksa başlıktan. Eksik = kalan − mevcut (yetkili depolar). İlk 1.000 satır / 500 stok listelenir.");
        }, ct: ct);
    }
}
