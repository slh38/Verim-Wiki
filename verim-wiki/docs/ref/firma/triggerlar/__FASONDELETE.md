# __FASONDELETE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __FASON silinince emrin FASONMIKTARI'nı düşer, aşama hareketinin GIREN'ini geri artırır. Tek satır varsayar.

## Trigger bilgisi

- **Tablo:** [__FASON](../tablolar/__FASON.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `FASONMIKTARI`
- [__URETIMASAMA](../tablolar/__URETIMASAMA.md) — kolonlar: `CIKAN, GIREN, MIKTAR`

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
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash f6ac4a9f7e)"

    ````sql
    
    CREATE TRIGGER [dbo].[__FASONDELETE]
       ON  [dbo].[__FASON]
       AFTER DELETE
    AS
    BEGIN
    SET NOCOUNT ON;
    	DECLARE @Uretim_FID int, @Miktar decimal(18, 6), @AsamaId int
    
    	select @Uretim_FID = Uretim_FID, @Miktar = MIKTAR from deleted with(nolock)
    
    	update __URETIM with (readpast) set FASONMIKTARI = ISNULL(FASONMIKTARI, 0) - @Miktar where Uretim_ID = @Uretim_FID
    
    	select top 1 @AsamaId = UretimAsama_ID from __URETIMASAMA with(nolock) where Uretim_FID = @Uretim_FID and AsamaSirasi = 1
    
    	update __URETIMASAMA with (readpast) set GIREN = ISNULL(GIREN, 0) + @Miktar,
    							 CIKAN = ISNULL(CIKAN, 0) + @Miktar,
    							 MIKTAR = ISNULL(MIKTAR, 0) + @Miktar where UretimAsama_ID = @AsamaId
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FASONDELETE.md`</small>
