namespace VerimApi.Moduller.Finans;

/// <summary>Kasa ya da banka hesabı. Bakiye hareketlerden hesaplanır (kart dövizindeki satırlar, Verim trigger kuralı).</summary>
public sealed class Hesap
{
    /// <summary>"kasa" | "banka"</summary>
    public string Tur { get; set; } = "";
    public int Id { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Banka { get; set; }
    public string? Sube { get; set; }
    public string? HesapNo { get; set; }
    public string Doviz { get; set; } = "TL";
    public bool Pos { get; set; }
    public string? Durum { get; set; }
    /// <summary>Kart dövizinde giriş/çıkış/bakiye (yalnız kart dövizindeki hareketler).</summary>
    public decimal Giris { get; set; }
    public decimal Cikis { get; set; }
    public decimal Bakiye { get; set; }
    /// <summary>İşlem kurlarıyla TL karşılığı: Σ(TLBORC − TLALACAK), bütün satırlar.</summary>
    public decimal BakiyeIslemTL { get; set; }
    /// <summary>Güncel kurla TL (TL hesapta = Bakiye). Kur yoksa BakiyeIslemTL.</summary>
    public decimal BakiyeTL { get; set; }
    public decimal? Kur { get; set; }
    public decimal KartGiris { get; set; }
    public decimal KartCikis { get; set; }
    public bool Tutarli { get; set; }
    public int Hareket { get; set; }
    public int FarkliDoviz { get; set; }
    public DateTime? SonHareket { get; set; }
}

public sealed record HesapListesi(DateTime KurTarihi, IReadOnlyList<Hesap> Hesaplar, string Not);

public sealed class DovizToplami
{
    public string Tur { get; set; } = "";
    public string Doviz { get; set; } = "";
    public decimal Bakiye { get; set; }
    public decimal BakiyeTL { get; set; }
}

public sealed class CekToplami
{
    public int Adet { get; set; }
    public decimal Tutar { get; set; }
    public int VadesiGecmis { get; set; }
    public decimal VadesiGecmisTutar { get; set; }
    public decimal Gun30 { get; set; }
}

public sealed class AkisAyi
{
    public string Ay { get; set; } = "";
    public decimal Tahsilat { get; set; }
    public decimal Odeme { get; set; }
    public decimal BankaIslemi { get; set; }
    public decimal Diger { get; set; }
    public decimal Giris { get; set; }
    public decimal Cikis { get; set; }
}

public sealed class KategoriToplami
{
    public string Kategori { get; set; } = "";
    public decimal Giris { get; set; }
    public decimal Cikis { get; set; }
    public int Adet { get; set; }
}

public sealed record FinansYetkileri(bool Kasa, bool KasaHareket, bool Banka, bool BankaHareket, bool Cek);

public sealed record FinansOzeti(DateTime Bas, DateTime Bit, FinansYetkileri Yetki,
    decimal KasaTL, decimal BankaTL, IReadOnlyList<DovizToplami> Dovizler, IReadOnlyList<Hesap> EnBuyukHesaplar,
    CekToplami? MusteriCeki, CekToplami? KendiCeki,
    IReadOnlyList<KategoriToplami> Kategoriler, IReadOnlyList<AkisAyi> Aylik, int TutarsizHesap, string Not);

public sealed class EkstreSatiri
{
    public int Id { get; set; }
    public DateTime? Tarih { get; set; }
    public string? IslemKodu { get; set; }
    public string Kategori { get; set; } = "";
    public string? BelgeNo { get; set; }
    public string? Aciklama { get; set; }
    public int? CariId { get; set; }
    public string? Cari { get; set; }
    public string? Doviz { get; set; }
    public decimal Giris { get; set; }
    public decimal Cikis { get; set; }
    public decimal GirisTL { get; set; }
    public decimal CikisTL { get; set; }
    /// <summary>Kart dövizinde yürüyen bakiye; farklı dövizli satırda null (kart toplamına girmez).</summary>
    public decimal? Bakiye { get; set; }
    public int? FaturaId { get; set; }
}

public sealed record HesapEkstresi(Hesap Hesap, DateTime Bas, DateTime Bit, decimal Devreden, decimal Giris, decimal Cikis,
    decimal Bakiye, IReadOnlyList<EkstreSatiri> Satirlar, string Not);

public sealed class AkisSatiri
{
    public string Donem { get; set; } = "";
    public string Kategori { get; set; } = "";
    public decimal Giris { get; set; }
    public decimal Cikis { get; set; }
    public int Adet { get; set; }
}

public sealed class IslemKoduToplami
{
    public string Kaynak { get; set; } = "";
    public string? IslemKodu { get; set; }
    public string Kategori { get; set; } = "";
    public decimal Giris { get; set; }
    public decimal Cikis { get; set; }
    public int Adet { get; set; }
}

public sealed record NakitAkisi(DateTime Bas, DateTime Bit, string Kirilim, IReadOnlyList<AkisSatiri> Satirlar,
    IReadOnlyList<IslemKoduToplami> Kodlar, string Not);

public sealed class CariFinans
{
    public int CariId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public decimal TahsilatNakit { get; set; }
    public decimal TahsilatBanka { get; set; }
    public decimal TahsilatCek { get; set; }
    public decimal Tahsilat { get; set; }
    public decimal OdemeNakit { get; set; }
    public decimal OdemeBanka { get; set; }
    public decimal OdemeCek { get; set; }
    public decimal Odeme { get; set; }
    public decimal Net { get; set; }
    public int Adet { get; set; }
    public DateTime? Son { get; set; }
    internal int Toplam { get; set; }
    internal decimal TumTahsilat { get; set; }
    internal decimal TumOdeme { get; set; }
}

public sealed record CariFinansRaporu(DateTime Bas, DateTime Bit, int Toplam, decimal Tahsilat, decimal Odeme,
    IReadOnlyList<CariFinans> Cariler, string Not);

public sealed class Cek
{
    public int Id { get; set; }
    /// <summary>"musteri" (alınan, tahsil edilecek) | "kendi" (verilen, ödenecek) | "diger"</summary>
    public string Yon { get; set; } = "";
    public string? TurKodu { get; set; }
    public string? Durum { get; set; }
    public string? CekNo { get; set; }
    public DateTime? Vade { get; set; }
    public DateTime? Duzenleme { get; set; }
    public decimal Tutar { get; set; }
    public string? Doviz { get; set; }
    public decimal DovizTutar { get; set; }
    public string? Banka { get; set; }
    public int? CariId { get; set; }
    public string? Cari { get; set; }
    public string? DevirHesap { get; set; }
    public int Gun { get; set; }
}

public sealed class VadeAyi
{
    public string Ay { get; set; } = "";
    public decimal Musteri { get; set; }
    public decimal Kendi { get; set; }
}

public sealed record CekRaporu(string Durum, CekToplami Musteri, CekToplami Kendi, IReadOnlyList<VadeAyi> Takvim,
    IReadOnlyList<Cek> Cekler, string Not);
