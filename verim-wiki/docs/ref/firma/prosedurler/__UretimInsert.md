# __UretimInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __URETIM emri ekler (tüm kolonlar parametre).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@PARTINO` | varchar(20) |  |
| 2 | `@URETIMTARIHI` | datetime |  |
| 3 | `@ACIKLAMA` | varchar(250) |  |
| 4 | `@OZELKOD` | varchar(20) |  |
| 5 | `@StokKart_FID` | int |  |
| 6 | `@MAMULADI` | varchar(100) |  |
| 7 | `@URETIMMIKTARI` | decimal(18,6) |  |
| 8 | `@BIRIMFIYATI` | decimal(18,6) |  |
| 9 | `@TOPLAM` | decimal(18,6) |  |
| 10 | `@MASRAF` | decimal(18,6) |  |
| 11 | `@KDV` | decimal(18,6) |  |
| 12 | `@NETTUTAR` | decimal(18,6) |  |
| 13 | `@KDVDAHIL` | varchar(5) |  |
| 14 | `@Depolar_FID` | smallint |  |
| 15 | `@TOPLAMMIKTAR` | decimal(18,6) |  |
| 16 | `@REFCARPAN` | decimal(18,6) |  |
| 17 | `@SiparisDT_FID` | int |  |
| 18 | `@Siparis_FID` | int |  |
| 19 | `@MAMULBARKODU` | varchar(30) |  |
| 20 | `@MAMULKODU` | varchar(30) |  |
| 21 | `@FIREMIKTARI` | decimal(18,6) |  |
| 22 | `@CARPANFIRESI` | decimal(18,6) |  |
| 23 | `@URETIMREFERANSI` | decimal(18,6) |  |
| 24 | `@BIRIMI` | varchar(10) |  |
| 25 | `@RCTKODU` | varchar(30) |  |
| 26 | `@RCTADI` | varchar(50) |  |
| 27 | `@SONASAMA` | smallint |  |
| 28 | `@BIRIMFIRE` | decimal(18,6) |  |
| 29 | `@FIREYUVARLA` | bit |  |
| 30 | `@EN` | decimal(18,6) |  |
| 31 | `@BOY` | decimal(18,6) |  |
| 32 | `@YUKSEKLIK` | decimal(18,6) |  |
| 33 | `@AGIRLIK` | decimal(18,6) |  |
| 34 | `@SECIM` | bit |  |
| 35 | `@HESAPADI` | varchar(75) |  |
| 36 | `@SIPARISNO` | varchar(20) |  |
| 37 | `@ISLEMKODU` | varchar(25) |  |
| 38 | `@GRUBU` | varchar(20) |  |
| 39 | `@TESLIMTARIHI` | datetime |  |
| 40 | `@SevkAdres_FID` | int |  |
| 41 | `@N_MAMUL` | bit |  |
| 42 | `@PARABIRIMI` | varchar(5) |  |
| 43 | `@ONAY` | varchar(1) |  |
| 44 | `@KdvDurumKodu` | varchar(20) |  |
| 45 | `@OzelKod_FID` | int |  |
| 46 | `@RCTCARPANI` | decimal(18,6) |  |
| 47 | `@ONGORULENURT` | decimal(18,6) |  |
| 48 | `@URETIMFARKI` | decimal(18,6) |  |
| 49 | `@RCTMIKTARI` | decimal(18,6) |  |
| 50 | `@ASAMADURUMU` | varchar(30) |  |
| 51 | `@UretimSureci_FID` | int |  |
| 52 | `@GirisStokFisi_FID` | int |  |
| 53 | `@CikisStokFisi_FID` | int |  |
| 54 | `@UretimBandi_FID` | int |  |
| 55 | `@DurumKodu` | varchar(25) |  |
| 56 | `@GERCEKLESENURT` | decimal(18,6) |  |
| 57 | `@LotOlcusu` | decimal(18,6) |  |
| 58 | `@LotAdedi` | int |  |
| 59 | `@Kalite` | varchar(30) |  |
| 60 | `@DEGER1GOSTER` | bit |  |
| 61 | `@DEGER2GOSTER` | bit |  |
| 62 | `@DEGER3GOSTER` | bit |  |
| 63 | `@DEGER4GOSTER` | bit |  |
| 64 | `@DEGER1ISIM` | varchar(30) |  |
| 65 | `@DEGER2ISIM` | varchar(30) |  |
| 66 | `@DEGER3ISIM` | varchar(30) |  |
| 67 | `@DEGER4ISIM` | varchar(30) |  |
| 68 | `@Sure` | int |  |
| 69 | `@AsamaSira` | int |  |
| 70 | `@UretimRct_FID` | int |  |
| 71 | `@FASONMIKTARI` | decimal(18,6) |  |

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 6f497550e9)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__UretimInsert]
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
    	INSERT INTO [dbo].[__URETIM] ([PARTINO],  [URETIMTARIHI],  [ACIKLAMA],  [OZELKOD],  [StokKart_FID],  [MAMULADI],  [URETIMMIKTARI],  [BIRIMFIYATI],  [TOPLAM],  [MASRAF],  [KDV],  [NETTUTAR],  [KDVDAHIL],  [Depolar_FID],  [TOPLAMMIKTAR],  [REFCARPAN],  [SiparisDT_FID],  [Siparis_FID],  [MAMULBARKODU],  [MAMULKODU],  [FIREMIKTARI],  [CARPANFIRESI],  [URETIMREFERANSI],  [BIRIMI],  [RCTKODU],  [RCTADI],  [SONASAMA],  [BIRIMFIRE],  [FIREYUVARLA],  [EN],  [BOY],  [YUKSEKLIK],  [AGIRLIK],  [SECIM],  [HESAPADI],  [SIPARISNO],  [ISLEMKODU],  [GRUBU],  [TESLIMTARIHI],  [SevkAdres_FID],  [N_MAMUL],  [PARABIRIMI],  [ONAY],  [KdvDurumKodu],  [OzelKod_FID],  [RCTCARPANI],  [ONGORULENURT],  [URETIMFARKI],  [RCTMIKTARI],  [ASAMADURUMU],  [UretimSureci_FID],  [GirisStokFisi_FID],  [CikisStokFisi_FID],  [UretimBandi_FID],  [DurumKodu],  [GERCEKLESENURT],  [LotOlcusu],  [LotAdedi],  [Kalite],  [DEGER1GOSTER],  [DEGER2GOSTER],  [DEGER3GOSTER],  [DEGER4GOSTER],  [DEGER1ISIM],  [DEGER2ISIM],  [DEGER3ISIM],  [DEGER4ISIM],  [Sure],  [AsamaSira],  [UretimRct_FID],  [FASONMIKTARI]) VALUES (@PARTINO, @URETIMTARIHI, @ACIKLAMA, @OZELKOD, @StokKart_FID, @MAMULADI, @URETIMMIKTARI, @BIRIMFIYATI, @TOPLAM, @MASRAF, @KDV, @NETTUTAR, @KDVDAHIL, @Depolar_FID, @TOPLAMMIKTAR, @REFCARPAN, @SiparisDT_FID, @Siparis_FID, @MAMULBARKODU, @MAMULKODU, @FIREMIKTARI, @CARPANFIRESI, @URETIMREFERANSI, @BIRIMI, @RCTKODU, @RCTADI, @SONASAMA, @BIRIMFIRE, @FIREYUVARLA, @EN, @BOY, @YUKSEKLIK, @AGIRLIK, @SECIM, @HESAPADI, @SIPARISNO, @ISLEMKODU, @GRUBU, @TESLIMTARIHI, @SevkAdres_FID, @N_MAMUL, @PARABIRIMI, @ONAY, @KdvDurumKodu, @OzelKod_FID, @RCTCARPANI, @ONGORULENURT, @URETIMFARKI, @RCTMIKTARI, @ASAMADURUMU, @UretimSureci_FID, @GirisStokFisi_FID, @CikisStokFisi_FID, @UretimBandi_FID, @DurumKodu, @GERCEKLESENURT, @LotOlcusu, @LotAdedi, @Kalite, @DEGER1GOSTER, @DEGER2GOSTER, @DEGER3GOSTER, @DEGER4GOSTER, @DEGER1ISIM, @DEGER2ISIM, @DEGER3ISIM, @DEGER4ISIM, @Sure, @AsamaSira, @UretimRct_FID, @FASONMIKTARI);
    	SELECT SCOPE_IDENTITY();
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimInsert.md`</small>
