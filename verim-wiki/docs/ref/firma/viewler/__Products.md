# __Products

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi (Products şeması) biçiminde ürün listesi: WebStokKart_ID, SEO, rozetler, stok (MEVCUT − REZERVMIKAR). KDV kimliği 18→1, 8→2, 19→3 sabit eşlenmiş; güncel %20/%10 oranları eşlenmediği için KdvId olarak oranın kendisi (20/10) gider.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ProductId` | int | ✓ |  |
| 2 | `PortalId` | int |  |  |
| 3 | `CategoryId` | int | ✓ |  |
| 4 | `Parent` | int | ✓ |  |
| 5 | `ProductCode` | varchar(30) | ✓ |  |
| 6 | `ProductName` | varchar(100) | ✓ |  |
| 7 | `Description` | varchar(100) |  |  |
| 8 | `SearchKeywords` | nvarchar(255) |  |  |
| 9 | `Details` | varchar(max) |  |  |
| 10 | `ProviderStockCode` | varchar(1) |  |  |
| 11 | `ProviderName` | nvarchar(30) | ✓ |  |
| 12 | `MarkId` | int | ✓ |  |
| 13 | `IsDeleted` | bit | ✓ |  |
| 14 | `IsActive` | bit |  |  |
| 15 | `SellNoneStock` | bit |  |  |
| 16 | `SellLimitToUser` | binary(30) | ✓ |  |
| 17 | `StockQty` | int | ✓ |  |
| 18 | `StockQty2` | int | ✓ |  |
| 19 | `ShowInMainPage` | bit |  |  |
| 20 | `ShowInCategoryPage` | bit | ✓ |  |
| 21 | `ShowOrder` | int | ✓ |  |
| 22 | `Code1` | varchar(50) |  |  |
| 23 | `Code2` | varchar(50) |  |  |
| 24 | `Code3` | varchar(50) |  |  |
| 25 | `Code4` | varchar(50) |  |  |
| 26 | `Code5` | varchar(50) |  |  |
| 27 | `Code6` | varchar(1) |  |  |
| 28 | `Code7` | varchar(1) |  |  |
| 29 | `Code8` | varchar(1) |  |  |
| 30 | `Code9` | varchar(1) |  |  |
| 31 | `Code10` | varchar(1) |  |  |
| 32 | `Code11` | varchar(1) |  |  |
| 33 | `Code12` | varchar(1) |  |  |
| 34 | `Code13` | varchar(1) |  |  |
| 35 | `Code14` | varchar(1) |  |  |
| 36 | `Code15` | varchar(1) |  |  |
| 37 | `Provider` | varchar(1) |  |  |
| 38 | `KdvId` | int | ✓ |  |
| 39 | `Hit` | int |  |  |
| 40 | `IsPenta` | int |  |  |
| 41 | `ProviderId` | int |  |  |
| 42 | `CreatedDate` | datetime |  |  |
| 43 | `WizardId` | int |  |  |
| 44 | `CampainId` | int |  |  |
| 45 | `AddA` | int | ✓ |  |
| 46 | `AddP` | int | ✓ |  |
| 47 | `Add0` | int | ✓ |  |
| 48 | `Add1` | int | ✓ |  |
| 49 | `Add2` | int | ✓ |  |
| 50 | `Add3` | int | ✓ |  |
| 51 | `Add4` | int | ✓ |  |
| 52 | `Add5` | int | ✓ |  |
| 53 | `ForceCargo` | binary(1) | ✓ |  |
| 54 | `StartDate` | datetime | ✓ |  |
| 55 | `EndDate` | datetime | ✓ |  |
| 56 | `AuthorId` | int |  |  |
| 57 | `PublisherId` | int |  |  |
| 58 | `HizliKargo` | bit |  |  |
| 59 | `AyniGunTeslim` | bit |  |  |
| 60 | `IndirimliUrun` | bit |  |  |
| 61 | `FirsatUrunu` | bit |  |  |
| 62 | `SokFiyatliUrun` | bit |  |  |
| 63 | `EnUcuzUrun` | bit |  |  |
| 64 | `OzelUrun` | bit |  |  |
| 65 | `SinirliSayidaUrun` | bit |  |  |
| 66 | `YeniUrun` | bit |  |  |
| 67 | `HediyeliUrun` | bit |  |  |
| 68 | `UserId` | int |  |  |
| 69 | `ProductSizeOptionId` | int |  |  |
| 70 | `NebimStokUpdateDate` | datetime |  |  |
| 71 | `StokType` | int |  |  |
| 72 | `StokSubType` | int |  |  |
| 73 | `StokEndDate` | datetime | ✓ |  |
| 74 | `StokKart_ID` | int |  |  |
| 75 | `SeoTitle` | nvarchar(100) |  |  |
| 76 | `SeoDescription` | nvarchar(255) |  |  |
| 77 | `SeoKeywords` | nvarchar(255) |  |  |
| 78 | `SeoMetaTags` | nvarchar(1000) |  |  |
| 79 | `STOKADI` | varchar(100) | ✓ |  |
| 80 | `marka` | varchar(52) |  |  |
| 81 | `kategoriList` | varchar(109) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BirimTanimDT_ID`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID, TURU`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, AltStokSablonu_FID, AnaSayfaUrunu, BIRIMCKAT, DurumKodu, KDV, MEVCUT, Markasi_FID, OzelKod1_FID, OzelKod2_FID, OzelKod3_FID, OzelKod4_FID, OzelKod5_FID, REZERVMIKAR, STOKADI, STOKKODU, StokKart_ID, StokKategori2_FID, StokKategori3_FID, StokKategori_FID, WebStokKart_ID, WebteYayinla`
- [STOKKATEGORI](../tablolar/STOKKATEGORI.md) — kolonlar: `KategoriAdi, StokKategori_ID`
- [STOKNOT](../tablolar/STOKNOT.md) — kolonlar: `NOTLAR, StokKart_FID`
- [__ALTSTOKSBLN_PRODUCTSIZEOPTNS](../tablolar/__ALTSTOKSBLN_PRODUCTSIZEOPTNS.md) — kolonlar: `AltStokSablonu_Id, ProductSizeOptionId`
- [__MARKA](../tablolar/__MARKA.md) — kolonlar: `MarkId, OzelList_Id`
- [__STOKKARTSEO](../tablolar/__STOKKARTSEO.md) — kolonlar: `Desc, Keywords, MetaTags, StokKart_FID, Title`
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) — kolonlar: `AyniGunTeslim, EnUcuzUrun, FirsatUrunu, HediyeliUrun, HizliKargo, IndirimliUrun, OzelUrun, SinirliSayidaUrun, SokFiyatliUrun, StokKart_FID, StoktaYoksaSat, YeniUrun`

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 2a8cc1c1fa)"

    ````sql
    CREATE VIEW [dbo].[__Products]
    AS
    SELECT     dbo.STOKKART.WebStokKart_ID AS ProductId, 0 AS PortalId, NULL AS CategoryId, NULL AS Parent, dbo.STOKKART.STOKKODU AS ProductCode,
                          dbo.STOKKART.STOKADI AS ProductName, ISNULL(dbo.STOKKART.ACIKLAMA, '') AS Description, ISNULL(dbo.__STOKKARTSEO.Keywords, '') AS SearchKeywords,
                          ISNULL(dbo.STOKNOT.NOTLAR, '') AS Details, '' AS ProviderStockCode, CAST(NULL AS nvarchar) AS ProviderName, dbo.__MARKA.MarkId, CAST(0 AS bit) AS IsDeleted,
                           ISNULL((CASE dbo.STOKKART.DurumKodu WHEN 'Aktif' THEN CAST(1 AS bit) WHEN 'Pasif' THEN CAST(0 AS bit) ELSE CAST(0 AS bit) END), CAST(0 AS bit))
                          AS IsActive, ISNULL(dbo.__STOKKARTURUNDURUM.StoktaYoksaSat, CAST(1 AS bit)) AS SellNoneStock, CAST(0 AS binary) AS SellLimitToUser,
                          CASE WHEN CAST((ISNULL(dbo.STOKKART.MEVCUT, 0) - ISNULL(dbo.STOKKART.REZERVMIKAR, 0)) AS int) < 0 THEN 0 ELSE CAST((ISNULL(dbo.STOKKART.MEVCUT,
                          0) - ISNULL(dbo.STOKKART.REZERVMIKAR, 0)) AS int) END AS StockQty, CAST(0 AS int) AS StockQty2, ISNULL(dbo.STOKKART.AnaSayfaUrunu, CAST(0 AS bit))
                          AS ShowInMainPage, CAST(0 AS bit) AS ShowInCategoryPage, CAST(1 AS int) AS ShowOrder, ISNULL(OZELLIST_1.OZELKOD, '') AS Code1,
                          ISNULL(OZELLIST_2.OZELKOD, '') AS Code2, ISNULL(OZELLIST_3.OZELKOD, '') AS Code3, ISNULL(OZELLIST_4.OZELKOD, '') AS Code4,
                          ISNULL(OZELLIST_5.OZELKOD, '') AS Code5, '' AS Code6, '' AS Code7, '' AS Code8, '' AS Code9, '' AS Code10, '' AS Code11, '' AS Code12, '' AS Code13, '' AS Code14,
                          '' AS Code15, '' AS Provider,
                          CAST(CASE dbo.STOKKART.KDV WHEN 18.000000 THEN 1 WHEN 8.000000 THEN 2 WHEN 19.000000 THEN 3 ELSE dbo.STOKKART.KDV END AS int) AS KdvId,
                          0 AS Hit, 0 AS IsPenta, 0 AS ProviderId, GETDATE() AS CreatedDate, 0 AS WizardId, 0 AS CampainId, NULL AS AddA, NULL AS AddP, NULL AS Add0, NULL
                          AS Add1, NULL AS Add2, NULL AS Add3, NULL AS Add4, NULL AS Add5, CAST(0 AS binary(1)) AS ForceCargo, CAST(NULL AS datetime) AS StartDate, CAST(NULL
                          AS datetime) AS EndDate, 0 AS AuthorId, 0 AS PublisherId, ISNULL(dbo.__STOKKARTURUNDURUM.HizliKargo, CAST(0 AS bit)) AS HizliKargo,
                          ISNULL(dbo.__STOKKARTURUNDURUM.AyniGunTeslim, CAST(0 AS bit)) AS AyniGunTeslim, ISNULL(dbo.__STOKKARTURUNDURUM.IndirimliUrun, CAST(0 AS bit))
                          AS IndirimliUrun, ISNULL(dbo.__STOKKARTURUNDURUM.FirsatUrunu, CAST(0 AS bit)) AS FirsatUrunu, ISNULL(dbo.__STOKKARTURUNDURUM.SokFiyatliUrun,
                          CAST(0 AS bit)) AS SokFiyatliUrun, ISNULL(dbo.__STOKKARTURUNDURUM.EnUcuzUrun, CAST(0 AS bit)) AS EnUcuzUrun,
                          ISNULL(dbo.__STOKKARTURUNDURUM.OzelUrun, CAST(0 AS bit)) AS OzelUrun, ISNULL(dbo.__STOKKARTURUNDURUM.SinirliSayidaUrun, CAST(0 AS bit))
                          AS SinirliSayidaUrun, ISNULL(dbo.__STOKKARTURUNDURUM.YeniUrun, CAST(0 AS bit)) AS YeniUrun, ISNULL(dbo.__STOKKARTURUNDURUM.HediyeliUrun,
                          CAST(0 AS bit)) AS HediyeliUrun, 0 AS UserId, ISNULL(dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS.ProductSizeOptionId, 0) AS ProductSizeOptionId, GETDATE()
                          AS NebimStokUpdateDate, 0 AS StokType, 0 AS StokSubType, CAST(NULL AS datetime) AS StokEndDate, dbo.STOKKART.StokKart_ID,
                          ISNULL(dbo.__STOKKARTSEO.Title, '') AS SeoTitle, ISNULL(dbo.__STOKKARTSEO.[Desc], '') AS SeoDescription, ISNULL(dbo.__STOKKARTSEO.Keywords, '')
                          AS SeoKeywords, ISNULL(dbo.__STOKKARTSEO.MetaTags, '') AS SeoMetaTags, dbo.STOKKART.STOKADI,
                          CASE WHEN dbo.STOKKART.Markasi_FID != '' THEN ', ' + ISNULL
                              ((SELECT     OZELKOD
                                  FROM         dbo.OZELLIST
                                  WHERE     OzelList_ID = dbo.STOKKART.Markasi_FID AND TURU = 'Stokkart_Markasi_FID'), '') ELSE '' END AS marka,
                          ISNULL((CASE WHEN dbo.STOKKART.StokKategori_FID != '' AND dbo.STOKKART.StokKategori2_FID != '' AND dbo.STOKKART.StokKategori3_FID != '' THEN
                              (SELECT     KategoriAdi
                                FROM          dbo.STOKKATEGORI
                                WHERE      StokKategori_ID = dbo.STOKKART.StokKategori_FID) + ', ' +
                              (SELECT     KategoriAdi
                                FROM          dbo.STOKKATEGORI
                                WHERE      StokKategori_ID = dbo.STOKKART.StokKategori2_FID) + ', ' +
                              (SELECT     KategoriAdi
                                FROM          dbo.STOKKATEGORI
                                WHERE      StokKategori_ID = dbo.STOKKART.StokKategori3_FID) WHEN dbo.STOKKART.StokKategori_FID != '' AND
                          dbo.STOKKART.StokKategori2_FID != '' THEN
                              (SELECT     KategoriAdi
                                FROM          dbo.STOKKATEGORI
                                WHERE      StokKategori_ID = dbo.STOKKART.StokKategori_FID) + ', ' +
                              (SELECT     KategoriAdi
                                FROM          dbo.STOKKATEGORI
                                WHERE      StokKategori_ID = dbo.STOKKART.StokKategori2_FID) WHEN dbo.STOKKART.StokKategori_FID != '' THEN
                              (SELECT     KategoriAdi
                                FROM          dbo.STOKKATEGORI
                                WHERE      StokKategori_ID = dbo.STOKKART.StokKategori_FID) ELSE '' END), '') AS kategoriList
    FROM         dbo.OZELLIST AS OZELLIST_5 RIGHT OUTER JOIN
                          dbo.OZELLIST AS OZELLIST_3 RIGHT OUTER JOIN
                          dbo.OZELLIST AS OZELLIST_4 RIGHT OUTER JOIN
                          dbo.__STOKKARTURUNDURUM RIGHT OUTER JOIN
                          dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS RIGHT OUTER JOIN
                          dbo.STOKKART INNER JOIN
                          dbo.__MARKA ON dbo.STOKKART.Markasi_FID = dbo.__MARKA.OzelList_Id ON
                          dbo.__ALTSTOKSBLN_PRODUCTSIZEOPTNS.AltStokSablonu_Id = dbo.STOKKART.AltStokSablonu_FID LEFT OUTER JOIN
                          dbo.STOKNOT ON dbo.STOKKART.StokKart_ID = dbo.STOKNOT.StokKart_FID LEFT OUTER JOIN
                          dbo.BIRIMTANIMDT ON dbo.STOKKART.BIRIMCKAT = dbo.BIRIMTANIMDT.BirimTanimDT_ID ON
                          dbo.__STOKKARTURUNDURUM.StokKart_FID = dbo.STOKKART.StokKart_ID ON OZELLIST_4.OzelList_ID = dbo.STOKKART.OzelKod4_FID ON
                          OZELLIST_3.OzelList_ID = dbo.STOKKART.OzelKod3_FID LEFT OUTER JOIN
                          dbo.OZELLIST AS OZELLIST_2 ON dbo.STOKKART.OzelKod2_FID = OZELLIST_2.OzelList_ID LEFT OUTER JOIN
                          dbo.OZELLIST AS OZELLIST_1 ON dbo.STOKKART.OzelKod1_FID = OZELLIST_1.OzelList_ID ON
                          OZELLIST_5.OzelList_ID = dbo.STOKKART.OzelKod5_FID LEFT OUTER JOIN
                          dbo.__STOKKARTSEO ON dbo.STOKKART.StokKart_ID = dbo.__STOKKARTSEO.StokKart_FID
    WHERE     (dbo.STOKKART.WebteYayinla = 1)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Products.md`</small>
