# __ProductWizardGroups

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi ürün sihirbazı grupları (STOKETIKETSABLON).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `WizardGroupId` | int | ✓ |  |
| 2 | `WizardId` | int |  |  |
| 3 | `WizardGroupName` | varchar(64) |  |  |
| 4 | `ShowOrder` | int |  |  |
| 5 | `IsActive` | bit | ✓ |  |
| 6 | `IsVisible` | bit | ✓ |  |
| 7 | `StokEtiket_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKETIKETSABLON](../tablolar/STOKETIKETSABLON.md) — kolonlar: `Baslik, StokEtiket_ID`
- [__STOKETIKETSABLON_WIZARDGROUPS](../tablolar/__STOKETIKETSABLON_WIZARDGROUPS.md) — kolonlar: `StokEtiket_ID, WizardGroupId`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:21 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:39 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:39 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e9603d56b0)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductWizardGroups]
    AS
    SELECT        dbo.__STOKETIKETSABLON_WIZARDGROUPS.WizardGroupId, 1 AS WizardId, dbo.STOKETIKETSABLON.Baslik AS WizardGroupName, 1 AS ShowOrder, CAST(1 AS bit) AS IsActive, CAST(1 AS bit) AS IsVisible,
                             dbo.STOKETIKETSABLON.StokEtiket_ID
    FROM            dbo.STOKETIKETSABLON LEFT OUTER JOIN
                             dbo.__STOKETIKETSABLON_WIZARDGROUPS ON dbo.STOKETIKETSABLON.StokEtiket_ID = dbo.__STOKETIKETSABLON_WIZARDGROUPS.StokEtiket_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductWizardGroups.md`</small>
