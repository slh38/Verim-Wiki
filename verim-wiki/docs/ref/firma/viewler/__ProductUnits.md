# __ProductUnits

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi biçiminde satış birimleri.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `ProductId` | int | ✓ |  |
| 3 | `Aciklama` | varchar(10) | ✓ |  |
| 4 | `BirimAdi` | varchar(10) | ✓ |  |
| 5 | `Carpan` | decimal(18,6) | ✓ |  |
| 6 | `EskiAlisFiyati` | decimal(18,0) | ✓ |  |
| 7 | `AlisFiyati` | decimal(10,4) |  |  |
| 8 | `APb` | int |  |  |
| 9 | `PiyasaFiyati` | decimal(22,4) | ✓ |  |
| 10 | `PPb` | int |  |  |
| 11 | `SatisFiyati0` | decimal(10,4) |  |  |
| 12 | `Pb0` | int |  |  |
| 13 | `SatisFiyati1` | decimal(10,4) |  |  |
| 14 | `Pb1` | int |  |  |
| 15 | `SatisFiyati2` | decimal(10,4) |  |  |
| 16 | `Pb2` | int |  |  |
| 17 | `SatisFiyati3` | decimal(10,4) |  |  |
| 18 | `Pb3` | int |  |  |
| 19 | `SatisFiyati4` | decimal(10,4) |  |  |
| 20 | `Pb4` | int |  |  |
| 21 | `SatisFiyati5` | decimal(10,4) |  |  |
| 22 | `Pb5` | int |  |  |
| 23 | `Barcode` | varchar(50) |  |  |
| 24 | `En` | decimal(18,6) |  |  |
| 25 | `Boy` | decimal(18,6) |  |  |
| 26 | `Yukseklik` | decimal(18,6) |  |  |
| 27 | `Agirlik` | decimal(18,6) |  |  |
| 28 | `Hacim` | decimal(18,6) |  |  |
| 29 | `Desi` | decimal(5,1) |  |  |
| 30 | `Indirim1` | int | ✓ |  |
| 31 | `IsDefault` | bit | ✓ |  |
| 32 | `IsActive` | bit | ✓ |  |
| 33 | `LastModified` | datetime | ✓ |  |
| 34 | `Isk1` | int |  |  |
| 35 | `Isk2` | int |  |  |
| 36 | `Isk3` | int |  |  |
| 37 | `Isk4` | int |  |  |
| 38 | `Isk5` | int |  |  |
| 39 | `CompareUrl` | nvarchar(30) | ✓ |  |
| 40 | `ComparePrice` | decimal(18,0) | ✓ |  |
| 41 | `LastCompare` | datetime | ✓ |  |
| 42 | `AutoCompare` | bit | ✓ |  |
| 43 | `CompareHKar` | decimal(18,0) | ✓ |  |
| 44 | `CompareSKar` | decimal(18,0) | ✓ |  |
| 45 | `CompareSite` | nvarchar(30) | ✓ |  |
| 46 | `CompareOrder` | int | ✓ |  |
| 47 | `LinkOrder` | int | ✓ |  |
| 48 | `KdvDahil` | bit | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BIRIMI, StokKart_FID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `AGIRLIK, BIRIM, BOY, BirimTanimDT_ID, CARPAN, EN, HACIM, YUKSEKLIK`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, BirimTanimDT_FID, FiyatGrubu_FID, ParaBirimi, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `KDV, StokKart_ID, WebStokKart_ID, WebteYayinla`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__ProductUnits_FytBrmLst](../viewler/__ProductUnits_FytBrmLst.md) — kolonlar: `BirimTanimDT_ID, StokKart_ID`
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) — kolonlar: `Desi, StokKart_FID`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:39 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash d2e17aef19)"

    ````sql
    CREATE VIEW [dbo].[__ProductUnits]
    AS
    SELECT     dbo.STOKKART.StokKart_ID, dbo.STOKKART.WebStokKart_ID AS ProductId, dbo.BIRIMTANIMDT.BIRIM AS Aciklama, dbo.BIRIMTANIMDT.BIRIM AS BirimAdi,
                          dbo.BIRIMTANIMDT.CARPAN AS Carpan, cast(0.0000 AS decimal) AS EskiAlisFiyati, ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'AlisFiyati')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal)) AS AlisFiyati, CASE
                              (SELECT     ParaBirimi
                                FROM          dbo.FIYAT
                                WHERE      (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                       (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI
                                                             WHERE      (ProFiyat = 'AlisFiyati')))) WHEN 'TL' THEN 1 WHEN '$' THEN 2 WHEN N'�' THEN 3 ELSE 1 END AS APb,
    case when (
    ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'PiyasaFiyati')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal))) <=  ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'SatisFiyati1')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal)) then cast(0.0000 AS decimal)
    else ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'PiyasaFiyati')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal)) end
      AS PiyasaFiyati,
    
    
    CASE
                              (SELECT     ParaBirimi
                                FROM          dbo.FIYAT
                                WHERE      (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                       (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI
                                                             WHERE      (ProFiyat = 'PiyasaFiyati')))) WHEN 'TL' THEN 1 WHEN '$' THEN 2 WHEN N'�' THEN 3 ELSE 1 END AS PPb, ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'SatisFiyati0')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal)) AS SatisFiyati0, CASE
                              (SELECT     ParaBirimi
                                FROM          dbo.FIYAT
                                WHERE      (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                       (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI
                                                             WHERE      (ProFiyat = 'SatisFiyati0')))) WHEN 'TL' THEN 1 WHEN '$' THEN 2 WHEN N'�' THEN 3 ELSE 1 END AS Pb0, ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'SatisFiyati1')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal)) AS SatisFiyati1, CASE
                              (SELECT     ParaBirimi
                                FROM          dbo.FIYAT
                                WHERE      (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                       (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI
                                                             WHERE      (ProFiyat = 'SatisFiyati1')))) WHEN 'TL' THEN 1 WHEN '$' THEN 2 WHEN N'�' THEN 3 ELSE 1 END AS Pb1, ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'SatisFiyati2')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal)) AS SatisFiyati2, CASE
                              (SELECT     ParaBirimi
                                FROM          dbo.FIYAT
                                WHERE      (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                       (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI
                                                             WHERE      (ProFiyat = 'SatisFiyati2')))) WHEN 'TL' THEN 1 WHEN '$' THEN 2 WHEN N'�' THEN 3 ELSE 1 END AS Pb2, ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'SatisFiyati3')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal)) AS SatisFiyati3, CASE
                              (SELECT     ParaBirimi
                                FROM          dbo.FIYAT
                                WHERE      (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                       (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI
                                                             WHERE      (ProFiyat = 'SatisFiyati3')))) WHEN 'TL' THEN 1 WHEN '$' THEN 2 WHEN N'�' THEN 3 ELSE 1 END AS Pb3, ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'SatisFiyati4')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal)) AS SatisFiyati4, CASE
                              (SELECT     ParaBirimi
                                FROM          dbo.FIYAT
                                WHERE      (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                       (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI
                                                             WHERE      (ProFiyat = 'SatisFiyati4')))) WHEN 'TL' THEN 1 WHEN '$' THEN 2 WHEN N'�' THEN 3 ELSE 1 END AS Pb4, ISNULL(cast(round
                              (((SELECT     BirimFiyati
                                   FROM         dbo.FIYAT
                                   WHERE     (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                          (FiyatGrubu_FID =
                                                              (SELECT     VerimFiyat
                                                                FROM          dbo.__FIYATGRUPLARI
                                                                WHERE      (ProFiyat = 'SatisFiyati5')))) /
                              (((SELECT     KDV
                                   FROM         dbo.STOKKART
                                   WHERE     Stokkart_ID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) + 100) / 100)), 4) AS decimal(10, 4)), cast(0.0000 AS decimal)) AS SatisFiyati5, CASE
                              (SELECT     ParaBirimi
                                FROM          dbo.FIYAT
                                WHERE      (StokKart_FID = dbo.__ProductUnits_FytBrmLst.StokKart_ID) AND (BirimTanimDT_FID = dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID) AND
                                                       (FiyatGrubu_FID =
                                                           (SELECT     VerimFiyat
                                                             FROM          dbo.__FIYATGRUPLARI
                                                             WHERE      (ProFiyat = 'SatisFiyati5')))) WHEN 'TL' THEN 1 WHEN '$' THEN 2 WHEN N'�' THEN 3 ELSE 1 END AS Pb5, ISNULL
                              ((SELECT     TOP (1) BARKODU
                                  FROM         dbo.BARKOD AS b
                                  WHERE     b.StokKart_FID = dbo.STOKKART.StokKart_ID AND b.BIRIMI = dbo.BIRIMTANIMDT.BIRIM), cast('' AS nvarchar)) AS Barcode, ISNULL(EN, Cast(0 AS int))
                          AS En, ISNULL(BOY, Cast(0 AS int)) AS Boy, ISNULL(YUKSEKLIK, Cast(0 AS int)) AS Yukseklik, ISNULL(AGIRLIK, Cast(0 AS int)) AS Agirlik, ISNULL(HACIM, Cast(0 AS int))
                           AS Hacim, ISNULL(Desi, Cast(0 AS int)) AS Desi, NULL AS Indirim1, cast(CASE (ROW_NUMBER() OVER (PARTITION BY dbo.STOKKART.StokKart_ID
    ORDER BY dbo.STOKKART.StokKart_ID)) WHEN 1 THEN 1 ELSE 0 END AS bit) AS IsDefault, cast(1 AS bit) AS IsActive, CONVERT(datetime, SYSDATETIME()) AS LastModified,
    0 AS Isk1, 0 AS Isk2, 0 AS Isk3, 0 AS Isk4, 0 AS Isk5, cast(NULL AS nvarchar) AS CompareUrl, cast(0.0000 AS decimal) AS ComparePrice, CONVERT(datetime, NULL)
    AS LastCompare, cast(0 AS bit) AS AutoCompare, Cast(0.00 AS decimal) AS CompareHKar, Cast(0.00 AS decimal) AS CompareSKar, cast(NULL AS nvarchar)
    AS CompareSite, NULL AS CompareOrder, NULL AS LinkOrder, cast(1 AS bit) AS KdvDahil
    FROM         dbo.__ProductUnits_FytBrmLst INNER JOIN
                          dbo.STOKKART ON dbo.__ProductUnits_FytBrmLst.StokKart_ID = dbo.STOKKART.StokKart_ID INNER JOIN
                          dbo.BIRIMTANIMDT ON dbo.__ProductUnits_FytBrmLst.BirimTanimDT_ID = dbo.BIRIMTANIMDT.BirimTanimDT_ID LEFT OUTER JOIN
                          dbo.__STOKKARTURUNDURUM ON dbo.STOKKART.StokKart_ID = dbo.__STOKKARTURUNDURUM.StokKart_FID
    WHERE     dbo.STOKKART.WebteYayinla = 1
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductUnits.md`</small>
