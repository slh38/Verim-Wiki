# __ProductAlternatives

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi biçiminde alternatif ürünler (ALTERNATIFSTOK).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ProductId` | int | ✓ |  |
| 2 | `AProductId` | int | ✓ |  |
| 3 | `AlternatifStok_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTERNATIFSTOK](../tablolar/ALTERNATIFSTOK.md) — kolonlar: `AlternatifStokKart_FID, AlternatifStok_ID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID, WebStokKart_ID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash a381e01cdc)"

    ````sql
    CREATE VIEW [dbo].[__ProductAlternatives]
    AS
    SELECT        dbo.STOKKART.WebStokKart_ID AS ProductId, STOKKART_1.WebStokKart_ID AS AProductId, dbo.ALTERNATIFSTOK.AlternatifStok_ID
    FROM            dbo.ALTERNATIFSTOK INNER JOIN
                             dbo.STOKKART ON dbo.ALTERNATIFSTOK.StokKart_FID = dbo.STOKKART.StokKart_ID INNER JOIN
                             dbo.STOKKART AS STOKKART_1 ON dbo.ALTERNATIFSTOK.AlternatifStokKart_FID = STOKKART_1.StokKart_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductAlternatives.md`</small>
