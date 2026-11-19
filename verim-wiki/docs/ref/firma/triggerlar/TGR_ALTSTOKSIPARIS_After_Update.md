# TGR_ALTSTOKSIPARIS_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Varyant sipariş satırı değişince kalan/bekleyen miktarları günceller.

## Trigger bilgisi

- **Tablo:** [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, KARSILANAN`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 92f4debf98)"

    ````sql
    
    CREATE TRIGGER [TGR_ALTSTOKSIPARIS_After_Update]
       ON  [dbo].[ALTSTOKSIPARIS]
       after UPDATE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @insertedAltStokSiparis_ID	INT,
    		@insertedStokKart_FID		INT,
    		@satirDurumKodu				VARCHAR(25),
    		@insertedMiktari			DECIMAL(18,6),
    		@deletedMiktari				DECIMAL(18,6),
    		@insertedREFCARP			DECIMAL(18,6),
    		@deletedREFCARP				DECIMAL(18,6),
    		@insertedIsSiparisIptal		BIT,
    		@deletedIsSiparisIptal		BIT,
    		@insertedBoyut1_FID			int,
    		@insertedBoyut2_FID			int,
    		@insertedGC_Tipi			smallint;
    
    SELECT  @insertedAltStokSiparis_ID	= AltStokSiparis_ID,
    		@insertedStokKart_FID		= StokKart_FID,
    		@insertedBoyut1_FID			= Boyut1_FID,
    		@insertedBoyut2_FID			= Boyut2_FID,
    		@insertedMiktari			= COALESCE(MIKTARI, 0),
    		@insertedREFCARP			= COALESCE(REFCARP, 0),
    		@insertedGC_Tipi			= GC_Tipi
    	FROM inserted
    
    SELECT  @deletedMiktari				= COALESCE(MIKTARI, 0),
    		@deletedREFCARP				= COALESCE(REFCARP, 0)
    	FROM deleted;
    
    IF ( @insertedMiktari <> @deletedMiktari ) OR ( @insertedREFCARP <> @deletedREFCARP )
    	UPDATE dbo.ALTSTOKSIPARIS SET KARSILANAN	= (COALESCE(KARSILANAN,0) * @deletedREFCARP) / @insertedREFCARP,
    								  GIRENMIKTAR	= (case when (@insertedGC_Tipi = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedREFCARP,(0)) else NULL end),
    								  CIKANMIKTAR	= (case when (@insertedGC_Tipi = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedREFCARP,(0)) else NULL end)
    				WHERE (AltStokSiparis_ID = @insertedAltStokSiparis_ID)
    				  AND (Boyut1_FID = @insertedBoyut1_FID)
    				  AND (Boyut2_FID = @insertedBoyut2_FID)
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOKSIPARIS_After_Update.md`</small>
