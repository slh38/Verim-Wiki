# __GETIR

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Yemek Platformları (Yemeksepeti, Trendyol Yemek, Getir)](../moduller/yemek.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Eşleştirme ekranı — tüm stoklar ve varsa Getir Yemek ürünü (ID, ad, açıklama, onay, fiyat).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `STOKADI` | varchar(100) | ✓ |  |
| 3 | `STOKKODU` | varchar(30) | ✓ |  |
| 4 | `Id` | varchar(50) | ✓ |  |
| 5 | `Name` | varchar(250) | ✓ |  |
| 6 | `Description` | varchar(500) | ✓ |  |
| 7 | `IsApproved` | bit | ✓ |  |
| 8 | `Price` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`
- [__GETIRSTOK](../tablolar/__GETIRSTOK.md) — kolonlar: `Description, Id, IsApproved, Name, Price, StokKart_FID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1e119c0e9f)"

    ````sql
    
    CREATE VIEW [dbo].[__GETIR]
    AS
    SELECT        dbo.STOKKART.StokKart_ID, dbo.STOKKART.STOKADI, dbo.STOKKART.STOKKODU, dbo.__GETIRSTOK.Id, dbo.__GETIRSTOK.Name, dbo.__GETIRSTOK.Description, dbo.__GETIRSTOK.IsApproved, dbo.__GETIRSTOK.Price
    FROM            dbo.STOKKART LEFT OUTER JOIN
                             dbo.__GETIRSTOK ON dbo.STOKKART.StokKart_ID = dbo.__GETIRSTOK.StokKart_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GETIR.md`</small>
