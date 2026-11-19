# __MODANISA

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Modanisa ürün listesi (fiyat grubu 'ModanisaFiyati', STOKNOT açıklaması).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Aktif` | bit | ✓ |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `product_id` | int | ✓ |  |
| 4 | `product_name` | varchar(100) | ✓ |  |
| 5 | `description` | varchar(max) | ✓ |  |
| 6 | `brand_id` | int | ✓ |  |
| 7 | `category_id` | int | ✓ |  |
| 8 | `origin_country_id` | int | ✓ |  |
| 9 | `stock_code` | varchar(30) | ✓ |  |
| 10 | `salePrice` | decimal(18,6) | ✓ |  |
| 11 | `price_alt` | decimal(18,6) | ✓ |  |
| 12 | `tax_rate` | decimal(18,6) | ✓ |  |
| 13 | `season_id` | int | ✓ |  |
| 14 | `quantity` | decimal(38,12) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `KDV, NetMiktar, STOKADI, STOKKODU, StokKart_ID`
- [STOKNOT](../tablolar/STOKNOT.md) — kolonlar: `NOTLAR, StokKart_FID`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__MODANISA_STOK](../tablolar/__MODANISA_STOK.md) — kolonlar: `Aktif, StokKart_FID, brand_id, category_id, origin_country_id, season_id`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:02 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash fc2afc28d5)"

    ````sql
    CREATE VIEW [dbo].[__MODANISA]
    AS
    SELECT        dbo.__MODANISA_STOK.Aktif, dbo.__MODANISA_STOK.StokKart_FID, dbo.__MODANISA_STOK.StokKart_FID AS product_id, dbo.STOKKART.STOKADI AS product_name, dbo.STOKNOT.NOTLAR AS description,
                             dbo.__MODANISA_STOK.brand_id, dbo.__MODANISA_STOK.category_id, dbo.__MODANISA_STOK.origin_country_id, dbo.STOKKART.STOKKODU AS stock_code,
                                 (SELECT        TOP (1) BirimFiyati
                                   FROM            dbo.FIYAT AS FIYAT_1
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        VerimFiyat
                                                                   FROM            dbo.__FIYATGRUPLARI AS __FIYATGRUPLARI_1
                                                                   WHERE        (ProFiyat = 'ModanisaFiyati'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS salePrice,
                                 (SELECT        TOP (1) BirimFiyati
                                   FROM            dbo.FIYAT AS FIYAT_1
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        VerimFiyat
                                                                   FROM            dbo.__FIYATGRUPLARI AS __FIYATGRUPLARI_1
                                                                   WHERE        (ProFiyat = 'ModanisaFiyati'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS price_alt, dbo.STOKKART.KDV AS tax_rate, dbo.__MODANISA_STOK.season_id,
                             ISNULL(dbo.STOKKART.NetMiktar, 0) AS quantity
    FROM            dbo.STOKNOT RIGHT OUTER JOIN
                             dbo.STOKKART ON dbo.STOKNOT.StokKart_FID = dbo.STOKKART.StokKart_ID RIGHT OUTER JOIN
                             dbo.__MODANISA_STOK ON dbo.STOKKART.StokKart_ID = dbo.__MODANISA_STOK.StokKart_FID
    WHERE        (dbo.__MODANISA_STOK.Aktif = 1)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__MODANISA.md`</small>
