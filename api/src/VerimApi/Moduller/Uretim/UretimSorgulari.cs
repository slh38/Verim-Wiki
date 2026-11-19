using System.Collections.Concurrent;
using Dapper;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Uretim;

/// <summary>
/// Üretim raporları. Plan ve kurallar: docs/api/uretim.md.
/// - Üretim çekirdek URETIM* ile değil 🟧 __URETIM* tablolarıyla yürür (yerel geliştirme). Tablo yoksa firma üretim yapmıyor.
/// - Gerçekleşen = GERCEKLESENURT (= emrin ST_UretimGiris satırları). Durum: tamam (gerçekleşen ≥ plan ya da bütün
///   aşamalar __URETIMBITTI'de) | devam (gerçekleşen ya da aşama hareketi var) | bekliyor.
/// - Planlanan maliyet = BIRIMFIYATI × URETIMMIKTARI (= Σ __URETIMDT.TOPLAMFIYATI); TOPLAM/NETTUTAR kullanılmaz.
/// - Yetki: UretimEmriIzleme; tutarlar MaliyetIzleme. Depo kısıtı emrin Depolar_FID'sine; üretimde şube yok.
/// </summary>
public sealed class UretimSorgulari(Veritabani db)
{
    public const string YetkiKodu = "UretimEmriIzleme";
    private static readonly ConcurrentDictionary<int, bool> Var_ = new();

    /// <summary>Emir başına durum hesabı. Parametreler: @bugun, isteğe bağlı @depolar. Sonuç: CTE "e".</summary>
    private static string EmirCte(Oturum o) => $"""
        WITH s AS (
            SELECT a.Uretim_FID, COUNT(*) AS Asama, COUNT(bt.Asama_FID) AS Biten, COUNT(hk.UretimAsamaAdi_FID) AS Okutulan
            FROM __ASAMAURT a
            LEFT JOIN (SELECT DISTINCT Uretim_FID, Asama_FID FROM __URETIMBITTI) bt ON bt.Uretim_FID = a.Uretim_FID AND bt.Asama_FID = a.UretimAsamaAdi_FID
            LEFT JOIN (SELECT DISTINCT Uretim_FID, UretimAsamaAdi_FID FROM __URETIMASAMA WHERE ISLEMTIPI <> 'GCFIS') hk
                   ON hk.Uretim_FID = a.Uretim_FID AND hk.UretimAsamaAdi_FID = a.UretimAsamaAdi_FID
            GROUP BY a.Uretim_FID),
        h AS (
            SELECT Uretim_FID, MAX(COALESCE(Zaman, TARIH)) AS Son, MAX(CASE WHEN ISLEMTIPI <> 'GCFIS' THEN UretimAsama_ID END) AS SonId,
                   SUM(CASE WHEN ISLEMTIPI <> 'GCFIS' THEN 1 ELSE 0 END) AS Okutma
            FROM __URETIMASAMA GROUP BY Uretim_FID),
        e0 AS (
            SELECT u.Uretim_ID AS Id, u.PARTINO AS Parti, u.URETIMTARIHI AS Tarih, u.TESLIMTARIHI AS Teslim,
                   u.StokKart_FID AS StokId, u.MAMULKODU AS MamulKodu, u.MAMULADI AS MamulAdi, u.GRUBU AS Grup, u.ISLEMKODU AS Etiket,
                   u.Siparis_FID AS SiparisId, u.SIPARISNO AS SiparisNo, u.HESAPADI AS Cari, u.Depolar_FID AS DepoId, u.BIRIMI AS Birim,
                   COALESCE(u.URETIMMIKTARI, 0) AS [Plan], COALESCE(u.GERCEKLESENURT, 0) AS Gerceklesen,
                   COALESCE(s.Asama, 0) AS Asama, COALESCE(s.Biten, 0) AS Biten, COALESCE(s.Okutulan, 0) AS Okutulan,
                   COALESCE(h.Okutma, 0) AS Okutma, sa.ISLEMTIPI AS SonAsama, h.Son AS SonHareket,
                   COALESCE(u.BIRIMFIYATI, 0) * COALESCE(u.URETIMMIKTARI, 0) AS Maliyet,
                   CASE WHEN (u.URETIMMIKTARI > 0 AND COALESCE(u.GERCEKLESENURT, 0) >= u.URETIMMIKTARI) OR (s.Asama > 0 AND s.Biten >= s.Asama) THEN 'tamam'
                        WHEN COALESCE(u.GERCEKLESENURT, 0) > 0 OR h.Okutma > 0 THEN 'devam' ELSE 'bekliyor' END AS Durum
            FROM __URETIM u
            LEFT JOIN s ON s.Uretim_FID = u.Uretim_ID
            LEFT JOIN h ON h.Uretim_FID = u.Uretim_ID
            LEFT JOIN __URETIMASAMA sa ON sa.UretimAsama_ID = h.SonId
            WHERE 1 = 1{(o.Yetki.Depolar is null ? "" : " AND u.Depolar_FID IN @depolar")}),
        -- Bitiş = son okutma (aşama ya da GCFIS). Stok fişi tarihi kullanılamaz: giriş satırının ISLEMTARIHI hep emrin açılış tarihi.
        -- Okutması olmayan tamamlanmış emrin bitiş tarihi bilinmiyor (NULL).
        e AS (
            SELECT e0.*, CASE WHEN Durum = 'tamam' THEN SonHareket END AS Bitis,
                   CASE WHEN Teslim IS NULL THEN NULL
                        WHEN Durum = 'tamam' THEN DATEDIFF(day, Teslim, SonHareket)
                        ELSE DATEDIFF(day, Teslim, @bugun) END AS Gecikme
            FROM e0)
        """;

