# TGR_LOTHAREKET_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lot hareketi değişince LOT toplamlarını ve sipariş lot karşılanan miktarını düzeltir.

## Trigger bilgisi

- **Tablo:** [LOTHAREKET](../tablolar/LOTHAREKET.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [LOT](../tablolar/LOT.md) — kolonlar: `ToplamCikanAdet, ToplamGirenAdet`
- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `Depolar_FID, FaturaDT_FID, Fatura_FID, ISLEMKODU, Irsaliye_FID, LOKASYON, StokFisiDT_FID, StokFisi_FID, StokKart_FID`
- [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md) — kolonlar: `KarsilananMiktar`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, FaturaDT_ID, Fatura_FID, GIRENMIKTAR, ISLEMKODU, Irsaliye_FID, LOKASYON, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, ISLEMKODU, LOKASYON, StokFisiDT_ID, StokFisi_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8e977c28a2)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_LOTHAREKET_After_Update]
       ON  [dbo].[LOTHAREKET]
       After UPDATE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    begin
    
    	DECLARE @InsertedLotHareket_ID	int,
    			@insertedStokKart_FID	int,
    			@insertedStokFisi_FID	int,
    			@insertedStokFisiDT_FID int,
    			@insertedTMP_ID			int,
    			@insertedIrsaliye_FID	int,
    			@insertedFatura_FID		int,
    			@insertedFaturaDT_FID	int,
    			@insertedAdedi			decimal(18, 6),
    			@deletedAdedi			decimal(18, 6),
    			@realFaturaDT_FID		int,
    			@realFatura_FID			int,
    			@realIrsaliye_FID		int,
    			@realStokFisi_FID		int,
    			@realStokFisiDT_FID		int,
    			@realDepolar_FID		int,
    			@realStokKart_FID		int,
    			@realLOKASYON			varchar(20),
    			@realIslemKodu			varchar(25),
    			@faturaGirenMiktar		decimal(18,6),
    			@faturaCikanMiktar		decimal(18,6),
    			@insertedLot_FID		int,
    			@deletedLot_FID			int,
    			@insertedSprLotHareket_FID int,
    			@deletedrefcarp			decimal(18,6),
    			@insertedrefcarp		decimal(18,6),
    			@insertedLotHareket_FID int;
    
    	SELECT  @InsertedLotHareket_ID	= LotHareket_ID,
    			@insertedStokKart_FID	= StokKart_FID,
    			@insertedIrsaliye_FID	= Irsaliye_FID,
    			@insertedFatura_FID		= Fatura_FID,
    			@insertedFaturaDT_FID	= FaturaDT_FID,
    			@insertedStokFisi_FID	= StokFisi_FID,
    			@insertedStokFisiDT_FID = StokFisiDT_FID,
    			@insertedStokKart_FID	= StokKart_FID,
    			@insertedAdedi			= Adedi,
    			@insertedLot_FID		= Lot_FID,
    			@insertedSprLotHareket_FID = SprLotHAreket_FID,
    			@insertedrefcarp		=REFCARP,
    			@insertedLotHareket_FID = LotHareket_FID
    		FROM INSERTED
    
    	SELECT	@deletedAdedi			= Adedi,
    			@deletedLot_FID			= Lot_FID,
    			@deletedrefcarp			= REFCARP
    		FROM DELETED;
    
    	SET Context_Info 0x55555;
    
    	IF COALESCE(@insertedLotHareket_FID, 0) = 0
    	IF COALESCE(@insertedFaturaDT_FID, 0) > 0
    	BEGIN
    		SELECT	@realFatura_FID		= Fatura_FID,
    				@realFaturaDT_FID	= FaturaDT_ID,
    				@realIrsaliye_FID	= Irsaliye_FID,
    				@realIslemKodu		= ISLEMKODU,
    				@realDepolar_FID	= Depolar_FID,
    				@realLOKASYON		= LOKASYON,
    				@realStokKart_FID	= StokKart_FID,
    				@faturaGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    				@faturaCikanMiktar	= COALESCE(CIKANMIKTAR, 0)
    			FROM dbo.FATURADT
    			WHERE FaturaDT_ID = @insertedFaturaDT_FID;
    
    		UPDATE LOTHAREKET SET Fatura_FID	= @realFatura_FID,
    							FaturaDT_FID	= @realFaturaDT_FID,
    							Irsaliye_FID	= @realIrsaliye_FID,
    							StokKart_FID	= @realStokKart_FID,
    							ISLEMKODU		= @realIslemKodu,
    							Depolar_FID		= @realDepolar_FID,
    							LOKASYON		= @realLOKASYON
    							--GirenAdet		= (CASE WHEN @faturaGirenMiktar > 0 THEN Adedi ELSE NULL END),
    							--CikanAdet		= (CASE WHEN @faturaCikanMiktar > 0 THEN Adedi ELSE NULL END)
    				WHERE (FaturaDT_FID = @insertedFaturaDT_FID) AND (LotHareket_ID = @InsertedLotHareket_ID)
    	END
    	ELSE IF COALESCE(@insertedStokFisiDT_FID, 0) > 0
    	BEGIN
    		SELECT	@realStokFisi_FID	= StokFisi_FID,
    				@realStokFisiDT_FID = StokFisiDT_ID,
    				@realIslemKodu		= ISLEMKODU,
    				@realDepolar_FID	= Depolar_FID,
    				@realLOKASYON		= LOKASYON,
    				@realStokKart_FID	= StokKart_FID,
    				@faturaGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    				@faturaCikanMiktar	= COALESCE(CIKANMIKTAR, 0)
    			FROM dbo.STOKFISIDT
    			WHERE StokFisiDT_ID = @insertedStokFisiDT_FID;
    
    		UPDATE LOTHAREKET SET StokFisi_FID	= @realStokFisi_FID,
    							StokFisiDT_FID	= @realStokFisiDT_FID,
    							StokKart_FID	= @realStokKart_FID,
    							ISLEMKODU		= @realIslemKodu,
    							Depolar_FID		= @realDepolar_FID,
    							LOKASYON		= @realLOKASYON
    							--GirenAdet		= (CASE WHEN @faturaGirenMiktar > 0 THEN Adedi ELSE NULL END),
    							--CikanAdet		= (CASE WHEN @faturaCikanMiktar > 0 THEN Adedi ELSE NULL END)
    				WHERE (StokFisiDT_FID = @insertedStokFisiDT_FID) AND (LotHareket_ID = @InsertedLotHareket_ID)
    	END
    
    	SET Context_Info 0x44444;
    
    
    	if @deletedLot_FID <> @insertedLot_FID
    	BEGIN
    		if @faturaGirenMiktar > 0
    		BEGIN
    			UPDATE LOT SET ToplamGirenAdet = COALESCE(ToplamGirenAdet, 0) - (COALESCE(@deletedAdedi, 0) * COALESCE(@deletedrefcarp, 1)) WHERE Lot_ID = @deletedLot_FID;
    			UPDATE LOT SET ToplamGirenAdet = COALESCE(ToplamGirenAdet, 0) + (COALESCE(@insertedAdedi, 0) * COALESCE(@insertedrefcarp, 1)) WHERE Lot_ID = @insertedLot_FID;
    		END
    		else if @faturaCikanMiktar > 0
    		BEGIN
    			UPDATE LOT SET ToplamCikanAdet = COALESCE(ToplamCikanAdet, 0) - (COALESCE(@deletedAdedi, 0) * COALESCE(@deletedrefcarp, 1)) WHERE Lot_ID = @deletedLot_FID;
    			UPDATE LOT SET ToplamCikanAdet = COALESCE(ToplamCikanAdet, 0) + (COALESCE(@insertedAdedi, 0) * COALESCE(@insertedrefcarp, 1)) WHERE Lot_ID = @insertedLot_FID;
    		END
    
    	END
    	ELSE IF @deletedLot_FID = @insertedLot_FID
    	BEGIN
    		if @faturaGirenMiktar > 0
    			UPDATE LOT SET ToplamGirenAdet = COALESCE(ToplamGirenAdet, 0) - (COALESCE(@deletedAdedi, 0) * COALESCE(@deletedrefcarp, 1)) + (COALESCE(@insertedAdedi, 0) * COALESCE(@insertedrefcarp, 1))
    				WHERE Lot_ID = @insertedLot_FID;
    		else if @faturaCikanMiktar > 0
    			UPDATE LOT SET ToplamCikanAdet = COALESCE(ToplamCikanAdet, 0) - (COALESCE(@deletedAdedi, 0) * COALESCE(@deletedrefcarp, 1)) + (COALESCE(@insertedAdedi, 0) * COALESCE(@insertedrefcarp, 1))
    				WHERE Lot_ID = @insertedLot_FID;
    	END;
    
    END;
    
    if @insertedSprLotHareket_FID is not NULL
    begin
    
    UPDATE SPRLOTHAREKET SET KarsilananMiktar = (SELECT COALESCE(SUM(Adedi),0) FROM LOTHAREKET WHERE Fatura_FID = @insertedFatura_FID)
    	WHERE SprLotHareket_ID = @insertedSprLotHareket_FID;
    
    end;
    
    
    SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_LOTHAREKET_After_Update.md`</small>
