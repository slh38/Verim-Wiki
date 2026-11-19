# View_FaturaDTDokum

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura satır dökümü/raporlarının view'ı — FATURADT satırlarını fatura başlığı, stok kartı ve özel kod bilgileriyle birleştirir.

## Açıklama

Satır bazlı satış/alış raporlarının (ürün bazında ciro, miktar, kâr) kaynağıdır. Ayrıntılı kolon listesi otomatik bölümde.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CARIADI` | varchar(75) | ✓ |  |
| 2 | `ISLEMTARIHI` | datetime | ✓ |  |
| 3 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 4 | `BIRIMI` | varchar(10) | ✓ |  |
| 5 | `REFBIRIMI` | varchar(10) | ✓ |  |
| 6 | `Stokkart_FID` | int | ✓ |  |
| 7 | `STOKKODU` | varchar(30) | ✓ |  |
| 8 | `STOKADI` | varchar(100) | ✓ |  |
| 9 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 10 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 11 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 12 | `KDV` | decimal(18,6) | ✓ |  |
| 13 | `KDVSIZTOPLAM` | decimal(38,7) | ✓ |  |
| 14 | `ALTIND` | decimal(38,7) | ✓ |  |
| 15 | `INDTL` | decimal(38,7) | ✓ |  |
| 16 | `KDVTL` | decimal(38,7) | ✓ |  |
| 17 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 18 | `Depolar_FID` | int | ✓ |  |
| 19 | `OZELKOD1` | varchar(50) | ✓ |  |
| 20 | `OZELKOD2` | varchar(50) | ✓ |  |
| 21 | `OZELKOD3` | varchar(50) | ✓ |  |
| 22 | `OZELKOD4` | varchar(50) | ✓ |  |
| 23 | `OZELKOD5` | varchar(50) | ✓ |  |
| 24 | `StokGrubu` | varchar(50) | ✓ |  |
| 25 | `KDV_1` | decimal(38,7) | ✓ |  |
| 26 | `KDV_8` | decimal(38,7) | ✓ |  |
| 27 | `KDV_18` | decimal(38,7) | ✓ |  |
| 28 | `KDV_10` | decimal(38,7) | ✓ |  |
| 29 | `KDV_20` | decimal(38,7) | ✓ |  |
| 30 | `Sube_FID` | int | ✓ |  |
| 31 | `TURU` | varchar(10) | ✓ |  |
| 32 | `CariKart_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `CariKart_FID, Fatura_ID, ISLEMKODU, NETALACAK, NETBORC, Sube_FID, TLALACAK, TLBORC`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, BIRIMI, CARIADI, CIKANMIKTAR, DVZTOPLAMMALIYET, Depolar_FID, Fatura_FID, GIRENMIKTAR, INDTL, ISLEMTARIHI, KDV, KDVSIZTOPLAM, KDVTL, KODU, MIKTARI, REFBIRIMI, StokKart_FID, TURU`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `OzelKod1_FID, OzelKod2_FID, OzelKod3_FID, OzelKod4_FID, OzelKod5_FID, StokGrubu_FID, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-11-04 17:03:14 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:37 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 1a536fe520)"

    ````sql
    
    
    CREATE View [dbo].[View_FaturaDTDokum]
    as
    select FATURADT.CARIADI,FATURADT.ISLEMTARIHI,FATURA.ISLEMKODU,FATURADT.BIRIMI,FATURADT.REFBIRIMI,FATURADT.Stokkart_FID,FATURADT.KODU as STOKKODU,FATURADT.ACIKLAMA as STOKADI,FATURADT.GIRENMIKTAR,FATURADT.CIKANMIKTAR,FATURADT.MIKTARI,FATURADT.KDV,
    CASE WHEN FATURA.NETALACAK>0  then KDVSIZTOPLAM*(FATURA.TLALACAK/FATURA.NETALACAK)
         WHEN FATURA.NETBORC>0  then KDVSIZTOPLAM*(FATURA.TLBORC/FATURA.NETBORC)  END  as KDVSIZTOPLAM ,
    CASE WHEN FATURA.NETALACAK>0  then ALTIND*(FATURA.TLALACAK/FATURA.NETALACAK)
         WHEN FATURA.NETBORC>0  then ALTIND*(FATURA.TLBORC/FATURA.NETBORC)  END  as ALTIND ,
    CASE WHEN FATURA.NETALACAK>0  then INDTL*(FATURA.TLALACAK/FATURA.NETALACAK)
         WHEN FATURA.NETBORC>0  then INDTL*(FATURA.TLBORC/FATURA.NETBORC)  END  as INDTL
    ,CASE WHEN FATURA.NETALACAK>0  then KDVTL*(FATURA.TLALACAK/FATURA.NETALACAK)
          WHEN FATURA.NETBORC>0  then KDVTL*(FATURA.TLBORC/FATURA.NETBORC)  END  as KDVTL
    	   ,FATURADT.DVZTOPLAMMALIYET,FATURADT.Depolar_FID
    ,s_Ozelkod_1.OZELKOD as OZELKOD1
    ,s_Ozelkod_2.OZELKOD as OZELKOD2
    ,s_Ozelkod_3.OZELKOD as OZELKOD3
    ,s_Ozelkod_4.OZELKOD as OZELKOD4
    ,s_Ozelkod_5.OZELKOD as OZELKOD5
    ,s_Grubu.OZELKOD as StokGrubu
    , CASE WHEN FATURA.NETALACAK>0 and FATURADT.KDV =1 then KDVTL*(FATURA.TLALACAK/FATURA.NETALACAK)
           WHEN FATURA.NETBORC>0 and FATURADT.KDV =1 then KDVTL*(FATURA.TLBORC/FATURA.NETBORC)  END  as KDV_1
    , CASE WHEN FATURA.NETALACAK>0 and FATURADT.KDV =8 then KDVTL*(FATURA.TLALACAK/FATURA.NETALACAK)
           WHEN FATURA.NETBORC>0 and FATURADT.KDV =8 then KDVTL*(FATURA.TLBORC/FATURA.NETBORC)  END  as KDV_8
    , CASE WHEN FATURA.NETALACAK>0 and FATURADT.KDV =18 then KDVTL*(FATURA.TLALACAK/FATURA.NETALACAK)
           WHEN FATURA.NETBORC>0 and FATURADT.KDV =18 then KDVTL*(FATURA.TLBORC/FATURA.NETBORC)  END  as KDV_18
    , CASE WHEN FATURA.NETALACAK>0 and FATURADT.KDV =10 then KDVTL*(FATURA.TLALACAK/FATURA.NETALACAK)
           WHEN FATURA.NETBORC>0 and FATURADT.KDV =10 then KDVTL*(FATURA.TLBORC/FATURA.NETBORC)  END  as KDV_10
    , CASE WHEN FATURA.NETALACAK>0 and FATURADT.KDV =20 then KDVTL*(FATURA.TLALACAK/FATURA.NETALACAK)
           WHEN FATURA.NETBORC>0 and FATURADT.KDV =20 then KDVTL*(FATURA.TLBORC/FATURA.NETBORC)  END  as KDV_20
    ,FATURA.Sube_FID,FATURADT.TURU,FATURA.CariKart_FID
    From FATURADT
    INNER JOIN FATURA ON (FATURA.Fatura_ID=FATURADT.Fatura_FID)
    LEFT JOIN STOKKART ON (STOKKART.Stokkart_ID=FATURADT.Stokkart_FID)
    LEFT JOIN OZELLIST S_Ozelkod_1 ON S_Ozelkod_1.OzelList_ID = STOKKART.OzelKod1_FID
    LEFT JOIN OZELLIST S_Ozelkod_2 ON S_Ozelkod_2.OzelList_ID = STOKKART.OzelKod2_FID
    LEFT JOIN OZELLIST s_Ozelkod_3 ON S_Ozelkod_3.OzelList_ID = STOKKART.OzelKod3_FID
    LEFT JOIN OZELLIST s_Ozelkod_4 ON S_Ozelkod_4.OzelList_ID = STOKKART.OzelKod4_FID
    LEFT JOIN OZELLIST s_Ozelkod_5 ON S_Ozelkod_5.OzelList_ID = STOKKART.OzelKod5_FID
    LEFT JOIN OZELLIST s_Grubu ON S_GRubu.OzelList_ID = STOKKART.StokGrubu_FID
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FaturaDTDokum.md`</small>
