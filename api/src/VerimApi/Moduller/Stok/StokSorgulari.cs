using System.Data;
using System.Globalization;
using Dapper;
using Microsoft.Extensions.Caching.Memory;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Stok;

/// <summary>
/// Stok modülünün bütün SQL'i (yalnız SELECT, SQL 2014 uyumlu). Kurallar: docs/api/stok.md §2.
/// - Miktar = FATURADT + STOKFISIDT hareket toplamı (UNION ALL), yetkili depolar.
/// - Satılabilir = mevcut − açık alınan sipariş (FN$VaryantToplamlari kuralı).
/// - Satış = FT_Satis/FT_SatisIK/FT_Ihracat − FT_SatisIade, iptal faturalar hariç.
/// </summary>
public sealed class StokSorgulari(Veritabani db, IMemoryCache onbellek)
{
    public const int AzamiBoyut = 500;
    private const string SatisKodlari = "('FT_Satis','FT_SatisIK','FT_Ihracat','FT_SatisIade')";

    // ---------- ortak parçalar ----------

    private static string DepoSuz(Oturum o, string alias = "") =>
        o.Yetki.Depolar is null ? "" : $" AND {alias}Depolar_FID IN @depolar";

    /// <summary>Hareket kaynağı: (StokKart_FID, Depolar_FID, GIRENMIKTAR, CIKANMIKTAR).</summary>
    private static string HareketKaynagi(Oturum o, string ekKosul = "") => $"""
        SELECT StokKart_FID, Depolar_FID, GIRENMIKTAR, CIKANMIKTAR FROM FATURADT WHERE StokKart_FID > 0{ekKosul}{DepoSuz(o)}
        UNION ALL
        SELECT StokKart_FID, Depolar_FID, GIRENMIKTAR, CIKANMIKTAR FROM STOKFISIDT WHERE StokKart_FID > 0{ekKosul}{DepoSuz(o)}
        """;

    private static string AcikSiparis(Oturum o, string ekKosul = "") => $"""
        SELECT StokKart_FID, SUM(COALESCE(KALAN, 0)) AS Acik
        FROM SIPARISDT
        WHERE StokKart_FID > 0 AND ISLEMKODU = 'SP_AlinanSiparis'
          AND DURUMKODU NOT IN ('SP_Karsilandi','SP_Tamamlandi','SP_IptalEdildi','SP_OnayBekliyor'){ekKosul}{DepoSuz(o)}
        GROUP BY StokKart_FID
        """;

    private static string Like(string s) =>
        s.Replace("[", "[[]").Replace("%", "[%]").Replace("_", "[_]");

    private static string? Bos(string? s) => string.IsNullOrWhiteSpace(s) ? null : s.Trim();

    private static int Sayfa(int sayfa) => Math.Max(1, sayfa);
    private static int Boyut(int boyut) =>
        boyut is < 1 or > AzamiBoyut ? throw new IstekHatasi($"boyut 1–{AzamiBoyut} arası olmalı.") : boyut;

    // ---------- liste ----------

