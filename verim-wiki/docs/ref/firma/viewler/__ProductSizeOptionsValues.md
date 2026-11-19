# __ProductSizeOptionsValues

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi biçiminde beden seçenek değerleri.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ProductSizeOptionId` | int | ✓ |  |
| 2 | `ProductSizeOptionsValueName` | varchar(30) |  |  |
| 3 | `ProductSizeOptionsSize` | int | ✓ |  |
| 4 | `ProductSizeOptionsPath` | varchar(1) |  |  |
| 5 | `NebimRenkKodu` | varchar(2) |  |  |
| 6 | `AltStokBoyut_ID` | int |  |  |
| 7 | `AltBoyutTuru` | varchar(1) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) — kolonlar: `Aciklama, AltStokSablonu_ID`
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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:38 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 9ec183f5c9)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductSizeOptionsValues]
    AS
    SELECT     TOP (100) PERCENT _ap.ProductSizeOptionId, tabel.ProductSizeOptionsValueName, CAST(tabel.ProductSizeOptionsSize AS int) AS ProductSizeOptionsSize,
                          tabel.ProductSizeOptionsPath, tabel.NebimRenkKodu, tabel.AltStokBoyut1_ID AS AltStokBoyut_ID, tabel.AltBoyutTuru
    FROM         dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS AS _ap RIGHT OUTER JOIN
                              (SELECT     AltStokBoyut1_ID, AltStokSablonu_FID, Tanim AS ProductSizeOptionsValueName, CASE WHEN
                                                           ((SELECT     Aciklama
                                                               FROM         dbo.ALTSTOKSABLONU
                                                               WHERE     (AltStokSablonu_ID = AltStokSablonu_FID)) LIKE '%-%') THEN '0' ELSE '1' END AS ProductSizeOptionsSize, '' AS ProductSizeOptionsPath,
                                                       '-1' AS NebimRenkKodu, '0' AS AltBoyutTuru
                                FROM          dbo.ALTSTOKBOYUT1 AS b1
                                WHERE      ((SELECT     Aciklama
                                                          FROM         dbo.ALTSTOKSABLONU
                                                          WHERE     (AltStokSablonu_ID = b1.AltStokSablonu_FID)) LIKE '%-%')
                                UNION ALL
                                SELECT     AltStokBoyut2_ID, AltStokSablonu_FID, Tanim AS ProductSizeOptionsValueName, CASE WHEN
                                                          ((SELECT     Aciklama
                                                              FROM         dbo.ALTSTOKSABLONU
                                                              WHERE     (AltStokSablonu_ID = AltStokSablonu_FID)) LIKE '%-%') THEN '1' ELSE '0' END AS ProductSizeOptionsSize, '' AS ProductSizeOptionsPath,
                                                      '-1' AS NebimRenkKodu, '1' AS AltBoyutTuru
                                FROM         dbo.ALTSTOKBOYUT2) AS tabel ON _ap.AltStokSablonu_Id = tabel.AltStokSablonu_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductSizeOptionsValues.md`</small>