    private const string EmirSec = """
        e.Id, e.Parti, e.Tarih, e.Teslim, e.StokId, e.MamulKodu, e.MamulAdi, e.Grup, e.Etiket, e.SiparisId, e.SiparisNo, e.Cari,
        e.DepoId, dp.DEPOADI AS Depo, e.Birim, e.[Plan], e.Gerceklesen, e.Asama, e.Biten, e.Okutulan, e.SonAsama, e.SonHareket,
        e.Bitis, e.Durum, e.Gecikme, e.Maliyet
        """;

    private static void Yetkili(Oturum o)
    {
        if (!o.Yetki.Var(YetkiKodu)) throw new YetkiHatasi(YetkiKodu);
    }

    private static (DateTime, DateTime) Donem(int yil, DateTime? bas, DateTime? bit)
    {
        var b = bas ?? new DateTime(yil, 1, 1);
        var e = bit ?? new DateTime(yil + 1, 1, 1);
        if (e <= b) throw new IstekHatasi("bit, bas'tan sonra olmalı.");
        return (b, e);
    }

    private static T Maliyetsiz<T>(Oturum o, T x, Action<T> sil)
    {
        if (!o.Yetki.MaliyetGorur) sil(x);
        return x;
    }

    /// <summary>Firma üretim yapıyor mu: 🟧 __URETIM* tabloları var ve en az bir emir var (tıpış tıpış'ta tablolar var ama boş).
    /// Yalnız "evet" önbelleğe alınır; üretime yeni başlayan firma yeniden başlatma gerektirmez.</summary>
    private async Task<bool> Kullaniliyor(Oturum o, CancellationToken ct)
    {
        if (Var_.ContainsKey(o.FirmaId)) return true;
        // Tablo yoksa ikinci SELECT hiç çalışmaz (ertelenmiş ad çözümleme).
        var v = await db.Tek<int>(o.FirmaId, """
            IF OBJECT_ID('dbo.__URETIM') IS NULL OR OBJECT_ID('dbo.__ASAMAURT') IS NULL OR OBJECT_ID('dbo.__URETIMBITTI') IS NULL
               OR OBJECT_ID('dbo.__URETIMASAMA') IS NULL OR OBJECT_ID('dbo.__URETIMASAMAADI') IS NULL OR OBJECT_ID('dbo.__URETIMDT') IS NULL
                SELECT 0;
            ELSE
                SELECT CASE WHEN EXISTS (SELECT 1 FROM __URETIM) THEN 1 ELSE 0 END;
            """, ct: ct) == 1;
        if (v) Var_[o.FirmaId] = true;
        return v;
    }

    private async Task Gerekli(Oturum o, CancellationToken ct)
    {
        Yetkili(o);
        if (!await Kullaniliyor(o, ct)) throw new IstekHatasi("Bu firmada üretim kaydı yok (__URETIM boş ya da tablo yok).");
    }

