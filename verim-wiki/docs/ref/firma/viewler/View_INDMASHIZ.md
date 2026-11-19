# View_INDMASHIZ

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> İndirim/masraf/hizmet kartları listesi — muhasebe hesap planı bağlantıları ve grup adlarıyla.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `IndMasHiz_ID` | int |  |  |
| 2 | `KODU` | varchar(30) | ✓ |  |
| 3 | `ACIKLAMA` | varchar(50) | ✓ |  |
| 4 | `KDV` | decimal(18,6) | ✓ |  |
| 5 | `TURU` | varchar(30) | ✓ |  |
| 6 | `BIRIMI` | varchar(10) | ✓ |  |
| 7 | `BIRIMFIYATI` | decimal(18,6) | ✓ |  |
| 8 | `ISKONTO` | decimal(18,6) | ✓ |  |
| 9 | `TEVKIFAT` | bit | ✓ |  |
| 10 | `DOVIZTURU` | varchar(5) | ✓ |  |
| 11 | `OzelKod_FID` | int | ✓ |  |
| 12 | `Grubu_FID` | int | ✓ |  |
| 13 | `BORC` | decimal(18,6) | ✓ |  |
| 14 | `ALACAK` | decimal(18,6) | ✓ |  |
| 15 | `AlisHesapPlani_FID` | int | ✓ |  |
| 16 | `SatisHesapPlani_FID` | int | ✓ |  |
| 17 | `AlisIadeHesapPlani_FID` | int | ✓ |  |
| 18 | `SatisIadeHesapPlani_FID` | int | ✓ |  |
| 19 | `EFaturaBirimi` | varchar(10) | ✓ |  |
| 20 | `DurumKodu` | varchar(25) | ✓ |  |
| 21 | `Aktarim` | varchar(1) |  |  |
| 22 | `OZELKOD` | varchar(50) | ✓ |  |
| 23 | `GRUBU` | varchar(50) | ✓ |  |
| 24 | `SECIM` | bit | ✓ |  |
| 25 | `UretimKatsayisi` | decimal(18,6) | ✓ |  |
| 26 | `UretimKatsayisi_2` | decimal(18,6) | ✓ |  |
| 27 | `AlisMuhKodu` | varchar(30) | ✓ |  |
| 28 | `SatisMuhKodu` | varchar(30) | ✓ |  |
| 29 | `AlisIadeMuhKodu` | varchar(30) | ✓ |  |
| 30 | `SatisIAdeMuhKodu` | varchar(30) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [HESAPPLANI](../tablolar/HESAPPLANI.md) — kolonlar: `HESAPKODU, HesapPlani_ID`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, AlisHesapPlani_FID, AlisIadeHesapPlani_FID, BIRIMFIYATI, BIRIMI, BORC, DOVIZTURU, DurumKodu, EFaturaBirimi, Grubu_FID, ISKONTO, IndMasHiz_ID, KDV, KODU, OzelKod_FID, SECIM, SatisHesapPlani_FID, SatisIadeHesapPlani_FID, TEVKIFAT, TURU, UretimKatsayisi, UretimKatsayisi_2`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-07-11 11:58:36 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-08-01 18:52:18 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-07-07 15:18:46 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c2937aeb71)"

    ````sql
    
    
    
    
    
    CREATE VIEW [dbo].[View_INDMASHIZ]
    AS
    
    SELECT  IndMasHiz_ID,KODU
               ,INDMASHIZ.ACIKLAMA
               ,KDV
               ,INDMASHIZ.TURU
               ,BIRIMI
               ,BIRIMFIYATI
               ,ISKONTO
               ,TEVKIFAT
               ,DOVIZTURU
               ,OzelKod_FID
               ,Grubu_FID
               ,INDMASHIZ.BORC
               ,INDMASHIZ.ALACAK
               ,AlisHesapPlani_FID
               ,SatisHesapPlani_FID
               ,AlisIadeHesapPlani_FID
               ,SatisIadeHesapPlani_FID
               ,EFaturaBirimi
    		   ,Coalesce(DurumKodu,'') as DurumKodu
               ,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,
    		   O1.OZELKOD as OZELKOD,
    		   G1.OZELKOD as GRUBU,
    		   INDMASHIZ.SECIM,
    		   UretimKatsayisi,
    		   UretimKatsayisi_2,
    		   HPAlis.HESAPKODU as AlisMuhKodu,
    		   HPSatis.HESAPKODU as SatisMuhKodu,
    		   HPAlisIade.HESAPKODU as AlisIadeMuhKodu,
    		   HPSatisIade.HESAPKODU as SatisIAdeMuhKodu
    FROM       dbo.INDMASHIZ
    LEFT JOIN OZELLIST O1
    ON OzelKod_FID = O1.OzelList_ID
    LEFT JOIN OZELLIST G1
    ON Grubu_FID = G1.OzelList_ID
    LEFT JOIN dbo.HESAPPLANI HPAlis
    ON HesapPlani_ID = AlisHesapPlani_FID
    LEFT JOIN dbo.HESAPPLANI HPAlisIade
    ON HPAlisIade.HesapPlani_ID = AlisIadeHesapPlani_FID
    LEFT JOIN dbo.HESAPPLANI HPSatis
    ON HPSatis.HesapPlani_ID = SatisHesapPlani_FID
    LEFT JOIN dbo.HESAPPLANI HPSatisIade
    ON HPSatisIade.HesapPlani_ID = SatisIadeHesapPlani_FID
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash f5943f0189)"

    ````sql
    
    
    
    
    CREATE VIEW [dbo].[View_INDMASHIZ]
    AS
    
    SELECT  IndMasHiz_ID,KODU
               ,INDMASHIZ.ACIKLAMA
               ,KDV
               ,INDMASHIZ.TURU
               ,BIRIMI
               ,BIRIMFIYATI
               ,ISKONTO
               ,TEVKIFAT
               ,DOVIZTURU
               ,OzelKod_FID
               ,Grubu_FID
               ,INDMASHIZ.BORC
               ,INDMASHIZ.ALACAK
               ,AlisHesapPlani_FID
               ,SatisHesapPlani_FID
               ,AlisIadeHesapPlani_FID
               ,SatisIadeHesapPlani_FID
               ,EFaturaBirimi
    		   ,Coalesce(DurumKodu,'') as DurumKodu
               ,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,
    		   O1.OZELKOD as OZELKOD,
    		   G1.OZELKOD as GRUBU,
    		   SECIM,
    		   UretimKatsayisi,
    		   UretimKatsayisi_2,
    		   HPAlis.HESAPKODU as AlisMuhKodu,
    		   HPSatis.HESAPKODU as SatisMuhKodu,
    		   HPAlisIade.HESAPKODU as AlisIadeMuhKodu,
    		   HPSatisIade.HESAPKODU as SatisIAdeMuhKodu
    FROM       dbo.INDMASHIZ
    LEFT JOIN OZELLIST O1
    ON OzelKod_FID = O1.OzelList_ID
    LEFT JOIN OZELLIST G1
    ON Grubu_FID = G1.OzelList_ID
    LEFT JOIN dbo.HESAPPLANI HPAlis
    ON HesapPlani_ID = AlisHesapPlani_FID
    LEFT JOIN dbo.HESAPPLANI HPAlisIade
    ON HPAlisIade.HesapPlani_ID = AlisIadeHesapPlani_FID
    LEFT JOIN dbo.HESAPPLANI HPSatis
    ON HPSatis.HesapPlani_ID = SatisHesapPlani_FID
    LEFT JOIN dbo.HESAPPLANI HPSatisIade
    ON HPSatisIade.HesapPlani_ID = SatisIadeHesapPlani_FID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_INDMASHIZ.md`</small>
