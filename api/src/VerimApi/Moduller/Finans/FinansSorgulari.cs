using Dapper;
using VerimApi.Altyapi;
using VerimApi.Yetki;

namespace VerimApi.Moduller.Finans;

/// <summary>
/// Kasa / banka / çek modülünün bütün SQL'i (yalnız SELECT, SQL 2014 uyumlu). Kurallar: docs/api/finans.md.
/// - BORC = karta giriş, ALACAK = karttan çıkış; tutar hareketin dövizinde (PARABIRIMI), TLBORC/TLALACAK TL karşılığı. DOVIZBORC/ALACAK kullanılmaz.
/// - Hesap bakiyesi hareketlerden: kart dövizindeki satırların Σ(BORC − ALACAK) (Verim TGR_KASAISLEM_After_Insert kuralı).
/// - Nakit akışı kategorileri IslemKodu'ndan; iç transfer (kasa↔banka, virman, döviz bozdurma) ve açılış toplam akışa girmez.
/// - Yetki: KasaIzleme / BankaIzleme (hesap), KasaIslemleriIzleme / BankaIslemleriIzleme (hareket), CekSenetIzleme (çek).
///   Şube kısıtı hareketlere (Sube_FID) uygulanır; kartlarda şube yok.
/// </summary>
public sealed class FinansSorgulari(Veritabani db)
{
    private const string Kategori = """
        CASE WHEN x.IslemKodu IN ('KS_Tahsil', 'BN_GelenHavale', 'BN_PosKartTahsil', 'BN_CekTahsil', 'BN_SenetTahsil') THEN 'Tahsilat'
             WHEN x.IslemKodu IN ('KS_Odeme', 'BN_GonderilenHavale', 'BN_PosKartOdeme', 'BN_CekOdemeBanka') THEN 'Odeme'
             WHEN x.IslemKodu = 'BN_BankaIslemi' THEN 'BankaIslemi'
             WHEN x.IslemKodu IN ('KS_BankayaYatan', 'KS_BankadanCekilen', 'BN_KasadanYatan', 'BN_KasayaAktarilan')
               OR x.IslemKodu LIKE 'KS[_]Virman%' OR x.IslemKodu LIKE 'BN[_]Virman%' OR x.IslemKodu LIKE 'KS[_]Doviz%' THEN 'IcTransfer'
             WHEN x.IslemKodu LIKE '%AcilisKarti' THEN 'Acilis'
             ELSE 'Diger' END
        """;
    private const string GirisTL = "COALESCE(x.TLBORC, 0)";
    private const string CikisTL = "COALESCE(x.TLALACAK, 0)";

    private const string KasaSec = """
        SELECT 'kasa' AS Kaynak, i.KasaKart_FID AS HesapId, i.KasaIslem_ID AS Id, i.TARIH, i.IslemKodu, i.BORC, i.ALACAK, i.TLBORC, i.TLALACAK,
               i.PARABIRIMI, i.CariKart_FID, i.Sube_FID, i.BELGENO, i.ACIKLAMA, i.Fatura_FID
        FROM KASAISLEM i
        """;
    private const string BankaSec = """
        SELECT 'banka' AS Kaynak, i.BankaKart_FID AS HesapId, i.BankaIslem_ID AS Id, i.TARIH, i.IslemKodu, i.BORC, i.ALACAK, i.TLBORC, i.TLALACAK,
               i.PARABIRIMI, i.CariKart_FID, i.Sube_FID, i.BELGENO, i.ACIKLAMA, i.Fatura_FID
        FROM BANKAISLEM i
        """;

    private static string? Bos(string? s) => string.IsNullOrWhiteSpace(s) ? null : s.Trim();
    private static string Like(string s) => s.Replace("[", "[[]").Replace("%", "[%]").Replace("_", "[_]");

    public static FinansYetkileri Yetkiler(Oturum o) => new(
        o.Yetki.Var("KasaIzleme"), o.Yetki.Var("KasaIslemleriIzleme"),
        o.Yetki.Var("BankaIzleme"), o.Yetki.Var("BankaIslemleriIzleme"),
        o.Yetki.Var("CekSenetIzleme"));

    private static (DateTime, DateTime) Donem(int yil, DateTime? bas, DateTime? bit)
    {
        var b = bas ?? new DateTime(yil, 1, 1);
        var e = bit ?? new DateTime(yil + 1, 1, 1);
        if (e <= b) throw new IstekHatasi("bit, bas'tan sonra olmalı.");
        return (b, e);
    }

