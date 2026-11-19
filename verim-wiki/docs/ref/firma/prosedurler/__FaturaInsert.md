# __FaturaInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> FATURA'ya tek bir başlık kaydı ekleyen ince sarmalayıcı SP; tüm kolonları parametre olarak alır ve yeni Fatura_ID'yi döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@firstChar` | nvarchar(30) |  |
| 2 | `@SevkAdres_FID` | int |  |
| 3 | `@PerFatura_FID` | int |  |
| 4 | `@Plasiyer_FID` | int |  |
| 5 | `@CariKart_FID` | int |  |
| 6 | `@FATURANO` | varchar(20) |  |
| 7 | `@ISLEMTIPI` | varchar(25) |  |
| 8 | `@TARIH` | datetime |  |
| 9 | `@DONEM` | varchar(10) |  |
| 10 | `@HESAPKODU` | varchar(20) |  |
| 11 | `@BELGESERI` | varchar(5) |  |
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
| 30 | `@KAPATMA` | varchar(20) |  |
| 31 | `@VADESI` | datetime |  |
| 32 | `@KAPATMANO` | smallint |  |
| 33 | `@SAAT` | time |  |
| 34 | `@YAZDIRMA` | smallint |  |
| 35 | `@SEVKTARIHI` | datetime |  |
| 36 | `@SATICI` | varchar(30) |  |
| 37 | `@ACIKLAMA2` | varchar(50) |  |
| 38 | `@ACIKLAMA3` | varchar(50) |  |
| 39 | `@ACIKLAMA4` | varchar(50) |  |
| 40 | `@FATURAMALIYETI` | decimal(18,6) |  |
| 41 | `@ARATOPLAM` | decimal(18,6) |  |
| 42 | `@OTV` | decimal(18,6) |  |
| 43 | `@TEVKIFAT_KDVSI` | decimal(18,6) |  |
| 44 | `@TEVKIFAT` | bit |  |
| 45 | `@HESAPADI` | varchar(75) |  |
| 46 | `@Depolar_FID` | smallint |  |
| 47 | `@SATICIPRIMI` | decimal(18,6) |  |
| 48 | `@SECIM` | bit |  |
| 49 | `@ISLEMKODU` | varchar(25) |  |
| 50 | `@DONEMNO` | varchar(10) |  |
| 51 | `@STOPAJORANI` | decimal(18,6) |  |
| 52 | `@STOPAJ` | decimal(18,6) |  |
| 53 | `@SAYFA` | smallint |  |
| 54 | `@ONAY` | varchar(1) |  |
| 55 | `@KAPANMATRH` | datetime |  |
| 56 | `@KdvDurumKodu` | varchar(20) |  |
| 57 | `@OzelKod_FID` | int |  |
| 58 | `@ToplamMiktar` | decimal(18,6) |  |
| 59 | `@ToplamReferansMiktar` | decimal(18,6) |  |
| 60 | `@GC_Tipi` | smallint |  |
| 61 | `@FaturaAdres_FID` | int |  |
| 62 | `@Upt_Flg` | smallint |  |
| 63 | `@Iptal` | bit |  |
| 64 | `@BakiyeBorc` | decimal(18,6) |  |
| 65 | `@BakiyeAlacak` | decimal(18,6) |  |
| 66 | `@Rota` | varchar(30) |  |
| 67 | `@Muhasebe` | varchar(2) |  |
| 68 | `@Sube_FID` | int |  |
| 69 | `@DigerGider` | decimal(18,6) |  |
| 70 | `@FaizTarihi` | datetime |  |
| 71 | `@VadeUygula` | bit |  |
| 72 | `@KDVeksiTEVKIFAT` | decimal(18,6) |  |
| 73 | `@Tevk_Payi` | decimal(18,6) |  |
| 74 | `@Tevk_Paydasi` | decimal(18,6) |  |
| 75 | `@VFDekontisl_FID` | int |  |
| 76 | `@UUID` | varchar(50) |  |
| 77 | `@EFaturaNO` | varchar(20) |  |
| 78 | `@EFaturaDurumu` | varchar(40) |  |
| 79 | `@EFaturaAltDurumu` | varchar(100) |  |
| 80 | `@EFaturaGIBCode` | varchar(10) |  |
| 81 | `@VadeFarki` | decimal(18,6) |  |
| 82 | `@DipIsktOrani` | decimal(18,6) |  |
| 83 | `@KargoGideri` | decimal(18,6) |  |
| 84 | `@KomisyonOrani` | decimal(18,6) |  |
| 85 | `@KomisyonGideri` | decimal(18,6) |  |
| 86 | `@TevkifatKodu` | varchar(10) |  |
| 87 | `@EkVergiler` | decimal(18,6) |  |
| 88 | `@Borc` | decimal(18,6) |  |
| 89 | `@Alacak` | decimal(18,6) |  |
| 90 | `@EFaturaTipi` | varchar(20) |  |
| 91 | `@EFaturaTuru` | varchar(20) |  |
| 92 | `@EFaturaSenaryo` | varchar(10) |  |
| 93 | `@EFaturaDurumKodu` | varchar(10) |  |
| 94 | `@YeniIrsaliyeNO` | varchar(20) |  |
| 95 | `@EarsivEmailiGonderildi` | bit |  |
| 96 | `@FaturaLog_FID` | int |  |

