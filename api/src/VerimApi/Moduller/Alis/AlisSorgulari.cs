using Dapper;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Alis;

/// <summary>
/// Alış modülünün bütün SQL'i (yalnız SELECT, SQL 2014 uyumlu). Kurallar: docs/api/alis.md.
/// - Tutar satırdan: SatirEderiTL (KDV hariç, iskonto sonrası, TL). Stok satırı = StokKart_FID > 0; diğerleri gider/hizmet (INDMASHIZ).
/// - Birim fiyat = SatirEderiTL / GIRENMIKTAR (ana birim başına TL).
/// - İptal faturalar hariç; tarih = fatura tarihi. Yetki: "{ISLEMKODU}Izleme" (FT_Alis, FT_AlisIK, FT_Mustahsil, FT_AlisIade).
/// </summary>
public sealed class AlisSorgulari(Veritabani db)
{
    public static readonly string[] Turler = ["FT_Alis", "FT_AlisIK", "FT_Mustahsil", "FT_AlisIade"];
    private const string Isaret = "CASE WHEN f.ISLEMKODU = 'FT_AlisIade' THEN -1 ELSE 1 END";
    private const string Tutar = "COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM - COALESCE(d.INDTL, 0), 0)";
    private const string Iade = "f.ISLEMKODU = 'FT_AlisIade'";
    private const string Stoklu = "d.StokKart_FID > 0";
    /// <summary>Gelir kalemi: adında "gelir" geçen hizmet kartı, "gelir vergisi" hariç (proje sahibi 2026-11-19: "Komisyon Geliri",
    /// "MP Kargo Destek Geliri" gelirdir; kart türü (TURU) ayırt etmiyor, hepsi "Hizmet"). Gider ve net alıştan çıkarılır, ayrı gösterilir.</summary>
    private const string Gelir = "(COALESCE(d.StokKart_FID, 0) <= 0 AND COALESCE(h.ACIKLAMA, '') LIKE '%gelir%' AND COALESCE(h.ACIKLAMA, '') NOT LIKE '%gelir vergi%')";
    private const string Gider = $"(COALESCE(d.StokKart_FID, 0) <= 0 AND NOT {Gelir})";

    private static string? Bos(string? s) => string.IsNullOrWhiteSpace(s) ? null : s.Trim();
    private static string Like(string s) => s.Replace("[", "[[]").Replace("%", "[%]").Replace("_", "[_]");

    private static string[] Izinli(Oturum o)
    {
        var t = Turler.Where(k => o.Yetki.Var(k + "Izleme")).ToArray();
        return t.Any(k => k != "FT_AlisIade") ? t : throw new YetkiHatasi("FT_AlisIzleme");
    }

    /// <summary>Ortak satır kaynağı (FATURADT + FATURA), dönem, izinli türler, şube yetkisi.</summary>
    private static (string Kaynak, DynamicParameters P) Taban(Oturum o, int yil, DateTime? bas, DateTime? bit)
    {
        var b = bas ?? new DateTime(yil, 1, 1);
        var e = bit ?? new DateTime(yil + 1, 1, 1);
        if (e <= b) throw new IstekHatasi("bit, bas'tan sonra olmalı.");
        var p = new DynamicParameters(new { bas = b, bit = e, turler = Izinli(o) });
        var sube = "";
        if (o.Yetki.Subeler is not null) { sube = " AND f.Sube_FID IN @subeler"; p.Add("subeler", o.Yetki.Subeler); }
        return ($"""
            FROM FATURADT d JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
            LEFT JOIN INDMASHIZ h ON h.IndMasHiz_ID = d.IndMasHiz_FID
            WHERE f.ISLEMKODU IN @turler AND COALESCE(f.Iptal, 0) = 0 AND f.TARIH >= @bas AND f.TARIH < @bit{sube}
            """, p);
    }

    private static (DateTime, DateTime) Donem(DynamicParameters p) => (p.Get<DateTime>("bas"), p.Get<DateTime>("bit"));

