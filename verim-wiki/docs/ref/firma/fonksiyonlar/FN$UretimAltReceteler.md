# FN$UretimAltReceteler

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek reçetenin alt reçeteleri (URETIMRCT; boş).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@receteid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Rct_ID` | int | ✓ |  |
| 2 | `UretimRctDT_ID` | int |  |  |
| 3 | `Rct_ID1` | int | ✓ |  |
| 4 | `Rct_ID2` | int | ✓ |  |
| 5 | `Rct_ID3` | int | ✓ |  |
| 6 | `Rct_ID4` | int | ✓ |  |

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a7ecee9234)"

    ````sql
    
    
    CREATE FUNCTION [FN$UretimAltReceteler](@receteid INT)
    RETURNS TABLE
    AS
    RETURN
    
    Select	U.UretimRct_FID as Rct_ID,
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
    Where U.UretimRct_FID = @receteid
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$UretimAltReceteler.md`</small>
