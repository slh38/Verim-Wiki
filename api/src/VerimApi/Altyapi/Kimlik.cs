using System.Security.Claims;

namespace VerimApi.Altyapi;

/// <summary>Token'daki kullanıcı bilgisi.</summary>
public sealed record Kullanici(int Id, string Ad, int FirmaId);

public static class KimlikUzantilari
{
    public const string FirmaClaim = "firma";

    public static Kullanici Kullanici(this ClaimsPrincipal p)
    {
        var id = p.FindFirstValue(ClaimTypes.NameIdentifier) ?? p.FindFirstValue("sub");
        var firma = p.FindFirstValue(FirmaClaim);
        if (!int.TryParse(id, out var kid) || !int.TryParse(firma, out var fid))
            throw new UnauthorizedAccessException("Geçersiz oturum.");
        return new Kullanici(kid, p.FindFirstValue(ClaimTypes.Name) ?? "", fid);
    }
}