    /// <summary>İzinli hareket kaynakları (KASAISLEM ∪ BANKAISLEM) + dönem + şube süzgeci. Takma ad: x.</summary>
    private static string Hareketler(FinansYetkileri y, bool kasa = true, bool banka = true)
    {
        var parcalar = new List<string>();
        if (kasa && y.KasaHareket) parcalar.Add(KasaSec);
        if (banka && y.BankaHareket) parcalar.Add(BankaSec);
        if (parcalar.Count == 0) throw new YetkiHatasi(kasa ? "KasaIslemleriIzleme" : "BankaIslemleriIzleme");
        return "(" + string.Join("\nUNION ALL\n", parcalar) + ") x";
    }

    private static string Sube(Oturum o, DynamicParameters p, string kolon = "x.Sube_FID")
    {
        if (o.Yetki.Subeler is null) return "";
        p.Add("subeler", o.Yetki.Subeler);
        return $" AND {kolon} IN @subeler";
    }

    // ---------- hesaplar ----------

    private const string HesapSql = """
        SELECT 'kasa' AS Tur, k.KasaKart_ID AS Id, k.KASAKODU AS Kod, k.KASAADI AS Ad, CAST(NULL AS varchar(50)) AS Banka,
               CAST(NULL AS varchar(50)) AS Sube, CAST(NULL AS varchar(20)) AS HesapNo,
               COALESCE(NULLIF(k.PARABIRIMI, ''), 'TL') AS Doviz, CAST(0 AS bit) AS Pos, k.DurumKodu AS Durum,
               COALESCE(SUM(CASE WHEN i.PARABIRIMI = k.PARABIRIMI THEN i.BORC END), 0) AS Giris,
               COALESCE(SUM(CASE WHEN i.PARABIRIMI = k.PARABIRIMI THEN i.ALACAK END), 0) AS Cikis,
               COALESCE(SUM(COALESCE(i.TLBORC, 0) - COALESCE(i.TLALACAK, 0)), 0) AS BakiyeIslemTL,
               COALESCE(MAX(k.GIREN), 0) AS KartGiris, COALESCE(MAX(k.CIKAN), 0) AS KartCikis,
               COUNT(i.KasaIslem_ID) AS Hareket,
               SUM(CASE WHEN i.KasaIslem_ID IS NOT NULL AND COALESCE(i.PARABIRIMI, '') <> COALESCE(k.PARABIRIMI, '') THEN 1 ELSE 0 END) AS FarkliDoviz,
               MAX(i.TARIH) AS SonHareket
        FROM KASAKART k LEFT JOIN KASAISLEM i ON i.KasaKart_FID = k.KasaKart_ID
        WHERE @kasa = 1 AND (@kasaId IS NULL OR k.KasaKart_ID = @kasaId)
        GROUP BY k.KasaKart_ID, k.KASAKODU, k.KASAADI, k.PARABIRIMI, k.DurumKodu
        UNION ALL
        SELECT 'banka', b.BankaKart_ID, b.HESAPNO, b.HESAPADI, b.BANKA, b.SUBESI, b.HESAPNO,
               COALESCE(NULLIF(b.PARABIRIMI, ''), 'TL'), CAST(CASE WHEN b.POSVAR = 1 THEN 1 ELSE 0 END AS bit), b.DurumKodu,
               COALESCE(SUM(CASE WHEN i.PARABIRIMI = b.PARABIRIMI THEN i.BORC END), 0),
               COALESCE(SUM(CASE WHEN i.PARABIRIMI = b.PARABIRIMI THEN i.ALACAK END), 0),
               COALESCE(SUM(COALESCE(i.TLBORC, 0) - COALESCE(i.TLALACAK, 0)), 0),
               COALESCE(MAX(b.BORC), 0), COALESCE(MAX(b.ALACAK), 0),
               COUNT(i.BankaIslem_ID),
               SUM(CASE WHEN i.BankaIslem_ID IS NOT NULL AND COALESCE(i.PARABIRIMI, '') <> COALESCE(b.PARABIRIMI, '') THEN 1 ELSE 0 END),
               MAX(i.TARIH)
        FROM BANKAKART b LEFT JOIN BANKAISLEM i ON i.BankaKart_FID = b.BankaKart_ID
        WHERE @banka = 1 AND (@bankaId IS NULL OR b.BankaKart_ID = @bankaId)
        GROUP BY b.BankaKart_ID, b.HESAPNO, b.HESAPADI, b.BANKA, b.SUBESI, b.PARABIRIMI, b.POSVAR, b.DurumKodu;

        SELECT k.DOVIZTURU AS Doviz, COALESCE(NULLIF(k.MRKZBANKASIKURU, 0), k.SERBESTKURU) / CASE WHEN k.BIRIMI > 0 THEN k.BIRIMI ELSE 1 END AS Kur, k.TARIH AS Tarih
        FROM KURTBL k JOIN (SELECT DOVIZTURU, MAX(TARIH) AS T FROM KURTBL WHERE TARIH <= GETDATE() GROUP BY DOVIZTURU) s
          ON s.DOVIZTURU = k.DOVIZTURU AND s.T = k.TARIH;
        """;

