# TGR_SPSEVKIYATPLANIDT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat planı satırı değişince ilgili toplamları günceller.

## Trigger bilgisi

- **Tablo:** [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SPSevkiyatPlani_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 0a6b62bfb4)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_SPSEVKIYATPLANIDT_After_Update]
       ON  [dbo].[SPSEVKIYATPLANIDT]
       AFTER UPDATE
    AS
    BEGIN
    SET NOCOUNT ON;
    
    DECLARE @insertedSiparisDT_FID	INT,
    		@insertedSPSevkiyatPlani_FID	INT,
    		@deletedSPSevkiyatPlani_FID	INT;
    
    SELECT @insertedSPSevkiyatPlani_FID = SPSevkiyatPlani_FID, @insertedSiparisDT_FID = SiparisDT_FID FROM INSERTED;
    SELECT @deletedSPSevkiyatPlani_FID = SPSevkiyatPlani_FID FROM DELETED;
    
    if @insertedSPSevkiyatPlani_FID <> @deletedSPSevkiyatPlani_FID
    update SIPARISDT set SPSevkiyatPlani_FID = @insertedSPSevkiyatPlani_FID where SPSevkiyatPlani_FID = @deletedSPSevkiyatPlani_FID and SiparisDT_ID = @insertedSiparisDT_FID
    
    SET NOCOUNT OFF;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SPSEVKIYATPLANIDT_After_Update.md`</small>
