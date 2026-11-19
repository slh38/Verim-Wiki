# TGR_SPRLOTHAREKET_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Sipariş lot satırı silinince ilgili toplamları düzeltir.

## Trigger bilgisi

- **Tablo:** [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md)

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c7f599f6b0)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER [TGR_SPRLOTHAREKET_After_Delete]
       ON  dbo.SPRLOTHAREKET
       After DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @DeletedSprLotHareket_ID	int,
    		@DeletedStokKart_FID	int,
    		@DeletedStokFisi_FID	int,
    		@DeletedStokFisiDT_FID	int,
    		@DeletedTMP_ID			int,
    		@DeletedIrsaliye_FID	int,
    		@DeletedSiparis_FID		int,
    		@DeletedSiparisDT_FID	int,
    		@realSiparisDT_FID		int,
    		@realSiparis_FID		int,
    		@realIrsaliye_FID		int,
    		@realStokFisi_FID		int,
    		@realStokFisiDT_FID		int,
    		@realDepolar_FID		int,
    		@realStokKart_FID		int,
    		@realLOKASYON			varchar(20),
    		@realIslemKodu			varchar(25),
    		@siparisGirenMiktar		decimal(18,6),
    		@siparisCikanMiktar		decimal(18,6),
    		@DeletedAdedi			int,
    		@DeletedLot_FID			int;
    
    SELECT  @DeletedSprLotHareket_ID	= SprLotHareket_ID,
    		@DeletedStokKart_FID	= StokKart_FID,
    		@DeletedSiparis_FID		= Siparis_FID,
    		@DeletedSiparisDT_FID	= SiparisDT_FID,
    		@DeletedStokKart_FID	= StokKart_FID,
    		@DeletedAdedi			= Adedi,
    		@DeletedLot_FID			= Lot_FID
    	FROM DELETED
    
    IF COALESCE(@deletedSiparisDT_FID, 0) < 0
    BEGIN
    	SELECT	@siparisGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    			@siparisCikanMiktar	= COALESCE(CIKANMIKTAR, 0)
    		FROM dbo.SiparisDT
    		WHERE TMP_Serino = @deletedSiparisDT_FID;
    
    END
    ELSE IF COALESCE(@deletedSiparisDT_FID, 0) > 0
    BEGIN
    	SELECT	@siparisGirenMiktar	= COALESCE(GIRENMIKTAR, 0),
    			@siparisCikanMiktar	= COALESCE(CIKANMIKTAR, 0)
    		FROM dbo.siparisDT
    		WHERE SiparisDT_ID = @deletedSiparisDT_FID;
    
    END
    
    /*
    if @siparisGirenMiktar > 0
    	UPDATE LOT SET ToplamGirenAdet = COALESCE(ToplamGirenAdet, 0) - COALESCE(@deletedAdedi, 0) WHERE Lot_ID = @deletedLot_FID;
    else if @siparisCikanMiktar > 0
    	UPDATE LOT SET ToplamCikanAdet = COALESCE(ToplamCikanAdet, 0) - COALESCE(@deletedAdedi, 0) WHERE Lot_ID = @deletedLot_FID;
    */
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SPRLOTHAREKET_After_Delete.md`</small>
