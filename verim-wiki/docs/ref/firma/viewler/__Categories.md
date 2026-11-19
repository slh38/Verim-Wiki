# __Categories

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi kategori biçiminde STOKKATEGORI + __KATEGORI.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CategoryCode` | int | ✓ |  |
| 2 | `PortalId` | int |  |  |
| 3 | `CatName` | varchar(35) | ✓ |  |
| 4 | `Parent` | int |  |  |
| 5 | `CatImg` | varchar(159) | ✓ |  |
| 6 | `IsActive` | bit | ✓ |  |
| 7 | `Depth` | int |  |  |
| 8 | `Description` | ntext | ✓ |  |
| 9 | `ShowOrder` | int |  |  |
| 10 | `CodeA` | int | ✓ |  |
| 11 | `CodeP` | int | ✓ |  |
| 12 | `Code0` | int | ✓ |  |
| 13 | `Code1` | int | ✓ |  |
| 14 | `Code2` | int | ✓ |  |
| 15 | `Code3` | int | ✓ |  |
| 16 | `Code4` | int | ✓ |  |
| 17 | `Code5` | int | ✓ |  |
| 18 | `ShowMenu1` | bit | ✓ |  |
| 19 | `ShowMenu2` | bit | ✓ |  |
| 20 | `IsVisible` | bit | ✓ |  |
| 21 | `Title` | varchar(500) | ✓ |  |
| 22 | `Desc` | varchar(500) | ✓ |  |
| 23 | `Keywords` | varchar(500) | ✓ |  |
| 24 | `SearchKeywords` | varchar(500) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKATEGORI](../tablolar/STOKKATEGORI.md) — kolonlar: `Etkinmi, KategoriAdi, StokKategori_FID, StokKategori_ID, TiklanmaSayisi, WebteYayinla`
- [STOKRESIM](../tablolar/STOKRESIM.md) — kolonlar: `DosyaAdi, KlasorAdi, StokKategori_FID`
- [__KATEGORI](../tablolar/__KATEGORI.md) — kolonlar: `CatFID, Desc, Description, GosterimSirasi, Keywords, StokKategori_FID, Title`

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
| Ürt·Brango | uretim | A | 2026-10-06 23:35:40 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5c290c5877)"

    ````sql
    
    CREATE VIEW [dbo].[__Categories]
    AS
    SELECT        CAST(sk.StokKategori_ID AS int) AS CategoryCode, 0 AS PortalId, sk.KategoriAdi AS CatName, ISNULL((CASE sk.StokKategori_FID WHEN '' THEN 0 ELSE
                                 (SELECT        CatFID
                                   FROM            dbo.__KATEGORI AS kat
                                   WHERE        (StokKategori_FID = sk.StokKategori_FID))  END), 0) AS Parent, CASE WHEN dbo.STOKRESIM.DosyaAdi IS NULL
                             THEN '/uploads/' + dbo.STOKRESIM.KlasorAdi ELSE '/uploads/' + dbo.STOKRESIM.KlasorAdi + dbo.STOKRESIM.DosyaAdi END AS CatImg, sk.WebteYayinla AS IsActive, CASE WHEN EXISTS
                                 (SELECT        *
                                   FROM            dbo.STOKKATEGORI
                                   WHERE        StokKategori_ID =
                                                                 (SELECT        StokKategori_FID
                                                                   FROM            dbo.STOKKATEGORI
                                                                   WHERE        StokKategori_ID =
                                                                                                 (SELECT        StokKategori_FID
                                                                                                   FROM            dbo.STOKKATEGORI
                                                                                                   WHERE        StokKategori_ID = sk.StokKategori_ID))) THEN 2 WHEN EXISTS
                                 (SELECT        *
                                   FROM            dbo.STOKKATEGORI
                                   WHERE        StokKategori_ID =
                                                                 ((SELECT        StokKategori_FID
                                                                     FROM            dbo.STOKKATEGORI
                                                                     WHERE        StokKategori_ID = sk.StokKategori_ID))) THEN 1 WHEN EXISTS
                                 (SELECT        *
                                   FROM            dbo.STOKKATEGORI
                                   WHERE        StokKategori_ID = ((sk.StokKategori_ID))) THEN 0 ELSE 2 END AS Depth, dbo.__KATEGORI.Description, ISNULL(dbo.__KATEGORI.GosterimSirasi, CAST(1 AS int)) AS ShowOrder, NULL
                             AS CodeA, NULL AS CodeP, NULL AS Code0, NULL AS Code1, NULL AS Code2, NULL AS Code3, NULL AS Code4, NULL AS Code5, CAST(1 AS bit) AS ShowMenu1,
                             CAST(CASE sk.TiklanmaSayisi WHEN 1 THEN 'False' ELSE 'True' END AS bit) AS ShowMenu2, CAST(CASE sk.EtkinMi WHEN 1 THEN 1 ELSE 0 END AS bit) AS IsVisible, dbo.__KATEGORI.Title,
                             dbo.__KATEGORI.[Desc], dbo.__KATEGORI.Keywords, dbo.__KATEGORI.Keywords AS SearchKeywords
    FROM            dbo.STOKKATEGORI AS sk LEFT OUTER JOIN
                             dbo.STOKRESIM ON sk.StokKategori_ID = dbo.STOKRESIM.StokKategori_FID LEFT OUTER JOIN
                             dbo.__KATEGORI ON sk.StokKategori_ID = dbo.__KATEGORI.StokKategori_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Categories.md`</small>
