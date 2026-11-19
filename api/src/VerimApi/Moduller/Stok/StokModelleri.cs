namespace VerimApi.Moduller.Stok;

// Veritabanından okunan satırlar sınıf (Dapper özellik adına göre eşler; kolon tipi farkına dayanıklı).

/// <summary>Liste ve arama süzgeci (GET /rapor/stok, /miktar).</summary>
public sealed record StokSuzgeci(
    string? Durum = null,     // 'Aktif' | 'Pasif' | null = hepsi
    int? Grup = null,         // StokGrubu_FID
    int? Kategori = null,     // StokKategori_FID / 2 / 3
    int? Marka = null,        // Markasi_FID
    bool? Stoklu = null,      // true: mevcut > 0, false: mevcut <= 0
    string? Ara = null,       // kod başı, ad içi, barkod tam
    int Sayfa = 1,
    int Boyut = 50);

public sealed class StokSatiri
{
    public int Id { get; set; }
    public string Kod { get; set; } = "";
    public string? Ad { get; set; }
    public string? Birim { get; set; }
    public decimal? Kdv { get; set; }
    public string? Durum { get; set; }
    public int? GrupId { get; set; }
    public string? Grup { get; set; }
    public int? MarkaId { get; set; }
    public string? Marka { get; set; }
    public int? KategoriId { get; set; }
    public string? Kategori { get; set; }
    public string? UreticiKodu { get; set; }
    public string? Tur { get; set; }
    public string? Doviz { get; set; }
    /// <summary>Hareket toplamı (FATURADT + STOKFISIDT), yetkili depolar.</summary>
    public decimal Mevcut { get; set; }
    /// <summary>Mevcut − açık alınan sipariş.</summary>
    public decimal Satilabilir { get; set; }
    /// <summary>STOKKART.MEVCUT (karşılaştırma için; bütün depolar).</summary>
    public decimal? KartMevcut { get; set; }
    public DateTime? SonHareket { get; set; }
    public List<DepoMiktari>? Depolar { get; set; }
    internal int Toplam { get; set; }
}

public sealed record Sayfali<T>(IReadOnlyList<T> Kayitlar, int Toplam, int Sayfa, int Boyut);

public sealed class Barkod
{
    public string Kod { get; set; } = "";
    public string? Birim { get; set; }
    public decimal? Carpan { get; set; }
    public int? Boyut1Id { get; set; }
    public string? Boyut1 { get; set; }
    public int? Boyut2Id { get; set; }
    public string? Boyut2 { get; set; }
}

public sealed class Fiyat
{
    public int GrupId { get; set; }
    public string? Grup { get; set; }
    public string? Tur { get; set; }
    public bool KdvDahil { get; set; }
    public string? Birim { get; set; }
    public decimal? Tutar { get; set; }
    public string? ParaBirimi { get; set; }
}

public sealed class FiyatListeSatiri
{
    public int Id { get; set; }
    public string Kod { get; set; } = "";
    public string? Ad { get; set; }
    public string? Birim { get; set; }
    public decimal? Tutar { get; set; }
    public string? ParaBirimi { get; set; }
    internal int Toplam { get; set; }
}

public sealed class Varyant
{
    public int? Boyut1Id { get; set; }
    public string? Boyut1 { get; set; }
    public int? Boyut2Id { get; set; }
    public string? Boyut2 { get; set; }
    public decimal Mevcut { get; set; }
}

public sealed class DepoMiktari
{
    internal int StokId { get; set; }
    public int? DepoId { get; set; }
    public string? Depo { get; set; }
    public decimal Mevcut { get; set; }
}

public sealed class Maliyet
{
    public decimal? AlisFiyati { get; set; }
    public decimal? OrtalamaMaliyet { get; set; }
}

public sealed record StokAyrintisi(
    StokSatiri Kart,
    IReadOnlyList<Barkod> Barkodlar,
    IReadOnlyList<Fiyat> Fiyatlar,
    IReadOnlyList<Varyant> Varyantlar,
    IReadOnlyList<DepoMiktari> Depolar,
    Maliyet? Maliyet);

public sealed class Hareket
{
    public DateTime? Tarih { get; set; }
    public string? IslemKodu { get; set; }
    public string? BelgeNo { get; set; }
    public string Kaynak { get; set; } = "";
    public int? DepoId { get; set; }
    public string? Depo { get; set; }
    public decimal Giren { get; set; }
    public decimal Cikan { get; set; }
    public decimal Bakiye { get; set; }
}

public sealed record HareketListesi(int StokId, DateTime? Bas, DateTime? Bit, decimal Devreden, IReadOnlyList<Hareket> Hareketler, bool Kesildi);

public sealed class SatisSatiri
{
    public string? Anahtar { get; set; }
    public string? Ad { get; set; }
    public decimal Miktar { get; set; }
    public decimal Tutar { get; set; }
    public int Satir { get; set; }
}

public sealed record SatisOzeti(string Kirilim, DateTime Bas, DateTime Bit, decimal ToplamMiktar, decimal ToplamTutar,
    int ToplamSatir, IReadOnlyList<SatisSatiri> Satirlar, string Not);

public sealed record Degisenler(string Imlec, IReadOnlyList<int> DegisenStoklar, IReadOnlyList<int> SilinenStoklar, string Not);

public sealed class Ozellikler
{
    public int KartSayisi { get; set; }
    public int AktifKart { get; set; }
    public bool Varyant { get; set; }
    public int DepoSayisi { get; set; }
    public int HareketliDepo { get; set; }
    public bool Doviz { get; set; }
    public bool Uretim { get; set; }
    public int KategoriliKart { get; set; }
    public int MarkaliKart { get; set; }
    public int GrupluKart { get; set; }
    public int FiyatGrubu { get; set; }
}

public sealed class Tanim
{
    public int Id { get; set; }
    public string? Ad { get; set; }
    public int? UstId { get; set; }
    public string? Tur { get; set; }
    public bool? KdvDahil { get; set; }
}
