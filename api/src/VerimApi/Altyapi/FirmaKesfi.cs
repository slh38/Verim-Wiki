using Microsoft.Extensions.Options;

namespace VerimApi.Altyapi;

/// <summary>
/// Firma listesini VerimSQL.FIRMA'dan bulur: arşivlenmemiş ve veritabanı bu sunucuda olan her firma (şirket × mali yıl).
/// Açılışta bir kez, sonra 10 dakikada bir yenilenir; yeni yıl açılınca API'yi yeniden başlatmak gerekmez.
/// FIRMA tablosundaki parola ve e-Fatura bilgileri okunmaz.
/// </summary>
public sealed class FirmaKesfi(Veritabani db, IOptions<VerimAyarlari> ayar, ILogger<FirmaKesfi> log) : BackgroundService
{
    private const string Sql = """
        SELECT f.Firma_ID AS Id, LTRIM(RTRIM(f.FIRMAUNVANI)) AS Ad,
               COALESCE(YEAR(f.BASLAMATARIHI), YEAR(f.BITISTARIHI)) AS Yil, f.LISTNO AS ListNo
        FROM FIRMA f
        WHERE COALESCE(f.ARSIVDE, 0) = 0
          AND COALESCE(YEAR(f.BASLAMATARIHI), YEAR(f.BITISTARIHI)) IS NOT NULL
          AND DB_ID(REPLACE(@kalip, '{0}', CAST(f.Firma_ID AS varchar(10)))) IS NOT NULL
        """;

    /// <summary>Listeyi şimdi yeniler. Hata olursa eski liste kalır.</summary>
    public async Task Yenile(CancellationToken ct)
    {
        var a = ayar.Value;
        if (!a.FirmalariOtomatikBul) return;
        try
        {
            var satirlar = await db.SistemListe<(int Id, string? Ad, int Yil, int? ListNo)>(Sql, new { kalip = a.FirmaVeritabaniKalibi }, ct);
            a.Guncelle(satirlar.Select(s => new FirmaAyari { Id = s.Id, Ad = s.Ad, Yil = s.Yil, ListNo = s.ListNo, Baglanti = a.Baglanti(s.Id) }));
            log.LogInformation("Firma listesi: {Adet} firma", satirlar.Count);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            log.LogError(ex, "Firma listesi okunamadı; önceki liste kullanılıyor");
        }
    }

    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        using var zaman = new PeriodicTimer(TimeSpan.FromMinutes(10));
        while (await zaman.WaitForNextTickAsync(ct)) await Yenile(ct);
    }
}
