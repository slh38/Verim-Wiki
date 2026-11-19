# __ProductWizardValues

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi ürün sihirbazı değerleri.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ProductWizardValueId` | int | ✓ |  |
| 2 | `ProductId` | int |  |  |
| 3 | `WizardId` | int |  |  |
| 4 | `WizardGroupId` | int | ✓ |  |
| 5 | `WizardItemId` | int | ✓ |  |
| 6 | `LookupId` | int | ✓ |  |
| 7 | `StokEtiketDTDeger_ID` | int |  |  |
| 8 | `StokKart_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SABLONETIKETDEGER](../tablolar/SABLONETIKETDEGER.md) — kolonlar: `Deger, SablonEtiketDeger_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID, WebStokKart_ID`
- [STOKKARTETIKETDEGER](../tablolar/STOKKARTETIKETDEGER.md) — kolonlar: `Deger, StokEtiketDTDeger_ID, StokEtiketDT_FID, StokEtiket_FID, StokKart_FID`
- [__SABLONETIKETDEGER_WIZARDLOOKUPS](../tablolar/__SABLONETIKETDEGER_WIZARDLOOKUPS.md) — kolonlar: `LookupId, SablonEtiketDeger_ID`
- [__STOKETIKETDT_WIZARDITEMS](../tablolar/__STOKETIKETDT_WIZARDITEMS.md) — kolonlar: `StokEtiketDT_ID, WizardItemId`
- [__STOKETIKETSABLON_WIZARDGROUPS](../tablolar/__STOKETIKETSABLON_WIZARDGROUPS.md) — kolonlar: `StokEtiket_ID, WizardGroupId`
- [__STOKKARTETIKETDEGER_WIZARDVALUES](../tablolar/__STOKKARTETIKETDEGER_WIZARDVALUES.md) — kolonlar: `ProductWizardValueId, StokEtiketDTDeger_ID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 2500dd14d5)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductWizardValues]
    AS
    SELECT        dbo.__STOKKARTETIKETDEGER_WIZARDVALUES.ProductWizardValueId, ISNULL(CAST(dbo.STOKKART.WebStokKart_ID AS int), 0) AS ProductId, 1 AS WizardId,
                             dbo.__STOKETIKETSABLON_WIZARDGROUPS.WizardGroupId, dbo.__STOKETIKETDT_WIZARDITEMS.WizardItemId, dbo.__SABLONETIKETDEGER_WIZARDLOOKUPS.LookupId,
                             dbo.STOKKARTETIKETDEGER.StokEtiketDTDeger_ID, dbo.STOKKART.StokKart_ID
    FROM            dbo.__STOKETIKETDT_WIZARDITEMS RIGHT OUTER JOIN
                             dbo.STOKKARTETIKETDEGER INNER JOIN
                             dbo.STOKKART ON dbo.STOKKARTETIKETDEGER.StokKart_FID = dbo.STOKKART.StokKart_ID LEFT OUTER JOIN
                             dbo.__STOKKARTETIKETDEGER_WIZARDVALUES ON dbo.STOKKARTETIKETDEGER.StokEtiketDTDeger_ID = dbo.__STOKKARTETIKETDEGER_WIZARDVALUES.StokEtiketDTDeger_ID ON
                             dbo.__STOKETIKETDT_WIZARDITEMS.StokEtiketDT_ID = dbo.STOKKARTETIKETDEGER.StokEtiketDT_FID LEFT OUTER JOIN
                             dbo.__SABLONETIKETDEGER_WIZARDLOOKUPS INNER JOIN
                             dbo.SABLONETIKETDEGER ON dbo.__SABLONETIKETDEGER_WIZARDLOOKUPS.SablonEtiketDeger_ID = dbo.SABLONETIKETDEGER.SablonEtiketDeger_ID ON
                             dbo.STOKKARTETIKETDEGER.Deger = dbo.SABLONETIKETDEGER.Deger LEFT OUTER JOIN
                             dbo.__STOKETIKETSABLON_WIZARDGROUPS ON dbo.STOKKARTETIKETDEGER.StokEtiket_FID = dbo.__STOKETIKETSABLON_WIZARDGROUPS.StokEtiket_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductWizardValues.md`</small>
