using Microsoft.Extensions.Options;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Panel;

/// <summary>GET /rapor/panel: ana sayfa özetleri (satış, alış, stok değeri, aylık trend, stok dağılımı, en çok satanlar).</summary>
public static class PanelUclari
{
    public static void Ekle(WebApplication app) =>
        app.MapGet("/rapor/panel", (HttpContext h, PanelSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Getir(h.Oturum(), a.Value.Firma(h.Oturum().FirmaId).Yil, bas, bit, ct))
            .Yetki("StokIzleme").WithTags("Panel")
            .WithSummary("Ana sayfa özetleri; yetkisiz bölümler null (satış: GenelRaporlar, alış/stok değeri: maliyet)");
}
