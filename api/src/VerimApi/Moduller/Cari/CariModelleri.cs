namespace VerimApi.Moduller.Cari;

public sealed record CariSuzgeci(
    string? Tur = null,       // IslemKodu: CRK_Alici, CRK_Satici…
    int? Grup = null,         // CariGrubu_FID
    string? Durum = null,     // Aktif | Pasif | null
    string? Bakiye = null,    // borclu | alacakli | sifir | bakiyeli | null
    string? Ara = null,       // kod başı / ad içi
    string? Siralama = null,  // bakiye (varsayılan, büyükten) | kod | ad | sonislem
    int Sayfa = 1,
    int Boyut = 50);

/// <summary>Raporlarda yalnız kod, ad, il, tür, grup; TC/telefon/adres/e-posta hiçbir uçta dönmez.</summary>
public sealed class CariSatiri
{
    public int Id { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Tur { get; set; }
    public string? Durum { get; set; }
    public int? GrupId { get; set; }
    public string? Grup { get; set; }
    public string? Il { get; set; }
    public string? Plasiyer { get; set; }
    public string Doviz { get; set; } = "TL";
    /// <summary>Cari dövizinde (CARIKART.BORC/ALACAK = Verim CARIEXTR toplamı).</summary>
    public decimal Borc { get; set; }
    public decimal Alacak { get; set; }
    public decimal Bakiye { get; set; }
    public DateTime? SonIslem { get; set; }
    public decimal? RiskLimiti { get; set; }
    public int? VadeGunu { get; set; }
    internal int Toplam { get; set; }
}

public sealed record Sayfali<T>(IReadOnlyList<T> Kayitlar, int Toplam, int Sayfa, int Boyut);

public sealed class EkstreSatiri
{
    public DateTime? Tarih { get; set; }
    public DateTime? Vade { get; set; }
    public string Kaynak { get; set; } = "";
    public int BelgeId { get; set; }
    public string? BelgeNo { get; set; }
    public string? IslemKodu { get; set; }
    public string? Islem { get; set; }
    public string? Aciklama { get; set; }
    public decimal Borc { get; set; }
    public decimal Alacak { get; set; }
    public decimal Bakiye { get; set; }
}

public sealed record Ekstre(int CariId, string Doviz, DateTime? Bas, DateTime? Bit, decimal Devreden, decimal ToplamBorc, decimal ToplamAlacak,
    decimal Bakiye, IReadOnlyList<EkstreSatiri> Satirlar, bool Kesildi);

/// <summary>Vade analizi kovası (cari dövizinde).</summary>
public sealed class Yaslandirma
{
    public int CariId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string Doviz { get; set; } = "TL";
    public decimal Bakiye { get; set; }
    public decimal Vadesiz { get; set; }
    public decimal G0_30 { get; set; }
    public decimal G31_60 { get; set; }
    public decimal G61_90 { get; set; }
    public decimal G90 { get; set; }
    public decimal Geciken { get; set; }
    public int EnEskiGun { get; set; }
    internal int Toplam { get; set; }
}

public sealed record YaslandirmaRaporu(DateTime Tarih, IReadOnlyList<Yaslandirma> Toplamlar, IReadOnlyList<Yaslandirma> Cariler, int Toplam, int Sayfa, int Boyut, string Not);

public sealed class AyHareket
{
    public string Ay { get; set; } = "";
    public decimal Borc { get; set; }
    public decimal Alacak { get; set; }
}

public sealed class UrunSatisi
{
    public int Id { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public decimal Miktar { get; set; }
    public decimal Tutar { get; set; }
}

public sealed record CariAyrintisi(CariSatiri Kart, IReadOnlyList<AyHareket> Aylik, Yaslandirma? Vade,
    decimal? SatisTutari, decimal? SatisMiktari, IReadOnlyList<UrunSatisi> EnCokAldigi);

public sealed class DovizOzeti
{
    public string Doviz { get; set; } = "TL";
    public int BorcluSayisi { get; set; }
    public decimal BorcluToplam { get; set; }
    public int AlacakliSayisi { get; set; }
    public decimal AlacakliToplam { get; set; }
}

public sealed class GrupBakiyesi
{
    public string? Grup { get; set; }
    public decimal Bakiye { get; set; }
    public int Cari { get; set; }
}

public sealed record CariOzeti(IReadOnlyList<DovizOzeti> Dovizler, IReadOnlyList<CariSatiri> EnCokBorclu, IReadOnlyList<CariSatiri> EnCokAlacakli,
    IReadOnlyList<GrupBakiyesi> Gruplar, Yaslandirma VadeToplami, string Not);