    /// <summary>Aşama yükü: açık emirlerde okutulmamış ve bitmemiş aşamalar + dönemde işlenen. Parametre: @bas, @bit.</summary>
    private static string AsamaYukuSql(Oturum o) => EmirCte(o) + """
        , ah AS (
            SELECT x.UretimAsamaAdi_FID AS AsamaId, COUNT(*) AS Hareket, SUM(COALESCE(x.MIKTAR, 0)) AS Islenen
            FROM __URETIMASAMA x JOIN e ON e.Id = x.Uretim_FID
            WHERE x.ISLEMTIPI <> 'GCFIS' AND x.TARIH >= @bas AND x.TARIH < @bit
            GROUP BY x.UretimAsamaAdi_FID),
        ab AS (
            SELECT a.UretimAsamaAdi_FID AS AsamaId, COUNT(*) AS BekleyenEmir, SUM(e.[Plan] - e.Gerceklesen) AS BekleyenMiktar
            FROM __ASAMAURT a JOIN e ON e.Id = a.Uretim_FID AND e.Durum <> 'tamam'
            WHERE NOT EXISTS (SELECT 1 FROM __URETIMBITTI b WHERE b.Uretim_FID = a.Uretim_FID AND b.Asama_FID = a.UretimAsamaAdi_FID)
              AND NOT EXISTS (SELECT 1 FROM __URETIMASAMA x WHERE x.Uretim_FID = a.Uretim_FID AND x.UretimAsamaAdi_FID = a.UretimAsamaAdi_FID AND x.ISLEMTIPI <> 'GCFIS')
            GROUP BY a.UretimAsamaAdi_FID)
        SELECT n.UretimAsamaAdi_ID AS AsamaId, n.AsamaAdi AS Ad, n.Sira, COALESCE(ab.BekleyenEmir, 0) AS BekleyenEmir,
               COALESCE(ab.BekleyenMiktar, 0) AS BekleyenMiktar, COALESCE(ah.Hareket, 0) AS Hareket, COALESCE(ah.Islenen, 0) AS Islenen
        FROM __URETIMASAMAADI n
        LEFT JOIN ab ON ab.AsamaId = n.UretimAsamaAdi_ID
        LEFT JOIN ah ON ah.AsamaId = n.UretimAsamaAdi_ID
        WHERE ab.AsamaId IS NOT NULL OR ah.AsamaId IS NOT NULL
           OR EXISTS (SELECT 1 FROM __ASAMAURT a WHERE a.UretimAsamaAdi_FID = n.UretimAsamaAdi_ID)
        ORDER BY COALESCE(n.Sira, n.UretimAsamaAdi_ID), n.UretimAsamaAdi_ID;
        """;