    public async Task<Sayfali<StokSatiri>> Liste(Oturum o, StokSuzgeci s, int[]? idler = null, CancellationToken ct = default)
    {
        // Boş parametre (?durum=) "hepsi" demek.
        s = s with { Durum = Bos(s.Durum), Ara = Bos(s.Ara) };
        if (s.Durum is not (null or "Aktif" or "Pasif"))
            throw new IstekHatasi("durum 'Aktif' ya da 'Pasif' olmalı.");
        var sayfa = Sayfa(s.Sayfa);
        var boyut = Boyut(s.Boyut);

        var w = new List<string>();
        var p = new DynamicParameters(new { depolar = o.Yetki.Depolar, atla = (sayfa - 1) * boyut, boyut });
        if (s.Durum is not null) { w.Add("s.DurumKodu = @durum"); p.Add("durum", Veritabani.Ansi(s.Durum, 25)); }
        if (s.Grup is not null) { w.Add("s.StokGrubu_FID = @grup"); p.Add("grup", s.Grup); }
        if (s.Marka is not null) { w.Add("s.Markasi_FID = @marka"); p.Add("marka", s.Marka); }
        if (s.Kategori is not null)
        {
            w.Add("(s.StokKategori_FID = @kat OR s.StokKategori2_FID = @kat OR s.StokKategori3_FID = @kat)");
            p.Add("kat", s.Kategori);
        }
        if (s.Stoklu is true) w.Add("COALESCE(h.Mevcut, 0) > 0");
        if (s.Stoklu is false) w.Add("COALESCE(h.Mevcut, 0) <= 0");
        if (!string.IsNullOrWhiteSpace(s.Ara))
        {
            var a = s.Ara.Trim();
            w.Add("""
                (s.STOKKODU LIKE @araBas OR s.STOKADI LIKE @araIc OR s.BARKODU = @ara
                 OR s.StokKart_ID IN (SELECT StokKart_FID FROM BARKOD WHERE BARKODU = @ara))
                """);
            p.Add("ara", Veritabani.Ansi(a, 50));
            p.Add("araBas", Veritabani.Ansi(Like(a) + "%", 60));
            p.Add("araIc", Veritabani.Ansi("%" + Like(a) + "%", 110));
        }
        if (idler is not null) { w.Add("s.StokKart_ID IN @idler"); p.Add("idler", idler); }

        var sql = $"""
            WITH h AS (
                SELECT StokKart_FID, SUM(COALESCE(GIRENMIKTAR, 0) - COALESCE(CIKANMIKTAR, 0)) AS Mevcut
                FROM ({HareketKaynagi(o)}) x GROUP BY StokKart_FID
            ), sp AS ({AcikSiparis(o)})
            SELECT s.StokKart_ID AS Id, s.STOKKODU AS Kod, s.STOKADI AS Ad,
                   COALESCE(NULLIF(s.BIRIMTANIMADI, ''), s.BIRIMA) AS Birim, s.KDV AS Kdv, s.DurumKodu AS Durum,
                   s.StokGrubu_FID AS GrupId, g.OZELKOD AS Grup, s.Markasi_FID AS MarkaId, m.OZELKOD AS Marka,
                   s.StokKategori_FID AS KategoriId, kt.KategoriAdi AS Kategori,
                   s.URETICIKODU AS UreticiKodu, s.IslemKodu AS Tur, s.DOVIZTURU AS Doviz,
                   COALESCE(h.Mevcut, 0) AS Mevcut, COALESCE(h.Mevcut, 0) - COALESCE(sp.Acik, 0) AS Satilabilir,
                   s.MEVCUT AS KartMevcut, s.SonHareketTarihi AS SonHareket,
                   COUNT(*) OVER () AS Toplam
            FROM STOKKART s
            LEFT JOIN h ON h.StokKart_FID = s.StokKart_ID
            LEFT JOIN sp ON sp.StokKart_FID = s.StokKart_ID
            LEFT JOIN OZELLIST g ON g.OzelList_ID = s.StokGrubu_FID
            LEFT JOIN OZELLIST m ON m.OzelList_ID = s.Markasi_FID
            LEFT JOIN STOKKATEGORI kt ON kt.StokKategori_ID = s.StokKategori_FID
            {(w.Count > 0 ? "WHERE " + string.Join("\n  AND ", w) : "")}
            ORDER BY s.STOKKODU
            OFFSET @atla ROWS FETCH NEXT @boyut ROWS ONLY
            """;

        var satirlar = await db.Liste<StokSatiri>(o.FirmaId, sql, p, ct: ct);
        return new Sayfali<StokSatiri>(satirlar, satirlar.FirstOrDefault()?.Toplam ?? 0, sayfa, boyut);
    }

    /// <summary>Liste + her stoğun depo kırılımı (GET /rapor/stok/miktar).</summary>
    public async Task<Sayfali<StokSatiri>> Miktar(Oturum o, StokSuzgeci s, CancellationToken ct)
    {
        var liste = await Liste(o, s, ct: ct);
        if (liste.Kayitlar.Count == 0) return liste;
        var ids = liste.Kayitlar.Select(k => k.Id).ToArray();
        var depolar = await db.Liste<DepoMiktari>(o.FirmaId, $"""
            SELECT x.StokKart_FID AS StokId, x.Depolar_FID AS DepoId, d.DEPOADI AS Depo,
                   SUM(COALESCE(x.GIRENMIKTAR, 0) - COALESCE(x.CIKANMIKTAR, 0)) AS Mevcut
            FROM ({HareketKaynagi(o, " AND StokKart_FID IN @ids")}) x
            LEFT JOIN DEPOLAR d ON d.Depolar_ID = x.Depolar_FID
            GROUP BY x.StokKart_FID, x.Depolar_FID, d.DEPOADI
            ORDER BY x.Depolar_FID
            """, new { ids, depolar = o.Yetki.Depolar }, ct: ct);
        var grup = depolar.ToLookup(d => d.StokId);
        foreach (var k in liste.Kayitlar) k.Depolar = grup[k.Id].ToList();
        return liste;
    }

