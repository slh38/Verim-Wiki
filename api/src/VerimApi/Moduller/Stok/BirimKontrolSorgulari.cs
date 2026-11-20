using Dapper;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Stok;

public sealed record SupheliAlisSatiri(int FaturaId, string? FaturaNo, DateTime? Tarih, string? Tedarikci, string? Birim, decimal Carpan,
    decimal Miktar, decimal AnaBirimMiktari, decimal BelgeBirimFiyati, string Doviz, decimal BirimMaliyet, decimal Sapma, bool Supheli);

public sealed record FiyatSapmasi(int StokId, string? Kod, string? Ad, string? AnaBirim, int Satir, decimal EnDusuk, decimal EnYuksek,
    decimal Oran, decimal Ortanca, IReadOnlyList<SupheliAlisSatiri> Satirlar);

public sealed record CarpanEksigi(int FaturaId, string? FaturaNo, DateTime? Tarih, string? Tur, int StokId, string? Kod, string? Ad,
    string? AnaBirim, string? SatirBirimi, decimal Carpan, decimal Miktar);

public sealed record BirimKontrolu(decimal Esik, int AlisliStok, IReadOnlyList<FiyatSapmasi> FiyatSapmalari, IReadOnlyList<CarpanEksigi> CarpanEksikleri, string Not);

/// <summary>
/// Birim tutarsızlığı kontrolü (bu mali yıl, iptal hariç):
/// 1. Fiyat sapması: aynı stokun alış birim maliyetleri (ana birim başına, KDV hariç, iskontolu) arasında en düşük/en yüksek oranı eşiği (varsayılan 5) aşıyor.
///    Satır, kendisi dışındaki satırların ortancasından eşik kadar sapıyorsa "şüpheli" işaretlenir. Genelde birim (adet/koli) ya da çarpan yanlış girilmiştir.
/// 2. Çarpan eksiği: satırın birimi stokun ana biriminden farklı ama çarpan 1 (miktar ana birime çevrilmemiş). Bütün fatura türleri (stok miktarını bozar).
/// </summary>
public sealed class BirimKontrolSorgulari(Veritabani db)
{
    private sealed class AlisSatiri
    {
        public int StokId { get; set; }
        public string? Kod { get; set; }
        public string? Ad { get; set; }
        public string? AnaBirim { get; set; }
        public int FaturaId { get; set; }
        public string? FaturaNo { get; set; }
        public DateTime? Tarih { get; set; }
        public string? Tedarikci { get; set; }
        public string? Birim { get; set; }
        public decimal Carpan { get; set; }
        public decimal Miktar { get; set; }
        public decimal AnaBirimMiktari { get; set; }
        public decimal BelgeBirimFiyati { get; set; }
        public string Doviz { get; set; } = "TL";
        public decimal BirimMaliyet { get; set; }
    }

    private static decimal Ortanca(IEnumerable<decimal> x)
    {
        var a = x.OrderBy(v => v).ToArray();
        if (a.Length == 0) return 0;
        return a.Length % 2 == 1 ? a[a.Length / 2] : (a[a.Length / 2 - 1] + a[a.Length / 2]) / 2;
    }

