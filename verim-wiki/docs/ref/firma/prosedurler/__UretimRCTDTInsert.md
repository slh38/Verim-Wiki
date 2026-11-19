# __UretimRCTDTInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Reçete satırı ekler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@SATIRTURU` | varchar(10) |  |
| 2 | `@StokKart_FID` | int |  |
| 3 | `@MIKTARI` | decimal(18,6) |  |
| 4 | `@TOPLAMFIYAT` | decimal(18,6) |  |
| 5 | `@HAMSTOKKODU` | varchar(30) |  |
| 6 | `@HAMSTOKADI` | varchar(100) |  |
| 7 | `@BIRIMI` | varchar(10) |  |
| 8 | `@BIRIMFIYAT` | decimal(18,6) |  |
| 9 | `@UretimRct_FID` | int |  |
| 10 | `@KDV` | decimal(18,6) |  |
| 11 | `@KDVTL` | decimal(18,6) |  |
| 12 | `@Depolar_FID` | int |  |
| 13 | `@BIRIMFIREMIKTARI` | decimal(18,6) |  |
| 14 | `@IndMasHiz_FID` | int |  |
| 15 | `@REFCARP` | decimal(18,6) |  |
| 16 | `@REFBIRIMI` | varchar(10) |  |
| 17 | `@PARABIRIMI` | varchar(5) |  |
| 18 | `@STOKDOVIZI` | varchar(5) |  |
| 19 | `@UretimRct_FID2` | int |  |
| 20 | `@TMP_Serino` | int |  |
| 21 | `@DetaySatir` | varchar(1) |  |
| 22 | `@URETIMCARPANI` | decimal(18,6) |  |
| 23 | `@MIKTARTIPI` | varchar(20) |  |
| 24 | `@ACIKLAMA` | varchar(100) |  |
| 25 | `@ORAN` | decimal(18,6) |  |
| 26 | `@Inisiyatif` | bit |  |
| 27 | `@TOLERANS` | decimal(18,6) |  |
| 28 | `@SATIR` | varchar(8) |  |
| 29 | `@BARKOD` | varchar(30) |  |
| 30 | `@OZELKOD` | varchar(20) |  |
| 31 | `@GRUP` | varchar(100) |  |
| 32 | `@GOSTERIM` | bit |  |
| 33 | `@HESAPSABLONU` | varchar(100) |  |
| 34 | `@Deger1` | decimal(18,6) |  |
| 35 | `@Deger2` | decimal(18,6) |  |
| 36 | `@Deger3` | decimal(18,6) |  |
| 37 | `@Deger4` | decimal(18,6) |  |
| 38 | `@Deger1HS` | varchar(30) |  |
| 39 | `@Deger2HS` | varchar(30) |  |
| 40 | `@Deger3HS` | varchar(30) |  |
| 41 | `@Deger4HS` | varchar(30) |  |
| 42 | `@Yazdir` | bit |  |
| 43 | `@STOKDOVIZBIRIMFIYAT` | decimal(18,6) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `ACIKLAMA, BARKOD, BIRIMFIREMIKTARI, BIRIMFIYAT, BIRIMI, Deger1, Deger1HS, Deger2, Deger2HS, Deger3, Deger3HS, Deger4, Deger4HS, Depolar_FID, DetaySatir, GOSTERIM, GRUP, HAMSTOKADI, HAMSTOKKODU, HESAPSABLONU, IndMasHiz_FID, Inisiyatif, KDV, KDVTL, MIKTARI, MIKTARTIPI, ORAN, OZELKOD, PARABIRIMI, REFBIRIMI, REFCARP, SATIR, SATIRTURU, STOKDOVIZBIRIMFIYAT, STOKDOVIZI, StokKart_FID, TMP_Serino, TOLERANS, TOPLAMFIYAT, URETIMCARPANI` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:46 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash bd47c0829c)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__UretimRCTDTInsert]
    	@SATIRTURU varchar(10),
    	@StokKart_FID int,
    	@MIKTARI decimal(18,6),
    	@TOPLAMFIYAT decimal(18,6),
    	@HAMSTOKKODU varchar(30),
    	@HAMSTOKADI varchar(100),
    	@BIRIMI varchar(10),
    	@BIRIMFIYAT decimal(18,6),
    	@UretimRct_FID int,
    	@KDV decimal(18,6),
    	@KDVTL decimal(18,6),
    	@Depolar_FID int,
    	@BIRIMFIREMIKTARI decimal(18,6),
    	@IndMasHiz_FID int,
    	@REFCARP decimal(18,6),
    	@REFBIRIMI varchar(10),
    	@PARABIRIMI varchar(5),
    	@STOKDOVIZI varchar(5),
    	@UretimRct_FID2 int,
    	@TMP_Serino int,
    	@DetaySatir varchar(1),
    	@URETIMCARPANI decimal(18,6),
    	@MIKTARTIPI varchar(20),
    	@ACIKLAMA varchar(100),
    	@ORAN decimal(18,6),
    	@Inisiyatif bit,
    	@TOLERANS decimal(18,6),
    	@SATIR varchar(8),
    	@BARKOD varchar(30),
    	@OZELKOD varchar(20),
    	@GRUP varchar(100),
    	@GOSTERIM bit,
    	@HESAPSABLONU varchar(100),
    	@Deger1 decimal(18,6),
    	@Deger2 decimal(18,6),
    	@Deger3 decimal(18,6),
    	@Deger4 decimal(18,6),
    	@Deger1HS varchar(30),
    	@Deger2HS varchar(30),
    	@Deger3HS varchar(30),
    	@Deger4HS varchar(30),
    	@Yazdir bit,
    	@STOKDOVIZBIRIMFIYAT decimal(18,6)
    AS
    BEGIN
    	SET NOCOUNT ON;
    	INSERT INTO [dbo].[__URETIMRCTDT] ([SATIRTURU], [StokKart_FID], [MIKTARI], [TOPLAMFIYAT], [HAMSTOKKODU], [HAMSTOKADI], [BIRIMI], [BIRIMFIYAT], [UretimRct_FID], [KDV], [KDVTL], [Depolar_FID], [BIRIMFIREMIKTARI], [IndMasHiz_FID], [REFCARP], [REFBIRIMI], [PARABIRIMI], [STOKDOVIZI], [UretimRct_FID2], [TMP_Serino], [DetaySatir], [URETIMCARPANI], [MIKTARTIPI], [ACIKLAMA], [ORAN], [Inisiyatif], [TOLERANS], [SATIR], [BARKOD], [OZELKOD], [GRUP], [GOSTERIM], [HESAPSABLONU], [Deger1], [Deger2], [Deger3], [Deger4], [Deger1HS], [Deger2HS], [Deger3HS], [Deger4HS], [Yazdir], [STOKDOVIZBIRIMFIYAT]) VALUES (@SATIRTURU, @StokKart_FID, @MIKTARI, @TOPLAMFIYAT, @HAMSTOKKODU, @HAMSTOKADI, @BIRIMI, @BIRIMFIYAT, @UretimRct_FID, @KDV, @KDVTL, @Depolar_FID, @BIRIMFIREMIKTARI, @IndMasHiz_FID, @REFCARP, @REFBIRIMI, @PARABIRIMI, @STOKDOVIZI, @UretimRct_FID2, @TMP_Serino, @DetaySatir, @URETIMCARPANI, @MIKTARTIPI, @ACIKLAMA, @ORAN, @Inisiyatif, @TOLERANS, @SATIR, @BARKOD, @OZELKOD, @GRUP, @GOSTERIM, @HESAPSABLONU, @Deger1, @Deger2, @Deger3, @Deger4, @Deger1HS, @Deger2HS, @Deger3HS, @Deger4HS, @Yazdir, @STOKDOVIZBIRIMFIYAT)
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimRCTDTInsert.md`</small>
