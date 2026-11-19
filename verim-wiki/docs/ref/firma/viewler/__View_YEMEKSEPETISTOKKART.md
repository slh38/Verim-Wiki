# __View_YEMEKSEPETISTOKKART

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Yemek Platformları (Yemeksepeti, Trendyol Yemek, Getir)](../moduller/yemek.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Eşleştirme ekranı — tüm stoklar ve varsa Yemeksepeti ürün ID'si.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `YemeksepetiStok_ID` | nvarchar(200) | ✓ |  |
| 3 | `STOKADI` | varchar(100) | ✓ |  |
| 4 | `STOKKODU` | varchar(30) | ✓ |  |
| 5 | `AltOzellik` | bit | ✓ |  |
| 6 | `Temizle` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`
- [__YEMEKSEPETISTOKKART](../tablolar/__YEMEKSEPETISTOKKART.md) — kolonlar: `StokKart_FID, YemeksepetiStok_ID`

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
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:40 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1cd451f39f)"

    ````sql
    
    CREATE VIEW [dbo].[__View_YEMEKSEPETISTOKKART]
    AS
    SELECT        dbo.STOKKART.StokKart_ID, dbo.__YEMEKSEPETISTOKKART.YemeksepetiStok_ID, dbo.STOKKART.STOKADI, dbo.STOKKART.STOKKODU, CONVERT(bit, 0) AS AltOzellik, NULL AS Temizle
    FROM            dbo.STOKKART LEFT OUTER JOIN
                             dbo.__YEMEKSEPETISTOKKART ON dbo.STOKKART.StokKart_ID = dbo.__YEMEKSEPETISTOKKART.StokKart_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__View_YEMEKSEPETISTOKKART.md`</small>