    private sealed class KurSatiri
    {
        public string? Doviz { get; set; }
        public decimal? Kur { get; set; }
        public DateTime Tarih { get; set; }
    }

    private async Task<(List<Hesap> Hesaplar, DateTime KurTarihi)> HesaplariGetir(Oturum o, FinansYetkileri y, int? kasaId, int? bankaId, CancellationToken ct)
    {
        if (!y.Kasa && !y.Banka) throw new YetkiHatasi("KasaIzleme");
        var p = new { kasa = y.Kasa ? 1 : 0, banka = y.Banka ? 1 : 0, kasaId, bankaId };
        return await db.Coklu(o.FirmaId, HesapSql, p, async g =>
        {
            var hesaplar = (await g.ReadAsync<Hesap>()).AsList();
            var kurlar = (await g.ReadAsync<KurSatiri>()).AsList();
            var kur = kurlar.Where(k => k.Doviz is not null && k.Kur > 0)
                .GroupBy(k => k.Doviz!.Trim()).ToDictionary(x => x.Key, x => x.First().Kur!.Value);
            foreach (var h in hesaplar)
            {
                h.Bakiye = h.Giris - h.Cikis;
                h.Tutarli = Math.Abs(h.KartGiris - h.Giris) <= 1 && Math.Abs(h.KartCikis - h.Cikis) <= 1;
                if (h.Doviz is "TL" or "TRY") { h.BakiyeTL = h.Bakiye; h.Kur = 1; }
                else if (kur.TryGetValue(h.Doviz.Trim(), out var k)) { h.Kur = k; h.BakiyeTL = Math.Round(h.Bakiye * k, 2); }
                else h.BakiyeTL = h.BakiyeIslemTL;
            }
            var tarih = kurlar.Count > 0 ? kurlar.Max(k => k.Tarih) : DateTime.Today;
            return (hesaplar, tarih);
        }, ct: ct);
    }

    public async Task<HesapListesi> Hesaplar(Oturum o, CancellationToken ct)
    {
        var y = Yetkiler(o);
        var (h, kt) = await HesaplariGetir(o, y, null, null, ct);
        return new HesapListesi(kt, h.OrderBy(x => x.Tur).ThenByDescending(x => Math.Abs(x.BakiyeTL)).ToList(),
            "Bakiye = kart dövizindeki hareketlerin giriş − çıkış toplamı (Verim'in kart toplamı kuralı). TL = güncel kurla (KURTBL son kur); kur yoksa işlem kurlarıyla. " +
            "Kart toplamı (KASAKART.GIREN/CIKAN, BANKAKART.BORC/ALACAK) hareketlerle tutmuyorsa 'tutarsız' işaretlenir. Bakiyeler şubeye göre süzülmez.");
    }

    // ---------- özet ----------

