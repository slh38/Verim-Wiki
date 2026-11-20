using System.Security.Claims;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Scalar.AspNetCore;
using Serilog;
using Serilog.Context;
using Serilog.Formatting.Compact;
using VerimApi.Altyapi;
using VerimApi.Giris;
using VerimApi.Moduller.Saglik;
using VerimApi.Moduller.Alis;
using VerimApi.Moduller.Finans;
using VerimApi.Moduller.Uretim;
using VerimApi.Moduller.Cari;
using VerimApi.Moduller.Fatura;
using VerimApi.Moduller.Siparis;
using VerimApi.Moduller.Panel;
using VerimApi.Moduller.Stok;
using VerimApi.Yetki;

// Windows hizmeti olarak çalışırken çalışma klasörü System32 olur; ayar ve arayüz dosyaları exe'nin yanından okunsun.
var builder = WebApplication.CreateBuilder(new WebApplicationOptions
{
    Args = args,
    ContentRootPath = Microsoft.Extensions.Hosting.WindowsServices.WindowsServiceHelpers.IsWindowsService() ? AppContext.BaseDirectory : null,
});
builder.Host.UseWindowsService(o => o.ServiceName = "VerimRapor");
// Müşteri kurulumu: bağlantı, JWT anahtarı ve HTTPS ayarları C:\ProgramData\VerimRapor\ayarlar.json'da (yalnız yönetici ve hizmet okur).
// Deneme için yol VERIMRAPOR_AYAR ortam değişkeniyle değiştirilebilir. Dosya yoksa (geliştirme) atlanır.
builder.Configuration.AddJsonFile(
    Environment.GetEnvironmentVariable("VERIMRAPOR_AYAR")
        ?? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData), "VerimRapor", "ayarlar.json"),
    optional: true, reloadOnChange: false);
// Log klasörü: kurulumda C:\ProgramData\VerimRapor\logs (Log:Klasor); verilmezse exe'nin yanında.
var logKlasoru = builder.Configuration["Log:Klasor"] is { Length: > 0 } lk ? lk : Path.Combine(AppContext.BaseDirectory, "logs");

// ---- Log: konsol + günlük dönen JSON dosyası (logs/api-YYYYMMDD.json, 30 gün). Her satırda KayitNo, Kullanici, Firma.
builder.Host.UseSerilog((ctx, lc) => lc
    .ReadFrom.Configuration(ctx.Configuration)
    .Enrich.FromLogContext()
    .WriteTo.Console()
    .WriteTo.File(new CompactJsonFormatter(), Path.Combine(logKlasoru, "api-.json"),
        rollingInterval: RollingInterval.Day, retainedFileCountLimit: 30));

// ---- Ayarlar
builder.Services.Configure<VerimAyarlari>(builder.Configuration.GetSection("Verim"));
builder.Services.Configure<JwtAyarlari>(builder.Configuration.GetSection("Jwt"));

// ---- Servisler
builder.Services.AddMemoryCache();
builder.Services.AddSingleton<Veritabani>();
builder.Services.AddSingleton<YetkiServisi>();
builder.Services.AddSingleton<AnahtarKaynagi>();
builder.Services.AddSingleton<FirmaKesfi>();
builder.Services.AddHostedService(sp => sp.GetRequiredService<FirmaKesfi>());
builder.Services.AddSingleton<StokSorgulari>();
builder.Services.AddSingleton<MaliyetSorgulari>();
builder.Services.AddSingleton<BirimKontrolSorgulari>();
builder.Services.AddSingleton<PanelSorgulari>();
builder.Services.AddSingleton<CariSorgulari>();
builder.Services.AddSingleton<FaturaSorgulari>();
builder.Services.AddSingleton<SiparisSorgulari>();
builder.Services.AddSingleton<AlisSorgulari>();
builder.Services.AddSingleton<FinansSorgulari>();
builder.Services.AddSingleton<UretimSorgulari>();

// ---- Hata yanıtı: ProblemDetails + kayıt numarası
builder.Services.AddProblemDetails(o => o.CustomizeProblemDetails = c =>
    c.ProblemDetails.Extensions["kayitNo"] = c.HttpContext.TraceIdentifier);
builder.Services.AddExceptionHandler<HataYakalayici>();

// ---- Kimlik: JWT
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer();
builder.Services.AddOptions<JwtBearerOptions>(JwtBearerDefaults.AuthenticationScheme)
    .Configure<AnahtarKaynagi, IOptions<JwtAyarlari>>((o, anahtar, jwt) =>
    {
        o.MapInboundClaims = false;
        o.TokenValidationParameters = new TokenValidationParameters
        {
            ValidIssuer = jwt.Value.Yayinci,
            ValidAudience = jwt.Value.Yayinci,
            IssuerSigningKey = anahtar.Anahtar,
            NameClaimType = ClaimTypes.Name,
            ClockSkew = TimeSpan.FromMinutes(1),
        };
    });
