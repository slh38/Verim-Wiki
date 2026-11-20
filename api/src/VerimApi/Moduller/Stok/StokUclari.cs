using Microsoft.Extensions.Options;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Stok;

/// <summary>Stok modülü uç noktaları (yalnız okuma). Plan: docs/api/stok.md §2.6.</summary>
public static class StokUclari
{
    public static void Ekle(WebApplication app)
    {
        var g = app.MapGroup("/rapor/stok").WithTags("Stok");

        g.MapGet("/ozellikler", (HttpContext h, StokSorgulari q, CancellationToken ct) =>
                q.OzellikleriGetir(h.Oturum(), ct))
            .Yetki("StokIzleme").WithSummary("Firmada kullanılan özellikler (arayüz hangi ekranları açacağını buradan öğrenir)");

        g.MapGet("/tanimlar", (HttpContext h, StokSorgulari q, CancellationToken ct) =>
                q.Tanimlar(h.Oturum(), ct))
            .Yetki("StokIzleme").WithSummary("Süzgeç listeleri: grup, marka, kategori, depo, fiyat grubu");

        g.MapGet("/", (HttpContext h, StokSorgulari q, string? durum, int? grup, int? kategori, int? marka,
                    bool? stoklu, string? ara, int? sayfa, int? boyut, CancellationToken ct) =>
                q.Liste(h.Oturum(), new StokSuzgeci(durum, grup, kategori, marka, stoklu, ara, sayfa ?? 1, boyut ?? 50), ct: ct))
            .Yetki("StokIzleme").WithSummary("Stok listesi (mevcut = hareket toplamı, yetkili depolar)");

        g.MapGet("/miktar", (HttpContext h, StokSorgulari q, string? durum, int? grup, int? kategori, int? marka,
                    bool? stoklu, string? ara, int? sayfa, int? boyut, CancellationToken ct) =>
                q.Miktar(h.Oturum(), new StokSuzgeci(durum, grup, kategori, marka, stoklu, ara, sayfa ?? 1, boyut ?? 50), ct))
            .Yetki("StokIzleme").WithSummary("Stok listesi + depo kırılımı");

        g.MapGet("/{id:int}", (HttpContext h, StokSorgulari q, int id, CancellationToken ct) =>
                q.Ayrinti(h.Oturum(), id, ct))
            .Yetki("StokIzleme").WithSummary("Kart ayrıntısı: barkodlar, fiyatlar, varyantlar, depolar, maliyet (yetkiye göre)");

        g.MapGet("/barkod/{barkod}", (HttpContext h, StokSorgulari q, string barkod, CancellationToken ct) =>
                q.Barkodla(h.Oturum(), barkod, ct))
            .Yetki("StokIzleme").WithSummary("Barkodla stok; aynı barkod birden çok stokta olabilir");

        g.MapGet("/fiyat", (HttpContext h, StokSorgulari q, int grup, string? durum, string? ara, int? sayfa, int? boyut, CancellationToken ct) =>
                q.FiyatListesi(h.Oturum(), grup, durum, ara, sayfa ?? 1, boyut ?? 50, ct))
            .Yetki("Fiyat Gor").WithSummary("Bir fiyat grubunun fiyat listesi (alış fiyatı maliyet yetkisi ister)");

        g.MapGet("/kontrol/birim", (HttpContext h, BirimKontrolSorgulari q, decimal? oran, int? stok, CancellationToken ct) =>
                q.Getir(h.Oturum(), oran ?? 5, stok, ct))
            .Yetki("StokIzleme").WithSummary("Birim tutarsızlığı: alış fiyatı sapması (oran kat) ve çarpanı eksik satırlar (maliyet yetkisi ister)");

        g.MapGet("/{id:int}/maliyet", (HttpContext h, MaliyetSorgulari q, int id, CancellationToken ct) =>
                q.Hesapla(h.Oturum(), id, ct))
            .Yetki("StokIzleme").WithSummary("Maliyet ve kâr: ortalama, FIFO, LIFO, son alış; fiyat listeleri ve gerçekleşen satışla (maliyet yetkisi ister)");

        g.MapGet("/{id:int}/hareketler", (HttpContext h, StokSorgulari q, int id, DateTime? bas, DateTime? bit, CancellationToken ct) =>
                q.Hareketler(h.Oturum(), id, bas, bit, ct))
            .Yetki("StokHareketleriIzleme").WithSummary("Stok hareketleri ve yürüyen bakiye");

        g.MapGet("/satis", (HttpContext h, StokSorgulari q, IOptions<VerimAyarlari> a, string? kirilim, DateTime? bas, DateTime? bit,
                    int? stok, int? cari, int? grup, int? marka, int? kategori, int? ilk, string? siralama, CancellationToken ct) =>
                q.Satis(h.Oturum(), a.Value.Firma(h.Oturum().FirmaId).Yil, kirilim ?? "ay", bas, bit, stok, grup, marka, kategori, ilk, siralama, ct, cari))
            .Yetki("GenelRaporlar").WithSummary("Satış özeti: kirilim = ay | gun | stok | grup | marka | kategori | depo | sube | cari | carigrubu | plasiyer");

        g.MapGet("/degisenler", (HttpContext h, StokSorgulari q, string? imlec, CancellationToken ct) =>
                q.DegisenleriGetir(h.Oturum(), imlec, ct))
            .Yetki("StokIzleme").WithSummary("Son imleçten beri değişen ve silinen stoklar (eşitleme için)");
    }
}
