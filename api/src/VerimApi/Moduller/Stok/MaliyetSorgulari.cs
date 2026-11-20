using Dapper;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Stok;

/// <summary>Bir maliyet yönteminin sonucu.</summary>
/// <param name="Siradaki">Bir sonraki satışın birim maliyeti (FIFO: en eski parti, LIFO: en yeni parti, ortalama: ortalama, son alış: son alış).</param>
/// <param name="StokDegeri">Kalan stoğun bu yöntemle değeri.</param>
/// <param name="Smm">Dönemde satılan malın maliyeti (satış − satış iadesi).</param>
public sealed record MaliyetYontemi(string Kod, string Ad, decimal? Siradaki, decimal StokDegeri, decimal? StokBirim, decimal Smm, decimal BrutKar, decimal? BrutKarOrani);

public sealed record MaliyetFiyati(string Grup, string? Birim, decimal Fiyat, bool KdvDahil, decimal KdvHaric, bool AnaBirim);

public sealed record MaliyetPartisi(DateTime? Tarih, string? Islem, decimal Miktar, decimal BirimMaliyet, bool Tahmini);

public sealed record StokMaliyeti(
    int StokId, string? Kod, string? Ad, string? Birim, decimal Kdv,
    decimal Mevcut, IReadOnlyList<MaliyetYontemi> Yontemler,
    decimal SatisMiktari, decimal SatisTutari, decimal? OrtalamaSatisFiyati, decimal? SonSatisFiyati, DateTime? SonSatisTarihi,
    decimal? SonAlisMaliyeti, DateTime? SonAlisTarihi, decimal? SonUretimMaliyeti, DateTime? SonUretimTarihi,
    IReadOnlyList<MaliyetFiyati> Fiyatlar, IReadOnlyList<MaliyetPartisi> FifoPartileri,
    decimal TahminiMiktar, decimal EksiyeDusen, decimal? VerimOrtalamaMaliyet,
    decimal? AlisMinimum, decimal? AlisMaksimum, string Not);

/// <summary>
/// Stok kartı maliyet ve kâr: hareketli ağırlıklı ortalama, FIFO, LIFO ve son alış maliyeti; satış fiyat listeleri ve gerçekleşen satışla kâr.
/// Kapsam: oturumdaki firma veritabanı (bir mali yıl), bütün depolar (maliyet şirket düzeyindedir). Kurallar: docs/api/stok.md → "Maliyet ve kâr".
/// </summary>
public sealed class MaliyetSorgulari(Veritabani db)
{
    private static readonly HashSet<string> AlisGirisi = ["FT_Alis", "FT_AlisIK", "FT_Mustahsil", "IR_Alis"];
    private static readonly HashSet<string> SatisCikisi = ["FT_Satis", "FT_SatisIK", "FT_Ihracat"];
    private const string Transfer = "ST_DepoTransferi";

    private sealed class Satir
    {
        public DateTime? Tarih { get; set; }
        public string? Kod { get; set; }
        public string Kaynak { get; set; } = "";
        public decimal Giren { get; set; }
        public decimal Cikan { get; set; }
        public decimal Tutar { get; set; }          // FATURADT: KDV hariç iskontolu TL
        public decimal BirimMaliyet { get; set; }   // STOKFISIDT
    }

    private sealed class Parti(DateTime? tarih, string? islem, decimal miktar, decimal birim, bool tahmini)
    {
        public DateTime? Tarih = tarih; public string? Islem = islem; public decimal Miktar = miktar; public decimal Birim = birim; public bool Tahmini = tahmini;
    }