## Açıklama

- Parametreler: `@firstChar` (seri öneki; NULL ise 'YOK') + FATURA'nın kolonları (`@SevkAdres_FID` … `@Rota` …).
- `__SonSeriNoGetir` ile bir sonraki FATURANO hesaplanır, ancak **kullanılmaz**: INSERT'te parametre olarak gelen `@FATURANO` yazılır.
- Dönüş: `SELECT SCOPE_IDENTITY()`.
- İş kuralı yok; yan etkileri FATURA trigger'larından gelir. Satırlar ayrıca `__FaturaDTInsert` / `__FaturaDTIslemleri` ile eklenir.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Alacak, BELGENO, BELGESERI, BakiyeAlacak, BakiyeBorc, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, DigerGider, DipIsktOrani, EFaturaAltDurumu, EFaturaDurumKodu, EFaturaDurumu, EFaturaGIBCode, EFaturaNO, EFaturaSenaryo, EFaturaTipi, EFaturaTuru, EarsivEmailiGonderildi, EkVergiler, FATURAMALIYETI, FATURANO, FaizTarihi, FaturaAdres_FID, FaturaLog_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash d8e5d36d1c)"

    ````sql
    CREATE PROCEDURE [dbo].[__FaturaInsert]
    
    	@firstChar nvarchar(30), -- aranacak seri numaras�n�n ilk harfi	(BELGESERINO)
    	@SevkAdres_FID int,
    	@PerFatura_FID int,
    	@Plasiyer_FID int,
    	@CariKart_FID int,
    	@FATURANO varchar (20),
    	@ISLEMTIPI varchar (25),
    	@TARIH datetime,
    	@DONEM varchar (10),
    	@HESAPKODU varchar (20),
    	@BELGESERI varchar (5),
    	@BELGENO varchar (20),
    	@OZELKOD varchar (20),
    	@KDV decimal (18,6),
    	@ACIKLAMA varchar (100),
    	@MASRAF decimal (18,6),
    	@INDIRIM decimal (18,6),
    	@TOPLAM decimal (18,6),
    	@NETBORC decimal (18,6),
    	@NETALACAK decimal (18,6),
    	@PARABIRIMI varchar (5),
    	@ISLEMKURU decimal (18,6),
    	@CARIKURU decimal (18,6),
    	@TLBORC decimal (18,6),
    	@TLALACAK decimal (18,6),
    	@DOVIZBORC decimal (18,6),
    	@DOVIZALACAK decimal (18,6),
    	@KDVDAHIL varchar (5),
    	@CARIDOVIZI varchar (5),
    	@KAPATMA varchar (20),
    	@VADESI datetime,
    	@KAPATMANO smallint,
    	@SAAT time,
    	@YAZDIRMA smallint,
    	@SEVKTARIHI datetime,
    	@SATICI varchar (30),
    	@ACIKLAMA2 varchar (50),
    	@ACIKLAMA3 varchar (50),
    	@ACIKLAMA4 varchar (50),
    	@FATURAMALIYETI decimal (18,6),
    	@ARATOPLAM decimal (18,6),
    	@OTV decimal (18,6),
    	@TEVKIFAT_KDVSI decimal (18,6),
    	@TEVKIFAT bit,
    	@HESAPADI varchar (75),
    	@Depolar_FID smallint,
    	@SATICIPRIMI decimal (18,6),
    	@SECIM bit,
    	@ISLEMKODU varchar (25),
    	@DONEMNO varchar (10),
    	@STOPAJORANI decimal (18,6),
    	@STOPAJ decimal (18,6),
    	@SAYFA smallint,
    	@ONAY varchar (1),
    	@KAPANMATRH datetime,
    	@KdvDurumKodu varchar (20),
    	@OzelKod_FID int,
    	@ToplamMiktar decimal (18,6),
    	@ToplamReferansMiktar decimal (18,6),
    	@GC_Tipi smallint,
    	@FaturaAdres_FID int,
    	@Upt_Flg smallint,
    	@Iptal bit,
    	@BakiyeBorc decimal (18,6),
    	@BakiyeAlacak decimal (18,6),
    	@Rota varchar (30),
    	@Muhasebe varchar (2),
    	@Sube_FID int,
    	@DigerGider decimal (18,6),
    	@FaizTarihi datetime,
    	@VadeUygula bit,
    	@KDVeksiTEVKIFAT decimal (18,6),
    	@Tevk_Payi decimal (18,6),
    	@Tevk_Paydasi decimal (18,6),
    	@VFDekontisl_FID int,
    	@UUID varchar (50),
    	@EFaturaNO varchar (20),
    	@EFaturaDurumu varchar (40),
    	@EFaturaAltDurumu varchar (100),
    	@EFaturaGIBCode varchar (10),
    	@VadeFarki decimal (18,6),
    	@DipIsktOrani decimal (18,6),
    	@KargoGideri decimal (18,6),
    	@KomisyonOrani decimal (18,6),
    	@KomisyonGideri decimal (18,6),
    	@TevkifatKodu varchar (10),
    	@EkVergiler decimal (18,6),
    	@Borc decimal (18,6),
    	@Alacak decimal (18,6),
    	@EFaturaTipi varchar (20),
    	@EFaturaTuru varchar (20),
    	@EFaturaSenaryo varchar (10),
    	@EFaturaDurumKodu varchar (10),
    	@YeniIrsaliyeNO varchar (20),
    	@EarsivEmailiGonderildi bit,
    	@FaturaLog_FID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE
    		@_firstChar nvarchar(30), -- aranacak seri numaras�n�n ilk harfi
    		@_SevkAdres_FID int,
    		@_PerFatura_FID int,
    		@_Plasiyer_FID int,
    		@_CariKart_FID int,
    		@_FATURANO varchar (20),
    		@_ISLEMTIPI varchar (25),
    		@_TARIH datetime,
    		@_DONEM varchar (10),
    		@_HESAPKODU varchar (20),
    		@_BELGESERI varchar (5),
    		@_BELGENO varchar (20),
    		@_OZELKOD varchar (20),
    		@_KDV decimal (18,6),
    		@_ACIKLAMA varchar (100),
    		@_MASRAF decimal (18,6),
    		@_INDIRIM decimal (18,6),
    		@_TOPLAM decimal (18,6),
    		@_NETBORC decimal (18,6),
    		@_NETALACAK decimal (18,6),
    		@_PARABIRIMI varchar (5),
    		@_ISLEMKURU decimal (18,6),
    		@_CARIKURU decimal (18,6),
    		@_TLBORC decimal (18,6),
    		@_TLALACAK decimal (18,6),
    		@_DOVIZBORC decimal (18,6),
    		@_DOVIZALACAK decimal (18,6),
    		@_KDVDAHIL varchar (5),
    		@_CARIDOVIZI varchar (5),
    		@_KAPATMA varchar (20),
    		@_VADESI datetime,
    		@_KAPATMANO smallint,
    		@_SAAT time,
    		@_YAZDIRMA smallint,
    		@_SEVKTARIHI datetime,
    		@_SATICI varchar (30),
    		@_ACIKLAMA2 varchar (50),
    		@_ACIKLAMA3 varchar (50),
    		@_ACIKLAMA4 varchar (50),
    		@_FATURAMALIYETI decimal (18,6),
    		@_ARATOPLAM decimal (18,6),
    		@_OTV decimal (18,6),
    		@_TEVKIFAT_KDVSI decimal (18,6),
    		@_TEVKIFAT bit,
    		@_HESAPADI varchar (75),
    		@_Depolar_FID smallint,
    		@_SATICIPRIMI decimal (18,6),
    		@_SECIM bit,
    		@_ISLEMKODU varchar (25),
    		@_DONEMNO varchar (10),
    		@_STOPAJORANI decimal (18,6),
    		@_STOPAJ decimal (18,6),
    		@_SAYFA smallint,
    		@_ONAY varchar (1),
    		@_KAPANMATRH datetime,
    		@_KdvDurumKodu varchar (20),
    		@_OzelKod_FID int,
    		@_ToplamMiktar decimal (18,6),
    		@_ToplamReferansMiktar decimal (18,6),
    		@_GC_Tipi smallint,
    		@_FaturaAdres_FID int,
    		@_Upt_Flg smallint,
    		@_Iptal bit,
    		@_BakiyeBorc decimal (18,6),
    		@_BakiyeAlacak decimal (18,6),
    		@_Rota varchar (30),
    		@_Muhasebe varchar (2),
    		@_Sube_FID int,
    		@_DigerGider decimal (18,6),
    		@_FaizTarihi datetime,
    		@_VadeUygula bit,
    		@_KDVeksiTEVKIFAT decimal (18,6),
    		@_Tevk_Payi decimal (18,6),
    		@_Tevk_Paydasi decimal (18,6),
    		@_VFDekontisl_FID int,
    		@_UUID varchar (50),
    		@_EFaturaNO varchar (20),
    		@_EFaturaDurumu varchar (40),
    		@_EFaturaAltDurumu varchar (100),
    		@_EFaturaGIBCode varchar (10),
    		@_VadeFarki decimal (18,6),
    		@_DipIsktOrani decimal (18,6),
    		@_KargoGideri decimal (18,6),
    		@_KomisyonOrani decimal (18,6),
    		@_KomisyonGideri decimal (18,6),
    		@_TevkifatKodu varchar (10),
    		@_EkVergiler decimal (18,6),
    		@_Borc decimal (18,6),
    		@_Alacak decimal (18,6),
    		@_EFaturaTipi varchar (20),
    		@_EFaturaTuru varchar (20),
    		@_EFaturaSenaryo varchar (10),
    		@_EFaturaDurumKodu varchar (10),
    		@_YeniIrsaliyeNO varchar (20),
    		@_EarsivEmailiGonderildi bit,
    		@_FaturaLog_FID int
    
    		SET @_firstChar = @firstChar
    		SET @_SevkAdres_FID = @SevkAdres_FID
    		SET @_PerFatura_FID = @PerFatura_FID
    		SET @_Plasiyer_FID = @Plasiyer_FID
    		SET @_CariKart_FID = @CariKart_FID
    		SET @_FATURANO = @FATURANO
    		SET @_ISLEMTIPI = @ISLEMTIPI
    		SET @_TARIH = @TARIH
    		SET @_DONEM = @DONEM
    		SET @_HESAPKODU = @HESAPKODU
    		SET @_BELGESERI = @BELGESERI
    		SET @_BELGENO = @BELGENO
    		SET @_OZELKOD = @OZELKOD
    		SET @_KDV = @KDV
    		SET @_ACIKLAMA = @ACIKLAMA
    		SET @_MASRAF = @MASRAF
    		SET @_INDIRIM = @INDIRIM
    		SET @_TOPLAM = @TOPLAM
    		SET @_NETBORC = @NETBORC
    		SET @_NETALACAK = @NETALACAK
    		SET @_PARABIRIMI = @PARABIRIMI
    		SET @_ISLEMKURU = @ISLEMKURU
    		SET @_CARIKURU = @CARIKURU
    		SET @_TLBORC = @TLBORC
    		SET @_TLALACAK = @TLALACAK
    		SET @_DOVIZBORC = @DOVIZBORC
    		SET @_DOVIZALACAK = @DOVIZALACAK
    		SET @_KDVDAHIL = @KDVDAHIL
    		SET @_CARIDOVIZI = @CARIDOVIZI
    		SET @_KAPATMA = @KAPATMA
    		SET @_VADESI = @VADESI
    		SET @_KAPATMANO = @KAPATMANO
    		SET @_SAAT = @SAAT
    		SET @_YAZDIRMA = @YAZDIRMA
    		SET @_SEVKTARIHI = @SEVKTARIHI
    		SET @_SATICI = @SATICI
    		SET @_ACIKLAMA2 = @ACIKLAMA2
    		SET @_ACIKLAMA3 = @ACIKLAMA3
    		SET @_ACIKLAMA4 = @ACIKLAMA4
    		SET @_FATURAMALIYETI = @FATURAMALIYETI
    		SET @_ARATOPLAM = @ARATOPLAM
    		SET @_OTV = @OTV
    		SET @_TEVKIFAT_KDVSI = @TEVKIFAT_KDVSI
    		SET @_TEVKIFAT = @TEVKIFAT
    		SET @_HESAPADI = @HESAPADI
    		SET @_Depolar_FID = @Depolar_FID
    		SET @_SATICIPRIMI = @SATICIPRIMI
    		SET @_SECIM = @SECIM
    		SET @_ISLEMKODU = @ISLEMKODU
    		SET @_DONEMNO = @DONEMNO
    		SET @_STOPAJORANI = @STOPAJORANI
    		SET @_STOPAJ = @STOPAJ
    		SET @_SAYFA = @SAYFA
    		SET @_ONAY = @ONAY
    		SET @_KAPANMATRH = @KAPANMATRH
    		SET @_KdvDurumKodu = @KdvDurumKodu
    		SET @_OzelKod_FID = @OzelKod_FID
    		SET @_ToplamMiktar = @ToplamMiktar
    		SET @_ToplamReferansMiktar = @ToplamReferansMiktar
    		SET @_GC_Tipi = @GC_Tipi
    		SET @_FaturaAdres_FID = @FaturaAdres_FID
    		SET @_Upt_Flg = @Upt_Flg
    		SET @_Iptal = @Iptal
    		SET @_BakiyeBorc = @BakiyeBorc
    		SET @_BakiyeAlacak = @BakiyeAlacak
    		SET @_Rota = @Rota
    		SET @_Muhasebe = @Muhasebe
    		SET @_Sube_FID = @Sube_FID
    		SET @_DigerGider = @DigerGider
    		SET @_FaizTarihi = @FaizTarihi
    		SET @_VadeUygula = @VadeUygula
    		SET @_KDVeksiTEVKIFAT = @KDVeksiTEVKIFAT
    		SET @_Tevk_Payi = @Tevk_Payi
    		SET @_Tevk_Paydasi = @Tevk_Paydasi
    		SET @_VFDekontisl_FID = @VFDekontisl_FID
    		SET @_UUID = @UUID
    		SET @_EFaturaNO = @EFaturaNO
    		SET @_EFaturaDurumu = @EFaturaDurumu
    		SET @_EFaturaAltDurumu = @EFaturaAltDurumu
    		SET @_EFaturaGIBCode = @EFaturaGIBCode
    		SET @_VadeFarki = @VadeFarki
    		SET @_DipIsktOrani = @DipIsktOrani
    		SET @_KargoGideri = @KargoGideri
    		SET @_KomisyonOrani = @KomisyonOrani
    		SET @_KomisyonGideri = @KomisyonGideri
    		SET @_TevkifatKodu = @TevkifatKodu
    		SET @_EkVergiler = @EkVergiler
    		SET @_Borc = @Borc
    		SET @_Alacak = @Alacak
    		SET @_EFaturaTipi = @EFaturaTipi
    		SET @_EFaturaTuru = @EFaturaTuru
    		SET @_EFaturaSenaryo = @EFaturaSenaryo
    		SET @_EFaturaDurumKodu = @EFaturaDurumKodu
    		SET @_YeniIrsaliyeNO = @YeniIrsaliyeNO
    		SET @_EarsivEmailiGonderildi = @EarsivEmailiGonderildi
    		SET @_FaturaLog_FID = @FaturaLog_FID
    
    		IF @_firstChar IS NULL
    		BEGIN
    		SET @_firstChar = 'YOK'
    		END
    
    		DECLARE @FNo VARCHAR(20)
    		EXEC [dbo].[__SonSeriNoGetir]
    		@tabloAdi = 'FATURA',
    		@alanAdi = 'FATURANO',
    		@firstChar = @_firstChar,
    		@IslemKodu = @_IslemKodu,
    		@sonSeriNo = @FNo OUTPUT
    
    		SET @_FATURANO = @FNo
    
    	INSERT INTO [dbo].[FATURA] (SevkAdres_FID ,PerFatura_FID ,Plasiyer_FID ,CariKart_FID ,FATURANO,ISLEMTIPI,TARIH,DONEM,HESAPKODU,BELGESERI,BELGENO,OZELKOD,KDV ,ACIKLAMA,MASRAF ,INDIRIM ,TOPLAM ,NETBORC ,NETALACAK ,PARABIRIMI,ISLEMKURU ,CARIKURU ,TLBORC ,TLALACAK ,DOVIZBORC ,DOVIZALACAK ,KDVDAHIL,CARIDOVIZI,KAPATMA,VADESI,KAPATMANO,SAAT,YAZDIRMA,SEVKTARIHI,SATICI,ACIKLAMA2,ACIKLAMA3,ACIKLAMA4,FATURAMALIYETI ,ARATOPLAM ,OTV ,TEVKIFAT_KDVSI ,TEVKIFAT,HESAPADI,Depolar_FID,SATICIPRIMI ,SECIM,ISLEMKODU,DONEMNO,STOPAJORANI ,STOPAJ ,SAYFA,ONAY,KAPANMATRH,KdvDurumKodu,OzelKod_FID ,ToplamMiktar ,ToplamReferansMiktar ,GC_Tipi,FaturaAdres_FID ,Upt_Flg,Iptal,BakiyeBorc ,BakiyeAlacak ,Rota,Muhasebe,Sube_FID ,DigerGider ,FaizTarihi,VadeUygula,Tevk_Payi ,Tevk_Paydasi ,VFDekontisl_FID ,UUID,EFaturaNO,EFaturaDurumu,EFaturaAltDurumu,EFaturaGIBCode,VadeFarki ,DipIsktOrani ,KargoGideri ,KomisyonOrani ,KomisyonGideri ,TevkifatKodu,EkVergiler ,Borc ,Alacak ,EFaturaTipi,EFaturaTuru,EFaturaSenaryo,EFaturaDurumKodu,YeniIrsaliyeNO,EarsivEmailiGonderildi,FaturaLog_FID)
    	VALUES (@_SevkAdres_FID ,@_PerFatura_FID ,@_Plasiyer_FID ,@_CariKart_FID ,@_FATURANO,@_ISLEMTIPI,@_TARIH,@_DONEM,@_HESAPKODU,@_BELGESERI,@_BELGENO,@_OZELKOD,@_KDV ,@_ACIKLAMA,@_MASRAF ,@_INDIRIM ,@_TOPLAM ,@_NETBORC ,@_NETALACAK ,@_PARABIRIMI,@_ISLEMKURU ,@_CARIKURU ,@_TLBORC ,@_TLALACAK ,@_DOVIZBORC ,@_DOVIZALACAK ,@_KDVDAHIL,@_CARIDOVIZI,@_KAPATMA,@_VADESI,@_KAPATMANO,@_SAAT,@_YAZDIRMA,@_SEVKTARIHI,@_SATICI,@_ACIKLAMA2,@_ACIKLAMA3,@_ACIKLAMA4,@_FATURAMALIYETI ,@_ARATOPLAM ,@_OTV ,@_TEVKIFAT_KDVSI ,@_TEVKIFAT,@_HESAPADI,@_Depolar_FID,@_SATICIPRIMI ,@_SECIM,@_ISLEMKODU,@_DONEMNO,@_STOPAJORANI ,@_STOPAJ ,@_SAYFA,@_ONAY,@_KAPANMATRH,@_KdvDurumKodu,@_OzelKod_FID ,@_ToplamMiktar ,@_ToplamReferansMiktar ,@_GC_Tipi,@_FaturaAdres_FID ,@_Upt_Flg,@_Iptal,@_BakiyeBorc ,@_BakiyeAlacak ,@_Rota,@_Muhasebe,@_Sube_FID ,@_DigerGider ,@_FaizTarihi,@_VadeUygula, @_Tevk_Payi ,@_Tevk_Paydasi ,@_VFDekontisl_FID ,@_UUID,@_EFaturaNO,@_EFaturaDurumu,@_EFaturaAltDurumu,@_EFaturaGIBCode,@_VadeFarki ,@_DipIsktOrani ,@_KargoGideri ,@_KomisyonOrani ,@_KomisyonGideri ,@_TevkifatKodu,@_EkVergiler ,@_Borc ,@_Alacak ,@_EFaturaTipi,@_EFaturaTuru,@_EFaturaSenaryo,@_EFaturaDurumKodu,@_YeniIrsaliyeNO,@_EarsivEmailiGonderildi,@_FaturaLog_FID)
    	SELECT SCOPE_IDENTITY()
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaInsert.md`</small>
