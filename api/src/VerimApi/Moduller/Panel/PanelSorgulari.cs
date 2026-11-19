using Dapper;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Panel;

public sealed class Donem
{
    public decimal Miktar { get; set; }
    public decimal Tutar { get; set; }
    public int Belge { get; set; }
    public int Cari { get; set; }
}

public sealed class AySatiri
{
    public string Ay { get; set; } = "";
    public decimal Satis { get; set; }
    public decimal Alis { get; set; }
}

public sealed class Dilim
{
    public string? Ad { get; set; }
    public decimal Deger { get; set; }
}

public sealed class EnCok
{
    public int Id { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public decimal Miktar { get; set; }
    public decimal Tutar { get; set; }
}

public sealed class StokDegeri
{
    public decimal Deger { get; set; }
    public int StokluKart { get; set; }
    public int MaliyetliKart { get; set; }
}

public sealed record Karsilastirma(Donem Bu, Donem Onceki);

public sealed record PanelOzeti(
    DateTime Bas, DateTime Bit, DateTime OncekiBas,
    Karsilastirma? Satis, Karsilastirma? Alis, StokDegeri? StokDegeri,
    IReadOnlyList<AySatiri> Trend, IReadOnlyList<Dilim> StokDagilimi, string StokDagilimiOlcu,
    IReadOnlyList<EnCok> EnCokSatan, string Not);

/// <summary>
/// Rapor paneli (ana sayfa) özetleri. Kurallar docs/api/stok.md §2.5 ile aynı:
/// satış = FT_Satis/SatisIK/Ihracat − FT_SatisIade; alış = FT_Alis/AlisIK/Mustahsil/Ithalat − FT_AlisIade;
/// tutar = SatirEderiTL (KDV hariç, iskonto sonrası TL); yalnız stok kartlı satırlar; iptal faturalar hariç.
/// Yetki: satış → GenelRaporlar; alış ve stok değeri → maliyet yetkisi. Yetkisiz bölüm null döner.
/// </summary>
public sealed class PanelSorgulari(Veritabani db)
{
    private const string Satis = "('FT_Satis','FT_SatisIK','FT_Ihracat','FT_SatisIade')";
    private const string Alis = "('FT_Alis','FT_AlisIK','FT_Mustahsil','FT_Ithalat','FT_AlisIade')";
    private const string Iadeler = "('FT_SatisIade','FT_AlisIade')";
    private const string Isaret = $"CASE WHEN d.ISLEMKODU IN {Iadeler} THEN -1 ELSE 1 END";
    private const string Tutar = $"SUM({Isaret} * COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM - COALESCE(d.INDTL, 0), 0))";
    // Satışta çıkan, alışta giren miktar; iadelerde ters.
    private const string Miktar = """
        SUM(CASE d.ISLEMKODU WHEN 'FT_SatisIade' THEN -COALESCE(d.GIRENMIKTAR, 0) WHEN 'FT_AlisIade' THEN -COALESCE(d.CIKANMIKTAR, 0)
                 ELSE COALESCE(d.CIKANMIKTAR, 0) + COALESCE(d.GIRENMIKTAR, 0) END)
        """;

    private static string Suzgec(Oturum o) =>
        (o.Yetki.Depolar is null ? "" : " AND d.Depolar_FID IN @depolar") +
        (o.Yetki.Subeler is null ? "" : " AND f.Sube_FID IN @subeler");

