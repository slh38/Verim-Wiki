# __VardiyaAl

**Tür:** Skaler Fonksiyon · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Açık (bitişi olmayan) en son vardiyanın ID'sini döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | int | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__VARDIYA](../tablolar/__VARDIYA.md) — kolonlar: `Vardiya_Bitis, Vardiya_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:09:21 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:13:25 |
| Rest·V2 | restoran | A | 2022-05-09 09:40:19 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:40:38 |
| Topt·V8 | toptan | A | 2026-03-13 14:43:35 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash dc7392ed63)"

    ````sql
    CREATE FUNCTION [dbo].[__VardiyaAl]()
    RETURNS int
    AS
    BEGIN
    	DECLARE @MaxVardiya_FID int
    	SELECT @MaxVardiya_FID = MAX(Vardiya_ID) from __VARDIYA where __VARDIYA.Vardiya_Bitis is null
    	RETURN @MaxVardiya_FID
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__VardiyaAl.md`</small>
