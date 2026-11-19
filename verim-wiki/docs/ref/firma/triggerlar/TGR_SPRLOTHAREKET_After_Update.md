# TGR_SPRLOTHAREKET_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Sipariş lot satırı değişince bağlı alanları günceller.

## Trigger bilgisi

- **Tablo:** [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md) — kolonlar: `CikanAdet, GirenAdet, ISLEMKODU, SiparisDT_FID, Siparis_FID, StokKart_FID`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, ISLEMKODU, SiparisDT_ID, Siparis_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 0ccd6e94d7)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER [TGR_SPRLOTHAREKET_After_Update]
       ON  dbo.SPRLOTHAREKET
       After UPDATE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    begin
    
    	DECLARE @InsertedSprLotHareket_ID	int,
    			@insertedStokKart_FID	int,
    			@insertedStokFisi_FID	int,
    			@insertedStokFisiDT_FID int,
    			@insertedTMP_ID			int,
    			@insertedIrsaliye_FID	int,
    			@insertedSiparis_FID	int,
    			@insertedSiparisDT_FID	int,
    			@insertedAdedi			int,
    			@deletedAdedi			int,
    			@realSiparisDT_FID		int,
    			@realSiparis_FID		int,
    			@realStokKart_FID		int,
    			@realIslemKodu			varchar(25),
    			@faturaGirenMiktar		decimal(18,6),
    			@faturaCikanMiktar		decimal(18,6),
    			@insertedLot_FID		int,
    			@deletedLot_FID			int;
    
    	SELECT  @InsertedSprLotHareket_ID	= SprLotHareket_ID,
    			@insertedStokKart_FID	= StokKart_FID,
    			@insertedSiparis_FID	= Siparis_FID,
    			@insertedSiparisDT_FID	= SiparisDT_FID,
    			@insertedStokKart_FID	= StokKart_FID,
    			@insertedAdedi			= Adedi,
    			@insertedLot_FID		= Lot_FID
    		FROM INSERTED
    
    	SELECT	@deletedAdedi			= Adedi,
    			@deletedLot_FID			= Lot_FID
    		FROM DELETED;
    
    	SET Context_Info 0x55555;
    
    	IF COALESCE(@insertedSiparisDT_FID, 0) > 0
    	BEGIN
    		SELECT	@realSiparis_FID	= Siparis_FID,
    				@realSiparisDT_FID	= SiparisDT_ID,
    				@realIslemKodu		= ISLEMKODU,
    				@realStokKart_FID	= StokKart_FID,
    				@faturaGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    				@faturaCikanMiktar	= COALESCE(CIKANMIKTAR, 0)
    			FROM dbo.SIPARISDT
    			WHERE SiparisDT_ID = @insertedSiparisDT_FID;
    
    		UPDATE SPRLOTHAREKET SET Siparis_FID= @realSiparis_FID,
    							SiparisDT_FID	= @realSiparisDT_FID,
    							StokKart_FID	= @realStokKart_FID,
    							ISLEMKODU		= @realIslemKodu,
    							GirenAdet		= (CASE WHEN @faturaGirenMiktar > 0 THEN Adedi ELSE NULL END),
    							CikanAdet		= (CASE WHEN @faturaCikanMiktar > 0 THEN Adedi ELSE NULL END)
    				WHERE (SiparisDT_FID = @insertedSiparisDT_FID) AND (SprLotHareket_ID = @InsertedSprLotHareket_ID)
    	END
    
    	SET Context_Info 0x44444;
    
    /*
    	if @deletedLot_FID <> @insertedLot_FID
    	BEGIN
    		if @faturaGirenMiktar > 0
    		BEGIN
    			UPDATE LOT SET ToplamGirenAdet = COALESCE(ToplamGirenAdet, 0) - COALESCE(@deletedAdedi, 0) WHERE Lot_ID = @deletedLot_FID;
    			UPDATE LOT SET ToplamGirenAdet = COALESCE(ToplamGirenAdet, 0) + COALESCE(@insertedAdedi, 0) WHERE Lot_ID = @insertedLot_FID;
    		END
    		else if @faturaCikanMiktar > 0
    		BEGIN
    			UPDATE LOT SET ToplamCikanAdet = COALESCE(ToplamCikanAdet, 0) - COALESCE(@deletedAdedi, 0) WHERE Lot_ID = @deletedLot_FID;
    			UPDATE LOT SET ToplamCikanAdet = COALESCE(ToplamCikanAdet, 0) + COALESCE(@insertedAdedi, 0) WHERE Lot_ID = @insertedLot_FID;
    		END
    
    	END
    	ELSE IF @deletedLot_FID = @insertedLot_FID
    	BEGIN
    		if @faturaGirenMiktar > 0
    			UPDATE LOT SET ToplamGirenAdet = COALESCE(ToplamGirenAdet, 0) - COALESCE(@deletedAdedi, 0) + COALESCE(@insertedAdedi, 0) WHERE Lot_ID = @insertedLot_FID;
    		else if @faturaCikanMiktar > 0
    			UPDATE LOT SET ToplamCikanAdet = COALESCE(ToplamCikanAdet, 0) - COALESCE(@deletedAdedi, 0) + COALESCE(@insertedAdedi, 0) WHERE Lot_ID = @insertedLot_FID;
    	END;
    */
    END;
    
    
    SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SPRLOTHAREKET_After_Update.md`</small>
