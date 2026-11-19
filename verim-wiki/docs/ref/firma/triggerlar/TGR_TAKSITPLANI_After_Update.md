# TGR_TAKSITPLANI_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Taksit planı değişince cari farkını uygular.

## Trigger bilgisi

- **Tablo:** [TAKSITPLANI](../tablolar/TAKSITPLANI.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `Upt_Flg`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash f3b7ec74e8)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_TAKSITPLANI_After_Update]
       ON  [dbo].[TAKSITPLANI]
       after UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT ON;
    
    	DECLARE @insertedDovizAlacak	decimal(18,6),
    			@deletedDovizAlacak		decimal(18,6),
    			@insertedDovizBorc		decimal(18,6),
    			@deletedDovizBorc		decimal(18,6),
    			@insertedCariKart_FID	int,
    			@deletedCariKart_FID	int,
    			@insertedPesinat		int,
    			@deletedPesinat			int,
    			@insertedAnaPara		int,
    			@deletedAnaPara			int,
    			@insertedIslemKodu		varchar(25),
    			@insertedTaksitPlani_ID int,
    			@insertedUpt_Flg		int,
    			@deletedUpt_Flg			int,
    			@insertedCariKuru		decimal(18,6),
    			@deletedCariKuru		decimal(18,6),
    			@insertedToplamTutar	decimal(18,6),
    			@deletedToplamTutar		decimal(18,6);
    
    	SELECT  @insertedUpt_Flg		= Upt_Flg,
    			@insertedCariKart_FID	= CariKart_FID,
    			@insertedDovizBorc		= coalesce(BORC, 0),
    			@insertedDovizAlacak	= coalesce(ALACAK, 0),
    			@insertedPesinat		= coalesce(PESINAT, 0),
    			@insertedAnaPara		= coalesce(ANAPARA, 0),
    			@insertedIslemKodu		= ISLEMKODU,
    			@insertedTaksitPlani_ID = TaksitPlani_ID,
    			@insertedCariKuru		= coalesce(CARIKURU, 0),
    			@insertedToplamTutar	= coalesce(TOPLAMTUTAR, 0)
    		FROM inserted
    
    	SELECT	@deletedUpt_Flg			= Upt_Flg,
    			@deletedCariKart_FID	= CariKart_FID,
    			@deletedDovizBorc		= coalesce(BORC, 0),
    			@deletedDovizAlacak		= coalesce(ALACAK, 0),
    			@deletedPesinat			= coalesce(PESINAT, 0),
    			@deletedAnaPara			= coalesce(ANAPARA, 0),
    			@deletedCariKuru		= coalesce(CARIKURU, 0),
    			@deletedToplamTutar		= coalesce(TOPLAMTUTAR, 0)
    		FROM deleted
    
    
    	if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    	begin
    		SET Context_Info 0x55555; UPDATE TAKSITPLANI SET Upt_Flg = 1 WHERE (TaksitPlani_ID = @insertedTaksitPlani_ID); SET Context_Info 0x44444;
    	end
    	else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    	begin
    		SET Context_Info 0x55555; UPDATE TAKSITPLANI SET Upt_Flg = 2 WHERE (TaksitPlani_ID = @insertedTaksitPlani_ID); SET Context_Info 0x44444;
    	end
    
    
    
    	IF @insertedCariKart_FID <> @deletedCariKart_FID
    	BEGIN
    
    		IF @insertedIslemKodu = 'TK_TaksitliSatis'
    		BEGIN
    			UPDATE CARIKART SET		ALACAK	= coalesce(ALACAK, 0)		+ @insertedToplamTutar + @insertedPesinat,
    								KREDIBORC	= coalesce(KREDIBORC, 0)	+ @insertedToplamTutar + @insertedPesinat
    				WHERE CARIKART.CariKart_ID	= @insertedCariKart_FID
    
    			UPDATE CARIKART SET		ALACAK	= coalesce(ALACAK, 0)		- @deletedToplamTutar - @deletedPesinat,
    								KREDIBORC	= coalesce(KREDIBORC, 0)	- @deletedToplamTutar - @deletedPesinat
    				WHERE CARIKART.CariKart_ID	= @deletedCariKart_FID
    		END
    		ELSE
    		IF @insertedIslemKodu = 'TK_TaksitliAlis'
    		BEGIN
    			UPDATE CARIKART SET		BORC	= coalesce(BORC, 0)			+ @insertedToplamTutar + @insertedPesinat,
    								KREDIALACAK = coalesce(KREDIALACAK, 0)	+ @insertedToplamTutar + @insertedPesinat
    				WHERE CARIKART.CariKart_ID	= @insertedCariKart_FID
    
    			UPDATE CARIKART SET		BORC	= coalesce(BORC, 0)			- @deletedToplamTutar - @deletedPesinat,
    								KREDIALACAK = coalesce(KREDIALACAK, 0)	- @deletedToplamTutar - @deletedPesinat
    				WHERE CARIKART.CariKart_ID	= @deletedCariKart_FID
    		END
    
    		--UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizBorc, 0),
    		--					ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizAlacak, 0)
    		--	WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    
    		--UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizBorc, 0),
    		--					ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizAlacak, 0)
    		--	WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    	END
    	ELSE IF (@insertedDovizAlacak <> @deletedDovizAlacak) or (@insertedToplamTutar <> @deletedToplamTutar)
    	BEGIN
    		IF @insertedIslemKodu = 'TK_TaksitliSatis'
    			UPDATE CARIKART SET	ALACAK	= coalesce(ALACAK, 0)			+ @insertedToplamTutar - @deletedToplamTutar + @insertedPesinat - @deletedPesinat,
    								KREDIBORC	= coalesce(KREDIBORC, 0)	+ @insertedToplamTutar - @deletedToplamTutar + @insertedPesinat - @deletedPesinat
    				WHERE  CARIKART.CariKart_ID = @insertedCariKart_FID;
    		ELSE
    		IF @insertedIslemKodu = 'TK_TaksitliAlis'
    			UPDATE CARIKART SET	BORC	= coalesce(BORC, 0)				+ @insertedToplamTutar - @deletedToplamTutar + @insertedPesinat - @deletedPesinat,
    								KREDIALACAK = coalesce(KREDIALACAK, 0)	+ @insertedToplamTutar - @deletedToplamTutar + @insertedPesinat - @deletedPesinat
    				WHERE  CARIKART.CariKart_ID = @insertedCariKart_FID;
    
    		--UPDATE CARIKART SET	BORC	= coalesce(BORC, 0)			+ coalesce(@insertedDovizBorc, 0)	- coalesce(@deletedDovizBorc, 0),
    		--					ALACAK	= coalesce(ALACAK, 0)		+ coalesce(@insertedDovizAlacak, 0)	- coalesce(@deletedDovizAlacak, 0),
    		--				KREDIBORC	= coalesce(KREDIALACAK, 0)	+ coalesce(@insertedDovizAlacak, 0)	- coalesce(@deletedDovizAlacak, 0),
    		--				KREDIALACAK	= coalesce(KREDIBORC, 0)	+ coalesce(@insertedDovizBorc, 0)	- coalesce(@deletedDovizBorc, 0)
    		--	WHERE CARIKART.CariKart_ID = @insertedCariKart_FID;
    	END
    
    	SET NOCOUNT OFF;
    	END;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_TAKSITPLANI_After_Update.md`</small>
