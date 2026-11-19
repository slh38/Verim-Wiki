# __UretimUpdate

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __URETIM emrini günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Uretim_ID` | int |  |
| 2 | `@PARTINO` | varchar(20) |  |
| 3 | `@URETIMTARIHI` | datetime |  |
| 4 | `@ACIKLAMA` | varchar(250) |  |
| 5 | `@OZELKOD` | varchar(20) |  |
| 6 | `@StokKart_FID` | int |  |
| 7 | `@MAMULADI` | varchar(100) |  |
| 8 | `@URETIMMIKTARI` | decimal(18,6) |  |
| 9 | `@BIRIMFIYATI` | decimal(18,6) |  |
| 10 | `@TOPLAM` | decimal(18,6) |  |
| 11 | `@MASRAF` | decimal(18,6) |  |
| 12 | `@KDV` | decimal(18,6) |  |
| 13 | `@NETTUTAR` | decimal(18,6) |  |
| 14 | `@KDVDAHIL` | varchar(5) |  |
| 15 | `@Depolar_FID` | smallint |  |
| 16 | `@TOPLAMMIKTAR` | decimal(18,6) |  |
| 17 | `@REFCARPAN` | decimal(18,6) |  |
| 18 | `@SiparisDT_FID` | int |  |
| 19 | `@Siparis_FID` | int |  |
| 20 | `@MAMULBARKODU` | varchar(30) |  |
| 21 | `@MAMULKODU` | varchar(30) |  |
| 22 | `@FIREMIKTARI` | decimal(18,6) |  |
| 23 | `@CARPANFIRESI` | decimal(18,6) |  |
| 24 | `@URETIMREFERANSI` | decimal(18,6) |  |
| 25 | `@BIRIMI` | varchar(10) |  |
| 26 | `@RCTKODU` | varchar(30) |  |
| 27 | `@RCTADI` | varchar(50) |  |
| 28 | `@SONASAMA` | smallint |  |
| 29 | `@BIRIMFIRE` | decimal(18,6) |  |
| 30 | `@FIREYUVARLA` | bit |  |
| 31 | `@EN` | decimal(18,6) |  |
| 32 | `@BOY` | decimal(18,6) |  |
| 33 | `@YUKSEKLIK` | decimal(18,6) |  |
| 34 | `@AGIRLIK` | decimal(18,6) |  |
| 35 | `@SECIM` | bit |  |
| 36 | `@HESAPADI` | varchar(75) |  |
| 37 | `@SIPARISNO` | varchar(20) |  |
| 38 | `@ISLEMKODU` | varchar(25) |  |
| 39 | `@GRUBU` | varchar(20) |  |
| 40 | `@TESLIMTARIHI` | datetime |  |
| 41 | `@SevkAdres_FID` | int |  |
| 42 | `@N_MAMUL` | bit |  |
| 43 | `@PARABIRIMI` | varchar(5) |  |
| 44 | `@ONAY` | varchar(1) |  |
| 45 | `@KdvDurumKodu` | varchar(20) |  |
| 46 | `@OzelKod_FID` | int |  |
| 47 | `@RCTCARPANI` | decimal(18,6) |  |
| 48 | `@ONGORULENURT` | decimal(18,6) |  |
| 49 | `@URETIMFARKI` | decimal(18,6) |  |
| 50 | `@RCTMIKTARI` | decimal(18,6) |  |
| 51 | `@ASAMADURUMU` | varchar(30) |  |
| 52 | `@UretimSureci_FID` | int |  |
| 53 | `@GirisStokFisi_FID` | int |  |
| 54 | `@CikisStokFisi_FID` | int |  |
| 55 | `@UretimBandi_FID` | int |  |
| 56 | `@DurumKodu` | varchar(25) |  |
| 57 | `@GERCEKLESENURT` | decimal(18,6) |  |
| 58 | `@LotOlcusu` | decimal(18,6) |  |
| 59 | `@LotAdedi` | int |  |
| 60 | `@Kalite` | varchar(30) |  |
| 61 | `@DEGER1GOSTER` | bit |  |
| 62 | `@DEGER2GOSTER` | bit |  |
| 63 | `@DEGER3GOSTER` | bit |  |
| 64 | `@DEGER4GOSTER` | bit |  |
| 65 | `@DEGER1ISIM` | varchar(30) |  |
| 66 | `@DEGER2ISIM` | varchar(30) |  |
| 67 | `@DEGER3ISIM` | varchar(30) |  |
| 68 | `@DEGER4ISIM` | varchar(30) |  |
| 69 | `@Sure` | int |  |
| 70 | `@AsamaSira` | int |  |
| 71 | `@UretimRct_FID` | int |  |
| 72 | `@FASONMIKTARI` | decimal(18,6) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `ACIKLAMA, AGIRLIK, ASAMADURUMU, AsamaSira, BIRIMFIRE, BIRIMFIYATI, BIRIMI, BOY, CARPANFIRESI, CikisStokFisi_FID, DEGER1GOSTER, DEGER1ISIM, DEGER2GOSTER, DEGER2ISIM, DEGER3GOSTER, DEGER3ISIM, DEGER4GOSTER, DEGER4ISIM, Depolar_FID, DurumKodu, EN, FASONMIKTARI, FIREMIKTARI, FIREYUVARLA, GERCEKLESENURT, GRUBU, GirisStokFisi_FID, HESAPADI, ISLEMKODU, KDV, KDVDAHIL, Kalite, KdvDurumKodu, LotAdedi, LotOlcusu, MAMULADI, MAMULBARKODU, MAMULKODU, MASRAF, NETTUTAR` …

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 93297f87f3)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__UretimUpdate]
    	@Uretim_ID int,
    	@PARTINO varchar(20),
    	@URETIMTARIHI datetime,
    	@ACIKLAMA varchar(250),
    	@OZELKOD varchar(20),
    	@StokKart_FID int,
    	@MAMULADI varchar(100),
    	@URETIMMIKTARI decimal(18,6),
    	@BIRIMFIYATI decimal(18,6),
    	@TOPLAM decimal(18,6),
    	@MASRAF decimal(18,6),
    	@KDV decimal(18,6),
    	@NETTUTAR decimal(18,6),
    	@KDVDAHIL varchar(5),
    	@Depolar_FID smallint,
    	@TOPLAMMIKTAR decimal(18,6),
    	@REFCARPAN decimal(18,6),
    	@SiparisDT_FID int,
    	@Siparis_FID int,
    	@MAMULBARKODU varchar(30),
    	@MAMULKODU varchar(30),
    	@FIREMIKTARI decimal(18,6),
    	@CARPANFIRESI decimal(18,6),
    	@URETIMREFERANSI decimal(18,6),
    	@BIRIMI varchar(10),
    	@RCTKODU varchar(30),
    	@RCTADI varchar(50),
    	@SONASAMA smallint,
    	@BIRIMFIRE decimal(18,6),
    	@FIREYUVARLA bit,
    	@EN decimal(18,6),
    	@BOY decimal(18,6),
    	@YUKSEKLIK decimal(18,6),
    	@AGIRLIK decimal(18,6),
    	@SECIM bit,
    	@HESAPADI varchar(75),
    	@SIPARISNO varchar(20),
    	@ISLEMKODU varchar(25),
    	@GRUBU varchar(20),
    	@TESLIMTARIHI datetime,
    	@SevkAdres_FID int,
    	@N_MAMUL bit,
    	@PARABIRIMI varchar(5),
    	@ONAY varchar(1),
    	@KdvDurumKodu varchar(20),
    	@OzelKod_FID int,
    	@RCTCARPANI decimal(18,6),
    	@ONGORULENURT decimal(18,6),
    	@URETIMFARKI decimal(18,6),
    	@RCTMIKTARI decimal(18,6),
    	@ASAMADURUMU varchar(30),
    	@UretimSureci_FID int,
    	@GirisStokFisi_FID int,
    	@CikisStokFisi_FID int,
    	@UretimBandi_FID int,
    	@DurumKodu varchar(25),
    	@GERCEKLESENURT decimal(18,6),
    	@LotOlcusu decimal(18,6),
    	@LotAdedi int,
    	@Kalite varchar(30),
    	@DEGER1GOSTER bit,
    	@DEGER2GOSTER bit,
    	@DEGER3GOSTER bit,
    	@DEGER4GOSTER bit,
    	@DEGER1ISIM varchar(30),
    	@DEGER2ISIM varchar(30),
    	@DEGER3ISIM varchar(30),
    	@DEGER4ISIM varchar(30),
    	@Sure int,
    	@AsamaSira int,
    	@UretimRct_FID int,
    	@FASONMIKTARI decimal(18,6)
    AS
    BEGIN
    	SET NOCOUNT ON;
    	UPDATE [dbo].[__URETIM] with (readpast) SET
    	[PARTINO] = @PARTINO,
    	[URETIMTARIHI] = @URETIMTARIHI,
    	[ACIKLAMA] = @ACIKLAMA,
    	[OZELKOD] = @OZELKOD,
    	[StokKart_FID] = @StokKart_FID,
    	[MAMULADI] = @MAMULADI,
    	[URETIMMIKTARI] = @URETIMMIKTARI,
    	[BIRIMFIYATI] = @BIRIMFIYATI,
    	[TOPLAM] = @TOPLAM,
    	[MASRAF] = @MASRAF,
    	[KDV] = @KDV,
    	[NETTUTAR] = @NETTUTAR,
    	[KDVDAHIL] = @KDVDAHIL,
    	[Depolar_FID] = @Depolar_FID,
    	[TOPLAMMIKTAR] = @TOPLAMMIKTAR,
    	[REFCARPAN] = @REFCARPAN,
    	[SiparisDT_FID] = @SiparisDT_FID,
    	[Siparis_FID] = @Siparis_FID,
    	[MAMULBARKODU] = @MAMULBARKODU,
    	[MAMULKODU] = @MAMULKODU,
    	[FIREMIKTARI] = @FIREMIKTARI,
    	[CARPANFIRESI] = @CARPANFIRESI,
    	[URETIMREFERANSI] = @URETIMREFERANSI,
    	[BIRIMI] = @BIRIMI,
    	[RCTKODU] = @RCTKODU,
    	[RCTADI] = @RCTADI,
    	[SONASAMA] = @SONASAMA,
    	[BIRIMFIRE] = @BIRIMFIRE,
    	[FIREYUVARLA] = @FIREYUVARLA,
    	[EN] = @EN,
    	[BOY] = @BOY,
    	[YUKSEKLIK] = @YUKSEKLIK,
    	[AGIRLIK] = @AGIRLIK,
    	[SECIM] = @SECIM,
    	[HESAPADI] = @HESAPADI,
    	[SIPARISNO] = @SIPARISNO,
    	[ISLEMKODU] = @ISLEMKODU,
    	[GRUBU] = @GRUBU,
    	[TESLIMTARIHI] = @TESLIMTARIHI,
    	[SevkAdres_FID] = @SevkAdres_FID,
    	[N_MAMUL] = @N_MAMUL,
    	[PARABIRIMI] = @PARABIRIMI,
    	[ONAY] = @ONAY,
    	[KdvDurumKodu] = @KdvDurumKodu,
    	[OzelKod_FID] = @OzelKod_FID,
    	[RCTCARPANI] = @RCTCARPANI,
    	[ONGORULENURT] = @ONGORULENURT,
    	[URETIMFARKI] = @URETIMFARKI,
    	[RCTMIKTARI] = @RCTMIKTARI,
    	[ASAMADURUMU] = @ASAMADURUMU,
    	[UretimSureci_FID] = @UretimSureci_FID,
    	[GirisStokFisi_FID] = @GirisStokFisi_FID,
    	[CikisStokFisi_FID] = @CikisStokFisi_FID,
    	[UretimBandi_FID] = @UretimBandi_FID,
    	[DurumKodu] = @DurumKodu,
    	[GERCEKLESENURT] = @GERCEKLESENURT,
    	[LotOlcusu] = @LotOlcusu,
    	[LotAdedi] = @LotAdedi,
    	[Kalite] = @Kalite,
    	[DEGER1GOSTER] = @DEGER1GOSTER,
    	[DEGER2GOSTER] = @DEGER2GOSTER,
    	[DEGER3GOSTER] = @DEGER3GOSTER,
    	[DEGER4GOSTER] = @DEGER4GOSTER,
    	[DEGER1ISIM] = @DEGER1ISIM,
    	[DEGER2ISIM] = @DEGER2ISIM,
    	[DEGER3ISIM] = @DEGER3ISIM,
    	[DEGER4ISIM] = @DEGER4ISIM,
    	[Sure] = @Sure,
    	[AsamaSira] = @AsamaSira,
    	[UretimRct_FID] = @UretimRct_FID,
    	[FASONMIKTARI] = @FASONMIKTARI
    	WHERE ([Uretim_ID] = @Uretim_ID)
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimUpdate.md`</small>
