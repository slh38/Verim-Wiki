# View_STOKFISIDT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Stok fişi satırları.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokFisiDT_ID` 🔑 identity | int |  |  |
| 2 | `StokFisi_FID` | int | ✓ |  |
| 3 | `Fatura_FID` | int | ✓ |  |
| 4 | `StokFisiDT_FID` | int | ✓ |  |
| 5 | `StokKart_FID` | int | ✓ |  |
| 6 | `CariKart_FID` | int | ✓ |  |
| 7 | `SiparisDT_FID` | int | ✓ |  |
| 8 | `FFFaturaDT_FID` | int | ✓ |  |
| 9 | `IndMasHiz_FID` | int | ✓ |  |
| 10 | `FasonDT_FID` | int | ✓ |  |
| 11 | `Depolar_FID` | int | ✓ |  |
| 12 | `Depolar_FID2` | int | ✓ |  |
| 13 | `TMP_Serino` | int | ✓ |  |
| 14 | `ISLEMTARIHI` | datetime | ✓ |  |
| 15 | `DONEM` | varchar(10) | ✓ |  |
| 16 | `TURU` | varchar(10) | ✓ |  |
| 17 | `CARIKODU` | varchar(10) | ✓ |  |
| 18 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 19 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 20 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 21 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 22 | `REFBIRIMI` | varchar(10) | ✓ |  |
| 23 | `REFCARP` | decimal(18,6) | ✓ |  |
| 24 | `BIRIMI` | varchar(10) | ✓ |  |
| 25 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 26 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 27 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 28 | `OZELKOD` | varchar(30) | ✓ |  |
| 29 | `MASRAF` | decimal(18,6) | ✓ |  |
| 30 | `IND` | decimal(18,6) | ✓ |  |
| 31 | `INDTL` | decimal(18,6) | ✓ |  |
| 32 | `KDV` | decimal(18,6) | ✓ |  |
| 33 | `KDVTL` | decimal(18,6) | ✓ |  |
| 34 | `FATURANO` | varchar(20) | ✓ |  |
| 35 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 36 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  |
| 37 | `IND2` | decimal(18,6) | ✓ |  |
| 38 | `IND3` | decimal(18,6) | ✓ |  |
| 39 | `IND4` | decimal(18,6) | ✓ |  |
| 40 | `IND5` | decimal(18,6) | ✓ |  |
| 41 | `SEVKTARIHI` | datetime | ✓ |  |
| 42 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |
| 43 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 44 | `IRSALIYETARIHI` | datetime | ✓ |  |
| 45 | `SATICIPRIMORANI` | decimal(18,6) | ✓ |  |
| 46 | `SATICIPRIMI` | decimal(18,6) | ✓ |  |
| 47 | `KODU` | varchar(30) | ✓ |  |
| 48 | `KALAN` | decimal(18,6) | ✓ |  |
| 49 | `ALTIND` | decimal(18,6) | ✓ |  |
| 50 | `OZELKOD2` | varchar(20) | ✓ |  |
| 51 | `SATIR` | varchar(8) | ✓ |  |
| 52 | `OTV` | decimal(18,6) | ✓ |  |
| 53 | `OTVTUTARI` | decimal(18,6) | ✓ |  |
| 54 | `BARKOD` | varchar(30) | ✓ |  |
| 55 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  |
| 56 | `IR_SATIR` | varchar(8) | ✓ |  |
| 57 | `TEVKIFAT` | bit | ✓ |  |
| 58 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |
| 59 | `SEVIYE` | smallint | ✓ |  |
| 60 | `KALANTUTAR` | decimal(18,6) | ✓ |  |
| 61 | `FFTUTARI` | decimal(18,6) | ✓ |  |
| 62 | `BAGLIMASRAF` | decimal(18,6) | ✓ |  |
| 63 | `ISLEMTIPI` | varchar(25) | ✓ |  |
| 64 | `LOKASYON` | varchar(20) | ✓ |  |
| 65 | `KARSILOKASYON` | varchar(20) | ✓ |  |
| 66 | `CARIADI` | varchar(75) | ✓ |  |
| 67 | `EKFIYAT1` | decimal(18,6) | ✓ |  |
| 68 | `EKFIYAT2` | decimal(18,6) | ✓ |  |
| 69 | `EKACIKLAMA` | varchar(60) | ✓ |  |
| 70 | `OZELKOD3` | varchar(20) | ✓ |  |
| 71 | `EKALAN` | varchar(5) | ✓ |  |
| 72 | `TOTALSTOK` | decimal(18,6) | ✓ |  |
| 73 | `SATIRTUTARI` | decimal(18,6) | ✓ |  |
| 74 | `SATIRKARI` | decimal(18,6) | ✓ |  |
| 75 | `STOKDOVIZI` | varchar(10) | ✓ |  |
| 76 | `IS_IRSALIYEDEN` | bit | ✓ |  |
| 77 | `Seriler_FID` | int | ✓ |  |
| 78 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 79 | `OzelKod_FID` | int | ✓ |  |
| 80 | `OzelKod2_FID` | int | ✓ |  |
| 81 | `OzelKod3_FID` | int | ✓ |  |
| 82 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 83 | `GC_Tipi` | smallint | ✓ |  |
| 84 | `UretimMamul_FID` | int | ✓ |  |
| 85 | `URETICIKODU` | varchar(20) | ✓ |  |
| 86 | `BakimMalzeme_FID` | int | ✓ |  |
| 87 | `TakimiBozma` | bit | ✓ |  |
| 88 | `UretimDT_FID` | int | ✓ |  |
| 89 | `Miktar2` | decimal(18,6) | ✓ |  |
| 90 | `Miktar3` | decimal(18,6) | ✓ |  |
| 91 | `FaturaDT_FID` | int | ✓ |  |
| 92 | `Irsaliye_FID` | int | ✓ |  |
| 93 | `EkVergiler` | decimal(18,6) | ✓ |  |
| 94 | `MatrahEkVergi` | decimal(18,6) | ✓ |  |
| 95 | `SiparisTakimDT_FID` | int | ✓ |  |
| 96 | `DigerDoviz` | varchar(5) | ✓ |  |
| 97 | `DigerDovizFiyat` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, BakimMalzeme_FID, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, Depolar_FID, Depolar_FID2, DigerDoviz, DigerDovizFiyat, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, EkVergiler, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, IND, IND2, IND3, IND4, IND5, INDTL, IRSALIYETARIHI, IR_SATIR` …

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:37 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 635bfec3f4)"

    ````sql
    
    CREATE VIEW [dbo].[View_STOKFISIDT]
    AS
    SELECT [StokFisiDT_ID]
          ,[StokFisi_FID]
          ,[Fatura_FID]
          ,[StokFisiDT_FID]
          ,[StokKart_FID]
          ,[CariKart_FID]
          ,[SiparisDT_FID]
          ,[FFFaturaDT_FID]
          ,[IndMasHiz_FID]
          ,[FasonDT_FID]
          ,[Depolar_FID]
          ,[Depolar_FID2]
          ,[TMP_Serino]
          ,[ISLEMTARIHI]
          ,[DONEM]
          ,[TURU]
          ,[CARIKODU]
          ,[ACIKLAMA]
          ,[GIRENMIKTAR]
          ,[CIKANMIKTAR]
          ,[MIKTARI]
          ,[REFBIRIMI]
          ,[REFCARP]
          ,[BIRIMI]
          ,[BIRIMFIYAT]
          ,[PARABIRIMI]
          ,[TOPLAM]
          ,[OZELKOD]
          ,[MASRAF]
          ,[IND]
          ,[INDTL]
          ,[KDV]
          ,[KDVTL]
          ,[FATURANO]
          ,[DVZBIRIMFIYAT]
          ,[STOKDOVIZEDERI]
          ,[IND2]
          ,[IND3]
          ,[IND4]
          ,[IND5]
          ,[SEVKTARIHI]
          ,[BIRIMMALIYET]
          ,[TOPLAMMALIYET]
          ,[IRSALIYETARIHI]
          ,[SATICIPRIMORANI]
          ,[SATICIPRIMI]
          ,[KODU]
          ,[KALAN]
          ,[ALTIND]
          ,[OZELKOD2]
          ,[SATIR]
          ,[OTV]
          ,[OTVTUTARI]
          ,[BARKOD]
          ,[KDVSIZTOPLAM]
          ,[IR_SATIR]
          ,[TEVKIFAT]
          ,[TEVKIFAT_KDVSI]
          ,[SEVIYE]
          ,[KALANTUTAR]
          ,[FFTUTARI]
          ,[BAGLIMASRAF]
          ,[ISLEMTIPI]
          ,[LOKASYON]
          ,[KARSILOKASYON]
          ,[CARIADI]
          ,[EKFIYAT1]
          ,[EKFIYAT2]
          ,[EKACIKLAMA]
          ,[OZELKOD3]
          ,[EKALAN]
          ,[TOTALSTOK]
          ,[SATIRTUTARI]
          ,[SATIRKARI]
          ,[STOKDOVIZI]
          ,[IS_IRSALIYEDEN]
          ,[Seriler_FID]
          ,[ISLEMKODU]
          ,[OzelKod_FID]
          ,[OzelKod2_FID]
          ,[OzelKod3_FID]
          ,[ANABIRIMFIYAT]
          ,[GC_Tipi]
          ,[UretimMamul_FID]
          ,[URETICIKODU]
          ,[BakimMalzeme_FID]
          ,[TakimiBozma]
          ,[UretimDT_FID]
          ,[Miktar2]
          ,[Miktar3]
          ,[FaturaDT_FID]
          ,[Irsaliye_FID]
          ,[EkVergiler]
          ,[MatrahEkVergi]
          ,[SiparisTakimDT_FID]
          ,[DigerDoviz]
          ,[DigerDovizFiyat]
      FROM [dbo].[STOKFISIDT]
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKFISIDT.md`</small>
