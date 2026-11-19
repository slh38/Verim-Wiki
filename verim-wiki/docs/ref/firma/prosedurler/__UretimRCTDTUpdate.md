# __UretimRCTDTUpdate

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Reçete satırını günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@UretimRctDT_ID` | int |  |
| 2 | `@SATIRTURU` | varchar(10) |  |
| 3 | `@StokKart_FID` | int |  |
| 4 | `@MIKTARI` | decimal(18,6) |  |
| 5 | `@TOPLAMFIYAT` | decimal(18,6) |  |
| 6 | `@HAMSTOKKODU` | varchar(30) |  |
| 7 | `@HAMSTOKADI` | varchar(100) |  |
| 8 | `@BIRIMI` | varchar(10) |  |
| 9 | `@BIRIMFIYAT` | decimal(18,6) |  |
| 10 | `@UretimRct_FID` | int |  |
| 11 | `@KDV` | decimal(18,6) |  |
| 12 | `@KDVTL` | decimal(18,6) |  |
| 13 | `@Depolar_FID` | int |  |
| 14 | `@BIRIMFIREMIKTARI` | decimal(18,6) |  |
| 15 | `@IndMasHiz_FID` | int |  |
| 16 | `@REFCARP` | decimal(18,6) |  |
| 17 | `@REFBIRIMI` | varchar(10) |  |
| 18 | `@PARABIRIMI` | varchar(5) |  |
| 19 | `@STOKDOVIZI` | varchar(5) |  |
| 20 | `@UretimRct_FID2` | int |  |
| 21 | `@TMP_Serino` | int |  |
| 22 | `@DetaySatir` | varchar(1) |  |
| 23 | `@URETIMCARPANI` | decimal(18,6) |  |
| 24 | `@MIKTARTIPI` | varchar(20) |  |
| 25 | `@ACIKLAMA` | varchar(100) |  |
| 26 | `@ORAN` | decimal(18,6) |  |
| 27 | `@Inisiyatif` | bit |  |
| 28 | `@TOLERANS` | decimal(18,6) |  |
| 29 | `@SATIR` | varchar(8) |  |
| 30 | `@BARKOD` | varchar(30) |  |
| 31 | `@OZELKOD` | varchar(20) |  |
| 32 | `@GRUP` | varchar(100) |  |
| 33 | `@GOSTERIM` | bit |  |
| 34 | `@HESAPSABLONU` | varchar(100) |  |
| 35 | `@Deger1` | decimal(18,6) |  |
| 36 | `@Deger2` | decimal(18,6) |  |
| 37 | `@Deger3` | decimal(18,6) |  |
| 38 | `@Deger4` | decimal(18,6) |  |
| 39 | `@Deger1HS` | varchar(30) |  |
| 40 | `@Deger2HS` | varchar(30) |  |
| 41 | `@Deger3HS` | varchar(30) |  |
| 42 | `@Deger4HS` | varchar(30) |  |
| 43 | `@Yazdir` | bit |  |
| 44 | `@STOKDOVIZBIRIMFIYAT` | decimal(18,6) |  |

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 7427a36f11)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__UretimRCTDTUpdate]
    	@UretimRctDT_ID int,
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
    	UPDATE [dbo].[__URETIMRCTDT] with (readpast) SET
    	[SATIRTURU] = @SATIRTURU,
    	[StokKart_FID] = @StokKart_FID,
    	[MIKTARI] = @MIKTARI,
    	[TOPLAMFIYAT] = @TOPLAMFIYAT,
    	[HAMSTOKKODU] = @HAMSTOKKODU,
    	[HAMSTOKADI] = @HAMSTOKADI,
    	[BIRIMI] = @BIRIMI,
    	[BIRIMFIYAT] = @BIRIMFIYAT,
    	[UretimRct_FID] = @UretimRct_FID,
    	[KDV] = @KDV,
    	[KDVTL] = @KDVTL,
    	[Depolar_FID] = @Depolar_FID,
    	[BIRIMFIREMIKTARI] = @BIRIMFIREMIKTARI,
    	[IndMasHiz_FID] = @IndMasHiz_FID,
    	[REFCARP] = @REFCARP,
    	[REFBIRIMI] = @REFBIRIMI,
    	[PARABIRIMI] = @PARABIRIMI,
    	[STOKDOVIZI] = @STOKDOVIZI,
    	[UretimRct_FID2] = @UretimRct_FID2,
    	[TMP_Serino] = @TMP_Serino,
    	[DetaySatir] = @DetaySatir,
    	[URETIMCARPANI] = @URETIMCARPANI,
    	[MIKTARTIPI] = @MIKTARTIPI,
    	[ACIKLAMA] = @ACIKLAMA,
    	[ORAN] = @ORAN,
    	[Inisiyatif] = @Inisiyatif,
    	[TOLERANS] = @TOLERANS,
    	[SATIR] = @SATIR,
    	[BARKOD] = @BARKOD,
    	[OZELKOD] = @OZELKOD,
    	[GRUP] = @GRUP,
    	[GOSTERIM] = @GOSTERIM,
    	[HESAPSABLONU] = @HESAPSABLONU,
    	[Deger1] = @Deger1,
    	[Deger2] = @Deger2,
    	[Deger3] = @Deger3,
    	[Deger4] = @Deger4,
    	[Deger1HS] = @Deger1HS,
    	[Deger2HS] = @Deger2HS,
    	[Deger3HS] = @Deger3HS,
    	[Deger4HS] = @Deger4HS,
    	[Yazdir] = @Yazdir,
    	[STOKDOVIZBIRIMFIYAT] = @STOKDOVIZBIRIMFIYAT
    	WHERE ([UretimRctDT_ID] = @UretimRctDT_ID)
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimRCTDTUpdate.md`</small>