    public async Task<FinansOzeti> Ozet(Oturum o, int yil, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var y = Yetkiler(o);
        if (!y.Kasa && !y.Banka && !y.KasaHareket && !y.BankaHareket && !y.Cek) throw new YetkiHatasi("KasaIzleme");
        var (b, e) = Donem(yil, bas, bit);

        List<Hesap> hesaplar = [];
        if (y.Kasa || y.Banka) hesaplar = (await HesaplariGetir(o, y, null, null, ct)).Hesaplar;

        List<KategoriToplami> kategoriler = [];
        List<AkisAyi> aylik = [];
        if (y.KasaHareket || y.BankaHareket)
        {
            var p = new DynamicParameters(new { bas = b, bit = e, yb = new DateTime(yil, 1, 1), ys = new DateTime(yil + 1, 1, 1) });
            var sube = Sube(o, p);
            var kaynak = Hareketler(y);
            var sql = $"""
                SELECT k.Kategori, SUM(k.Giris) AS Giris, SUM(k.Cikis) AS Cikis, COUNT(*) AS Adet
                FROM (SELECT {Kategori} AS Kategori, {GirisTL} AS Giris, {CikisTL} AS Cikis FROM {kaynak}
                      WHERE x.TARIH >= @bas AND x.TARIH < @bit{sube}) k
                GROUP BY k.Kategori;

                SELECT k.Ay,
                       SUM(CASE WHEN k.Kategori = 'Tahsilat' THEN k.Giris - k.Cikis ELSE 0 END) AS Tahsilat,
                       SUM(CASE WHEN k.Kategori = 'Odeme' THEN k.Cikis - k.Giris ELSE 0 END) AS Odeme,
                       SUM(CASE WHEN k.Kategori = 'BankaIslemi' THEN k.Giris - k.Cikis ELSE 0 END) AS BankaIslemi,
                       SUM(CASE WHEN k.Kategori = 'Diger' THEN k.Giris - k.Cikis ELSE 0 END) AS Diger,
                       SUM(k.Giris) AS Giris, SUM(k.Cikis) AS Cikis
                FROM (SELECT CONVERT(char(7), x.TARIH, 120) AS Ay, {Kategori} AS Kategori, {GirisTL} AS Giris, {CikisTL} AS Cikis FROM {kaynak}
                      WHERE x.TARIH >= @yb AND x.TARIH < @ys{sube}) k
                WHERE k.Kategori NOT IN ('IcTransfer', 'Acilis')
                GROUP BY k.Ay ORDER BY k.Ay;
                """;
            (kategoriler, aylik) = await db.Coklu(o.FirmaId, sql, p, async g =>
                ((await g.ReadAsync<KategoriToplami>()).AsList(), (await g.ReadAsync<AkisAyi>()).AsList()), ct: ct);
        }

        CekToplami? musteri = null, kendi = null;
        if (y.Cek)
        {
            var c = await CekRaporu(o, "acik", ct);
            musteri = c.Musteri; kendi = c.Kendi;
        }

        var dovizler = hesaplar.GroupBy(h => (h.Tur, h.Doviz))
            .Select(g => new DovizToplami { Tur = g.Key.Tur, Doviz = g.Key.Doviz, Bakiye = g.Sum(h => h.Bakiye), BakiyeTL = g.Sum(h => h.BakiyeTL) })
            .OrderBy(d => d.Tur).ThenByDescending(d => Math.Abs(d.BakiyeTL)).ToList();

        return new FinansOzeti(b, e, y,
            hesaplar.Where(h => h.Tur == "kasa").Sum(h => h.BakiyeTL),
            hesaplar.Where(h => h.Tur == "banka").Sum(h => h.BakiyeTL),
            dovizler,
            hesaplar.Where(h => h.Hareket > 0).OrderByDescending(h => Math.Abs(h.BakiyeTL)).Take(8).ToList(),
            musteri, kendi, kategoriler, aylik,
            hesaplar.Count(h => !h.Tutarli),
            "Kasa ve banka bakiyesi = güncel bakiye (dönemden bağımsız), güncel kurla TL. Tahsilat/ödeme/aylık akış = seçili dönem, TL (işlem kuru). " +
            "İç transfer (kasa↔banka, virman, döviz) ve açılış akışa girmez. Bankadan bankaya aktarım girilmeyen firmalarda (ör. POS hesapları) banka bakiyesi birikmiş görünür.");
    }

    // ---------- ekstre ----------

