using VerimApi.Altyapi;

namespace VerimApi.Yetki;

/// <summary>Her istekte kullanıcıyı ve yetkilerini taşır (uç noktalara parametre olarak gelir).</summary>
public sealed record Oturum(Kullanici Kullanici, KullaniciYetkileri Yetki)
{
    public int FirmaId => Kullanici.FirmaId;
}

public static class YetkiUzantilari
{
    /// <summary>Uç noktaya Verim yetki kodu bağlar: ör. <c>.Yetki("StokIzleme")</c>.
    /// Yetki yoksa 403 (loglanır). Uç nokta Oturum'u HttpContext.Items'tan alır.</summary>
    public static RouteHandlerBuilder Yetki(this RouteHandlerBuilder b, string kod) =>
        b.RequireAuthorization().AddEndpointFilter(async (ctx, next) =>
        {
            var http = ctx.HttpContext;
            var oturum = await OturumAc(http);
            if (!oturum.Yetki.Var(kod))
                throw new YetkiHatasi(kod);
            return await next(ctx);
        }).WithMetadata(new YetkiKoduMeta(kod));

    /// <summary>Yalnız giriş ister ve Oturum'u hazırlar; yetki kontrolü sorguda yapılır
    /// (ör. fatura: tür bazında "{ISLEMKODU}Izleme").</summary>
    public static RouteHandlerBuilder Oturumlu(this RouteHandlerBuilder b) =>
        b.RequireAuthorization().AddEndpointFilter(async (ctx, next) =>
        {
            await OturumAc(ctx.HttpContext);
            return await next(ctx);
        });

    public static async Task<Oturum> OturumAc(HttpContext http)
    {
        if (http.Items.TryGetValue(nameof(Oturum), out var o) && o is Oturum hazir)
            return hazir;
        var k = http.User.Kullanici();
        var y = await http.RequestServices.GetRequiredService<YetkiServisi>().Getir(k.Id, k.FirmaId, http.RequestAborted);
        var oturum = new Oturum(k, y);
        http.Items[nameof(Oturum)] = oturum;
        return oturum;
    }

    public static Oturum Oturum(this HttpContext http) =>
        http.Items.TryGetValue(nameof(VerimApi.Yetki.Oturum), out var o) && o is Oturum s
            ? s
            : throw new InvalidOperationException("Oturum yok: uç noktaya .Yetki(...) eklenmemiş.");
}

public sealed record YetkiKoduMeta(string Kod);
