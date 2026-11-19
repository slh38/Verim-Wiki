using Microsoft.Extensions.Options;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Siparis;

/// <summary>Sipariş modülü uç noktaları (yalnız okuma). Plan: docs/api/siparis.md.
/// Yetki tür bazında ("{ISLEMKODU}Izleme") sorgularda uygulanır.</summary>
public static class SiparisUclari
{
    public static void Ekle(WebApplication app)
    {
        var g = app.MapGroup("/rapor/siparis").WithTags("Sipariş");
        static int Yil(HttpContext h, IOptions<VerimAyarlari> a) => a.Value.Firma(h.Oturum().FirmaId).Yil;

        g.MapGet("/", (HttpContext h, SiparisSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? tur, string? durum,
                    string? kanal, string? kargo, int? cari, string? ara, string? siralama, int? sayfa, int? boyut, CancellationToken ct) =>
                q.Liste(h.Oturum(), Yil(h, a), new SiparisSuzgeci(bas, bit, tur, durum, kanal, kargo, cari, ara, siralama, sayfa ?? 1, boyut ?? 100), ct))
            .Oturumlu().WithSummary("Sipariş listesi ve dönem toplamları (durum: acik | kapali | DURUMKODU)");

        g.MapGet("/ozet", (HttpContext h, SiparisSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? tur, CancellationToken ct) =>
                q.Ozet(h.Oturum(), Yil(h, a), bas, bit, tur, ct))
            .Oturumlu().WithSummary("Durum, aylık, kanal (iptal oranı, faturalama süresi), kargo özetleri");

        g.MapGet("/acik", (HttpContext h, SiparisSorgulari q, string? tur, int? cari, string? ara, CancellationToken ct) =>
                q.Acik(h.Oturum(), tur, cari, ara, ct))
            .Oturumlu().WithSummary("Açık sipariş satırları (gecikme dahil) ve stok bazında bekleyen miktar / eksik");

        g.MapGet("/{id:int}", (HttpContext h, SiparisSorgulari q, int id, CancellationToken ct) => q.Ayrinti(h.Oturum(), id, ct))
            .Oturumlu().WithSummary("Sipariş başlığı, kalemleri ve bağlı faturalar");
    }
}
