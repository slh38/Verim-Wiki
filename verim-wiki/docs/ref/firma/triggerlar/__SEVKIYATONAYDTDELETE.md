# __SEVKIYATONAYDTDELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sevkiyat onay satırı silinince sipariş satırının onay durumunu geri alır.

## Trigger bilgisi

- **Tablo:** [__SEVKIYATONAYDT](../tablolar/__SEVKIYATONAYDT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__SEVKIYATONAY](../tablolar/__SEVKIYATONAY.md)

## Okuduğu tablolar / view'lar

- [__SEVKIYATONAYDT](../tablolar/__SEVKIYATONAYDT.md) — kolonlar: `SevkiyatOnay_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1992fcb7a7)"

    ````sql
    
    CREATE TRIGGER [dbo].[__SEVKIYATONAYDTDELETE]
    	ON  [dbo].[__SEVKIYATONAYDT] AFTER DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    	DECLARE @sevkiyatOnayId int
    	select @sevkiyatOnayId = SevkiyatOnay_FID from deleted with(nolock)
    
    	if((select Count(*) from __SEVKIYATONAYDT with(nolock) where SevkiyatOnay_FID=@sevkiyatOnayId)=0)
    	BEGIN
    		delete __SEVKIYATONAY with (readpast) where SevkiyatOnay_ID=@sevkiyatOnayId
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEVKIYATONAYDTDELETE.md`</small>
