# View_FaturaDt

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> FATURADT'nin bütün kolonlarını, işlem kodunun açıklamasıyla (VerimSQL.ISLEMKODU) birlikte döndüren satır listesi view'ı.

## Açıklama

`FATURADT LEFT JOIN VerimSQL.dbo.ISLEMKODU ON ReferansAdi = FATURADT.ISLEMKODU`. `ISLEMTIPI` kolonu ISLEMKODU.Aciklama'dan gelir; FATURADT'deki kendi ISLEMTIPI kolonunun yerine geçer. Ek hesaplama yok.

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
| 18 | `CARIKODU` | varchar(20) | ✓ |  |
| 19 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 20 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 21 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 22 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 23 | `REFBIRIMI` | varchar(10) | ✓ |  |
| 24 | `REFCARP` | decimal(18,6) | ✓ |  |
| 25 | `BIRIMI` | varchar(10) | ✓ |  |
| 26 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 27 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 28 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 29 | `OZELKOD` | varchar(30) | ✓ |  |
| 30 | `MASRAF` | decimal(18,6) | ✓ |  |
| 31 | `IND` | decimal(18,6) | ✓ |  |
| 32 | `INDTL` | decimal(18,6) | ✓ |  |
| 33 | `KDV` | decimal(18,6) | ✓ |  |
| 34 | `KDVTL` | decimal(18,6) | ✓ |  |
| 35 | `FATURANO` | varchar(20) | ✓ |  |
| 36 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 37 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  |
| 38 | `IND2` | decimal(18,6) | ✓ |  |
| 39 | `IND3` | decimal(18,6) | ✓ |  |
| 40 | `IND4` | decimal(18,6) | ✓ |  |
| 41 | `SEVKTARIHI` | datetime | ✓ |  |
| 42 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |
| 43 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 44 | `IRSALIYETARIHI` | datetime | ✓ |  |
| 45 | `SATICIPRIMORANI` | decimal(18,6) | ✓ |  |
| 46 | `SATICIPRIMI` | decimal(18,6) | ✓ |  |
| 47 | `KODU` | varchar(30) | ✓ |  |
| 48 | `KALAN` | decimal(18,6) | ✓ |  |
| 49 | `ALTIND` | decimal(18,6) | ✓ |  |
| 50 | `SatirBirimEderiTL` | decimal(38,20) | ✓ |  |
| 51 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ |  |
| 52 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 53 | `OZELKOD2` | varchar(20) | ✓ |  |
| 54 | `SATIR` | varchar(8) | ✓ |  |
| 55 | `OTV` | decimal(18,6) | ✓ |  |
| 56 | `OTVTUTARI` | decimal(18,6) | ✓ |  |
| 57 | `BARKOD` | varchar(30) | ✓ |  |
| 58 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  |
| 59 | `IR_SATIR` | varchar(8) | ✓ |  |
| 60 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |
| 61 | `SEVIYE` | smallint | ✓ |  |
| 62 | `KALANTUTAR` | decimal(18,6) | ✓ |  |
| 63 | `FFTUTARI` | decimal(18,6) | ✓ |  |
| 64 | `BAGLIMASRAF` | decimal(18,6) | ✓ |  |
| 65 | `TakimUrun` | bit | ✓ |  |
| 66 | `KdvEderiTL` | decimal(18,6) | ✓ |  |
| 67 | `LOKASYON` | varchar(20) | ✓ |  |
| 68 | `KARSILOKASYON` | varchar(20) | ✓ |  |
| 69 | `CARIADI` | varchar(75) | ✓ |  |
| 70 | `EKFIYAT1` | decimal(18,6) | ✓ |  |
| 71 | `EKFIYAT2` | decimal(18,6) | ✓ |  |
| 72 | `EKACIKLAMA` | varchar(60) | ✓ |  |
| 73 | `OZELKOD3` | varchar(20) | ✓ |  |
| 74 | `EKALAN` | varchar(25) | ✓ |  |
| 75 | `TakimiBozma` | bit | ✓ |  |
| 76 | `TevkifatYuzde` | decimal(38,16) | ✓ |  |
| 77 | `SatirEderiTL` | decimal(18,6) | ✓ |  |
| 78 | `EkVergiler` | decimal(18,6) | ✓ |  |
| 79 | `MatrahEkVergi` | decimal(18,6) | ✓ |  |
| 80 | `SATIRKARI` | decimal(18,6) | ✓ |  |
| 81 | `STOKDOVIZI` | varchar(10) | ✓ |  |
| 82 | `IS_IRSALIYEDEN` | bit | ✓ |  |
| 83 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 84 | `OzelKod_FID` | int | ✓ |  |
| 85 | `OzelKod2_FID` | int | ✓ |  |
| 86 | `OzelKod3_FID` | int | ✓ |  |
| 87 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 88 | `GC_Tipi` | smallint | ✓ |  |
| 89 | `SATIRKARORANI` | decimal(18,6) | ✓ |  |
| 90 | `Upt_Flg` | smallint | ✓ |  |
| 91 | `KarDurum` | smallint | ✓ |  |
| 92 | `HazirMiktar` | decimal(18,6) | ✓ |  |
| 93 | `BekleyenMiktar` | decimal(19,6) | ✓ |  |
| 94 | `TOTALSTOK` | decimal(18,6) | ✓ |  |
| 95 | `SATIRTUTARI` | decimal(18,6) | ✓ |  |
| 96 | `URETICIKODU` | varchar(20) | ✓ |  |
| 97 | `DeleteDateTime` | datetime | ✓ |  |
| 98 | `InsertTriggerProcCalisti` | tinyint | ✓ |  |
| 99 | `ISLEMTIPI` | varchar(30) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, BekleyenMiktar, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, DeleteDateTime, Depolar_FID, Depolar_FID2, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, EkVergiler, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, FaturaDT_ID, Fatura_FID, GC_Tipi, GIRENMIKTAR, HazirMiktar, IND, IND2, IND3, IND4, INDTL` …

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:03 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 1aa9236244)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_FaturaDt]
    AS
    SELECT  FaturaDT_ID, FaturaDT_FID, Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID, Depolar_FID2, Seriler_FID, TMP_Serino,
            ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL,
            FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, SatirBirimEderiTL,
            DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, TakimUrun,
            KdvEderiTL, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN,  TakimiBozma, TevkifatYuzde, SatirEderiTL, EkVergiler, MatrahEkVergi,
            SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN, FATURADT.ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar, BekleyenMiktar,
            TOTALSTOK, SATIRTUTARI, URETICIKODU,DeleteDateTime,  InsertTriggerProcCalisti, IK.Aciklama as ISLEMTIPI
    FROM    dbo.FATURADT
    LEFT JOIN  VerimSQL.dbo.ISLEMKODU IK ON ReferansAdi = dbo.FATURADT.ISLEMKODU
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FaturaDt.md`</small>
