using Microsoft.Extensions.Options;
using VerimApi.Altyapi;

namespace VerimApi.Moduller.Saglik;

/// <summary>GET /saglik: API ayakta mı, veritabanlarına bağlanabiliyor mu (bağlantı bilgisi döndürmez).</summary>
public static class SaglikUclari
{
    public static void Ekle(WebApplication app) =>
        app.MapGet("/saglik", async (Veritabani db, IOptions<VerimAyarlari> a, ILoggerFactory lf, CancellationToken ct) =>
        {
            var log = lf.CreateLogger("Saglik");
            var sonuc = new List<object>();
            var tamam = true;

            async Task Dene(string ad, string baglanti)
            {
                try { sonuc.Add(new { ad, durum = "tamam", ms = await db.Yokla(baglanti, ct) }); }
                catch (Exception ex)
                {
                    tamam = false;
                    log.LogError(ex, "Sağlık kontrolü başarısız {Veritabani}", ad);
                    sonuc.Add(new { ad, durum = "hata", ms = (long?)null });
                }
            }

            await Dene("VerimSQL", a.Value.SistemBaglanti);
            foreach (var f in a.Value.TumFirmalar) await Dene($"firma {f.Id} ({f.Yil})", f.Baglanti);

            return Results.Json(new { durum = tamam ? "tamam" : "hata", veritabanlari = sonuc },
                statusCode: tamam ? 200 : 503);
        }).AllowAnonymous().WithTags("Sağlık");
}
