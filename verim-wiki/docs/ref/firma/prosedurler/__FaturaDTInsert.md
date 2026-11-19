# __FaturaDTInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> FATURADT'ye tek satır ekleyen ince sarmalayıcı SP; satırın tüm kolonlarını parametre olarak alır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaDT_FID` | int |  |
| 2 | `@Fatura_FID` | int |  |
| 3 | `@Irsaliye_FID` | int |  |
| 4 | `@StokKart_FID` | int |  |
| 5 | `@CariKart_FID` | int |  |
| 6 | `@SiparisDT_FID` | int |  |
| 7 | `@FFFaturaDT_FID` | int |  |
| 8 | `@IndMasHiz_FID` | int |  |
| 9 | `@FasonDT_FID` | int |  |
| 10 | `@Depolar_FID` | int |  |
| 11 | `@Depolar_FID2` | int |  |
| 12 | `@Seriler_FID` | int |  |
| 13 | `@TMP_Serino` | int |  |
| 14 | `@ISLEMTARIHI` | datetime |  |
| 15 | `@DONEM` | varchar(10) |  |
| 16 | `@TURU` | varchar(10) |  |
| 17 | `@CARIKODU` | varchar(20) |  |
| 18 | `@ACIKLAMA` | varchar(100) |  |
| 19 | `@GIRENMIKTAR` | decimal(18,6) |  |
| 20 | `@CIKANMIKTAR` | decimal(18,6) |  |
| 21 | `@MIKTARI` | decimal(18,6) |  |
| 22 | `@REFBIRIMI` | varchar(10) |  |
| 23 | `@REFCARP` | decimal(18,6) |  |
| 24 | `@BIRIMI` | varchar(10) |  |
| 25 | `@BIRIMFIYAT` | decimal(18,6) |  |
| 26 | `@PARABIRIMI` | varchar(5) |  |
| 27 | `@TOPLAM` | decimal(18,6) |  |
| 28 | `@OZELKOD` | varchar(20) |  |
| 29 | `@MASRAF` | decimal(18,6) |  |
| 30 | `@IND` | decimal(18,6) |  |
| 31 | `@INDTL` | decimal(18,6) |  |
| 32 | `@KDV` | decimal(18,6) |  |
| 33 | `@KDVTL` | decimal(18,6) |  |
| 34 | `@FATURANO` | varchar(20) |  |
| 35 | `@IRSALIYENO` | varchar(20) |  |
| 36 | `@DVZBIRIMFIYAT` | decimal(18,6) |  |
| 37 | `@STOKDOVIZEDERI` | decimal(18,6) |  |
| 38 | `@IND2` | decimal(18,6) |  |
| 39 | `@IND3` | decimal(18,6) |  |
| 40 | `@IND4` | decimal(18,6) |  |
| 41 | `@SEVKTARIHI` | datetime |  |
| 42 | `@BIRIMMALIYET` | decimal(18,6) |  |
| 43 | `@TOPLAMMALIYET` | decimal(18,6) |  |
| 44 | `@IRSALIYETARIHI` | datetime |  |
| 45 | `@SATICIPRIMORANI` | decimal(18,6) |  |
| 46 | `@SATICIPRIMI` | decimal(18,6) |  |
| 47 | `@KODU` | varchar(30) |  |
| 48 | `@KALAN` | decimal(18,6) |  |
| 49 | `@ALTIND` | decimal(18,6) |  |
| 50 | `@DVZBIRIMMALIYETI` | decimal(18,6) |  |
| 51 | `@DVZTOPLAMMALIYET` | decimal(18,6) |  |
| 52 | `@OZELKOD2` | varchar(20) |  |
| 53 | `@SATIR` | varchar(8) |  |
| 54 | `@OTV` | decimal(18,6) |  |
| 55 | `@OTVTUTARI` | decimal(18,6) |  |
| 56 | `@BARKOD` | varchar(30) |  |
| 57 | `@KDVSIZTOPLAM` | decimal(18,6) |  |
| 58 | `@IR_SATIR` | varchar(8) |  |
| 59 | `@TEVKIFAT_KDVSI` | decimal(18,6) |  |
| 60 | `@SEVIYE` | smallint |  |
| 61 | `@KALANTUTAR` | decimal(18,6) |  |
| 62 | `@FFTUTARI` | decimal(18,6) |  |
| 63 | `@BAGLIMASRAF` | decimal(18,6) |  |
| 64 | `@ISLEMTIPI` | varchar(25) |  |
| 65 | `@LOKASYON` | varchar(20) |  |
| 66 | `@KARSILOKASYON` | varchar(20) |  |
| 67 | `@CARIADI` | varchar(75) |  |
| 68 | `@EKFIYAT1` | decimal(18,6) |  |
| 69 | `@EKFIYAT2` | decimal(18,6) |  |
| 70 | `@EKACIKLAMA` | varchar(60) |  |
| 71 | `@OZELKOD3` | varchar(20) |  |
| 72 | `@EKALAN` | varchar(25) |  |
| 73 | `@TOTALSTOK` | decimal(18,6) |  |
| 74 | `@SATIRTUTARI` | decimal(18,6) |  |
| 75 | `@SATIRKARI` | decimal(18,6) |  |
| 76 | `@STOKDOVIZI` | varchar(10) |  |
| 77 | `@IS_IRSALIYEDEN` | bit |  |
| 78 | `@ISLEMKODU` | varchar(25) |  |
| 79 | `@OzelKod_FID` | int |  |
| 80 | `@OzelKod2_FID` | int |  |
| 81 | `@OzelKod3_FID` | int |  |
| 82 | `@ANABIRIMFIYAT` | decimal(18,6) |  |
| 83 | `@GC_Tipi` | smallint |  |
| 84 | `@SATIRKARORANI` | decimal(18,6) |  |
| 85 | `@Upt_Flg` | smallint |  |
| 86 | `@KarDurum` | smallint |  |
| 87 | `@HazirMiktar` | decimal(18,6) |  |
| 88 | `@DeleteDateTime` | datetime |  |
| 89 | `@URETICIKODU` | varchar(20) |  |
| 90 | `@TakimiBozma` | bit |  |
| 91 | `@Miktar2` | decimal(18,6) |  |
| 92 | `@Miktar3` | decimal(18,6) |  |
| 93 | `@EKALAN1` | varchar(20) |  |
| 94 | `@EKALAN2` | varchar(20) |  |
| 95 | `@SiparisDT_FID2` | int |  |
| 96 | `@KRS_KONSINYE` | decimal(18,6) |  |
| 97 | `@KonsinyeFaturaDT_FID` | int |  |
| 98 | `@SECIM` | bit |  |
| 99 | `@OncekiAlis` | decimal(18,6) |  |
| 100 | `@Kalite` | decimal(18,6) |  |
| 101 | `@Miktar4` | decimal(18,6) |  |
| 102 | `@KdvEderiTL` | decimal(18,6) |  |
| 103 | `@SatirEderiTL` | decimal(18,6) |  |
| 104 | `@TakimUrun` | bit |  |
| 105 | `@EkVergiler` | decimal(18,6) |  |
| 106 | `@MatrahEkVergi` | decimal(18,6) |  |
| 107 | `@Depozito` | smallint |  |
| 108 | `@DigerDoviz` | varchar(5) |  |
| 109 | `@DigerDovizFiyat` | decimal(18,6) |  |
| 110 | `@InsertTriggerProcCalisti` | tinyint |  |
| 111 | `@KimlikTmp` | int |  |
| 112 | `@KdvFarki` | decimal(18,6) |  |