    public async Task<UretimOzeti> Ozet(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        Yetkili(o);
        var (b, e) = Donem(yil, bas, bit);
        if (!await Kullaniliyor(o, ct))
            return new UretimOzeti(false, b, e, null, [], [], [], "Bu firmada üretim kaydı yok (__URETIM boş ya da tablo yok).");

        var depoSuz = o.Yetki.Depolar is null ? "" : " AND f.Depolar_FID IN @depolar";
        var sql = EmirCte(o) + $"""
            SELECT COUNT(*) AS Emir, COALESCE(SUM([Plan]), 0) AS [Plan], COALESCE(SUM(Gerceklesen), 0) AS Gerceklesen,
                   SUM(CASE WHEN Durum = 'tamam' THEN 1 ELSE 0 END) AS Tamam, SUM(CASE WHEN Durum = 'devam' THEN 1 ELSE 0 END) AS Devam,
                   SUM(CASE WHEN Durum = 'bekliyor' THEN 1 ELSE 0 END) AS Bekliyor,
                   AVG(CASE WHEN Durum = 'tamam' AND Bitis >= Tarih THEN DATEDIFF(day, Tarih, Bitis) * 1.0 END) AS OrtalamaGun,
                   SUM(CASE WHEN Durum = 'tamam' AND Gecikme > 0 THEN 1 ELSE 0 END) AS GecTamamlanan,
                   COALESCE(SUM(Maliyet), 0) AS Maliyet
            FROM e WHERE Tarih >= @bas AND Tarih < @bit;

            {EmirCte(o)}
            SELECT COUNT(*) AS AcikEmir, COALESCE(SUM([Plan] - Gerceklesen), 0) AS AcikMiktar,
                   SUM(CASE WHEN Gecikme > 0 THEN 1 ELSE 0 END) AS Geciken,
                   SUM(CASE WHEN DATEDIFF(day, Tarih, @bugun) > 30 THEN 1 ELSE 0 END) AS Acik30
            FROM e WHERE Durum <> 'tamam';

            SELECT COALESCE(SUM(f.MIKTARI), 0) FROM STOKFISIDT f
            WHERE f.ISLEMKODU = 'ST_UretimGiris' AND f.ISLEMTARIHI >= @bas AND f.ISLEMTARIHI < @bit{depoSuz};

            SELECT COUNT(*) FROM __URETIMASAMA x JOIN __URETIM u ON u.Uretim_ID = x.Uretim_FID
            WHERE x.ISLEMTIPI <> 'GCFIS' AND x.TARIH >= @bas AND x.TARIH < @bit{(o.Yetki.Depolar is null ? "" : " AND u.Depolar_FID IN @depolar")};

            SELECT Ay, SUM(Acilan) AS Acilan, SUM(PlanMiktar) AS PlanMiktar, SUM(Uretilen) AS Uretilen, SUM(Okutulan) AS Okutulan FROM (
                SELECT CONVERT(char(7), u.URETIMTARIHI, 120) AS Ay, 1 AS Acilan, COALESCE(u.URETIMMIKTARI, 0) AS PlanMiktar, 0 AS Uretilen, 0 AS Okutulan
                FROM __URETIM u WHERE u.URETIMTARIHI >= @bas AND u.URETIMTARIHI < @bit{(o.Yetki.Depolar is null ? "" : " AND u.Depolar_FID IN @depolar")}
                UNION ALL
                SELECT CONVERT(char(7), f.ISLEMTARIHI, 120), 0, 0, COALESCE(f.MIKTARI, 0), 0 FROM STOKFISIDT f
                WHERE f.ISLEMKODU = 'ST_UretimGiris' AND f.ISLEMTARIHI >= @bas AND f.ISLEMTARIHI < @bit{depoSuz}
                UNION ALL
                SELECT CONVERT(char(7), x.TARIH, 120), 0, 0, 0, COALESCE(x.MIKTAR, 0) FROM __URETIMASAMA x JOIN __URETIM u ON u.Uretim_ID = x.Uretim_FID
                WHERE x.ISLEMTIPI <> 'GCFIS' AND x.TARIH >= @bas AND x.TARIH < @bit{(o.Yetki.Depolar is null ? "" : " AND u.Depolar_FID IN @depolar")}
            ) t GROUP BY Ay ORDER BY Ay;

            {EmirCte(o)}
            SELECT Grup, COUNT(*) AS Emir, SUM([Plan]) AS [Plan], SUM(Gerceklesen) AS Gerceklesen, SUM(CASE WHEN Durum = 'tamam' THEN 1 ELSE 0 END) AS Tamam
            FROM e WHERE Tarih >= @bas AND Tarih < @bit GROUP BY Grup ORDER BY COUNT(*) DESC;

            {AsamaYukuSql(o)}
            """;
        var p = new { bas = b, bit = e, bugun = DateTime.Today, depolar = o.Yetki.Depolar };
        return await db.Coklu(o.FirmaId, sql, p, async r =>
        {
            var gs = await r.ReadSingleAsync<OzetGostergeleri>();
            var acik = await r.ReadSingleAsync<OzetGostergeleri>();
            gs.AcikEmir = acik.AcikEmir; gs.AcikMiktar = acik.AcikMiktar; gs.Geciken = acik.Geciken; gs.Acik30 = acik.Acik30;
            gs.Uretilen = await r.ReadSingleAsync<decimal>();
            gs.Okutma = await r.ReadSingleAsync<int>();
            if (!o.Yetki.MaliyetGorur) gs.Maliyet = null;
            var aylik = (await r.ReadAsync<UretimAyi>()).AsList();
            var gruplar = (await r.ReadAsync<GrupToplami>()).AsList();
            var asamalar = (await r.ReadAsync<AsamaYuku>()).AsList();
            return new UretimOzeti(true, b, e, gs, aylik, asamalar, gruplar,
                "Dönem süzgeci emrin açılış tarihine (URETIMTARIHI) uygulanır; açık emir, geciken ve aşama yükü bugünkü durumdur. " +
                "Üretilen = stoğa giren mamul (ST_UretimGiris); Verim fiş satırına emrin açılış tarihini yazar, gerçek bildirim tarihi yalnız okutmalarda var. " +
                "Durum: tamam = gerçekleşen ≥ plan ya da bütün aşamalar bitti. Ortalama süre yalnız okutması olan emirlerden.");
        }, ct: ct);
    }

