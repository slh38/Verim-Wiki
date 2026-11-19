# FN$FaturaDetayi

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Verilen faturanın satırlarını (FATURADT kolonları + işlem açıklaması) döndüren inline tablo fonksiyonu.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@faturaid` | int |  |

## Açıklama

Kullanım: `SELECT * FROM dbo.[FN$FaturaDetayi](@faturaId)`.

`FATURADT WHERE Fatura_FID = @faturaid`; `ISLEMTIPI` alt sorguyla `VerimSQL.dbo.ISLEMKODU`'ndan gelir. Sadece **faturaya bağlı** satırları döndürür (irsaliye satırlarını içermez).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FaturaDT_ID` | int |  |  |
| 2 | `FaturaDT_FID` | int | ✓ |  |
| 3 | `Fatura_FID` | int | ✓ |  |
| 4 | `Irsaliye_FID` | int | ✓ |  |
| 5 | `StokKart_FID` | int | ✓ |  |
| 6 | `CariKart_FID` | int | ✓ |  |
| 7 | `SiparisDT_FID` | int | ✓ |  |
| 8 | `FFFaturaDT_FID` | int | ✓ |  |
| 9 | `IndMasHiz_FID` | int | ✓ |  |
| 10 | `FasonDT_FID` | int | ✓ |  |
| 11 | `Depolar_FID` | int | ✓ |  |
| 12 | `Depolar_FID2` | int | ✓ |  |
| 13 | `Seriler_FID` | int | ✓ |  |
| 14 | `TMP_Serino` | int | ✓ |  |
| 15 | `ISLEMTARIHI` | datetime | ✓ |  |
| 16 | `DONEM` | varchar(10) | ✓ |  |
| 17 | `TURU` | varchar(10) | ✓ |  |
| 18 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 19 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 20 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 21 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 22 | `Miktar2` | decimal(18,6) | ✓ |  |
| 23 | `Miktar3` | decimal(18,6) | ✓ |  |
| 24 | `Miktar4` | decimal(18,6) | ✓ |  |
| 25 | `REFBIRIMI` | varchar(10) | ✓ |  |
| 26 | `REFCARP` | decimal(18,6) | ✓ |  |
| 27 | `BIRIMI` | varchar(10) | ✓ |  |
| 28 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 29 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 30 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 31 | `OZELKOD` | varchar(30) | ✓ |  |
| 32 | `MASRAF` | decimal(18,6) | ✓ |  |
| 33 | `IND` | decimal(18,6) | ✓ |  |
| 34 | `INDTL` | decimal(18,6) | ✓ |  |
| 35 | `KDV` | decimal(18,6) | ✓ |  |
| 36 | `KDVTL` | decimal(18,6) | ✓ |  |
| 37 | `FATURANO` | varchar(20) | ✓ |  |
| 38 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 39 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  |
| 40 | `IND2` | decimal(18,6) | ✓ |  |
| 41 | `IND3` | decimal(18,6) | ✓ |  |
| 42 | `IND4` | decimal(18,6) | ✓ |  |
| 43 | `SEVKTARIHI` | datetime | ✓ |  |
| 44 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |
| 45 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 46 | `IRSALIYETARIHI` | datetime | ✓ |  |
| 47 | `SATICIPRIMORANI` | decimal(18,6) | ✓ |  |
| 48 | `SATICIPRIMI` | decimal(18,6) | ✓ |  |
| 49 | `KODU` | varchar(30) | ✓ |  |
| 50 | `KALAN` | decimal(18,6) | ✓ |  |
| 51 | `ALTIND` | decimal(18,6) | ✓ |  |
| 52 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ |  |
| 53 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 54 | `OZELKOD2` | varchar(20) | ✓ |  |
| 55 | `SATIR` | varchar(8) | ✓ |  |
| 56 | `OTV` | decimal(18,6) | ✓ |  |
| 57 | `OTVTUTARI` | decimal(18,6) | ✓ |  |
| 58 | `BARKOD` | varchar(30) | ✓ |  |
| 59 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  |
| 60 | `IR_SATIR` | varchar(8) | ✓ |  |
| 61 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |
| 62 | `SEVIYE` | smallint | ✓ |  |
| 63 | `KALANTUTAR` | decimal(18,6) | ✓ |  |
| 64 | `FFTUTARI` | decimal(18,6) | ✓ |  |
| 65 | `BAGLIMASRAF` | decimal(18,6) | ✓ |  |
| 66 | `KRS_KONSINYE` | decimal(18,6) | ✓ |  |
| 67 | `TakimUrun` | bit | ✓ |  |
| 68 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 69 | `LOKASYON` | varchar(20) | ✓ |  |
| 70 | `KARSILOKASYON` | varchar(20) | ✓ |  |
| 71 | `EKFIYAT1` | decimal(18,6) | ✓ |  |
| 72 | `EKFIYAT2` | decimal(18,6) | ✓ |  |
| 73 | `EKACIKLAMA` | varchar(60) | ✓ |  |
| 74 | `OZELKOD3` | varchar(20) | ✓ |  |
| 75 | `EKALAN` | varchar(25) | ✓ |  |
| 76 | `TOTALSTOK` | decimal(18,6) | ✓ |  |
| 77 | `SATIRTUTARI` | decimal(18,6) | ✓ |  |
| 78 | `SATIRKARI` | decimal(18,6) | ✓ |  |
| 79 | `STOKDOVIZI` | varchar(10) | ✓ |  |
| 80 | `IS_IRSALIYEDEN` | bit | ✓ |  |
| 81 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 82 | `OzelKod_FID` | int | ✓ |  |
| 83 | `OzelKod2_FID` | int | ✓ |  |
| 84 | `OzelKod3_FID` | int | ✓ |  |
| 85 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 86 | `GC_Tipi` | smallint | ✓ |  |
| 87 | `SATIRKARORANI` | decimal(18,6) | ✓ |  |
| 88 | `Upt_Flg` | smallint | ✓ |  |
| 89 | `KarDurum` | smallint | ✓ |  |
| 90 | `HazirMiktar` | decimal(18,6) | ✓ |  |
| 91 | `BekleyenMiktar` | decimal(19,6) | ✓ |  |
| 92 | `DeleteDateTime` | datetime | ✓ |  |
| 93 | `URETICIKODU` | varchar(20) | ✓ |  |
| 94 | `TakimiBozma` | bit | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, BekleyenMiktar, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, DeleteDateTime, Depolar_FID, Depolar_FID2, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, FaturaDT_ID, Fatura_FID, GC_Tipi, GIRENMIKTAR, HazirMiktar, IND, IND2, IND3, IND4, INDTL, IRSALIYETARIHI, IR_SATIR, ISLEMKODU` …

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-06-01 22:58:03 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-04-27 10:38:53 |
| Rest·V2 | restoran | A | 2026-06-08 15:35:26 |
| Mezb·V3 | mezbaha | A | 2026-06-15 12:58:25 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:51 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a8780160ea)"

    ````sql
    
    CREATE FUNCTION [dbo].[FN$FaturaDetayi](@faturaid INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT  FaturaDT_ID, FaturaDT_FID, Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID,
            Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, DONEM, TURU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI,Miktar2,Miktar3,Miktar4,REFBIRIMI, REFCARP, BIRIMI,
            BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI,
            BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2,
            SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, KRS_KONSINYE,TakimUrun,
            (SELECT Aciklama FROM VerimSQL.dbo.ISLEMKODU WHERE (ReferansAdi = dbo.FATURADT.ISLEMKODU)) AS ISLEMTIPI,
    		LOKASYON, KARSILOKASYON, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN,
    		ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, BekleyenMiktar,
    		DeleteDateTime, URETICIKODU, TakimiBozma
    FROM    dbo.FATURADT
    
    Where Fatura_FID=@faturaid
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$FaturaDetayi.md`</small>