## Açıklama

FATURADT'nin kolonlarını parametre olarak alıp INSERT yapar. İş kuralı yok; stok, irsaliye ve bakiye etkileri `TGR_FaturaDT_After_Insert` trigger'ından gelir.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, DeleteDateTime, Depolar_FID, Depolar_FID2, Depozito, DigerDoviz, DigerDovizFiyat, EKACIKLAMA, EKALAN, EKALAN1, EKALAN2, EKFIYAT1, EKFIYAT2, EkVergiler, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, HazirMiktar, IND, IND2` …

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
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:46 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 4280feb58e)"

    ````sql
    CREATE PROCEDURE [dbo].[__FaturaDTInsert]
    (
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
    INSERT INTO [dbo].[FATURADT] ([FaturaDT_FID], [Fatura_FID], [Irsaliye_FID], [StokKart_FID], [CariKart_FID], [SiparisDT_FID], [FFFaturaDT_FID], [IndMasHiz_FID], [FasonDT_FID], [Depolar_FID], [Depolar_FID2], [Seriler_FID], [TMP_Serino], [ISLEMTARIHI], [DONEM], [TURU], [CARIKODU], [ACIKLAMA], [GIRENMIKTAR], [CIKANMIKTAR], [MIKTARI], [REFBIRIMI], [REFCARP], [BIRIMI], [BIRIMFIYAT], [PARABIRIMI], [TOPLAM], [OZELKOD], [MASRAF], [IND], [INDTL], [KDV], [KDVTL], [FATURANO], [IRSALIYENO], [DVZBIRIMFIYAT], [STOKDOVIZEDERI], [IND2], [IND3], [IND4], [SEVKTARIHI], [BIRIMMALIYET], [TOPLAMMALIYET], [IRSALIYETARIHI], [SATICIPRIMORANI], [SATICIPRIMI], [KODU], [KALAN], [ALTIND], [DVZBIRIMMALIYETI], [DVZTOPLAMMALIYET], [OZELKOD2], [SATIR], [OTV], [OTVTUTARI], [BARKOD], [KDVSIZTOPLAM], [IR_SATIR], [TEVKIFAT_KDVSI], [SEVIYE], [KALANTUTAR], [FFTUTARI], [BAGLIMASRAF], [ISLEMTIPI], [LOKASYON], [KARSILOKASYON], [CARIADI], [EKFIYAT1], [EKFIYAT2], [EKACIKLAMA], [OZELKOD3], [EKALAN], [TOTALSTOK], [SATIRTUTARI], [SATIRKARI], [STOKDOVIZI], [IS_IRSALIYEDEN], [ISLEMKODU], [OzelKod_FID], [OzelKod2_FID], [OzelKod3_FID], [ANABIRIMFIYAT], [GC_Tipi], [SATIRKARORANI], [Upt_Flg], [KarDurum], [HazirMiktar], [DeleteDateTime], [URETICIKODU], [TakimiBozma], [Miktar2], [Miktar3], [EKALAN1], [EKALAN2], [SiparisDT_FID2], [KRS_KONSINYE], [KonsinyeFaturaDT_FID], [SECIM], [OncekiAlis], [Kalite], [Miktar4], [KdvEderiTL], [SatirEderiTL], [TakimUrun], [EkVergiler], [MatrahEkVergi], [Depozito], [DigerDoviz], [DigerDovizFiyat], [InsertTriggerProcCalisti], [KimlikTmp], [KdvFarki]) VALUES (@FaturaDT_FID, @Fatura_FID, @Irsaliye_FID, @StokKart_FID, @CariKart_FID, @SiparisDT_FID, @FFFaturaDT_FID, @IndMasHiz_FID, @FasonDT_FID, @Depolar_FID, @Depolar_FID2, @Seriler_FID, @TMP_Serino, @ISLEMTARIHI, @DONEM, @TURU, @CARIKODU, @ACIKLAMA, @GIRENMIKTAR, @CIKANMIKTAR, @MIKTARI, @REFBIRIMI, @REFCARP, @BIRIMI, @BIRIMFIYAT, @PARABIRIMI, @TOPLAM, @OZELKOD, @MASRAF, @IND, @INDTL, @KDV, @KDVTL, @FATURANO, @IRSALIYENO, @DVZBIRIMFIYAT, @STOKDOVIZEDERI, @IND2, @IND3, @IND4, @SEVKTARIHI, @BIRIMMALIYET, @TOPLAMMALIYET, @IRSALIYETARIHI, @SATICIPRIMORANI, @SATICIPRIMI, @KODU, @KALAN, @ALTIND, @DVZBIRIMMALIYETI, @DVZTOPLAMMALIYET, @OZELKOD2, @SATIR, @OTV, @OTVTUTARI, @BARKOD, @KDVSIZTOPLAM, @IR_SATIR, @TEVKIFAT_KDVSI, @SEVIYE, @KALANTUTAR, @FFTUTARI, @BAGLIMASRAF, @ISLEMTIPI, @LOKASYON, @KARSILOKASYON, @CARIADI, @EKFIYAT1, @EKFIYAT2, @EKACIKLAMA, @OZELKOD3, @EKALAN, @TOTALSTOK, @SATIRTUTARI, @SATIRKARI, @STOKDOVIZI, @IS_IRSALIYEDEN, @ISLEMKODU, @OzelKod_FID, @OzelKod2_FID, @OzelKod3_FID, @ANABIRIMFIYAT, @GC_Tipi, @SATIRKARORANI, @Upt_Flg, @KarDurum, @HazirMiktar, @DeleteDateTime, @URETICIKODU, @TakimiBozma, @Miktar2, @Miktar3, @EKALAN1, @EKALAN2, @SiparisDT_FID2, @KRS_KONSINYE, @KonsinyeFaturaDT_FID, @SECIM, @OncekiAlis, @Kalite, @Miktar4, @KdvEderiTL, @SatirEderiTL, @TakimUrun, @EkVergiler, @MatrahEkVergi, @Depozito, @DigerDoviz, @DigerDovizFiyat, @InsertTriggerProcCalisti, @KimlikTmp, @KdvFarki);
    SELECT FaturaDT_ID, FaturaDT_FID, Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, FATURANO, IRSALIYENO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, BekleyenMiktar, DeleteDateTime, URETICIKODU, TakimiBozma, Miktar2, Miktar3, EKALAN1, EKALAN2, SiparisDT_FID2, KRS_KONSINYE, KonsinyeFaturaDT_FID, SECIM, OncekiAlis, Kalite, TevkifatYuzde, Miktar4, KdvEderiTL, SatirEderiTL, TakimUrun, EkVergiler, MatrahEkVergi, Depozito, DigerDoviz, DigerDovizFiyat, InsertTriggerProcCalisti, KimlikTmp, KdvFarki FROM FATURADT WHERE (FaturaDT_ID = SCOPE_IDENTITY())
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaDTInsert.md`</small>
