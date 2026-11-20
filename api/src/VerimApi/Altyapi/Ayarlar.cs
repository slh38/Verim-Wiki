using Microsoft.Data.SqlClient;

namespace VerimApi.Altyapi;

/// <summary>appsettings.json → "Verim" bölümü. Parola içeren bağlantı dizeleri dosyaya yazılmaz;
/// ortam değişkeniyle verilir (ör. Verim__SistemBaglanti, Verim__Firmalar__0__Baglanti).</summary>
public sealed class VerimAyarlari
{
    /// <summary>VerimSQL (kullanıcı, yetki, firma listesi).</summary>
    public string SistemBaglanti { get; set; } = "";

    /// <summary>Elle tanımlanan firmalar. Otomatik bulunanlarla aynı ID'de bu liste geçerlidir.</summary>
    public List<FirmaAyari> Firmalar { get; set; } = [];

    /// <summary>true: firmalar VerimSQL.FIRMA'dan bulunur (veritabanı aynı sunucuda varsa). Bağlantı, sistem bağlantısından türetilir.</summary>
    public bool FirmalariOtomatikBul { get; set; } = true;

    /// <summary>Firma veritabanı adı; {0} = Firma_ID. Müşteride "Verim_{0}"; yerel denemede "brango_Verim_{0}" gibi.</summary>
    public string FirmaVeritabaniKalibi { get; set; } = "Verim_{0}";

    /// <summary>true: giriş ekranı firma ve yıl listesini girişten önce gösterir (yalnız ad ve yıl; başka bilgi yok).</summary>
    public bool GiristeFirmaListesi { get; set; } = true;

    public int KomutZamanAsimiSn { get; set; } = 30;

    /// <summary>Bu süreyi aşan sorgu uyarı olarak loglanır.</summary>
    public int YavasSorguMs { get; set; } = 2000;

    private volatile IReadOnlyList<FirmaAyari> _bulunan = [];

    /// <summary>Elle tanımlananlar + otomatik bulunanlar; yeni yıl önce, sonra Verim'in liste sırası.</summary>
    public IReadOnlyList<FirmaAyari> TumFirmalar
    {
        get
        {
            var elle = Firmalar.Select(f => f.Id).ToHashSet();
            return Firmalar.Concat(_bulunan.Where(b => !elle.Contains(b.Id)))
                .OrderByDescending(f => f.Yil).ThenBy(f => f.ListNo ?? int.MaxValue).ThenBy(f => f.Id).ToList();
        }
    }

    public FirmaAyari Firma(int id) =>
        Firmalar.FirstOrDefault(f => f.Id == id) ?? _bulunan.FirstOrDefault(f => f.Id == id)
        ?? throw new IstekHatasi($"Firma {id} bu API'de tanımlı değil.");

    /// <summary>Otomatik bulunan listeyi değiştirir (FirmaKesfi çağırır).</summary>
    public void Guncelle(IEnumerable<FirmaAyari> bulunan) => _bulunan = bulunan.ToList();

    /// <summary>Firma veritabanı bağlantısı: sistem bağlantısıyla aynı sunucu ve kimlik, veritabanı adı kalıptan.</summary>
    public string Baglanti(int firmaId) =>
        new SqlConnectionStringBuilder(SistemBaglanti) { InitialCatalog = string.Format(FirmaVeritabaniKalibi, firmaId) }.ConnectionString;
}

public sealed class FirmaAyari
{
    public int Id { get; set; }
    public int Yil { get; set; }
    public string Baglanti { get; set; } = "";
    /// <summary>Firma listesinde görünen ad (FIRMA.FIRMAUNVANI).</summary>
    public string? Ad { get; set; }
    public int? ListNo { get; set; }
}

public sealed class JwtAyarlari
{
    /// <summary>En az 32 karakter. Geliştirmede boşsa her açılışta rastgele üretilir.</summary>
    public string Anahtar { get; set; } = "";
    public int SureSaat { get; set; } = 8;
    public string Yayinci { get; set; } = "VerimApi";
}
