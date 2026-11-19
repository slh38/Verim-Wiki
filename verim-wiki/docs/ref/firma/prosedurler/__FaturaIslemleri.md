# __FaturaIslemleri

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> GeraPOS masaüstü/POS'un ana fatura kaydetme SP'si — başlık parametreleri + satır TVP'si (__GeraFaturaDT) ile fatura, irsaliye, satır, alt stok, hızlı üretim ve kasa/banka tahsilatını tek transaction'da yazar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FDT` | __GeraFaturaDT |  |
| 2 | `@KullaniciID` | int |  |
| 3 | `@OdemeSekli` | nvarchar(30) |  |
| 4 | `@OdemeTutariBorc` | decimal(18,6) |  |
| 5 | `@OdemeTutariAlacak` | decimal(18,6) |  |
| 6 | `@FaturaID` | int |  |
| 7 | `@firstChar` | nvarchar(30) |  |
| 8 | `@SevkAdres_FID` | int |  |
| 9 | `@PerFatura_FID` | int |  |
| 10 | `@Plasiyer_FID` | int |  |
| 11 | `@CariKart_FID` | int |  |
| 12 | `@FATURANO` | varchar(20) |  |
| 13 | `@ISLEMTIPI` | varchar(25) |  |
| 14 | `@TARIH` | datetime |  |
| 15 | `@DONEM` | varchar(10) |  |
| 16 | `@HESAPKODU` | varchar(20) |  |
| 17 | `@BELGESERI` | varchar(5) |  |
| 18 | `@BELGENO` | varchar(20) |  |
| 19 | `@OZELKOD` | varchar(20) |  |
| 20 | `@KDV` | decimal(18,6) |  |
| 21 | `@ACIKLAMA` | varchar(100) |  |
| 22 | `@MASRAF` | decimal(18,6) |  |
| 23 | `@INDIRIM` | decimal(18,6) |  |
| 24 | `@TOPLAM` | decimal(18,6) |  |
| 25 | `@NETBORC` | decimal(18,6) |  |
| 26 | `@NETALACAK` | decimal(18,6) |  |
| 27 | `@PARABIRIMI` | varchar(5) |  |
| 28 | `@ISLEMKURU` | decimal(18,6) |  |
| 29 | `@CARIKURU` | decimal(18,6) |  |
| 30 | `@TLBORC` | decimal(18,6) |  |
| 31 | `@TLALACAK` | decimal(18,6) |  |
| 32 | `@DOVIZBORC` | decimal(18,6) |  |
| 33 | `@DOVIZALACAK` | decimal(18,6) |  |
| 34 | `@KDVDAHIL` | varchar(5) |  |
| 35 | `@CARIDOVIZI` | varchar(5) |  |
| 36 | `@KAPATMA` | varchar(20) |  |
| 37 | `@VADESI` | datetime |  |
| 38 | `@KAPATMANO` | smallint |  |
| 39 | `@SAAT` | time |  |
| 40 | `@YAZDIRMA` | smallint |  |
| 41 | `@SEVKTARIHI` | datetime |  |
| 42 | `@SATICI` | varchar(30) |  |
| 43 | `@ACIKLAMA2` | varchar(50) |  |
| 44 | `@ACIKLAMA3` | varchar(50) |  |
| 45 | `@ACIKLAMA4` | varchar(50) |  |
| 46 | `@FATURAMALIYETI` | decimal(18,6) |  |
| 47 | `@ARATOPLAM` | decimal(18,6) |  |
| 48 | `@OTV` | decimal(18,6) |  |
| 49 | `@TEVKIFAT_KDVSI` | decimal(18,6) |  |
| 50 | `@TEVKIFAT` | bit |  |
| 51 | `@HESAPADI` | varchar(75) |  |
| 52 | `@Depolar_FID` | smallint |  |
| 53 | `@SATICIPRIMI` | decimal(18,6) |  |
| 54 | `@SECIM` | bit |  |
| 55 | `@ISLEMKODU` | varchar(25) |  |
| 56 | `@DONEMNO` | varchar(10) |  |
| 57 | `@STOPAJORANI` | decimal(18,6) |  |
| 58 | `@STOPAJ` | decimal(18,6) |  |
| 59 | `@SAYFA` | smallint |  |
| 60 | `@ONAY` | varchar(1) |  |
| 61 | `@KAPANMATRH` | datetime |  |
| 62 | `@KdvDurumKodu` | varchar(20) |  |
| 63 | `@OzelKod_FID` | int |  |
| 64 | `@ToplamMiktar` | decimal(18,6) |  |
| 65 | `@ToplamReferansMiktar` | decimal(18,6) |  |
| 66 | `@GC_Tipi` | smallint |  |
| 67 | `@FaturaAdres_FID` | int |  |
| 68 | `@Upt_Flg` | smallint |  |
| 69 | `@Iptal` | bit |  |
| 70 | `@BakiyeBorc` | decimal(18,6) |  |
| 71 | `@BakiyeAlacak` | decimal(18,6) |  |
| 72 | `@Rota` | varchar(30) |  |
| 73 | `@Muhasebe` | varchar(2) |  |
| 74 | `@Sube_FID` | int |  |
| 75 | `@DigerGider` | decimal(18,6) |  |
| 76 | `@FaizTarihi` | datetime |  |
| 77 | `@VadeUygula` | bit |  |
| 78 | `@KDVeksiTEVKIFAT` | decimal(18,6) |  |
| 79 | `@Tevk_Payi` | decimal(18,6) |  |
| 80 | `@Tevk_Paydasi` | decimal(18,6) |  |
| 81 | `@VFDekontisl_FID` | int |  |
| 82 | `@UUID` | varchar(50) |  |
| 83 | `@EFaturaNO` | varchar(20) |  |
| 84 | `@EFaturaDurumu` | varchar(40) |  |
| 85 | `@EFaturaAltDurumu` | varchar(100) |  |
| 86 | `@EFaturaGIBCode` | varchar(10) |  |
| 87 | `@VadeFarki` | decimal(18,6) |  |
| 88 | `@DipIsktOrani` | decimal(18,6) |  |
| 89 | `@KargoGideri` | decimal(18,6) |  |
| 90 | `@KomisyonOrani` | decimal(18,6) |  |
| 91 | `@KomisyonGideri` | decimal(18,6) |  |
| 92 | `@TevkifatKodu` | varchar(10) |  |
| 93 | `@EkVergiler` | decimal(18,6) |  |
| 94 | `@Borc` | decimal(18,6) |  |
| 95 | `@Alacak` | decimal(18,6) |  |
| 96 | `@EFaturaTipi` | varchar(20) |  |
| 97 | `@EFaturaTuru` | varchar(20) |  |
| 98 | `@EFaturaSenaryo` | varchar(10) |  |
| 99 | `@EFaturaDurumKodu` | varchar(10) |  |
| 100 | `@YeniIrsaliyeNO` | varchar(20) |  |
| 101 | `@EarsivEmailiGonderildi` | bit |  |
| 102 | `@FaturaLog_FID` | int |  |
| 103 | `@KasaID` | int |  |
| 104 | `@BankaID` | int |  |

## Açıklama

## Çağıran

GeraPOS masaüstü / POS uygulaması (GeraPOSWeb kullanmıyor).

## Parametreler (özet)

- `@FDT` (`__GeraFaturaDT` TVP): satırlar (SiraID, FaturaDT_ID ≤ 0 = yeni, StokKart_FID, MIKTARI, BIRIMFIYAT, KDV, IND…, URETICIKODU).
- `@KullaniciID`, `@OdemeSekli` ('Nakit' / 'KrediKarti' / 'Banka Havalesi'), `@OdemeTutariBorc`, `@OdemeTutariAlacak`.
- `@FaturaID` (≤0 = yeni), `@firstChar` (seri öneki) ve FATURA'nın neredeyse tüm kolonları parametre olarak (`@SevkAdres_FID` … `@Iptal`, `@Rota` …).

**Dönüş:** `SELECT @_FaturaID`.

## Akış

1. **Vardiya:** `__SECENEKLER.KullaniciBazliVardiya` = 0 ise genel açık vardiya, 1 ise kullanıcının açık vardiyası → `FATURA.Rota`.
2. **Yeni fatura:** `__SonSeriNoGetir` ile FATURANO; `BELGENO = günün fatura sayısı + 1` (**mutfak ekranı sıra no**); FATURA INSERT + TABLODEGKISI. Ardından IRSALIYE (yeni seri no) INSERT.
3. **Mevcut fatura:** FATURA ve bağlı IRSALIYE güncellenir.
4. **Satırlar** (`WHILE`): yeni satır FATURADT INSERT, `TMP` tablosuna iz kaydı; stok fişi SP'leri (`__CikisStokFisiKaydet`, `__GirisStokFisiKaydet`, `__GirisStokFisiDTKaydet`, `__TekliCikisStokFisiDTKaydet`) ile reçeteli ürün giriş/çıkışı; alt stok şablonlu üründe `ALTSTOK` INSERT; **GununUrunu = 1** ve reçetesi olan üründe `__HizliUretim`. Mevcut satırda `URETICIKODU = '1'` ise UPDATE.
5. **Tahsilat:** `@OdemeSekli` = 'Nakit' → `KASAISLEM`; 'KrediKarti' → `BANKAISLEM` (POS); 'Banka Havalesi' → `BANKAISLEM`. Açıklama: `'<FATURANO> nolu fatura kapatma işlemi'`.
6. Her adım `__SQLLOG`'a metin log yazar. Hata: ROLLBACK + `__SQLHATALARI`.

## Riskler

- **Sınırsız tekrar:** Tüm iş `WHILE(@hataVar = 1)` içinde. CATCH bloğu `@hataVar`'ı sıfırlamadığı için her hatada işlem baştan deneniyor; deadlock için tasarlanmış ama üst sınır yok. Kalıcı bir hata (ör. yabancı anahtar ihlali) **sonsuz döngüye** dönüşüyor. V21'de 1 Ocak 2026 11:30–19:00 arasında aynı FK hatası (`FK_FATURADT_FATURA`, satır 617) 8.363.056 kez `__SQLHATALARI`'na yazılmış (saniyede yaklaşık 310); süreç dışarıdan durdurulana kadar sürmüş. Düzeltme önerisi: deneme sayısını sınırlamak (ör. 3) ve yalnız deadlock (1205) hatasında tekrar denemek.
- Hatalar yutuluyor (dönüş yine `@_FaturaID`, yeni kayıtta NULL/0 olabilir).
- Çok sayıda `__SQLLOG` satırı üretir.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStokSablonu_FID, BIRIMI, BOYUT1_FID, BOYUT2_FID, BoyutAdresi, CIKANMIKTAR, Depolar_FID, FaturaDT_FID, FaturaDT_UUID, Fatura_FID, Fatura_UUID, GC_Tipi, GIRENMIKTAR, Irsaliye_FID, MIKTARI, REFCARP, StokKart_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_UUID, BankaKart_FID, CARIDOVIZI, CARIHESAPADI, CARIHESAPNO, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, FaizTarihi, Fatura_FID, Fatura_UUID, ISLEMKURU, ISLEMTIPI, IslemKodu, MASRAF, Muhasebe, ONAY, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, Rota, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, TaksitliToplam, Upt_Flg` …
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Alacak, BELGENO, BELGESERI, BakiyeAlacak, BakiyeBorc, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, DigerGider, DipIsktOrani, EFaturaDurumKodu, EFaturaDurumu, EFaturaGIBCode, EFaturaNO, EFaturaSenaryo, EFaturaTipi, EFaturaTuru, EarsivEmailiGonderildi, EkVergiler, FATURAMALIYETI, FATURANO, FaizTarihi, FaturaAdres_FID, FaturaLog_FID, Fatura_UUID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM` …
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, DeleteDateTime, Depolar_FID, Depolar_FID2, Depozito, DigerDoviz, DigerDovizFiyat, EKACIKLAMA, EKALAN, EKALAN1, EKALAN2, EKFIYAT1, EKFIYAT2, EkVergiler, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, FaturaDT_UUID, Fatura_FID, Fatura_UUID, GC_Tipi, GIRENMIKTAR, HazirMiktar` …
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, ARATOPLAM, Alacak, BELGENO, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DRM, Depolar_FID, DipIsktOrani, EkVergiler, Fatura_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, IRSALIYENO, ISLEMKODU, ISLEMKURU, ISLEMTIPI, Irsaliye_UUID, KDV, KDVDAHIL, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, ONAY, OTV, OZELKOD, OzelKod_FID, PARABIRIMI` …
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, Adresi, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, FaizTarihi, Fatura_FID, Fatura_UUID, HESAPADI, HESAPKODU, ISLEMKURU, ISLEMTIPI, IslemKodu, KasaIslem_UUID, KasaKart_FID, Muhasebe, ONAY, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, Rota, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, Upt_Flg, VFDekontisl_FID, VadeFarki, VadeUygula`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DEGISMETARIHI, DEGISTIRMESAATI, DE_KULLANICIADI, DE_KULLANICI_ID, DOSYAADI, EKLEMESAATI, EKLEMETARIHI, EK_KULLANICIADI, EK_KULLANICI_ID, Tablo_FID`
- [TMP](../tablolar/TMP.md) — kolonlar: `Belge`
- [__SQLHATALARI](../tablolar/__SQLHATALARI.md)
- [__SQLLOG](../tablolar/__SQLLOG.md) — kolonlar: `Loglar, SorguAdi`

## Okuduğu tablolar / view'lar

- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `BankaKart_ID, HESAPADI, HESAPNO`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, GununUrunu, StokKart_ID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `KullaniciBazliVardiya, Kullanici_FID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `StokKart_FID, UretimRct_ID`
- [__VARDIYA](../tablolar/__VARDIYA.md) — kolonlar: `Kullanici_FID, Vardiya_Bitis, Vardiya_ID`