    public async Task<BirimKontrolu> Getir(Oturum o, decimal esik, int? stokId, CancellationToken ct)
    {
        if (!o.Yetki.MaliyetGorur) throw new YetkiHatasi(YetkiServisi.MaliyetKodu);
        if (esik < 2 || esik > 1000) throw new IstekHatasi("oran 2 ile 1000 arasında olmalı.");
        var stokSuz = stokId is null ? "" : " AND d.StokKart_FID = @stok";

        var sql = $"""
            SELECT d.StokKart_FID AS StokId, s.STOKKODU AS Kod, s.STOKADI AS Ad, s.BIRIMA AS AnaBirim,
                   f.Fatura_ID AS FaturaId, f.FATURANO AS FaturaNo, f.TARIH AS Tarih, f.HESAPADI AS Tedarikci,
                   d.BIRIMI AS Birim, COALESCE(d.REFCARP, 1) AS Carpan, COALESCE(d.MIKTARI, 0) AS Miktar, d.GIRENMIKTAR AS AnaBirimMiktari,
                   COALESCE(d.BIRIMFIYAT, 0) AS BelgeBirimFiyati,
                   CASE WHEN f.PARABIRIMI IS NULL OR f.PARABIRIMI IN ('', 'TL', 'TRY') THEN 'TL' ELSE f.PARABIRIMI END AS Doviz,
                   d.SatirEderiTL / d.GIRENMIKTAR AS BirimMaliyet
            FROM FATURADT d
            JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
            JOIN STOKKART s ON s.StokKart_ID = d.StokKart_FID
            WHERE d.ISLEMKODU IN ('FT_Alis', 'FT_AlisIK', 'FT_Mustahsil') AND COALESCE(f.Iptal, 0) = 0
              AND d.StokKart_FID > 0 AND d.GIRENMIKTAR > 0 AND d.SatirEderiTL > 0{stokSuz}
            ORDER BY d.StokKart_FID, f.TARIH, d.FaturaDT_ID;

            SELECT f.Fatura_ID AS FaturaId, f.FATURANO AS FaturaNo, f.TARIH AS Tarih, d.ISLEMKODU AS Tur,
                   d.StokKart_FID AS StokId, s.STOKKODU AS Kod, s.STOKADI AS Ad, s.BIRIMA AS AnaBirim, d.BIRIMI AS SatirBirimi,
                   COALESCE(d.REFCARP, 1) AS Carpan, COALESCE(d.MIKTARI, 0) AS Miktar
            FROM FATURADT d
            JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
            JOIN STOKKART s ON s.StokKart_ID = d.StokKart_FID
            WHERE COALESCE(f.Iptal, 0) = 0 AND d.StokKart_FID > 0 AND (d.GIRENMIKTAR > 0 OR d.CIKANMIKTAR > 0)
              AND COALESCE(d.REFCARP, 1) = 1
              AND LTRIM(RTRIM(COALESCE(d.BIRIMI, ''))) <> '' AND LTRIM(RTRIM(COALESCE(s.BIRIMA, ''))) <> ''
              AND UPPER(LTRIM(RTRIM(d.BIRIMI))) <> UPPER(LTRIM(RTRIM(s.BIRIMA))){stokSuz}
            ORDER BY f.TARIH DESC, d.FaturaDT_ID DESC;
            """;

        var (alislar, carpan) = await db.Coklu(o.FirmaId, sql, new { stok = stokId }, async g =>
            ((await g.ReadAsync<AlisSatiri>()).AsList(), (await g.ReadAsync<CarpanEksigi>()).AsList()), ct: ct);

        var sapmalar = new List<FiyatSapmasi>();
        foreach (var grup in alislar.GroupBy(a => a.StokId))
        {
            var s = grup.ToList();
            if (s.Count < 2) continue;
            var min = s.Min(x => x.BirimMaliyet); var max = s.Max(x => x.BirimMaliyet);
            if (min <= 0 || max / min < esik) continue;
            var satirlar = s.Select((x, i) =>
            {
                // Satırın sapması: kendisi dışındaki satırların ortancasına oranı (büyük/küçük hangisi ise).
                var digerleri = Ortanca(s.Where((_, j) => j != i).Select(y => y.BirimMaliyet));
                var sapma = digerleri > 0 ? Math.Max(x.BirimMaliyet / digerleri, digerleri / x.BirimMaliyet) : 0;
                return new SupheliAlisSatiri(x.FaturaId, x.FaturaNo, x.Tarih, x.Tedarikci, x.Birim, x.Carpan, x.Miktar, x.AnaBirimMiktari,
                    x.BelgeBirimFiyati, x.Doviz, x.BirimMaliyet, Math.Round(sapma, 2), sapma >= esik);
            }).ToList();
            var ilk = s[0];
            sapmalar.Add(new FiyatSapmasi(grup.Key, ilk.Kod, ilk.Ad, ilk.AnaBirim, s.Count, min, max, Math.Round(max / min, 1),
                Ortanca(s.Select(x => x.BirimMaliyet)), satirlar));
        }

        return new BirimKontrolu(esik, alislar.Select(a => a.StokId).Distinct().Count(),
            sapmalar.OrderByDescending(x => x.Oran).ToList(), carpan,
            $"Bu mali yıl, iptal faturalar hariç. Fiyat sapması: aynı stokun alış birim maliyetleri arasında en az {esik:0.#} kat fark; "
            + "\"şüpheli\" satır diğer alışların ortancasından o kadar sapan satırdır (iki alışlı stokta ikisi de işaretlenir). "
            + "Çarpan eksiği: satır birimi stokun ana biriminden farklı ama çarpan 1, yani miktar ana birime çevrilmemiş. Düzeltme Verim'de faturada yapılır.");
    }
}