    // ---------- ayrıntı ----------

    public async Task<StokAyrintisi> Ayrinti(Oturum o, int id, CancellationToken ct)
    {
        var kart = (await Liste(o, new StokSuzgeci(Boyut: 1), [id], ct)).Kayitlar.FirstOrDefault()
                   ?? throw new BulunamadiHatasi($"Stok {id} bulunamadı.");

        var alisGizle = o.Yetki.MaliyetGorur ? "" : " AND COALESCE(g.FiyatTurKodu, '') <> 'Alis_Fiyati'";
        var sql = $"""
            SELECT b.BARKODU AS Kod, b.BIRIMI AS Birim, b.CARPAN AS Carpan,
                   b.BOYUT1_FID AS Boyut1Id, b1.Tanim AS Boyut1, b.BOYUT2_FID AS Boyut2Id, b2.Tanim AS Boyut2
            FROM BARKOD b
            LEFT JOIN ALTSTOKBOYUT1 b1 ON b1.AltStokBoyut1_ID = b.BOYUT1_FID
            LEFT JOIN ALTSTOKBOYUT2 b2 ON b2.AltStokBoyut2_ID = b.BOYUT2_FID
            WHERE b.StokKart_FID = @id
            ORDER BY b.Barkod_ID;

            SELECT f.FiyatGrubu_FID AS GrupId, g.Tanim AS Grup, g.FiyatTurKodu AS Tur,
                   CAST(CASE WHEN g.KdvDurumKodu = 'Kdv_Dahil' THEN 1 ELSE 0 END AS bit) AS KdvDahil,
                   f.Birimi AS Birim, f.BirimFiyati AS Tutar, f.ParaBirimi AS ParaBirimi
            FROM FIYAT f
            JOIN FIYATGRUBU g ON g.FiyatGrubu_ID = f.FiyatGrubu_FID
            WHERE f.StokKart_FID = @id AND COALESCE(f.BirimFiyati, 0) > 0{alisGizle}  -- Verim (FN$YeniFiyatGetir) 0/boş satırı fiyat saymaz; boş olanlar indirim/zam kuralı
            ORDER BY g.SiraNo, f.Birimi;

            SELECT a.BOYUT1_FID AS Boyut1Id, b1.Tanim AS Boyut1, a.BOYUT2_FID AS Boyut2Id, b2.Tanim AS Boyut2,
                   SUM(COALESCE(a.GIRENMIKTAR, 0) - COALESCE(a.CIKANMIKTAR, 0)) AS Mevcut
            FROM ALTSTOK a
            LEFT JOIN ALTSTOKBOYUT1 b1 ON b1.AltStokBoyut1_ID = a.BOYUT1_FID
            LEFT JOIN ALTSTOKBOYUT2 b2 ON b2.AltStokBoyut2_ID = a.BOYUT2_FID
            WHERE a.StokKart_FID = @id{DepoSuz(o, "a.")}
            GROUP BY a.BOYUT1_FID, b1.Tanim, a.BOYUT2_FID, b2.Tanim
            ORDER BY b1.Tanim, b2.Tanim;

            SELECT x.Depolar_FID AS DepoId, d.DEPOADI AS Depo,
                   SUM(COALESCE(x.GIRENMIKTAR, 0) - COALESCE(x.CIKANMIKTAR, 0)) AS Mevcut
            FROM ({HareketKaynagi(o, " AND StokKart_FID = @id")}) x
            LEFT JOIN DEPOLAR d ON d.Depolar_ID = x.Depolar_FID
            GROUP BY x.Depolar_FID, d.DEPOADI
            ORDER BY x.Depolar_FID;

            SELECT ALISFIYATI AS AlisFiyati, ORTMALIYET AS OrtalamaMaliyet FROM STOKKART WHERE StokKart_ID = @id;
            """;

        return await db.Coklu(o.FirmaId, sql, new { id, depolar = o.Yetki.Depolar }, async g =>
        {
            var barkodlar = (await g.ReadAsync<Barkod>()).AsList();
            var fiyatlar = (await g.ReadAsync<Fiyat>()).AsList();
            var varyantlar = (await g.ReadAsync<Varyant>()).AsList();
            var depolar = (await g.ReadAsync<DepoMiktari>()).AsList();
            var maliyet = await g.ReadFirstOrDefaultAsync<Maliyet>();
            return new StokAyrintisi(kart, barkodlar, fiyatlar, varyantlar, depolar, o.Yetki.MaliyetGorur ? maliyet : null);
        }, ct: ct);
    }

