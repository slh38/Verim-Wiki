namespace VerimApi.Moduller.Uretim;

/// <summary>İş emri satırı (🟧 __URETIM). Durum API'nin tanımı: tamam | devam | bekliyor (docs/api/uretim.md).</summary>
public sealed class Emir
{
    public int Id { get; set; }
    public string? Parti { get; set; }
    public DateTime? Tarih { get; set; }
    public DateTime? Teslim { get; set; }
    public int? StokId { get; set; }
    public string? MamulKodu { get; set; }
    public string? MamulAdi { get; set; }
    public string? Grup { get; set; }
    /// <summary>ISLEMKODU: serbest etiket (Elitra: TEŞHİR/STOK…, Brango: müşteri/proje).</summary>
    public string? Etiket { get; set; }
    public int? SiparisId { get; set; }
    public string? SiparisNo { get; set; }
    public string? Cari { get; set; }
    public int? DepoId { get; set; }
    public string? Depo { get; set; }
    public string? Birim { get; set; }
    public decimal Plan { get; set; }
    public decimal Gerceklesen { get; set; }
    /// <summary>Emrin aşama sayısı (__ASAMAURT), biten (__URETIMBITTI) ve okutulan (hareketi olan) aşama.</summary>
    public int Asama { get; set; }
    public int Biten { get; set; }
    public int Okutulan { get; set; }
    public string? SonAsama { get; set; }
    public DateTime? SonHareket { get; set; }
    /// <summary>Tamamlanma tarihi: son okutma (aşama ya da GCFIS). Okutmasız emirde bilinmiyor (null).</summary>
    public DateTime? Bitis { get; set; }
    public string Durum { get; set; } = "";
    /// <summary>Gün: açık emirde bugün − teslim, tamamlananda bitiş − teslim (pozitifse gecikmiş).</summary>
    public int? Gecikme { get; set; }
    /// <summary>Planlanan maliyet (BIRIMFIYATI × URETIMMIKTARI). MaliyetIzleme yoksa null.</summary>
    public decimal? Maliyet { get; set; }
    internal int Toplam { get; set; }
}

public sealed record EmirListesi(int Toplam, IReadOnlyList<Emir> Emirler, string Not);

public sealed class OzetGostergeleri
{
    public int Emir { get; set; }
    public decimal Plan { get; set; }
    public decimal Gerceklesen { get; set; }
    public int Tamam { get; set; }
    public int Devam { get; set; }
    public int Bekliyor { get; set; }
    /// <summary>Tamamlanan emirlerde açılıştan bitişe ortalama gün.</summary>
    public decimal? OrtalamaGun { get; set; }
    public int GecTamamlanan { get; set; }
    public decimal? Maliyet { get; set; }
    /// <summary>Dönemden bağımsız: bugün açık emirler.</summary>
    public int AcikEmir { get; set; }
    public decimal AcikMiktar { get; set; }
    public int Geciken { get; set; }
    public int Acik30 { get; set; }
    /// <summary>Stoğa giren mamul (ST_UretimGiris; fiş tarihi = emir açılış tarihi) ve dönemdeki aşama okutması.</summary>
    public decimal Uretilen { get; set; }
    public int Okutma { get; set; }
}

public sealed class UretimAyi
{
    public string Ay { get; set; } = "";
    public int Acilan { get; set; }
    public decimal PlanMiktar { get; set; }
    public decimal Uretilen { get; set; }
    public decimal Okutulan { get; set; }
}

/// <summary>Aşama yükü: bekleyen = açık emirde okutulmamış ve bitmemiş aşama.</summary>
public sealed class AsamaYuku
{
    public int AsamaId { get; set; }
    public string Ad { get; set; } = "";
    public int? Sira { get; set; }
    public int BekleyenEmir { get; set; }
    public decimal BekleyenMiktar { get; set; }
    public int Hareket { get; set; }
    public decimal Islenen { get; set; }
}

public sealed class GrupToplami
{
    public string? Grup { get; set; }
    public int Emir { get; set; }
    public decimal Plan { get; set; }
    public decimal Gerceklesen { get; set; }
    public int Tamam { get; set; }
}

