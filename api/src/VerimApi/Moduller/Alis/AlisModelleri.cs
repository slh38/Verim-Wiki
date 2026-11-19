namespace VerimApi.Moduller.Alis;

public sealed class AlisToplami
{
    public decimal StokAlisi { get; set; }
    public decimal Gider { get; set; }
    public decimal Gelir { get; set; }
    public decimal Iade { get; set; }
    public decimal Net { get; set; }
    public int Fatura { get; set; }
    public int Tedarikci { get; set; }
}

public sealed class AlisAyi
{
    public string Ay { get; set; } = "";
    public decimal StokAlisi { get; set; }
    public decimal Gider { get; set; }
    public decimal Gelir { get; set; }
    public decimal Iade { get; set; }
}

public sealed record AlisOzeti(DateTime Bas, DateTime Bit, AlisToplami Toplam, IReadOnlyList<AlisAyi> Aylik, decimal Ilk5Pay,
    IReadOnlyList<Tedarikci> EnBuyukTedarikciler, int FaturasizIrsaliye, decimal FaturasizIrsaliyeTutar, string Not);

public sealed class Tedarikci
{
    public int? CariId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Tur { get; set; }
    public int Fatura { get; set; }
    public decimal StokAlisi { get; set; }
    public decimal Gider { get; set; }
    public decimal Gelir { get; set; }
    public decimal Iade { get; set; }
    public decimal Net { get; set; }
    public decimal Pay { get; set; }
    public int Urun { get; set; }
    public DateTime? SonAlis { get; set; }
    /// <summary>CARIKART.BORC − ALACAK (cari dövizinde); eksi = borcumuz.</summary>
    public decimal? Bakiye { get; set; }
    public string? Doviz { get; set; }
}

public sealed record TedarikciRaporu(DateTime Bas, DateTime Bit, decimal Toplam, IReadOnlyList<Tedarikci> Tedarikciler, string Not);

public sealed class UrunAlisi
{
    public int StokId { get; set; }
    public string? Kod { get; set; }
    public string? Ad { get; set; }
    public string? Birim { get; set; }
    public string? Grup { get; set; }
    public decimal Miktar { get; set; }
    public decimal Tutar { get; set; }
    public int Alim { get; set; }
    public decimal? OrtFiyat { get; set; }
    public decimal? IlkFiyat { get; set; }
    public decimal? SonFiyat { get; set; }
    public decimal? EnDusuk { get; set; }
    public decimal? EnYuksek { get; set; }
    public decimal? Degisim { get; set; }
    public DateTime? SonAlis { get; set; }
    public string? SonTedarikci { get; set; }
    public int TedarikciSayisi { get; set; }
    public bool Supheli { get; set; }
    internal int Toplam { get; set; }
}

public sealed record UrunRaporu(DateTime Bas, DateTime Bit, int Toplam, IReadOnlyList<UrunAlisi> Urunler, string Not);

public sealed class FiyatSatiri
{
    public DateTime? Tarih { get; set; }
    public int FaturaId { get; set; }
    public string? FaturaNo { get; set; }
    public string? Tedarikci { get; set; }
    public decimal Miktar { get; set; }
    public decimal Tutar { get; set; }
    public decimal BirimFiyat { get; set; }
    public string? Doviz { get; set; }
}

public sealed record FiyatGecmisi(int StokId, string? Kod, string? Ad, string? Birim, IReadOnlyList<FiyatSatiri> Alislar, decimal? SonFiyatVerim, string Not);

public sealed class GiderKalemi
{
    public int? KartId { get; set; }
    public string? Ad { get; set; }
    public int Satir { get; set; }
    public int Fatura { get; set; }
    public decimal Tutar { get; set; }
    public decimal Pay { get; set; }
    public bool Gelir { get; set; }
}

public sealed record GiderRaporu(DateTime Bas, DateTime Bit, decimal Toplam, decimal GelirToplam, IReadOnlyList<GiderKalemi> Kalemler, IReadOnlyList<AlisAyi> Aylik, string Not);

public sealed class FaturasizIrsaliye
{
    public int? IrsaliyeId { get; set; }
    public string? No { get; set; }
    public DateTime? Tarih { get; set; }
    public int? CariId { get; set; }
    public string? Tedarikci { get; set; }
    public int Satir { get; set; }
    public decimal Miktar { get; set; }
    public decimal Tutar { get; set; }
    public int Gun { get; set; }
}

public sealed record IrsaliyeRaporu(int Adet, decimal Tutar, IReadOnlyList<FaturasizIrsaliye> Irsaliyeler, string Not);
