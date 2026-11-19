# __StokFisiDTInsertUpdate

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> STOKFISIDT satırını parametrelerle ekler ya da günceller (ID verilirse günceller).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokFisiDT_ID` | int |  |
| 2 | `@StokFisi_FID` | int |  |
| 3 | `@Fatura_FID` | int |  |
| 4 | `@StokFisiDT_FID` | int |  |
| 5 | `@StokKart_FID` | int |  |
| 6 | `@CariKart_FID` | int |  |
| 7 | `@SiparisDT_FID` | int |  |
| 8 | `@FFFaturaDT_FID` | int |  |
| 9 | `@IndMasHiz_FID` | int |  |
| 10 | `@FasonDT_FID` | int |  |
| 11 | `@Depolar_FID` | int |  |
| 12 | `@Depolar_FID2` | int |  |
| 13 | `@TMP_Serino` | int |  |
| 14 | `@ISLEMTARIHI` | datetime |  |
| 15 | `@DONEM` | varchar(10) |  |
| 16 | `@TURU` | varchar(10) |  |
| 17 | `@CARIKODU` | varchar(10) |  |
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
| 35 | `@DVZBIRIMFIYAT` | decimal(18,6) |  |
| 36 | `@STOKDOVIZEDERI` | decimal(18,6) |  |
| 37 | `@IND2` | decimal(18,6) |  |
| 38 | `@IND3` | decimal(18,6) |  |
| 39 | `@IND4` | decimal(18,6) |  |
| 40 | `@SEVKTARIHI` | datetime |  |
| 41 | `@BIRIMMALIYET` | decimal(18,6) |  |
| 42 | `@TOPLAMMALIYET` | decimal(18,6) |  |
| 43 | `@IRSALIYETARIHI` | datetime |  |
| 44 | `@SATICIPRIMORANI` | decimal(18,6) |  |
| 45 | `@SATICIPRIMI` | decimal(18,6) |  |
| 46 | `@KODU` | varchar(30) |  |
| 47 | `@KALAN` | decimal(18,6) |  |
| 48 | `@ALTIND` | decimal(18,6) |  |
| 49 | `@DVZBIRIMMALIYETI` | decimal(18,6) |  |
| 50 | `@DVZTOPLAMMALIYET` | decimal(18,6) |  |
| 51 | `@OZELKOD2` | varchar(20) |  |
| 52 | `@SATIR` | varchar(8) |  |
| 53 | `@OTV` | decimal(18,6) |  |
| 54 | `@OTVTUTARI` | decimal(18,6) |  |
| 55 | `@BARKOD` | varchar(30) |  |
| 56 | `@KDVSIZTOPLAM` | decimal(18,6) |  |
| 57 | `@IR_SATIR` | varchar(8) |  |
| 58 | `@TEVKIFAT` | bit |  |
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
| 72 | `@EKALAN` | varchar(5) |  |
| 73 | `@TOTALSTOK` | decimal(18,6) |  |
| 74 | `@SATIRTUTARI` | decimal(18,6) |  |
| 75 | `@SATIRKARI` | decimal(18,6) |  |
| 76 | `@STOKDOVIZI` | varchar(10) |  |
| 77 | `@IS_IRSALIYEDEN` | bit |  |
| 78 | `@Seriler_FID` | int |  |
| 79 | `@ISLEMKODU` | varchar(25) |  |
| 80 | `@OzelKod_FID` | int |  |
| 81 | `@OzelKod2_FID` | int |  |
| 82 | `@OzelKod3_FID` | int |  |
| 83 | `@ANABIRIMFIYAT` | decimal(18,6) |  |
| 84 | `@GC_Tipi` | smallint |  |
| 85 | `@UretimMamul_FID` | int |  |
| 86 | `@URETICIKODU` | varchar(20) |  |
| 87 | `@BakimMalzeme_FID` | int |  |
| 88 | `@TakimiBozma` | bit |  |
| 89 | `@UretimDT_FID` | int |  |
| 90 | `@Miktar2` | decimal(18,6) |  |
| 91 | `@Miktar3` | decimal(18,6) |  |
| 92 | `@FaturaDT_FID` | int |  |
| 93 | `@Irsaliye_FID` | int |  |
| 94 | `@EkVergiler` | decimal(18,6) |  |
| 95 | `@MatrahEkVergi` | decimal(18,6) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, BakimMalzeme_FID, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, EkVergiler, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, IND, IND2, IND3, IND4, INDTL, IRSALIYETARIHI, IR_SATIR, ISLEMKODU` …

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 2757ba2cd1)"

    ````sql
    CREATE PROCEDURE __StokFisiDTInsertUpdate
    	@StokFisiDT_ID int,
    	@StokFisi_FID int,
    	@Fatura_FID int,
    	@StokFisiDT_FID int,
    	@StokKart_FID int,
    	@CariKart_FID int,
    	@SiparisDT_FID int,
    	@FFFaturaDT_FID int,
    	@IndMasHiz_FID int,
    	@FasonDT_FID int,
    	@Depolar_FID int,
    	@Depolar_FID2 int,
    	@TMP_Serino int,
    	@ISLEMTARIHI datetime,
    	@DONEM varchar(10),
    	@TURU varchar(10),
    	@CARIKODU varchar(10),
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
    	@TEVKIFAT bit,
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
    	@EKALAN varchar(5),
    	@TOTALSTOK decimal(18, 6),
    	@SATIRTUTARI decimal(18, 6),
    	@SATIRKARI decimal(18, 6),
    	@STOKDOVIZI varchar(10),
    	@IS_IRSALIYEDEN bit,
    	@Seriler_FID int,
    	@ISLEMKODU varchar(25),
    	@OzelKod_FID int,
    	@OzelKod2_FID int,
    	@OzelKod3_FID int,
    	@ANABIRIMFIYAT decimal(18, 6),
    	@GC_Tipi smallint,
    	@UretimMamul_FID int,
    	@URETICIKODU varchar(20),
    	@BakimMalzeme_FID int,
    	@TakimiBozma bit,
    	@UretimDT_FID int,
    	@Miktar2 decimal(18, 6),
    	@Miktar3 decimal(18, 6),
    	@FaturaDT_FID int,
    	@Irsaliye_FID int,
    	@EkVergiler decimal(18, 6),
    	@MatrahEkVergi decimal(18, 6)
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	if(@StokFisiDT_ID<0)
    	BEGIN
    		INSERT INTO dbo.STOKFISIDT
               (StokFisi_FID
               ,Fatura_FID
               ,StokFisiDT_FID
               ,StokKart_FID
               ,CariKart_FID
               ,SiparisDT_FID
               ,FFFaturaDT_FID
               ,IndMasHiz_FID
               ,FasonDT_FID
               ,Depolar_FID
               ,Depolar_FID2
               ,TMP_Serino
               ,ISLEMTARIHI
               ,DONEM
               ,TURU
               ,CARIKODU
               ,ACIKLAMA
               ,GIRENMIKTAR
               ,CIKANMIKTAR
               ,MIKTARI
               ,REFBIRIMI
               ,REFCARP
               ,BIRIMI
               ,BIRIMFIYAT
               ,PARABIRIMI
               ,TOPLAM
               ,OZELKOD
               ,MASRAF
               ,IND
               ,INDTL
               ,KDV
               ,KDVTL
               ,FATURANO
               ,DVZBIRIMFIYAT
               ,STOKDOVIZEDERI
               ,IND2
               ,IND3
               ,IND4
               ,SEVKTARIHI
               ,BIRIMMALIYET
               ,TOPLAMMALIYET
               ,IRSALIYETARIHI
               ,SATICIPRIMORANI
               ,SATICIPRIMI
               ,KODU
               ,KALAN
               ,ALTIND
               ,DVZBIRIMMALIYETI
               ,DVZTOPLAMMALIYET
               ,OZELKOD2
               ,SATIR
               ,OTV
               ,OTVTUTARI
               ,BARKOD
               ,KDVSIZTOPLAM
               ,IR_SATIR
               ,TEVKIFAT
               ,TEVKIFAT_KDVSI
               ,SEVIYE
               ,KALANTUTAR
               ,FFTUTARI
               ,BAGLIMASRAF
               ,ISLEMTIPI
               ,LOKASYON
               ,KARSILOKASYON
               ,CARIADI
               ,EKFIYAT1
               ,EKFIYAT2
               ,EKACIKLAMA
               ,OZELKOD3
               ,EKALAN
               ,TOTALSTOK
               ,SATIRTUTARI
               ,SATIRKARI
               ,STOKDOVIZI
               ,IS_IRSALIYEDEN
               ,Seriler_FID
               ,ISLEMKODU
               ,OzelKod_FID
               ,OzelKod2_FID
               ,OzelKod3_FID
               ,ANABIRIMFIYAT
               ,GC_Tipi
               ,UretimMamul_FID
               ,URETICIKODU
               ,BakimMalzeme_FID
               ,TakimiBozma
               ,UretimDT_FID
               ,Miktar2
               ,Miktar3
               ,FaturaDT_FID
               ,Irsaliye_FID
               ,EkVergiler
               ,MatrahEkVergi)
         VALUES
               (@StokFisi_FID
               ,@Fatura_FID
               ,@StokFisiDT_FID
               ,@StokKart_FID
               ,@CariKart_FID
               ,@SiparisDT_FID
               ,@FFFaturaDT_FID
               ,@IndMasHiz_FID
               ,@FasonDT_FID
               ,@Depolar_FID
               ,@Depolar_FID2
               ,@TMP_Serino
               ,@ISLEMTARIHI
               ,@DONEM
               ,@TURU
               ,@CARIKODU
               ,@ACIKLAMA
               ,@GIRENMIKTAR
               ,@CIKANMIKTAR
               ,@MIKTARI
               ,@REFBIRIMI
               ,@REFCARP
               ,@BIRIMI
               ,@BIRIMFIYAT
               ,@PARABIRIMI
               ,@TOPLAM
               ,@OZELKOD
               ,@MASRAF
               ,@IND
               ,@INDTL
               ,@KDV
               ,@KDVTL
               ,@FATURANO
               ,@DVZBIRIMFIYAT
               ,@STOKDOVIZEDERI
               ,@IND2
               ,@IND3
               ,@IND4
               ,@SEVKTARIHI
               ,@BIRIMMALIYET
               ,@TOPLAMMALIYET
               ,@IRSALIYETARIHI
               ,@SATICIPRIMORANI
               ,@SATICIPRIMI
               ,@KODU
               ,@KALAN
               ,@ALTIND
               ,@DVZBIRIMMALIYETI
               ,@DVZTOPLAMMALIYET
               ,@OZELKOD2
               ,@SATIR
               ,@OTV
               ,@OTVTUTARI
               ,@BARKOD
               ,@KDVSIZTOPLAM
               ,@IR_SATIR
               ,@TEVKIFAT
               ,@TEVKIFAT_KDVSI
               ,@SEVIYE
               ,@KALANTUTAR
               ,@FFTUTARI
               ,@BAGLIMASRAF
               ,@ISLEMTIPI
               ,@LOKASYON
               ,@KARSILOKASYON
               ,@CARIADI
               ,@EKFIYAT1
               ,@EKFIYAT2
               ,@EKACIKLAMA
               ,@OZELKOD3
               ,@EKALAN
               ,@TOTALSTOK
               ,@SATIRTUTARI
               ,@SATIRKARI
               ,@STOKDOVIZI
               ,@IS_IRSALIYEDEN
               ,@Seriler_FID
               ,@ISLEMKODU
               ,@OzelKod_FID
               ,@OzelKod2_FID
               ,@OzelKod3_FID
               ,@ANABIRIMFIYAT
               ,@GC_Tipi
               ,@UretimMamul_FID
               ,@URETICIKODU
               ,@BakimMalzeme_FID
               ,@TakimiBozma
               ,@UretimDT_FID
               ,@Miktar2
               ,@Miktar3
               ,@FaturaDT_FID
               ,@Irsaliye_FID
               ,@EkVergiler
               ,@MatrahEkVergi)
    	END
    	ELSE
    	BEGIN
    		UPDATE dbo.STOKFISIDT with (readpast)
    		SET StokFisi_FID = @StokFisi_FID
    		   ,Fatura_FID = @Fatura_FID
    		   ,StokFisiDT_FID = @StokFisiDT_FID
    		   ,StokKart_FID = @StokKart_FID
    		   ,CariKart_FID = @CariKart_FID
    		   ,SiparisDT_FID = @SiparisDT_FID
    		   ,FFFaturaDT_FID = @FFFaturaDT_FID
    		   ,IndMasHiz_FID = @IndMasHiz_FID
    		   ,FasonDT_FID = @FasonDT_FID
    		   ,Depolar_FID = @Depolar_FID
    		   ,Depolar_FID2 = @Depolar_FID2
    		   ,TMP_Serino = @TMP_Serino
    		   ,ISLEMTARIHI = @ISLEMTARIHI
    		   ,DONEM = @DONEM
    		   ,TURU = @TURU
    		   ,CARIKODU = @CARIKODU
    		   ,ACIKLAMA = @ACIKLAMA
    		   ,GIRENMIKTAR = @GIRENMIKTAR
    		   ,CIKANMIKTAR = @CIKANMIKTAR
    		   ,MIKTARI = @MIKTARI
    		   ,REFBIRIMI = @REFBIRIMI
    		   ,REFCARP = @REFCARP
    		   ,BIRIMI = @BIRIMI
    		   ,BIRIMFIYAT = @BIRIMFIYAT
    		   ,PARABIRIMI = @PARABIRIMI
    		   ,TOPLAM = @TOPLAM
    		   ,OZELKOD = @OZELKOD
    		   ,MASRAF = @MASRAF
    		   ,IND = @IND
    		   ,INDTL = @INDTL
    		   ,KDV = @KDV
    		   ,KDVTL = @KDVTL
    		   ,FATURANO = @FATURANO
    		   ,DVZBIRIMFIYAT = @DVZBIRIMFIYAT
    		   ,STOKDOVIZEDERI = @STOKDOVIZEDERI
    		   ,IND2 = @IND2
    		   ,IND3 = @IND3
    		   ,IND4 = @IND4
    		   ,SEVKTARIHI = @SEVKTARIHI
    		   ,BIRIMMALIYET = @BIRIMMALIYET
    		   ,TOPLAMMALIYET = @TOPLAMMALIYET
    		   ,IRSALIYETARIHI = @IRSALIYETARIHI
    		   ,SATICIPRIMORANI = @SATICIPRIMORANI
    		   ,SATICIPRIMI = @SATICIPRIMI
    		   ,KODU = @KODU
    		   ,KALAN = @KALAN
    		   ,ALTIND = @ALTIND
    		   ,DVZBIRIMMALIYETI = @DVZBIRIMMALIYETI
    		   ,DVZTOPLAMMALIYET = @DVZTOPLAMMALIYET
    		   ,OZELKOD2 = @OZELKOD2
    		   ,SATIR = @SATIR
    		   ,OTV = @OTV
    		   ,OTVTUTARI = @OTVTUTARI
    		   ,BARKOD = @BARKOD
    		   ,KDVSIZTOPLAM = @KDVSIZTOPLAM
    		   ,IR_SATIR = @IR_SATIR
    		   ,TEVKIFAT = @TEVKIFAT
    		   ,TEVKIFAT_KDVSI = @TEVKIFAT_KDVSI
    		   ,SEVIYE = @SEVIYE
    		   ,KALANTUTAR = @KALANTUTAR
    		   ,FFTUTARI = @FFTUTARI
    		   ,BAGLIMASRAF = @BAGLIMASRAF
    		   ,ISLEMTIPI = @ISLEMTIPI
    		   ,LOKASYON = @LOKASYON
    		   ,KARSILOKASYON = @KARSILOKASYON
    		   ,CARIADI = @CARIADI
    		   ,EKFIYAT1 = @EKFIYAT1
    		   ,EKFIYAT2 = @EKFIYAT2
    		   ,EKACIKLAMA = @EKACIKLAMA
    		   ,OZELKOD3 = @OZELKOD3
    		   ,EKALAN = @EKALAN
    		   ,TOTALSTOK = @TOTALSTOK
    		   ,SATIRTUTARI = @SATIRTUTARI
    		   ,SATIRKARI = @SATIRKARI
    		   ,STOKDOVIZI = @STOKDOVIZI
    		   ,IS_IRSALIYEDEN = @IS_IRSALIYEDEN
    		   ,Seriler_FID = @Seriler_FID
    		   ,ISLEMKODU = @ISLEMKODU
    		   ,OzelKod_FID = @OzelKod_FID
    		   ,OzelKod2_FID = @OzelKod2_FID
    		   ,OzelKod3_FID = @OzelKod3_FID
    		   ,ANABIRIMFIYAT = @ANABIRIMFIYAT
    		   ,GC_Tipi = @GC_Tipi
    		   ,UretimMamul_FID = @UretimMamul_FID
    		   ,URETICIKODU = @URETICIKODU
    		   ,BakimMalzeme_FID = @BakimMalzeme_FID
    		   ,TakimiBozma = @TakimiBozma
    		   ,UretimDT_FID = @UretimDT_FID
    		   ,Miktar2 = @Miktar2
    		   ,Miktar3 = @Miktar3
    		   ,FaturaDT_FID = @FaturaDT_FID
    		   ,Irsaliye_FID = @Irsaliye_FID
    		   ,EkVergiler = @EkVergiler
    		   ,MatrahEkVergi = @MatrahEkVergi
    		WHERE StokFisiDT_ID = @StokFisiDT_ID
    	END
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__StokFisiDTInsertUpdate.md`</small>
