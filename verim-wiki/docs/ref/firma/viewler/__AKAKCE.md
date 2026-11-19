# __AKAKCE

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Akakçe ürün XML'i: kategori yolu ('A>B>C'), resim URL'si, HTML'i temizlenmiş açıklama, 5 fiyat seviyesi, teslim süresi; stok OZELKOD4='XML' ürünlerde MAXSTOK, diğerlerinde NetMiktar.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ProductId` | int |  |  |
| 2 | `Renk` | varchar(20) | ✓ |  |
| 3 | `sku` | varchar(30) | ✓ |  |
| 4 | `name` | varchar(100) | ✓ |  |
| 5 | `url` | varchar(1) |  |  |
| 6 | `imgUrl` | varchar(150) | ✓ |  |
| 7 | `description` | varchar(max) | ✓ |  |
| 8 | `distributor` | varchar(1) |  |  |
| 9 | `price1` | decimal(18,6) | ✓ |  |
| 10 | `price2` | decimal(18,6) | ✓ |  |
| 11 | `price3` | decimal(18,6) | ✓ |  |
| 12 | `price4` | decimal(18,6) | ✓ |  |
| 13 | `price5` | decimal(18,6) | ✓ |  |
| 14 | `shipPrice` | int |  |  |
| 15 | `shipmentVolume` | varchar(1) |  |  |
| 16 | `dayOfDelivery` | int |  |  |
| 17 | `expressDeliveryTime` | int |  |  |
| 18 | `quantity` | decimal(38,12) | ✓ |  |
| 19 | `productBrand` | varchar(50) | ✓ |  |
| 20 | `productCategory` | varchar(107) | ✓ |  |
| 21 | `barcode` | varchar(50) | ✓ |  |
| 22 | `AltStokSablonu` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, StokKart_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, MAXSTOK, MINSTOK, Markasi_FID, NetMiktar, OZELKOD4, Renk, STOKADI, STOKKODU, StokKart_ID, StokKategori2_FID, StokKategori3_FID, StokKategori_FID, WebteYayinla`
- [STOKKATEGORI](../tablolar/STOKKATEGORI.md) — kolonlar: `KategoriAdi, StokKategori_ID`
- [STOKNOT](../tablolar/STOKNOT.md) — kolonlar: `NOTLAR, StokKart_FID`
- [STOKRESIM](../tablolar/STOKRESIM.md) — kolonlar: `DosyaAdi, KlasorAdi, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[__StripHTML](../fonksiyonlar/__StripHTML.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:21 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:43 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:38 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:40 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash a9902443fb)"

    ````sql
    CREATE VIEW [dbo].[__AKAKCE]
    AS
    SELECT        dbo.STOKKART.StokKart_ID AS ProductId, dbo.STOKKART.Renk, dbo.STOKKART.STOKKODU AS sku, dbo.STOKKART.STOKADI AS name, '' AS url,
                                 (SELECT        TOP (1) KlasorAdi + DosyaAdi AS Expr1
                                   FROM            dbo.STOKRESIM
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS imgUrl, dbo.__StripHTML(dbo.STOKNOT.NOTLAR) AS description, '' AS distributor, Fiyat1.BirimFiyati AS price1, Fiyat2.BirimFiyati AS price2,
                             Fiyat3.BirimFiyati AS price3, Fiyat4.BirimFiyati AS price4, Fiyat5.BirimFiyati AS price5, 0 AS shipPrice, '' AS shipmentVolume, 1 AS dayOfDelivery, 15 AS expressDeliveryTime,
                             CASE WHEN OZELKOD4 = 'XML' THEN ISNULL(MAXSTOK, 0) - ISNULL(MINSTOK, 0) ELSE ISNULL(NetMiktar, 0) - ISNULL(MINSTOK, 0) END AS quantity, dbo.OZELLIST.OZELKOD AS productBrand,
                             CASE WHEN STOKKART.StokKategori3_FID IS NOT NULL THEN
                                 (SELECT        STOKKATEGORI.KategoriAdi
                                   FROM            STOKKATEGORI
                                   WHERE        STOKKATEGORI.StokKategori_ID = STOKKART.StokKategori_FID) + '>' +
                                 (SELECT        STOKKATEGORI.KategoriAdi
                                   FROM            STOKKATEGORI
                                   WHERE        STOKKATEGORI.StokKategori_ID = STOKKART.StokKategori2_FID) + '>' +
                                 (SELECT        STOKKATEGORI.KategoriAdi
                                   FROM            STOKKATEGORI
                                   WHERE        STOKKATEGORI.StokKategori_ID = STOKKART.StokKategori3_FID) WHEN STOKKART.StokKategori2_FID IS NOT NULL THEN
                                 (SELECT        STOKKATEGORI.KategoriAdi
                                   FROM            STOKKATEGORI
                                   WHERE        STOKKATEGORI.StokKategori_ID = STOKKART.StokKategori_FID) + '>' +
                                 (SELECT        STOKKATEGORI.KategoriAdi
                                   FROM            STOKKATEGORI
                                   WHERE        STOKKATEGORI.StokKategori_ID = STOKKART.StokKategori2_FID) WHEN STOKKART.StokKategori_FID IS NOT NULL THEN
                                 (SELECT        STOKKATEGORI.KategoriAdi
                                   FROM            STOKKATEGORI
                                   WHERE        STOKKATEGORI.StokKategori_ID = STOKKART.StokKategori_FID) + '>' ELSE 'KategoriYok' END AS productCategory,
                                 (SELECT        TOP (1) BARKODU AS Expr1
                                   FROM            dbo.BARKOD
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS barcode, dbo.STOKKART.AltStokSablonu_FID AS AltStokSablonu
    FROM            dbo.STOKKART LEFT OUTER JOIN
                             dbo.OZELLIST ON dbo.STOKKART.Markasi_FID = dbo.OZELLIST.OzelList_ID LEFT OUTER JOIN
                             dbo.FIYAT AS Fiyat1 ON dbo.STOKKART.StokKart_ID = Fiyat1.StokKart_FID AND Fiyat1.FiyatGrubu_FID = 1 LEFT OUTER JOIN
                             dbo.FIYAT AS Fiyat2 ON dbo.STOKKART.StokKart_ID = Fiyat2.StokKart_FID AND Fiyat2.FiyatGrubu_FID = 2 LEFT OUTER JOIN
                             dbo.FIYAT AS Fiyat3 ON dbo.STOKKART.StokKart_ID = Fiyat3.StokKart_FID AND Fiyat3.FiyatGrubu_FID = 3 LEFT OUTER JOIN
                             dbo.FIYAT AS Fiyat4 ON dbo.STOKKART.StokKart_ID = Fiyat4.StokKart_FID AND Fiyat4.FiyatGrubu_FID = 4 LEFT OUTER JOIN
                             dbo.FIYAT AS Fiyat5 ON dbo.STOKKART.StokKart_ID = Fiyat5.StokKart_FID AND Fiyat5.FiyatGrubu_FID = 5 LEFT OUTER JOIN
                             dbo.STOKNOT ON dbo.STOKKART.StokKart_ID = dbo.STOKNOT.StokKart_FID
    						 where dbo.STOKKART.WebteYayinla=1
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AKAKCE.md`</small>
