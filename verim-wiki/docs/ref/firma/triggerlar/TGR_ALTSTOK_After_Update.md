# TGR_ALTSTOK_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant miktarı değişince sipariş/depo talep karşılamalarını ve kendi GIREN/CIKAN miktarlarını yeniden hesaplar.

## Trigger bilgisi

- **Tablo:** [ALTSTOK](../tablolar/ALTSTOK.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BIRIMI, CIKANMIKTAR, GIRENMIKTAR, REFCARP`
- [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md) — kolonlar: `KARSILANAN`
- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `KARSILANAN`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-04-06 23:29:20 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-03-24 13:34:36 |
| eTic·Adım | eticaret | A | 2026-03-23 15:24:40 |
| eTic·DBMob | eticaret | A | 2026-04-07 09:02:52 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a4be65a2c7)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_ALTSTOK_After_Update]
       ON  [dbo].[ALTSTOK]
       after UPDATE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @updatedAltStok_ID			int,
    		@updatedKarsiAltStok_FID	int,
    		@deletedAltStokSiparis_FID	int,
    		@deletedMiktari				int,
    		@insertedMiktari			int,
    		@insertedBoyut1_FID			int,
    		@insertedBoyut2_FID			int,
    		@insertedStokKart_FID		int,
    		@deletedAltStokDepoTalep_FID int,
    		@insertedBIRIMI				varchar(10),
    		@insertedREFCARP			decimal(18,6),
    		@deletedREFCARP				decimal(18,6),
    		@insertedGirenMiktar		decimal(18,6),
    		@insertedCikanMiktar		decimal(18,6),
    		@insertedGC_Tipi			smallint;
    
    SELECT  @deletedAltStokSiparis_FID	= COALESCE(AltStokSiparis_FID, 0),
    		@deletedMiktari				= COALESCE(MIKTARI, 0),
    		@deletedREFCARP				= COALESCE(REFCARP, 0),
    		@deletedAltStokDepoTalep_FID = COALESCE(AltStokDepoTalep_FID, 0)
    	FROM DELETED
    
    SELECT  @updatedAltStok_ID			= COALESCE(AltStok_ID, 0),
    		@updatedKarsiAltStok_FID	= COALESCE(KarsiAltStok_FID, 0),
    		@insertedMiktari			= COALESCE(MIKTARI, 0),
    		@insertedBoyut1_FID			= COALESCE(Boyut1_FID, 0),
    		@insertedBoyut2_FID			= COALESCE(Boyut2_FID, 0),
    		@insertedStokKart_FID		= COALESCE(StokKart_FID, 0),
    		@insertedREFCARP			= COALESCE(REFCARP, 0),
    		@insertedBIRIMI				= BIRIMI,
    		@insertedGirenMiktar		= COALESCE(GIRENMIKTAR, 0),
    		@insertedCikanMiktar		= COALESCE(CIKANMIKTAR, 0),
    		@insertedGC_Tipi			= COALESCE(GC_Tipi, 0)
    	FROM inserted
    
    IF ( COALESCE(@insertedMiktari, 0) <> COALESCE(@deletedMiktari, 0) ) OR ( COALESCE(@insertedREFCARP, 0) <> COALESCE(@deletedREFCARP, 0) )
    BEGIN
    
    	IF COALESCE(@deletedAltStokSiparis_FID,0) <> 0
    		UPDATE dbo.ALTSTOKSIPARIS
    		SET KARSILANAN = ( (COALESCE(KARSILANAN,0) * COALESCE(REFCARP,0)) - (@deletedMiktari * @deletedREFCARP) + (@insertedMiktari * @insertedREFCARP) ) / COALESCE(REFCARP,0)
    			WHERE (AltStokSiparis_ID = @deletedAltStokSiparis_FID)
    			  AND (Boyut1_FID = @insertedBoyut1_FID)
    			  AND (Boyut2_FID = @insertedBoyut2_FID);
    
    	IF COALESCE(@deletedAltStokDepoTalep_FID,0) <> 0
    		UPDATE dbo.ALTSTOKDEPOTALEP
    		SET KARSILANAN = ( (COALESCE(KARSILANAN,0) * COALESCE(REFCARP,0)) - (@deletedMiktari * @deletedREFCARP) + (@insertedMiktari * @insertedREFCARP) ) / COALESCE(REFCARP,0)
    			WHERE (AltStokDepoTalep_ID = @deletedAltStokDepoTalep_FID)
    			  AND (Boyut1_FID = @insertedBoyut1_FID)
    			  AND (Boyut2_FID = @insertedBoyut2_FID);
    
    	UPDATE ALTSTOK SET  GIRENMIKTAR		= (case when (@insertedGC_Tipi  = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    						CIKANMIKTAR		= (case when (@insertedGC_Tipi  = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end)
    			WHERE (AltStok_ID = @updatedAltStok_ID);
    
    	UPDATE ALTSTOK SET  CIKANMIKTAR		= (case when (@insertedGC_Tipi  = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    						GIRENMIKTAR		= (case when (@insertedGC_Tipi  = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    						BIRIMI			= @insertedBIRIMI,
    						REFCARP			= @insertedREFCARP
    			WHERE (KarsiAltStok_FID = @updatedAltStok_ID);
    END;
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOK_After_Update.md`</small>