    public async Task<PanelOzeti> Getir(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var b = bas ?? new DateTime(yil, 1, 1);
        var e = bit ?? new DateTime(yil + 1, 1, 1);
        if (e <= b) throw new IstekHatasi("bit, bas'tan sonra olmalı.");
        var ob = b - (e - b); // aynı uzunlukta önceki dönem

        var satisYetki = o.Yetki.Var("GenelRaporlar");
        var maliyet = o.Yetki.MaliyetGorur;
        var suz = Suzgec(o);
        var kaynak = $"""
            FROM FATURADT d JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
            WHERE d.StokKart_FID > 0 AND COALESCE(f.Iptal, 0) = 0{suz}
            """;
        string DonemSql(string kodlar, string b1, string b2) =>
            $"SELECT {Miktar} AS Miktar, {Tutar} AS Tutar, COUNT(DISTINCT d.Fatura_FID) AS Belge, COUNT(DISTINCT f.CariKart_FID) AS Cari {kaynak} AND d.ISLEMKODU IN {kodlar} AND d.ISLEMTARIHI >= {b1} AND d.ISLEMTARIHI < {b2};";

        var sql = $"""
            {DonemSql(Satis, "@bas", "@bit")}
            {DonemSql(Satis, "@ob", "@bas")}
            {DonemSql(Alis, "@bas", "@bit")}
            {DonemSql(Alis, "@ob", "@bas")}

            SELECT CONVERT(char(7), d.ISLEMTARIHI, 120) AS Ay,
                   SUM(CASE WHEN d.ISLEMKODU IN {Satis} THEN {Isaret} * COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM - COALESCE(d.INDTL, 0), 0) ELSE 0 END) AS Satis,
                   SUM(CASE WHEN d.ISLEMKODU IN {Alis} THEN {Isaret} * COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM - COALESCE(d.INDTL, 0), 0) ELSE 0 END) AS Alis
            {kaynak} AND d.ISLEMTARIHI >= @yilBas AND d.ISLEMTARIHI < @yilBit
              AND (d.ISLEMKODU IN {Satis} OR d.ISLEMKODU IN {Alis})
            GROUP BY CONVERT(char(7), d.ISLEMTARIHI, 120)
            ORDER BY Ay;

            SELECT TOP 5 d.StokKart_FID AS Id, MAX(s.STOKKODU) AS Kod, MAX(s.STOKADI) AS Ad, {Miktar} AS Miktar, {Tutar} AS Tutar
            FROM FATURADT d
            JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
            JOIN STOKKART s ON s.StokKart_ID = d.StokKart_FID
            WHERE d.StokKart_FID > 0 AND COALESCE(f.Iptal, 0) = 0{suz}
              AND d.ISLEMKODU IN {Satis} AND d.ISLEMTARIHI >= @bas AND d.ISLEMTARIHI < @bit
            GROUP BY d.StokKart_FID
            ORDER BY Tutar DESC;
            """;

        var p = new { bas = b, bit = e, ob, yilBas = new DateTime(yil, 1, 1), yilBit = new DateTime(yil + 1, 1, 1), depolar = o.Yetki.Depolar, subeler = o.Yetki.Subeler };
        var (satis, alis, trend, enCok) = await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var s1 = await g.ReadFirstAsync<Donem>();
            var s0 = await g.ReadFirstAsync<Donem>();
            var a1 = await g.ReadFirstAsync<Donem>();
            var a0 = await g.ReadFirstAsync<Donem>();
            var t = (await g.ReadAsync<AySatiri>()).AsList();
            var ec = (await g.ReadAsync<EnCok>()).AsList();
            return (new Karsilastirma(s1, s0), new Karsilastirma(a1, a0), t, ec);
        }, ct: ct);

        if (!maliyet) foreach (var t in trend) t.Alis = 0;

