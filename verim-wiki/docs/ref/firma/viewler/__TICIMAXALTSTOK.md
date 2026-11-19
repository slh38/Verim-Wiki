# __TICIMAXALTSTOK

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Ticimax varyant listesi (boyut1 × boyut2, varyant barkodu, Ticimax varyant ID'si, stok, piyasa fiyatı).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `AltKategori` | int | ✓ |  |
| 3 | `AltStokSablonu_FID` | int | ✓ |  |
| 4 | `NetMiktar` | decimal(38,12) | ✓ |  |
| 5 | `Desi` | decimal(5,1) |  |  |
| 6 | `KDV` | decimal(18,6) | ✓ |  |
| 7 | `ParaBirimi` | varchar(5) | ✓ |  |
| 8 | `BirimFiyati` | decimal(18,6) | ✓ |  |
| 9 | `STOKKODU` | varchar(30) | ✓ |  |
| 10 | `STOKADI` | varchar(100) | ✓ |  |
| 11 | `PiyasaFiyati` | decimal(18,6) | ✓ |  |
| 12 | `TicimaxID` | int | ✓ |  |
| 13 | `TicimaxMarkaId` | int | ✓ |  |
| 14 | `SatisBirimi` | varchar(20) | ✓ |  |
| 15 | `Aciklama` | varchar(max) | ✓ |  |
| 16 | `OnYazi` | varchar(100) | ✓ |  |
| 17 | `SeoAnahtarKelime` | nvarchar(4000) | ✓ |  |
| 18 | `SeoSayfaBaslik` | nvarchar(100) | ✓ |  |
| 19 | `SeoSayfaAciklama` | nvarchar(255) | ✓ |  |
| 20 | `TahminiTeslimSuresi` | int |  |  |
| 21 | `YeniUrun` | bit |  |  |
| 22 | `Vitrin` | bit |  |  |
| 23 | `FirsatUrunu` | bit |  |  |
| 24 | `Ticimax_ID` | int | ✓ |  |
| 25 | `TicimaxBoyut_ID` | int | ✓ |  |
| 26 | `AltStokBoyut1_ID` | int |  |  |
| 27 | `AltStokBoyut1` | varchar(30) |  |  |
| 28 | `AltStokBoyut2_ID` | int |  |  |
| 29 | `AltStokBoyut2` | varchar(30) |  |  |
| 30 | `BARKODU` | varchar(50) | ✓ |  |
| 31 | `AltBoyutTanim` | varchar(100) | ✓ |  |
| 32 | `BoyutTur` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) — kolonlar: `Aciklama, AltStokSablonu_ID`
- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BOYUT1_FID, BOYUT2_FID, StokKart_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, ParaBirimi, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, AltStokSablonu_FID, AnaSayfaUrunu, KDV, MAXSTOK, Markasi_FID, NetMiktar, OZELKOD4, STOKADI, STOKKODU, StokKart_ID, StokKategori2_FID, StokKategori3_FID, StokKategori_FID, TeminSuresiGun, VarsayilanBirim, WebteYayinla`
- [STOKNOT](../tablolar/STOKNOT.md) — kolonlar: `NOTLAR, StokKart_FID`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__MARKA](../tablolar/__MARKA.md) — kolonlar: `OzelList_Id, TicimaxMarkaId`
- [__STOKKARTSEO](../tablolar/__STOKKARTSEO.md) — kolonlar: `Desc, Keywords, StokKart_FID, Title`
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) — kolonlar: `Desi, FirsatUrunu, StokKart_FID, YeniUrun`
- [__TICIMAXSTOK](../tablolar/__TICIMAXSTOK.md) — kolonlar: `AltStokBoyut1_ID, AltStokBoyut2_ID, StokKart_FID, TicimaxBoyut_ID, Ticimax_ID`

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash f27fc73fff)"

    ````sql
    CREATE VIEW [dbo].[__TICIMAXALTSTOK]
    AS
    SELECT        TOP (100) PERCENT dbo.STOKKART.StokKart_ID, ISNULL(dbo.STOKKART.StokKategori3_FID, ISNULL(dbo.STOKKART.StokKategori2_FID, dbo.STOKKART.StokKategori_FID)) AS AltKategori,
                             dbo.STOKKART.AltStokSablonu_FID, CASE WHEN dbo.STOKKART.OZELKOD4 = 'XML' THEN dbo.STOKKART.MAXSTOK ELSE ISNULL(dbo.STOKKART.NetMiktar, 0) END AS NetMiktar,
                             ISNULL(dbo.__STOKKARTURUNDURUM.Desi, 1) AS Desi, dbo.STOKKART.KDV, dbo.FIYAT.ParaBirimi, dbo.FIYAT.BirimFiyati, dbo.STOKKART.STOKKODU, dbo.STOKKART.STOKADI, ISNULL(FIYAT_1.BirimFiyati,
                             dbo.FIYAT.BirimFiyati + 10) AS PiyasaFiyati,
                                 (SELECT        TOP (1) Ticimax_ID
                                   FROM            dbo.__TICIMAXSTOK
                                   WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS TicimaxID, dbo.__MARKA.TicimaxMarkaId, dbo.STOKKART.VarsayilanBirim AS SatisBirimi, dbo.STOKNOT.NOTLAR AS Aciklama,
                             dbo.STOKKART.ACIKLAMA AS OnYazi, REPLACE(dbo.__STOKKARTSEO.Keywords, ',', '') AS SeoAnahtarKelime, dbo.__STOKKARTSEO.Title AS SeoSayfaBaslik, dbo.__STOKKARTSEO.[Desc] AS SeoSayfaAciklama,
                             ISNULL(dbo.STOKKART.TeminSuresiGun, 1) AS TahminiTeslimSuresi, ISNULL(dbo.__STOKKARTURUNDURUM.YeniUrun, 0) AS YeniUrun, ISNULL(dbo.STOKKART.AnaSayfaUrunu, 0) AS Vitrin,
                             ISNULL(dbo.__STOKKARTURUNDURUM.FirsatUrunu, 0) AS FirsatUrunu, __TICIMAXSTOK_1.Ticimax_ID, __TICIMAXSTOK_1.TicimaxBoyut_ID, dbo.ALTSTOKBOYUT1.AltStokBoyut1_ID,
                             dbo.ALTSTOKBOYUT1.Tanim AS AltStokBoyut1, dbo.ALTSTOKBOYUT2.AltStokBoyut2_ID, dbo.ALTSTOKBOYUT2.Tanim AS AltStokBoyut2, dbo.BARKOD.BARKODU,
                             dbo.ALTSTOKSABLONU.Aciklama AS AltBoyutTanim,
                                 (SELECT        COUNT(*) AS Expr1
                                   FROM            dbo.ALTSTOKBOYUT1 AS t
                                   WHERE        (AltStokSablonu_FID = dbo.STOKKART.AltStokSablonu_FID)) AS BoyutTur
    FROM            dbo.BARKOD RIGHT OUTER JOIN
                             dbo.STOKKART INNER JOIN
                             dbo.ALTSTOKBOYUT1 ON dbo.STOKKART.AltStokSablonu_FID = dbo.ALTSTOKBOYUT1.AltStokSablonu_FID INNER JOIN
                             dbo.ALTSTOKBOYUT2 ON dbo.STOKKART.AltStokSablonu_FID = dbo.ALTSTOKBOYUT2.AltStokSablonu_FID LEFT OUTER JOIN
                             dbo.ALTSTOKSABLONU ON dbo.STOKKART.AltStokSablonu_FID = dbo.ALTSTOKSABLONU.AltStokSablonu_ID LEFT OUTER JOIN
                             dbo.__TICIMAXSTOK AS __TICIMAXSTOK_1 ON dbo.ALTSTOKBOYUT2.AltStokBoyut2_ID = __TICIMAXSTOK_1.AltStokBoyut2_ID AND
                             dbo.ALTSTOKBOYUT1.AltStokBoyut1_ID = __TICIMAXSTOK_1.AltStokBoyut1_ID AND dbo.STOKKART.StokKart_ID = __TICIMAXSTOK_1.StokKart_FID ON
                             dbo.BARKOD.StokKart_FID = dbo.STOKKART.StokKart_ID AND dbo.BARKOD.BOYUT1_FID = dbo.ALTSTOKBOYUT1.AltStokBoyut1_ID AND
                             dbo.BARKOD.BOYUT2_FID = dbo.ALTSTOKBOYUT2.AltStokBoyut2_ID LEFT OUTER JOIN
                             dbo.__STOKKARTSEO ON dbo.STOKKART.StokKart_ID = dbo.__STOKKARTSEO.StokKart_FID LEFT OUTER JOIN
                             dbo.STOKNOT ON dbo.STOKKART.StokKart_ID = dbo.STOKNOT.StokKart_FID LEFT OUTER JOIN
                             dbo.__MARKA ON dbo.STOKKART.Markasi_FID = dbo.__MARKA.OzelList_Id LEFT OUTER JOIN
                             dbo.__STOKKARTURUNDURUM ON dbo.STOKKART.StokKart_ID = dbo.__STOKKARTURUNDURUM.StokKart_FID LEFT OUTER JOIN
                             dbo.FIYAT AS FIYAT_1 ON dbo.STOKKART.StokKart_ID = FIYAT_1.StokKart_FID AND FIYAT_1.FiyatGrubu_FID =
                                 (SELECT        VerimFiyat
                                   FROM            dbo.__FIYATGRUPLARI
                                   WHERE        (ProFiyat = 'PiyasaFiyati')) LEFT OUTER JOIN
                             dbo.FIYAT ON dbo.FIYAT.StokKart_FID = dbo.STOKKART.StokKart_ID AND dbo.FIYAT.FiyatGrubu_FID =
                                 (SELECT        VerimFiyat
                                   FROM            dbo.__FIYATGRUPLARI
                                   WHERE        (ProFiyat = 'SatisFiyati1'))
    WHERE        (dbo.STOKKART.WebteYayinla = 1) AND (dbo.STOKKART.AltStokSablonu_FID IS NOT NULL)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TICIMAXALTSTOK.md`</small>
