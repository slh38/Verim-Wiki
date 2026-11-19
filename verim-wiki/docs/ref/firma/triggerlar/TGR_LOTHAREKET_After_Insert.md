# TGR_LOTHAREKET_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lot hareketinin geçici (negatif) ya da gerçek FaturaDT/StokFisiDT ID'sinden fatura, irsaliye, depo, lokasyon, işlem kodunu doldurur; LOT.ToplamGirenAdet/ToplamCikanAdet artırır; SPRLOTHAREKET.KarsilananMiktar yazar. @insertedrefcarp hiç atanmadığı için birim çarpanı her zaman 1 kabul edilir.

## Trigger bilgisi

- **Tablo:** [LOTHAREKET](../tablolar/LOTHAREKET.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [LOT](../tablolar/LOT.md) — kolonlar: `ToplamCikanAdet, ToplamGirenAdet`
- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `Depolar_FID, FaturaDT_FID, Fatura_FID, ISLEMKODU, Irsaliye_FID, LOKASYON, StokFisiDT_FID, StokFisi_FID, StokKart_FID`
- [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md) — kolonlar: `KarsilananMiktar`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, FaturaDT_ID, Fatura_FID, GIRENMIKTAR, ISLEMKODU, Irsaliye_FID, LOKASYON, StokKart_FID, TMP_Serino`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, ISLEMKODU, LOKASYON, StokFisiDT_ID, StokFisi_FID, StokKart_FID, TMP_Serino`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8eceb84932)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_LOTHAREKET_After_Insert]
       ON  [dbo].[LOTHAREKET]
       After INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @InsertedLotHareket_ID	int,
    		@insertedStokKart_FID	int,
    		@insertedStokFisi_FID	int,
    		@insertedStokFisiDT_FID int,
    		@insertedTMP_ID			int,
    		@insertedIrsaliye_FID	int,
    		@insertedFatura_FID		int,
    		@insertedFaturaDT_FID	int,
    		@realFaturaDT_FID		int,
    		@realFatura_FID			int,
    		@realIrsaliye_FID		int,
    		@realStokFisi_FID		int,
    		@realStokFisiDT_FID		int,
    		@realDepolar_FID		int,
    		@realStokKart_FID		int,
    		@realLOKASYON			varchar(20),
    		@realIslemKodu			varchar(25),
    		@faturaGirenMiktar		decimal(18, 6),
    		@faturaCikanMiktar		decimal(18, 6),
    		@insertedAdedi			decimal(18, 6),
    		@insertedLot_FID		int,
    		@insertedSprLotHareket_FID int,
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
    		@insertedLotHareket_FID = LotHareket_FID
    	FROM INSERTED
    
    
    SET Context_Info 0x55555;
    
    IF COALESCE(@insertedLotHareket_FID, 0) = 0
    IF COALESCE(@insertedFaturaDT_FID, 0) < 0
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
    		WHERE TMP_Serino = @insertedFaturaDT_FID;
    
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
    ELSE IF COALESCE(@insertedFaturaDT_FID, 0) > 0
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
    ELSE IF COALESCE(@insertedStokFisiDT_FID, 0) < 0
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
    		WHERE TMP_Serino = @insertedStokFisiDT_FID;
    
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
    
    if @faturaGirenMiktar > 0
    	UPDATE LOT SET ToplamGirenAdet = COALESCE(ToplamGirenAdet, 0) + (COALESCE(@insertedAdedi, 0) * Coalesce(@insertedrefcarp ,1)) WHERE Lot_ID = @insertedLot_FID;
    else if @faturaCikanMiktar > 0
    	UPDATE LOT SET ToplamCikanAdet = COALESCE(ToplamCikanAdet, 0) + (COALESCE(@insertedAdedi, 0) * Coalesce(@insertedrefcarp ,1)) WHERE Lot_ID = @insertedLot_FID;
    
    
    if @insertedSprLotHareket_FID is not NULL
    begin
    
    UPDATE SPRLOTHAREKET SET KarsilananMiktar = (SELECT COALESCE(SUM(Adedi),0) FROM LOTHAREKET WHERE Fatura_FID = @insertedFatura_FID)
    	WHERE SprLotHareket_ID = @insertedSprLotHareket_FID;
    
    end;
    
    SET Context_Info 0x44444;
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_LOTHAREKET_After_Insert.md`</small>