        // Stok değeri ve dağılımı: bugünkü mevcut (dönemden bağımsız), yetkili depolar.
        var depoSuz = o.Yetki.Depolar is null ? "" : " AND Depolar_FID IN @depolar";
        var stokSql = $"""
            WITH h AS (
                SELECT StokKart_FID, SUM(COALESCE(GIRENMIKTAR, 0) - COALESCE(CIKANMIKTAR, 0)) AS Mevcut FROM (
                    SELECT StokKart_FID, Depolar_FID, GIRENMIKTAR, CIKANMIKTAR FROM FATURADT WHERE StokKart_FID > 0{depoSuz}
                    UNION ALL
                    SELECT StokKart_FID, Depolar_FID, GIRENMIKTAR, CIKANMIKTAR FROM STOKFISIDT WHERE StokKart_FID > 0{depoSuz}) x
                GROUP BY StokKart_FID HAVING SUM(COALESCE(GIRENMIKTAR, 0) - COALESCE(CIKANMIKTAR, 0)) > 0
            ), af AS (
                SELECT f.StokKart_FID, MAX(f.BirimFiyati) AS Fiyat FROM FIYAT f JOIN FIYATGRUBU g ON g.FiyatGrubu_ID = f.FiyatGrubu_FID
                WHERE g.FiyatTurKodu = 'Alis_Fiyati' AND f.BirimFiyati > 0 GROUP BY f.StokKart_FID
            ), m AS (
                SELECT h.StokKart_FID, h.Mevcut, s.StokGrubu_FID,
                       COALESCE(NULLIF(s.ORTMALIYET, 0), af.Fiyat, NULLIF(s.ALISFIYATI, 0)) AS Maliyet
                FROM h JOIN STOKKART s ON s.StokKart_ID = h.StokKart_FID LEFT JOIN af ON af.StokKart_FID = h.StokKart_FID
            )
            SELECT CAST(SUM(Mevcut * COALESCE(Maliyet, 0)) AS decimal(19, 2)) AS Deger, COUNT(*) AS StokluKart,
                   SUM(CASE WHEN Maliyet IS NOT NULL THEN 1 ELSE 0 END) AS MaliyetliKart
            FROM m;

            WITH h AS (
                SELECT StokKart_FID, SUM(COALESCE(GIRENMIKTAR, 0) - COALESCE(CIKANMIKTAR, 0)) AS Mevcut FROM (
                    SELECT StokKart_FID, Depolar_FID, GIRENMIKTAR, CIKANMIKTAR FROM FATURADT WHERE StokKart_FID > 0{depoSuz}
                    UNION ALL
                    SELECT StokKart_FID, Depolar_FID, GIRENMIKTAR, CIKANMIKTAR FROM STOKFISIDT WHERE StokKart_FID > 0{depoSuz}) x
                GROUP BY StokKart_FID HAVING SUM(COALESCE(GIRENMIKTAR, 0) - COALESCE(CIKANMIKTAR, 0)) > 0
            ), af AS (
                SELECT f.StokKart_FID, MAX(f.BirimFiyati) AS Fiyat FROM FIYAT f JOIN FIYATGRUBU g ON g.FiyatGrubu_ID = f.FiyatGrubu_FID
                WHERE g.FiyatTurKodu = 'Alis_Fiyati' AND f.BirimFiyati > 0 GROUP BY f.StokKart_FID
            ), m AS (
                SELECT h.Mevcut, s.StokGrubu_FID,
                       {(maliyet ? "h.Mevcut * COALESCE(NULLIF(s.ORTMALIYET, 0), af.Fiyat, NULLIF(s.ALISFIYATI, 0), 0)" : "h.Mevcut")} AS Deger
                FROM h JOIN STOKKART s ON s.StokKart_ID = h.StokKart_FID LEFT JOIN af ON af.StokKart_FID = h.StokKart_FID
            ), gr AS (
                SELECT COALESCE(g.OZELKOD, '(grupsuz)') AS Ad, SUM(m.Deger) AS Deger,
                       ROW_NUMBER() OVER (ORDER BY SUM(m.Deger) DESC) AS Sira
                FROM m LEFT JOIN OZELLIST g ON g.OzelList_ID = m.StokGrubu_FID
                GROUP BY COALESCE(g.OZELKOD, '(grupsuz)')
            )
            SELECT CASE WHEN Sira <= 5 THEN Ad ELSE 'Diğer' END AS Ad, SUM(Deger) AS Deger
            FROM gr GROUP BY CASE WHEN Sira <= 5 THEN Ad ELSE 'Diğer' END, CASE WHEN Sira <= 5 THEN Sira ELSE 99 END
            ORDER BY CASE WHEN Sira <= 5 THEN Sira ELSE 99 END;
            """;
        var (deger, dagilim) = await db.Coklu(o.FirmaId, stokSql, new { depolar = o.Yetki.Depolar }, async g =>
            (await g.ReadFirstAsync<StokDegeri>(), (await g.ReadAsync<Dilim>()).AsList()), ct: ct);

        return new PanelOzeti(b, e, ob,
            satisYetki ? satis : null,
            maliyet ? alis : null,
            maliyet ? deger : null,
            satisYetki ? trend : [],
            dagilim, maliyet ? "deger" : "miktar",
            satisYetki ? enCok : [],
            "Tutarlar KDV hariç, iskonto sonrası TL; yalnız stok kartlı satırlar, iptal faturalar hariç. Stok değeri = pozitif mevcut × maliyet (ortalama maliyet, yoksa alış fiyat listesi, yoksa kart alış fiyatı); maliyeti bilinmeyen kartlar 0 sayılır.");
    }
}
