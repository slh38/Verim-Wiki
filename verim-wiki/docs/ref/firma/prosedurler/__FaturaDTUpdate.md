# __FaturaDTUpdate

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> FATURADT satırının tüm kolonlarını parametrelerle güncelleyen SP; değiştiren kullanıcıyı TABLODEGKISI'ne yazar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KullaniciID` | int |  |
| 2 | `@faturaDTID` | int |  |
| 3 | `@FaturaDT_FID` | int |  |
| 4 | `@Fatura_FID` | int |  |
| 5 | `@Irsaliye_FID` | int |  |
| 6 | `@StokKart_FID` | int |  |
| 7 | `@CariKart_FID` | int |  |
| 8 | `@SiparisDT_FID` | int |  |
| 9 | `@FFFaturaDT_FID` | int |  |
| 10 | `@IndMasHiz_FID` | int |  |
| 11 | `@FasonDT_FID` | int |  |
| 12 | `@Depolar_FID` | int |  |
| 13 | `@Depolar_FID2` | int |  |
| 14 | `@Seriler_FID` | int |  |
| 15 | `@TMP_Serino` | int |  |
| 16 | `@ISLEMTARIHI` | datetime |  |
| 17 | `@DONEM` | varchar(10) |  |
| 18 | `@TURU` | varchar(10) |  |
| 19 | `@CARIKODU` | varchar(20) |  |
| 20 | `@ACIKLAMA` | varchar(100) |  |
| 21 | `@GIRENMIKTAR` | decimal(18,6) |  |
| 22 | `@CIKANMIKTAR` | decimal(18,6) |  |
| 23 | `@MIKTARI` | decimal(18,6) |  |
| 24 | `@REFBIRIMI` | varchar(10) |  |
| 25 | `@REFCARP` | decimal(18,6) |  |
| 26 | `@BIRIMI` | varchar(10) |  |
| 27 | `@BIRIMFIYAT` | decimal(18,6) |  |
| 28 | `@PARABIRIMI` | varchar(5) |  |
| 29 | `@TOPLAM` | decimal(18,6) |  |
| 30 | `@OZELKOD` | varchar(20) |  |
| 31 | `@MASRAF` | decimal(18,6) |  |
| 32 | `@IND` | decimal(18,6) |  |
| 33 | `@INDTL` | decimal(18,6) |  |
| 34 | `@KDV` | decimal(18,6) |  |
| 35 | `@KDVTL` | decimal(18,6) |  |
| 36 | `@FATURANO` | varchar(20) |  |
| 37 | `@IRSALIYENO` | varchar(20) |  |
| 38 | `@DVZBIRIMFIYAT` | decimal(18,6) |  |
| 39 | `@STOKDOVIZEDERI` | decimal(18,6) |  |
| 40 | `@IND2` | decimal(18,6) |  |
| 41 | `@IND3` | decimal(18,6) |  |
| 42 | `@IND4` | decimal(18,6) |  |
| 43 | `@SEVKTARIHI` | datetime |  |
| 44 | `@BIRIMMALIYET` | decimal(18,6) |  |
| 45 | `@TOPLAMMALIYET` | decimal(18,6) |  |
| 46 | `@IRSALIYETARIHI` | datetime |  |
| 47 | `@SATICIPRIMORANI` | decimal(18,6) |  |
| 48 | `@SATICIPRIMI` | decimal(18,6) |  |
| 49 | `@KODU` | varchar(30) |  |
| 50 | `@KALAN` | decimal(18,6) |  |
| 51 | `@ALTIND` | decimal(18,6) |  |
| 52 | `@DVZBIRIMMALIYETI` | decimal(18,6) |  |
| 53 | `@DVZTOPLAMMALIYET` | decimal(18,6) |  |
| 54 | `@OZELKOD2` | varchar(20) |  |
| 55 | `@SATIR` | varchar(8) |  |
| 56 | `@OTV` | decimal(18,6) |  |
| 57 | `@OTVTUTARI` | decimal(18,6) |  |
| 58 | `@BARKOD` | varchar(30) |  |
| 59 | `@KDVSIZTOPLAM` | decimal(18,6) |  |
| 60 | `@IR_SATIR` | varchar(8) |  |
| 61 | `@TEVKIFAT_KDVSI` | decimal(18,6) |  |
| 62 | `@SEVIYE` | smallint |  |
| 63 | `@KALANTUTAR` | decimal(18,6) |  |
| 64 | `@FFTUTARI` | decimal(18,6) |  |
| 65 | `@BAGLIMASRAF` | decimal(18,6) |  |
| 66 | `@ISLEMTIPI` | varchar(25) |  |
| 67 | `@LOKASYON` | varchar(20) |  |
| 68 | `@KARSILOKASYON` | varchar(20) |  |
| 69 | `@CARIADI` | varchar(75) |  |
| 70 | `@EKFIYAT1` | decimal(18,6) |  |
| 71 | `@EKFIYAT2` | decimal(18,6) |  |
| 72 | `@EKACIKLAMA` | varchar(60) |  |
| 73 | `@OZELKOD3` | varchar(20) |  |
| 74 | `@EKALAN` | varchar(25) |  |
| 75 | `@TOTALSTOK` | decimal(18,6) |  |
| 76 | `@SATIRTUTARI` | decimal(18,6) |  |
| 77 | `@SATIRKARI` | decimal(18,6) |  |
| 78 | `@STOKDOVIZI` | varchar(10) |  |
| 79 | `@IS_IRSALIYEDEN` | bit |  |
| 80 | `@ISLEMKODU` | varchar(25) |  |
| 81 | `@OzelKod_FID` | int |  |
| 82 | `@OzelKod2_FID` | int |  |
| 83 | `@OzelKod3_FID` | int |  |
| 84 | `@ANABIRIMFIYAT` | decimal(18,6) |  |
| 85 | `@GC_Tipi` | smallint |  |
| 86 | `@SATIRKARORANI` | decimal(18,6) |  |
| 87 | `@Upt_Flg` | smallint |  |
| 88 | `@KarDurum` | smallint |  |
| 89 | `@HazirMiktar` | decimal(18,6) |  |
| 90 | `@DeleteDateTime` | datetime |  |
| 91 | `@URETICIKODU` | varchar(20) |  |
| 92 | `@TakimiBozma` | bit |  |
| 93 | `@Miktar2` | decimal(18,6) |  |
| 94 | `@Miktar3` | decimal(18,6) |  |
| 95 | `@EKALAN1` | varchar(20) |  |
| 96 | `@EKALAN2` | varchar(20) |  |
| 97 | `@SiparisDT_FID2` | int |  |
| 98 | `@KRS_KONSINYE` | decimal(18,6) |  |
| 99 | `@KonsinyeFaturaDT_FID` | int |  |
| 100 | `@SECIM` | bit |  |
| 101 | `@OncekiAlis` | decimal(18,6) |  |
| 102 | `@Kalite` | decimal(18,6) |  |
| 103 | `@Miktar4` | decimal(18,6) |  |
| 104 | `@KdvEderiTL` | decimal(18,6) |  |
| 105 | `@SatirEderiTL` | decimal(18,6) |  |
| 106 | `@TakimUrun` | bit |  |
| 107 | `@EkVergiler` | decimal(18,6) |  |
| 108 | `@MatrahEkVergi` | decimal(18,6) |  |
| 109 | `@Depozito` | smallint |  |
| 110 | `@DigerDoviz` | varchar(5) |  |
| 111 | `@DigerDovizFiyat` | decimal(18,6) |  |
| 112 | `@InsertTriggerProcCalisti` | tinyint |  |
| 113 | `@KimlikTmp` | int |  |
| 114 | `@KdvFarki` | decimal(18,6) |  |

