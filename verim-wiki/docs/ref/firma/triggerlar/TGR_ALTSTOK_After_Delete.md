# TGR_ALTSTOK_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant hareketi silinince bağlı sipariş/depo talep varyant satırlarının karşılanan miktarını geri alır.

## Trigger bilgisi

- **Tablo:** [ALTSTOK](../tablolar/ALTSTOK.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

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
| eTic·DBMob | eticaret | A | 2026-04-07 09:02:53 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 3b40bbb9eb)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_ALTSTOK_After_Delete]
       ON  [dbo].[ALTSTOK]
       after DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    DECLARE @deletedAltStok_ID			int,
    		@deletedAltStokSiparis_FID	int,
    		@deletedMiktari				INT,
    		@deletedStokKart_FID		int,
    		@deletedBoyut1_FID			int,
    		@deletedBoyut2_FID			int,
    		@deletedAltStokDepoTalep_FID int,
    		@deletedREFCARP				decimal(18,6);
    
    SELECT  @deletedAltStok_ID			= AltStok_ID,
    		@deletedAltStokSiparis_FID	= AltStokSiparis_FID,
    		@deletedMiktari				= COALESCE(MIKTARI, 0),
    		@deletedBoyut1_FID			= COALESCE(Boyut1_FID, 0),
    		@deletedBoyut2_FID			= COALESCE(Boyut2_FID, 0),
    		@deletedStokKart_FID		= StokKart_FID,
    		@deletedREFCARP				= COALESCE(REFCARP, 0),
    		@deletedAltStokDepoTalep_FID = AltStokDepoTalep_FID
    	FROM deleted;
    
    -- IF COALESCE(@deletedAltStokSiparis_FID,0) <> 0
    -- 	UPDATE dbo.ALTSTOKSIPARIS SET KARSILANAN = COALESCE(KARSILANAN,0) - COALESCE(@deletedMiktari, 0)
    -- 		WHERE AltStokSiparis_ID = @deletedAltStokSiparis_FID
    
    
    IF COALESCE(@deletedAltStokSiparis_FID,0) <> 0
    		UPDATE dbo.ALTSTOKSIPARIS
    		SET KARSILANAN = ((COALESCE(KARSILANAN,0) * COALESCE(REFCARP,0)) - (@deletedMiktari * @deletedREFCARP)) / COALESCE(REFCARP,0)
    			WHERE (AltStokSiparis_ID = @deletedAltStokSiparis_FID)
    				AND (Boyut1_FID = @deletedBoyut1_FID)
    				AND (Boyut2_FID = @deletedBoyut2_FID);
    
    IF COALESCE(@deletedAltStokDepoTalep_FID,0) <> 0
    		UPDATE dbo.ALTSTOKDEPOTALEP
    		SET KARSILANAN = ((COALESCE(KARSILANAN,0) * COALESCE(REFCARP,0)) - (@deletedMiktari * @deletedREFCARP)) / COALESCE(REFCARP,0)
    			WHERE (AltStokDepoTalep_ID = @deletedAltStokDepoTalep_FID)
    			  AND (Boyut1_FID = @deletedBoyut1_FID)
    			  AND (Boyut2_FID = @deletedBoyut2_FID);
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOK_After_Delete.md`</small>