## Çağırdığı prosedür / fonksiyonlar

[__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md), [__SPLITSTRING](../fonksiyonlar/__SPLITSTRING.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md)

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 9881ee360d)"

    ````sql
    CREATE PROCEDURE [dbo].[__FaturaIslemleri]
    	@FDT AS __GeraFaturaDT READONLY,
    	@KullaniciID int,
    	@OdemeSekli nvarchar(30),
    	@OdemeTutariBorc decimal(18,6),
    	@OdemeTutariAlacak decimal(18,6),
    	@FaturaID int,
    	@firstChar nvarchar(30), -- aranacak seri numarasinin ilk harfi	(BELGESERINO)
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
    	@FaturaLog_FID int,
    	@KasaID int,
    	@BankaID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	------------------- TANIMLAMALAR ---------------------------
    	DECLARE
    		@hataVar BIT = 1,
    		@_OdemeSekli nvarchar(30),
    		@_OdemeTutariBorc decimal(18,6),
    		@_OdemeTutariAlacak decimal(18,6),
    		@_FaturaID int,
    		@_firstChar nvarchar(30), -- aranacak seri numarasinin ilk harfi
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
    		@_FaturaLog_FID int,
    		@_KasaID int,
    		@_BankaID int,
    		@_Yazarkasa varchar(20)
    
    	DECLARE @_IrsaliyeNo VARCHAR(20) = NULL
    	DECLARE @_IrsaliyeId int
    
    	SET @_OdemeSekli = @OdemeSekli
    	SET @_OdemeTutariBorc = @OdemeTutariBorc
    	SET @_OdemeTutariAlacak = @OdemeTutariAlacak
    	SET @_FaturaID = @FaturaID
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
    	SET @_FaturaLog_FID = null
    	SET @_KasaID = @KasaID
    	SET @_BankaID = @BankaID
    
    	if(@FaturaLog_FID = 1)
    	BEGIN
    	set @_Yazarkasa = 'Yazarkasa'
    	END
    	ELSE
    	BEGIN
    	set @_Yazarkasa = null
    	END
    	----------------------------------------------------------
    	WHILE(@hataVar = 1)
    	BEGIN
    		BEGIN TRY
    			BEGIN TRANSACTION
    
    				------------- Vardiya Alınıyor
    				IF((select ISNULL(KullaniciBazliVardiya, 0) from __SECENEKLER where Kullanici_FID = @KullaniciID)=0)
    				BEGIN
    				SET @_Rota = ISNULL((SELECT Vardiya_ID FROM __VARDIYA WITH(NOLOCK) WHERE Vardiya_Bitis IS NULL and Kullanici_FID is null), NULL)
    				INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Vardiya bilgisi alindi. Vardiya ID: ' + ISNULL(@_Rota, ''))
    				END
    				ELSE
    				BEGIN
    				SET @_Rota = ISNULL((SELECT Vardiya_ID FROM __VARDIYA WITH(NOLOCK) WHERE Vardiya_Bitis IS NULL and Kullanici_FID = @KullaniciID), NULL)
    				INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Vardiya bilgisi alindi. Vardiya ID: ' + ISNULL(@_Rota, ''))
    				END
    				------------------------------
    
    				declare @faturaUUID varchar(50) = NEWID()
    
    				IF(ISNULL(@_FaturaID, 0) <= 0) -- FaturaInsertIslemi
    				BEGIN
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
    					INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Fatura no olusturuldu. Fatura No: ' + @_FATURANO)
    
    
    					------------- Mutfak Ekranı Takip
    					SET @_BELGENO = ISNULL((SELECT COUNT(Fatura_ID) + 1 FROM FATURA WITH(NOLOCK) WHERE TARIH = @_TARIH), 1)
    					INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Mutfak ekrani sira no olusturuldu. Sira no: ' + @_BELGENO)
    					------------------------------
    
    					INSERT INTO [dbo].[FATURA] (SevkAdres_FID ,PerFatura_FID ,Plasiyer_FID ,CariKart_FID ,FATURANO,ISLEMTIPI,TARIH,DONEM,HESAPKODU,BELGESERI,BELGENO,OZELKOD,KDV ,ACIKLAMA,MASRAF ,INDIRIM ,TOPLAM ,NETBORC ,NETALACAK ,PARABIRIMI,ISLEMKURU ,CARIKURU ,TLBORC ,TLALACAK ,DOVIZBORC ,DOVIZALACAK ,KDVDAHIL,CARIDOVIZI,KAPATMA,VADESI,KAPATMANO,SAAT,YAZDIRMA,SEVKTARIHI,SATICI,ACIKLAMA2,ACIKLAMA3,ACIKLAMA4,FATURAMALIYETI ,ARATOPLAM ,OTV ,TEVKIFAT_KDVSI ,TEVKIFAT,HESAPADI,Depolar_FID,SATICIPRIMI ,SECIM,ISLEMKODU,DONEMNO,STOPAJORANI ,STOPAJ ,SAYFA,ONAY,KAPANMATRH,KdvDurumKodu,OzelKod_FID ,ToplamMiktar ,ToplamReferansMiktar ,GC_Tipi,FaturaAdres_FID ,Upt_Flg,Iptal,BakiyeBorc ,BakiyeAlacak ,Rota,Muhasebe,Sube_FID ,DigerGider ,FaizTarihi,VadeUygula,Tevk_Payi ,Tevk_Paydasi ,VFDekontisl_FID ,UUID,EFaturaNO,EFaturaDurumu,EFaturaGIBCode,VadeFarki ,DipIsktOrani ,KargoGideri ,KomisyonOrani ,KomisyonGideri ,TevkifatKodu,EkVergiler ,Borc ,Alacak ,EFaturaTipi,EFaturaTuru,EFaturaSenaryo,EFaturaDurumKodu,YeniIrsaliyeNO,EarsivEmailiGonderildi,FaturaLog_FID, Fatura_UUID)
    					VALUES (@_SevkAdres_FID ,@_PerFatura_FID ,@_Plasiyer_FID ,@_CariKart_FID ,@_FATURANO,@_ISLEMTIPI,@_TARIH,@_DONEM,@_HESAPKODU,@_BELGESERI,@_BELGENO,@_OZELKOD,@_KDV ,@_ACIKLAMA,@_MASRAF ,@_INDIRIM ,@_TOPLAM ,@_NETBORC ,@_NETALACAK ,@_PARABIRIMI,@_ISLEMKURU ,@_CARIKURU ,@_TLBORC ,@_TLALACAK ,@_DOVIZBORC ,@_DOVIZALACAK ,@_KDVDAHIL,@_CARIDOVIZI,@_KAPATMA,@_VADESI,@_KAPATMANO,@_SAAT,@_YAZDIRMA,@_SEVKTARIHI,@_SATICI,@_ACIKLAMA2,@_ACIKLAMA3,@_ACIKLAMA4,@_FATURAMALIYETI ,@_ARATOPLAM ,@_OTV ,@_TEVKIFAT_KDVSI ,@_TEVKIFAT,@_HESAPADI,@_Depolar_FID,@_SATICIPRIMI ,@_SECIM,@_ISLEMKODU,@_DONEMNO,@_STOPAJORANI ,@_STOPAJ ,@_SAYFA,@_ONAY,@_KAPANMATRH,@_KdvDurumKodu,@_OzelKod_FID ,@_ToplamMiktar ,@_ToplamReferansMiktar ,@_GC_Tipi,@_FaturaAdres_FID ,1 ,@_Iptal,@_BakiyeBorc ,@_BakiyeAlacak ,@_Rota,@_Muhasebe,@_Sube_FID ,@_DigerGider ,@_FaizTarihi,@_VadeUygula, @_Tevk_Payi ,@_Tevk_Paydasi ,@_VFDekontisl_FID ,@_UUID,@_EFaturaNO,@_EFaturaDurumu,@_EFaturaGIBCode,@_VadeFarki ,@_DipIsktOrani ,@_KargoGideri ,@_KomisyonOrani ,@_KomisyonGideri ,@_TevkifatKodu,@_EkVergiler ,@_Borc ,@_Alacak ,@_EFaturaTipi,@_EFaturaTuru,@_EFaturaSenaryo,@_EFaturaDurumKodu,@_YeniIrsaliyeNO,@_EarsivEmailiGonderildi,@_FaturaLog_FID, @faturaUUID)
    
    					SET @_FaturaID = SCOPE_IDENTITY()
    					INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Fatura eklendi. Fatura ID: ' + CONVERT(VARCHAR(20), @_FaturaID))
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURA', @_TARIH, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @_FaturaID)
    
    					----------- Irsaliye Insert -------------------
    					IF @firstChar IS NULL
    					BEGIN
    					SET @firstChar = 'YOK'
    					END
    
    					DECLARE @__IslemlKodu VARCHAR(25) = (SELECT (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'IR_Satis' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'IR_SatisIade' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'IR_KonsinyeCikis' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'IR_KonsinyeGiris' END))
    
    					EXEC [dbo].[__SonSeriNoGetir]
    					@tabloAdi = 'IRSALIYE',
    					@alanAdi = 'IRSALIYENO',
    					@firstChar = @firstChar,
    					@IslemKodu = @__IslemlKodu,
    					@sonSeriNo = @_IrsaliyeNo OUTPUT
    					INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Irsaliye no olusturuldu. Irsaliye no: ' + CONVERT(VARCHAR(20), @_IrsaliyeNo))
    
    					INSERT INTO [dbo].[IRSALIYE] (Fatura_FID,  CariKart_FID,  Plasiyer_FID,   SevkAdres_FID,  IRSALIYENO,  TARIH,  DONEM,  HESAPKODU,  BELGENO,  OZELKOD,  KDV,  ACIKLAMA,  MASRAF,  INDIRIM,  TOPLAM,  NETBORC,  NETALACAK,  PARABIRIMI,  ISLEMKURU,  CARIKURU,  TLBORC,  TLALACAK,  DOVIZBORC,  DOVIZALACAK,  KDVDAHIL,  CARIDOVIZI,  DRM,  TEVKIFAT_KDVSI,  TEVKIFAT,  ISLEMTIPI,  HESAPADI,  SAAT,  SATICI,  ACIKLAMA2,  ACIKLAMA3,  ACIKLAMA4,  OTV,  SEVKTARIHI,  Depolar_FID,  VADESI,  ISLEMKODU,  DONEMNO,  ONAY,  KdvDurumKodu,  OzelKod_FID,  ToplamMiktar,  ToplamReferansMiktar,  GC_Tipi,  Upt_Flg,  SECIM,  Sube_FID,  DipIsktOrani,  Tevk_Payi,  Tevk_Paydasi,  ARATOPLAM,  EkVergiler,  Borc,  Alacak,  TevkifatKodu, Irsaliye_UUID)
    					VALUES (@_FaturaID, @_CariKart_FID, @_Plasiyer_FID, @_SevkAdres_FID, @_IrsaliyeNo, @_TARIH, @_DONEM, @_HESAPKODU, @_BELGENO, @_OZELKOD, @_KDV, @_ACIKLAMA, @_MASRAF, @_INDIRIM, @_TOPLAM, @_NETBORC, @_NETALACAK, @_PARABIRIMI, @_ISLEMKURU, @_CARIKURU, @_TLBORC, @_TLALACAK, @_DOVIZBORC, @_DOVIZALACAK, @_KDVDAHIL, @_CARIDOVIZI,
    					(CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'F' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'F' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN NULL WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN NULL END),
    					@_TEVKIFAT_KDVSI, @_TEVKIFAT, @_ISLEMTIPI, @_HESAPADI, @_SAAT, @_SATICI, @_ACIKLAMA2, @_ACIKLAMA3, @_ACIKLAMA4, @_OTV, @_SEVKTARIHI, @_Depolar_FID, @_VADESI, (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'IR_Satis' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'IR_SatisIade' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'IR_KonsinyeCikis' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'IR_KonsinyeGiris' END), @_DONEMNO, @_ONAY, @_KdvDurumKodu, @_OzelKod_FID, @_ToplamMiktar, @_ToplamReferansMiktar, @_GC_Tipi, 1, @_SECIM, @_Sube_FID, @_DipIsktOrani, @_Tevk_Payi, @_Tevk_Paydasi, @_ARATOPLAM, @_EkVergiler, @_Borc, @_Alacak, @_TevkifatKodu, NEWID())
    
    					SET @_IrsaliyeId = SCOPE_IDENTITY()
    					INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Irsaliye ekledi. Irsaliye ID: ' + CONVERT(VARCHAR(20), @_IrsaliyeId))
    
    					INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('IRSALIYE', @_TARIH, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @_IrsaliyeId)
    					---------------------------------------------
    				END
    				ELSE -- FaturaUpdateIslemi
    				BEGIN
    					SET @_FATURANO = (SELECT FATURANO FROM FATURA WITH(NOLOCK) WHERE Fatura_ID = @_FaturaID)
    					SET @_IrsaliyeId = ISNULL((SELECT TOP 1 Irsaliye_FID FROM FATURADT WITH(NOLOCK) WHERE Fatura_FID = @FaturaID),-1)
    					SET @_BELGENO = ISNULL((SELECT BELGENO FROM FATURA WHERE Fatura_ID = @_FaturaID), 1)
    
    					UPDATE [dbo].[FATURA] WITH(READPAST) SET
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
    					[Muhasebe] = @_Muhasebe,
    					[Sube_FID] = @_Sube_FID,
    					[DigerGider] = @_DigerGider,
    					[FaizTarihi] = @_FaizTarihi,
    					[VadeUygula] = @_VadeUygula,
    					[Tevk_Payi] = @_Tevk_Payi,
    					[Tevk_Paydasi] = @_Tevk_Paydasi,
    					[VFDekontisl_FID] = @_VFDekontisl_FID,
    					[EFaturaDurumu] = @_EFaturaDurumu,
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
    
    					INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Fatura güncellendi. Fatura ID: ' + CONVERT(VARCHAR(20), @_FaturaID))
    
    					UPDATE TABLODEGKISI WITH(READPAST) SET DE_KULLANICI_ID = @KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @KullaniciID), DEGISMETARIHI = @_TARIH, DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'FATURA' AND Tablo_FID = @_FaturaID
    
    					------------- Irsaliye Update -------------------
    
    IF( @_IrsaliyeId != -1 )
    BEGIN
    
    IF(@_IrsaliyeNo IS NULL)
    					BEGIN
    						SET @_IrsaliyeNo = (SELECT TOP 1 IRSALIYENO FROM IRSALIYE WITH(NOLOCK) WHERE Fatura_FID = @_FaturaID)
    					END
    
    					UPDATE [dbo].[IRSALIYE] WITH(READPAST) SET
    					Fatura_FID = @_FaturaID,
    					CariKart_FID = @CariKart_FID,
    					Plasiyer_FID = @Plasiyer_FID,
    					SevkAdres_FID = @SevkAdres_FID,
    					IRSALIYENO = @_IrsaliyeNo,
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
    					DRM = (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'F' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'F' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN NULL WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN NULL END),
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
    				WHERE Irsaliye_ID = @_IrsaliyeId
    
    					INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Irsaliye guncellendi. Irsaliye ID: ' + CONVERT(VARCHAR(20), @_IrsaliyeId))
    
    					UPDATE TABLODEGKISI WITH(READPAST) SET DE_KULLANICI_ID = @KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @KullaniciID), DEGISMETARIHI = @_TARIH, DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'IRSALIYE' AND Tablo_FID = @_IrsaliyeId
    
    END
    ELSE
    BEGIN
    set @_IrsaliyeId = null
    END
    
    					------------------------------------------------
    				END
    
    				---------------FaturaDT Isleniyor---------------------
    				------ Degiskenler
    					DECLARE @Adet INT = (SELECT COUNT(FaturaDT_ID) FROM @FDT)
    					DECLARE @Id INT = 0
    					------ Islemler
    					WHILE (@Id < @Adet)
    					BEGIN
    						IF (ISNULL((SELECT FaturaDT_ID FROM @FDT WHERE SiraID = @Id),-1) <= 0)
    						BEGIN
    							------ TMP Insert islemi
    
    							declare @faturaDTUUID varchar(50) = NEWID()
    
    							INSERT INTO TMP (Belge) VALUES ('Fatura')
    							DECLARE @tmpNo INT = SCOPE_IDENTITY()
    
    							------ Maliyet Aliniyor
    							DECLARE @SatirStokId INT = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id)
    							DECLARE @Maliyet DECIMAL(18, 6) = (SELECT ROUND((KDVSIZTOPLAM - ISNULL(ALTIND, 0) - ISNULL(INDTL, 0)), 2) FROM @FDT WHERE SiraID = @Id)/(SELECT ISNULL(MIKTARI, 0) FROM @FDT WHERE SiraID = @Id)
    
    							------ INSERT islemi
    							INSERT INTO [dbo].[FATURADT] ([FaturaDT_FID], [Fatura_FID], [Irsaliye_FID], [StokKart_FID], [CariKart_FID], [SiparisDT_FID], [FFFaturaDT_FID], [IndMasHiz_FID], [FasonDT_FID], [Depolar_FID], [Depolar_FID2], [Seriler_FID], [TMP_Serino], [ISLEMTARIHI], [DONEM], [TURU], [CARIKODU], [ACIKLAMA], [GIRENMIKTAR], [CIKANMIKTAR], [MIKTARI], [REFBIRIMI], [REFCARP], [BIRIMI], [BIRIMFIYAT], [PARABIRIMI], [TOPLAM], [OZELKOD], [MASRAF], [IND], [INDTL], [KDV], [KDVTL], [FATURANO], [IRSALIYENO], [DVZBIRIMFIYAT], [STOKDOVIZEDERI], [IND2], [IND3], [IND4], [SEVKTARIHI], [BIRIMMALIYET], [TOPLAMMALIYET], [IRSALIYETARIHI], [SATICIPRIMORANI], [SATICIPRIMI], [KODU], [KALAN], [ALTIND], [DVZBIRIMMALIYETI], [DVZTOPLAMMALIYET], [OZELKOD2], [SATIR], [OTV], [OTVTUTARI], [BARKOD], [KDVSIZTOPLAM], [IR_SATIR], [TEVKIFAT_KDVSI], [SEVIYE], [KALANTUTAR], [FFTUTARI], [BAGLIMASRAF], [ISLEMTIPI], [LOKASYON], [KARSILOKASYON], [CARIADI], [EKFIYAT1], [EKFIYAT2], [EKACIKLAMA], [OZELKOD3], [EKALAN], [TOTALSTOK], [SATIRTUTARI], [SATIRKARI], [STOKDOVIZI], [IS_IRSALIYEDEN], [ISLEMKODU], [OzelKod_FID], [OzelKod2_FID], [OzelKod3_FID], [ANABIRIMFIYAT], [GC_Tipi], [SATIRKARORANI], [Upt_Flg], [KarDurum], [HazirMiktar], [DeleteDateTime], [URETICIKODU], [TakimiBozma], [Miktar2], [Miktar3], [EKALAN1], [EKALAN2], [SiparisDT_FID2], [KRS_KONSINYE], [KonsinyeFaturaDT_FID], [SECIM], [OncekiAlis], [Kalite], [Miktar4], [KdvEderiTL], [SatirEderiTL], [TakimUrun], [EkVergiler], [MatrahEkVergi], [Depozito], [DigerDoviz], [DigerDovizFiyat], Fatura_UUID, FaturaDT_UUID)
    							SELECT FaturaDT_FID, @_FaturaID, @_IrsaliyeId, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, (0 - @tmpNo), ISLEMTARIHI, ISNULL(DONEM,@_DONEM), TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, ISNULL(REFCARP, 1), BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, @_FATURANO, @_IrsaliyeNo, (CASE WHEN TURU <> 'Iskonto' THEN BIRIMFIYAT ELSE 0 END), (CASE WHEN TURU <> 'Iskonto' THEN TOPLAM ELSE 0 END), IND2, IND3, IND4, SEVKTARIHI, @Maliyet, (@Maliyet * MIKTARI), IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, @Maliyet, (@Maliyet * MIKTARI), OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, ROUND(KDVSIZTOPLAM, 2), IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN,
    							/*[TOTALSTOK]*/  MIKTARI,
    							/*[SATIRTUTARI]*/ROUND((KDVSIZTOPLAM - ISNULL(ALTIND, 0) - ISNULL(INDTL, 0)), 2),
    							/*[SATIRKARI]*/  ROUND((KDVSIZTOPLAM - ISNULL(ALTIND, 0) - ISNULL(INDTL, 0) - ISNULL((ISNULL(@Maliyet, 0) * MIKTARI), 0)), 2),
    							STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, 1, KarDurum, HazirMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, Miktar4, KDVTL,
    							/*SatirEderiTL*/ ROUND((KDVSIZTOPLAM - ISNULL(ALTIND, 0) - ISNULL(INDTL, 0)), 2), TakimUrun, EkVergiler, MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat, @faturaUUID, @faturaDTUUID FROM @FDT WHERE SiraID = @Id
    
    							DECLARE @FDTID INT =  SCOPE_IDENTITY()
    
    							if((select ISNULL(fdt.TakimUrun, 0) from @FDT as fdt WHERE fdt.SiraID = @Id) = 1)
    							BEGIN
    								/*giriş çıkış işlemlerini yap*/
    								DECLARE	@stokFisi_id2 int
    									EXEC	[dbo].[__CikisStokFisiKaydet]
    											@fatura_FID = @_FaturaID, @islemKodu = N'ST_UretimCikis',
    											@stokFisi_id2 = @stokFisi_id2 OUTPUT
    
    								DECLARE	@stokFisi_id int
    									EXEC	[dbo].[__GirisStokFisiKaydet]
    										@siparis_FID = null, @siparisDT_FID = null,
    										@fatura_FID = @_FaturaID, @islemKodu = N'ST_UretimGiris',
    										@stokFisi_id = @stokFisi_id OUTPUT
    
    								DECLARE @SatirMiktar decimal(18,6) = (SELECT MIKTARI FROM @FDT WHERE SiraID = @Id)
    									EXEC	[dbo].[__GirisStokFisiDTKaydet]
    										@stokFisi_FID = @stokFisi_id,
    										@stokKart_FID = @SatirStokId,
    										@siparisDT_FID = NULL,
    										@miktar = @SatirMiktar
    
    									EXEC	[dbo].[__TekliCikisStokFisiDTKaydet]
    										@fatura_FID = @FDTID,
    										@siparisDT_FIDsi = null,
    										@anaMiktar = @SatirMiktar,
    										@stokFisi_FID = @stokFisi_id2
    							END
    
    
    
    							INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Fatura detay kaydedildi. Fatura Detay ID: ' + CONVERT(VARCHAR(20), @FDTID))
    
    							INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('FATURADT', (SELECT ISLEMTARIHI FROM @FDT WHERE SiraID = @Id), (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @FDTID)
    
    							--------- Alt Stok Kaydı
    							IF((SELECT AltStokSablonu_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id)) IS NOT NULL)
    							BEGIN
    								INSERT INTO [dbo].[ALTSTOK] (BOYUT1_FID, BOYUT2_FID, Fatura_FID, Irsaliye_FID, FaturaDT_FID, StokKart_FID, MIKTARI, BIRIMI, Depolar_FID, GIRENMIKTAR, CIKANMIKTAR, AltStokSablonu_FID, REFCARP, BoyutAdresi, GC_Tipi, Fatura_UUID, FaturaDT_UUID) VALUES (
    								(SELECT i.ITEMS FROM dbo.__SPLITSTRING((SELECT EKALAN1 FROM @FDT WHERE SiraID = @Id),'-') AS i WHERE i.ID = 1),
    								(SELECT i.ITEMS FROM dbo.__SPLITSTRING((SELECT EKALAN1 FROM @FDT WHERE SiraID = @Id),'-') AS i WHERE i.ID = 2),
    								@_FaturaID, @_IrsaliyeId, @FDTID,
    								(SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id),
    								(SELECT MIKTARI FROM @FDT WHERE SiraID = @Id),
    								(SELECT BIRIMI FROM @FDT WHERE SiraID = @Id),
    								(SELECT Depolar_FID FROM @FDT WHERE SiraID = @Id),
    								(SELECT GIRENMIKTAR FROM @FDT WHERE SiraID = @Id),
    								(SELECT CIKANMIKTAR FROM @FDT WHERE SiraID = @Id),
    								(SELECT AltStokSablonu_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id)),
    								(SELECT ISNULL(REFCARP, 1) FROM @FDT WHERE SiraID = @Id),
    								REPLACE((SELECT EKALAN1 FROM @FDT WHERE SiraID = @Id),'-','.'),
    								(SELECT CASE WHEN GIRENMIKTAR IS NOT NULL THEN '1' ELSE '2' END FROM @FDT WHERE SiraID = @ID),
    								(select FATURA.Fatura_UUID from FATURA where FATURA.Fatura_ID = @_FaturaID),
    								(select FATURADT.FaturaDT_UUID from FATURADT where FATURADT.FaturaDT_ID = @FDTID)
    								)
    
    								DECLARE @StokID INT = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id)
    							END
    							---------
    
    							IF((SELECT ISNULL(GununUrunu, 0) FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id)) = 1 )
    BEGIN
    
    DECLARE	@ReceteTutari decimal(18, 6)
    declare @stokidUretim int = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id)
    if exists(select __URETIMRCT.UretimRct_ID from __URETIMRCT where __URETIMRCT.StokKart_FID = @stokidUretim)
    BEGIN
    declare @stokMiktarUretim decimal(18,6) = (SELECT MIKTARI FROM @FDT WHERE SiraID = @Id)
    EXEC	[dbo].[__HizliUretim]
    		@GelenStokKartId = @stokidUretim,
    		@GelenFaturaDtId = @FDTID,
    		@GelenMiktar = @stokMiktarUretim,
    		@GelenUstFisId = -1,
    		@ReceteTutari = @ReceteTutari OUTPUT
    
    END
    END
    							------
    						END
    						ELSE
    						BEGIN
    
    IF exists ( select URETICIKODU from @FDT where SiraID = @Id and URETICIKODU='1')
    BEGIN
    
    UPDATE FATURADT WITH(READPAST) SET [FaturaDT_FID] = tr.FaturaDT_FID, [Fatura_FID] = @_FaturaID, [Irsaliye_FID] = @_IrsaliyeId, [StokKart_FID] = tr.StokKart_FID, [CariKart_FID] = tr.CariKart_FID, [SiparisDT_FID] = tr.SiparisDT_FID, [FFFaturaDT_FID] = tr.FFFaturaDT_FID, [IndMasHiz_FID] = tr.IndMasHiz_FID, [FasonDT_FID] = tr.FasonDT_FID, [Depolar_FID] = tr.Depolar_FID, [Depolar_FID2] = tr.Depolar_FID2, [Seriler_FID] = tr.Seriler_FID, [TMP_Serino] = tr.TMP_Serino, [ISLEMTARIHI] = tr.ISLEMTARIHI, [DONEM] = ISNULL(tr.DONEM, @_DONEM), [TURU] = tr.TURU, [CARIKODU] = tr.CARIKODU, [ACIKLAMA] = tr.ACIKLAMA, [GIRENMIKTAR] = tr.GIRENMIKTAR, [CIKANMIKTAR] = tr.CIKANMIKTAR, [MIKTARI] = tr.MIKTARI, [REFBIRIMI] = tr.REFBIRIMI, [REFCARP] = ISNULL(tr.REFCARP, 1), [BIRIMI] = tr.BIRIMI, [BIRIMFIYAT] = tr.BIRIMFIYAT, [PARABIRIMI] = tr.PARABIRIMI, [TOPLAM] = tr.TOPLAM, [OZELKOD] = tr.OZELKOD, [MASRAF] = tr.MASRAF, [IND] = tr.IND, [INDTL] = tr.INDTL, [KDV] = tr.KDV, [KDVTL] = tr.KDVTL, [FATURANO] = @_FATURANO, [IRSALIYENO] = @_IrsaliyeNo, [DVZBIRIMFIYAT] = (CASE WHEN tr.TURU <> 'Iskonto' THEN tr.BIRIMFIYAT ELSE 0 END), [STOKDOVIZEDERI] = (CASE WHEN tr.TURU <> 'Iskonto' THEN tr.TOPLAM ELSE 0 END), [IND2] = tr.IND2, [IND3] = tr.IND3, [IND4] = tr.IND4, [SEVKTARIHI] = tr.SEVKTARIHI, [BIRIMMALIYET] = tr.BIRIMMALIYET, [TOPLAMMALIYET] = (@Maliyet * tr.MIKTARI), [IRSALIYETARIHI] = tr.IRSALIYETARIHI, [SATICIPRIMORANI] = tr.SATICIPRIMORANI, [SATICIPRIMI] = tr.SATICIPRIMI, [KODU] = tr.KODU, [KALAN] = tr.KALAN, [ALTIND] = tr.ALTIND, [DVZBIRIMMALIYETI] = tr.DVZBIRIMMALIYETI, [DVZTOPLAMMALIYET] = (@Maliyet * tr.MIKTARI), [OZELKOD2] = tr.OZELKOD2, [SATIR] = tr.SATIR, [OTV] = tr.OTV, [OTVTUTARI] = tr.OTVTUTARI, [BARKOD] = tr.BARKOD,
    							[KDVSIZTOPLAM] = ROUND(tr.KDVSIZTOPLAM, 2), [IR_SATIR] = tr.IR_SATIR, [TEVKIFAT_KDVSI] = tr.TEVKIFAT_KDVSI, [SEVIYE] = tr.SEVIYE, [KALANTUTAR] = tr.KALANTUTAR, [FFTUTARI] = tr.FFTUTARI, [BAGLIMASRAF] = tr.BAGLIMASRAF, [ISLEMTIPI] = tr.ISLEMTIPI, [LOKASYON] = tr.LOKASYON, [KARSILOKASYON] = tr.KARSILOKASYON, [CARIADI] = tr.CARIADI, [EKFIYAT1] = tr.EKFIYAT1, [EKFIYAT2] = tr.EKFIYAT2, [EKACIKLAMA] = tr.EKACIKLAMA, [OZELKOD3] = tr.OZELKOD3, [EKALAN] = tr.EKALAN, [TOTALSTOK] = tr.MIKTARI,
    							[SATIRTUTARI] = ROUND((tr.KDVSIZTOPLAM - ISNULL(tr.ALTIND, 0) - ISNULL(tr.INDTL, 0)), 2),
    							[SATIRKARI] = ROUND((tr.KDVSIZTOPLAM - ISNULL(tr.ALTIND, 0) - ISNULL(tr.INDTL, 0) - ISNULL((ISNULL(@Maliyet, 0) * tr.MIKTARI), 0)), 2),
    							[STOKDOVIZI] = tr.STOKDOVIZI, [IS_IRSALIYEDEN] = tr.IS_IRSALIYEDEN, [ISLEMKODU] = tr.ISLEMKODU, [OzelKod_FID] = tr.OzelKod_FID, [OzelKod2_FID] = tr.OzelKod2_FID, [OzelKod3_FID] = tr.OzelKod3_FID, [ANABIRIMFIYAT] = tr.ANABIRIMFIYAT, [GC_Tipi] = tr.GC_Tipi, [SATIRKARORANI] = tr.SATIRKARORANI, [Upt_Flg] = tr.Upt_Flg, [KarDurum] = tr.KarDurum, [HazirMiktar] = tr.HazirMiktar, [DeleteDateTime] = tr.DeleteDateTime, [URETICIKODU] = null, [TakimiBozma] = tr.TakimiBozma, [Miktar2] = tr.Miktar2, [Miktar3] = tr.Miktar3, [EKALAN1] = tr.EKALAN1, [EKALAN2] = tr.EKALAN2, [SiparisDT_FID2] = tr.SiparisDT_FID2, [KRS_KONSINYE] = tr.KRS_KONSINYE, [KonsinyeFaturaDT_FID] = tr.KonsinyeFaturaDT_FID, [SECIM] = tr.SECIM, [OncekiAlis] = tr.OncekiAlis, [Kalite] = tr.Kalite, [Miktar4] = tr.Miktar4,
    							[KdvEderiTL] = tr.KDVTL,
    							[SatirEderiTL] = ROUND((tr.KDVSIZTOPLAM - ISNULL(tr.ALTIND, 0) - ISNULL(tr.INDTL, 0)), 2), [TakimUrun] = tr.TakimUrun, [EkVergiler] = tr.EkVergiler, [MatrahEkVergi] = tr.MatrahEkVergi, [Depozito] = tr.Depozito, [DigerDoviz] = tr.DigerDoviz, [DigerDovizFiyat] = tr.DigerDovizFiyat FROM @FDT AS tr INNER JOIN FATURADT ON tr.FaturaDT_ID = FATURADT.FaturaDT_ID WHERE tr.SiraID = @Id
    
    							INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Fatura detay guncellendi. Fatura detay ID: ' + CONVERT(VARCHAR(20), (SELECT FaturaDT_ID FROM @FDT WHERE SiraID = @Id)))
    
    							UPDATE TABLODEGKISI WITH(READPAST) SET DE_KULLANICI_ID = @KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @KullaniciID), DEGISMETARIHI = (SELECT ISLEMTARIHI FROM @FDT WHERE SiraID = @Id), DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'FATURADT' AND Tablo_FID = (SELECT FaturaDT_ID FROM @FDT WHERE SiraID = @Id)
    
    							--------- Alt Stok Guncelleme
    							IF((SELECT AltStokSablonu_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id)) IS NOT NULL)
    							BEGIN
    								UPDATE [dbo].[ALTSTOK] WITH(READPAST) SET
    								BOYUT1_FID = (SELECT i.ITEMS FROM dbo.__SPLITSTRING((SELECT EKALAN1 FROM @FDT WHERE SiraID = @Id),'-') AS i WHERE i.ID = 1),
    								BOYUT2_FID = (SELECT i.ITEMS FROM dbo.__SPLITSTRING((SELECT EKALAN1 FROM @FDT WHERE SiraID = @Id),'-') AS i WHERE i.ID = 2),
    								Fatura_FID = @_FaturaID, Irsaliye_FID = @_IrsaliyeId,
    								StokKart_FID = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id),
    								MIKTARI = (SELECT MIKTARI FROM @FDT WHERE SiraID = @Id),
    								BIRIMI = (SELECT BIRIMI FROM @FDT WHERE SiraID = @Id),
    								Depolar_FID = (SELECT Depolar_FID FROM @FDT WHERE SiraID = @Id),
    								GIRENMIKTAR = (SELECT GIRENMIKTAR FROM @FDT WHERE SiraID = @Id),
    								CIKANMIKTAR = (SELECT CIKANMIKTAR FROM @FDT WHERE SiraID = @Id),
    								AltStokSablonu_FID = (SELECT AltStokSablonu_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id)),
    								REFCARP = (SELECT ISNULL(REFCARP, 1) FROM @FDT WHERE SiraID = @Id),
    								BoyutAdresi = REPLACE((SELECT EKALAN1 FROM @FDT WHERE SiraID = @Id),'-','.'),
    								GC_Tipi = (SELECT CASE WHEN GIRENMIKTAR IS NOT NULL THEN '1' ELSE '2' END FROM @FDT WHERE SiraID = @ID)
    								WHERE FaturaDT_FID = (SELECT FaturaDT_ID FROM @FDT WHERE SiraID = @Id)
    
    								DECLARE @_StokID INT = (SELECT StokKart_FID FROM @FDT WHERE SiraID = @Id)
    							END
    
    END
    
    							---------
    						END
    						SET @Id = @Id +1
    					END
    				------------------------------------------------------
    
    				------------- Odemeler Isleniyor -------------------
    				DECLARE @_IslemACIKLAMA varchar(100)
    				IF(@_FATURANO IS NOT NULL)
    				BEGIN
    					SET @_IslemACIKLAMA = (@_FATURANO + ' nolu fatura kapatma işlemi')
    				END
    				ELSE
    				BEGIN
    					SET @_IslemACIKLAMA = (@_FATURANO + ' ID''li fatura kapatma işlemi')
    				END
    
    				IF(@_OdemeSekli = 'Nakit')
    				BEGIN
    
    						--DECLARE @KasaIslemSeriNo NVARCHAR(30), @KasaIslemKodu VARCHAR(25) = (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'KS_Tahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'KS_Odeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'KS_Tahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'KS_Odeme' END)
    						--EXEC SP$GetLastSeriNo 'KASAISLEM', 'SERINO', @_firstChar, @KasaIslemKodu, @KasaIslemSeriNo OUTPUT
    
    						INSERT INTO [dbo].[KASAISLEM] 				(KasaKart_FID, HESAPKODU, HESAPADI, TARIH, ISLEMTIPI, BORC, ALACAK, Fatura_FID, Plasiyer_FID, CariKart_FID, SAAT, BELGENO, OZELKOD, ACIKLAMA, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, IslemKodu, DONEMNO, ONAY, OzelKod_FID, BakiyeBorc, BakiyeAlacak, Rota, Muhasebe, Sube_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, Adresi, KasaIslem_UUID, Fatura_UUID)
    						VALUES (@_KasaID, @_HESAPKODU, @_HESAPADI, @_TARIH, (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'Tahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'Odeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'Tahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'Odeme' END), @_OdemeTutariBorc, @_OdemeTutariAlacak, @_FaturaID, @_Plasiyer_FID, @_CariKart_FID, @_SAAT, @_BELGENO, @_OZELKOD, @_IslemACIKLAMA, @_OdemeTutariBorc, @_OdemeTutariAlacak, @_OdemeTutariBorc, @_OdemeTutariAlacak, @_PARABIRIMI, @_ISLEMKURU, @_CARIKURU, @_CARIDOVIZI, @_FATURANO, (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'KS_Tahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'KS_Odeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'KS_Tahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'KS_Odeme' END), @_DONEMNO, @_ONAY, @_OzelKod_FID, @_BakiyeBorc, @_BakiyeAlacak, @_Rota, @_Muhasebe, @_Sube_FID, @_FaizTarihi, @_VadeUygula, @_VFDekontisl_FID, @_VadeFarki,1, @_Yazarkasa, NEWID(), @faturaUUID)
    
    						DECLARE @KasaIslemId INT = (SELECT SCOPE_IDENTITY())
    
    						INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Kasa islem kaydedildi. Kasa islem ID: ' + CONVERT(VARCHAR(20), @KasaIslemId) + ' Tutar: ' + CONVERT(VARCHAR(20), ISNULL(@_OdemeTutariBorc,@_OdemeTutariAlacak)))
    
    						INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('KASAISLEM', @_TARIH, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @KasaIslemId)
    				END
    				ELSE IF(@_OdemeSekli = 'KrediKarti')
    				BEGIN
    
    						--DECLARE @BankaIslemSeriNo NVARCHAR(30), @BankaIslemKodu VARCHAR(25) = (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'BN_PosKartOdeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'BN_PosKartOdeme' END)
    						--EXEC SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', @_firstChar, @BankaIslemKodu, @BankaIslemSeriNo OUTPUT
    
    						INSERT INTO [dbo].[BANKAISLEM]
    				(BankaKart_FID, Fatura_FID, CariKart_FID, Plasiyer_FID, BANKAHESAPNO, BANKAHESAPADI, CARIHESAPNO, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, MASRAF, CARIHESAPADI, IslemKodu, DONEMNO, ONAY, OzelKod_FID, BakiyeBorc, BakiyeAlacak, Muhasebe, Sube_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, Rota, TaksitliToplam, BankaIslem_UUID, Fatura_UUID)
    						VALUES (@_BankaID, @_FaturaID, @_CariKart_FID, @_Plasiyer_FID, (SELECT HESAPNO FROM BANKAKART WITH(NOLOCK) WHERE BankaKart_ID = @_BankaID), (SELECT HESAPADI FROM BANKAKART WITH(NOLOCK) WHERE BankaKart_ID = @_BankaID), @_HESAPKODU, (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'Pos Kart Tahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'Pos Kart Odeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'Pos Kart Tahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'Pos Kart Odeme' END) ,@_TARIH, @_SAAT, @_OZELKOD, @_BELGENO, @_IslemACIKLAMA, @_OdemeTutariBorc, @_OdemeTutariAlacak, @_OdemeTutariBorc, @_OdemeTutariAlacak, @_OdemeTutariBorc, @_OdemeTutariAlacak, @_PARABIRIMI, @_ISLEMKURU, @_CARIKURU, @_CARIDOVIZI, @_FATURANO, @_MASRAF, @_HESAPADI, (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'BN_PosKartOdeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'BN_PosKartOdeme' END), @_DONEMNO, @_ONAY, @_OzelKod_FID, @_BakiyeBorc, @_BakiyeAlacak, @_Muhasebe, @_Sube_FID, @_FaizTarihi, @_VadeUygula, @_VFDekontisl_FID, @_VadeFarki, 1, @_Rota, ISNULL(@_OdemeTutariBorc, 0) +  ISNULL(@_OdemeTutariAlacak, 0), NEWID(), @faturaUUID)
    
    						DECLARE @BankaIslemId INT = (SELECT SCOPE_IDENTITY())
    
    						INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Banka islem kaydedildi. Banka islem ID: ' + CONVERT(VARCHAR(20), @BankaIslemId) + ' Tutar: ' + CONVERT(VARCHAR(20), ISNULL(@_OdemeTutariBorc, @_OdemeTutariAlacak)))
    
    						INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('BANKAISLEM', @_TARIH, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @BankaIslemId)
    				END
    				ELSE IF(@_OdemeSekli = 'Banka Havalesi')
    				BEGIN
    
    						--DECLARE @BankaIslemSeriNo NVARCHAR(30), @BankaIslemKodu VARCHAR(25) = (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'BN_PosKartOdeme' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'BN_PosKartTahsil' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'BN_PosKartOdeme' END)
    						--EXEC SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', @_firstChar, @BankaIslemKodu, @BankaIslemSeriNo OUTPUT
    
    						INSERT INTO [dbo].[BANKAISLEM]
    				(BankaKart_FID, Fatura_FID, CariKart_FID, Plasiyer_FID, BANKAHESAPNO, BANKAHESAPADI, CARIHESAPNO, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, MASRAF, CARIHESAPADI, IslemKodu, DONEMNO, ONAY, OzelKod_FID, BakiyeBorc, BakiyeAlacak, Muhasebe, Sube_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, Rota, TaksitliToplam, BankaIslem_UUID, Fatura_UUID)
    						VALUES (@_BankaID, @_FaturaID, @_CariKart_FID, @_Plasiyer_FID, (SELECT HESAPNO FROM BANKAKART WITH(NOLOCK) WHERE BankaKart_ID = @_BankaID), (SELECT HESAPADI FROM BANKAKART WITH(NOLOCK) WHERE BankaKart_ID = @_BankaID), @_HESAPKODU, (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'Gelen Havale' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'Gönderilen Havale' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'Gelen Havale' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'Gönderilen Havale' END) ,@_TARIH, @_SAAT, @_OZELKOD, @_BELGENO, @_IslemACIKLAMA, @_OdemeTutariBorc, @_OdemeTutariAlacak, @_OdemeTutariBorc, @_OdemeTutariAlacak, @_OdemeTutariBorc, @_OdemeTutariAlacak, @_PARABIRIMI, @_ISLEMKURU, @_CARIKURU, @_CARIDOVIZI, @_FATURANO, @_MASRAF, @_HESAPADI, (CASE WHEN @_ISLEMTIPI = 'Satış Faturası' THEN 'BN_GelenHavale' WHEN @_ISLEMTIPI = 'Satış İade Faturası' THEN 'BN_GonderilenHavale' WHEN @_ISLEMTIPI = 'Konsinye Çıkış' THEN 'BN_GelenHavale' WHEN @_ISLEMTIPI = 'Konsinye Giriş' THEN 'BN_GonderilenHavale' END), @_DONEMNO, @_ONAY, @_OzelKod_FID, @_BakiyeBorc, @_BakiyeAlacak, @_Muhasebe, @_Sube_FID, @_FaizTarihi, @_VadeUygula, @_VFDekontisl_FID, @_VadeFarki, 1, @_Rota, ISNULL(@_OdemeTutariBorc, 0) +  ISNULL(@_OdemeTutariAlacak, 0), NEWID(), @faturaUUID)
    
    						DECLARE @HavaleIslemId INT = (SELECT SCOPE_IDENTITY())
    
    						INSERT INTO __SQLLOG (SorguAdi, Loglar) VALUES ('__FaturaIslemleri', 'Havale kaydedildi. Havale islem ID: ' + CONVERT(VARCHAR(20), @BankaIslemId) + ' Tutar: ' + CONVERT(VARCHAR(20), ISNULL(@_OdemeTutariBorc, @_OdemeTutariAlacak)))
    
    						INSERT INTO TABLODEGKISI (DOSYAADI, EKLEMETARIHI, EKLEMESAATI, EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID) VALUES ('BANKAISLEM', @_TARIH, (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)), @KullaniciID, (SELECT ADISOYADI FROM VerimSQL..KULLANICI WITH(NOLOCK) WHERE Kullanici_ID = @KullaniciID), @BankaIslemId)
    				END
    				COMMIT TRANSACTION
    
    				SET @hataVar = 0
    		END TRY
    		BEGIN CATCH
    			IF @@TRANCOUNT > 0
    				ROLLBACK TRANSACTION
    
    			DECLARE @ErrorNumber INT = (SELECT ERROR_NUMBER()), @ErrorSeverity INT = (SELECT ERROR_SEVERITY()), @ErrorState INT = (SELECT ERROR_STATE()), @ErrorLine INT = (SELECT ERROR_LINE()), @ErrorProcedure NVARCHAR(128) = (SELECT ERROR_PROCEDURE()), @ErrorMessage NVARCHAR(4000) = (SELECT ERROR_MESSAGE())
    			INSERT INTO __SQLHATALARI SELECT @ErrorNumber, @ErrorSeverity, @ErrorState, @ErrorProcedure, @ErrorLine, @ErrorMessage, '', GETDATE()
    		END CATCH
    	END
    
    
    
    	SELECT @_FaturaID
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaIslemleri.md`</small>
