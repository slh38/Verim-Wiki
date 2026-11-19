# __DEPOTRANSFERONAYDT_DELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Ölü trigger: son onay satırı silinince başlığı silmesi gerekirken @depoTransferId hiç atanmadığı (NULL) için hiçbir şey silmez; başlıklar yetim kalır.

## Trigger bilgisi

- **Tablo:** [__DEPOTRANSFERONAYDT](../tablolar/__DEPOTRANSFERONAYDT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__DEPOTRANSFERONAY](../tablolar/__DEPOTRANSFERONAY.md)

## Okuduğu tablolar / view'lar

- [__DEPOTRANSFERONAYDT](../tablolar/__DEPOTRANSFERONAYDT.md) — kolonlar: `DepoTransferOnay_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash fc8e8258dd)"

    ````sql
    
    CREATE TRIGGER [dbo].[__DEPOTRANSFERONAYDT_DELETE]
       ON  [dbo].[__DEPOTRANSFERONAYDT]
       AFTER DELETE
    AS
    BEGIN
    	declare @depoTransferId int
    
    	if((Select Count(*) from __DEPOTRANSFERONAYDT where DepoTransferOnay_FID = @depoTransferId)=0)
    	BEGIN
    		delete __DEPOTRANSFERONAY where DepoTransferOnay_ID = @depoTransferId
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__DEPOTRANSFERONAYDT_DELETE.md`</small>