    public async Task<IReadOnlyList<StokSatiri>> Barkodla(Oturum o, string barkod, CancellationToken ct)
    {
        var ids = await db.Liste<int>(o.FirmaId, """
            SELECT StokKart_FID FROM BARKOD WHERE BARKODU = @b AND StokKart_FID > 0
            UNION
            SELECT StokKart_ID FROM STOKKART WHERE BARKODU = @b
            """, new { b = Veritabani.Ansi(barkod.Trim(), 50) }, ct: ct);
        if (ids.Count == 0) throw new BulunamadiHatasi($"Barkod '{barkod}' bulunamadı.");
        return (await Liste(o, new StokSuzgeci(Boyut: AzamiBoyut), ids.ToArray(), ct)).Kayitlar;
    }

    // ---------- fiyat ----------

    public async Task<Sayfali<FiyatListeSatiri>> FiyatListesi(Oturum o, int grup, string? durum, string? ara, int sayfa, int boyut, CancellationToken ct)
    {
        var g = (await Tanimlar(o, ct)).FiyatGruplari.FirstOrDefault(x => x.Id == grup)
                ?? throw new BulunamadiHatasi($"Fiyat grubu {grup} tanımlı değil.");
        if (g.Tur == "Alis_Fiyati" && !o.Yetki.MaliyetGorur)
            throw new YetkiHatasi(YetkiServisi.MaliyetKodu);
        sayfa = Sayfa(sayfa); boyut = Boyut(boyut);

        var w = new List<string> { "f.FiyatGrubu_FID = @grup", "COALESCE(f.BirimFiyati, 0) > 0" };
        var p = new DynamicParameters(new { grup, atla = (sayfa - 1) * boyut, boyut });
        durum = Bos(durum);
        if (durum is not null) { w.Add("s.DurumKodu = @durum"); p.Add("durum", Veritabani.Ansi(durum, 25)); }
        if (!string.IsNullOrWhiteSpace(ara))
        {
            w.Add("(s.STOKKODU LIKE @araBas OR s.STOKADI LIKE @araIc)");
            p.Add("araBas", Veritabani.Ansi(Like(ara.Trim()) + "%", 60));
            p.Add("araIc", Veritabani.Ansi("%" + Like(ara.Trim()) + "%", 110));
        }
        var satirlar = await db.Liste<FiyatListeSatiri>(o.FirmaId, $"""
            SELECT s.StokKart_ID AS Id, s.STOKKODU AS Kod, s.STOKADI AS Ad, f.Birimi AS Birim,
                   f.BirimFiyati AS Tutar, f.ParaBirimi AS ParaBirimi, COUNT(*) OVER () AS Toplam
            FROM FIYAT f
            JOIN STOKKART s ON s.StokKart_ID = f.StokKart_FID
            WHERE {string.Join(" AND ", w)}
            ORDER BY s.STOKKODU, f.Birimi
            OFFSET @atla ROWS FETCH NEXT @boyut ROWS ONLY
            """, p, ct: ct);
        return new Sayfali<FiyatListeSatiri>(satirlar, satirlar.FirstOrDefault()?.Toplam ?? 0, sayfa, boyut);
    }

    // ---------- hareketler ----------

