# __UretimDTUpdate

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __URETIMDT satırını günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@UretimDT_ID` | int |  |
| 2 | `@Uretim_FID` | int |  |
| 3 | `@SATIRTURU` | varchar(20) |  |
| 4 | `@StokKart_FID` | int |  |
| 5 | `@HAMMDADI` | varchar(100) |  |
| 6 | `@BIRIMMIKTARI` | decimal(18,6) |  |
| 7 | `@MIKTARI` | decimal(18,6) |  |
| 8 | `@BIRIMI` | varchar(10) |  |
| 9 | `@BIRIMFIYATI` | decimal(18,6) |  |
| 10 | `@KDV` | decimal(18,6) |  |
| 11 | `@TOPLAMFIYATI` | decimal(18,6) |  |
| 12 | `@KDVTL` | decimal(18,6) |  |
| 13 | `@Depolar_FID` | smallint |  |
| 14 | `@HAMMDKODU` | varchar(30) |  |
| 15 | `@IndMasHiz_FID` | int |  |
| 16 | `@BIRIMFIREMIKTARI` | decimal(18,6) |  |
| 17 | `@TOPLAMFIRE` | decimal(18,6) |  |
| 18 | `@REFCARP` | decimal(18,6) |  |
| 19 | `@REFBIRIMI` | varchar(10) |  |
| 20 | `@PARABIRIMI` | varchar(5) |  |
| 21 | `@STOKDOVIZI` | varchar(5) |  |
| 22 | `@ISLEMKODU` | varchar(25) |  |
| 23 | `@UretimRct_FID` | int |  |
| 24 | `@TMP_Serino` | int |  |
| 25 | `@URETIMCARPANI` | decimal(18,6) |  |
| 26 | `@MIKTARTIPI` | varchar(20) |  |
| 27 | `@RECETEMIKTARI` | decimal(18,6) |  |
| 28 | `@ACIKLAMA` | varchar(100) |  |
| 29 | `@ORAN` | decimal(18,6) |  |
| 30 | `@URETICIKODU` | varchar(20) |  |
| 31 | `@Inisiyatif` | bit |  |
| 32 | `@PLANLANANMIKTAR` | decimal(18,6) |  |
| 33 | `@RECETESATIRI` | varchar(1) |  |
| 34 | `@TOLERANS` | decimal(18,6) |  |
| 35 | `@RECETEREFCARPAN` | decimal(18,6) |  |
| 36 | `@ISLEMTARIHI` | datetime |  |
| 37 | `@DVZBIRIMFIYAT` | decimal(18,6) |  |
| 38 | `@LOKASYON` | varchar(20) |  |
| 39 | `@SATIR` | varchar(8) |  |
| 40 | `@CikisOnayi` | varchar(1) |  |
| 41 | `@BARKOD` | varchar(30) |  |
| 42 | `@Seviye` | int |  |
| 43 | `@OZELKOD` | varchar(20) |  |
| 44 | `@GRUP` | varchar(100) |  |
| 45 | `@GOSTERIM` | bit |  |
| 46 | `@Deger1` | decimal(18,6) |  |
| 47 | `@Deger2` | decimal(18,6) |  |
| 48 | `@Deger3` | decimal(18,6) |  |
| 49 | `@Deger4` | decimal(18,6) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__URETIMDT](../tablolar/__URETIMDT.md) — kolonlar: `ACIKLAMA, BARKOD, BIRIMFIREMIKTARI, BIRIMFIYATI, BIRIMI, BIRIMMIKTARI, CikisOnayi, DVZBIRIMFIYAT, Deger1, Deger2, Deger3, Deger4, Depolar_FID, GOSTERIM, GRUP, HAMMDADI, HAMMDKODU, ISLEMKODU, ISLEMTARIHI, IndMasHiz_FID, Inisiyatif, KDV, KDVTL, LOKASYON, MIKTARI, MIKTARTIPI, ORAN, OZELKOD, PARABIRIMI, PLANLANANMIKTAR, RECETEMIKTARI, RECETEREFCARPAN, RECETESATIRI, REFBIRIMI, REFCARP, SATIR, SATIRTURU, STOKDOVIZI, Seviye, StokKart_FID` …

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 07ea45d1b1)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__UretimDTUpdate]
    	@UretimDT_ID int,
    	@Uretim_FID int,
    	@SATIRTURU varchar(20),
    	@StokKart_FID int,
    	@HAMMDADI varchar(100),
    	@BIRIMMIKTARI decimal(18,6),
    	@MIKTARI decimal(18,6),
    	@BIRIMI varchar(10),
    	@BIRIMFIYATI decimal(18,6),
    	@KDV decimal(18,6),
    	@TOPLAMFIYATI decimal(18,6),
    	@KDVTL decimal(18,6),
    	@Depolar_FID smallint,
    	@HAMMDKODU varchar(30),
    	@IndMasHiz_FID int,
    	@BIRIMFIREMIKTARI decimal(18,6),
    	@TOPLAMFIRE decimal(18,6),
    	@REFCARP decimal(18,6),
    	@REFBIRIMI varchar(10),
    	@PARABIRIMI varchar(5),
    	@STOKDOVIZI varchar(5),
    	@ISLEMKODU varchar(25),
    	@UretimRct_FID int,
    	@TMP_Serino int,
    	@URETIMCARPANI decimal(18,6),
    	@MIKTARTIPI varchar(20),
    	@RECETEMIKTARI decimal(18,6),
    	@ACIKLAMA varchar(100),
    	@ORAN decimal(18,6),
    	@URETICIKODU varchar(20),
    	@Inisiyatif bit,
    	@PLANLANANMIKTAR decimal(18,6),
    	@RECETESATIRI varchar(1),
    	@TOLERANS decimal(18,6),
    	@RECETEREFCARPAN decimal(18,6),
    	@ISLEMTARIHI datetime,
    	@DVZBIRIMFIYAT decimal(18,6),
    	@LOKASYON varchar(20),
    	@SATIR varchar(8),
    	@CikisOnayi varchar(1),
    	@BARKOD varchar(30),
    	@Seviye int,
    	@OZELKOD varchar(20),
    	@GRUP varchar(100),
    	@GOSTERIM bit,
    	@Deger1 decimal(18,6),
    	@Deger2 decimal(18,6),
    	@Deger3 decimal(18,6),
    	@Deger4 decimal(18,6)
    AS
    BEGIN
    	SET NOCOUNT ON;
    	UPDATE [dbo].__URETIMDT with (readpast) SET
    	[Uretim_FID] = @Uretim_FID,
    	[SATIRTURU] = @SATIRTURU,
    	[StokKart_FID] = @StokKart_FID,
    	[HAMMDADI] = @HAMMDADI,
    	[BIRIMMIKTARI] = @BIRIMMIKTARI,
    	[MIKTARI] = @MIKTARI,
    	[BIRIMI] = @BIRIMI,
    	[BIRIMFIYATI] = @BIRIMFIYATI,
    	[KDV] = @KDV,
    	[TOPLAMFIYATI] = @TOPLAMFIYATI,
    	[KDVTL] = @KDVTL,
    	[Depolar_FID] = @Depolar_FID,
    	[HAMMDKODU] = @HAMMDKODU,
    	[IndMasHiz_FID] = @IndMasHiz_FID,
    	[BIRIMFIREMIKTARI] = @BIRIMFIREMIKTARI,
    	[TOPLAMFIRE] = @TOPLAMFIRE,
    	[REFCARP] = @REFCARP,
    	[REFBIRIMI] = @REFBIRIMI,
    	[PARABIRIMI] = @PARABIRIMI,
    	[STOKDOVIZI] = @STOKDOVIZI,
    	[ISLEMKODU] = @ISLEMKODU,
    	[UretimRct_FID] = @UretimRct_FID,
    	[TMP_Serino] = @TMP_Serino,
    	[URETIMCARPANI] = @URETIMCARPANI,
    	[MIKTARTIPI] = @MIKTARTIPI,
    	[RECETEMIKTARI] = @RECETEMIKTARI,
    	[ACIKLAMA] = @ACIKLAMA,
    	[ORAN] = @ORAN,
    	[URETICIKODU] = @URETICIKODU,
    	[Inisiyatif] = @Inisiyatif,
    	[PLANLANANMIKTAR] = @PLANLANANMIKTAR,
    	[RECETESATIRI] = @RECETESATIRI,
    	[TOLERANS] = @TOLERANS,
    	[RECETEREFCARPAN] = @RECETEREFCARPAN,
    	[ISLEMTARIHI] = @ISLEMTARIHI,
    	[DVZBIRIMFIYAT] = @DVZBIRIMFIYAT,
    	[LOKASYON] = @LOKASYON,
    	[SATIR] = @SATIR,
    	[CikisOnayi] = @CikisOnayi,
    	[BARKOD] = @BARKOD,
    	[Seviye] = @Seviye,
    	[OZELKOD] = @OZELKOD,
    	[GRUP] = @GRUP,
    	[GOSTERIM] = @GOSTERIM,
    	[Deger1] = @Deger1,
    	[Deger2] = @Deger2,
    	[Deger3] = @Deger3,
    	[Deger4] = @Deger4
    	WHERE ([UretimDT_ID] = @UretimDT_ID)
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimDTUpdate.md`</small>
