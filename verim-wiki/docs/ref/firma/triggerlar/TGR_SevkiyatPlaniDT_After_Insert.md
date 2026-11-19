# TGR_SevkiyatPlaniDT_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat satırı eklenince ilgili sipariş satırının sevk durumunu günceller.

## Trigger bilgisi

- **Tablo:** [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SevkEdildi`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SevkEdilenPaket`

## Okuduğu tablolar / view'lar

- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md) — kolonlar: `SiparisDT_FID`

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
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c9365753ce)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_SevkiyatPlaniDT_After_Insert]
       ON  dbo.SPSEVKIYATDT
       AFTER INSERT
    AS
    BEGIN
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    
        -- Insert statements for trigger here
        DECLARE @insertedSiparisDT_FID		int,
    			@insertedBarkodu			varchar(30)
    
    	SELECT  @insertedSiparisDT_FID	= inserted.SiparisDT_FID,
    			@insertedBarkodu		= inserted.SevkBarkod
    	FROM inserted
    
    	Update SEVKIYATBARKOD
    	Set SevkEdildi = 1
    	Where SevkBarkod = @insertedBarkodu
    
    	--Update SIPARISDT
    	--SET SevkEdilenPaket = Coalesce(SevkEdilenPaket,0) + 1
    	--Where SiparisDT_ID = @insertedSiparisDT_FID
    
    	-- Birden çok insert olunca trigger çoklu çalışmadığı için attaki kod ile değişti.
    	Update SIPARISDT
        SET SevkEdilenPaket = (Select Count(*) from SPSEVKIYATDT where SPSEVKIYATDT.SiparisDT_FID = @insertedSiparisDT_FID)
        Where SiparisDT_ID = @insertedSiparisDT_FID
    
    
    SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SevkiyatPlaniDT_After_Insert.md`</small>
