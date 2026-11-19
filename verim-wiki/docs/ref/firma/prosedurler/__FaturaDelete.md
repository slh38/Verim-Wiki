# __FaturaDelete

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Tek bir faturayı siler; bütün temizlik işi FATURA trigger'larına bırakılır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaID` | int |  |

## Açıklama

`DELETE FATURA WITH (READPAST) WHERE Fatura_ID = @FaturaID`. Satırların silinmesi/irsaliyeye dönmesi, cari bakiye düşümü ve arşivleme `TGR_Fatura_InsteadOf_Delete`, `TGR_Fatura_After_Delete`, `__J_FATURA_DELETE` tarafından yapılır.

**Not:** `READPAST` kilitli satırı atlar; fatura başka bir oturumda kilitliyse **hata vermeden hiçbir şey silinmez**.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:46 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash d0479abcf7)"

    ````sql
    CREATE PROCEDURE [dbo].[__FaturaDelete]
    	@FaturaID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	DECLARE @_FaturaID int
    	SET @_FaturaID = @FaturaID
    	DELETE FATURA with (readpast) WHERE Fatura_ID = @_FaturaID
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaDelete.md`</small>
