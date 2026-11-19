# TGR_SevkiyatBarkod_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Silinen sevkiyat barkodu için bağlı sipariş satırının hazır miktarını günceller.

## Trigger bilgisi

- **Tablo:** [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `PaketAdedi, SevkEdilenPaket`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-05-05 16:07:43 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-13 10:28:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a2cd10b23b)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_SevkiyatBarkod_After_Delete]
       ON  dbo.SEVKIYATBARKOD
       AFTER DELETE
    AS
    BEGIN
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    
        -- Insert statements for trigger here
        DECLARE @deleteSiparisDT_FID		int,
    			@deleteSevkEdildi			bit
    
    	SELECT  @deleteSiparisDT_FID		 = SiparisDT_FID
    	FROM deleted
    
       if @deleteSevkEdildi = 1
    	begin
    		Update SIPARISDT
    		SET PaketAdedi = Coalesce(PaketAdedi,0) - 1,
    			SevkEdilenPaket = Coalesce(SevkEdilenPaket,0) - 1
    		Where SiparisDT_ID = @deleteSiparisDT_FID
    	end else begin
    		Update SIPARISDT
    		SET PaketAdedi = Coalesce(PaketAdedi,0) - 1
    		Where SiparisDT_ID = @deleteSiparisDT_FID
    	end
    
    SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SevkiyatBarkod_After_Delete.md`</small>
