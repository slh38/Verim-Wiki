# __FaturaUpdate

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> FATURA başlığının bütün kolonlarını parametrelerle güncelleyen ince sarmalayıcı SP (FATURANO korunur).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaID` | int |  |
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
| 72 | `@Tevk_Payi` | decimal(18,6) |  |
| 73 | `@Tevk_Paydasi` | decimal(18,6) |  |
| 74 | `@VFDekontisl_FID` | int |  |
| 75 | `@UUID` | varchar(50) |  |
| 76 | `@EFaturaNO` | varchar(20) |  |
| 77 | `@EFaturaDurumu` | varchar(40) |  |
| 78 | `@EFaturaAltDurumu` | varchar(100) |  |
| 79 | `@EFaturaGIBCode` | varchar(10) |  |
| 80 | `@VadeFarki` | decimal(18,6) |  |
| 81 | `@DipIsktOrani` | decimal(18,6) |  |
| 82 | `@KargoGideri` | decimal(18,6) |  |
| 83 | `@KomisyonOrani` | decimal(18,6) |  |
| 84 | `@KomisyonGideri` | decimal(18,6) |  |
| 85 | `@TevkifatKodu` | varchar(10) |  |
| 86 | `@EkVergiler` | decimal(18,6) |  |
| 87 | `@Borc` | decimal(18,6) |  |
| 88 | `@Alacak` | decimal(18,6) |  |
| 89 | `@EFaturaTipi` | varchar(20) |  |
| 90 | `@EFaturaTuru` | varchar(20) |  |
| 91 | `@EFaturaSenaryo` | varchar(10) |  |
| 92 | `@EFaturaDurumKodu` | varchar(10) |  |
| 93 | `@YeniIrsaliyeNO` | varchar(20) |  |
| 94 | `@EarsivEmailiGonderildi` | bit |  |
| 95 | `@FaturaLog_FID` | int |  |

## Açıklama

- `@FaturaID` + FATURA kolonları.
- `FATURANO` parametreden değil, mevcut kayıttan okunur: numara değiştirilemez.
- Tüm kolonları üzerine yazar; NULL gönderilen alanlar NULL olur.
- Yan etkiler: `TGR_Fatura_After_Update` (cari bakiye farkı, irsaliye eşitleme).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Alacak, BELGENO, BELGESERI, BakiyeAlacak, BakiyeBorc, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, DigerGider, DipIsktOrani, EFaturaAltDurumu, EFaturaDurumKodu, EFaturaDurumu, EFaturaGIBCode, EFaturaNO, EFaturaSenaryo, EFaturaTipi, EFaturaTuru, EarsivEmailiGonderildi, EkVergiler, FATURAMALIYETI, FATURANO, FaizTarihi, FaturaAdres_FID, FaturaLog_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM` …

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
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:48 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 0dd405302b)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__FaturaUpdate]
    	@FaturaID int,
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
    		@_FaturaID int,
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
    
    		SET @_FaturaID = @FaturaID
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
    
    		SET @_FATURANO = (SELECT FATURANO FROM FATURA WHERE Fatura_ID = @_FaturaID)
    
    	UPDATE [dbo].[FATURA] SET
    	[SevkAdres_FID] = @_SevkAdres_FID,
    	[PerFatura_FID] = @_PerFatura_FID,
    	[Plasiyer_FID] = @_Plasiyer_FID,
    	[CariKart_FID] = @_CariKart_FID,
    	[FATURANO] = @_FATURANO,
    	[ISLEMTIPI] = @_ISLEMTIPI,
    	[TARIH] = @_TARIH,
    	[DONEM] = @_DONEM,
    	[HESAPKODU] = @_HESAPKODU,
    	[BELGESERI] = @_BELGESERI,
    	[BELGENO] = @_BELGENO,
    	[OZELKOD] = @_OZELKOD,
    	[KDV] = @_KDV,
    	[ACIKLAMA] = @_ACIKLAMA,
    	[MASRAF] = @_MASRAF,
    	[INDIRIM] = @_INDIRIM,
    	[TOPLAM] = @_TOPLAM,
    	[NETBORC] = @_NETBORC,
    	[NETALACAK] = @_NETALACAK,
    	[PARABIRIMI] = @_PARABIRIMI,
    	[ISLEMKURU] = @_ISLEMKURU,
    	[CARIKURU] = @_CARIKURU,
    	[TLBORC] = @_TLBORC,
    	[TLALACAK] = @_TLALACAK,
    	[DOVIZBORC] = @_DOVIZBORC,
    	[DOVIZALACAK] = @_DOVIZALACAK,
    	[KDVDAHIL] = @_KDVDAHIL,
    	[CARIDOVIZI] = @_CARIDOVIZI,
    	[KAPATMA] = @_KAPATMA,
    	[VADESI] = @_VADESI,
    	[KAPATMANO] = @_KAPATMANO,
    	[SAAT] = @_SAAT,
    	[YAZDIRMA] = @_YAZDIRMA,
    	[SEVKTARIHI] = @_SEVKTARIHI,
    	[SATICI] = @_SATICI,
    	[ACIKLAMA2] = @_ACIKLAMA2,
    	[ACIKLAMA3] = @_ACIKLAMA3,
    	[ACIKLAMA4] = @_ACIKLAMA4,
    	[FATURAMALIYETI] = @_FATURAMALIYETI,
    	[ARATOPLAM] = @_ARATOPLAM,
    	[OTV] = @_OTV,
    	[TEVKIFAT_KDVSI] = @_TEVKIFAT_KDVSI,
    	[TEVKIFAT] = @_TEVKIFAT,
    	[HESAPADI] = @_HESAPADI,
    	[Depolar_FID] = @_Depolar_FID,
    	[SATICIPRIMI] = @_SATICIPRIMI,
    	[SECIM] = @_SECIM,
    	[ISLEMKODU] = @_ISLEMKODU,
    	[DONEMNO] = @_DONEMNO,
    	[STOPAJORANI] = @_STOPAJORANI,
    	[STOPAJ] = @_STOPAJ,
    	[SAYFA] = @_SAYFA,
    	[ONAY] = @_ONAY,
    	[KAPANMATRH] = @_KAPANMATRH,
    	[KdvDurumKodu] = @_KdvDurumKodu,
    	[OzelKod_FID] = @_OzelKod_FID,
    	[ToplamMiktar] = @_ToplamMiktar,
    	[ToplamReferansMiktar] = @_ToplamReferansMiktar,
    	[GC_Tipi] = @_GC_Tipi,
    	[FaturaAdres_FID] = @_FaturaAdres_FID,
    	[Upt_Flg] = @_Upt_Flg,
    	[Iptal] = @_Iptal,
    	[BakiyeBorc] = @_BakiyeBorc,
    	[BakiyeAlacak] = @_BakiyeAlacak,
    	[Rota] = @_Rota,
    	[Muhasebe] = @_Muhasebe,
    	[Sube_FID] = @_Sube_FID,
    	[DigerGider] = @_DigerGider,
    	[FaizTarihi] = @_FaizTarihi,
    	[VadeUygula] = @_VadeUygula,
    	[Tevk_Payi] = @_Tevk_Payi,
    	[Tevk_Paydasi] = @_Tevk_Paydasi,
    	[VFDekontisl_FID] = @_VFDekontisl_FID,
    	[UUID] = @_UUID,
    	[EFaturaNO] = @_EFaturaNO,
    	[EFaturaDurumu] = @_EFaturaDurumu,
    	[EFaturaAltDurumu] = @_EFaturaAltDurumu,
    	[EFaturaGIBCode] = @_EFaturaGIBCode,
    	[VadeFarki] = @_VadeFarki,
    	[DipIsktOrani] = @_DipIsktOrani,
    	[KargoGideri] = @_KargoGideri,
    	[KomisyonOrani] = @_KomisyonOrani,
    	[KomisyonGideri] = @_KomisyonGideri,
    	[TevkifatKodu] = @_TevkifatKodu,
    	[EkVergiler] = @_EkVergiler,
    	[Borc] = @_Borc,
    	[Alacak] = @_Alacak,
    	[EFaturaTipi] = @_EFaturaTipi,
    	[EFaturaTuru] = @_EFaturaTuru,
    	[EFaturaSenaryo] = @_EFaturaSenaryo,
    	[EFaturaDurumKodu] = @_EFaturaDurumKodu,
    	[YeniIrsaliyeNO] = @_YeniIrsaliyeNO,
    	[EarsivEmailiGonderildi] = @_EarsivEmailiGonderildi,
    	[FaturaLog_FID] = @_FaturaLog_FID
    	WHERE Fatura_ID = @_FaturaID
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaUpdate.md`</small>
