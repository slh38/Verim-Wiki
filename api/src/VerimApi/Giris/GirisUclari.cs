using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Giris;

public sealed record GirisIstegi(string Kullanici, string Parola, int? Firma);
public sealed record FirmaDegistirIstegi(int Firma);
public sealed record GirisYaniti(string Token, DateTime Bitis, object Kullanici, object Firma);

/// <summary>
/// Kullanıcı Verim masaüstündeki kullanıcı adı ve parolasıyla girer (VerimSQL.KULLANICI).
/// Verim parolayı açık metin tutuyor; API karşılaştırmayı büyük/küçük harf duyarlı ve sabit sürede yapar,
/// parolayı hiçbir loga yazmaz. Giriş ucu hız sınırlıdır (Program.cs → "giris" politikası).
/// </summary>
public static class GirisUclari
{
    public static void Ekle(WebApplication app)
    {
        app.MapPost("/giris", Giris).AllowAnonymous().RequireRateLimiting("giris")
            .WithTags("Giriş").WithSummary("Verim kullanıcısıyla giriş; token döner");

        // Giriş ekranı bilgisi: firma/yıl listesi (yalnız ad ve yıl) ve geliştirme girişinin açık olup olmadığı.
        var gelistirme = app.Environment.IsDevelopment() && app.Configuration.GetValue<bool>("Gelistirme:ParolasizGiris");
        app.MapGet("/giris/bilgi", (HttpContext http, IOptions<VerimAyarlari> a) => Results.Ok(new
        {
            gelistirme = gelistirme && System.Net.IPAddress.IsLoopback(http.Connection.RemoteIpAddress!),
            firmalar = a.Value.GiristeFirmaListesi ? a.Value.TumFirmalar.Select(FirmaOzeti) : null,
        })).AllowAnonymous().WithTags("Giriş").WithSummary("Giriş ekranı için firma/yıl listesi");

        app.MapGet("/ben/firmalar", async (HttpContext http, Veritabani db, IOptions<VerimAyarlari> a, CancellationToken ct) =>
        {
            var k = http.User.Kullanici();
            var izinli = await IzinliFirmalar(k.Id, db, ct);
            return Results.Ok(a.Value.TumFirmalar.Where(f => izinli.Contains(f.Id)).Select(FirmaOzeti));
        }).RequireAuthorization().WithTags("Giriş").WithSummary("Kullanıcının girebildiği firmalar");

        app.MapPost("/firma-degistir", async (FirmaDegistirIstegi istek, HttpContext http, Veritabani db, IOptions<VerimAyarlari> a,
            IOptions<JwtAyarlari> jwt, AnahtarKaynagi anahtar, ILoggerFactory lf, CancellationToken ct) =>
        {
            var k = http.User.Kullanici();
            return await TokenVer(k.Id, k.Ad, a.Value.Firma(istek.Firma), db, jwt, anahtar, lf.CreateLogger("Giris"), ct);
        }).RequireAuthorization().WithTags("Giriş").WithSummary("Başka firma/yıla geç; yeni token döner");

        // YALNIZ GELİŞTİRME: gerçek parola kullanmadan test etmek için. Development ortamı + ayar açık + istek bu bilgisayardan.
        if (app.Environment.IsDevelopment() && app.Configuration.GetValue<bool>("Gelistirme:ParolasizGiris"))
        {
            app.MapPost("/gelistirme/token", async (HttpContext http, int kullaniciId, int? firma, Veritabani db, IOptions<VerimAyarlari> ayar,
                IOptions<JwtAyarlari> jwt, AnahtarKaynagi anahtar, ILoggerFactory lf, CancellationToken ct) =>
            {
                if (!System.Net.IPAddress.IsLoopback(http.Connection.RemoteIpAddress!))
                    return Results.Problem(statusCode: 403, title: "Yalnız yerel");
                var ad = (await db.SistemListe<string>("SELECT KULLANICI FROM KULLANICI WHERE Kullanici_ID = @k", new { k = kullaniciId }, ct))
                    .FirstOrDefault() ?? throw new BulunamadiHatasi($"Kullanıcı {kullaniciId} yok.");
                lf.CreateLogger("Giris").LogWarning("GELİŞTİRME parolasız token {KullaniciId}", kullaniciId);
                var f = firma is int fid ? ayar.Value.Firma(fid) : ayar.Value.TumFirmalar[0];
                return await TokenVer(kullaniciId, ad, f, db, jwt, anahtar, lf.CreateLogger("Giris"), ct);
            }).AllowAnonymous().WithTags("Geliştirme");
        }

        app.MapGet("/ben", async (HttpContext http, IOptions<VerimAyarlari> a) =>
        {
            var o = await YetkiUzantilari.OturumAc(http);
            var f = a.Value.Firma(o.FirmaId);
            return Results.Ok(new
            {
                kullanici = new { o.Kullanici.Id, o.Kullanici.Ad },
                firma = FirmaOzeti(f),
                yetkiler = o.Yetki.Izinli.Order(),
                o.Yetki.MaliyetGorur,
                depolar = o.Yetki.Depolar,
                subeler = o.Yetki.Subeler,
            });
        }).RequireAuthorization().WithTags("Giriş").WithSummary("Oturumdaki kullanıcı ve yetkileri (null = hepsi)");
    }