    public async Task<StokMaliyeti> Hesapla(Oturum o, int id, CancellationToken ct)
    {
        if (!o.Yetki.MaliyetGorur) throw new YetkiHatasi(YetkiServisi.MaliyetKodu);

        var sql = """
            SELECT StokKart_ID AS Id, STOKKODU AS Kod, STOKADI AS Ad, COALESCE(NULLIF(BIRIMTANIMADI, ''), BIRIMA) AS Birim, BIRIMA AS AnaBirim,
                   COALESCE(KDV, 0) AS Kdv, ALISFIYATI AS AlisFiyati, ORTMALIYET AS OrtMaliyet
            FROM STOKKART WHERE StokKart_ID = @id;

            SELECT x.Tarih, x.Kod, x.Kaynak, x.Giren, x.Cikan, x.Tutar, x.BirimMaliyet
            FROM (
                SELECT d.ISLEMTARIHI AS Tarih, d.ISLEMKODU AS Kod, 'F' AS Kaynak, d.FaturaDT_ID AS SatirId,
                       COALESCE(d.GIRENMIKTAR, 0) AS Giren, COALESCE(d.CIKANMIKTAR, 0) AS Cikan,
                       COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM - COALESCE(d.INDTL, 0), 0) AS Tutar, CAST(0 AS decimal(18,6)) AS BirimMaliyet
                FROM FATURADT d LEFT JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
                WHERE d.StokKart_FID = @id AND COALESCE(f.Iptal, 0) = 0
                UNION ALL
                SELECT d.ISLEMTARIHI, d.ISLEMKODU, 'S', d.StokFisiDT_ID,
                       COALESCE(d.GIRENMIKTAR, 0), COALESCE(d.CIKANMIKTAR, 0), 0,
                       CASE WHEN d.BIRIMMALIYET > 0 THEN d.BIRIMMALIYET
                            WHEN d.TOPLAMMALIYET > 0 AND d.GIRENMIKTAR > 0 THEN d.TOPLAMMALIYET / d.GIRENMIKTAR ELSE 0 END
                FROM STOKFISIDT d
                WHERE d.StokKart_FID = @id AND d.ISLEMKODU <> 'ST_DepoTransferi'
            ) x
            ORDER BY x.Tarih, CASE WHEN x.Giren > 0 THEN 0 ELSE 1 END, x.Kaynak, x.SatirId;

            SELECT g.Tanim AS Grup, f.Birimi AS Birim, f.BirimFiyati AS Fiyat,
                   CAST(CASE WHEN g.KdvDurumKodu = 'Kdv_Dahil' THEN 1 ELSE 0 END AS bit) AS KdvDahil, g.FiyatTurKodu AS Tur
            FROM FIYAT f JOIN FIYATGRUBU g ON g.FiyatGrubu_ID = f.FiyatGrubu_FID
            WHERE f.StokKart_FID = @id AND COALESCE(f.BirimFiyati, 0) > 0
              AND (f.ParaBirimi IS NULL OR f.ParaBirimi IN ('', 'TL', 'TRY'))
            ORDER BY g.SiraNo, f.Birimi;
            """;

        var (kart, satirlar, fiyatSatirlari) = await db.Coklu(o.FirmaId, sql, new { id }, async g =>
        {
            var k = await g.ReadFirstOrDefaultAsync<(int Id, string? Kod, string? Ad, string? Birim, string? AnaBirim, decimal Kdv, decimal? AlisFiyati, decimal? OrtMaliyet)>();
            var s = (await g.ReadAsync<Satir>()).AsList();
            var f = (await g.ReadAsync<(string Grup, string? Birim, decimal Fiyat, bool KdvDahil, string? Tur)>()).AsList();
            return (k, s, f);
        }, ct: ct);
        if (kart.Id == 0) throw new BulunamadiHatasi($"Stok {id} bulunamadı.");

        // Maliyeti bilinmeyen giriş (çoğunlukla devir) için yedek: dönemin ilk bilinen giriş maliyeti → kart alış fiyatı → alış fiyat listesi.
        decimal? Bilinen(Satir s) =>
            s.Giren <= 0 ? null
            : s.Kaynak == "F" ? (s.Kod is not null && AlisGirisi.Contains(s.Kod) && s.Tutar > 0 ? s.Tutar / s.Giren : null)
            : s.BirimMaliyet > 0 ? s.BirimMaliyet : null;
        var alisListesi = fiyatSatirlari.Where(f => f.Tur == "Alis_Fiyati" && (f.Birim is null || f.Birim == kart.AnaBirim)).Select(f => (decimal?)f.Fiyat).FirstOrDefault();
        var yedek = satirlar.Select(Bilinen).FirstOrDefault(c => c is not null)
                    ?? (kart.AlisFiyati > 0 ? kart.AlisFiyati : null) ?? alisListesi ?? 0m;

        // Yöntem durumları
        decimal ortMiktar = 0, ortDeger = 0, ortBirim = yedek;
        var fifo = new List<Parti>(); var lifo = new List<Parti>();
        decimal fifoAcik = 0, lifoAcik = 0;              // eksiye düşen (önce satılıp sonra girilen) miktar
        decimal smmOrt = 0, smmFifo = 0, smmLifo = 0, smmSon = 0;
        decimal satisMiktari = 0, satisTutari = 0, tahmini = 0, eksiyeDusen = 0;
        decimal? alisMin = null, alisMax = null;
        decimal? sonAlis = null, sonSatis = null, sonUretim = null; DateTime? sonAlisTarihi = null, sonSatisTarihi = null, sonUretimTarihi = null;

        static decimal Tuket(List<Parti> partiler, decimal miktar, bool fifoMu, ref decimal acik)
        {
            decimal maliyet = 0;
            while (miktar > 0 && partiler.Count > 0)
            {
                var p = fifoMu ? partiler[0] : partiler[^1];
                var al = Math.Min(p.Miktar, miktar);
                maliyet += al * p.Birim; p.Miktar -= al; miktar -= al;
                if (p.Miktar <= 0) partiler.Remove(p);
            }
            acik += miktar; // parti kalmadı: stok eksiye düştü
            return maliyet;
        }
        static void Ekle(List<Parti> partiler, Parti p, ref decimal acik)
        {
            var kapat = Math.Min(acik, p.Miktar); acik -= kapat; p.Miktar -= kapat;
            if (p.Miktar > 0) partiler.Add(p);
        }

        foreach (var s in satirlar)
        {
            if (s.Kod == Transfer) continue;
            if (s.Giren > 0)
            {
                var bilinen = Bilinen(s);
                bool iade = s.Kod is "FT_SatisIade" or "IR_KonsinyeCikis";
                decimal birim;
                bool tah = false;
                if (bilinen is decimal b) birim = b;
                else if (iade || ortMiktar > 0) birim = ortBirim;            // iade ve maliyetsiz sayım fazlası: o anki ortalama
                else { birim = yedek; tah = true; tahmini += s.Giren; }        // maliyetsiz devir vb.

                if (s.Kod is not null && AlisGirisi.Contains(s.Kod) && bilinen is decimal ab)
                {
                    sonAlis = ab; sonAlisTarihi = s.Tarih;
                    alisMin = alisMin is null ? ab : Math.Min(alisMin.Value, ab); alisMax = alisMax is null ? ab : Math.Max(alisMax.Value, ab);
                }
                if (s.Kod == "ST_UretimGiris" && bilinen is decimal ub) { sonUretim = ub; sonUretimTarihi = s.Tarih; }

                // Ortalama
                if (ortMiktar <= 0) { ortMiktar += s.Giren; ortDeger = Math.Max(ortMiktar, 0) * birim; ortBirim = birim; }
                else { ortMiktar += s.Giren; ortDeger += s.Giren * birim; ortBirim = ortDeger / ortMiktar; }
                Ekle(fifo, new Parti(s.Tarih, s.Kod, s.Giren, birim, tah), ref fifoAcik);
                Ekle(lifo, new Parti(s.Tarih, s.Kod, s.Giren, birim, tah), ref lifoAcik);

                if (s.Kod == "FT_SatisIade")
                {
                    satisMiktari -= s.Giren; satisTutari -= s.Tutar;
                    var m = s.Giren * birim; smmOrt -= m; smmFifo -= m; smmLifo -= m; smmSon -= s.Giren * (sonAlis ?? sonUretim ?? birim);
                }
            }
            if (s.Cikan > 0)
            {
                if (ortMiktar - s.Cikan < 0) eksiyeDusen += Math.Min(s.Cikan, s.Cikan - ortMiktar);
                var mOrt = s.Cikan * ortBirim;
                ortMiktar -= s.Cikan; ortDeger = ortMiktar > 0 ? ortDeger - mOrt : 0;
                var mFifo = Tuket(fifo, s.Cikan, true, ref fifoAcik) + 0;
                var mLifo = Tuket(lifo, s.Cikan, false, ref lifoAcik);
                if (s.Kod is not null && SatisCikisi.Contains(s.Kod))
                {
                    satisMiktari += s.Cikan; satisTutari += s.Tutar;
                    smmOrt += mOrt; smmFifo += mFifo; smmLifo += mLifo; smmSon += s.Cikan * (sonAlis ?? sonUretim ?? ortBirim);
                    if (s.Tutar > 0) { sonSatis = s.Tutar / s.Cikan; sonSatisTarihi = s.Tarih; }
                }
            }
        }
        // Eksiye düşen çıkışların maliyeti partiden gelmediği için FIFO/LIFO SMM'ine ortalamayla eklenir (yaklaşık).
        if (fifoAcik > 0) smmFifo += fifoAcik * ortBirim;
        if (lifoAcik > 0) smmLifo += lifoAcik * ortBirim;

        var mevcut = ortMiktar;
        decimal Deger(List<Parti> p) => p.Sum(x => x.Miktar * x.Birim);
        decimal? Birim(decimal deger) => mevcut > 0 ? deger / mevcut : null;
        MaliyetYontemi Yontem(string kod, string ad, decimal? siradaki, decimal deger, decimal smm) =>
            new(kod, ad, siradaki, deger, Birim(deger), smm, satisTutari - smm, satisTutari > 0 ? (satisTutari - smm) / satisTutari : null);

        var yontemler = new List<MaliyetYontemi>
        {
            Yontem("ortalama", "Ağırlıklı ortalama", ortBirim, Math.Max(mevcut, 0) * ortBirim, smmOrt),
            Yontem("fifo", "FIFO (ilk giren ilk çıkar)", fifo.Count > 0 ? fifo[0].Birim : null, Deger(fifo), smmFifo),
            Yontem("lifo", "LIFO (son giren ilk çıkar)", lifo.Count > 0 ? lifo[^1].Birim : null, Deger(lifo), smmLifo),
            sonAlis is null && sonUretim is not null
                ? Yontem("son", "Son üretim maliyeti", sonUretim, Math.Max(mevcut, 0) * sonUretim.Value, smmSon)
                : Yontem("son", "Son alış fiyatı", sonAlis, Math.Max(mevcut, 0) * (sonAlis ?? 0), smmSon),
        };

        var kdvCarpan = 1 + kart.Kdv / 100m;
        var fiyatlar = fiyatSatirlari.Where(f => f.Tur == "Satis_Fiyati").Select(f => new MaliyetFiyati(
            f.Grup, f.Birim, f.Fiyat, f.KdvDahil, f.KdvDahil ? f.Fiyat / kdvCarpan : f.Fiyat,
            f.Birim is null || f.Birim == kart.AnaBirim)).ToList();

        return new StokMaliyeti(id, kart.Kod, kart.Ad, kart.Birim, kart.Kdv, mevcut, yontemler,
            satisMiktari, satisTutari, satisMiktari > 0 ? satisTutari / satisMiktari : null, sonSatis, sonSatisTarihi,
            sonAlis, sonAlisTarihi, sonUretim, sonUretimTarihi, fiyatlar,
            fifo.Select(p => new MaliyetPartisi(p.Tarih, p.Islem, p.Miktar, p.Birim, p.Tahmini)).ToList(),
            tahmini, eksiyeDusen, kart.OrtMaliyet, alisMin, alisMax,
            "Bu mali yılın hareketleri, bütün depolar; depo transferi ve iptal faturalar hariç. Maliyetler KDV hariç, iskontolu, TL, ana birim başına. "
            + "Satış iadesi ve maliyetsiz sayım fazlası o anki ortalama maliyetle girer. Maliyeti bilinmeyen devir gibi girişler yılın ilk bilinen giriş maliyetiyle (yoksa kart alış fiyatıyla) tahmini değerlenir. "
            + "Fiyat listesi kârı KDV hariç fiyat üzerinden; ana birimde olmayan fiyatlar hesaba katılmaz.");
    }
}
