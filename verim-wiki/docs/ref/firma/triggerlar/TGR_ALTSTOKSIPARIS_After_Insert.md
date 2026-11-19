# TGR_ALTSTOKSIPARIS_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Varyant sipariş satırındaki geçici (negatif) sipariş/satır ID'lerini gerçek ID'lere çevirir.

## Trigger bilgisi

- **Tablo:** [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `BIRIMI, CIKANMIKTAR, GIRENMIKTAR, REFCARP, SiparisDT_FID, Siparis_FID, StokKart_FID`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `BIRIMI, ISLEMKODU, REFCARP, SiparisDT_ID, Siparis_FID, StokKart_FID, TMP_Serino`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 15c033f06f)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER [TGR_ALTSTOKSIPARIS_After_Insert]
       ON  [dbo].[ALTSTOKSIPARIS]
       after INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    DECLARE @insertedAltStokSiparis_ID	int,
    		@insertedStokKart_FID		int,
    		@insertedSiparis_FID		int,
    		@insertedSiparisDT_FID		int,
    		@insertedTMP_ID				int,
    		@realSiparis_FID			int,
    		@realSiparisDT_FID			int,
    		@realStokKart_FID			int,
    		@realIslemBIRIMI			varchar(10),
    		@insertedRefCarp			decimal(18,6),
    		@insertedMiktari			decimal(18,6),
    		@insertedIslemKodu			varchar(25),
    		@insertedGC_Tipi			smallint;
    
    SELECT  @insertedAltStokSiparis_ID	= AltStokSiparis_ID,
    		@insertedStokKart_FID		= StokKart_FID,
    		@insertedSiparis_FID		= Siparis_FID,
    		@insertedSiparisDT_FID		= SiparisDT_FID,
    		@insertedMiktari			= MIKTARI,
    		@insertedGC_Tipi			= GC_Tipi
    	FROM inserted;
    
    IF COALESCE(@insertedSiparisDT_FID, 0) < 0
    BEGIN
    	SELECT	@realSiparis_FID	= Siparis_FID,
    			@realSiparisDT_FID	= SiparisDT_ID,
    			@realStokKart_FID	= StokKart_FID,
    			@realIslemBIRIMI	= BIRIMI,
    			@insertedRefCarp	= REFCARP,
    			@insertedIslemKodu	= ISLEMKODU
    		FROM dbo.SIPARISDT
    		WHERE TMP_Serino = @insertedSiparisDT_FID;
    
    	UPDATE ALTSTOKSIPARIS SET Siparis_FID	= @realSiparis_FID,
    							  SiparisDT_FID	= @realSiparisDT_FID,
    							  StokKart_FID	= @realStokKart_FID,
    							  BIRIMI		= @realIslemBIRIMI,
    							  REFCARP		= @insertedRefCarp,
    							  GIRENMIKTAR	= (case when (@insertedGC_Tipi = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    							  CIKANMIKTAR	= (case when (@insertedGC_Tipi = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end)
    		WHERE (SiparisDT_FID = @insertedSiparisDT_FID) AND (AltStokSiparis_ID = @insertedAltStokSiparis_ID);
    END
    ELSE IF COALESCE(@insertedSiparisDT_FID, 0) > 0
    BEGIN
    	SELECT	@realSiparis_FID	= Siparis_FID,
    			@realSiparisDT_FID	= SiparisDT_ID,
    			@realStokKart_FID	= StokKart_FID,
    			@realIslemBIRIMI	= BIRIMI,
    			@insertedRefCarp	= REFCARP,
    			@insertedIslemKodu	= ISLEMKODU
    		FROM dbo.SIPARISDT
    		WHERE SiparisDT_ID = @insertedSiparisDT_FID;
    
    	UPDATE ALTSTOKSIPARIS SET   Siparis_FID		= @realSiparis_FID,
    								SiparisDT_FID	= @realSiparisDT_FID,
    								StokKart_FID	= @realStokKart_FID,
    								BIRIMI			= @realIslemBIRIMI,
    							    REFCARP			= @insertedRefCarp,
    								GIRENMIKTAR		= (case when (@insertedGC_Tipi = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    								CIKANMIKTAR		= (case when (@insertedGC_Tipi = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end)
    		WHERE (SiparisDT_FID = @insertedSiparisDT_FID) AND (AltStokSiparis_ID = @insertedAltStokSiparis_ID)
    END
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    	SET NOCOUNT OFF;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOKSIPARIS_After_Insert.md`</small>
