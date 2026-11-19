# __ProductWizardLookups

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi ürün sihirbazı seçenek listeleri.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `LookupId` | int | ✓ |  |
| 2 | `WizardItemId` | int | ✓ |  |
| 3 | `LookupName` | varchar(255) | ✓ |  |
| 4 | `ShowOrder` | int |  |  |
| 5 | `SablonEtiketDeger_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SABLONETIKETDEGER](../tablolar/SABLONETIKETDEGER.md) — kolonlar: `Deger, SablonEtiketDeger_ID, StokEtiketDT_FID`
- [__SABLONETIKETDEGER_WIZARDLOOKUPS](../tablolar/__SABLONETIKETDEGER_WIZARDLOOKUPS.md) — kolonlar: `LookupId, SablonEtiketDeger_ID`
- [__STOKETIKETDT_WIZARDITEMS](../tablolar/__STOKETIKETDT_WIZARDITEMS.md) — kolonlar: `StokEtiketDT_ID, WizardItemId`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 8e27aeed57)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductWizardLookups]
    AS
    SELECT        dbo.__SABLONETIKETDEGER_WIZARDLOOKUPS.LookupId, dbo.__STOKETIKETDT_WIZARDITEMS.WizardItemId, dbo.SABLONETIKETDEGER.Deger AS LookupName, 1 AS ShowOrder,
                             dbo.SABLONETIKETDEGER.SablonEtiketDeger_ID
    FROM            dbo.__SABLONETIKETDEGER_WIZARDLOOKUPS RIGHT OUTER JOIN
                             dbo.SABLONETIKETDEGER LEFT OUTER JOIN
                             dbo.__STOKETIKETDT_WIZARDITEMS ON dbo.SABLONETIKETDEGER.StokEtiketDT_FID = dbo.__STOKETIKETDT_WIZARDITEMS.StokEtiketDT_ID ON
                             dbo.__SABLONETIKETDEGER_WIZARDLOOKUPS.SablonEtiketDeger_ID = dbo.SABLONETIKETDEGER.SablonEtiketDeger_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductWizardLookups.md`</small>
