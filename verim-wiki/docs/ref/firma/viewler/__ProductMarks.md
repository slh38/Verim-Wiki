# __ProductMarks

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi biçiminde markalar (__MARKA).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `MarkId` | int | ✓ |  |
| 2 | `PortalId` | int |  |  |
| 3 | `MarKName` | varchar(50) | ✓ |  |
| 4 | `Image` | nvarchar(58) | ✓ |  |
| 5 | `Details` | varchar(4000) | ✓ |  |
| 6 | `Details2` | varchar(4000) | ✓ |  |
| 7 | `IsActive` | bit | ✓ |  |
| 8 | `Title` | nvarchar(100) | ✓ |  |
| 9 | `Desc` | nvarchar(255) | ✓ |  |
| 10 | `Keywords` | nvarchar(255) | ✓ |  |
| 11 | `SearchKeywords` | varchar(1000) | ✓ |  |
| 12 | `CodeA` | int | ✓ |  |
| 13 | `CodeP` | int | ✓ |  |
| 14 | `Code0` | int | ✓ |  |
| 15 | `Code1` | int | ✓ |  |
| 16 | `Code2` | int | ✓ |  |
| 17 | `Code3` | int | ✓ |  |
| 18 | `Code4` | int | ✓ |  |
| 19 | `Code5` | int | ✓ |  |
| 20 | `OzelList_ID` | int |  |  |
| 21 | `TicimaxMarkaId` | int | ✓ |  |
| 22 | `WooMarkaId` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID, TURU`
- [__MARKA](../tablolar/__MARKA.md) — kolonlar: `Desc, Details, Details2, Image, IsActive, Keywords, MarkId, OzelList_Id, SearchKeywords, TicimaxMarkaId, Title, WooMarkaId`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 661e85f7c5)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductMarks]
    AS
    SELECT        dbo.__MARKA.MarkId, 0 AS PortalId, dbo.OZELLIST.OZELKOD AS MarKName, '/uploads' + RIGHT(dbo.__MARKA.Image, LEN(dbo.__MARKA.Image) - CHARINDEX('\', SUBSTRING(dbo.__MARKA.Image, 2,
                             LEN(dbo.__MARKA.Image)))) AS Image, dbo.__MARKA.Details, dbo.__MARKA.Details2, CASE WHEN CAST(dbo.__MARKA.IsActive AS bit) IS NULL THEN CAST('1' AS bit) ELSE CAST(dbo.__MARKA.IsActive AS bit) END AS IsActive,
                             dbo.__MARKA.Title, dbo.__MARKA.[Desc], dbo.__MARKA.Keywords, dbo.__MARKA.SearchKeywords, NULL AS CodeA, NULL AS CodeP, NULL AS Code0, NULL AS Code1, NULL AS Code2, NULL AS Code3, NULL AS Code4, NULL
                             AS Code5, dbo.OZELLIST.OzelList_ID, dbo.__MARKA.TicimaxMarkaId, dbo.__MARKA.WooMarkaId
    FROM            dbo.__MARKA RIGHT OUTER JOIN
                             dbo.OZELLIST ON dbo.__MARKA.OzelList_Id = dbo.OZELLIST.OzelList_ID
    WHERE        (dbo.OZELLIST.TURU = 'Stokkart_Markasi_FID')
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductMarks.md`</small>
