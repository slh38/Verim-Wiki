# __ProductImages

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi biçiminde ürün görselleri (STOKRESIM).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ImageId` | int | ✓ |  |
| 2 | `ProductId` | int | ✓ |  |
| 3 | `Description` | varchar(99) | ✓ |  |
| 4 | `Path` | varchar(151) | ✓ |  |
| 5 | `Url` | nvarchar(30) | ✓ |  |
| 6 | `IsDefault` | bit | ✓ |  |
| 7 | `StokResim_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, StokKart_ID, WebStokKart_ID, WebteYayinla`
- [STOKRESIM](../tablolar/STOKRESIM.md) — kolonlar: `DosyaAdi, KlasorAdi, StokKart_FID, StokResim_ID, VitrinResim`
- [__STOKRESIM_PRODUCTIMAGES](../tablolar/__STOKRESIM_PRODUCTIMAGES.md) — kolonlar: `ImageId, StokResim_ID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 4fc41d7742)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductImages]
    AS
    SELECT        dbo.__STOKRESIM_PRODUCTIMAGES.ImageId, dbo.STOKKART.WebStokKart_ID AS ProductId, SUBSTRING(dbo.STOKKART.STOKADI, 1, 99) AS Description,
                             '\' + dbo.STOKRESIM.KlasorAdi + dbo.STOKRESIM.DosyaAdi AS Path, CAST(NULL AS nvarchar) AS Url, dbo.STOKRESIM.VitrinResim AS IsDefault, dbo.STOKRESIM.StokResim_ID
    FROM            dbo.STOKRESIM INNER JOIN
                             dbo.STOKKART ON dbo.STOKRESIM.StokKart_FID = dbo.STOKKART.StokKart_ID LEFT OUTER JOIN
                             dbo.__STOKRESIM_PRODUCTIMAGES ON dbo.STOKRESIM.StokResim_ID = dbo.__STOKRESIM_PRODUCTIMAGES.StokResim_ID
    WHERE        (dbo.STOKKART.WebteYayinla = 1)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductImages.md`</small>
