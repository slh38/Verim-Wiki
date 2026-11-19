# __TY

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Trendyol'a gönderilecek ürünler: barcode/productMainId/stockCode = stok ID'si, quantity = NetMiktar − MINSTOK, salePrice = 'TrendyolFiyati' grubu, listPrice = salePrice + 10.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Aktif` | bit | ✓ |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `barcode` | int | ✓ |  |
| 4 | `Title` | varchar(250) | ✓ |  |
| 5 | `productMainId` | int | ✓ |  |
| 6 | `brandId` | int | ✓ |  |
| 7 | `categoryId` | int | ✓ |  |
| 8 | `quantity` | decimal(18,0) |  |  |
| 9 | `stockCode` | int | ✓ |  |
| 10 | `dimensionalWeight` | decimal(5,1) | ✓ |  |
| 11 | `description` | varchar(max) | ✓ |  |
| 12 | `currencyType` | varchar(3) |  |  |
| 13 | `listPrice` | decimal(19,6) | ✓ |  |
| 14 | `salePrice` | decimal(18,6) | ✓ |  |
| 15 | `vatRate` | int | ✓ |  |
| 16 | `cargoCompanyId` | varchar(50) | ✓ |  |
| 17 | `StoktaYoksaSat` | bit | ✓ |  |
| 18 | `AltStokSablonu_FID` | int | ✓ |  |
| 19 | `MAXSTOK` | decimal(18,6) | ✓ |  |
| 20 | `OZELKOD4` | varchar(50) | ✓ |  |
| 21 | `TeminSuresiGun` | int |  |  |
| 22 | `TakimUrun` | bit |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, KDV, MAXSTOK, MEVCUT, MINSTOK, NetMiktar, OZELKOD4, StokKart_ID, TakimUrun, TeminSuresiGun`
- [STOKNOT](../tablolar/STOKNOT.md) — kolonlar: `NOTLAR, StokKart_FID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `Miktar, StokKart2_FID, StokKart_FID`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) — kolonlar: `Desi, StokKart_FID, StoktaYoksaSat`
- [__TY_STOK](../tablolar/__TY_STOK.md) — kolonlar: `Aktif, Kargo, KategoriID, MarkaID, StokKart_FID, Title`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:39 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:39 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash bfc6cf2b99)"

    ````sql
    CREATE VIEW [dbo].[__TY]
    AS
    SELECT        dbo.__TY_STOK.Aktif, dbo.__TY_STOK.StokKart_FID, dbo.__TY_STOK.StokKart_FID AS barcode, dbo.__TY_STOK.Title, dbo.__TY_STOK.StokKart_FID AS productMainId, dbo.__TY_STOK.MarkaID AS brandId,
                             dbo.__TY_STOK.KategoriID AS categoryId, ISNULL((CASE WHEN ISNULL(TakimUrun, 0) = 0 THEN ISNULL((CASE WHEN CAST((ISNULL(dbo.STOKKART.NetMiktar, 0) - ISNULL(dbo.STOKKART.MINSTOK, 0)) AS int)
                             < 0 THEN 0 ELSE CAST((ISNULL(dbo.STOKKART.NetMiktar, 0) - ISNULL(dbo.STOKKART.MINSTOK, 0)) AS int) END), 0) ELSE
                                 (SELECT        ISNULL(MIN(Oran), 0) AS Expr1
                                   FROM            (SELECT        FLOOR(CONVERT(decimal(18, 6), ISNULL
                                                                                           ((SELECT        MEVCUT
                                                                                               FROM            STOKKART AS STOKKART_1
                                                                                               WHERE        (StokKart_ID = TAKIMURUN.StokKart_FID)), 0) / Miktar)) AS Oran
                                                             FROM            TAKIMURUN
                                                             WHERE        (StokKart2_FID = STOKKART.StokKart_ID)) AS Takim) END), 0) AS quantity, dbo.__TY_STOK.StokKart_FID AS stockCode, dbo.__STOKKARTURUNDURUM.Desi AS dimensionalWeight,
                             dbo.STOKNOT.NOTLAR AS description, 'TRY' AS currencyType,
                                 (SELECT        TOP (1) BirimFiyati + 10 AS Expr1
                                   FROM            dbo.FIYAT AS FIYAT_1
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        VerimFiyat
                                                                   FROM            dbo.__FIYATGRUPLARI AS __FIYATGRUPLARI_1
                                                                   WHERE        (ProFiyat = 'TrendyolFiyati'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS listPrice,
                                 (SELECT        TOP (1) BirimFiyati
                                   FROM            dbo.FIYAT AS FIYAT_1
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        VerimFiyat
                                                                   FROM            dbo.__FIYATGRUPLARI AS __FIYATGRUPLARI_1
                                                                   WHERE        (ProFiyat = 'TrendyolFiyati'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS salePrice, CONVERT(int, dbo.STOKKART.KDV) AS vatRate, dbo.__TY_STOK.Kargo AS cargoCompanyId,
                             dbo.__STOKKARTURUNDURUM.StoktaYoksaSat, dbo.STOKKART.AltStokSablonu_FID, dbo.STOKKART.MAXSTOK, dbo.STOKKART.OZELKOD4, ISNULL(dbo.STOKKART.TeminSuresiGun, 1) AS TeminSuresiGun,
                             ISNULL(dbo.STOKKART.TakimUrun, 0) AS TakimUrun
    FROM            dbo.__TY_STOK LEFT OUTER JOIN
                             dbo.STOKKART ON dbo.__TY_STOK.StokKart_FID = dbo.STOKKART.StokKart_ID LEFT OUTER JOIN
                             dbo.STOKNOT ON dbo.__TY_STOK.StokKart_FID = dbo.STOKNOT.StokKart_FID LEFT OUTER JOIN
                             dbo.__STOKKARTURUNDURUM ON dbo.__TY_STOK.StokKart_FID = dbo.__STOKKARTURUNDURUM.StokKart_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TY.md`</small>
