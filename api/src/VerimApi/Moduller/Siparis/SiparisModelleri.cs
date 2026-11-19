namespace VerimApi.Moduller.Siparis;

public sealed record SiparisSuzgeci(
    DateTime? Bas = null, DateTime? Bit = null,
    string? Tur = null,      // SP_AlinanSiparis… ya da alinan | verilen | teklif
    string? Durum = null,    // acik | kapali | DURUMKODU
    string? Kanal = null, string? Kargo = null, int? Cari = null,
    string? Ara = null, string? Siralama = null, int Sayfa = 1, int Boyut = 100);

public sealed class SiparisSatiri
{
    public int Id { get; set; }
    public DateTime? Tarih { get; set; }
    public string? No { get; set; }
    public string? Tur { get; set; }
    public int? CariId { get; set; }
    public string? CariKod { get; set; }
    public string? CariAd { get; set; }
    public string? Kanal { get; set; }
    public string? PazarYeriNo { get; set; }
    public string? Kargo { get; set; }
    public string? KargoTakip { get; set; }
    public string? Durum { get; set; }
    public DateTime? Teslim { get; set; }
    public string Doviz { get; set; } = "TL";
    public decimal AraToplam { get; set; }
    public decimal Kdv { get; set; }
    public decimal GenelToplam { get; set; }
    public decimal GenelToplamTL { get; set; }
    public int Satir { get; set; }
    public decimal Miktar { get; set; }
    public decimal Karsilanan { get; set; }
    public decimal Kalan { get; set; }
    public DateTime? IlkFatura { get; set; }
    internal int Toplam { get; set; }
}

public sealed class SiparisToplamlari
{
    public int Adet { get; set; }
    public decimal AraToplamTL { get; set; }
    public decimal KdvTL { get; set; }
    public decimal GenelToplamTL { get; set; }
}

public sealed record SiparisListesi(IReadOnlyList<SiparisSatiri> Kayitlar, int Toplam, int Sayfa, int Boyut, SiparisToplamlari Ozet, IReadOnlyList<string> Turler, string Not);

public sealed class SiparisKalemi
{
    public int Id { get; set; }
    public int? StokId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Varyant { get; set; }
    public string? Birim { get; set; }
    public decimal Miktar { get; set; }
    public decimal Karsilanan { get; set; }
    public decimal Kalan { get; set; }
    public decimal? BirimFiyat { get; set; }
    public decimal Tutar { get; set; }
    public decimal? KdvOrani { get; set; }
    public string? Durum { get; set; }
    public DateTime? Teslim { get; set; }
}

public sealed class BagliFatura
{
    public int Id { get; set; }
    public string? No { get; set; }
    public DateTime? Tarih { get; set; }
    public string? Tur { get; set; }
    public decimal Miktar { get; set; }
}

public sealed record SiparisAyrintisi(SiparisSatiri Baslik, IReadOnlyList<SiparisKalemi> Kalemler, IReadOnlyList<BagliFatura> Faturalar, string? Aciklama);

public sealed class DurumOzeti
{
    public string? Tur { get; set; }
    public string? Durum { get; set; }
    public int Adet { get; set; }
    public decimal Tutar { get; set; }
}

public sealed class AySiparis
{
    public string Ay { get; set; } = "";
    public int Adet { get; set; }
    public decimal Tutar { get; set; }
    public int Iptal { get; set; }
    public int Karsilanan { get; set; }
}

public sealed class KanalOzeti
{
    public string? Kanal { get; set; }
    public int Adet { get; set; }
    public decimal Tutar { get; set; }
    public int Iptal { get; set; }
    public decimal IptalOrani { get; set; }
    public decimal? OrtGun { get; set; }
}

public sealed class KargoOzeti
{
    public string? Kargo { get; set; }
    public int Adet { get; set; }
}

public sealed record SiparisOzeti(DateTime Bas, DateTime Bit, IReadOnlyList<DurumOzeti> Durumlar, IReadOnlyList<AySiparis> Aylik,
    IReadOnlyList<KanalOzeti> Kanallar, IReadOnlyList<KargoOzeti> Kargolar, decimal? OrtFaturalamaGun, string Not);

public sealed class AcikSatir
{
    public int SiparisId { get; set; }
    public string? No { get; set; }
    public string? Tur { get; set; }
    public DateTime? Tarih { get; set; }
    public DateTime? Teslim { get; set; }
    public int? Gecikme { get; set; }
    public string? CariAd { get; set; }
    public int? StokId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Varyant { get; set; }
    public string? Durum { get; set; }
    public decimal Miktar { get; set; }
    public decimal Kalan { get; set; }
    public string? Birim { get; set; }
    public decimal KalanTutar { get; set; }
}

public sealed class StokBekleyen
{
    public int StokId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public decimal Kalan { get; set; }
    public int Siparis { get; set; }
    public DateTime? EnErkenTeslim { get; set; }
    public decimal? Mevcut { get; set; }
    public decimal? Eksik { get; set; }
}

public sealed record AcikRaporu(string Tur, int SatirSayisi, decimal KalanTutar, int Geciken, IReadOnlyList<AcikSatir> Satirlar, IReadOnlyList<StokBekleyen> Stoklar, string Not);