    public async Task<HareketListesi> Hareketler(Oturum o, int id, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        const int azami = 5000;
        var tum = await db.Liste<Hareket>(o.FirmaId, $"""
            SELECT x.Tarih, x.IslemKodu, x.BelgeNo, x.Kaynak, x.DepoId, dp.DEPOADI AS Depo, x.Giren, x.Cikan
            FROM (
                SELECT d.ISLEMTARIHI AS Tarih, d.ISLEMKODU AS IslemKodu,
                       COALESCE(NULLIF(d.FATURANO, ''), d.IRSALIYENO) AS BelgeNo, 'FATURADT' AS Kaynak, d.FaturaDT_ID AS SatirId,
                       d.Depolar_FID AS DepoId, COALESCE(d.GIRENMIKTAR, 0) AS Giren, COALESCE(d.CIKANMIKTAR, 0) AS Cikan
                FROM FATURADT d WHERE d.StokKart_FID = @id{DepoSuz(o, "d.")}
                UNION ALL
                SELECT d.ISLEMTARIHI, d.ISLEMKODU, f.BELGENO, 'STOKFISIDT', d.StokFisiDT_ID,
                       d.Depolar_FID, COALESCE(d.GIRENMIKTAR, 0), COALESCE(d.CIKANMIKTAR, 0)
                FROM STOKFISIDT d LEFT JOIN STOKFISI f ON f.StokFisi_ID = d.StokFisi_FID
                WHERE d.StokKart_FID = @id{DepoSuz(o, "d.")}
            ) x
            LEFT JOIN DEPOLAR dp ON dp.Depolar_ID = x.DepoId
            ORDER BY x.Tarih, x.Kaynak, x.SatirId
            """, new { id, depolar = o.Yetki.Depolar }, ct: ct);

        decimal bakiye = 0, devreden = 0;
        var sonuc = new List<Hareket>();
        foreach (var h in tum)
        {
            bakiye += h.Giren - h.Cikan;
            h.Bakiye = bakiye;
            if (bas is not null && h.Tarih < bas) { devreden = bakiye; continue; }
            if (bit is not null && h.Tarih >= bit) break;
            sonuc.Add(h);
        }
        var kesildi = sonuc.Count > azami;
        if (kesildi) sonuc = sonuc[^azami..]; // en yeni 5000
        return new HareketListesi(id, bas, bit, devreden, sonuc, kesildi);
    }

    // ---------- satış ----------

    private static readonly Dictionary<string, (string Anahtar, string Ad, string Join)> Kirilimlar = new()
    {
        ["ay"] = ("CONVERT(char(7), d.ISLEMTARIHI, 120)", "MAX(CONVERT(char(7), d.ISLEMTARIHI, 120))", ""),
        ["gun"] = ("CONVERT(char(10), d.ISLEMTARIHI, 120)", "MAX(CONVERT(char(10), d.ISLEMTARIHI, 120))", ""),
        ["stok"] = ("CAST(d.StokKart_FID AS varchar(20))", "MAX(s.STOKKODU + ' ' + COALESCE(s.STOKADI, ''))", ""),
        ["grup"] = ("CAST(s.StokGrubu_FID AS varchar(20))", "MAX(g.OZELKOD)", "LEFT JOIN OZELLIST g ON g.OzelList_ID = s.StokGrubu_FID"),
        ["marka"] = ("CAST(s.Markasi_FID AS varchar(20))", "MAX(m.OZELKOD)", "LEFT JOIN OZELLIST m ON m.OzelList_ID = s.Markasi_FID"),
        ["kategori"] = ("CAST(s.StokKategori_FID AS varchar(20))", "MAX(kt.KategoriAdi)", "LEFT JOIN STOKKATEGORI kt ON kt.StokKategori_ID = s.StokKategori_FID"),
        ["depo"] = ("CAST(d.Depolar_FID AS varchar(20))", "MAX(dp.DEPOADI)", "LEFT JOIN DEPOLAR dp ON dp.Depolar_ID = d.Depolar_FID"),
        ["sube"] = ("CAST(f.Sube_FID AS varchar(20))", "MAX(sb.SubeAdi)", "LEFT JOIN SUBE sb ON sb.Sube_ID = f.Sube_FID"),
        // Müşteri ve satış elemanı (cari modülü). Plasiyer = faturadaki satış elemanı ("kullanıcı bazlı satış").
        ["cari"] = ("CAST(f.CariKart_FID AS varchar(20))", "MAX(c.HESAPKODU + ' ' + COALESCE(c.HESAPADI, ''))", "LEFT JOIN CARIKART c ON c.CariKart_ID = f.CariKart_FID"),
        ["carigrubu"] = ("CAST(c.CariGrubu_FID AS varchar(20))", "MAX(cg.OZELKOD)", "LEFT JOIN CARIKART c ON c.CariKart_ID = f.CariKart_FID LEFT JOIN OZELLIST cg ON cg.OzelList_ID = c.CariGrubu_FID"),
        ["plasiyer"] = ("CAST(f.Plasiyer_FID AS varchar(20))", "MAX(pl.KISAADI)", "LEFT JOIN PLASIYER pl ON pl.Plasiyer_ID = f.Plasiyer_FID"),
    };

