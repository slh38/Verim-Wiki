namespace VerimApi.Moduller.Fatura;

public sealed record FaturaSuzgeci(
    DateTime? Bas = null, DateTime? Bit = null,
    string? Tur = null,      // ISLEMKODU (FT_Satis…) ya da grup: satis | alis | iade
    string? Ebelge = null,   // efatura | earsiv | var | yok
    string? Durum = null,    // EFaturaDurumu (Onaylandı, Reddedildi…)
    string? Kanal = null,    // OZELKOD (TRD, HB…)
    string? Odeme = null,    // KAPATMA (Pos Kart, Nakit…)
    int? Sube = null, int? Cari = null,
    string? Iptal = null,    // haric (varsayılan) | dahil | yalniz
    string? Ara = null,      // fatura no / belge no / cari kodu-adı
    string? Siralama = null, // tarih (varsayılan, yeniden eskiye) | tutar
    int Sayfa = 1, int Boyut = 100);

public sealed class FaturaSatiri
{
    public int Id { get; set; }
    public DateTime? Tarih { get; set; }
    public DateTime? Vade { get; set; }
    public string? No { get; set; }
    public string? BelgeNo { get; set; }
    public string? Tur { get; set; }
    public int? CariId { get; set; }
    public string? CariKod { get; set; }
    public string? CariAd { get; set; }
    public string? Kanal { get; set; }
    public string? Odeme { get; set; }
    public string? Sube { get; set; }
    public string? Plasiyer { get; set; }
    public string Doviz { get; set; } = "TL";
    public decimal AraToplam { get; set; }
    public decimal Iskonto { get; set; }
    public decimal Kdv { get; set; }
    public decimal GenelToplam { get; set; }
    public decimal GenelToplamTL { get; set; }
    public bool Iptal { get; set; }
    public bool EBelge { get; set; }
    public string? Senaryo { get; set; }
    public string? EDurum { get; set; }
    internal int Toplam { get; set; }
}

public sealed class Toplamlar
{
    public int Adet { get; set; }
    public decimal AraToplamTL { get; set; }
    public decimal KdvTL { get; set; }
    public decimal GenelToplamTL { get; set; }
}

public sealed record FaturaListesi(IReadOnlyList<FaturaSatiri> Kayitlar, int Toplam, int Sayfa, int Boyut, Toplamlar Ozet, IReadOnlyList<string> Turler, string Not);

public sealed class FaturaKalemi
{
    public string? Sira { get; set; }
    public int? StokId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Varyant { get; set; }
    public decimal Miktar { get; set; }
    public string? Birim { get; set; }
    public decimal? BirimFiyat { get; set; }
    public decimal? IskontoYuzde { get; set; }
    public decimal Iskonto { get; set; }
    public decimal? KdvOrani { get; set; }
    public decimal Kdv { get; set; }
    public decimal Tutar { get; set; }
    public string? Depo { get; set; }
    public bool Hizmet { get; set; }
}

public sealed class EBelgeBilgisi
{
    public string? Uuid { get; set; }
    public string? Senaryo { get; set; }
    public string? Tipi { get; set; }
    public string? Profil { get; set; }
    public string? Durum { get; set; }
    public string? Mesaj { get; set; }
}

public sealed record FaturaAyrintisi(FaturaSatiri Baslik, IReadOnlyList<FaturaKalemi> Kalemler, EBelgeBilgisi? EBelge, string? Aciklama,
    decimal SatirToplami, decimal SatirKdv);

public sealed class TurOzeti
{
    public string Tur { get; set; } = "";
    public int Adet { get; set; }
    public decimal AraToplamTL { get; set; }
    public decimal KdvTL { get; set; }
    public decimal GenelToplamTL { get; set; }
}

public sealed class AyOzeti
{
    public string Ay { get; set; } = "";
    public decimal Satis { get; set; }
    public decimal Alis { get; set; }
    public decimal SatisIade { get; set; }
    public decimal AlisIade { get; set; }
}

public sealed class DagilimSatiri
{
    public string? Ad { get; set; }
    public int Adet { get; set; }
    public decimal Tutar { get; set; }
}

public sealed record FaturaOzeti(DateTime Bas, DateTime Bit, IReadOnlyList<TurOzeti> Turler, IReadOnlyList<AyOzeti> Aylik,
    IReadOnlyList<DagilimSatiri> Kanallar, IReadOnlyList<DagilimSatiri> Odemeler, IReadOnlyList<DagilimSatiri> Subeler,
    IReadOnlyList<DagilimSatiri> EBelge, DagilimSatiri Iptaller, string Not);

public sealed class KdvSatiri
{
    public string Yon { get; set; } = "";     // satis | alis
    public decimal? Oran { get; set; }
    public decimal Matrah { get; set; }
    public decimal Kdv { get; set; }
    public int Satir { get; set; }
}

public sealed record KdvRaporu(DateTime Bas, DateTime Bit, IReadOnlyList<KdvSatiri> Satirlar, decimal HesaplananKdv, decimal IndirilecekKdv,
    decimal Fark, decimal BaslikSatisKdv, decimal BaslikAlisKdv, string Not);

public sealed class EBelgeDurumu
{
    public string? Senaryo { get; set; }
    public string? Durum { get; set; }
    public int Adet { get; set; }
    public decimal Tutar { get; set; }
}

public sealed class SeriOzeti
{
    public string? Seri { get; set; }
    public int Adet { get; set; }
    public decimal Tutar { get; set; }
}

/// <summary>Başlığı satırlarıyla tutmayan fatura (TL karşılaştırma: ARATOPLAM × kur ↔ Σ SatirEderiTL).</summary>
public sealed class TutarsizFatura
{
    public int Id { get; set; }
    public DateTime? Tarih { get; set; }
    public string? No { get; set; }
    public string? Tur { get; set; }
    public string? CariAd { get; set; }
    public string Doviz { get; set; } = "TL";
    public decimal BaslikAraToplamTL { get; set; }
    public decimal SatirToplamiTL { get; set; }
    public decimal Fark { get; set; }
    public int Satir { get; set; }
}

public sealed record TutarsizlikRaporu(DateTime Bas, DateTime Bit, int Adet, decimal ToplamFark, IReadOnlyList<TutarsizFatura> Faturalar, string Not);

public sealed record EBelgeRaporu(DateTime Bas, DateTime Bit, IReadOnlyList<EBelgeDurumu> Durumlar, IReadOnlyList<FaturaSatiri> Sorunlu,
    IReadOnlyList<SeriOzeti> EBelgesizSeriler, string Not);
