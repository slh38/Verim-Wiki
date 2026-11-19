# __ProductWizardItems

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi ürün sihirbazı öğeleri.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `WizardItemId` | int | ✓ |  |
| 2 | `WizardGroupId` | int |  |  |
| 3 | `WizardItemName` | varchar(64) |  |  |
| 4 | `WizardItemDetails` | varchar(10) |  |  |
| 5 | `ShowOrder` | int |  |  |
| 6 | `IsActive` | bit | ✓ |  |
| 7 | `IsVisible` | bit | ✓ |  |
| 8 | `StokEtiketDT_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKETIKETSABLON](../tablolar/STOKETIKETSABLON.md) — kolonlar: `StokEtiket_ID`
- [STOKETIKETSABLONDT](../tablolar/STOKETIKETSABLONDT.md) — kolonlar: `Baslik, StokEtiketDT_ID, StokEtiket_FID`
- [__STOKETIKETDT_WIZARDITEMS](../tablolar/__STOKETIKETDT_WIZARDITEMS.md) — kolonlar: `StokEtiketDT_ID, WizardItemId`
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e6f358dd08)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductWizardItems]
    AS
    SELECT        dbo.__STOKETIKETDT_WIZARDITEMS.WizardItemId, ISNULL(dbo.__STOKETIKETSABLON_WIZARDGROUPS.WizardGroupId, CAST(0 AS int)) AS WizardGroupId,
                             dbo.STOKETIKETSABLONDT.Baslik AS WizardItemName, '&amp;nbsp;' AS WizardItemDetails, 1 AS ShowOrder, CAST(1 AS bit) AS IsActive, CAST(1 AS bit) AS IsVisible,
                             dbo.STOKETIKETSABLONDT.StokEtiketDT_ID
    FROM            dbo.STOKETIKETSABLON INNER JOIN
                             dbo.__STOKETIKETSABLON_WIZARDGROUPS ON dbo.STOKETIKETSABLON.StokEtiket_ID = dbo.__STOKETIKETSABLON_WIZARDGROUPS.StokEtiket_ID RIGHT OUTER JOIN
                             dbo.STOKETIKETSABLONDT ON dbo.STOKETIKETSABLON.StokEtiket_ID = dbo.STOKETIKETSABLONDT.StokEtiket_FID LEFT OUTER JOIN
                             dbo.__STOKETIKETDT_WIZARDITEMS ON dbo.STOKETIKETSABLONDT.StokEtiketDT_ID = dbo.__STOKETIKETDT_WIZARDITEMS.StokEtiketDT_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductWizardItems.md`</small>
