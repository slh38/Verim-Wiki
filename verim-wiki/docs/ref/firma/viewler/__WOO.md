# __WOO

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 WooCommerce ürün listesi (fiyat grubu 'WooFiyati', stok NetMiktar, Woo marka ID'si).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int | ✓ |  |
| 2 | `WooAktif` | bit | ✓ |  |
| 3 | `name` | varchar(100) | ✓ |  |
| 4 | `type` | int | ✓ |  |
| 5 | `description` | varchar(max) | ✓ |  |
| 6 | `short_description` | varchar(100) | ✓ |  |
| 7 | `BARKODU` | varchar(50) | ✓ |  |
| 8 | `sale_price` | decimal(18,6) | ✓ |  |
| 9 | `stock_quantity` | decimal(38,12) | ✓ |  |
| 10 | `AltKategori` | int | ✓ |  |
| 11 | `WooMarkaId` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, AltStokSablonu_FID, BARKODU, Markasi_FID, NetMiktar, STOKADI, StokKart_ID, StokKategori2_FID, StokKategori3_FID, StokKategori_FID`
- [STOKNOT](../tablolar/STOKNOT.md) — kolonlar: `NOTLAR, StokKart_FID`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__MARKA](../tablolar/__MARKA.md) — kolonlar: `OzelList_Id, WooMarkaId`
- [__WOO_STOK](../tablolar/__WOO_STOK.md) — kolonlar: `StokKart_FID, WooAktif`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:40 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash a6c5dcaa65)"

    ````sql
    CREATE VIEW [dbo].[__WOO]
    AS
    SELECT        dbo.STOKKART.StokKart_ID, dbo.__WOO_STOK.WooAktif, dbo.STOKKART.STOKADI AS name, dbo.STOKKART.AltStokSablonu_FID AS type, dbo.STOKNOT.NOTLAR AS description, dbo.STOKKART.ACIKLAMA AS short_description,
                             dbo.STOKKART.BARKODU, dbo.FIYAT.BirimFiyati AS sale_price, dbo.STOKKART.NetMiktar AS stock_quantity, ISNULL(dbo.STOKKART.StokKategori3_FID, ISNULL(dbo.STOKKART.StokKategori2_FID,
                             dbo.STOKKART.StokKategori_FID)) AS AltKategori, dbo.__MARKA.WooMarkaId
    FROM            dbo.STOKKART LEFT OUTER JOIN
                             dbo.__MARKA ON dbo.STOKKART.Markasi_FID = dbo.__MARKA.OzelList_Id LEFT OUTER JOIN
                             dbo.FIYAT ON dbo.STOKKART.StokKart_ID = dbo.FIYAT.StokKart_FID AND dbo.FIYAT.FiyatGrubu_FID =
                                 (SELECT        VerimFiyat
                                   FROM            dbo.__FIYATGRUPLARI
                                   WHERE        (ProFiyat = 'WooFiyati')) LEFT OUTER JOIN
                             dbo.STOKNOT ON dbo.STOKKART.StokKart_ID = dbo.STOKNOT.StokKart_FID RIGHT OUTER JOIN
                             dbo.__WOO_STOK ON dbo.STOKKART.StokKart_ID = dbo.__WOO_STOK.StokKart_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__WOO.md`</small>
