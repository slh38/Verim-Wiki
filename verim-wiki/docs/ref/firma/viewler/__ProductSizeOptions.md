# __ProductSizeOptions

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi biçiminde beden seçenekleri (varyant şablonları).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ProductSizeOptionId` | int | ✓ |  |
| 2 | `PortalId` | int |  |  |
| 3 | `ProductSizeOptionName` | varchar(30) |  |  |
| 4 | `ProductSizeOptionActive` | bit | ✓ |  |
| 5 | `ProductSizeOptionDescription` | varchar(6) |  |  |
| 6 | `ProductSize0Active` | bit | ✓ |  |
| 7 | `ProductSize0Name` | varchar(100) | ✓ |  |
| 8 | `ProductSize1Active` | bit | ✓ |  |
| 9 | `ProductSize1Name` | varchar(100) | ✓ |  |
| 10 | `ProductSize2Active` | bit | ✓ |  |
| 11 | `ProductSize2Name` | varchar(1) |  |  |
| 12 | `AltStokSablonu_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) — kolonlar: `Aciklama, AltStokSablonu_ID, Tanim`
- [__ALTSTOKSBLN_PRODUCTSIZEOPTNS](../tablolar/__ALTSTOKSBLN_PRODUCTSIZEOPTNS.md) — kolonlar: `AltStokSablonu_Id, ProductSizeOptionId`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 4acf60e982)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductSizeOptions]
    AS
    SELECT        CAST(dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS.ProductSizeOptionId AS int) AS ProductSizeOptionId, 0 AS PortalId, dbo.ALTSTOKSABLONU.Tanim AS ProductSizeOptionName, CAST(1 AS bit)
                             AS ProductSizeOptionActive, '&nbsp;' AS ProductSizeOptionDescription, CAST(1 AS bit) AS ProductSize0Active,
                             CASE WHEN dbo.ALTSTOKSABLONU.Aciklama LIKE '%-%' THEN LEFT(dbo.ALTSTOKSABLONU.Aciklama, CHARINDEX('-', dbo.ALTSTOKSABLONU.Aciklama) - 1)
                             ELSE dbo.ALTSTOKSABLONU.Aciklama END AS ProductSize0Name, CASE WHEN dbo.ALTSTOKSABLONU.Aciklama LIKE '%-%' THEN CAST(1 AS bit) ELSE CAST(0 AS bit) END AS ProductSize1Active,
                             CASE WHEN dbo.ALTSTOKSABLONU.Aciklama LIKE '%-%' THEN RIGHT(dbo.ALTSTOKSABLONU.Aciklama, CHARINDEX('-', dbo.ALTSTOKSABLONU.Aciklama)) ELSE '' END AS ProductSize1Name, CAST(0 AS bit)
                             AS ProductSize2Active, '' AS ProductSize2Name, dbo.ALTSTOKSABLONU.AltStokSablonu_ID
    FROM            dbo.ALTSTOKSABLONU LEFT OUTER JOIN
                             dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS ON dbo.ALTSTOKSABLONU.AltStokSablonu_ID = dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS.AltStokSablonu_Id
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductSizeOptions.md`</small>
