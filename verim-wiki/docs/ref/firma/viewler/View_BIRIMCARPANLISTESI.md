# View_BIRIMCARPANLISTESI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Her stoğun kullanabileceği birimler ve çarpanları (STOKKART × BIRIMTANIMDT).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `BirimTanimDT_ID` | int | ✓ |  |
| 3 | `BirimTanim_FID` | int | ✓ |  |
| 4 | `BIRIM` | varchar(10) | ✓ |  |
| 5 | `RefCarpan` | decimal(31,19) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, RefCarpan`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BirimTanim_FID, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[View_STOKBIRIMLERI](../viewler/View_STOKBIRIMLERI.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:20 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 61bc036e7d)"

    ````sql
    
    CREATE VIEW [dbo].[View_BIRIMCARPANLISTESI]
    AS
    Select StokKart_ID,BirimTanimDT_ID,BIRIMTANIMDT.BirimTanim_FID,BIRIMTANIMDT.BIRIM,
    BIRIMTANIMDT.RefCarpan
    From STOKKART
    LEFT JOIN BIRIMTANIMDT
    ON STOKKART.BirimTanim_FID = BIRIMTANIMDT.BirimTanim_FID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BIRIMCARPANLISTESI.md`</small>