    public async Task<EmirListesi> Emirler(Oturum o, int yil, DateTime? bas, DateTime? bit, string? durum, string? parti, string? grup,
        string? ara, int? ilk, CancellationToken ct)
    {
        await Gerekli(o, ct);
        var w = new List<string>();
        durum = (durum ?? "tumu").ToLowerInvariant();
        switch (durum)
        {
            case "acik": w.Add("e.Durum <> 'tamam'"); break;
            case "tamam" or "devam" or "bekliyor": w.Add("e.Durum = @durum"); break;
            case "geciken": w.Add("e.Durum <> 'tamam' AND e.Gecikme > 0"); break;
            case "tumu": break;
            default: throw new IstekHatasi("durum: tumu | acik | tamam | devam | bekliyor | geciken");
        }
        // Açık ve geciken emirler dönemden bağımsız (bugünkü durum); diğerlerinde açılış tarihi süzgeci.
        DateTime? b = null, e = null;
        if (durum is not ("acik" or "geciken") || bas is not null || bit is not null)
        {
            (b, e) = Donem(yil, bas, bit);
            w.Add("e.Tarih >= @bas AND e.Tarih < @bit");
        }
        if (!string.IsNullOrWhiteSpace(parti)) w.Add("e.Parti = @parti");
        if (!string.IsNullOrWhiteSpace(grup)) w.Add(grup == "-" ? "e.Grup IS NULL" : "e.Grup = @grup");
        if (!string.IsNullOrWhiteSpace(ara))
            w.Add("(e.MamulKodu LIKE @araBas OR e.MamulAdi LIKE @araIc OR e.SiparisNo LIKE @araIc OR e.Parti = @ara OR e.Cari LIKE @araIc OR e.Etiket LIKE @araIc OR CAST(e.Id AS varchar(20)) = @ara)");
        var n = Math.Clamp(ilk ?? 500, 1, 5000);
        var sql = EmirCte(o) + $"""
            SELECT TOP (@n) {EmirSec}, COUNT(*) OVER () AS Toplam
            FROM e LEFT JOIN DEPOLAR dp ON dp.Depolar_ID = e.DepoId
            {(w.Count > 0 ? "WHERE " + string.Join(" AND ", w) : "")}
            ORDER BY e.Id DESC;
            """;
        var a = ara?.Trim() ?? "";
        var p = new
        {
            bas = b, bit = e, bugun = DateTime.Today, depolar = o.Yetki.Depolar, n, durum = Veritabani.Ansi(durum, 10),
            parti = Veritabani.Ansi(parti), grup = Veritabani.Ansi(grup), ara = Veritabani.Ansi(a),
            araBas = Veritabani.Ansi(Like(a) + "%"), araIc = Veritabani.Ansi("%" + Like(a) + "%", 110),
        };
        var liste = await db.Liste<Emir>(o.FirmaId, sql, p, ct: ct);
        foreach (var x in liste) Maliyetsiz(o, x, z => z.Maliyet = null);
        return new EmirListesi(liste.FirstOrDefault()?.Toplam ?? 0, liste,
            $"En yeni {n} emir. Açık / geciken süzgeci dönemden bağımsızdır (dönem verilmezse). Gecikme gün: teslim tarihine göre.");
    }

    private static string Like(string s) => s.Replace("[", "[[]").Replace("%", "[%]").Replace("_", "[_]");

