# TGR_ASORTIDT_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Asorti satırındaki negatif geçici Asorti_FID'yi gerçek ID'ye çevirir, şablon bağını doldurur.

## Trigger bilgisi

- **Tablo:** [ASORTIDT](../tablolar/ASORTIDT.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ASORTIDT](../tablolar/ASORTIDT.md) — kolonlar: `AltStokSablonu_FID, Asorti_FID`

## Okuduğu tablolar / view'lar

- [ASORTI](../tablolar/ASORTI.md) — kolonlar: `AltStokSablonu_FID, Asorti_ID, TMP_Serino`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 732c8004d7)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER dbo.[TGR_ASORTIDT_After_Insert]
       ON  [dbo].[ASORTIDT]
       after INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    DECLARE @insertedTMP_ID				int,
    		@insertedAltStokSablonu_FID	int,
    		@TMP_Serino					int,
    		@realAsorti_ID				int,
    		@insertedAsorti_FID			int,
    		@realAltStokSablonu_FID		int;
    
    SELECT  @insertedAsorti_FID			= COALESCE(Asorti_FID, 0),
    		@insertedAltStokSablonu_FID = COALESCE(AltStokSablonu_FID, 0)
    	FROM inserted;
    
    
    IF @insertedAsorti_FID < 0
    BEGIN
    	SELECT @realAsorti_ID			= Asorti_ID,
    		   @realAltStokSablonu_FID	= AltStokSablonu_FID
    		FROM dbo.ASORTI
    		WHERE TMP_Serino = @insertedAsorti_FID;
    
    	UPDATE ASORTIDT SET Asorti_FID			= @realAsorti_ID,
    						AltStokSablonu_FID	= @realAltStokSablonu_FID
    		WHERE Asorti_FID = @insertedAsorti_FID;
    END
    ELSE IF (@insertedAsorti_FID > 0) AND (@insertedAltStokSablonu_FID = 0)
    BEGIN
    	SELECT @realAsorti_ID			= Asorti_ID,
    		   @realAltStokSablonu_FID	= AltStokSablonu_FID
    		FROM dbo.ASORTI
    		WHERE Asorti_ID = @insertedAsorti_FID;
    
    	UPDATE ASORTIDT SET AltStokSablonu_FID	= @realAltStokSablonu_FID
    		WHERE Asorti_FID = @insertedAsorti_FID;
    END;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ASORTIDT_After_Insert.md`</small>
