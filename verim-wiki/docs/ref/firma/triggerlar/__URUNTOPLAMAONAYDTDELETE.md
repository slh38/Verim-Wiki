# __URUNTOPLAMAONAYDTDELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Ürün toplama onay satırı silinince sipariş satırının UrunToplamaOnay işaretini geri alır.

## Trigger bilgisi

- **Tablo:** [__URUNTOPLAMAONAYDT](../tablolar/__URUNTOPLAMAONAYDT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__URUNTOPLAMAONAY](../tablolar/__URUNTOPLAMAONAY.md)

## Okuduğu tablolar / view'lar

- [__URUNTOPLAMAONAYDT](../tablolar/__URUNTOPLAMAONAYDT.md) — kolonlar: `UrunToplamaOnay_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:06 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:25 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:45 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 621f1da69b)"

    ````sql
    
    CREATE TRIGGER [dbo].[__URUNTOPLAMAONAYDTDELETE]
    	ON  [dbo].[__URUNTOPLAMAONAYDT] AFTER DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    	DECLARE @urunToplamaOnayId int
    	select @urunToplamaOnayId = UrunToplamaOnay_FID from deleted with(nolock)
    
    	if((select Count(*) from __URUNTOPLAMAONAYDT with(nolock) where UrunToplamaOnay_FID=@urunToplamaOnayId)=0)
    	BEGIN
    		delete __URUNTOPLAMAONAY with (readpast) where UrunToplamaOnay_ID=@urunToplamaOnayId
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URUNTOPLAMAONAYDTDELETE.md`</small>