    private static async Task<IResult> Giris(GirisIstegi istek, Veritabani db, IOptions<VerimAyarlari> ayar,
        IOptions<JwtAyarlari> jwt, AnahtarKaynagi anahtar, ILoggerFactory lf, CancellationToken ct)
    {
        var log = lf.CreateLogger("Giris");
        if (string.IsNullOrWhiteSpace(istek.Kullanici) || string.IsNullOrEmpty(istek.Parola))
            throw new IstekHatasi("Kullanıcı adı ve parola gerekli.");

        // İstemci firma göndermezse en yeni yılın ilk firması.
        var firma = istek.Firma is int fid ? ayar.Value.Firma(fid) : ayar.Value.TumFirmalar[0];

        var adaylar = await db.SistemListe<(int Id, string Ad, string? Parola)>(
            "SELECT Kullanici_ID, KULLANICI, PAROLA FROM KULLANICI WHERE KULLANICI = @ad",
            new { ad = Veritabani.Ansi(istek.Kullanici.Trim(), 20) }, ct);

        var eslesen = adaylar.Where(k => EsitMi(k.Parola, istek.Parola)).ToList();
        if (eslesen.Count != 1)
        {
            log.LogWarning("Hatalı giriş denemesi {KullaniciAdi}", istek.Kullanici.Trim());
            return Hatali();
        }
        var k = eslesen[0];
        return await TokenVer(k.Id, k.Ad, firma, db, jwt, anahtar, log, ct);
    }

    /// <summary>Firma yetkisini kontrol edip token üretir.</summary>
    private static async Task<IResult> TokenVer(int kullaniciId, string ad, FirmaAyari firma, Veritabani db,
        IOptions<JwtAyarlari> jwt, AnahtarKaynagi anahtar, ILogger log, CancellationToken ct)
    {
        var k = (Id: kullaniciId, Ad: ad);
        var firmaYetkisi = await db.SistemListe<int>(
            "SELECT CASE WHEN COALESCE(Yetkisi, 0) = 1 THEN 1 ELSE 0 END FROM FIRMAYETKISI WHERE Kullanici_FID = @k AND Firma_FID = @f",
            new { k = k.Id, f = firma.Id }, ct);
        if (firmaYetkisi.Count == 0 || firmaYetkisi.Any(x => x == 0))
        {
            log.LogWarning("Firma yetkisi yok {KullaniciId} {FirmaId}", k.Id, firma.Id);
            return Results.Problem(statusCode: 403, title: "Yetki yok", detail: "Bu firmaya giriş yetkiniz yok.");
        }

        var bitis = DateTime.UtcNow.AddHours(jwt.Value.SureSaat);
        var token = new JwtSecurityTokenHandler().WriteToken(new JwtSecurityToken(
            issuer: jwt.Value.Yayinci, audience: jwt.Value.Yayinci,
            claims:
            [
                new Claim(ClaimTypes.NameIdentifier, k.Id.ToString()),
                new Claim(ClaimTypes.Name, k.Ad.Trim()),
                new Claim(KimlikUzantilari.FirmaClaim, firma.Id.ToString()),
            ],
            expires: bitis,
            signingCredentials: new SigningCredentials(anahtar.Anahtar, SecurityAlgorithms.HmacSha256)));

        log.LogInformation("Giriş {KullaniciId} {FirmaId}", k.Id, firma.Id);
        return Results.Ok(new GirisYaniti(token, bitis,
            new { k.Id, Ad = k.Ad.Trim() }, FirmaOzeti(firma)));
    }

    private static object FirmaOzeti(FirmaAyari f) => new { f.Id, f.Yil, Ad = f.Ad ?? $"Firma {f.Id}" };

    /// <summary>Kullanıcının yetkili olduğu firmalar (FIRMAYETKISI; çift satır varsa hepsi açık olmalı, TokenVer ile aynı kural).</summary>
    private static async Task<HashSet<int>> IzinliFirmalar(int kullaniciId, Veritabani db, CancellationToken ct) =>
        (await db.SistemListe<int>(
            "SELECT Firma_FID FROM FIRMAYETKISI WHERE Kullanici_FID = @k GROUP BY Firma_FID HAVING MIN(CASE WHEN COALESCE(Yetkisi, 0) = 1 THEN 1 ELSE 0 END) = 1",
            new { k = kullaniciId }, ct)).ToHashSet();

    private static IResult Hatali() =>
        Results.Problem(statusCode: 401, title: "Giriş başarısız", detail: "Kullanıcı adı veya parola hatalı.");

    /// <summary>Büyük/küçük harf duyarlı, sabit sürede karşılaştırma. Verim char alanı sağdan boşlukla doldurabilir.</summary>
    private static bool EsitMi(string? kayitli, string girilen)
    {
        if (string.IsNullOrEmpty(kayitli)) return false;
        var a = Encoding.UTF8.GetBytes(kayitli.TrimEnd());
        var b = Encoding.UTF8.GetBytes(girilen);
        return CryptographicOperations.FixedTimeEquals(a, b);
    }
}

/// <summary>JWT imza anahtarı. Üretimde ayardan (en az 32 karakter) zorunlu; geliştirmede boşsa rastgele.</summary>
public sealed class AnahtarKaynagi
{
    public SymmetricSecurityKey Anahtar { get; }

    public AnahtarKaynagi(IOptions<JwtAyarlari> jwt, IHostEnvironment env)
    {
        var s = jwt.Value.Anahtar;
        if (string.IsNullOrEmpty(s))
        {
            if (!env.IsDevelopment())
                throw new InvalidOperationException("Jwt:Anahtar ayarı yok (ortam değişkeni Jwt__Anahtar).");
            s = Convert.ToBase64String(RandomNumberGenerator.GetBytes(48));
        }
        if (s.Length < 32)
            throw new InvalidOperationException("Jwt:Anahtar en az 32 karakter olmalı.");
        Anahtar = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(s));
    }
}
