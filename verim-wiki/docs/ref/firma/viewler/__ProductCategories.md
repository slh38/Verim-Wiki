# __ProductCategories

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi biçiminde ürün-kategori ilişkisi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` 🔑 identity | int |  |  |
| 2 | `CategoryId` | int | ✓ |  |
| 3 | `ProductId` | int | ✓ |  |
| 4 | `KategoriTuru` | varchar(1) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID, StokKategori2_FID, StokKategori3_FID, StokKategori_FID, WebStokKart_ID, WebteYayinla`
- [__KATEGORI](../tablolar/__KATEGORI.md) — kolonlar: `CatFID, StokKategori_FID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e566ebd3c4)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductCategories]
    AS
    SELECT        StokKart_ID AS StokKart_ID,
                                 (SELECT        kat.CatFID
                                   FROM            dbo.__KATEGORI AS kat
                                   WHERE        kat.StokKategori_FID = StokKategori) AS CategoryId, WebStokKart_ID AS ProductId,
                             CASE StokKategoriTur WHEN 'StokKategori_FID' THEN '1' WHEN 'StokKategori2_FID' THEN '2' WHEN 'StokKategori3_FID' THEN '3' END AS KategoriTuru
    FROM            (SELECT        WebStokKart_ID, StokKategori_FID, StokKategori2_FID, StokKategori3_FID, StokKart_ID
                              FROM            dbo.STOKKART
                              WHERE        WebteYayinla = 1) stu UNPIVOT (StokKategori FOR StokKategoriTur IN (StokKategori_FID, StokKategori2_FID, StokKategori3_FID)) AS mrks
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductCategories.md`</small>
