# __UretimlereAitAsamaFiltreleri

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Emrin reçete satırlarından aşamada gösterilecek satırlar (GosterilecekAsama).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Uretim_ID` | int |  |
| 2 | `@AsamaId` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ID` | bigint | ✓ |  |
| 2 | `AsamaFiltersi` | varchar(100) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `UretimRct_FID, Uretim_ID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `GosterilecekAsama, HAMSTOKADI, UretimRct_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 9e735b7ab3)"

    ````sql
    CREATE FUNCTION [dbo].[__UretimlereAitAsamaFiltreleri](@Uretim_ID INT, @AsamaId int)
    RETURNS TABLE
    AS
    RETURN
    
    select TOP 10 ROW_NUMBER() OVER (ORDER BY HAMSTOKADI) as ID, HAMSTOKADI as AsamaFiltersi from __URETIMRCTDT where UretimRct_FID = (select __URETIM.UretimRct_FID from __URETIM where Uretim_ID=@Uretim_ID) and GosterilecekAsama=@AsamaId
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimlereAitAsamaFiltreleri.md`</small>
