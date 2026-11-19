# FN$DepolarBarkodLokasyon

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun depo × barkod × lokasyon kırılımında giren/çıkan ve açık sipariş (rezerve) miktarı. 🟧 __FaturaWebIslemleri okur.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Depolar_FID` | int | ✓ |  |
| 2 | `BARKOD` | varchar(30) | ✓ |  |
| 3 | `LOKASYON` | varchar(20) | ✓ |  |
| 4 | `TOPLAMGIRENMIKTAR` | decimal(38,6) | ✓ |  |
| 5 | `TOPLAMCIKANMIKTAR` | decimal(38,6) | ✓ |  |
| 6 | `REZERVE` | decimal(38,6) | ✓ |  |
| 7 | `DEPOKODU` | varchar(10) | ✓ |  |
| 8 | `DEPOADI` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `DEPOADI, DEPOKODU, Depolar_ID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `BARKOD, CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, ISLEMKODU, LOKASYON, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `BARKOD, CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, LOKASYON, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:03 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 1de87c02be)"

    ````sql
    
    
    
    CREATE FUNCTION [dbo].[FN$DepolarBarkodLokasyon](@stokid INT)
    RETURNS TABLE
    AS
    RETURN
    
    Select Depolar_FID,BARKOD,LOKASYON,
    SUM(GIRENMIKTAR)TOPLAMGIRENMIKTAR
    ,SUM(CIKANMIKTAR)TOPLAMCIKANMIKTAR
    ,NULL as REZERVE
    ,(Select DEPOKODU FROM DEPOLAR WHERE Depolar_ID =Depolar_FID)DEPOKODU
    ,(Select DEPOADI FROM DEPOLAR WHERE Depolar_ID =Depolar_FID)DEPOADI
    From FATURADT
    Where StokKart_FID =@stokid
    Group By Depolar_FID,BARKOD,LOKASYON
    UNION ALL
    Select Depolar_FID,BARKOD,LOKASYON,
    SUM(GIRENMIKTAR)TOPLAMGIRENMIKTAR
    ,SUM(CIKANMIKTAR)TOPLAMCIKANMIKTAR
    ,NULL
    ,(Select DEPOKODU FROM DEPOLAR WHERE Depolar_ID =Depolar_FID)DEPOKODU
    ,(Select DEPOADI FROM DEPOLAR WHERE Depolar_ID =Depolar_FID)DEPOADI
    From STOKFISIDT
    Where StokKart_FID =@stokid
    Group By Depolar_FID,BARKOD,LOKASYON
    UNION ALL
    Select Depolar_FID,BARKOD,LOKASYON
    ,NULL
    ,NULL
    ,SUM(CIKANMIKTAR)REZERVE
    ,(Select DEPOKODU FROM DEPOLAR WHERE Depolar_ID =Depolar_FID)DEPOKODU
    ,(Select DEPOADI FROM DEPOLAR WHERE Depolar_ID =Depolar_FID)DEPOADI
    From FATURADT
    Where ISLEMKODU = 'IR_Rezerve' and StokKart_FID =@stokid
    Group By Depolar_FID,BARKOD,LOKASYON
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$DepolarBarkodLokasyon.md`</small>
