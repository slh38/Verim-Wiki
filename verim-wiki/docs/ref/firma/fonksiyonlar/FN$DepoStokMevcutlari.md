# FN$DepoStokMevcutlari

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Bir deponun (@depoid) stok başına giren/çıkan/mevcudu; FATURADT + STOKFISIDT (UNION, satır ID'li). Depo bazında doğru kaynak.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@depoid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `TOPLAMGIREN` | decimal(38,6) | ✓ |  |
| 3 | `TOPLAMCIKAN` | decimal(38,6) | ✓ |  |
| 4 | `MEVCUT` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, FaturaDT_ID, GIRENMIKTAR, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokFisiDT_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[FN$DepoStokEderleri](../fonksiyonlar/FN$DepoStokEderleri.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:03 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a68c4c689c)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$DepoStokMevcutlari](@depoid INT)
    RETURNS TABLE
    AS
    RETURN
    
    with hareket as (
    	SELECT StokKart_FID,Depolar_FID,GIRENMIKTAR as Giren,CIKANMIKTAR as Cikan,FaturaDT_ID as Belge_ID
    	From FATURADT
    	where StokKart_FID > 0 and Depolar_FID = @depoid
    	UNION
    	SELECT StokKart_FID,Depolar_FID,GIRENMIKTAR,CIKANMIKTAR,StokFisiDT_ID
    	From STOKFISIDT
    	where StokKart_FID > 0 and Depolar_FID = @depoid
    	)
    
    Select StokKart_FID,
    	SUM(Giren)TOPLAMGIREN,
    	SUM(Cikan)TOPLAMCIKAN,
    	Coalesce(SUM(Giren),0)-Coalesce(SUM(Cikan),0)MEVCUT
    	From hareket
    Where Depolar_FID = @depoid
    Group By StokKart_FID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$DepoStokMevcutlari.md`</small>
