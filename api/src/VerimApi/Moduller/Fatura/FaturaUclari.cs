using Microsoft.Extensions.Options;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Fatura;

/// <summary>Fatura modülü uç noktaları (yalnız okuma). Plan: docs/api/fatura.md.
/// Yetki: oturum yeter; tür bazında "{ISLEMKODU}Izleme" sorgularda uygulanır (hiçbiri yoksa 403).</summary>
public static class FaturaUclari
{
    public static void Ekle(WebApplication app)
    {
        var g = app.MapGroup("/rapor/fatura").WithTags("Fatura");
        static int Yil(HttpContext h, IOptions<VerimAyarlari> a) => a.Value.Firma(h.Oturum().FirmaId).Yil;

        g.MapGet("/", (HttpContext h, FaturaSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? tur, string? ebelge, string? durum,
                    string? kanal, string? odeme, int? sube, int? cari, string? iptal, string? ara, string? siralama, int? sayfa, int? boyut, CancellationToken ct) =>
                q.Liste(h.Oturum(), Yil(h, a), new FaturaSuzgeci(bas, bit, tur, ebelge, durum, kanal, odeme, sube, cari, iptal, ara, siralama, sayfa ?? 1, boyut ?? 100), ct))
            .Oturumlu().WithSummary("Fatura listesi ve dönem toplamları");

        g.MapGet("/ozet", (HttpContext h, FaturaSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Ozet(h.Oturum(), Yil(h, a), bas, bit, ct))
            .Oturumlu().WithSummary("Türlere göre toplamlar, aylık trend, kanal/ödeme/şube/e-belge dağılımı, iptaller");

        g.MapGet("/kdv", (HttpContext h, FaturaSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Kdv(h.Oturum(), Yil(h, a), bas, bit, ct))
            .Oturumlu().WithSummary("KDV oranına göre matrah ve KDV (satış/alış, iadeler düşülmüş); ön kontrol");

        g.MapGet("/ebelge", (HttpContext h, FaturaSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.EBelge(h.Oturum(), Yil(h, a), bas, bit, ct))
            .Oturumlu().WithSummary("e-Belge durumları, sorunlu faturalar, e-belgesiz satışlar (seriye göre)");

        g.MapGet("/tutarsiz", (HttpContext h, FaturaSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Tutarsizlar(h.Oturum(), Yil(h, a), bas, bit, ct))
            .Oturumlu().WithSummary("Başlığı satırlarıyla tutmayan faturalar (TL, 1 TL üstü fark)");

        g.MapGet("/{id:int}", (HttpContext h, FaturaSorgulari q, int id, CancellationToken ct) => q.Ayrinti(h.Oturum(), id, ct))
            .Oturumlu().WithSummary("Fatura başlığı, kalemleri ve e-belge bilgisi");
    }
}
