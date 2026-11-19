# View_ROTADTKA

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Rota ziyaretleri.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `RotaKartDT_ID` 🔑 identity | int |  |  |
| 2 | `RotaKart_FID` | int | ✓ |  |
| 3 | `CariKart_FID` | int | ✓ |  |
| 4 | `Plasiyer_FID` | int | ✓ |  |
| 5 | `RotaSira` | int | ✓ |  |
| 6 | `KalmaSuresi` | int | ✓ |  |
| 7 | `CariKodu` | varchar(20) | ✓ |  |
| 8 | `CariAdi` | varchar(75) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ROTADTKA](../tablolar/ROTADTKA.md) — kolonlar: `CariAdi, CariKart_FID, CariKodu, KalmaSuresi, Plasiyer_FID, RotaKartDT_ID, RotaKart_FID, RotaSira`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:48 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 5d2545b18b)"

    ````sql
    
    CREATE VIEW [View_ROTADTKA]
    AS
    SELECT     dbo.ROTADTKA.*
    FROM         dbo.ROTADTKA
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_ROTADTKA.md`</small>
