using Microsoft.Extensions.Caching.Memory;
using VerimApi.Altyapi;

namespace VerimApi.Yetki;

/// <summary>Kullanıcının bir firmadaki yetkileri (VerimSQL'den, 5 dk önbellek).</summary>
public sealed class KullaniciYetkileri
{
    public required HashSet<string> Izinli { get; init; }
    /// <summary>MaliyetIzleme izinli ve KULLANICI.MALIYETGIZLE değilse true.</summary>
    public required bool MaliyetGorur { get; init; }
    /// <summary>null = bütün depolar (süzgeç yok).</summary>
    public required int[]? Depolar { get; init; }
    /// <summary>null = bütün şubeler (süzgeç yok).</summary>
    public required int[]? Subeler { get; init; }

    public bool Var(string kod) => Izinli.Contains(kod);
}

/// <summary>
/// Kurallar (docs/api/yetki.md, varsayılanlar 2026-11-19):
/// - Yetki kodu: aynı kod için birden çok satır varsa HEPSİ izinli olmalı (biri kapalıysa kapalı). Satır yoksa kapalı.
/// - Depo / şube: kullanıcının hiç satırı yoksa hepsi açık; satırı varsa yalnız Yetkisi=1 olanlar.
/// - VerimSQL salt-okunur; yetki yönetimi Verim masaüstünde kalır.
/// </summary>
public sealed class YetkiServisi(Veritabani db, IMemoryCache onbellek)
{
    public const string MaliyetKodu = "MaliyetIzleme";

    public async Task<KullaniciYetkileri> Getir(int kullaniciId, int firmaId, CancellationToken ct = default)
    {
        var anahtar = $"yetki:{kullaniciId}:{firmaId}";
        if (onbellek.TryGetValue(anahtar, out KullaniciYetkileri? y) && y is not null)
            return y;

        var kodlar = await db.SistemListe<(string Kod, int Kapali)>(
            """
            SELECT YetkiKodu AS Kod, MAX(CASE WHEN COALESCE(Yetki, 0) = 1 THEN 0 ELSE 1 END) AS Kapali
            FROM KULLANICIYETKI
            WHERE Kullanici_FID = @k AND Firma_FID = @f AND YetkiKodu IS NOT NULL
            GROUP BY YetkiKodu
            """, new { k = kullaniciId, f = firmaId }, ct);

        var maliyetGizle = (await db.SistemListe<bool?>(
            "SELECT MALIYETGIZLE FROM KULLANICI WHERE Kullanici_ID = @k", new { k = kullaniciId }, ct))
            .FirstOrDefault() ?? false;

        var depolar = await db.SistemListe<(int Id, int Yetkisi)>(
            "SELECT Depolar_FID, CASE WHEN COALESCE(Yetkisi, 0) = 1 THEN 1 ELSE 0 END FROM DEPOYETKISI WHERE Kullanici_FID = @k AND Firma_FID = @f AND Depolar_FID IS NOT NULL",
            new { k = kullaniciId, f = firmaId }, ct);

        var subeler = await db.SistemListe<(int Id, int Yetkisi)>(
            "SELECT Sube_FID, CASE WHEN COALESCE(Yetkisi, 0) = 1 THEN 1 ELSE 0 END FROM SUBEYETKI WHERE Kullanici_FID = @k AND Firma_FID = @f AND Sube_FID IS NOT NULL",
            new { k = kullaniciId, f = firmaId }, ct);

        var izinli = kodlar.Where(x => x.Kapali == 0).Select(x => x.Kod.Trim())
            .ToHashSet(StringComparer.OrdinalIgnoreCase);

        y = new KullaniciYetkileri
        {
            Izinli = izinli,
            MaliyetGorur = izinli.Contains(MaliyetKodu) && !maliyetGizle,
            Depolar = Sec(depolar),
            Subeler = Sec(subeler),
        };
        onbellek.Set(anahtar, y, TimeSpan.FromMinutes(5));
        return y;
    }

    /// <summary>Satır yoksa ya da hepsi izinliyse null (süzgeç yok); değilse izinli ID'ler (çift satırda biri kapalıysa kapalı).</summary>
    private static int[]? Sec(List<(int Id, int Yetkisi)> satirlar)
    {
        if (satirlar.Count == 0) return null;
        var gruplar = satirlar.GroupBy(s => s.Id).ToList();
        if (gruplar.All(g => g.All(s => s.Yetkisi == 1))) return null;
        return gruplar.Where(g => g.All(s => s.Yetkisi == 1)).Select(g => g.Key).ToArray();
    }
}
