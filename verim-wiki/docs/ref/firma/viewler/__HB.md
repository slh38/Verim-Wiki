# __HB

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Hepsiburada ürün listesi: HB fiyat grubu (INNER JOIN — fiyatı olmayan ürün çıkmaz), kategori 1–3, desi, garanti, Mevcut = NetMiktar − MINSTOK.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `STOKKODU` | varchar(30) | ✓ |  |
| 3 | `markasi` | nvarchar(50) | ✓ |  |
| 4 | `STOKADI` | varchar(100) | ✓ |  |
| 5 | `HB_Sku` | varchar(100) | ✓ |  |
| 6 | `MaximumPurchasableQuantity` | int | ✓ |  |
| 7 | `Kategori1` | varchar(35) | ✓ |  |
| 8 | `Kategori2` | varchar(35) | ✓ |  |
| 9 | `Kategori3` | varchar(35) | ✓ |  |
| 10 | `dispatchTime` | int | ✓ |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 12 | `Desi` | decimal(5,1) | ✓ |  |
| 13 | `StoktaYoksaSat` | bit | ✓ |  |
| 14 | `KDV` | decimal(18,6) | ✓ |  |
| 15 | `DOVIZTURU` | varchar(5) | ✓ |  |
| 16 | `uzunAciklama` | varchar(max) |  |  |
| 17 | `HepsiburadaFiyati` | decimal(18,6) | ✓ |  |
| 18 | `paraBirimi` | varchar(2) | ✓ |  |
| 19 | `hbAktif` | bit | ✓ |  |
| 20 | `garantiSuresi` | smallint |  |  |
| 21 | `AltStokSablonu_FID` | int | ✓ |  |
| 22 | `Mevcut` | int | ✓ |  |
| 23 | `BARKODU` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, AltStokSablonu_FID, BARKODU, DOVIZTURU, GarantiSuresi, KDV, MEVCUT, MINSTOK, Markasi_FID, NetMiktar, STOKADI, STOKKODU, StokKart_ID, StokKategori2_FID, StokKategori3_FID, StokKategori_FID, TakimUrun`
- [STOKKATEGORI](../tablolar/STOKKATEGORI.md) — kolonlar: `KategoriAdi, StokKategori_ID`
- [STOKNOT](../tablolar/STOKNOT.md) — kolonlar: `NOTLAR, StokKart_FID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `Miktar, StokKart2_FID, StokKart_FID`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__HB_STOK](../tablolar/__HB_STOK.md) — kolonlar: `HB_Sku, MaximumPurchasableQuantity, StokKart_ID, dispatchTime, hbAktif`
- [__MARKA](../tablolar/__MARKA.md) — kolonlar: `MarKName, OzelList_Id`
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) — kolonlar: `Desi, StokKart_FID, StoktaYoksaSat`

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
| Topt·V8 | toptan | A | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:38 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 72e053919d)"

    ````sql
    CREATE VIEW [dbo].[__HB]
    AS
    SELECT DISTINCT
                             dbo.STOKKART.StokKart_ID, dbo.STOKKART.STOKKODU, M.MarKName AS markasi, dbo.STOKKART.STOKADI, dbo.__HB_STOK.HB_Sku,
                             dbo.__HB_STOK.MaximumPurchasableQuantity,
                                 (SELECT   KategoriAdi
                                    FROM         dbo.STOKKATEGORI
                                    WHERE     (StokKategori_ID = dbo.STOKKART.StokKategori_FID)) AS Kategori1,
                                 (SELECT   KategoriAdi
                                    FROM         dbo.STOKKATEGORI AS STOKKATEGORI_2
                                    WHERE     (StokKategori_ID = dbo.STOKKART.StokKategori2_FID)) AS Kategori2,
                                 (SELECT   KategoriAdi
                                    FROM         dbo.STOKKATEGORI AS STOKKATEGORI_1
                                    WHERE     (StokKategori_ID = dbo.STOKKART.StokKategori3_FID)) AS Kategori3, dbo.__HB_STOK.dispatchTime, dbo.STOKKART.ACIKLAMA,
                             dbo.__STOKKARTURUNDURUM.Desi, dbo.__STOKKARTURUNDURUM.StoktaYoksaSat, dbo.STOKKART.KDV, dbo.STOKKART.DOVIZTURU, ISNULL(dbo.STOKNOT.NOTLAR, '')
                             AS uzunAciklama, dbo.FIYAT.BirimFiyati AS HepsiburadaFiyati, CASE dbo.STOKKART.DOVIZTURU WHEN 'TL' THEN 'TL' WHEN '$' THEN '$' END AS paraBirimi,
                             dbo.__HB_STOK.hbAktif, ISNULL(dbo.STOKKART.GarantiSuresi, 0) AS garantiSuresi, dbo.STOKKART.AltStokSablonu_FID, CONVERT(int,
                             ISNULL((CASE WHEN ISNULL(TakimUrun, 0) = 0 THEN ISNULL((CASE WHEN CAST((ISNULL(dbo.STOKKART.NetMiktar, 0) - ISNULL(dbo.STOKKART.MINSTOK, 0)) AS int)
                             < 0 THEN 0 ELSE CAST((ISNULL(dbo.STOKKART.NetMiktar, 0) - ISNULL(dbo.STOKKART.MINSTOK, 0)) AS int) END), 0) ELSE
                                 (SELECT   ISNULL(MIN(Oran), 0) AS Expr1
                                    FROM         (SELECT   FLOOR(CONVERT(decimal(18, 6), ISNULL
                                                                                            ((SELECT   MEVCUT
                                                                                                FROM         STOKKART AS STOKKART_1
                                                                                                WHERE     (StokKart_ID = TAKIMURUN.StokKart_FID)), 0) / Miktar)) AS Oran
                                                               FROM         TAKIMURUN
                                                               WHERE     (StokKart2_FID = STOKKART.StokKart_ID)) AS Takim) END), 0)) AS Mevcut, dbo.STOKKART.BARKODU
    FROM         dbo.STOKKART INNER JOIN
                             dbo.FIYAT ON dbo.STOKKART.StokKart_ID = dbo.FIYAT.StokKart_FID LEFT OUTER JOIN
                             dbo.__STOKKARTURUNDURUM ON dbo.STOKKART.StokKart_ID = dbo.__STOKKARTURUNDURUM.StokKart_FID LEFT OUTER JOIN
                             dbo.__HB_STOK ON dbo.STOKKART.StokKart_ID = dbo.__HB_STOK.StokKart_ID LEFT OUTER JOIN
                             dbo.STOKNOT ON dbo.STOKKART.StokKart_ID = dbo.STOKNOT.StokKart_FID LEFT OUTER JOIN
                             dbo.__MARKA AS M ON dbo.STOKKART.Markasi_FID = M.OzelList_Id
    WHERE     (dbo.FIYAT.FiyatGrubu_FID =
                                 (SELECT   VerimFiyat
                                    FROM         dbo.__FIYATGRUPLARI
                                    WHERE     (ProFiyat = 'HepsiburadaFiyati')))
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HB.md`</small>
