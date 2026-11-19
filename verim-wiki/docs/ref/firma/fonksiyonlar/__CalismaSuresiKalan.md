# __CalismaSuresiKalan

**Tür:** Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Aşamanın çalışma takviminden kalan süre ve bitiş tarihi (__CALISMASURESI).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@AsamaId` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `RowNumber` | int | ✓ |  |
| 2 | `Sure` | int | ✓ |  |
| 3 | `BitisTarihi` | datetime | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__CALISMASURESI](../tablolar/__CALISMASURESI.md) — kolonlar: `CalismaSuresi, Tarih`
- [__URETIMASAMAADI](../tablolar/__URETIMASAMAADI.md) — kolonlar: `CalisanSayisi, UretimAsamaAdi_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:40 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:42 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e4624988e6)"

    ````sql
    CREATE FUNCTION [dbo].[__CalismaSuresiKalan]
    (
    	-- Add the parameters for the function here
    	@AsamaId int
    )
    RETURNS @sureler TABLE
    (
    	RowNumber int,
    	Sure int,
    	BitisTarihi datetime
    )
    AS
    BEGIN
    
    insert into @sureler(RowNumber, Sure, BitisTarihi) select ROW_NUMBER() OVER(ORDER BY Tarih) AS sira, SUM(CalismaSuresi*(Select __URETIMASAMAADI.CalisanSayisi from __URETIMASAMAADI where UretimAsamaAdi_ID=@AsamaId)) OVER(order by Tarih ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW), Tarih
    from __CALISMASURESI  where Tarih>GETDATE()
    
    return
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__CalismaSuresiKalan.md`</small>
