using System.Security.Claims;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace VerimApi.Altyapi;

/// <summary>Kullanıcının düzeltebileceği hata (hatalı parametre vb.) → 400.</summary>
public class IstekHatasi(string mesaj) : Exception(mesaj);

/// <summary>Kayıt yok → 404.</summary>
public sealed class BulunamadiHatasi(string mesaj) : Exception(mesaj);

/// <summary>Yetki yok → 403.</summary>
public sealed class YetkiHatasi(string yetkiKodu) : Exception($"Bu işlem için '{yetkiKodu}' yetkisi gerekiyor.")
{
    public string YetkiKodu { get; } = yetkiKodu;
}

/// <summary>Sorgu hatası: hangi sorguda olduğunu taşır (log için).</summary>
public sealed class SorguHatasi(string sorgu, SqlException ic) : Exception($"Sorgu hatası: {sorgu}", ic)
{
    public string Sorgu { get; } = sorgu;
    public int SqlNo => ((SqlException)InnerException!).Number;
}

/// <summary>Bütün hatalar tek yerden geçer: loglanır (kayıt numarası, kullanıcı, uç nokta, SQL hata no)
/// ve kullanıcıya yalnız kısa mesaj + kayıt numarası döner.</summary>
public sealed class HataYakalayici(ILogger<HataYakalayici> log, IProblemDetailsService problem) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception ex, CancellationToken ct)
    {
        if (ex is OperationCanceledException && ctx.RequestAborted.IsCancellationRequested)
        {
            ctx.Response.StatusCode = 499; // istemci vazgeçti; hata değil
            return true;
        }

        var (durum, baslik, ayrinti) = ex switch
        {
            IstekHatasi => (400, "Geçersiz istek", ex.Message),
            BulunamadiHatasi => (404, "Bulunamadı", ex.Message),
            YetkiHatasi => (403, "Yetki yok", ex.Message),
            UnauthorizedAccessException => (401, "Oturum geçersiz", "Tekrar giriş yapın."),
            SorguHatasi { SqlNo: -2 } => (504, "Veritabanı zaman aşımı", "Sorgu çok uzun sürdü. Süzgeci daraltıp tekrar deneyin."),
            SorguHatasi => (500, "Veritabanı hatası", "Sorgu çalıştırılamadı."),
            _ => (500, "Beklenmeyen hata", "İşlem tamamlanamadı."),
        };

        var kullanici = ctx.User.FindFirstValue(ClaimTypes.NameIdentifier);
        var yol = ctx.Request.Path.Value + ctx.Request.QueryString.Value;
        if (durum >= 500)
        {
            if (ex is SorguHatasi sh)
                log.LogError(ex, "Sorgu hatası {Sorgu} SQL {SqlNo} {Yol} kullanıcı {Kullanici}", sh.Sorgu, sh.SqlNo, yol, kullanici);
            else
                log.LogError(ex, "Beklenmeyen hata {Yol} kullanıcı {Kullanici}", yol, kullanici);
        }
        else
        {
            log.LogWarning("{Durum} {Baslik}: {Mesaj} {Yol} kullanıcı {Kullanici}", durum, baslik, ex.Message, yol, kullanici);
        }

        ctx.Response.StatusCode = durum;
        return await problem.TryWriteAsync(new ProblemDetailsContext
        {
            HttpContext = ctx,
            Exception = ex,
            ProblemDetails = new ProblemDetails { Status = durum, Title = baslik, Detail = ayrinti },
        });
    }
}
