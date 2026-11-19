using Microsoft.Extensions.Options;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Cari;

/// <summary>Cari modülü uç noktaları (yalnız okuma). Plan: docs/api/cari.md.</summary>
public static class CariUclari
{
    public static void Ekle(WebApplication app)
    {
        var g = app.MapGroup("/rapor/cari").WithTags("Cari");

        g.MapGet("/", (HttpContext h, CariSorgulari q, string? tur, int? grup, string? durum, string? bakiye, string? ara, string? siralama, int? sayfa, int? boyut, CancellationToken ct) =>
                q.Liste(h.Oturum(), new CariSuzgeci(tur, grup, durum, bakiye, ara, siralama, sayfa ?? 1, boyut ?? 50), ct: ct))
            .Yetki("CariIzleme").WithSummary("Cari bakiye listesi (bakiye = cari dövizinde; bakiye: borclu|alacakli|sifir|bakiyeli)");

        g.MapGet("/tanimlar", async (HttpContext h, CariSorgulari q, CancellationToken ct) => new { gruplar = await q.Gruplar(h.Oturum(), ct) })
            .Yetki("CariIzleme").WithSummary("Cari grupları (süzgeç listesi)");

        g.MapGet("/ozet", (HttpContext h, CariSorgulari q, CancellationToken ct) => q.Ozet(h.Oturum(), ct))
            .Yetki("CariIzleme").WithSummary("Bakiye özeti: döviz bazında borçlu/alacaklı, en çok borçlu/alacaklı, grup, vade toplamı");

        g.MapGet("/yaslandirma", (HttpContext h, CariSorgulari q, DateTime? tarih, string? tur, int? grup, string? ara, string? siralama, int? sayfa, int? boyut, CancellationToken ct) =>
                q.YaslandirmaRaporu(h.Oturum(), tarih, tur, grup, ara, siralama, sayfa ?? 1, boyut ?? 50, ct))
            .Yetki("CariIzleme").WithSummary("Vade analizi (FIFO, Verim FN$CariValor kuralı): vadesiz, 0–30, 31–60, 61–90, 90+ gün");

        g.MapGet("/{id:int}", (HttpContext h, CariSorgulari q, IOptions<VerimAyarlari> a, int id, CancellationToken ct) =>
                q.Ayrinti(h.Oturum(), id, a.Value.Firma(h.Oturum().FirmaId).Yil, ct))
            .Yetki("CariIzleme").WithSummary("Cari kartı: bakiye, aylık borç/alacak, vade analizi, bu yıl satış ve en çok aldığı ürünler");

        g.MapGet("/{id:int}/ekstre", (HttpContext h, CariSorgulari q, int id, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Ekstre(h.Oturum(), id, bas, bit, ct))
            .Yetki("CariHareketleriIzleme").WithSummary("Cari ekstresi: devreden + hareketler, yürüyen bakiye (Verim CARIEXTR kuralı)");
    }
}
