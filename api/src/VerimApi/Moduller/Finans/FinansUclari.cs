using Microsoft.Extensions.Options;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Finans;

/// <summary>Kasa / banka / çek uç noktaları (yalnız okuma). Plan: docs/api/finans.md.
/// Yetki sorguda: KasaIzleme, BankaIzleme, KasaIslemleriIzleme, BankaIslemleriIzleme, CekSenetIzleme.</summary>
public static class FinansUclari
{
    public static void Ekle(WebApplication app)
    {
        var g = app.MapGroup("/rapor/finans").WithTags("Finans");
        static int Yil(HttpContext h, IOptions<VerimAyarlari> a) => a.Value.Firma(h.Oturum().FirmaId).Yil;

        g.MapGet("/ozet", (HttpContext h, FinansSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Ozet(h.Oturum(), Yil(h, a), bas, bit, ct))
            .Oturumlu().WithSummary("Nakit pozisyonu: kasa/banka bakiyesi, açık çekler, dönem tahsilat/ödeme, aylık akış");

        g.MapGet("/hesap", (HttpContext h, FinansSorgulari q, CancellationToken ct) => q.Hesaplar(h.Oturum(), ct))
            .Oturumlu().WithSummary("Kasa ve banka hesapları: bakiye (hesap dövizi ve güncel kurla TL), kart toplamı tutarlılığı");

        g.MapGet("/hesap/{tur}/{id:int}", (HttpContext h, FinansSorgulari q, IOptions<VerimAyarlari> a, string tur, int id, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Ekstre(h.Oturum(), Yil(h, a), tur, id, bas, bit, ct))
            .Oturumlu().WithSummary("Hesap ekstresi (tur: kasa | banka): devreden, hareketler, yürüyen bakiye");

        g.MapGet("/nakit", (HttpContext h, FinansSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? kirilim, CancellationToken ct) =>
                q.Nakit(h.Oturum(), Yil(h, a), bas, bit, kirilim, ct))
            .Oturumlu().WithSummary("Nakit akışı: dönem (ay | gun) × kategori; işlem kodu kırılımı");

        g.MapGet("/cari", (HttpContext h, FinansSorgulari q, IOptions<VerimAyarlari> a, DateTime? bas, DateTime? bit, string? ara, string? siralama, int? ilk, CancellationToken ct) =>
                q.Cariler(h.Oturum(), Yil(h, a), bas, bit, ara, siralama, ilk, ct))
            .Oturumlu().WithSummary("Cari bazında tahsilat ve ödeme: nakit, banka, çek (siralama: hacim | tahsilat | odeme | son)");

        g.MapGet("/cek", (HttpContext h, FinansSorgulari q, string? durum, CancellationToken ct) => q.CekRaporu(h.Oturum(), durum, ct))
            .Oturumlu().WithSummary("Çek / senet: açık müşteri çekleri, ödenecek kendi çekleri, vade takvimi (durum: acik | tumu)");
    }
}