builder.Services.AddAuthorization();

// ---- Giriş denemesi sınırı: IP başına dakikada 10
builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = 429;
    o.AddPolicy("giris", ctx => RateLimitPartition.GetFixedWindowLimiter(
        ctx.Connection.RemoteIpAddress?.ToString() ?? "?",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 10, Window = TimeSpan.FromMinutes(1) }));
});

builder.Services.AddOpenApi();

var app = builder.Build();

// Ayar kontrolü: eksik ayarla açılıp ilk istekte patlamasın.
var ayar = app.Services.GetRequiredService<IOptions<VerimAyarlari>>().Value;
if (string.IsNullOrWhiteSpace(ayar.SistemBaglanti))
    throw new InvalidOperationException("Verim:SistemBaglanti ayarı gerekli (ortam değişkeni Verim__SistemBaglanti).");
// Elle tanımlanıp bağlantısı verilmeyen firma, sistem bağlantısından türetilir.
foreach (var f in ayar.Firmalar.Where(f => string.IsNullOrWhiteSpace(f.Baglanti))) f.Baglanti = ayar.Baglanti(f.Id);
await app.Services.GetRequiredService<FirmaKesfi>().Yenile(CancellationToken.None);
if (ayar.TumFirmalar.Count == 0)
    throw new InvalidOperationException("Hiç firma bulunamadı: Verim:Firmalar ya da VerimSQL.FIRMA + Verim:FirmaVeritabaniKalibi ayarını kontrol edin.");
_ = app.Services.GetRequiredService<AnahtarKaynagi>(); // üretimde anahtar yoksa açılışta dur

// Her yanıtta kayıt numarası; log satırlarına kullanıcı ve firma.
app.Use(async (ctx, next) =>
{
    ctx.Response.Headers["X-Kayit-No"] = ctx.TraceIdentifier;
    using (LogContext.PushProperty("KayitNo", ctx.TraceIdentifier))
        await next();
});
// İstek logu hata yakalayıcının DIŞINDA: yakalanan hata yanıt koduyla loglanır (4xx bilgi, 5xx hata).
app.UseSerilogRequestLogging(o =>
{
    o.MessageTemplate = "HTTP {RequestMethod} {RequestPath} {StatusCode} {Elapsed:0} ms";
    o.GetLevel = (ctx, _, ex) => ex is not null || ctx.Response.StatusCode >= 500
        ? Serilog.Events.LogEventLevel.Error
        : Serilog.Events.LogEventLevel.Information;
    o.EnrichDiagnosticContext = (d, ctx) =>
    {
        d.Set("Kullanici", ctx.User.FindFirstValue(ClaimTypes.NameIdentifier));
        d.Set("Firma", ctx.User.FindFirstValue(KimlikUzantilari.FirmaClaim));
    };
});
app.UseExceptionHandler();
app.UseStatusCodePages();
// Web arayüzü: api/web (React + Vite) derlenip wwwroot'a yazılır. Veriyi aynı adresteki API'den alır.
// style-src 'unsafe-inline': AG Grid tema stillerini çalışma anında ekliyor.
app.Use(async (ctx, next) =>
{
    ctx.Response.Headers["X-Content-Type-Options"] = "nosniff";
    ctx.Response.Headers["Referrer-Policy"] = "no-referrer";
    if (!ctx.Request.Path.StartsWithSegments("/scalar"))
        ctx.Response.Headers["Content-Security-Policy"] =
            "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; frame-ancestors 'none'";
    await next();
});
app.UseDefaultFiles();
// no-cache: tarayıcı her açılışta dosyanın değişip değişmediğini sorar (ETag); güncellemeden sonra eski ekran kalmaz.
app.UseStaticFiles(new StaticFileOptions
{
    OnPrepareResponse = c => c.Context.Response.Headers.CacheControl = "no-cache",
});
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();                 // /openapi/v1.json
    app.MapScalarApiReference();      // /scalar
}

SaglikUclari.Ekle(app);
GirisUclari.Ekle(app);
StokUclari.Ekle(app);
PanelUclari.Ekle(app);
CariUclari.Ekle(app);
FaturaUclari.Ekle(app);
SiparisUclari.Ekle(app);
AlisUclari.Ekle(app);
FinansUclari.Ekle(app);
UretimUclari.Ekle(app);

// Tek sayfa uygulama: bilinmeyen adresler (ör. /stok/123) arayüze düşer; API yolları 404 döner.
app.MapFallbackToFile("index.html");

app.Run();
