# View_SPSEVKIYATPLANI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat planları.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SPSevkiyatPlani_ID` 🔑 identity | int |  |  |
| 2 | `PlanNo` | varchar(20) | ✓ |  |
| 3 | `Tarih` | datetime | ✓ |  |
| 4 | `SevkiyatTarihi` | datetime | ✓ |  |
| 5 | `Aciklama` | varchar(100) | ✓ |  |
| 6 | `Kargo_FID` | int | ✓ |  |
| 7 | `SPSevkiyatPlani_UUID` | varchar(36) | ✓ |  |
| 8 | `Depolar1_FID` | int | ✓ |  |
| 9 | `Depolar2_FID` | int | ✓ |  |
| 10 | `DurumKodu` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md) — kolonlar: `Aciklama, Depolar1_FID, Depolar2_FID, DurumKodu, Kargo_FID, PlanNo, SPSevkiyatPlani_ID, SPSevkiyatPlani_UUID, SevkiyatTarihi, Tarih`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:10 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b6ff6d1822)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_SPSEVKIYATPLANI]
    AS
    SELECT SPSEVKIYATPLANI.*
    FROM  dbo.SPSEVKIYATPLANI
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_SPSEVKIYATPLANI.md`</small>