    public async Task<EmirAyrintisi> EmirDetayi(Oturum o, int id, CancellationToken ct)
    {
        await Gerekli(o, ct);
        var sql = EmirCte(o) + $"""
            SELECT {EmirSec} FROM e LEFT JOIN DEPOLAR dp ON dp.Depolar_ID = e.DepoId WHERE e.Id = @id;

            SELECT u.RCTKODU AS ReceteKodu, u.RCTADI AS ReceteAdi, u.SiparisDT_FID AS SiparisSatirId, u.SiparisStokAdi AS SiparisUrunu,
                   u.ACIKLAMA AS Aciklama, u.EN AS En, u.BOY AS Boy, u.YUKSEKLIK AS Yukseklik,
                   u.DEGER1ISIM AS EnAdi, u.DEGER2ISIM AS BoyAdi, u.DEGER3ISIM AS YukseklikAdi, u.BIRIMFIYATI AS BirimMaliyet,
                   u.GirisStokFisi_FID AS GirisFisi, u.CikisStokFisi_FID AS CikisFisi
            FROM __URETIM u WHERE u.Uretim_ID = @id;

            SELECT a.UretimAsamaAdi_FID AS AsamaId, COALESCE(n.AsamaAdi, a.ASAMAADI) AS Ad, a.Sira,
                   COALESCE(h.Islenen, 0) AS Islenen, COALESCE(h.Hareket, 0) AS Hareket, h.Son,
                   CAST(CASE WHEN EXISTS (SELECT 1 FROM __URETIMBITTI b WHERE b.Uretim_FID = a.Uretim_FID AND b.Asama_FID = a.UretimAsamaAdi_FID) THEN 1 ELSE 0 END AS bit) AS Bitti
            FROM __ASAMAURT a
            LEFT JOIN __URETIMASAMAADI n ON n.UretimAsamaAdi_ID = a.UretimAsamaAdi_FID
            LEFT JOIN (SELECT UretimAsamaAdi_FID, SUM(COALESCE(MIKTAR, 0)) AS Islenen, COUNT(*) AS Hareket, MAX(COALESCE(Zaman, TARIH)) AS Son
                       FROM __URETIMASAMA WHERE Uretim_FID = @id AND ISLEMTIPI <> 'GCFIS' GROUP BY UretimAsamaAdi_FID) h ON h.UretimAsamaAdi_FID = a.UretimAsamaAdi_FID
            WHERE a.Uretim_FID = @id ORDER BY a.Sira, a.AsamaUrt_ID;

            SELECT UretimAsama_ID AS Id, TARIH AS Tarih, Zaman, ISLEMTIPI AS Islem, COALESCE(MIKTAR, 0) AS Miktar, Miktar2, Miktar3
            FROM __URETIMASAMA WHERE Uretim_FID = @id ORDER BY COALESCE(Zaman, TARIH), UretimAsama_ID;

            SELECT d.SATIR AS Satir, d.SATIRTURU AS Tur, d.StokKart_FID AS StokId, d.HAMMDKODU AS Kod, d.HAMMDADI AS Ad, d.BIRIMI AS Birim,
                   COALESCE(d.BIRIMMIKTARI, 0) AS BirimMiktar, COALESCE(d.MIKTARI, 0) AS Miktar, d.BIRIMFIYATI AS BirimFiyat, d.TOPLAMFIYATI AS Tutar
            FROM __URETIMDT d WHERE d.Uretim_FID = @id ORDER BY d.SATIR, d.UretimDT_ID;

            SELECT f.StokKart_FID AS StokId, sk.STOKKODU AS Kod, sk.STOKADI AS Ad, MAX(f.BIRIMI) AS Birim, SUM(COALESCE(f.MIKTARI, 0)) AS Miktar,
                   SUM(COALESCE(f.MIKTARI, 0) * COALESCE(f.BIRIMFIYAT, 0)) AS Tutar, COUNT(*) AS Satir, MAX(f.ISLEMTARIHI) AS Son
            FROM STOKFISIDT f LEFT JOIN STOKKART sk ON sk.StokKart_ID = f.StokKart_FID
            WHERE f.StokFisi_FID = (SELECT CikisStokFisi_FID FROM __URETIM WHERE Uretim_ID = @id) AND f.ISLEMKODU = 'ST_UretimCikis' AND f.OZELKOD = @idm
            GROUP BY f.StokKart_FID, sk.STOKKODU, sk.STOKADI ORDER BY MIN(f.StokFisiDT_ID);

            SELECT f.StokFisiDT_ID AS Id, f.ISLEMTARIHI AS Tarih, CAST(NULL AS datetime) AS Zaman, 'Stok girişi' AS Islem, COALESCE(f.MIKTARI, 0) AS Miktar,
                   CAST(NULL AS decimal(18,6)) AS Miktar2, CAST(NULL AS decimal(18,6)) AS Miktar3
            FROM STOKFISIDT f
            WHERE f.StokFisi_FID = (SELECT GirisStokFisi_FID FROM __URETIM WHERE Uretim_ID = @id) AND f.ISLEMKODU = 'ST_UretimGiris' AND f.OZELKOD = @idm
            ORDER BY f.StokFisiDT_ID;
            """;
        var p = new { id, idm = Veritabani.Ansi(id.ToString(), 20), bugun = DateTime.Today, depolar = o.Yetki.Depolar };
        return await db.Coklu(o.FirmaId, sql, p, async r =>
        {
            var emir = await r.ReadSingleOrDefaultAsync<Emir>() ?? throw new BulunamadiHatasi($"Üretim emri {id} bulunamadı.");
            var baslik = await r.ReadSingleAsync<EmirBasligi>();
            var asamalar = (await r.ReadAsync<EmirAsamasi>()).AsList();
            var hareketler = (await r.ReadAsync<AsamaHareketi>()).AsList();
            var hammadde = (await r.ReadAsync<HammaddeSatiri>()).AsList();
            var cikislar = (await r.ReadAsync<StokCikisi>()).AsList();
            var girisler = (await r.ReadAsync<AsamaHareketi>()).AsList();
            if (!o.Yetki.MaliyetGorur)
            {
                emir.Maliyet = null; baslik.BirimMaliyet = null;
                foreach (var h in hammadde) { h.BirimFiyat = null; h.Tutar = null; }
                foreach (var c in cikislar) c.Tutar = null;
            }
            return new EmirAyrintisi(emir, baslik, asamalar, hareketler, hammadde, cikislar, girisler,
                "Hammadde = emrin planı (__URETIMDT). Çıkış = stok fişinden düşülen (ST_UretimCikis); reçete satırları yarı mamul stoğu olarak çıkar. " +
                "GCFIS = stok giriş/çıkış fişinin yazıldığı bildirim.");
        }, ct: ct);
    }

