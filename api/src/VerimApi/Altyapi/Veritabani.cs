using System.Data;
using System.Diagnostics;
using System.Runtime.CompilerServices;
using Dapper;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Options;

namespace VerimApi.Altyapi;

/// <summary>
/// Veritabanına tek giriş noktası. Bilinçli olarak yalnız OKUMA yöntemleri var (Execute yok):
/// rapor bölümü hiçbir şey yazmaz. Her sorgu süresiyle loglanır; hata, sorgu adıyla birlikte SorguHatasi'na çevrilir.
/// </summary>
public sealed class Veritabani(IOptions<VerimAyarlari> ayar, ILogger<Veritabani> log)
{
    private readonly VerimAyarlari _a = ayar.Value;

    /// <summary>Firma (Verim_N) veritabanında sorgu.
    /// kirli=true: READ UNCOMMITTED. Raporlar canlı ERP'deki masaüstü kullanıcılarını kilitlemesin diye (Verim de NOLOCK kullanıyor).</summary>
    public Task<List<T>> Liste<T>(int firmaId, string sql, object? p = null, bool kirli = true,
        CancellationToken ct = default, [CallerMemberName] string sorgu = "")
        => Calistir(_a.Firma(firmaId).Baglanti, sql, kirli, sorgu, async c =>
            (await c.QueryAsync<T>(Komut(sql, p, ct))).AsList());

    public Task<T?> Tek<T>(int firmaId, string sql, object? p = null, bool kirli = true,
        CancellationToken ct = default, [CallerMemberName] string sorgu = "")
        => Calistir(_a.Firma(firmaId).Baglanti, sql, kirli, sorgu, c =>
            c.QueryFirstOrDefaultAsync<T>(Komut(sql, p, ct)));

    /// <summary>Tek gidişte birden çok sonuç kümesi.</summary>
    public Task<T> Coklu<T>(int firmaId, string sql, object? p, Func<SqlMapper.GridReader, Task<T>> oku,
        bool kirli = true, CancellationToken ct = default, [CallerMemberName] string sorgu = "")
        => Calistir(_a.Firma(firmaId).Baglanti, sql, kirli, sorgu, async c =>
        {
            using var g = await c.QueryMultipleAsync(Komut(sql, p, ct));
            return await oku(g);
        });

    /// <summary>VerimSQL (sistem) veritabanında sorgu. Kullanıcı/yetki okuması tutarlı olsun diye kirli okuma yok.</summary>
    public Task<List<T>> SistemListe<T>(string sql, object? p = null,
        CancellationToken ct = default, [CallerMemberName] string sorgu = "")
        => Calistir(_a.SistemBaglanti, sql, false, sorgu, async c =>
            (await c.QueryAsync<T>(Komut(sql, p, ct))).AsList());

    /// <summary>Sağlık kontrolü: bağlanıp SELECT 1.</summary>
    public async Task<long> Yokla(string baglanti, CancellationToken ct)
    {
        var sw = Stopwatch.StartNew();
        await using var c = new SqlConnection(baglanti);
        await c.OpenAsync(ct);
        await c.ExecuteScalarAsync<int>(new CommandDefinition("SELECT 1", commandTimeout: 5, cancellationToken: ct));
        return sw.ElapsedMilliseconds;
    }

    /// <summary>varchar kolonlarla karşılaştırılan metin parametresi (nvarchar dönüşümü indeksi bozmasın).</summary>
    public static DbString Ansi(string? s, int uzunluk = 100) =>
        new() { Value = s, IsAnsi = true, Length = uzunluk };

    private CommandDefinition Komut(string sql, object? p, CancellationToken ct) =>
        new(sql, p, commandTimeout: _a.KomutZamanAsimiSn, cancellationToken: ct);

    private async Task<T> Calistir<T>(string baglanti, string sql, bool kirli, string sorgu, Func<SqlConnection, Task<T>> is_)
    {
        var sw = Stopwatch.StartNew();
        try
        {
            await using var c = new SqlConnection(baglanti);
            await c.OpenAsync();
            // Havuzdaki bağlantı önceki isteğin yalıtım düzeyini taşıyabilir (eski SQL sürümleri); her seferinde açıkça ayarla.
            await c.ExecuteAsync(kirli
                ? "SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED"
                : "SET TRANSACTION ISOLATION LEVEL READ COMMITTED");
            var sonuc = await is_(c);
            var ms = sw.ElapsedMilliseconds;
            if (ms > _a.YavasSorguMs)
                log.LogWarning("Yavaş sorgu {Sorgu} {Ms} ms", sorgu, ms);
            else
                log.LogDebug("Sorgu {Sorgu} {Ms} ms", sorgu, ms);
            return sonuc;
        }
        catch (SqlException ex)
        {
            throw new SorguHatasi(sorgu, ex);
        }
    }
}
