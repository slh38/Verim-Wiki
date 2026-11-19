# FN$AltReceteListesi

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek reçetenin alt reçetelerini özyinelemeli listeler (URETIMRCT; boş).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@receteid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SR` | varchar(1) |  |  |
| 2 | `say` | int | ✓ |  |
| 3 | `UretimRct_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [URETIMRCT](../tablolar/URETIMRCT.md) — kolonlar: `StokKart_FID, UretimRct_ID`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md) — kolonlar: `StokKart_FID, UretimRctDT_ID, UretimRct_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 2fd8bde3d6)"

    ````sql
    
    
    CREATE FUNCTION [FN$AltReceteListesi](@receteid INT)
    RETURNS TABLE
    AS
    RETURN
    
    with AltRct as (
    Select	U.UretimRct_FID as Rct_FID,
    		U.UretimRctDT_ID,
    		UR2.UretimRct_ID as Rct_ID1,
    		UR3.UretimRct_ID as Rct_ID2,
    		UR4.UretimRct_ID as Rct_ID3,
    		UR5.UretimRct_ID as Rct_ID4 from URETIMRCTDT U
    Left join URETIMRCT UR2 on UR2.StokKart_FID = U.StokKart_FID
    Left join URETIMRCTDT URD2 on URD2.UretimRct_FID = UR2.UretimRct_ID
    Left join URETIMRCT UR3 on UR3.StokKart_FID = URD2.StokKart_FID
    Left join URETIMRCTDT URD3 on URD3.UretimRct_FID = UR3.UretimRct_ID
    Left join URETIMRCT UR4 on UR4.StokKart_FID = URD3.StokKart_FID
    Left join URETIMRCTDT URD4 on URD4.UretimRct_FID = UR4.UretimRct_ID
    Left join URETIMRCT UR5 on UR5.StokKart_FID = URD4.StokKart_FID
    Left join URETIMRCTDT URD5 on URD5.UretimRct_FID = UR5.UretimRct_ID
    Where U.UretimRct_FID = @receteid)
    
    select '4'SR ,count(*)say,Rct_ID4 as UretimRct_FID from AltRct Where Rct_ID4 is not null group by Rct_ID4
    UNION
    select '3',count(*),Rct_ID3 from AltRct Where Rct_ID3 is not null group by Rct_ID3
    UNION
    select '2',count(*),Rct_ID2 from AltRct Where Rct_ID2 is not null group by Rct_ID2
    UNION
    select '1',count(*),Rct_ID1 from AltRct Where Rct_ID1 is not null group by Rct_ID1
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$AltReceteListesi.md`</small>
