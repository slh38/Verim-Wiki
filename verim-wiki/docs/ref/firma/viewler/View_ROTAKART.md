# View_ROTAKART

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Rota kartları.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `RotaKart_ID` | int |  |  |
| 2 | `Plasiyer_FID` | int | ✓ |  |
| 3 | `RotaKodu` | varchar(20) | ✓ |  |
| 4 | `RotaAdi` | varchar(50) | ✓ |  |
| 5 | `PlasiyerKodu` | varchar(30) | ✓ |  |
| 6 | `SECIM` | bit | ✓ |  |
| 7 | `KISAADI` | varchar(30) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [ROTAKART](../tablolar/ROTAKART.md) — kolonlar: `PlasiyerKodu, Plasiyer_FID, RotaAdi, RotaKart_ID, RotaKodu, SECIM`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 4b89b20593)"

    ````sql
    
    
    CREATE VIEW [View_ROTAKART]
    AS
    SELECT     dbo.ROTAKART.* ,PL.KISAADI
    FROM         dbo.ROTAKART
    LEFT JOIN PLASIYER PL ON (PL.Plasiyer_ID=ROTAKART.Plasiyer_FID)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_ROTAKART.md`</small>
