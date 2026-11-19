using Microsoft.Extensions.Options;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Alis;

/// <summary>Alış modülü uç noktaları (yalnız okuma). Plan: docs/api/alis.md. Yetki: FT_AlisIzleme (sorguda).</summary>
public static class AlisUclari
{
    public static void Ekle(WebApplication app)
    {
        var g = app.MapGroup("/rapor/alis").WithTags("Alış");
        static int Yil(HttpContext h, IOptions<VerimAyarlari> a) => a.Value.Firma(h.Oturum().FirmaId).Yil;

        g.MapGet("/ozet", (HttpContext h, AlisSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Ozet(h.Oturum(), Yil(h, a), bas, bit, ct))
            .Oturumlu().WithSummary("Stok alışı, gider, iade, net; aylık trend; en büyük tedarikçiler; faturalanmamış irsaliye");

        g.MapGet("/tedarikci", (HttpContext h, AlisSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? ara, CancellationToken ct) =>
                q.Tedarikciler(h.Oturum(), Yil(h, a), bas, bit, ara, ct))
            .Oturumlu().WithSummary("Tedarikçi bazında alış, gider, iade, pay, ürün çeşidi, güncel bakiye");

        g.MapGet("/urun", (HttpContext h, AlisSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? ara, int? grup, string? siralama, int? ilk, bool? supheliHaric, CancellationToken ct) =>
                q.Urunler(h.Oturum(), Yil(h, a), bas, bit, ara, grup, siralama, ilk, ct, supheliHaric ?? false))
            .Oturumlu().WithSummary("Ürün bazında alış ve birim fiyat istatistikleri (siralama: tutar | miktar | artis | dusus | son)");

        g.MapGet("/fiyat/{stokId:int}", (HttpContext h, AlisSorgulari q, IOptions<VerimAyarlari> a, int stokId, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Fiyat(h.Oturum(), Yil(h, a), stokId, bas, bit, ct))
            .Oturumlu().WithSummary("Bir stoğun alış fiyatı geçmişi");

        g.MapGet("/gider", (HttpContext h, AlisSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.GiderAnalizi(h.Oturum(), Yil(h, a), bas, bit, ct))
            .Oturumlu().WithSummary("Gider analizi: hizmet/masraf kartına göre");

        g.MapGet("/irsaliye", (HttpContext h, AlisSorgulari q, CancellationToken ct) => q.Irsaliyeler(h.Oturum(), ct))
            .Oturumlu().WithSummary("Faturalanmamış alış irsaliyeleri");
    }
}