    public async Task<HesapEkstresi> Ekstre(Oturum o, int yil, string tur, int id, DateTime? bas, DateTime? bit, CancellationToken ct)
    {
        var y = Yetkiler(o);
        var kasa = tur switch { "kasa" => true, "banka" => false, _ => throw new IstekHatasi("tur: kasa | banka") };
        if (kasa ? !y.KasaHareket : !y.BankaHareket) throw new YetkiHatasi(kasa ? "KasaIslemleriIzleme" : "BankaIslemleriIzleme");
        var (b, e) = Donem(yil, bas, bit);

        var (hl, _) = await HesaplariGetir(o, y with { Kasa = kasa, Banka = !kasa }, kasa ? id : null, kasa ? null : id, ct);
        var hesap = hl.FirstOrDefault() ?? throw new BulunamadiHatasi($"{tur} hesabı {id} bulunamadı.");

        var p = new DynamicParameters(new { bas = b, bit = e, id });
        var sube = Sube(o, p);
        var kaynak = Hareketler(y, kasa, !kasa);
        var kartDoviz = kasa ? "(SELECT PARABIRIMI FROM KASAKART WHERE KasaKart_ID = @id)" : "(SELECT PARABIRIMI FROM BANKAKART WHERE BankaKart_ID = @id)";
        var sql = $"""
            DECLARE @kd varchar(10) = {kartDoviz};

            SELECT COALESCE(SUM(CASE WHEN x.PARABIRIMI = @kd THEN COALESCE(x.BORC, 0) - COALESCE(x.ALACAK, 0) ELSE 0 END), 0)
            FROM {kaynak} WHERE x.HesapId = @id AND x.TARIH < @bas{sube};

            SELECT x.Id, x.TARIH AS Tarih, x.IslemKodu, {Kategori} AS Kategori, x.BELGENO AS BelgeNo, x.ACIKLAMA AS Aciklama,
                   NULLIF(x.CariKart_FID, 0) AS CariId, c.HESAPADI AS Cari, COALESCE(NULLIF(x.PARABIRIMI, ''), 'TL') AS Doviz,
                   COALESCE(x.BORC, 0) AS Giris, COALESCE(x.ALACAK, 0) AS Cikis, {GirisTL} AS GirisTL, {CikisTL} AS CikisTL,
                   CASE WHEN x.PARABIRIMI = @kd THEN 1 ELSE 0 END AS Ayni, NULLIF(x.Fatura_FID, 0) AS FaturaId
            FROM {kaynak} LEFT JOIN CARIKART c ON c.CariKart_ID = x.CariKart_FID
            WHERE x.HesapId = @id AND x.TARIH >= @bas AND x.TARIH < @bit{sube}
            ORDER BY x.TARIH, x.Id;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
        {
            var devreden = await g.ReadSingleAsync<decimal>();
            var satirlar = (await g.ReadAsync<EkstreHam>()).AsList();
            decimal bakiye = devreden, giris = 0, cikis = 0;
            var liste = new List<EkstreSatiri>(satirlar.Count);
            foreach (var s in satirlar)
            {
                if (s.Ayni == 1) { bakiye += s.Giris - s.Cikis; giris += s.Giris; cikis += s.Cikis; }
                liste.Add(new EkstreSatiri
                {
                    Id = s.Id, Tarih = s.Tarih, IslemKodu = s.IslemKodu, Kategori = s.Kategori, BelgeNo = s.BelgeNo, Aciklama = s.Aciklama,
                    CariId = s.CariId, Cari = s.Cari, Doviz = s.Doviz, Giris = s.Giris, Cikis = s.Cikis, GirisTL = s.GirisTL, CikisTL = s.CikisTL,
                    Bakiye = s.Ayni == 1 ? bakiye : null, FaturaId = s.FaturaId,
                });
            }
            return new HesapEkstresi(hesap, b, e, devreden, giris, cikis, bakiye, liste,
                $"Tutarlar hesabın dövizinde ({hesap.Doviz}). Devreden = dönem başından önceki hareketler. Hesap dövizinden farklı dövizli satırlar bakiyeye girmez (Verim kuralı), bakiyesi boş gösterilir.");
        }, ct: ct);
    }

    private sealed class EkstreHam
    {
        public int Id { get; set; }
        public DateTime? Tarih { get; set; }
        public string? IslemKodu { get; set; }
        public string Kategori { get; set; } = "";
        public string? BelgeNo { get; set; }
        public string? Aciklama { get; set; }
        public int? CariId { get; set; }
        public string? Cari { get; set; }
        public string? Doviz { get; set; }
        public decimal Giris { get; set; }
        public decimal Cikis { get; set; }
        public decimal GirisTL { get; set; }
        public decimal CikisTL { get; set; }
        public int Ayni { get; set; }
        public int? FaturaId { get; set; }
    }

    // ---------- nakit akışı ----------

    public async Task<NakitAkisi> Nakit(Oturum o, int yil, DateTime? bas, DateTime? bit, string? kirilim, CancellationToken ct)
    {
        var y = Yetkiler(o);
        var (b, e) = Donem(yil, bas, bit);
        var k = Bos(kirilim) ?? "ay";
        var donem = k switch
        {
            "ay" => "CONVERT(char(7), x.TARIH, 120)",
            "gun" => "CONVERT(char(10), x.TARIH, 120)",
            _ => throw new IstekHatasi("kirilim: ay | gun"),
        };
        if (k == "gun" && (e - b).TotalDays > 400) throw new IstekHatasi("Günlük kırılım en çok 400 gün.");
        var p = new DynamicParameters(new { bas = b, bit = e });
        var sube = Sube(o, p);
        var kaynak = Hareketler(y);
        var sql = $"""
            SELECT a.Donem, a.Kategori, SUM(a.Giris) AS Giris, SUM(a.Cikis) AS Cikis, COUNT(*) AS Adet
            FROM (SELECT {donem} AS Donem, {Kategori} AS Kategori, {GirisTL} AS Giris, {CikisTL} AS Cikis FROM {kaynak}
                  WHERE x.TARIH >= @bas AND x.TARIH < @bit{sube}) a
            GROUP BY a.Donem, a.Kategori ORDER BY a.Donem, a.Kategori;

            SELECT a.Kaynak, a.IslemKodu, a.Kategori, SUM(a.Giris) AS Giris, SUM(a.Cikis) AS Cikis, COUNT(*) AS Adet
            FROM (SELECT x.Kaynak, x.IslemKodu, {Kategori} AS Kategori, {GirisTL} AS Giris, {CikisTL} AS Cikis FROM {kaynak}
                  WHERE x.TARIH >= @bas AND x.TARIH < @bit{sube}) a
            GROUP BY a.Kaynak, a.IslemKodu, a.Kategori ORDER BY Adet DESC;
            """;
        return await db.Coklu(o.FirmaId, sql, p, async g =>
            new NakitAkisi(b, e, k, (await g.ReadAsync<AkisSatiri>()).AsList(), (await g.ReadAsync<IslemKoduToplami>()).AsList(),
                "Kasa ve banka hareketleri, TL (işlem kuru). Kategori IslemKodu'ndan: Tahsilat, Odeme, BankaIslemi, IcTransfer (kasa↔banka, virman, döviz), Acilis (yıl devri), Diger. " +
                "Firmanın dış nakit akışı = IcTransfer ve Acilis hariç."), ct: ct);
    }

    // ---------- cari tahsilat / ödeme ----------

    private static readonly string[] CekGiris = ["CK_CekGiris", "CK_SenetGiris"];
    private static readonly string[] CekCikis = ["CK_CekCikisCH", "CK_SenetCikisCH"];

    public async Task<CariFinansRaporu> Cariler(Oturum o, int yil, DateTime? bas, DateTime? bit, string? ara, string? siralama, int? ilk, CancellationToken ct)
    {
        var y = Yetkiler(o);
        var (b, e) = Donem(yil, bas, bit);
        var p = new DynamicParameters(new { bas = b, bit = e, ilk = Math.Clamp(ilk ?? 200, 1, 2000) });
        var sube = Sube(o, p);
        var parcalar = new List<string>();
        if (y.KasaHareket) parcalar.Add($"""
            SELECT i.CariKart_FID AS CariId, COALESCE(i.TLBORC, 0) AS TN, 0 AS TB, 0 AS TC, COALESCE(i.TLALACAK, 0) AS ONk, 0 AS OB, 0 AS OC, i.TARIH
            FROM KASAISLEM i WHERE i.CariKart_FID > 0 AND i.TARIH >= @bas AND i.TARIH < @bit{sube.Replace("x.", "i.")}
            """);
        if (y.BankaHareket) parcalar.Add($"""
            SELECT i.CariKart_FID, 0, COALESCE(i.TLBORC, 0), 0, 0, COALESCE(i.TLALACAK, 0), 0, i.TARIH
            FROM BANKAISLEM i WHERE i.CariKart_FID > 0 AND i.TARIH >= @bas AND i.TARIH < @bit{sube.Replace("x.", "i.")}
            """);
        if (y.Cek)
        {
            p.Add("cg", CekGiris); p.Add("cc", CekCikis);
            parcalar.Add($"""
                SELECT r.CariKart_FID, 0, 0,
                       CASE WHEN r.ISLEMKODU IN @cg THEN COALESCE(r.TLALACAK, 0) WHEN r.ISLEMKODU = 'CK_IadeVerilenCek' THEN -COALESCE(r.TLBORC, 0) ELSE 0 END,
                       0, 0,
                       CASE WHEN r.ISLEMKODU IN @cc THEN COALESCE(r.TLBORC, 0) WHEN r.ISLEMKODU = 'CK_IadeAlinanCek' THEN -COALESCE(r.TLALACAK, 0) ELSE 0 END,
                       r.TARIHI
                FROM CEKBORDRO r
                WHERE r.CariKart_FID > 0 AND r.TARIHI >= @bas AND r.TARIHI < @bit
                  AND r.ISLEMKODU IN ('CK_CekGiris', 'CK_SenetGiris', 'CK_CekCikisCH', 'CK_SenetCikisCH', 'CK_IadeAlinanCek', 'CK_IadeVerilenCek'){sube.Replace("x.", "r.")}
                """);
        }
        if (parcalar.Count == 0) throw new YetkiHatasi("KasaIslemleriIzleme");
        var araSql = "";
        if (Bos(ara) is { } a) { araSql = " AND (c.HESAPADI LIKE @ara OR c.HESAPKODU LIKE @ara)"; p.Add("ara", Veritabani.Ansi("%" + Like(a) + "%", 120)); }
        var sira = (Bos(siralama) ?? "hacim") switch
        {
            "hacim" => "t.Tahsilat + t.Odeme DESC",
            "tahsilat" => "t.Tahsilat DESC",
            "odeme" => "t.Odeme DESC",
            "son" => "t.Son DESC",
            _ => throw new IstekHatasi("siralama: hacim | tahsilat | odeme | son"),
        };
        var sql = $"""
            WITH h (CariId, TN, TB, TC, ONk, OB, OC, Tarih) AS (
            {string.Join("\nUNION ALL\n", parcalar)}
            ), t AS (
                SELECT h.CariId, SUM(h.TN) AS TahsilatNakit, SUM(h.TB) AS TahsilatBanka, SUM(h.TC) AS TahsilatCek,
                       SUM(h.TN + h.TB + h.TC) AS Tahsilat, SUM(h.ONk) AS OdemeNakit, SUM(h.OB) AS OdemeBanka, SUM(h.OC) AS OdemeCek,
                       SUM(h.ONk + h.OB + h.OC) AS Odeme, COUNT(*) AS Adet, MAX(h.Tarih) AS Son
                FROM h GROUP BY h.CariId
            )
            SELECT TOP (@ilk) t.CariId, c.HESAPKODU AS Kod, c.HESAPADI AS Ad, t.TahsilatNakit, t.TahsilatBanka, t.TahsilatCek, t.Tahsilat,
                   t.OdemeNakit, t.OdemeBanka, t.OdemeCek, t.Odeme, t.Tahsilat - t.Odeme AS Net, t.Adet, t.Son,
                   COUNT(*) OVER () AS Toplam, SUM(t.Tahsilat) OVER () AS TumTahsilat, SUM(t.Odeme) OVER () AS TumOdeme
            FROM t LEFT JOIN CARIKART c ON c.CariKart_ID = t.CariId
            WHERE 1 = 1{araSql}
            ORDER BY {sira};
            """;
        var satirlar = await db.Liste<CariFinans>(o.FirmaId, sql, p, ct: ct);
        var ilkS = satirlar.FirstOrDefault();
        return new CariFinansRaporu(b, e, ilkS?.Toplam ?? 0, ilkS?.TumTahsilat ?? 0, ilkS?.TumOdeme ?? 0, satirlar,
            "Cari bazında kasa (nakit), banka (havale, POS) ve çek/senet bordrolarıyla tahsil edilen ve ödenen, TL. " +
            "Çek: alınan çek/senet = tahsilat, cariye verilen ya da ciro edilen = ödeme; iadeler düşülür (bordro tarihi). Dekont ve virman dahil değil.");
    }

    // ---------- çek / senet ----------

    private static readonly string[] AcikMusteri = ["Portfoyde", "Tahsilde", "Bankada", "Teminatta"];
    private static readonly string[] AcikKendi = ["KendiCekimiz", "KendiSenedimiz"];

    public async Task<CekRaporu> CekRaporu(Oturum o, string? durum, CancellationToken ct)
    {
        if (!Yetkiler(o).Cek) throw new YetkiHatasi("CekSenetIzleme");
        var d = Bos(durum) ?? "acik";
        if (d is not ("acik" or "tumu")) throw new IstekHatasi("durum: acik | tumu");
        var sql = $"""
            SELECT k.CekKart_ID AS Id,
                   CASE WHEN k.TURKODU IN ('CK_MusteriCeki', 'CK_MusteriSenedi') THEN 'musteri'
                        WHEN k.TURKODU IN ('CK_KendiCekimiz', 'CK_KendiSenedimiz') OR k.DURUMKODU IN @kendi THEN 'kendi'
                        WHEN k.DURUMKODU IN @musteri THEN 'musteri' ELSE 'diger' END AS Yon,
                   k.TURKODU AS TurKodu, k.DURUMKODU AS Durum, k.CEKNO AS CekNo, k.TARIH AS Vade, k.TANZIMTARIHI AS Duzenleme,
                   COALESCE(k.TLBORC, 0) + COALESCE(k.TLALACAK, 0) AS Tutar, COALESCE(NULLIF(k.PARABIRIMI, ''), 'TL') AS Doviz,
                   COALESCE(k.BORC, 0) + COALESCE(k.ALACAK, 0) AS DovizTutar, k.BANKAADI AS Banka,
                   NULLIF(k.CariKart_FID, 0) AS CariId, COALESCE(c.HESAPADI, k.HESAPADI) AS Cari, k.DEVIRHESAPADI AS DevirHesap,
                   DATEDIFF(day, CAST(GETDATE() AS date), k.TARIH) AS Gun
            FROM CEKKART k LEFT JOIN CARIKART c ON c.CariKart_ID = k.CariKart_FID
            {(d == "acik" ? "WHERE k.DURUMKODU IN @musteri OR k.DURUMKODU IN @kendi" : "")}
            ORDER BY k.TARIH, k.CekKart_ID;
            """;
        var cekler = await db.Liste<Cek>(o.FirmaId, sql, new { musteri = AcikMusteri, kendi = AcikKendi }, ct: ct);

        static CekToplami Topla(IEnumerable<Cek> c)
        {
            var l = c.ToList();
            return new CekToplami
            {
                Adet = l.Count, Tutar = l.Sum(x => x.Tutar),
                VadesiGecmis = l.Count(x => x.Gun < 0), VadesiGecmisTutar = l.Where(x => x.Gun < 0).Sum(x => x.Tutar),
                Gun30 = l.Where(x => x.Gun is >= 0 and <= 30).Sum(x => x.Tutar),
            };
        }
        var acikM = cekler.Where(c => c.Yon == "musteri" && c.Durum is not null && AcikMusteri.Contains(c.Durum)).ToList();
        var acikK = cekler.Where(c => c.Yon == "kendi" && c.Durum is not null && AcikKendi.Contains(c.Durum)).ToList();
        var buAy = new DateTime(DateTime.Today.Year, DateTime.Today.Month, 1);
        // Vadesi bu aydan önce olanlar tek kalemde ("gecmis"); sonra ay ay.
        var takvim = acikM.Select(c => (c.Vade, M: c.Tutar, K: 0m)).Concat(acikK.Select(c => (c.Vade, M: 0m, K: c.Tutar)))
            .Where(x => x.Vade is not null)
            .GroupBy(x => x.Vade!.Value < buAy ? "gecmis" : x.Vade.Value.ToString("yyyy-MM"))
            .Select(g => new VadeAyi { Ay = g.Key, Musteri = g.Sum(x => x.M), Kendi = g.Sum(x => x.K) })
            .OrderBy(x => x.Ay == "gecmis" ? "" : x.Ay).ToList();
        return new CekRaporu(d, Topla(acikM), Topla(acikK), takvim, cekler,
            "Müşteri çeki/senedi açık = Portföyde, Tahsilde, Bankada, Teminatta (tahsil edilecek). Kendi çekimiz/senedimiz = verilmiş, ödenecek. " +
            "Vade = CEKKART.TARIH, tutar TL. Bazı firmalarda kendi çekinin ödendiği işlenmiyor; vadesi geçmiş 'kendi çeki' ödenmiş olabilir.");
    }
}
