# TGR_LOTHAREKET_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lot hareketi silinince LOT toplamlarını ve sipariş lot karşılanan miktarını düşer.

## Trigger bilgisi

- **Tablo:** [LOTHAREKET](../tablolar/LOTHAREKET.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [LOT](../tablolar/LOT.md) — kolonlar: `ToplamCikanAdet, ToplamGirenAdet`
- [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md) — kolonlar: `KarsilananMiktar`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, FaturaDT_ID, GIRENMIKTAR, TMP_Serino`
- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `Adedi, Fatura_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, StokFisiDT_ID, TMP_Serino`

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
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 77dc720f99)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_LOTHAREKET_After_Delete]
       ON  [dbo].[LOTHAREKET]
       After DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @deletedLotHareket_ID	int,
    		@deletedStokKart_FID	int,
    		@deletedStokFisi_FID	int,
    		@deletedStokFisiDT_FID	int,
    		@deletedTMP_ID			int,
    		@deletedIrsaliye_FID	int,
    		@deletedFatura_FID		int,
    		@deletedFaturaDT_FID	int,
    		@deletedAdedi			decimal(18, 6),
    		@realFaturaDT_FID		int,
    		@realFatura_FID			int,
    		@realIrsaliye_FID		int,
    		@realStokFisi_FID		int,
    		@realStokFisiDT_FID		int,
    		@realDepolar_FID		int,
    		@realLOKASYON			varchar(20),
    		@realIslemKodu			varchar(25),
    		@faturaGirenMiktar		decimal(18,6),
    		@faturaCikanMiktar		decimal(18,6),
    		@deletedLot_FID			int,
    		@deletedSprLotHareket_FID	int;
    
    SELECT  @deletedLotHareket_ID	= LotHareket_ID,
    		@deletedStokKart_FID	= StokKart_FID,
    		@deletedIrsaliye_FID	= Irsaliye_FID,
    		@deletedFatura_FID		= Fatura_FID,
    		@deletedFaturaDT_FID	= FaturaDT_FID,
    		@deletedStokFisi_FID	= StokFisi_FID,
    		@deletedStokFisiDT_FID = StokFisiDT_FID,
    		@deletedStokKart_FID	= StokKart_FID,
    		@deletedAdedi			= Adedi,
    		@deletedLot_FID			= Lot_FID,
    		@deletedSprLotHareket_FID = SprLotHareket_FID
    	FROM DELETED;
    
    IF COALESCE(@deletedFaturaDT_FID, 0) < 0
    BEGIN
    	SELECT	@faturaGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    			@faturaCikanMiktar	= COALESCE(CIKANMIKTAR, 0)
    		FROM dbo.FATURADT
    		WHERE TMP_Serino = @deletedFaturaDT_FID;
    
    END
    ELSE IF COALESCE(@deletedFaturaDT_FID, 0) > 0
    BEGIN
    	SELECT	@faturaGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    			@faturaCikanMiktar	= COALESCE(CIKANMIKTAR, 0)
    		FROM dbo.FATURADT
    		WHERE FaturaDT_ID = @deletedFaturaDT_FID;
    
    END
    ELSE IF COALESCE(@deletedStokFisiDT_FID, 0) < 0
    BEGIN
    	SELECT	@faturaGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    			@faturaCikanMiktar	= COALESCE(CIKANMIKTAR, 0)
    		FROM dbo.STOKFISIDT
    		WHERE TMP_Serino = @deletedStokFisiDT_FID;
    END
    ELSE IF COALESCE(@deletedStokFisiDT_FID, 0) > 0
    BEGIN
    	SELECT	@faturaGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    			@faturaCikanMiktar	= COALESCE(CIKANMIKTAR, 0)
    		FROM dbo.STOKFISIDT
    		WHERE StokFisiDT_ID = @deletedStokFisiDT_FID;
    END
    
    if @faturaGirenMiktar > 0
    	UPDATE LOT SET ToplamGirenAdet = COALESCE(ToplamGirenAdet, 0) - COALESCE(@deletedAdedi, 0) WHERE Lot_ID = @deletedLot_FID;
    else if @faturaCikanMiktar > 0
    	UPDATE LOT SET ToplamCikanAdet = COALESCE(ToplamCikanAdet, 0) - COALESCE(@deletedAdedi, 0) WHERE Lot_ID = @deletedLot_FID;
    
    if @deletedSprLotHareket_FID is not NULL
    begin
    
    UPDATE SPRLOTHAREKET SET KarsilananMiktar = (SELECT COALESCE(SUM(Adedi),0) FROM LOTHAREKET WHERE Fatura_FID = @deletedFatura_FID)
    	WHERE SprLotHareket_ID = @deletedSprLotHareket_FID;
    
    end;
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_LOTHAREKET_After_Delete.md`</small>
