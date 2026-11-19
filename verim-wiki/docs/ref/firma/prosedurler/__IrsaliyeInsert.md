# __IrsaliyeInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> IRSALIYE başlığını tüm kolonlarıyla ekler; numara verilmemişse __SonSeriNoGetir ile üretir, yeni ID'yi döndürür. İki sürüm (restoran/mezbaha farklı).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@firstChar` | nvarchar(30) |  |
| 2 | `@Fatura_FID` | int |  |
| 3 | `@CariKart_FID` | int |  |
| 4 | `@Plasiyer_FID` | int |  |
| 5 | `@Fason_FID` | int |  |
| 6 | `@SevkAdres_FID` | int |  |
| 7 | `@IRSALIYENO` | varchar(20) |  |
| 8 | `@TARIH` | datetime |  |
| 9 | `@DONEM` | varchar(10) |  |
| 10 | `@HESAPKODU` | varchar(20) |  |
| 11 | `@BELGENO` | varchar(20) |  |
| 12 | `@OZELKOD` | varchar(20) |  |
| 13 | `@KDV` | decimal(18,6) |  |
| 14 | `@ACIKLAMA` | varchar(100) |  |
| 15 | `@MASRAF` | decimal(18,6) |  |
| 16 | `@INDIRIM` | decimal(18,6) |  |
| 17 | `@TOPLAM` | decimal(18,6) |  |
| 18 | `@NETBORC` | decimal(18,6) |  |
| 19 | `@NETALACAK` | decimal(18,6) |  |
| 20 | `@PARABIRIMI` | varchar(5) |  |
| 21 | `@ISLEMKURU` | decimal(18,6) |  |
| 22 | `@CARIKURU` | decimal(18,6) |  |
| 23 | `@TLBORC` | decimal(18,6) |  |
| 24 | `@TLALACAK` | decimal(18,6) |  |
| 25 | `@DOVIZBORC` | decimal(18,6) |  |
| 26 | `@DOVIZALACAK` | decimal(18,6) |  |
| 27 | `@KDVDAHIL` | varchar(5) |  |
| 28 | `@CARIDOVIZI` | varchar(5) |  |
| 29 | `@DRM` | varchar(2) |  |
| 30 | `@TEVKIFAT_KDVSI` | decimal(18,6) |  |
| 31 | `@TEVKIFAT` | bit |  |
| 32 | `@ISLEMTIPI` | varchar(25) |  |
| 33 | `@HESAPADI` | varchar(75) |  |
| 34 | `@SAAT` | time |  |
| 35 | `@SATICI` | varchar(30) |  |
| 36 | `@ACIKLAMA2` | varchar(50) |  |
| 37 | `@ACIKLAMA3` | varchar(50) |  |
| 38 | `@ACIKLAMA4` | varchar(50) |  |
| 39 | `@OTV` | decimal(18,6) |  |
| 40 | `@SEVKTARIHI` | datetime |  |
| 41 | `@Depolar_FID` | smallint |  |
| 42 | `@VADESI` | datetime |  |
| 43 | `@HAREKETTURU` | smallint |  |
| 44 | `@ISLEMKODU` | varchar(25) |  |
| 45 | `@DONEMNO` | varchar(10) |  |
| 46 | `@ONAY` | varchar(1) |  |
| 47 | `@KdvDurumKodu` | varchar(20) |  |
| 48 | `@OzelKod_FID` | int |  |
| 49 | `@ToplamMiktar` | decimal(18,6) |  |
| 50 | `@ToplamReferansMiktar` | decimal(18,6) |  |
| 51 | `@GC_Tipi` | smallint |  |
| 52 | `@Upt_Flg` | smallint |  |
| 53 | `@SECIM` | bit |  |
| 54 | `@Sube_FID` | int |  |
| 55 | `@DipIsktOrani` | decimal(18,6) |  |
| 56 | `@Tevk_Payi` | decimal(18,6) |  |
| 57 | `@Tevk_Paydasi` | decimal(18,6) |  |
| 58 | `@ARATOPLAM` | decimal(18,6) |  |
| 59 | `@EkVergiler` | decimal(18,6) |  |
| 60 | `@Borc` | decimal(18,6) |  |
| 61 | `@Alacak` | decimal(18,6) |  |
| 62 | `@TevkifatKodu` | varchar(10) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Alacak, BELGENO, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DRM, Depolar_FID, DipIsktOrani, EkVergiler, Fason_FID, Fatura_FID, GC_Tipi, HAREKETTURU, HESAPADI, HESAPKODU, INDIRIM, IRSALIYENO, ISLEMKODU, ISLEMKURU, ISLEMTIPI, Irsaliye_UUID, KDV, KDVDAHIL, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, ONAY, OTV, OZELKOD` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | B | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | B | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | B | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Topt·V8, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash fd53e5a23e)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__IrsaliyeInsert]
    	@firstChar nvarchar(30), -- aranacak seri numaras�n�n ilk harfi	(BELGESERINO)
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
    		IF @firstChar IS NULL
    		BEGIN
    		SET @firstChar = 'YOK'
    		END
    
    		DECLARE @INo VARCHAR(20)
    		EXEC [dbo].[__SonSeriNoGetir]
    		@tabloAdi = 'IRSALIYE',
    		@alanAdi = 'IRSALIYENO',
    		@firstChar = @firstChar,
    		@IslemKodu = @IslemKodu,
    		@sonSeriNo = @INo OUTPUT
    
    		SET @IRSALIYENO = @INo
    	END
    
    	INSERT INTO [dbo].[IRSALIYE] (Fatura_FID,  CariKart_FID,  Plasiyer_FID,  Fason_FID,  SevkAdres_FID,  IRSALIYENO,  TARIH,  DONEM,  HESAPKODU,  BELGENO,  OZELKOD,  KDV,  ACIKLAMA,  MASRAF,  INDIRIM,  TOPLAM,  NETBORC,  NETALACAK,  PARABIRIMI,  ISLEMKURU,  CARIKURU,  TLBORC,  TLALACAK,  DOVIZBORC,  DOVIZALACAK,  KDVDAHIL,  CARIDOVIZI,  DRM,  TEVKIFAT_KDVSI,  TEVKIFAT,  ISLEMTIPI,  HESAPADI,  SAAT,  SATICI,  ACIKLAMA2,  ACIKLAMA3,  ACIKLAMA4,  OTV,  SEVKTARIHI,  Depolar_FID,  VADESI,  HAREKETTURU,  ISLEMKODU,  DONEMNO,  ONAY,  KdvDurumKodu,  OzelKod_FID,  ToplamMiktar,  ToplamReferansMiktar,  GC_Tipi,  Upt_Flg,  SECIM,  Sube_FID,  DipIsktOrani,  Tevk_Payi,  Tevk_Paydasi,  ARATOPLAM,  EkVergiler,  Borc,  Alacak,  TevkifatKodu)
    	VALUES (@Fatura_FID, @CariKart_FID, @Plasiyer_FID, @Fason_FID, @SevkAdres_FID, @IRSALIYENO, @TARIH, @DONEM, @HESAPKODU, @BELGENO, @OZELKOD, @KDV, @ACIKLAMA, @MASRAF, @INDIRIM, @TOPLAM, @NETBORC, @NETALACAK, @PARABIRIMI, @ISLEMKURU, @CARIKURU, @TLBORC, @TLALACAK, @DOVIZBORC, @DOVIZALACAK, @KDVDAHIL, @CARIDOVIZI, @DRM, @TEVKIFAT_KDVSI, @TEVKIFAT, @ISLEMTIPI, @HESAPADI, @SAAT, @SATICI, @ACIKLAMA2, @ACIKLAMA3, @ACIKLAMA4, @OTV, @SEVKTARIHI, @Depolar_FID, @VADESI, @HAREKETTURU, @ISLEMKODU, @DONEMNO, @ONAY, @KdvDurumKodu, @OzelKod_FID, @ToplamMiktar, @ToplamReferansMiktar, @GC_Tipi, @Upt_Flg, @SECIM, @Sube_FID, @DipIsktOrani, @Tevk_Payi, @Tevk_Paydasi, @ARATOPLAM, @EkVergiler, @Borc, @Alacak, @TevkifatKodu)
    	SELECT SCOPE_IDENTITY()
    END
    
    ````

??? note "Sürüm B — Rest·Altın, Mezb·V3, eTic·Adım  (hash 5e8f7bf6d5)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__IrsaliyeInsert]
    	@firstChar nvarchar(30), -- aranacak seri numaras�n�n ilk harfi	(BELGESERINO)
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
    		IF @firstChar IS NULL
    		BEGIN
    		SET @firstChar = 'YOK'
    		END
    
    		DECLARE @INo VARCHAR(20)
    		EXEC [dbo].[__SonSeriNoGetir]
    		@tabloAdi = 'IRSALIYE',
    		@alanAdi = 'IRSALIYENO',
    		@firstChar = @firstChar,
    		@IslemKodu = @IslemKodu,
    		@sonSeriNo = @INo OUTPUT
    
    		SET @IRSALIYENO = @INo
    	END
    
    	INSERT INTO [dbo].[IRSALIYE] (Fatura_FID,  CariKart_FID,  Plasiyer_FID,  Fason_FID,  SevkAdres_FID,  IRSALIYENO,  TARIH,  DONEM,  HESAPKODU,  BELGENO,  OZELKOD,  KDV,  ACIKLAMA,  MASRAF,  INDIRIM,  TOPLAM,  NETBORC,  NETALACAK,  PARABIRIMI,  ISLEMKURU,  CARIKURU,  TLBORC,  TLALACAK,  DOVIZBORC,  DOVIZALACAK,  KDVDAHIL,  CARIDOVIZI,  DRM,  TEVKIFAT_KDVSI,  TEVKIFAT,  ISLEMTIPI,  HESAPADI,  SAAT,  SATICI,  ACIKLAMA2,  ACIKLAMA3,  ACIKLAMA4,  OTV,  SEVKTARIHI,  Depolar_FID,  VADESI,  HAREKETTURU,  ISLEMKODU,  DONEMNO,  ONAY,  KdvDurumKodu,  OzelKod_FID,  ToplamMiktar,  ToplamReferansMiktar,  GC_Tipi,  Upt_Flg,  SECIM,  Sube_FID,  DipIsktOrani,  Tevk_Payi,  Tevk_Paydasi,  ARATOPLAM,  EkVergiler,  Borc,  Alacak,  TevkifatKodu, Irsaliye_UUID)
    	VALUES (@Fatura_FID, @CariKart_FID, @Plasiyer_FID, @Fason_FID, @SevkAdres_FID, @IRSALIYENO, @TARIH, @DONEM, @HESAPKODU, @BELGENO, @OZELKOD, @KDV, @ACIKLAMA, @MASRAF, @INDIRIM, @TOPLAM, @NETBORC, @NETALACAK, @PARABIRIMI, @ISLEMKURU, @CARIKURU, @TLBORC, @TLALACAK, @DOVIZBORC, @DOVIZALACAK, @KDVDAHIL, @CARIDOVIZI, @DRM, @TEVKIFAT_KDVSI, @TEVKIFAT, @ISLEMTIPI, @HESAPADI, @SAAT, @SATICI, @ACIKLAMA2, @ACIKLAMA3, @ACIKLAMA4, @OTV, @SEVKTARIHI, @Depolar_FID, @VADESI, @HAREKETTURU, @ISLEMKODU, @DONEMNO, @ONAY, @KdvDurumKodu, @OzelKod_FID, @ToplamMiktar, @ToplamReferansMiktar, @GC_Tipi, @Upt_Flg, @SECIM, @Sube_FID, @DipIsktOrani, @Tevk_Payi, @Tevk_Paydasi, @ARATOPLAM, @EkVergiler, @Borc, @Alacak, @TevkifatKodu, NEWID())
    	SELECT SCOPE_IDENTITY()
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__IrsaliyeInsert.md`</small>