    // ---------- özet ----------

    public async Task<AlisOzeti> Ozet(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var (k, p) = Taban(o, yil, bas, bit);
        p.Add("yb", new DateTime(yil, 1, 1)); p.Add("ys", new DateTime(yil + 1, 1, 1));
        var kYil = k.Replace("f.TARIH >= @bas AND f.TARIH < @bit", "f.TARIH >= @yb AND f.TARIH < @ys");
        var sql = $"""
            SELECT SUM(CASE WHEN NOT ({Iade}) AND {Stoklu} THEN {Tutar} ELSE 0 END) AS StokAlisi,
                   SUM(CASE WHEN NOT ({Iade}) AND {Gider} THEN {Tutar} ELSE 0 END) AS Gider,
                   SUM(CASE WHEN NOT ({Iade}) AND {Gelir} THEN {Tutar} ELSE 0 END) AS Gelir,
                   SUM(CASE WHEN {Iade} THEN {Tutar} ELSE 0 END) AS Iade,
                   SUM(CASE WHEN {Gelir} THEN 0 ELSE {Isaret} * {Tutar} END) AS Net,
                   COUNT(DISTINCT CASE WHEN NOT ({Iade}) THEN f.Fatura_ID END) AS Fatura,
                   COUNT(DISTINCT CASE WHEN NOT ({Iade}) THEN f.CariKart_FID END) AS Tedarikci
            {k};

            SELECT CONVERT(char(7), f.TARIH, 120) AS Ay,
                   SUM(CASE WHEN NOT ({Iade}) AND {Stoklu} THEN {Tutar} ELSE 0 END) AS StokAlisi,
                   SUM(CASE WHEN NOT ({Iade}) AND {Gider} THEN {Tutar} ELSE 0 END) AS Gider,
                   SUM(CASE WHEN NOT ({Iade}) AND {Gelir} THEN {Tutar} ELSE 0 END) AS Gelir,
                   SUM(CASE WHEN {Iade} THEN {Tutar} ELSE 0 END) AS Iade
            {kYil}
            GROUP BY CONVERT(char(7), f.TARIH, 120) ORDER BY Ay;

            SELECT TOP 5 f.CariKart_FID AS CariId, MAX(f.HESAPKODU) AS Kod, MAX(f.HESAPADI) AS Ad, SUM(CASE WHEN {Gelir} THEN 0 ELSE {Isaret} * {Tutar} END) AS Net
            {k} GROUP BY f.CariKart_FID ORDER BY Net DESC;

            SELECT COUNT(DISTINCT COALESCE(d.Irsaliye_FID, -d.FaturaDT_ID)) AS Adet, COALESCE(SUM({Tutar}), 0) AS Tutar
            FROM FATURADT d WHERE d.ISLEMKODU = 'IR_Alis' AND COALESCE(d.Fatura_FID, 0) = 0;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var t = await g.ReadFirstAsync<AlisToplami>();
            var aylik = (await g.ReadAsync<AlisAyi>()).AsList();
            var top = (await g.ReadAsync<Tedarikci>()).AsList();
            var irs = await g.ReadFirstAsync<(int Adet, decimal Tutar)>();
            var pay = t.Net != 0 ? 100 * top.Sum(x => x.Net) / t.Net : 0;
            foreach (var x in top) x.Pay = t.Net != 0 ? 100 * x.Net / t.Net : 0;
            var (b, e) = Donem(p);
            return new AlisOzeti(b, e, t, aylik, Math.Round(pay, 1), top, irs.Adet, irs.Tutar,
                "Tutarlar satırlardan, KDV hariç, iskonto sonrası TL. Stok alışı = stok kartlı satırlar; gider = hizmet/masraf satırları (kargo, komisyon, maaş, kira…); gelir = adında 'gelir' geçen hizmet kartları (gelir vergisi hariç), gider ve net alışa girmez. Net = stok alışı + gider − iade. İptal faturalar hariç.");
        }, ct: ct);
    }

    // ---------- tedarikçi ----------

    public async Task<TedarikciRaporu> Tedarikciler(Oturum o, int yil, DateTime? bas, DateTime? bit, string? ara, CancellationToken ct)
    {
        var (k, p) = Taban(o, yil, bas, bit);
        if (Bos(ara) is { } a)
        {
            k += " AND (f.HESAPKODU LIKE @araBas OR f.HESAPADI LIKE @araIc)";
            p.Add("araBas", Veritabani.Ansi(Like(a) + "%", 30)); p.Add("araIc", Veritabani.Ansi("%" + Like(a) + "%", 90));
        }
        var sql = $"""
            WITH t AS (
                SELECT f.CariKart_FID AS CariId,
                       COUNT(DISTINCT CASE WHEN NOT ({Iade}) THEN f.Fatura_ID END) AS Fatura,
                       SUM(CASE WHEN NOT ({Iade}) AND {Stoklu} THEN {Tutar} ELSE 0 END) AS StokAlisi,
                       SUM(CASE WHEN NOT ({Iade}) AND {Gider} THEN {Tutar} ELSE 0 END) AS Gider,
                   SUM(CASE WHEN NOT ({Iade}) AND {Gelir} THEN {Tutar} ELSE 0 END) AS Gelir,
                       SUM(CASE WHEN {Iade} THEN {Tutar} ELSE 0 END) AS Iade,
                       SUM(CASE WHEN {Gelir} THEN 0 ELSE {Isaret} * {Tutar} END) AS Net,
                       COUNT(DISTINCT CASE WHEN {Stoklu} THEN d.StokKart_FID END) AS Urun,
                       MAX(f.TARIH) AS SonAlis, MAX(f.HESAPKODU) AS FKod, MAX(f.HESAPADI) AS FAd
                {k}
                GROUP BY f.CariKart_FID)
            SELECT TOP 1000 t.CariId, COALESCE(c.HESAPKODU, t.FKod) AS Kod, COALESCE(c.HESAPADI, t.FAd) AS Ad, c.IslemKodu AS Tur,
                   t.Fatura, t.StokAlisi, t.Gider, t.Gelir, t.Iade, t.Net, t.Urun, t.SonAlis,
                   COALESCE(c.BORC, 0) - COALESCE(c.ALACAK, 0) AS Bakiye,
                   CASE WHEN c.CARIDOVIZI IS NULL OR c.CARIDOVIZI IN ('', 'TL', 'TRY') THEN 'TL' ELSE c.CARIDOVIZI END AS Doviz
            FROM t LEFT JOIN CARIKART c ON c.CariKart_ID = t.CariId
            ORDER BY t.Net DESC;
            """;
        var liste = await db.Liste<Tedarikci>(o.FirmaId, sql, p, ct: ct);
        var toplam = liste.Sum(x => x.Net);
        foreach (var x in liste) x.Pay = toplam != 0 ? Math.Round(100 * x.Net / toplam, 2) : 0;
        var (b, e) = Donem(p);
        return new TedarikciRaporu(b, e, toplam, liste,
            "Net = alış − iade (KDV hariç TL). Bakiye güncel cari bakiyesidir (dönemden bağımsız, cari dövizinde); eksi = tedarikçiye borcumuz.");
    }

    // ---------- ürün ----------

    public async Task<UrunRaporu> Urunler(Oturum o, int yil, DateTime? bas, DateTime? bit, string? ara, int? grup, string? siralama, int? ilk, CancellationToken ct, bool supheliHaric = false)
    {
        var (k, p) = Taban(o, yil, bas, bit);
        var n = ilk ?? 500;
        if (n is < 1 or > 5000) throw new IstekHatasi("ilk 1–5000 arası olmalı.");
        p.Add("ilk", n);
        var sira = (Bos(siralama) ?? "tutar") switch
        {
            "tutar" => "Tutar DESC", "miktar" => "Miktar DESC", "artis" => "COALESCE(Degisim, -1E9) DESC", "dusus" => "COALESCE(Degisim, 1E9)",
            "son" => "SonAlis DESC", _ => throw new IstekHatasi("siralama: tutar | miktar | artis | dusus | son."),
        };
        var ek = "";
        if (Bos(ara) is { } a)
        {
            ek += " AND (s.STOKKODU LIKE @araBas OR s.STOKADI LIKE @araIc)";
            p.Add("araBas", Veritabani.Ansi(Like(a) + "%", 40)); p.Add("araIc", Veritabani.Ansi("%" + Like(a) + "%", 110));
        }
        if (grup is not null) { ek += " AND s.StokGrubu_FID = @grup"; p.Add("grup", grup); }
        if (supheliHaric) ek += " AND NOT ((y.EnDusuk > 0 AND y.EnYuksek / y.EnDusuk > 10) OR ABS(COALESCE(y.Degisim, 0)) > 300)";
        // Yalnız alış satırları (iade hariç) fiyat istatistiğine girer.
        var sql = $"""
            WITH a AS (
                SELECT d.StokKart_FID AS S, f.TARIH AS T, d.FaturaDT_ID AS I, f.CariKart_FID AS C, f.HESAPADI AS CA,
                       COALESCE(d.GIRENMIKTAR, 0) AS M, {Tutar} AS TU,
                       CASE WHEN d.GIRENMIKTAR > 0 AND {Tutar} > 0 THEN {Tutar} / d.GIRENMIKTAR END AS BF
                {k} AND {Stoklu} AND NOT ({Iade})),
            r AS (
                SELECT a.*, ROW_NUMBER() OVER (PARTITION BY S, CASE WHEN BF IS NULL THEN 1 ELSE 0 END ORDER BY T, I) AS Ilk,
                       ROW_NUMBER() OVER (PARTITION BY S, CASE WHEN BF IS NULL THEN 1 ELSE 0 END ORDER BY T DESC, I DESC) AS Son,
                       ROW_NUMBER() OVER (PARTITION BY S ORDER BY T DESC, I DESC) AS SonSatir
                FROM a),
            x AS (
                SELECT S, SUM(M) AS Miktar, SUM(TU) AS Tutar, COUNT(*) AS Alim,
                       MAX(CASE WHEN Ilk = 1 THEN BF END) AS IlkFiyat, MAX(CASE WHEN Son = 1 THEN BF END) AS SonFiyat,
                       MIN(BF) AS EnDusuk, MAX(BF) AS EnYuksek, MAX(T) AS SonAlis,
                       MAX(CASE WHEN SonSatir = 1 THEN CA END) AS SonTedarikci, COUNT(DISTINCT C) AS TedarikciSayisi
                FROM r GROUP BY S),
            y AS (
                SELECT x.*, CASE WHEN x.Miktar > 0 THEN x.Tutar / x.Miktar END AS OrtFiyat,
                       CASE WHEN x.IlkFiyat > 0 AND x.Alim > 1 THEN CAST(100 * (x.SonFiyat - x.IlkFiyat) / x.IlkFiyat AS decimal(18, 2)) END AS Degisim
                FROM x)
            SELECT TOP (@ilk) y.S AS StokId, s.STOKKODU AS Kod, s.STOKADI AS Ad, COALESCE(NULLIF(s.BIRIMTANIMADI, ''), s.BIRIMA) AS Birim, g.OZELKOD AS Grup,
                   y.Miktar, y.Tutar, y.Alim, y.OrtFiyat, y.IlkFiyat, y.SonFiyat, y.EnDusuk, y.EnYuksek, y.Degisim, y.SonAlis, y.SonTedarikci, y.TedarikciSayisi,
                   CAST(CASE WHEN (y.EnDusuk > 0 AND y.EnYuksek / y.EnDusuk > 10) OR ABS(COALESCE(y.Degisim, 0)) > 300 THEN 1 ELSE 0 END AS bit) AS Supheli,
                   COUNT(*) OVER () AS Toplam
            FROM y JOIN STOKKART s ON s.StokKart_ID = y.S LEFT JOIN OZELLIST g ON g.OzelList_ID = s.StokGrubu_FID
            WHERE 1 = 1{ek}
            ORDER BY {sira};
            """;
        var liste = await db.Liste<UrunAlisi>(o.FirmaId, sql, p, ct: ct);
        var (b, e) = Donem(p);
        return new UrunRaporu(b, e, liste.FirstOrDefault()?.Toplam ?? 0, liste,
            "Birim fiyat = satır tutarı / giren miktar (ana birim başına, KDV hariç, iskontolu, TL). Değişim = son ↔ ilk alış fiyatı (dönem içi, en az 2 alım). Şüpheli: en yüksek/en düşük > 10 kat ya da değişim > %300 (muhtemelen birim/miktar girişi hatası).");
    }

    // ---------- fiyat geçmişi ----------

    public async Task<FiyatGecmisi> Fiyat(Oturum o, int yil, int stokId, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var (k, p) = Taban(o, yil, bas ?? new DateTime(2000, 1, 1), bit);
        p.Add("id", stokId);
        var sql = $"""
            SELECT STOKKODU AS Kod, STOKADI AS Ad, COALESCE(NULLIF(BIRIMTANIMADI, ''), BIRIMA) AS Birim FROM STOKKART WHERE StokKart_ID = @id;

            SELECT f.TARIH AS Tarih, f.Fatura_ID AS FaturaId, f.FATURANO AS FaturaNo, f.HESAPADI AS Tedarikci,
                   COALESCE(d.GIRENMIKTAR, 0) AS Miktar, {Tutar} AS Tutar, {Tutar} / d.GIRENMIKTAR AS BirimFiyat,
                   CASE WHEN f.PARABIRIMI IS NULL OR f.PARABIRIMI IN ('', 'TL', 'TRY') THEN 'TL' ELSE f.PARABIRIMI END AS Doviz
            {k} AND d.StokKart_FID = @id AND NOT ({Iade}) AND d.GIRENMIKTAR > 0
            ORDER BY f.TARIH, d.FaturaDT_ID;
            """;
        // Verim'in kendi "son alış fiyatı" (DVZBIRIMFIYAT: belge birimi, iskonto öncesi) karşılaştırma için.
        var verimSon = await db.Liste<decimal?>(o.FirmaId,
            "SELECT TOP 1 SonSatisFiyati FROM dbo.[FN$SonAlisSatisKdvsi](@id, 'Alis')", new { id = stokId }, ct: ct);
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var s = await g.ReadFirstOrDefaultAsync<(string? Kod, string? Ad, string? Birim)>();
            if (s.Kod is null && s.Ad is null) throw new BulunamadiHatasi($"Stok {stokId} bulunamadı.");
            return new FiyatGecmisi(stokId, s.Kod, s.Ad, s.Birim, (await g.ReadAsync<FiyatSatiri>()).AsList(), verimSon.FirstOrDefault(),
                "Bütün alışlar (yıl başı süzgeci yok, iade hariç). Birim fiyat ana birim başına, KDV hariç, iskontolu TL.");
        }, ct: ct);
    }

    // ---------- gider ----------

    public async Task<GiderRaporu> GiderAnalizi(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var (k, p) = Taban(o, yil, bas, bit);
        p.Add("yb", new DateTime(yil, 1, 1)); p.Add("ys", new DateTime(yil + 1, 1, 1));
        var kYil = k.Replace("f.TARIH >= @bas AND f.TARIH < @bit", "f.TARIH >= @yb AND f.TARIH < @ys");
        var sql = $"""
            SELECT d.IndMasHiz_FID AS KartId, COALESCE(MAX(h.ACIKLAMA), MAX(NULLIF(d.ACIKLAMA, '')), MAX(d.KODU), '(tanımsız)') AS Ad,
                   COUNT(*) AS Satir, COUNT(DISTINCT f.Fatura_ID) AS Fatura, SUM({Isaret} * {Tutar}) AS Tutar,
                   CAST(MAX(CASE WHEN {Gelir} THEN 1 ELSE 0 END) AS bit) AS Gelir
            {k} AND COALESCE(d.StokKart_FID, 0) <= 0
            GROUP BY d.IndMasHiz_FID, CASE WHEN d.IndMasHiz_FID > 0 THEN NULL ELSE COALESCE(NULLIF(d.ACIKLAMA, ''), d.KODU) END
            ORDER BY Tutar DESC;

            SELECT CONVERT(char(7), f.TARIH, 120) AS Ay, 0 AS StokAlisi, SUM(CASE WHEN {Gider} THEN {Isaret} * {Tutar} ELSE 0 END) AS Gider,
                   SUM(CASE WHEN {Gelir} THEN {Isaret} * {Tutar} ELSE 0 END) AS Gelir, 0 AS Iade
            {kYil} AND COALESCE(d.StokKart_FID, 0) <= 0
            GROUP BY CONVERT(char(7), f.TARIH, 120) ORDER BY Ay;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var kalem = (await g.ReadAsync<GiderKalemi>()).AsList();
            var aylik = (await g.ReadAsync<AlisAyi>()).AsList();
            var toplam = kalem.Where(x => !x.Gelir).Sum(x => x.Tutar);
            var gelir = kalem.Where(x => x.Gelir).Sum(x => x.Tutar);
            foreach (var x in kalem) x.Pay = x.Gelir ? 0 : toplam != 0 ? Math.Round(100 * x.Tutar / toplam, 2) : 0;
            var (b, e) = Donem(p);
            return new GiderRaporu(b, e, toplam, gelir, kalem, aylik,
                "Alış faturalarındaki stok kartı olmayan satırlar (hizmet/masraf kartı = INDMASHIZ), alış iadesindekiler düşülmüş, KDV hariç TL. Adında \"gelir\" geçen kartlar (gelir vergisi hariç) gelir olarak ayrıldı; gider toplamına girmez.");
        }, ct: ct);
    }

    // ---------- faturalanmamış irsaliye ----------

    public async Task<IrsaliyeRaporu> Irsaliyeler(Oturum o, CancellationToken ct)
    {
        Izinli(o);
        var sql = $"""
            SELECT TOP 1000 d.Irsaliye_FID AS IrsaliyeId, MAX(d.IRSALIYENO) AS No, MIN(d.ISLEMTARIHI) AS Tarih, MAX(d.CariKart_FID) AS CariId,
                   MAX(c.HESAPADI) AS Tedarikci, COUNT(*) AS Satir, SUM(COALESCE(d.GIRENMIKTAR, 0)) AS Miktar, SUM({Tutar}) AS Tutar,
                   DATEDIFF(day, MIN(d.ISLEMTARIHI), @bugun) AS Gun
            FROM FATURADT d LEFT JOIN CARIKART c ON c.CariKart_ID = d.CariKart_FID
            WHERE d.ISLEMKODU = 'IR_Alis' AND COALESCE(d.Fatura_FID, 0) = 0
            GROUP BY d.Irsaliye_FID ORDER BY Tarih;
            """;
        var l = await db.Liste<FaturasizIrsaliye>(o.FirmaId, sql, new { bugun = DateTime.Today }, ct: ct);
        return new IrsaliyeRaporu(l.Count, l.Sum(x => x.Tutar), l,
            "Alış irsaliyesi satırı olup faturası bağlanmamış (FATURADT.Fatura_FID boş). Gün = irsaliye tarihinden bugüne.");
    }
}
