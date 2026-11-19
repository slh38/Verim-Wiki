# View_URETIMSURECIDT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek süreç aşamaları listesi (boş).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `UretimSureciDT_ID` | int |  |  |
| 2 | `SiraNo` | smallint | ✓ |  |
| 3 | `UretimSureci_FID` | int | ✓ |  |
| 4 | `UretimAsamaAdi_ID` | int |  |  |
| 5 | `UretimAsamaAdi_FID` | int | ✓ |  |
| 6 | `Aciklama` | varchar(50) | ✓ |  |
| 7 | `AsamaAdi` | varchar(30) / varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) — kolonlar: `AsamaAdi, UretimAsamaAdi_ID`
- [URETIMSURECIDT](../tablolar/URETIMSURECIDT.md) — kolonlar: `Aciklama, SiraNo, UretimAsamaAdi_FID, UretimSureciDT_ID, UretimSureci_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:18 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 92229a1bb9)"

    ````sql
    CREATE VIEW dbo.View_URETIMSURECIDT
    AS
    SELECT     dbo.URETIMSURECIDT.UretimSureciDT_ID, dbo.URETIMSURECIDT.SiraNo, dbo.URETIMSURECIDT.UretimSureci_FID, dbo.URETIMASAMAADI.UretimAsamaAdi_ID,
                          dbo.URETIMSURECIDT.UretimAsamaAdi_FID, dbo.URETIMSURECIDT.Aciklama, dbo.URETIMASAMAADI.AsamaAdi
    FROM         dbo.URETIMSURECIDT INNER JOIN
                          dbo.URETIMASAMAADI ON dbo.URETIMSURECIDT.UretimAsamaAdi_FID = dbo.URETIMASAMAADI.UretimAsamaAdi_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_URETIMSURECIDT.md`</small>
