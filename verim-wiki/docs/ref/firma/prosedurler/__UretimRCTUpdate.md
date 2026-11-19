# __UretimRCTUpdate

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Reçeteyi günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@UretimRct_ID` | int |  |
| 2 | `@RCTKODU` | varchar(30) |  |
| 3 | `@RCTADI` | varchar(75) |  |
| 4 | `@StokKart_FID` | int |  |
| 5 | `@ANAMAMULKODU` | varchar(30) |  |
| 6 | `@MAMULBARKODU` | varchar(30) |  |
| 7 | `@ANAMAMULADI` | varchar(100) |  |
| 8 | `@OZELKOD` | varchar(20) |  |
| 9 | `@ACIKLAMA` | varchar(250) |  |
| 10 | `@MIKTAR` | decimal(18,6) |  |
| 11 | `@BIRIMI` | varchar(10) |  |
| 12 | `@KDVDAHIL` | varchar(10) |  |
| 13 | `@TOPLAM` | decimal(18,6) |  |
| 14 | `@KDV` | decimal(18,6) |  |
| 15 | `@NETTUTAR` | decimal(18,6) |  |
| 16 | `@TOPLAMMIKTAR` | decimal(18,6) |  |
| 17 | `@MASRAF` | decimal(18,6) |  |
| 18 | `@Depolar_FID` | int |  |
| 19 | `@FIREMIKTARI` | decimal(18,6) |  |
| 20 | `@CARPANFIRESI` | decimal(18,6) |  |
| 21 | `@FIREYUVARLA` | bit |  |
| 22 | `@EN` | decimal(18,6) |  |
| 23 | `@BOY` | decimal(18,6) |  |
| 24 | `@YUKSEKLIK` | decimal(18,6) |  |
| 25 | `@AGIRLIK` | decimal(18,6) |  |
| 26 | `@N_MAMUL` | bit |  |
| 27 | `@PARABIRIMI` | varchar(5) |  |
| 28 | `@KdvDurumKodu` | varchar(20) |  |
| 29 | `@OzelKod_FID` | int |  |
| 30 | `@ONAY` | varchar(1) |  |
| 31 | `@UretimSureci_FID` | int |  |
| 32 | `@ISLEMKODU` | varchar(25) |  |
| 33 | `@DurumKodu` | varchar(25) |  |
| 34 | `@REFCARPAN` | decimal(18,6) |  |
| 35 | `@DEGER4ISIM` | varchar(30) |  |
| 36 | `@DEGER1GOSTER` | bit |  |
| 37 | `@DEGER2GOSTER` | bit |  |
| 38 | `@DEGER3GOSTER` | bit |  |
| 39 | `@DEGER4GOSTER` | bit |  |
| 40 | `@DEGER1ISIM` | varchar(30) |  |
| 41 | `@DEGER2ISIM` | varchar(30) |  |
| 42 | `@DEGER3ISIM` | varchar(30) |  |
| 43 | `@DEGER5ISIM` | varchar(30) |  |
| 44 | `@DEGER5GOSTER` | bit |  |
| 45 | `@DEGER5` | decimal(18,6) |  |
| 46 | `@DEGER6ISIM` | varchar(30) |  |
| 47 | `@DEGER6GOSTER` | bit |  |
| 48 | `@DEGER6` | decimal(18,6) |  |
| 49 | `@DEGER7ISIM` | varchar(30) |  |
| 50 | `@DEGER7GOSTER` | bit |  |
| 51 | `@DEGER7` | decimal(18,6) |  |
| 52 | `@DEGER8ISIM` | varchar(30) |  |
| 53 | `@DEGER8GOSTER` | bit |  |
| 54 | `@DEGER8` | decimal(18,6) |  |
| 55 | `@DEGER9ISIM` | varchar(30) |  |
| 56 | `@DEGER9GOSTER` | bit |  |
| 57 | `@DEGER9` | decimal(18,6) |  |
| 58 | `@DEGER10ISIM` | varchar(30) |  |
| 59 | `@DEGER10GOSTER` | bit |  |
| 60 | `@DEGER10` | decimal(18,6) |  |
| 61 | `@OlcuTipi_FID` | int |  |
| 62 | `@SeciliOlcuTipi` | int |  |
| 63 | `@EKALAN1` | varchar(50) |  |
| 64 | `@EKALAN1ISIM` | varchar(30) |  |
| 65 | `@EKALAN1GOSTER` | bit |  |
| 66 | `@EKALAN2` | varchar(50) |  |
| 67 | `@EKALAN2ISIM` | varchar(30) |  |
| 68 | `@EKALAN2GOSTER` | bit |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `ACIKLAMA, AGIRLIK, ANAMAMULADI, ANAMAMULKODU, BIRIMI, BOY, CARPANFIRESI, DEGER10, DEGER10GOSTER, DEGER10ISIM, DEGER1GOSTER, DEGER1ISIM, DEGER2GOSTER, DEGER2ISIM, DEGER3GOSTER, DEGER3ISIM, DEGER4GOSTER, DEGER4ISIM, DEGER5, DEGER5GOSTER, DEGER5ISIM, DEGER6, DEGER6GOSTER, DEGER6ISIM, DEGER7, DEGER7GOSTER, DEGER7ISIM, DEGER8, DEGER8GOSTER, DEGER8ISIM, DEGER9, DEGER9GOSTER, DEGER9ISIM, Depolar_FID, DurumKodu, EKALAN1, EKALAN1GOSTER, EKALAN1ISIM, EKALAN2, EKALAN2GOSTER` …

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 6b9f012724)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__UretimRCTUpdate]
    	@UretimRct_ID int,
    	@RCTKODU varchar(30),
    	@RCTADI varchar(75),
    	@StokKart_FID int,
    	@ANAMAMULKODU varchar(30),
    	@MAMULBARKODU varchar(30),
    	@ANAMAMULADI varchar(100),
    	@OZELKOD varchar(20),
    	@ACIKLAMA varchar(250),
    	@MIKTAR decimal(18,6),
    	@BIRIMI varchar(10),
    	@KDVDAHIL varchar(10),
    	@TOPLAM decimal(18,6),
    	@KDV decimal(18,6),
    	@NETTUTAR decimal(18,6),
    	@TOPLAMMIKTAR decimal(18,6),
    	@MASRAF decimal(18,6),
    	@Depolar_FID int,
    	@FIREMIKTARI decimal(18,6),
    	@CARPANFIRESI decimal(18,6),
    	@FIREYUVARLA bit,
    	@EN decimal(18,6),
    	@BOY decimal(18,6),
    	@YUKSEKLIK decimal(18,6),
    	@AGIRLIK decimal(18,6),
    	@N_MAMUL bit,
    	@PARABIRIMI varchar(5),
    	@KdvDurumKodu varchar(20),
    	@OzelKod_FID int,
    	@ONAY varchar(1),
    	@UretimSureci_FID int,
    	@ISLEMKODU varchar(25),
    	@DurumKodu varchar(25),
    	@REFCARPAN decimal(18,6),
    	@DEGER4ISIM varchar(30),
    	@DEGER1GOSTER bit,
    	@DEGER2GOSTER bit,
    	@DEGER3GOSTER bit,
    	@DEGER4GOSTER bit,
    	@DEGER1ISIM varchar(30),
    	@DEGER2ISIM varchar(30),
    	@DEGER3ISIM varchar(30),
    	@DEGER5ISIM varchar(30),
    	@DEGER5GOSTER bit,
    	@DEGER5 decimal(18,6),
    	@DEGER6ISIM varchar(30),
    	@DEGER6GOSTER bit,
    	@DEGER6 decimal(18,6),
    	@DEGER7ISIM varchar(30),
    	@DEGER7GOSTER bit,
    	@DEGER7 decimal(18,6),
    	@DEGER8ISIM varchar(30),
    	@DEGER8GOSTER bit,
    	@DEGER8 decimal(18,6),
    	@DEGER9ISIM varchar(30),
    	@DEGER9GOSTER bit,
    	@DEGER9 decimal(18,6),
    	@DEGER10ISIM varchar(30),
    	@DEGER10GOSTER bit,
    	@DEGER10 decimal(18,6),
    	@OlcuTipi_FID int,
    	@SeciliOlcuTipi int,
    	@EKALAN1 varchar(50),
    	@EKALAN1ISIM varchar(30),
    	@EKALAN1GOSTER bit,
    	@EKALAN2 varchar(50),
    	@EKALAN2ISIM varchar(30),
    	@EKALAN2GOSTER bit
    AS
    BEGIN
    	SET NOCOUNT ON;
    	UPDATE [dbo].__URETIMRCT with (readpast) SET
    	[RCTKODU] = @RCTKODU,
    	[RCTADI] = @RCTADI,
    	[StokKart_FID] = @StokKart_FID,
    	[ANAMAMULKODU] = @ANAMAMULKODU,
    	[MAMULBARKODU] = @MAMULBARKODU,
    	[ANAMAMULADI] = @ANAMAMULADI,
    	[OZELKOD] = @OZELKOD,
    	[ACIKLAMA] = @ACIKLAMA,
    	[MIKTAR] = @MIKTAR,
    	[BIRIMI] = @BIRIMI,
    	[KDVDAHIL] = @KDVDAHIL,
    	[TOPLAM] = @TOPLAM,
    	[KDV] = @KDV,
    	[NETTUTAR] = @NETTUTAR,
    	[TOPLAMMIKTAR] = @TOPLAMMIKTAR,
    	[MASRAF] = @MASRAF,
    	[Depolar_FID] = @Depolar_FID,
    	[FIREMIKTARI] = @FIREMIKTARI,
    	[CARPANFIRESI] = @CARPANFIRESI,
    	[FIREYUVARLA] = @FIREYUVARLA,
    	[EN] = @EN,
    	[BOY] = @BOY,
    	[YUKSEKLIK] = @YUKSEKLIK,
    	[AGIRLIK] = @AGIRLIK,
    	[N_MAMUL] = @N_MAMUL,
    	[PARABIRIMI] = @PARABIRIMI,
    	[KdvDurumKodu] = @KdvDurumKodu,
    	[OzelKod_FID] = @OzelKod_FID,
    	[ONAY] = @ONAY,
    	[UretimSureci_FID] = @UretimSureci_FID,
    	[ISLEMKODU] = @ISLEMKODU,
    	[DurumKodu] = @DurumKodu,
    	[REFCARPAN] = @REFCARPAN,
    	[DEGER4ISIM] = @DEGER4ISIM,
    	[DEGER1GOSTER] = @DEGER1GOSTER,
    	[DEGER2GOSTER] = @DEGER2GOSTER,
    	[DEGER3GOSTER] = @DEGER3GOSTER,
    	[DEGER4GOSTER] = @DEGER4GOSTER,
    	[DEGER1ISIM] = @DEGER1ISIM,
    	[DEGER2ISIM] = @DEGER2ISIM,
    	[DEGER3ISIM] = @DEGER3ISIM,
    	[DEGER5ISIM] = @DEGER5ISIM,
    	[DEGER5GOSTER] = @DEGER5GOSTER,
    	[DEGER5] = @DEGER5,
    	[DEGER6ISIM] = @DEGER6ISIM,
    	[DEGER6GOSTER] = @DEGER6GOSTER,
    	[DEGER6] = @DEGER6,
    	[DEGER7ISIM] = @DEGER7ISIM,
    	[DEGER7GOSTER] = @DEGER7GOSTER,
    	[DEGER7] = @DEGER7,
    	[DEGER8ISIM] = @DEGER8ISIM,
    	[DEGER8GOSTER] = @DEGER8GOSTER,
    	[DEGER8] = @DEGER8,
    	[DEGER9ISIM] = @DEGER9ISIM,
    	[DEGER9GOSTER] = @DEGER9GOSTER,
    	[DEGER9] = @DEGER9,
    	[DEGER10ISIM] = @DEGER10ISIM,
    	[DEGER10GOSTER] = @DEGER10GOSTER,
    	[DEGER10] = @DEGER10,
    	[OlcuTipi_FID] = @OlcuTipi_FID,
    	[SeciliOlcuTipi] = @SeciliOlcuTipi,
    	[EKALAN1] = @EKALAN1,
    	[EKALAN1ISIM] = @EKALAN1ISIM,
    	[EKALAN1GOSTER] = @EKALAN1GOSTER,
    	[EKALAN2] = @EKALAN2,
    	[EKALAN2ISIM] = @EKALAN2ISIM,
    	[EKALAN2GOSTER] = @EKALAN2GOSTER
    	WHERE (UretimRct_ID = @UretimRct_ID)
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimRCTUpdate.md`</small>
