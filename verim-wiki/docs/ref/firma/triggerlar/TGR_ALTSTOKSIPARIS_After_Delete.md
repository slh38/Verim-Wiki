# TGR_ALTSTOKSIPARIS_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Varyant sipariş satırı silinince ilgili toplamları günceller.

## Trigger bilgisi

- **Tablo:** [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 4aa21f54fa)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER [TGR_ALTSTOKSIPARIS_After_Delete]
       ON  [dbo].[ALTSTOKSIPARIS]
       after DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    DECLARE @deletedStokKart_FID	int
    
    SELECT  @deletedStokKart_FID	= StokKart_FID
    	FROM deleted
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOKSIPARIS_After_Delete.md`</small>