public sealed record UretimOzeti(bool Kullaniliyor, DateTime Bas, DateTime Bit, OzetGostergeleri? Gostergeler,
    IReadOnlyList<UretimAyi> Aylik, IReadOnlyList<AsamaYuku> Asamalar, IReadOnlyList<GrupToplami> Gruplar, string Not);

public sealed class EmirAsamasi
{
    public int AsamaId { get; set; }
    public string? Ad { get; set; }
    public int? Sira { get; set; }
    public decimal Islenen { get; set; }
    public int Hareket { get; set; }
    public DateTime? Son { get; set; }
    public bool Bitti { get; set; }
}

public sealed class AsamaHareketi
{
    public int Id { get; set; }
    public DateTime? Tarih { get; set; }
    public DateTime? Zaman { get; set; }
    public string? Islem { get; set; }
    public decimal Miktar { get; set; }
    public decimal? Miktar2 { get; set; }
    public decimal? Miktar3 { get; set; }
}

public sealed class HammaddeSatiri
{
    public string? Satir { get; set; }
    public string? Tur { get; set; }
    public int? StokId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Birim { get; set; }
    public decimal BirimMiktar { get; set; }
    public decimal Miktar { get; set; }
    public decimal? BirimFiyat { get; set; }
    public decimal? Tutar { get; set; }
}

public sealed class StokCikisi
{
    public int? StokId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Birim { get; set; }
    public decimal Miktar { get; set; }
    public decimal? Tutar { get; set; }
    public int Satir { get; set; }
    public DateTime? Son { get; set; }
}

public sealed class EmirBasligi
{
    public string? ReceteKodu { get; set; }
    public string? ReceteAdi { get; set; }
    public int? SiparisSatirId { get; set; }
    public string? SiparisUrunu { get; set; }
    public string? Aciklama { get; set; }
    public decimal? En { get; set; }
    public decimal? Boy { get; set; }
    public decimal? Yukseklik { get; set; }
    public string? EnAdi { get; set; }
    public string? BoyAdi { get; set; }
    public string? YukseklikAdi { get; set; }
    public decimal? BirimMaliyet { get; set; }
    public int? GirisFisi { get; set; }
    public int? CikisFisi { get; set; }
}

public sealed record EmirAyrintisi(Emir Emir, EmirBasligi Baslik, IReadOnlyList<EmirAsamasi> Asamalar,
    IReadOnlyList<AsamaHareketi> Hareketler, IReadOnlyList<HammaddeSatiri> Hammadde, IReadOnlyList<StokCikisi> Cikislar,
    IReadOnlyList<AsamaHareketi> Girisler, string Not);

public sealed class AsamaDonemi
{
    public string Donem { get; set; } = "";
    public int AsamaId { get; set; }
    public string Asama { get; set; } = "";
    public int Hareket { get; set; }
    public decimal Miktar { get; set; }
}

public sealed record AsamaRaporu(DateTime Bas, DateTime Bit, string Kirilim, IReadOnlyList<AsamaDonemi> Satirlar,
    IReadOnlyList<AsamaYuku> Asamalar, string Not);

public sealed class Parti
{
    public string? Ad { get; set; }
    public int Emir { get; set; }
    public decimal Plan { get; set; }
    public decimal Gerceklesen { get; set; }
    public int Tamam { get; set; }
    public int Okutulan { get; set; }
    public DateTime? Ilk { get; set; }
    public DateTime? Son { get; set; }
    public DateTime? SonUretim { get; set; }
    public decimal? Maliyet { get; set; }
}

public sealed record PartiRaporu(DateTime Bas, DateTime Bit, IReadOnlyList<Parti> Partiler, string Not);

public sealed record TuketimRaporu(DateTime Bas, DateTime Bit, decimal CikanTutar, int CikanSatir, int Emir,
    decimal GirenMiktar, decimal? GirenTutar, IReadOnlyList<StokCikisi> Hammaddeler, string Not);
