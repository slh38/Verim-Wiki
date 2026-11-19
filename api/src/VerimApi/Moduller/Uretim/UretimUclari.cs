using Microsoft.Extensions.Options;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Uretim;

/// <summary>Üretim uç noktaları (yalnız okuma). Plan: docs/api/uretim.md. Yetki sorguda: UretimEmriIzleme (+ MaliyetIzleme tutarlar).</summary>
public static class UretimUclari
{
    public static void Ekle(WebApplication app)
    {
        var g = app.MapGroup("/rapor/uretim").WithTags("Uretim");
        static int Yil(HttpContext h, IOptions<VerimAyarlari> a) => a.Value.Firma(h.Oturum().FirmaId).Yil;

        g.MapGet("/ozet", (HttpContext h, UretimSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Ozet(h.Oturum(), Yil(h, a), bas, bit, ct))
            .Oturumlu().WithSummary("Üretim özeti: dönemde açılan emir, plan/gerçekleşen, durum, açık ve geciken emir, aylık seyir, aşama yükü, grup");

        g.MapGet("/emir", (HttpContext h, UretimSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? durum, string? parti,
                string? grup, string? ara, int? ilk, CancellationToken ct) =>
                q.Emirler(h.Oturum(), Yil(h, a), bas, bit, durum, parti, grup, ara, ilk, ct))
            .Oturumlu().WithSummary("İş emirleri (durum: tumu | acik | tamam | devam | bekliyor | geciken)");

        g.MapGet("/emir/{id:int}", (HttpContext h, UretimSorgulari q, int id, CancellationToken ct) => q.EmirDetayi(h.Oturum(), id, ct))
            .Oturumlu().WithSummary("İş emri: aşamalar, aşama hareketleri, hammadde planı, stok çıkışı ve mamul girişi");

        g.MapGet("/asama", (HttpContext h, UretimSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? kirilim, CancellationToken ct) =>
                q.Asamalar(h.Oturum(), Yil(h, a), bas, bit, kirilim, ct))
            .Oturumlu().WithSummary("Aşama raporu: dönem (ay | hafta | gun) × aşama okutma; aşamada bekleyen iş");

        g.MapGet("/parti", (HttpContext h, UretimSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Partiler(h.Oturum(), Yil(h, a), bas, bit, ct))
            .Oturumlu().WithSummary("Parti (PARTINO) bazında emir, miktar, tamamlanma");

        g.MapGet("/tuketim", (HttpContext h, UretimSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? ara, int? ilk, CancellationToken ct) =>
                q.Tuketim(h.Oturum(), Yil(h, a), bas, bit, ara, ilk, ct))
            .Oturumlu().WithSummary("Üretime çıkan hammadde (ST_UretimCikis) ve stoğa giren mamul");
    }
}
