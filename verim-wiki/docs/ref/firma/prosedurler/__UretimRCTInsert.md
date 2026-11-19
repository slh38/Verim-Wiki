# __UretimRCTInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Reçete ekler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@RCTKODU` | varchar(30) |  |
| 2 | `@RCTADI` | varchar(75) |  |
| 3 | `@StokKart_FID` | int |  |
| 4 | `@ANAMAMULKODU` | varchar(30) |  |
| 5 | `@MAMULBARKODU` | varchar(30) |  |
| 6 | `@ANAMAMULADI` | varchar(100) |  |
| 7 | `@OZELKOD` | varchar(20) |  |
| 8 | `@ACIKLAMA` | varchar(250) |  |
| 9 | `@MIKTAR` | decimal(18,6) |  |
| 10 | `@BIRIMI` | varchar(10) |  |
| 11 | `@KDVDAHIL` | varchar(10) |  |
| 12 | `@TOPLAM` | decimal(18,6) |  |
| 13 | `@KDV` | decimal(18,6) |  |
| 14 | `@NETTUTAR` | decimal(18,6) |  |
| 15 | `@TOPLAMMIKTAR` | decimal(18,6) |  |
| 16 | `@MASRAF` | decimal(18,6) |  |
| 17 | `@Depolar_FID` | int |  |
| 18 | `@FIREMIKTARI` | decimal(18,6) |  |
| 19 | `@CARPANFIRESI` | decimal(18,6) |  |
| 20 | `@FIREYUVARLA` | bit |  |
| 21 | `@EN` | decimal(18,6) |  |
| 22 | `@BOY` | decimal(18,6) |  |
| 23 | `@YUKSEKLIK` | decimal(18,6) |  |
| 24 | `@AGIRLIK` | decimal(18,6) |  |
| 25 | `@N_MAMUL` | bit |  |
| 26 | `@PARABIRIMI` | varchar(5) |  |
| 27 | `@KdvDurumKodu` | varchar(20) |  |
| 28 | `@OzelKod_FID` | int |  |
| 29 | `@ONAY` | varchar(1) |  |
| 30 | `@UretimSureci_FID` | int |  |
| 31 | `@ISLEMKODU` | varchar(25) |  |
| 32 | `@DurumKodu` | varchar(25) |  |
| 33 | `@REFCARPAN` | decimal(18,6) |  |
| 34 | `@DEGER4ISIM` | varchar(30) |  |
| 35 | `@DEGER1GOSTER` | bit |  |
| 36 | `@DEGER2GOSTER` | bit |  |
| 37 | `@DEGER3GOSTER` | bit |  |
| 38 | `@DEGER4GOSTER` | bit |  |
| 39 | `@DEGER1ISIM` | varchar(30) |  |
| 40 | `@DEGER2ISIM` | varchar(30) |  |
| 41 | `@DEGER3ISIM` | varchar(30) |  |
| 42 | `@DEGER5ISIM` | varchar(30) |  |
| 43 | `@DEGER5GOSTER` | bit |  |
| 44 | `@DEGER5` | decimal(18,6) |  |
| 45 | `@DEGER6ISIM` | varchar(30) |  |
| 46 | `@DEGER6GOSTER` | bit |  |
| 47 | `@DEGER6` | decimal(18,6) |  |
| 48 | `@DEGER7ISIM` | varchar(30) |  |
| 49 | `@DEGER7GOSTER` | bit |  |
| 50 | `@DEGER7` | decimal(18,6) |  |
| 51 | `@DEGER8ISIM` | varchar(30) |  |
| 52 | `@DEGER8GOSTER` | bit |  |
| 53 | `@DEGER8` | decimal(18,6) |  |
| 54 | `@DEGER9ISIM` | varchar(30) |  |
| 55 | `@DEGER9GOSTER` | bit |  |
| 56 | `@DEGER9` | decimal(18,6) |  |
| 57 | `@DEGER10ISIM` | varchar(30) |  |
| 58 | `@DEGER10GOSTER` | bit |  |
| 59 | `@DEGER10` | decimal(18,6) |  |
| 60 | `@OlcuTipi_FID` | int |  |
| 61 | `@SeciliOlcuTipi` | int |  |
| 62 | `@EKALAN1` | varchar(50) |  |
| 63 | `@EKALAN1ISIM` | varchar(30) |  |
| 64 | `@EKALAN1GOSTER` | bit |  |
| 65 | `@EKALAN2` | varchar(50) |  |
| 66 | `@EKALAN2ISIM` | varchar(30) |  |
| 67 | `@EKALAN2GOSTER` | bit |  |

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash ab843a13dc)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__UretimRCTInsert]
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
    
    	---- RECETE OLUSTURULUYOR
    	INSERT INTO [dbo].[__URETIMRCT] ([RCTKODU], [RCTADI], [StokKart_FID], [ANAMAMULKODU], [MAMULBARKODU], [ANAMAMULADI], [OZELKOD], [ACIKLAMA], [MIKTAR], [BIRIMI], [KDVDAHIL], [TOPLAM], [KDV], [NETTUTAR], [TOPLAMMIKTAR], [MASRAF], [Depolar_FID], [FIREMIKTARI], [CARPANFIRESI], [FIREYUVARLA], [EN], [BOY], [YUKSEKLIK], [AGIRLIK], [N_MAMUL], [PARABIRIMI], [KdvDurumKodu], [OzelKod_FID], [ONAY], [UretimSureci_FID], [ISLEMKODU], [DurumKodu], [REFCARPAN], [DEGER4ISIM], [DEGER1GOSTER], [DEGER2GOSTER], [DEGER3GOSTER], [DEGER4GOSTER], [DEGER1ISIM], [DEGER2ISIM], [DEGER3ISIM], [DEGER5ISIM], [DEGER5GOSTER], [DEGER5], [DEGER6ISIM], [DEGER6GOSTER], [DEGER6], [DEGER7ISIM], [DEGER7GOSTER], [DEGER7], [DEGER8ISIM], [DEGER8GOSTER], [DEGER8], [DEGER9ISIM], [DEGER9GOSTER], [DEGER9], [DEGER10ISIM], [DEGER10GOSTER], [DEGER10], [OlcuTipi_FID], [SeciliOlcuTipi], [EKALAN1], [EKALAN1ISIM], [EKALAN1GOSTER], [EKALAN2], [EKALAN2ISIM], [EKALAN2GOSTER]) VALUES (@RCTKODU, @RCTADI, @StokKart_FID, @ANAMAMULKODU, @MAMULBARKODU, @ANAMAMULADI, @OZELKOD, @ACIKLAMA, @MIKTAR, @BIRIMI, @KDVDAHIL, @TOPLAM, @KDV, @NETTUTAR, @TOPLAMMIKTAR, @MASRAF, @Depolar_FID, @FIREMIKTARI, @CARPANFIRESI, @FIREYUVARLA, @EN, @BOY, @YUKSEKLIK, @AGIRLIK, @N_MAMUL, @PARABIRIMI, @KdvDurumKodu, @OzelKod_FID, @ONAY, @UretimSureci_FID, @ISLEMKODU, @DurumKodu, @REFCARPAN, @DEGER4ISIM, @DEGER1GOSTER, @DEGER2GOSTER, @DEGER3GOSTER, @DEGER4GOSTER, @DEGER1ISIM, @DEGER2ISIM, @DEGER3ISIM, @DEGER5ISIM, @DEGER5GOSTER, @DEGER5, @DEGER6ISIM, @DEGER6GOSTER, @DEGER6, @DEGER7ISIM, @DEGER7GOSTER, @DEGER7, @DEGER8ISIM, @DEGER8GOSTER, @DEGER8, @DEGER9ISIM, @DEGER9GOSTER, @DEGER9, @DEGER10ISIM, @DEGER10GOSTER, @DEGER10, @OlcuTipi_FID, @SeciliOlcuTipi, @EKALAN1, @EKALAN1ISIM, @EKALAN1GOSTER, @EKALAN2, @EKALAN2ISIM, @EKALAN2GOSTER);
    	SELECT SCOPE_IDENTITY();
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimRCTInsert.md`</small>