## Açıklama

- `@KullaniciID`, `@faturaDTID` + FATURADT kolonları.
- `FATURANO` faturadan okunur.
- `TABLODEGKISI`'nde DE_KULLANICI_ID / DE_KULLANICIADI / DEGISMETARIHI güncellenir.
- Yan etkiler: `TGR_FaturaDT_InsteadOf_Update` (varsa) ve `TGR_FaturaDT_After_Update`. Instead-of trigger'ı olan kurulumlarda bazı kolonlar güncellenmez (bkz. FATURADT notu).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, DeleteDateTime, Depolar_FID, Depolar_FID2, Depozito, DigerDoviz, DigerDovizFiyat, EKACIKLAMA, EKALAN, EKALAN1, EKALAN2, EKFIYAT1, EKFIYAT2, EkVergiler, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, HazirMiktar, IND, IND2` …
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md) — kolonlar: `DEGISMETARIHI, DEGISTIRMESAATI, DE_KULLANICIADI, DE_KULLANICI_ID`

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `FATURANO, Fatura_ID`

## Çağırdığı prosedür / fonksiyonlar

—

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b33c2e45df)"

    ````sql
    CREATE PROCEDURE [dbo].[__FaturaDTUpdate]
    (
    	@KullaniciID int,
    	@faturaDTID int,
    	@FaturaDT_FID int,
    	@Fatura_FID int,
    	@Irsaliye_FID int,
    	@StokKart_FID int,
    	@CariKart_FID int,
    	@SiparisDT_FID int,
    	@FFFaturaDT_FID int,
    	@IndMasHiz_FID int,
    	@FasonDT_FID int,
    	@Depolar_FID int,
    	@Depolar_FID2 int,
    	@Seriler_FID int,
    	@TMP_Serino int,
    	@ISLEMTARIHI datetime,
    	@DONEM varchar(10),
    	@TURU varchar(10),
    	@CARIKODU varchar(20),
    	@ACIKLAMA varchar(100),
    	@GIRENMIKTAR decimal(18, 6),
    	@CIKANMIKTAR decimal(18, 6),
    	@MIKTARI decimal(18, 6),
    	@REFBIRIMI varchar(10),
    	@REFCARP decimal(18, 6),
    	@BIRIMI varchar(10),
    	@BIRIMFIYAT decimal(18, 6),
    	@PARABIRIMI varchar(5),
    	@TOPLAM decimal(18, 6),
    	@OZELKOD varchar(20),
    	@MASRAF decimal(18, 6),
    	@IND decimal(18, 6),
    	@INDTL decimal(18, 6),
    	@KDV decimal(18, 6),
    	@KDVTL decimal(18, 6),
    	@FATURANO varchar(20),
    	@IRSALIYENO varchar(20),
    	@DVZBIRIMFIYAT decimal(18, 6),
    	@STOKDOVIZEDERI decimal(18, 6),
    	@IND2 decimal(18, 6),
    	@IND3 decimal(18, 6),
    	@IND4 decimal(18, 6),
    	@SEVKTARIHI datetime,
    	@BIRIMMALIYET decimal(18, 6),
    	@TOPLAMMALIYET decimal(18, 6),
    	@IRSALIYETARIHI datetime,
    	@SATICIPRIMORANI decimal(18, 6),
    	@SATICIPRIMI decimal(18, 6),
    	@KODU varchar(30),
    	@KALAN decimal(18, 6),
    	@ALTIND decimal(18, 6),
    	@DVZBIRIMMALIYETI decimal(18, 6),
    	@DVZTOPLAMMALIYET decimal(18, 6),
    	@OZELKOD2 varchar(20),
    	@SATIR varchar(8),
    	@OTV decimal(18, 6),
    	@OTVTUTARI decimal(18, 6),
    	@BARKOD varchar(30),
    	@KDVSIZTOPLAM decimal(18, 6),
    	@IR_SATIR varchar(8),
    	@TEVKIFAT_KDVSI decimal(18, 6),
    	@SEVIYE smallint,
    	@KALANTUTAR decimal(18, 6),
    	@FFTUTARI decimal(18, 6),
    	@BAGLIMASRAF decimal(18, 6),
    	@ISLEMTIPI varchar(25),
    	@LOKASYON varchar(20),
    	@KARSILOKASYON varchar(20),
    	@CARIADI varchar(75),
    	@EKFIYAT1 decimal(18, 6),
    	@EKFIYAT2 decimal(18, 6),
    	@EKACIKLAMA varchar(60),
    	@OZELKOD3 varchar(20),
    	@EKALAN varchar(25),
    	@TOTALSTOK decimal(18, 6),
    	@SATIRTUTARI decimal(18, 6),
    	@SATIRKARI decimal(18, 6),
    	@STOKDOVIZI varchar(10),
    	@IS_IRSALIYEDEN bit,
    	@ISLEMKODU varchar(25),
    	@OzelKod_FID int,
    	@OzelKod2_FID int,
    	@OzelKod3_FID int,
    	@ANABIRIMFIYAT decimal(18, 6),
    	@GC_Tipi smallint,
    	@SATIRKARORANI decimal(18, 6),
    	@Upt_Flg smallint,
    	@KarDurum smallint,
    	@HazirMiktar decimal(18, 6),
    	@DeleteDateTime datetime,
    	@URETICIKODU varchar(20),
    	@TakimiBozma bit,
    	@Miktar2 decimal(18, 6),
    	@Miktar3 decimal(18, 6),
    	@EKALAN1 varchar(20),
    	@EKALAN2 varchar(20),
    	@SiparisDT_FID2 int,
    	@KRS_KONSINYE decimal(18, 6),
    	@KonsinyeFaturaDT_FID int,
    	@SECIM bit,
    	@OncekiAlis decimal(18, 6),
    	@Kalite decimal(18, 6),
    	@Miktar4 decimal(18, 6),
    	@KdvEderiTL decimal(18, 6),
    	@SatirEderiTL decimal(18, 6),
    	@TakimUrun bit,
    	@EkVergiler decimal(18, 6),
    	@MatrahEkVergi decimal(18, 6),
    	@Depozito smallint,
    	@DigerDoviz varchar(5),
    	@DigerDovizFiyat decimal(18, 6),
    	@InsertTriggerProcCalisti tinyint,
    	@KimlikTmp int,
    	@KdvFarki decimal(18, 6)
    )
    AS
    SET NOCOUNT OFF;
    
    DECLARE
    	@_KullaniciID int,
    	@_faturaDTID int,
    	@_FaturaDT_FID int,
    	@_Fatura_FID int,
    	@_Irsaliye_FID int,
    	@_StokKart_FID int,
    	@_CariKart_FID int,
    	@_SiparisDT_FID int,
    	@_FFFaturaDT_FID int,
    	@_IndMasHiz_FID int,
    	@_FasonDT_FID int,
    	@_Depolar_FID int,
    	@_Depolar_FID2 int,
    	@_Seriler_FID int,
    	@_TMP_Serino int,
    	@_ISLEMTARIHI datetime,
    	@_DONEM varchar(10),
    	@_TURU varchar(10),
    	@_CARIKODU varchar(20),
    	@_ACIKLAMA varchar(100),
    	@_GIRENMIKTAR decimal(18, 6),
    	@_CIKANMIKTAR decimal(18, 6),
    	@_MIKTARI decimal(18, 6),
    	@_REFBIRIMI varchar(10),
    	@_REFCARP decimal(18, 6),
    	@_BIRIMI varchar(10),
    	@_BIRIMFIYAT decimal(18, 6),
    	@_PARABIRIMI varchar(5),
    	@_TOPLAM decimal(18, 6),
    	@_OZELKOD varchar(20),
    	@_MASRAF decimal(18, 6),
    	@_IND decimal(18, 6),
    	@_INDTL decimal(18, 6),
    	@_KDV decimal(18, 6),
    	@_KDVTL decimal(18, 6),
    	@_FATURANO varchar(20),
    	@_IRSALIYENO varchar(20),
    	@_DVZBIRIMFIYAT decimal(18, 6),
    	@_STOKDOVIZEDERI decimal(18, 6),
    	@_IND2 decimal(18, 6),
    	@_IND3 decimal(18, 6),
    	@_IND4 decimal(18, 6),
    	@_SEVKTARIHI datetime,
    	@_BIRIMMALIYET decimal(18, 6),
    	@_TOPLAMMALIYET decimal(18, 6),
    	@_IRSALIYETARIHI datetime,
    	@_SATICIPRIMORANI decimal(18, 6),
    	@_SATICIPRIMI decimal(18, 6),
    	@_KODU varchar(30),
    	@_KALAN decimal(18, 6),
    	@_ALTIND decimal(18, 6),
    	@_DVZBIRIMMALIYETI decimal(18, 6),
    	@_DVZTOPLAMMALIYET decimal(18, 6),
    	@_OZELKOD2 varchar(20),
    	@_SATIR varchar(8),
    	@_OTV decimal(18, 6),
    	@_OTVTUTARI decimal(18, 6),
    	@_BARKOD varchar(30),
    	@_KDVSIZTOPLAM decimal(18, 6),
    	@_IR_SATIR varchar(8),
    	@_TEVKIFAT_KDVSI decimal(18, 6),
    	@_SEVIYE smallint,
    	@_KALANTUTAR decimal(18, 6),
    	@_FFTUTARI decimal(18, 6),
    	@_BAGLIMASRAF decimal(18, 6),
    	@_ISLEMTIPI varchar(25),
    	@_LOKASYON varchar(20),
    	@_KARSILOKASYON varchar(20),
    	@_CARIADI varchar(75),
    	@_EKFIYAT1 decimal(18, 6),
    	@_EKFIYAT2 decimal(18, 6),
    	@_EKACIKLAMA varchar(60),
    	@_OZELKOD3 varchar(20),
    	@_EKALAN varchar(25),
    	@_TOTALSTOK decimal(18, 6),
    	@_SATIRTUTARI decimal(18, 6),
    	@_SATIRKARI decimal(18, 6),
    	@_STOKDOVIZI varchar(10),
    	@_IS_IRSALIYEDEN bit,
    	@_ISLEMKODU varchar(25),
    	@_OzelKod_FID int,
    	@_OzelKod2_FID int,
    	@_OzelKod3_FID int,
    	@_ANABIRIMFIYAT decimal(18, 6),
    	@_GC_Tipi smallint,
    	@_SATIRKARORANI decimal(18, 6),
    	@_Upt_Flg smallint,
    	@_KarDurum smallint,
    	@_HazirMiktar decimal(18, 6),
    	@_DeleteDateTime datetime,
    	@_URETICIKODU varchar(20),
    	@_TakimiBozma bit,
    	@_Miktar2 decimal(18, 6),
    	@_Miktar3 decimal(18, 6),
    	@_EKALAN1 varchar(20),
    	@_EKALAN2 varchar(20),
    	@_SiparisDT_FID2 int,
    	@_KRS_KONSINYE decimal(18, 6),
    	@_KonsinyeFaturaDT_FID int,
    	@_SECIM bit,
    	@_OncekiAlis decimal(18, 6),
    	@_Kalite decimal(18, 6),
    	@_Miktar4 decimal(18, 6),
    	@_KdvEderiTL decimal(18, 6),
    	@_SatirEderiTL decimal(18, 6),
    	@_TakimUrun bit,
    	@_EkVergiler decimal(18, 6),
    	@_MatrahEkVergi decimal(18, 6),
    	@_Depozito smallint,
    	@_DigerDoviz varchar(5),
    	@_DigerDovizFiyat decimal(18, 6),
    	@_InsertTriggerProcCalisti tinyint,
    	@_KimlikTmp int,
    	@_KdvFarki decimal(18, 6)
    
    	SET @_KullaniciID = @KullaniciID
    	SET @_faturaDTID = @faturaDTID
    	SET @_FaturaDT_FID = @FaturaDT_FID
    	SET @_Fatura_FID = @Fatura_FID
    	SET @_Irsaliye_FID = @Irsaliye_FID
    	SET @_StokKart_FID = @StokKart_FID
    	SET @_CariKart_FID = @CariKart_FID
    	SET @_SiparisDT_FID = @SiparisDT_FID
    	SET @_FFFaturaDT_FID = @FFFaturaDT_FID
    	SET @_IndMasHiz_FID = @IndMasHiz_FID
    	SET @_FasonDT_FID = @FasonDT_FID
    	SET @_Depolar_FID = @Depolar_FID
    	SET @_Depolar_FID2 = @Depolar_FID2
    	SET @_Seriler_FID = @Seriler_FID
    	SET @_TMP_Serino = @TMP_Serino
    	SET @_ISLEMTARIHI = @ISLEMTARIHI
    	SET @_DONEM = @DONEM
    	SET @_TURU = @TURU
    	SET @_CARIKODU = @CARIKODU
    	SET @_ACIKLAMA = @ACIKLAMA
    	SET @_GIRENMIKTAR = @GIRENMIKTAR
    	SET @_CIKANMIKTAR = @CIKANMIKTAR
    	SET @_MIKTARI = @MIKTARI
    	SET @_REFBIRIMI = @REFBIRIMI
    	SET @_REFCARP = @REFCARP
    	SET @_BIRIMI = @BIRIMI
    	SET @_BIRIMFIYAT = @BIRIMFIYAT
    	SET @_PARABIRIMI = @PARABIRIMI
    	SET @_TOPLAM = @TOPLAM
    	SET @_OZELKOD = @OZELKOD
    	SET @_MASRAF = @MASRAF
    	SET @_IND = @IND
    	SET @_INDTL = @INDTL
    	SET @_KDV = @KDV
    	SET @_KDVTL = @KDVTL
    	SET @_FATURANO = @FATURANO
    	SET @_IRSALIYENO = @IRSALIYENO
    	SET @_DVZBIRIMFIYAT = @DVZBIRIMFIYAT
    	SET @_STOKDOVIZEDERI = @STOKDOVIZEDERI
    	SET @_IND2 = @IND2
    	SET @_IND3 = @IND3
    	SET @_IND4 = @IND4
    	SET @_SEVKTARIHI = @SEVKTARIHI
    	SET @_BIRIMMALIYET = @BIRIMMALIYET
    	SET @_TOPLAMMALIYET = @TOPLAMMALIYET
    	SET @_IRSALIYETARIHI = @IRSALIYETARIHI
    	SET @_SATICIPRIMORANI = @SATICIPRIMORANI
    	SET @_SATICIPRIMI = @SATICIPRIMI
    	SET @_KODU = @KODU
    	SET @_KALAN = @KALAN
    	SET @_ALTIND = @ALTIND
    	SET @_DVZBIRIMMALIYETI = @DVZBIRIMMALIYETI
    	SET @_DVZTOPLAMMALIYET = @DVZTOPLAMMALIYET
    	SET @_OZELKOD2 = @OZELKOD2
    	SET @_SATIR = @SATIR
    	SET @_OTV = @OTV
    	SET @_OTVTUTARI = @OTVTUTARI
    	SET @_BARKOD = @BARKOD
    	SET @_KDVSIZTOPLAM = @KDVSIZTOPLAM
    	SET @_IR_SATIR = @IR_SATIR
    	SET @_TEVKIFAT_KDVSI = @TEVKIFAT_KDVSI
    	SET @_SEVIYE = @SEVIYE
    	SET @_KALANTUTAR = @KALANTUTAR
    	SET @_FFTUTARI = @FFTUTARI
    	SET @_BAGLIMASRAF = @BAGLIMASRAF
    	SET @_ISLEMTIPI = @ISLEMTIPI
    	SET @_LOKASYON = @LOKASYON
    	SET @_KARSILOKASYON = @KARSILOKASYON
    	SET @_CARIADI = @CARIADI
    	SET @_EKFIYAT1 = @EKFIYAT1
    	SET @_EKFIYAT2 = @EKFIYAT2
    	SET @_EKACIKLAMA = @EKACIKLAMA
    	SET @_OZELKOD3 = @OZELKOD3
    	SET @_EKALAN = @EKALAN
    	SET @_TOTALSTOK = @TOTALSTOK
    	SET @_SATIRTUTARI = @SATIRTUTARI
    	SET @_SATIRKARI = @SATIRKARI
    	SET @_STOKDOVIZI = @STOKDOVIZI
    	SET @_IS_IRSALIYEDEN = @IS_IRSALIYEDEN
    	SET @_ISLEMKODU = @ISLEMKODU
    	SET @_OzelKod_FID = @OzelKod_FID
    	SET @_OzelKod2_FID = @OzelKod2_FID
    	SET @_OzelKod3_FID = @OzelKod3_FID
    	SET @_ANABIRIMFIYAT = @ANABIRIMFIYAT
    	SET @_GC_Tipi = @GC_Tipi
    	SET @_SATIRKARORANI = @SATIRKARORANI
    	SET @_Upt_Flg = @Upt_Flg
    	SET @_KarDurum = @KarDurum
    	SET @_HazirMiktar = @HazirMiktar
    	SET @_DeleteDateTime = @DeleteDateTime
    	SET @_URETICIKODU = @URETICIKODU
    	SET @_TakimiBozma = @TakimiBozma
    	SET @_Miktar2 = @Miktar2
    	SET @_Miktar3 = @Miktar3
    	SET @_EKALAN1 = @EKALAN1
    	SET @_EKALAN2 = @EKALAN2
    	SET @_SiparisDT_FID2 = @SiparisDT_FID2
    	SET @_KRS_KONSINYE = @KRS_KONSINYE
    	SET @_KonsinyeFaturaDT_FID = @KonsinyeFaturaDT_FID
    	SET @_SECIM = @SECIM
    	SET @_OncekiAlis = @OncekiAlis
    	SET @_Kalite = @Kalite
    	SET @_Miktar4 = @Miktar4
    	SET @_KdvEderiTL = @KdvEderiTL
    	SET @_SatirEderiTL = @SatirEderiTL
    	SET @_TakimUrun = @TakimUrun
    	SET @_EkVergiler = @EkVergiler
    	SET @_MatrahEkVergi = @MatrahEkVergi
    	SET @_Depozito = @Depozito
    	SET @_DigerDoviz = @DigerDoviz
    	SET @_DigerDovizFiyat = @DigerDovizFiyat
    	SET @_InsertTriggerProcCalisti = @InsertTriggerProcCalisti
    	SET @_KimlikTmp = @KimlikTmp
    	SET @_KdvFarki = @KdvFarki
    
    	SET @_FATURANO = (SELECT FATURANO FROM FATURA WHERE Fatura_ID = @_Fatura_FID)
    
    UPDATE [dbo].[FATURADT] SET
    [FaturaDT_FID] = @_FaturaDT_FID,
    [Fatura_FID]=@_Fatura_FID,
    [Irsaliye_FID]= @_Irsaliye_FID,
    [StokKart_FID]=@_StokKart_FID,
    [CariKart_FID]=@_CariKart_FID,
    [SiparisDT_FID]=@_SiparisDT_FID,
    [FFFaturaDT_FID]=@_FFFaturaDT_FID,
    [IndMasHiz_FID]=@_IndMasHiz_FID,
    [FasonDT_FID]=@_FasonDT_FID,
    [Depolar_FID]=@_Depolar_FID,
    [Depolar_FID2]= @_Depolar_FID2,
    [Seriler_FID]=@_Seriler_FID,
    [TMP_Serino]=@_TMP_Serino,
    [ISLEMTARIHI]= @_ISLEMTARIHI,
    [DONEM]=@_DONEM,
    [TURU]=@_TURU,
    [CARIKODU]=@_CARIKODU,
    [ACIKLAMA]=@_ACIKLAMA,
    [GIRENMIKTAR]=@_GIRENMIKTAR,
    [CIKANMIKTAR]=@_CIKANMIKTAR,
    [MIKTARI]=@_MIKTARI,
    [REFBIRIMI]=@_REFBIRIMI,
    [REFCARP]=@_REFCARP,
    [BIRIMI]=@_BIRIMI,
    [BIRIMFIYAT]=@_BIRIMFIYAT,
    [PARABIRIMI]=@_PARABIRIMI,
    [TOPLAM]=@_TOPLAM,
    [OZELKOD]=@_OZELKOD,
    [MASRAF]=@_MASRAF,
    [IND]=@_IND,
    [INDTL]=@_INDTL,
    [KDV]=@_KDV,
    [KDVTL]=@_KDVTL,
    [FATURANO]=@_FATURANO,
    [IRSALIYENO]= @_IRSALIYENO,
    [DVZBIRIMFIYAT]=@_DVZBIRIMFIYAT,
    [STOKDOVIZEDERI]=@_STOKDOVIZEDERI,
    [IND2]=@_IND2,
    [IND3]=@_IND3,
    [IND4]=@_IND4,
    [SEVKTARIHI]=@_SEVKTARIHI,
    [BIRIMMALIYET]=@_BIRIMMALIYET,
    [TOPLAMMALIYET]= @_TOPLAMMALIYET,
    [IRSALIYETARIHI]=@_IRSALIYETARIHI,
    [SATICIPRIMORANI]= @_SATICIPRIMORANI,
    [SATICIPRIMI]= @_SATICIPRIMI,
    [KODU]=@_KODU,
    [KALAN]= @_KALAN,
    [ALTIND]=@_ALTIND,
    [DVZBIRIMMALIYETI]=@_DVZBIRIMMALIYETI,
    [DVZTOPLAMMALIYET]= @_DVZTOPLAMMALIYET,
    [OZELKOD2]=@_OZELKOD2,
    [SATIR]=@_SATIR,
    [OTV]=@_OTV,
    [OTVTUTARI]=@_OTVTUTARI,
    [BARKOD]=@_BARKOD,
    [KDVSIZTOPLAM]= @_KDVSIZTOPLAM,
    [IR_SATIR]=@_IR_SATIR,
    [TEVKIFAT_KDVSI]=@_TEVKIFAT_KDVSI,
    [SEVIYE]=@_SEVIYE,
    [KALANTUTAR]=@_KALANTUTAR,
    [FFTUTARI]= @_FFTUTARI,
    [BAGLIMASRAF]=@_BAGLIMASRAF,
    [ISLEMTIPI]= @_ISLEMTIPI,
    [LOKASYON]= @_LOKASYON,
    [KARSILOKASYON]=@_KARSILOKASYON,
    [CARIADI]= @_CARIADI,
    [EKFIYAT1]=@_EKFIYAT1,
    [EKFIYAT2]=@_EKFIYAT2,
    [EKACIKLAMA]=@_EKACIKLAMA,
    [OZELKOD3]=@_OZELKOD3,
    [EKALAN]=@_EKALAN,
    [TOTALSTOK]=@_TOTALSTOK,
    [SATIRTUTARI]=@_SATIRTUTARI,
    [SATIRKARI]=@_SATIRKARI,
    [STOKDOVIZI]=@_STOKDOVIZI,
    [IS_IRSALIYEDEN]=@_IS_IRSALIYEDEN,
    [ISLEMKODU]=@_ISLEMKODU,
    [OzelKod_FID]=@_OzelKod_FID,
    [OzelKod2_FID]=@_OzelKod2_FID,
    [OzelKod3_FID]=@_OzelKod3_FID,
    [ANABIRIMFIYAT]=@_ANABIRIMFIYAT,
    [GC_Tipi]=@_GC_Tipi,
    [SATIRKARORANI]= @_SATIRKARORANI,
    [Upt_Flg]=@_Upt_Flg,
    [KarDurum]=@_KarDurum,
    [HazirMiktar]=@_HazirMiktar,
    [DeleteDateTime]=@_DeleteDateTime,
    [URETICIKODU]= @_URETICIKODU,
    [TakimiBozma]=@_TakimiBozma,
    [Miktar2]=@_Miktar2,
    [Miktar3]=@_Miktar3,
    [EKALAN1]= @_EKALAN1,
    [EKALAN2]=@_EKALAN2,
    [SiparisDT_FID2]=@_SiparisDT_FID2,
    [KRS_KONSINYE]=@_KRS_KONSINYE,
    [KonsinyeFaturaDT_FID]= @_KonsinyeFaturaDT_FID,
    [SECIM]=@_SECIM,
    [OncekiAlis]=@_OncekiAlis,
    [Kalite]=@_Kalite,
    [Miktar4]=@_Miktar4,
    [KdvEderiTL]= @_KdvEderiTL,
    [SatirEderiTL]=@_SatirEderiTL,
    [TakimUrun]=@_TakimUrun,
    [EkVergiler]=@_EkVergiler,
    [MatrahEkVergi]=@_MatrahEkVergi,
    [Depozito]=@_Depozito,
    [DigerDoviz]=@_DigerDoviz,
    [DigerDovizFiyat]=@_DigerDovizFiyat,
    [InsertTriggerProcCalisti]=@_InsertTriggerProcCalisti,
    [KimlikTmp]=@_KimlikTmp,
    [KdvFarki]=@_KdvFarki
    WHERE (FaturaDT_ID = @_faturaDTID);
    
    UPDATE TABLODEGKISI SET DE_KULLANICI_ID = @_KullaniciID, DE_KULLANICIADI = (SELECT ADISOYADI FROM VerimSQL..KULLANICI WHERE Kullanici_ID = @_KullaniciID), DEGISMETARIHI = @_ISLEMTARIHI, DEGISTIRMESAATI = (SELECT CONVERT(VARCHAR(10), GETDATE(), 108)) WHERE DOSYAADI = 'FATURADT' AND Tablo_FID = @_faturaDTID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaDTUpdate.md`</small>
