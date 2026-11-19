namespace VerimApi.Altyapi;

/// <summary>appsettings.json → "Verim" bölümü. Parola içeren bağlantı dizeleri dosyaya yazılmaz;
/// ortam değişkeniyle verilir (ör. Verim__SistemBaglanti, Verim__Firmalar__0__Baglanti).</summary>
public sealed class VerimAyarlari
{
    /// <summary>VerimSQL (kullanıcı, yetki, firma listesi).</summary>
    public string SistemBaglanti { get; set; } = "";

    /// <summary>API'nin hizmet verdiği firmalar. İlk sürüm: yalnız 2026 (firma 21).</summary>
    public List<FirmaAyari> Firmalar { get; set; } = [];

    public int KomutZamanAsimiSn { get; set; } = 30;

    /// <summary>Bu süreyi aşan sorgu uyarı olarak loglanır.</summary>
    public int YavasSorguMs { get; set; } = 2000;

    public FirmaAyari Firma(int id) =>
        Firmalar.FirstOrDefault(f => f.Id == id)
        ?? throw new IstekHatasi($"Firma {id} bu API'de tanımlı değil.");
}

public sealed class FirmaAyari
{
    public int Id { get; set; }
    public int Yil { get; set; }
    public string Baglanti { get; set; } = "";
}

public sealed class JwtAyarlari
{
    /// <summary>En az 32 karakter. Geliştirmede boşsa her açılışta rastgele üretilir.</summary>
    public string Anahtar { get; set; } = "";
    public int SureSaat { get; set; } = 8;
    public string Yayinci { get; set; } = "VerimApi";
}