    public async Task<SatisOzeti> Satis(Oturum o, int yil, string kirilim, DateTime? bas, DateTime? bit,
        int? stok, int? grup, int? marka, int? kategori, int? ilk, string? siralama, CancellationToken ct, int? cari = null)
    {
        if (!Kirilimlar.TryGetValue(kirilim, out var k))
            throw new IstekHatasi($"kirilim şunlardan biri olmalı: {string.Join(", ", Kirilimlar.Keys)}.");
        if (siralama is not (null or "miktar" or "tutar"))
            throw new IstekHatasi("siralama 'miktar' ya da 'tutar' olmalı.");
        var b = bas ?? new DateTime(yil, 1, 1);
        var e = bit ?? new DateTime(yil + 1, 1, 1);
        if (e <= b) throw new IstekHatasi("bit, bas'tan sonra olmalı.");
        var n = ilk ?? 1000;
        if (n is < 1 or > 5000) throw new IstekHatasi("ilk 1–5000 arası olmalı.");

        var w = new List<string>
        {
            $"d.ISLEMKODU IN {SatisKodlari}", "COALESCE(f.Iptal, 0) = 0", "d.ISLEMTARIHI >= @bas", "d.ISLEMTARIHI < @bit",
        };
        if (stok is not null) w.Add("d.StokKart_FID = @stok");
        if (cari is not null) w.Add("f.CariKart_FID = @cari");
        if (grup is not null) w.Add("s.StokGrubu_FID = @grup");
        if (marka is not null) w.Add("s.Markasi_FID = @marka");
        if (kategori is not null) w.Add("(s.StokKategori_FID = @kategori OR s.StokKategori2_FID = @kategori OR s.StokKategori3_FID = @kategori)");
        if (o.Yetki.Depolar is not null) w.Add("d.Depolar_FID IN @depolar");
        if (o.Yetki.Subeler is not null) w.Add("f.Sube_FID IN @subeler");
        var kosul = string.Join("\n  AND ", w);

        var sira = kirilim is "ay" or "gun" ? "Anahtar"
                 : siralama == "tutar" ? "Tutar DESC" : "Miktar DESC";
        const string miktar = "SUM(CASE WHEN d.ISLEMKODU = 'FT_SatisIade' THEN -COALESCE(d.GIRENMIKTAR, 0) ELSE COALESCE(d.CIKANMIKTAR, 0) END)";
        const string tutar = "SUM(CASE WHEN d.ISLEMKODU = 'FT_SatisIade' THEN -1 ELSE 1 END * COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM - COALESCE(d.INDTL, 0), 0))";
        const string kaynak = """
            FROM FATURADT d
            JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
            JOIN STOKKART s ON s.StokKart_ID = d.StokKart_FID
            """;

        var sql = $"""
            SELECT TOP (@ilk) {k.Anahtar} AS Anahtar, {k.Ad} AS Ad, {miktar} AS Miktar, {tutar} AS Tutar, COUNT(*) AS Satir
            {kaynak}
            {k.Join}
            WHERE {kosul}
            GROUP BY {k.Anahtar}
            ORDER BY {sira};

            SELECT {miktar} AS Miktar, {tutar} AS Tutar, COUNT(*) AS Satir
            {kaynak}
            WHERE {kosul};
            """;

        var p = new { ilk = n, bas = b, bit = e, stok, cari, grup, marka, kategori, depolar = o.Yetki.Depolar, subeler = o.Yetki.Subeler };
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var satirlar = (await g.ReadAsync<SatisSatiri>()).AsList();
            foreach (var s in satirlar.Where(s => s.Anahtar is null)) s.Ad = "(tanımsız)";
            var t = await g.ReadFirstAsync<SatisSatiri>();
            return new SatisOzeti(kirilim, b, e, t.Miktar, t.Tutar, t.Satir, satirlar,
                "Tutar KDV hariç, iskonto sonrası TL (SatirEderiTL). Satış − iade; iptal faturalar ve faturalanmamış irsaliyeler hariç.");
        }, ct: ct);
    }

    // ---------- değişenler ----------

    /// <summary>
    /// İmleç = "{rowversion hex}-{rpr_DELETEDRECORDS_ID}". Boş imleç: bütün stoklar (ilk eşitleme).
    /// Üst sınır MIN_ACTIVE_ROWVERSION(): henüz commit edilmemiş satır atlanmaz, sonraki çağrıda gelir.
    /// Tek başına silinen barkod izlenemez (BARKOD'da silme trigger'ı yok): istemci değişen stoğun barkodlarını tam alır.
    /// </summary>
    public async Task<Degisenler> DegisenleriGetir(Oturum o, string? imlec, CancellationToken ct)
    {
        byte[] alt = new byte[8];
        long silAlt = 0;
        if (!string.IsNullOrWhiteSpace(imlec))
        {
            var parca = imlec.Split('-');
            if (parca.Length != 2 || parca[0].Length != 16 || !long.TryParse(parca[1], out silAlt))
                throw new IstekHatasi("imlec biçimi hatalı.");
            try { alt = Convert.FromHexString(parca[0]); }
            catch (FormatException) { throw new IstekHatasi("imlec biçimi hatalı."); }
        }

        const string sql = """
            DECLARE @ust binary(8) = CAST(MIN_ACTIVE_ROWVERSION() AS binary(8));
            DECLARE @silUst int = (SELECT COALESCE(MAX(rpr_DELETEDRECORDS_ID), 0) FROM rpr_DELETEDRECORDS);
            SELECT @ust AS Ust, @silUst AS SilUst;

            -- Yalnız var olan kartlar: silinmiş kartın yetim FIYAT/BARKOD satırları dönmesin.
            SELECT s.StokKart_ID FROM STOKKART s
            WHERE s.SatirVerNo >= @alt AND s.SatirVerNo < @ust
               OR s.StokKart_ID IN (
                    SELECT StokKart_FID FROM FIYAT WHERE SatirVerNo >= @alt AND SatirVerNo < @ust
                    UNION SELECT StokKart_FID FROM BARKOD WHERE SatirVerNo >= @alt AND SatirVerNo < @ust
                    UNION SELECT fd.StokKart_FID
                          FROM rpr_DELETEDRECORDS r JOIN FIYAT_DEL fd ON fd.Fiyat_ID = r.DeletedRecord_ID
                          WHERE r.TableNameOfDeletedRecord = 'FIYAT' AND r.rpr_DELETEDRECORDS_ID > @silAlt AND r.rpr_DELETEDRECORDS_ID <= @silUst);

            SELECT DeletedRecord_ID FROM rpr_DELETEDRECORDS
            WHERE TableNameOfDeletedRecord = 'STOKKART' AND rpr_DELETEDRECORDS_ID > @silAlt AND rpr_DELETEDRECORDS_ID <= @silUst;
            """;

        var p = new DynamicParameters();
        p.Add("alt", alt, DbType.Binary, size: 8);
        p.Add("silAlt", silAlt);

        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var ust = await g.ReadFirstAsync<(byte[] Ust, int SilUst)>();
            var degisen = (await g.ReadAsync<int>()).ToHashSet();
            var silinen = (await g.ReadAsync<int>()).Distinct().ToList();
            degisen.ExceptWith(silinen);
            return new Degisenler(
                $"{Convert.ToHexString(ust.Ust)}-{ust.SilUst.ToString(CultureInfo.InvariantCulture)}",
                degisen.Order().ToList(), silinen,
                "Değişen stokların ayrıntısını /rapor/stok/{id} ile alın (barkodlar dahil tam liste). Bir sonraki çağrıda 'imlec' olarak bu imleci gönderin.");
        }, kirli: false, ct: ct);
    }

    // ---------- özellikler ve tanımlar ----------

    public Task<Ozellikler> OzellikleriGetir(Oturum o, CancellationToken ct) =>
        onbellek.GetOrCreateAsync($"stok-ozellik:{o.FirmaId}", async e =>
        {
            e.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10);
            return (await db.Tek<Ozellikler>(o.FirmaId, """
                SELECT
                  (SELECT COUNT(*) FROM STOKKART) AS KartSayisi,
                  (SELECT COUNT(*) FROM STOKKART WHERE DurumKodu = 'Aktif') AS AktifKart,
                  CAST(CASE WHEN EXISTS (SELECT 1 FROM ALTSTOK) THEN 1 ELSE 0 END AS bit) AS Varyant,
                  (SELECT COUNT(*) FROM DEPOLAR) AS DepoSayisi,
                  (SELECT COUNT(DISTINCT Depolar_FID) FROM FATURADT WHERE StokKart_FID > 0) AS HareketliDepo,
                  CAST(CASE WHEN EXISTS (SELECT 1 FROM STOKKART WHERE DOVIZTURU NOT IN ('TL', 'TRY', '')) THEN 1 ELSE 0 END AS bit) AS Doviz,
                  CAST(CASE WHEN EXISTS (SELECT 1 FROM STOKFISIDT WHERE ISLEMKODU LIKE 'ST[_]Uretim%') THEN 1 ELSE 0 END AS bit) AS Uretim,
                  (SELECT COUNT(*) FROM STOKKART WHERE StokKategori_FID > 0) AS KategoriliKart,
                  (SELECT COUNT(*) FROM STOKKART WHERE Markasi_FID > 0) AS MarkaliKart,
                  (SELECT COUNT(*) FROM STOKKART WHERE StokGrubu_FID > 0) AS GrupluKart,
                  (SELECT COUNT(*) FROM FIYATGRUBU) AS FiyatGrubu
                """, ct: ct))!;
        })!;

    public sealed record TanimListesi(IReadOnlyList<Tanim> Gruplar, IReadOnlyList<Tanim> Markalar, IReadOnlyList<Tanim> Kategoriler,
        IReadOnlyList<Tanim> Depolar, IReadOnlyList<Tanim> FiyatGruplari);

    public Task<TanimListesi> Tanimlar(Oturum o, CancellationToken ct) =>
        onbellek.GetOrCreateAsync($"stok-tanim:{o.FirmaId}", async e =>
        {
            e.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10);
            return await db.Coklu(o.FirmaId, """
                SELECT OzelList_ID AS Id, OZELKOD AS Ad FROM OZELLIST
                WHERE OzelList_ID IN (SELECT DISTINCT StokGrubu_FID FROM STOKKART WHERE StokGrubu_FID > 0) ORDER BY OZELKOD;
                SELECT OzelList_ID AS Id, OZELKOD AS Ad FROM OZELLIST
                WHERE OzelList_ID IN (SELECT DISTINCT Markasi_FID FROM STOKKART WHERE Markasi_FID > 0) ORDER BY OZELKOD;
                SELECT StokKategori_ID AS Id, KategoriAdi AS Ad, NULLIF(StokKategori_FID, 0) AS UstId FROM STOKKATEGORI ORDER BY KategoriAdi;
                SELECT Depolar_ID AS Id, DEPOADI AS Ad FROM DEPOLAR ORDER BY Depolar_ID;
                SELECT FiyatGrubu_ID AS Id, Tanim AS Ad, FiyatTurKodu AS Tur,
                       CAST(CASE WHEN KdvDurumKodu = 'Kdv_Dahil' THEN 1 ELSE 0 END AS bit) AS KdvDahil
                FROM FIYATGRUBU ORDER BY SiraNo;
                """, null, async g => new TanimListesi(
                    (await g.ReadAsync<Tanim>()).AsList(), (await g.ReadAsync<Tanim>()).AsList(),
                    (await g.ReadAsync<Tanim>()).AsList(), (await g.ReadAsync<Tanim>()).AsList(),
                    (await g.ReadAsync<Tanim>()).AsList()), ct: ct);
        })!;
}
