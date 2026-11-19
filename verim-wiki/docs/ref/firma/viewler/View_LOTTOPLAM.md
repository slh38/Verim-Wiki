# View_LOTTOPLAM

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lot bazında giren/çıkan/mevcut toplamı.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Lot_FID` | int | ✓ |  |
| 2 | `Lot` | varchar(50) | ✓ |  |
| 3 | `StokKart_FID` | int | ✓ |  |
| 4 | `Giren` | decimal(38,6) | ✓ |  |
| 5 | `Cikan` | decimal(38,6) | ✓ |  |
| 6 | `Mevcut` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `CikanAdet, GirenAdet, Lot, Lot_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 0e97ea6f78)"

    ````sql
    
    
    CREATE VIEW [dbo].[View_LOTTOPLAM]
    AS
    SELECT     Lot_FID, Lot, LH.StokKart_FID,
    	SUM(GirenAdet) AS Giren,
    	SUM(CikanAdet) AS Cikan,
    	COALESCE(SUM(GirenAdet), 0)
    	- COALESCE(SUM(CikanAdet), 0) AS Mevcut
    FROM         dbo.LOTHAREKET LH
    GROUP BY LH.StokKart_FID, Lot_FID, Lot
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_LOTTOPLAM.md`</small>
