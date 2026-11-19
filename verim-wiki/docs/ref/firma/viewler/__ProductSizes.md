# __ProductSizes

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi biçiminde ürün bedenleri (__BOYUT).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ProductId` | int | ✓ |  |
| 2 | `ProductSizeOptionId` | int | ✓ |  |
| 3 | `ProductSize0ValueId` | int | ✓ |  |
| 4 | `ProductSize1ValueId` | int |  |  |
| 5 | `ProductSize2ValueId` | int | ✓ |  |
| 6 | `ProductImageId` | int | ✓ |  |
| 7 | `StockQty` | int |  |  |
| 8 | `Barcode` | varchar(50) | ✓ |  |
| 9 | `StockQty2` | int |  |  |
| 10 | `StockCheck` | bit |  |  |
| 11 | `StockChange` | bit |  |  |
| 12 | `StokEndDate` | datetime | ✓ |  |
| 13 | `AltStok_ID` | int | ✓ |  |
| 14 | `StokKart_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStokSablonu_FID, AltStok_ID, BOYUT1_FID, BOYUT2_FID, MIKTARI, StokKart_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID`
- [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) — kolonlar: `AltStokSablonu_ID`
- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BOYUT1_FID, BOYUT2_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, StokKart_ID, WebStokKart_ID, WebteYayinla`
- [__ALTSTOKSBLN_PRODUCTSIZEOPTNS](../tablolar/__ALTSTOKSBLN_PRODUCTSIZEOPTNS.md) — kolonlar: `AltStokSablonu_Id, ProductSizeOptionId`
- [__BOYUT1_PRODUCTSIZEOPTIONVALUE](../tablolar/__BOYUT1_PRODUCTSIZEOPTIONVALUE.md) — kolonlar: `AltStokBoyut1_ID, ProductSizeOptionsValueId`
- [__BOYUT2_PRODUCTSIZEOPTIONVALUE](../tablolar/__BOYUT2_PRODUCTSIZEOPTIONVALUE.md) — kolonlar: `AltStokBoyut2_ID, ProductSizeOptionsValueId`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:38 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 17a82ebdde)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductSizes]
    AS
    SELECT        dbo.STOKKART.WebStokKart_ID AS ProductId, dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS.ProductSizeOptionId,
                             dbo.__BOYUT1_PRODUCTSIZEOPTIONVALUE.ProductSizeOptionsValueId AS ProductSize0ValueId, ISNULL(dbo.__BOYUT2_PRODUCTSIZEOPTIONVALUE.ProductSizeOptionsValueId, CAST(0 AS int))
                             AS ProductSize1ValueId, CAST(0 AS int) AS ProductSize2ValueId, NULL AS ProductImageId, ISNULL(CAST(dbo.ALTSTOK.MIKTARI AS int), CAST(0 AS int)) AS StockQty, dbo.BARKOD.BARKODU AS Barcode,
                             0 AS StockQty2, ISNULL(CAST(0 AS bit), 0) AS StockCheck, ISNULL(CAST(1 AS bit), 1) AS StockChange, CAST(NULL AS datetime) AS StokEndDate, dbo.ALTSTOK.AltStok_ID, dbo.STOKKART.StokKart_ID
    FROM            dbo.__BOYUT2_PRODUCTSIZEOPTIONVALUE RIGHT OUTER JOIN
                             dbo.STOKKART INNER JOIN
                             dbo.ALTSTOKSABLONU INNER JOIN
                             dbo.ALTSTOKBOYUT1 ON dbo.ALTSTOKSABLONU.AltStokSablonu_ID = dbo.ALTSTOKBOYUT1.AltStokSablonu_FID INNER JOIN
                             dbo.ALTSTOKBOYUT2 ON dbo.ALTSTOKSABLONU.AltStokSablonu_ID = dbo.ALTSTOKBOYUT2.AltStokSablonu_FID ON
                             dbo.STOKKART.AltStokSablonu_FID = dbo.ALTSTOKSABLONU.AltStokSablonu_ID LEFT OUTER JOIN
                             dbo.ALTSTOK ON dbo.STOKKART.StokKart_ID = dbo.ALTSTOK.StokKart_FID AND dbo.ALTSTOKBOYUT1.AltStokBoyut1_ID = dbo.ALTSTOK.BOYUT1_FID AND
                             dbo.ALTSTOKBOYUT2.AltStokBoyut2_ID = dbo.ALTSTOK.BOYUT2_FID AND dbo.ALTSTOKSABLONU.AltStokSablonu_ID = dbo.ALTSTOK.AltStokSablonu_FID LEFT OUTER JOIN
                             dbo.BARKOD ON dbo.STOKKART.StokKart_ID = dbo.BARKOD.StokKart_FID AND dbo.ALTSTOKBOYUT1.AltStokBoyut1_ID = dbo.BARKOD.BOYUT1_FID AND
                             dbo.ALTSTOKBOYUT2.AltStokBoyut2_ID = dbo.BARKOD.BOYUT2_FID LEFT OUTER JOIN
                             dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS ON dbo.ALTSTOKSABLONU.AltStokSablonu_ID = dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS.AltStokSablonu_Id LEFT OUTER JOIN
                             dbo.__BOYUT1_PRODUCTSIZEOPTIONVALUE ON dbo.ALTSTOKBOYUT1.AltStokBoyut1_ID = dbo.__BOYUT1_PRODUCTSIZEOPTIONVALUE.AltStokBoyut1_ID ON
                             dbo.__BOYUT2_PRODUCTSIZEOPTIONVALUE.AltStokBoyut2_ID = dbo.ALTSTOKBOYUT2.AltStokBoyut2_ID
    WHERE        (dbo.STOKKART.WebteYayinla = 1)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductSizes.md`</small>
