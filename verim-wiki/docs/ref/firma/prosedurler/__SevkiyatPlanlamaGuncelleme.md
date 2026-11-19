# __SevkiyatPlanlamaGuncelleme

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sevkiyat planlama ekranı güncellemesi (__KULLANILIYOR kilidiyle birlikte çalışır).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@IdList` | __IDList |  |
| 2 | `@fatura_Id` | int |  |
| 3 | `@irsaliye_Id` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) — kolonlar: `Fatura_FID, Irsaliye_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c0b86a43bb)"

    ````sql
    CREATE PROCEDURE [dbo].[__SevkiyatPlanlamaGuncelleme]
    @IdList AS __IDList READONLY,
    @fatura_Id int,
    @irsaliye_Id int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	update SPSEVKIYAT with (readpast) set Irsaliye_FID=@irsaliye_Id, Fatura_FID=@fatura_Id where SPSevkiyat_ID in (SELECT ID FROM @IdList)
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SevkiyatPlanlamaGuncelleme.md`</small>
