# __GG

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 GittiGidiyor ürün listesi (fiyat grupları 'GGAliciOder' / 'GGUcretsizKargo'). Platform kapalı.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `productitemid` | varchar(30) | ✓ |  |
| 3 | `title` | varchar(100) | ✓ |  |
| 4 | `subtitle` | varchar(100) | ✓ |  |
| 5 | `description` | varchar(max) |  |  |
| 6 | `categoryCode` | varchar(50) | ✓ |  |
| 7 | `ucretsizKargoFiyat` | decimal(18,6) | ✓ |  |
| 8 | `ucretliKargoFiyat` | decimal(18,6) | ✓ |  |
| 9 | `paraBirimi` | varchar(2) | ✓ |  |
| 10 | `ggAktif` | bit | ✓ |  |
| 11 | `preparingDay` | int |  |  |
| 12 | `AltStokSablonu_FID` | int | ✓ |  |
| 13 | `MEVCUT` | int |  |  |
| 14 | `listingdays` | varchar(50) | ✓ |  |
| 15 | `ucretsizKargo` | bit | ✓ |  |
| 16 | `yayinda` | bit | ✓ |  |
| 17 | `BARKODU` | varchar(16) | ✓ |  |
| 18 | `productID` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, AltStokSablonu_FID, BARKODU, DOVIZTURU, MINSTOK, NetMiktar, STOKKODU, StokKart_ID, TeminSuresiGun`
- [STOKNOT](../tablolar/STOKNOT.md) — kolonlar: `NOTLAR, StokKart_FID`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__GG_AYAR](../tablolar/__GG_AYAR.md) — kolonlar: `StokKart_ID`
- [__GG_STOK](../tablolar/__GG_STOK.md) — kolonlar: `StokKart_ID, categoryCode, ggAktif, listingdays, productID, title, ucretsizKargo, yayinda`
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) — kolonlar: `StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | A | 2024-02-12 10:04:28 |
| Sip·V1 | siparis | **yok** | |
| Rest·V2 | restoran | A | 2023-12-26 16:53:30 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — Rest·Altın, Rest·V2  (hash 25ad7a4dcf)"

    ````sql
    
    CREATE VIEW [dbo].[__GG]
    AS
    SELECT DISTINCT
                          dbo.STOKKART.StokKart_ID, dbo.STOKKART.STOKKODU AS productitemid, dbo.__GG_STOK.title, dbo.STOKKART.ACIKLAMA AS subtitle,
                          ISNULL(dbo.STOKNOT.NOTLAR, '') AS description, dbo.__GG_STOK.categoryCode,
                              (SELECT     BirimFiyati
                                FROM          dbo.FIYAT
                                WHERE      (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI
                                                             WHERE      (ProFiyat = 'GGUcretsizKargo'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS ucretsizKargoFiyat,
                              (SELECT     BirimFiyati
                                FROM          dbo.FIYAT AS FIYAT_1
                                WHERE      (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI AS __FIYATGRUPLARI_1
                                                             WHERE      (ProFiyat = 'GGAliciOder'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS ucretliKargoFiyat,
                          CASE dbo.STOKKART.DOVIZTURU WHEN 'TL' THEN 'TL' WHEN '$' THEN '$' END AS paraBirimi, dbo.__GG_STOK.ggAktif, ISNULL(dbo.STOKKART.TeminSuresiGun, 1)
                          AS preparingDay, dbo.STOKKART.AltStokSablonu_FID, ISNULL((CASE WHEN CAST((ISNULL(dbo.STOKKART.NetMiktar, 0)
                             - ISNULL(dbo.STOKKART.MINSTOK, 0)) AS int) < 0 THEN 0 ELSE CAST((ISNULL(dbo.STOKKART.NetMiktar, 0) - ISNULL(dbo.STOKKART.MINSTOK, 0)) AS int) END), 0) AS MEVCUT,
                          dbo.__GG_STOK.listingdays, dbo.__GG_STOK.ucretsizKargo, dbo.__GG_STOK.yayinda, dbo.STOKKART.BARKODU, dbo.__GG_STOK.productID
    FROM         dbo.STOKKART LEFT OUTER JOIN
                          dbo.__STOKKARTURUNDURUM ON dbo.STOKKART.StokKart_ID = dbo.__STOKKARTURUNDURUM.StokKart_FID LEFT OUTER JOIN
                          dbo.__GG_STOK ON dbo.STOKKART.StokKart_ID = dbo.__GG_STOK.StokKart_ID LEFT OUTER JOIN
                          dbo.__GG_AYAR ON dbo.STOKKART.StokKart_ID = dbo.__GG_AYAR.StokKart_ID LEFT OUTER JOIN
                          dbo.STOKNOT ON dbo.STOKKART.StokKart_ID = dbo.STOKNOT.StokKart_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GG.md`</small>