    public async Task<AsamaRaporu> Asamalar(Oturum o, int yil, DateTime? bas, DateTime? bit, string? kirilim, CancellationToken ct)
    {
        await Gerekli(o, ct);
        var (b, e) = Donem(yil, bas, bit);
        kirilim = (kirilim ?? "ay").ToLowerInvariant();
        if (kirilim is not ("ay" or "gun" or "hafta")) throw new IstekHatasi("kirilim: ay | hafta | gun");
        if (kirilim == "gun" && (e - b).TotalDays > 400) throw new IstekHatasi("Gün kırılımı en fazla 400 gün.");
        var donem = kirilim switch
        {
            "gun" => "CONVERT(char(10), {0}, 120)",
            // ISO hafta başlangıcı (pazartesi)
            "hafta" => "CONVERT(char(10), DATEADD(day, -((DATEPART(weekday, {0}) + @@DATEFIRST - 2) % 7), CAST({0} AS date)), 120)",
            _ => "CONVERT(char(7), {0}, 120)",
        };
        var depo = o.Yetki.Depolar is null ? "" : " AND u.Depolar_FID IN @depolar";
        var sql = $"""
            SELECT {string.Format(donem, "x.TARIH")} AS Donem, COALESCE(x.UretimAsamaAdi_FID, -1) AS AsamaId,
                   CASE WHEN x.ISLEMTIPI = 'GCFIS' THEN 'Stok bildirimi (GCFIS)' ELSE COALESCE(n.AsamaAdi, x.ISLEMTIPI) END AS Asama,
                   COUNT(*) AS Hareket, SUM(COALESCE(x.MIKTAR, 0)) AS Miktar
            FROM __URETIMASAMA x JOIN __URETIM u ON u.Uretim_ID = x.Uretim_FID
            LEFT JOIN __URETIMASAMAADI n ON n.UretimAsamaAdi_ID = x.UretimAsamaAdi_FID
            WHERE x.TARIH >= @bas AND x.TARIH < @bit{depo}
            GROUP BY {string.Format(donem, "x.TARIH")}, COALESCE(x.UretimAsamaAdi_FID, -1),
                     CASE WHEN x.ISLEMTIPI = 'GCFIS' THEN 'Stok bildirimi (GCFIS)' ELSE COALESCE(n.AsamaAdi, x.ISLEMTIPI) END
            ORDER BY 1, 2;

            {AsamaYukuSql(o)}
            """;
        var p = new { bas = b, bit = e, bugun = DateTime.Today, depolar = o.Yetki.Depolar };
        return await db.Coklu(o.FirmaId, sql, p, async r =>
        {
            var satirlar = (await r.ReadAsync<AsamaDonemi>()).AsList();
            var yuk = (await r.ReadAsync<AsamaYuku>()).AsList();
            return new AsamaRaporu(b, e, kirilim, satirlar, yuk,
                "Okutma tarihine (TARIH) göre aşama hareketleri. Bekleyen = açık emirde henüz okutulmamış ve bitmemiş aşama (bugünkü durum).");
        }, ct: ct);
    }

    public async Task<PartiRaporu> Partiler(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        await Gerekli(o, ct);
        var (b, e) = Donem(yil, bas, bit);
        var sql = EmirCte(o) + """
            SELECT Parti AS Ad, COUNT(*) AS Emir, SUM([Plan]) AS [Plan], SUM(Gerceklesen) AS Gerceklesen,
                   SUM(CASE WHEN Durum = 'tamam' THEN 1 ELSE 0 END) AS Tamam, SUM(CASE WHEN Okutulan > 0 THEN 1 ELSE 0 END) AS Okutulan,
                   MIN(Tarih) AS Ilk, MAX(Tarih) AS Son, MAX(Bitis) AS SonUretim, SUM(Maliyet) AS Maliyet
            FROM e WHERE Tarih >= @bas AND Tarih < @bit
            GROUP BY Parti ORDER BY MAX(Id) DESC;
            """;
        var liste = await db.Liste<Parti>(o.FirmaId, sql, new { bas = b, bit = e, bugun = DateTime.Today, depolar = o.Yetki.Depolar }, ct: ct);
        foreach (var x in liste) Maliyetsiz(o, x, z => z.Maliyet = null);
        return new PartiRaporu(b, e, liste, "Parti = PARTINO (Brango: hafta, Elitra: hafta-sıra; 'DEVİR' önceki yıldan taşınan emirler). Sıra: en yeni parti önce.");
    }

