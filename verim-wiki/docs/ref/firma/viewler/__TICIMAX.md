# __TICIMAX

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Ticimax'a gönderilecek ürünler (WebteYayinla=1): fiyat 'SatisFiyati1', piyasa fiyatı (yoksa satış+10), Akakçe fiyatı, SEO, rozetler. OZELKOD4='XML' ürünlerde barkod=URETICIKODU, stok=MAXSTOK.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `AltKategori` | int | ✓ |  |
| 3 | `AltStokSablonu_FID` | int | ✓ |  |
| 4 | `BARKODU` | varchar(50) | ✓ |  |
| 5 | `NetMiktar` | decimal(38,12) |  |  |
| 6 | `Desi` | decimal(5,1) |  |  |
| 7 | `KDV` | decimal(18,6) | ✓ |  |
| 8 | `ParaBirimi` | varchar(5) | ✓ |  |
| 9 | `BirimFiyati` | decimal(18,6) | ✓ |  |
| 10 | `STOKKODU` | varchar(30) | ✓ |  |
| 11 | `STOKADI` | varchar(100) | ✓ |  |
| 12 | `PiyasaFiyati` | decimal(19,6) | ✓ |  |
| 13 | `TicimaxID` | int | ✓ |  |
| 14 | `TicimaxMarkaId` | int | ✓ |  |
| 15 | `SatisBirimi` | varchar(20) | ✓ |  |
| 16 | `Aciklama` | varchar(max) | ✓ |  |
| 17 | `OnYazi` | varchar(100) | ✓ |  |
| 18 | `SeoAnahtarKelime` | nvarchar(4000) | ✓ |  |
| 19 | `SeoSayfaBaslik` | nvarchar(100) | ✓ |  |
| 20 | `SeoSayfaAciklama` | nvarchar(255) | ✓ |  |
| 21 | `TahminiTeslimSuresi` | int |  |  |
| 22 | `YeniUrun` | bit |  |  |
| 23 | `Vitrin` | bit |  |  |
| 24 | `FirsatUrunu` | bit |  |  |
| 25 | `Ticimax_ID` | int | ✓ |  |
| 26 | `TicimaxBoyut_ID` | int | ✓ |  |
| 27 | `AkakceFiyati` | decimal(18,6) |  |  |
| 28 | `UcretsizKargo` | bit |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, StokKart_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, ParaBirimi, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, AltStokSablonu_FID, AnaSayfaUrunu, KDV, MAXSTOK, Markasi_FID, NetMiktar, OZELKOD4, STOKADI, STOKKODU, StokKart_ID, StokKategori2_FID, StokKategori3_FID, StokKategori_FID, TeminSuresiGun, URETICIKODU, VarsayilanBirim, WebteYayinla`
- [STOKNOT](../tablolar/STOKNOT.md) — kolonlar: `NOTLAR, StokKart_FID`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__MARKA](../tablolar/__MARKA.md) — kolonlar: `OzelList_Id, TicimaxMarkaId`
- [__STOKKARTSEO](../tablolar/__STOKKARTSEO.md) — kolonlar: `Desc, Keywords, StokKart_FID, Title`
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) — kolonlar: `Desi, FirsatUrunu, HizliKargo, StokKart_FID, YeniUrun`
- [__TICIMAXSTOK](../tablolar/__TICIMAXSTOK.md) — kolonlar: `StokKart_FID, TicimaxBoyut_ID, Ticimax_ID`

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
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:39 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 7485c60581)"

    ````sql
    CREATE VIEW [dbo].[__TICIMAX]
    AS
    SELECT        TOP (100) PERCENT dbo.STOKKART.StokKart_ID, ISNULL(dbo.STOKKART.StokKategori3_FID, ISNULL(dbo.STOKKART.StokKategori2_FID, dbo.STOKKART.StokKategori_FID)) AS AltKategori,
                             dbo.STOKKART.AltStokSablonu_FID, CASE WHEN dbo.STOKKART.OZELKOD4 = 'XML' THEN dbo.STOKKART.URETICIKODU ELSE
                                 (SELECT        TOP (1) BARKODU
                                   FROM            dbo.BARKOD
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)) END AS BARKODU, CASE WHEN dbo.STOKKART.OZELKOD4 = 'XML' THEN ISNULL(dbo.STOKKART.MAXSTOK, 0)
                             ELSE ISNULL(dbo.STOKKART.NetMiktar, 0) END AS NetMiktar, ISNULL(dbo.__STOKKARTURUNDURUM.Desi, 1) AS Desi, dbo.STOKKART.KDV, dbo.FIYAT.ParaBirimi, dbo.FIYAT.BirimFiyati,
                             dbo.STOKKART.STOKKODU, dbo.STOKKART.STOKADI, ISNULL(CASE WHEN FIYAT_1.BirimFiyati < dbo.FIYAT.BirimFiyati THEN dbo.FIYAT.BirimFiyati + 10 ELSE FIYAT_1.BirimFiyati END,
                             dbo.FIYAT.BirimFiyati + 10) AS PiyasaFiyati,
                                 (SELECT        TOP (1) Ticimax_ID
                                   FROM            dbo.__TICIMAXSTOK
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS TicimaxID, dbo.__MARKA.TicimaxMarkaId, dbo.STOKKART.VarsayilanBirim AS SatisBirimi, dbo.STOKNOT.NOTLAR AS Aciklama,
                             dbo.STOKKART.ACIKLAMA AS OnYazi, REPLACE(dbo.__STOKKARTSEO.Keywords, ',', '') AS SeoAnahtarKelime, dbo.__STOKKARTSEO.Title AS SeoSayfaBaslik, dbo.__STOKKARTSEO.[Desc] AS SeoSayfaAciklama,
                             ISNULL(dbo.STOKKART.TeminSuresiGun, 1) AS TahminiTeslimSuresi, ISNULL(dbo.__STOKKARTURUNDURUM.YeniUrun, 0) AS YeniUrun, ISNULL(dbo.STOKKART.AnaSayfaUrunu, 0) AS Vitrin,
                             ISNULL(dbo.__STOKKARTURUNDURUM.FirsatUrunu, 0) AS FirsatUrunu, __TICIMAXSTOK_1.Ticimax_ID, __TICIMAXSTOK_1.TicimaxBoyut_ID, ISNULL(FIYAT_2.BirimFiyati, 0) AS AkakceFiyati,
                             ISNULL(dbo.__STOKKARTURUNDURUM.HizliKargo, 0) AS UcretsizKargo
    FROM            dbo.__MARKA RIGHT OUTER JOIN
                             dbo.STOKKART LEFT OUTER JOIN
                             dbo.FIYAT AS FIYAT_2 ON dbo.STOKKART.StokKart_ID = FIYAT_2.StokKart_FID AND FIYAT_2.FiyatGrubu_FID =
                                 (SELECT        VerimFiyat
                                   FROM            dbo.__FIYATGRUPLARI
                                   WHERE        (ProFiyat = 'AkakceFiyati')) LEFT OUTER JOIN
                             dbo.__STOKKARTSEO ON dbo.STOKKART.StokKart_ID = dbo.__STOKKARTSEO.StokKart_FID LEFT OUTER JOIN
                             dbo.STOKNOT ON dbo.STOKKART.StokKart_ID = dbo.STOKNOT.StokKart_FID LEFT OUTER JOIN
                             dbo.__TICIMAXSTOK AS __TICIMAXSTOK_1 ON dbo.STOKKART.StokKart_ID = __TICIMAXSTOK_1.StokKart_FID ON dbo.__MARKA.OzelList_Id = dbo.STOKKART.Markasi_FID LEFT OUTER JOIN
                             dbo.FIYAT ON dbo.STOKKART.StokKart_ID = dbo.FIYAT.StokKart_FID AND dbo.FIYAT.FiyatGrubu_FID =
                                 (SELECT        VerimFiyat
                                   FROM            dbo.__FIYATGRUPLARI
                                   WHERE        (ProFiyat = 'SatisFiyati1')) LEFT OUTER JOIN
                             dbo.FIYAT AS FIYAT_1 ON dbo.STOKKART.StokKart_ID = FIYAT_1.StokKart_FID AND FIYAT_1.FiyatGrubu_FID =
                                 (SELECT        VerimFiyat
                                   FROM            dbo.__FIYATGRUPLARI
                                   WHERE        (ProFiyat = 'PiyasaFiyati')) LEFT OUTER JOIN
                             dbo.__STOKKARTURUNDURUM ON dbo.STOKKART.StokKart_ID = dbo.__STOKKARTURUNDURUM.StokKart_FID
    WHERE        (dbo.STOKKART.WebteYayinla = 1)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TICIMAX.md`</small>
