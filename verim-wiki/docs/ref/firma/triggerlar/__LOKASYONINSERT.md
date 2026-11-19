# __LOKASYONINSERT

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 LOKASYON eklenince boş LOKASYON'a 'E'+ID, boş ACIKLAMA'ya LOKASYON değerini yazar. Tek satır varsayar.

## Trigger bilgisi

- **Tablo:** [LOKASYON](../tablolar/LOKASYON.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [LOKASYON](../tablolar/LOKASYON.md) — kolonlar: `ACIKLAMA, LOKASYON`

## Okuduğu tablolar / view'lar

—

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 24d21c0f2d)"

    ````sql
    CREATE TRIGGER [dbo].[__LOKASYONINSERT]
       ON  [dbo].[LOKASYON]
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @lokasyon varchar(20)
    	set @lokasyon = ISNULL((select ISNULL(ins.LOKASYON,'bos') from inserted as ins with(nolock)), 'bos')
    	IF(@lokasyon = 'bos')
    	BEGIN
    	update LOKASYON with (readpast) set LOKASYON = 'E'+Convert(varchar, Lokasyon_ID) where Lokasyon_ID=(select ins.Lokasyon_ID from inserted as ins with(nolock))
    	END
    
    	declare @aciklama varchar(500)
    	set @aciklama = ISNULL((select ISNULL(ins.ACIKLAMA,'bos') from inserted as ins with(nolock)), 'bos')
    	IF(@aciklama = 'bos')
    	BEGIN
    	update LOKASYON with (readpast) set ACIKLAMA = LOKASYON where Lokasyon_ID=(select ins.Lokasyon_ID from inserted as ins with(nolock))
    	END
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__LOKASYONINSERT.md`</small>
