# __IrsaliyeUpdate

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> IRSALIYE başlığını tüm kolonlarıyla günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@firstChar` | nvarchar(30) |  |
| 2 | `@IrsaliyeID` | int |  |
| 3 | `@Fatura_FID` | int |  |
| 4 | `@CariKart_FID` | int |  |
| 5 | `@Plasiyer_FID` | int |  |
| 6 | `@Fason_FID` | int |  |
| 7 | `@SevkAdres_FID` | int |  |
| 8 | `@IRSALIYENO` | varchar(20) |  |
| 9 | `@TARIH` | datetime |  |
| 10 | `@DONEM` | varchar(10) |  |
| 11 | `@HESAPKODU` | varchar(20) |  |
| 12 | `@BELGENO` | varchar(20) |  |
| 13 | `@OZELKOD` | varchar(20) |  |
| 14 | `@KDV` | decimal(18,6) |  |
| 15 | `@ACIKLAMA` | varchar(100) |  |
| 16 | `@MASRAF` | decimal(18,6) |  |
| 17 | `@INDIRIM` | decimal(18,6) |  |
| 18 | `@TOPLAM` | decimal(18,6) |  |
| 19 | `@NETBORC` | decimal(18,6) |  |
| 20 | `@NETALACAK` | decimal(18,6) |  |
| 21 | `@PARABIRIMI` | varchar(5) |  |
| 22 | `@ISLEMKURU` | decimal(18,6) |  |
| 23 | `@CARIKURU` | decimal(18,6) |  |
| 24 | `@TLBORC` | decimal(18,6) |  |
| 25 | `@TLALACAK` | decimal(18,6) |  |
| 26 | `@DOVIZBORC` | decimal(18,6) |  |
| 27 | `@DOVIZALACAK` | decimal(18,6) |  |
| 28 | `@KDVDAHIL` | varchar(5) |  |
| 29 | `@CARIDOVIZI` | varchar(5) |  |
| 30 | `@DRM` | varchar(2) |  |
| 31 | `@TEVKIFAT_KDVSI` | decimal(18,6) |  |
| 32 | `@TEVKIFAT` | bit |  |
| 33 | `@ISLEMTIPI` | varchar(25) |  |
| 34 | `@HESAPADI` | varchar(75) |  |
| 35 | `@SAAT` | time |  |
| 36 | `@SATICI` | varchar(30) |  |
| 37 | `@ACIKLAMA2` | varchar(50) |  |
| 38 | `@ACIKLAMA3` | varchar(50) |  |
| 39 | `@ACIKLAMA4` | varchar(50) |  |
| 40 | `@OTV` | decimal(18,6) |  |
| 41 | `@SEVKTARIHI` | datetime |  |
| 42 | `@Depolar_FID` | smallint |  |
| 43 | `@VADESI` | datetime |  |
| 44 | `@HAREKETTURU` | smallint |  |
| 45 | `@ISLEMKODU` | varchar(25) |  |
| 46 | `@DONEMNO` | varchar(10) |  |
| 47 | `@ONAY` | varchar(1) |  |
| 48 | `@KdvDurumKodu` | varchar(20) |  |
| 49 | `@OzelKod_FID` | int |  |
| 50 | `@ToplamMiktar` | decimal(18,6) |  |
| 51 | `@ToplamReferansMiktar` | decimal(18,6) |  |
| 52 | `@GC_Tipi` | smallint |  |
| 53 | `@Upt_Flg` | smallint |  |
| 54 | `@SECIM` | bit |  |
| 55 | `@Sube_FID` | int |  |
| 56 | `@DipIsktOrani` | decimal(18,6) |  |
| 57 | `@Tevk_Payi` | decimal(18,6) |  |
| 58 | `@Tevk_Paydasi` | decimal(18,6) |  |
| 59 | `@ARATOPLAM` | decimal(18,6) |  |
| 60 | `@EkVergiler` | decimal(18,6) |  |
| 61 | `@Borc` | decimal(18,6) |  |
| 62 | `@Alacak` | decimal(18,6) |  |
| 63 | `@TevkifatKodu` | varchar(10) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Alacak, BELGENO, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DRM, Depolar_FID, DipIsktOrani, EkVergiler, Fason_FID, Fatura_FID, GC_Tipi, HAREKETTURU, HESAPADI, HESAPKODU, INDIRIM, IRSALIYENO, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KDV, KDVDAHIL, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, ONAY, OTV, OZELKOD, OzelKod_FID` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 8a5d998b23)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__IrsaliyeUpdate]
    	@firstChar nvarchar(30), -- aranacak seri numaras�n�n ilk harfi	(BELGESERINO)
    	@IrsaliyeID int,
    	@Fatura_FID int,
    	@CariKart_FID int,
    	@Plasiyer_FID int,
    	@Fason_FID int,
    	@SevkAdres_FID int,
    	@IRSALIYENO varchar(20),
    	@TARIH datetime,
    	@DONEM varchar(10),
    	@HESAPKODU varchar(20),
    	@BELGENO varchar(20),
    	@OZELKOD varchar(20),
    	@KDV decimal(18,6),
    	@ACIKLAMA varchar(100),
    	@MASRAF decimal(18,6),
    	@INDIRIM decimal(18,6),
    	@TOPLAM decimal(18,6),
    	@NETBORC decimal(18,6),
    	@NETALACAK decimal(18,6),
    	@PARABIRIMI varchar(5),
    	@ISLEMKURU decimal(18,6),
    	@CARIKURU decimal(18,6),
    	@TLBORC decimal(18,6),
    	@TLALACAK decimal(18,6),
    	@DOVIZBORC decimal(18,6),
    	@DOVIZALACAK decimal(18,6),
    	@KDVDAHIL varchar(5),
    	@CARIDOVIZI varchar(5),
    	@DRM varchar(2),
    	@TEVKIFAT_KDVSI decimal(18,6),
    	@TEVKIFAT bit,
    	@ISLEMTIPI varchar(25),
    	@HESAPADI varchar(75),
    	@SAAT time,
    	@SATICI varchar(30),
    	@ACIKLAMA2 varchar(50),
    	@ACIKLAMA3 varchar(50),
    	@ACIKLAMA4 varchar(50),
    	@OTV decimal(18,6),
    	@SEVKTARIHI datetime,
    	@Depolar_FID smallint,
    	@VADESI datetime,
    	@HAREKETTURU smallint,
    	@ISLEMKODU varchar(25),
    	@DONEMNO varchar(10),
    	@ONAY varchar(1),
    	@KdvDurumKodu varchar(20),
    	@OzelKod_FID int,
    	@ToplamMiktar decimal(18,6),
    	@ToplamReferansMiktar decimal(18,6),
    	@GC_Tipi smallint,
    	@Upt_Flg smallint,
    	@SECIM bit,
    	@Sube_FID int,
    	@DipIsktOrani decimal(18,6),
    	@Tevk_Payi decimal(18,6),
    	@Tevk_Paydasi decimal(18,6),
    	@ARATOPLAM decimal(18,6),
    	@EkVergiler decimal(18,6),
    	@Borc decimal(18,6),
    	@Alacak decimal(18,6),
    	@TevkifatKodu varchar(10)
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	IF(@IRSALIYENO IS NULL)
    	BEGIN
    		SET @IRSALIYENO = (SELECT IRSALIYENO FROM IRSALIYE WHERE Fatura_FID = @Fatura_FID)
    	END
    
    	UPDATE [dbo].[IRSALIYE] SET
    		Fatura_FID = @Fatura_FID,
    		CariKart_FID = @CariKart_FID,
    		Plasiyer_FID = @Plasiyer_FID,
    		Fason_FID = @Fason_FID,
    		SevkAdres_FID = @SevkAdres_FID,
    		IRSALIYENO = @IRSALIYENO,
    		TARIH = @TARIH,
    		DONEM = @DONEM,
    		HESAPKODU = @HESAPKODU,
    		BELGENO = @BELGENO,
    		OZELKOD = @OZELKOD,
    		KDV = @KDV,
    		ACIKLAMA = @ACIKLAMA,
    		MASRAF = @MASRAF,
    		INDIRIM = @INDIRIM,
    		TOPLAM = @TOPLAM,
    		NETBORC = @NETBORC,
    		NETALACAK = @NETALACAK,
    		PARABIRIMI = @PARABIRIMI,
    		ISLEMKURU = @ISLEMKURU,
    		CARIKURU = @CARIKURU,
    		TLBORC = @TLBORC,
    		TLALACAK = @TLALACAK,
    		DOVIZBORC = @DOVIZBORC,
    		DOVIZALACAK = @DOVIZALACAK,
    		KDVDAHIL = @KDVDAHIL,
    		CARIDOVIZI = @CARIDOVIZI,
    		DRM = @DRM,
    		TEVKIFAT_KDVSI = @TEVKIFAT_KDVSI,
    		TEVKIFAT = @TEVKIFAT,
    		ISLEMTIPI = @ISLEMTIPI,
    		HESAPADI = @HESAPADI,
    		SAAT = @SAAT,
    		SATICI = @SATICI,
    		ACIKLAMA2 = @ACIKLAMA2,
    		ACIKLAMA3 = @ACIKLAMA3,
    		ACIKLAMA4 = @ACIKLAMA4,
    		OTV = @OTV,
    		SEVKTARIHI = @SEVKTARIHI,
    		Depolar_FID = @Depolar_FID,
    		VADESI = @VADESI,
    		HAREKETTURU = @HAREKETTURU,
    		ISLEMKODU = @ISLEMKODU,
    		DONEMNO = @DONEMNO,
    		ONAY = @ONAY,
    		KdvDurumKodu = @KdvDurumKodu,
    		OzelKod_FID = @OzelKod_FID,
    		ToplamMiktar = @ToplamMiktar,
    		ToplamReferansMiktar = @ToplamReferansMiktar,
    		GC_Tipi = @GC_Tipi,
    		Upt_Flg = @Upt_Flg,
    		SECIM = @SECIM,
    		Sube_FID = @Sube_FID,
    		DipIsktOrani = @DipIsktOrani,
    		Tevk_Payi = @Tevk_Payi,
    		Tevk_Paydasi = @Tevk_Paydasi,
    		ARATOPLAM = @ARATOPLAM,
    		EkVergiler = @EkVergiler,
    		Borc = @Borc,
    		Alacak = @Alacak,
    		TevkifatKodu = @TevkifatKodu
    	WHERE Irsaliye_ID = @IrsaliyeID
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__IrsaliyeUpdate.md`</small>