    public async Task<TuketimRaporu> Tuketim(Oturum o, int yil, DateTime? bas, DateTime? bit, string? ara, int? ilk, CancellationToken ct)
    {
        await Gerekli(o, ct);
        var (b, e) = Donem(yil, bas, bit);
        var n = Math.Clamp(ilk ?? 500, 1, 5000);
        var depo = o.Yetki.Depolar is null ? "" : " AND f.Depolar_FID IN @depolar";
        var araSuz = string.IsNullOrWhiteSpace(ara) ? "" : " AND (sk.STOKKODU LIKE @araBas OR sk.STOKADI LIKE @araIc)";
        var siralama = o.Yetki.MaliyetGorur ? "SUM(COALESCE(f.MIKTARI, 0) * COALESCE(f.BIRIMFIYAT, 0)) DESC" : "COUNT(*) DESC";
        var sql = $"""
            SELECT COALESCE(SUM(COALESCE(f.MIKTARI, 0) * COALESCE(f.BIRIMFIYAT, 0)), 0), COUNT(*), COUNT(DISTINCT f.OZELKOD)
            FROM STOKFISIDT f WHERE f.ISLEMKODU = 'ST_UretimCikis' AND f.ISLEMTARIHI >= @bas AND f.ISLEMTARIHI < @bit{depo};

            SELECT COALESCE(SUM(f.MIKTARI), 0), COALESCE(SUM(COALESCE(f.MIKTARI, 0) * COALESCE(f.BIRIMFIYAT, 0)), 0)
            FROM STOKFISIDT f WHERE f.ISLEMKODU = 'ST_UretimGiris' AND f.ISLEMTARIHI >= @bas AND f.ISLEMTARIHI < @bit{depo};

            SELECT TOP (@n) f.StokKart_FID AS StokId, sk.STOKKODU AS Kod, sk.STOKADI AS Ad, MAX(f.BIRIMI) AS Birim,
                   SUM(COALESCE(f.MIKTARI, 0)) AS Miktar, SUM(COALESCE(f.MIKTARI, 0) * COALESCE(f.BIRIMFIYAT, 0)) AS Tutar,
                   COUNT(DISTINCT f.OZELKOD) AS Satir, MAX(f.ISLEMTARIHI) AS Son
            FROM STOKFISIDT f LEFT JOIN STOKKART sk ON sk.StokKart_ID = f.StokKart_FID
            WHERE f.ISLEMKODU = 'ST_UretimCikis' AND f.ISLEMTARIHI >= @bas AND f.ISLEMTARIHI < @bit{depo}{araSuz}
            GROUP BY f.StokKart_FID, sk.STOKKODU, sk.STOKADI
            ORDER BY {siralama};
            """;
        var a = ara?.Trim() ?? "";
        var p = new
        {
            bas = b, bit = e, n, depolar = o.Yetki.Depolar,
            araBas = Veritabani.Ansi(Like(a) + "%"), araIc = Veritabani.Ansi("%" + Like(a) + "%", 110),
        };
        return await db.Coklu(o.FirmaId, sql, p, async r =>
        {
            var (tutar, satir, emir) = await r.ReadSingleAsync<(decimal, int, int)>();
            var (girenMiktar, girenTutar) = await r.ReadSingleAsync<(decimal, decimal)>();
            var liste = (await r.ReadAsync<StokCikisi>()).AsList();
            var mg = o.Yetki.MaliyetGorur;
            if (!mg) foreach (var x in liste) x.Tutar = null;
            return new TuketimRaporu(b, e, mg ? tutar : 0, satir, emir, girenMiktar, mg ? girenTutar : null, liste,
                "Üretime çıkan hammadde ve yarı mamul (ST_UretimCikis; fiş tarihi = emrin açılış tarihi). Emir sütunu: o stoğun çıktığı emir sayısı. " +
                "Tutar fişteki birim fiyatla; çıkış reçete planıyla aynı orandadır (fire girilmiyor).");
        }, ct: ct);
    }
}
