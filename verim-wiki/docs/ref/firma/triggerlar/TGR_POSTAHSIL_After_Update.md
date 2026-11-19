# TGR_POSTAHSIL_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> POS tahsilatı değişince cari ve taksit farklarını uygular.

## Trigger bilgisi

- **Tablo:** [POSTAHSIL](../tablolar/POSTAHSIL.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC, TLALACAK, TLBORC`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `Upt_Flg`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `FISEAITTOPLAM, KALAN_ALACAK, KALAN_BORC`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash cdf2ec42dc)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_POSTAHSIL_After_Update]
       ON  [dbo].[POSTAHSIL]
       after UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT ON;
    
    	DECLARE @insertedIslemKodu			  varchar(25),
    			@islemKodu					  varchar(25),
    			@insertedKarsiBankaIslem_FID  int,
    			@newBankaIslem_ID			  int,
    			@insertedTMP_Virman			  int,
    			@insertedAlacak				  DECIMAL(18,6),
    			@insertedBorc				  DECIMAL(18,6),
    			@insertedMasraf				  DECIMAL(18,6),
    			@deletedAlacak				  DECIMAL(18,6),
    			@deletedBorc				  DECIMAL(18,6),
    			@moneyTemp					  DECIMAL(18,6),
    			@moneyTemp2					  DECIMAL(18,6),
    			@moneyTemp3					  DECIMAL(18,6),
    			@moneyTemp4					  DECIMAL(18,6),
    			@insertedDovizAlacak		  DECIMAL(18,6),
    			@insertedDovizBorc			  DECIMAL(18,6),
    			@deletedDovizAlacak			  DECIMAL(18,6),
    			@deletedDovizBorc			  DECIMAL(18,6),
    			@insertedTLAlacak			  DECIMAL(18,6),
    			@insertedTLBorc				  DECIMAL(18,6),
    			@deletedTLAlacak			  DECIMAL(18,6),
    			@deletedTLBorc			      DECIMAL(18,6),
    			@insertedCariKart_FID		  int,
    			@deletedCariKart_FID		  int,
    			@insertedKarsiBankaParaBirimi varchar(5),
    			@insertedParaBirimi			  varchar(5),
    			@insertedPosTahsil_ID		  int,
    			@insertedUpt_Flg			  int,
    			@deletedUpt_Flg				  int,
    			@insertedTaksitPlani_FID	  int,
    			@deletedTaksitPlani_FID		  int,
    			@insertedTaksitPlaniDT_FID	  int,
    			@deletedTaksitPlaniDT_FID	  int,
    			@insertedKrediCariKart_FID	  int,
    			@deletedKrediCariKart_FID	  int;
    
    	SELECT  @insertedUpt_Flg		= Upt_Flg,
    			@insertedIslemKodu		= IslemKodu,
    			@insertedBorc			= coalesce(BORC, 0),
    			@insertedAlacak			= coalesce(ALACAK, 0),
    			@insertedParaBirimi		= PARABIRIMI,
    			@insertedDovizBorc		= coalesce(DOVIZBORC, 0),
    			@insertedDovizAlacak	= coalesce(DOVIZALACAK, 0),
    			@insertedTLBorc			= coalesce(TLBORC, 0),
    			@insertedTLAlacak		= coalesce(TLALACAK, 0),
    			@insertedCariKart_FID	= CariKart_FID,
    			@insertedPosTahsil_ID	= PosTahsil_ID
    		FROM inserted
    
    	SELECT  @deletedUpt_Flg			= Upt_Flg,
    			@deletedBorc			= coalesce(BORC, 0),
    			@deletedAlacak			= coalesce(ALACAK, 0),
    			@deletedDovizBorc		= coalesce(DOVIZBORC, 0),
    			@deletedDovizAlacak		= coalesce(DOVIZALACAK, 0),
    			@deletedTLBorc			= coalesce(TLBORC, 0),
    			@deletedTLAlacak		= coalesce(TLALACAK, 0),
    			@deletedCariKart_FID	= CariKart_FID,
    			@insertedTaksitPlani_FID	 = TaksitPlani_FID,
    			@insertedTaksitPlaniDT_FID	 = TaksitPlaniDT_FID,
    			@insertedKrediCariKart_FID	 = KrediCariKart_FID
    		FROM deleted
    
    	if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    	begin
    		SET Context_Info 0x55555; UPDATE POSTAHSIL SET Upt_Flg = 1 WHERE (PosTahsil_ID = @insertedPosTahsil_ID); SET Context_Info 0x44444;
    	end
    	else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    	begin
    		SET Context_Info 0x55555; UPDATE POSTAHSIL SET Upt_Flg = 2 WHERE (PosTahsil_ID = @insertedPosTahsil_ID); SET Context_Info 0x44444;
    	end
    
    
    IF (@insertedCariKart_FID <> @deletedCariKart_FID) or (@insertedKrediCariKart_FID <> @deletedKrediCariKart_FID)
    	BEGIN
    
    		IF (@insertedTaksitPlani_FID IS NOT NULL) or (@insertedKrediCariKart_FID IS NOT NULL)
    		BEGIN
    			IF (@insertedDovizBorc > 0)
    				UPDATE CARIKART SET KREDIALACAK	= coalesce(KREDIALACAK, 0)	- coalesce(@deletedDovizBorc, 0)
    					WHERE CARIKART.CariKart_ID = @deletedKrediCariKart_FID
    			ELSE
    			IF (@insertedDovizAlacak > 0)
    				UPDATE CARIKART SET KREDIBORC	= coalesce(KREDIBORC, 0)	- coalesce(@deletedDovizAlacak, 0)
    					WHERE CARIKART.CariKart_ID = @deletedKrediCariKart_FID;
    
    			--// Yeni cari kartın kredi bakiyelerini günceller
    			IF (@insertedDovizBorc > 0)
    				UPDATE CARIKART SET KREDIALACAK	= coalesce(KREDIALACAK, 0)	+ coalesce(@insertedDovizBorc, 0)
    					WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID
    			ELSE
    			IF (@insertedDovizAlacak > 0)
    				UPDATE CARIKART SET KREDIBORC	= coalesce(KREDIBORC, 0)	+ coalesce(@insertedDovizAlacak, 0)
    					WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID;
    
    			EXEC DBO.SP$BakimTaksitToplamlariWithID @insertedKrediCariKart_FID;
    			EXEC DBO.SP$BakimTaksitToplamlariWithID @deletedKrediCariKart_FID;
    		END
    		ELSE
    		IF (@insertedCariKart_FID IS NOT NULL)
    		BEGIN
    			UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizAlacak, 0),
    								ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizBorc, 0),
    								TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLAlacak, 0),
    								TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLBorc, 0)
    			WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    
    			UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizAlacak, 0),
    								ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizBorc, 0),
    								TLBORC	= coalesce(TLBORC, 0)		+ coalesce(@insertedTLAlacak, 0),
    								TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLBorc, 0)
    			WHERE CARIKART.CariKart_ID = @insertedCariKart_FID;
    		END
    	END
    	ELSE IF (@insertedDovizAlacak <> @deletedDovizAlacak) or (@insertedDovizBorc <> @deletedDovizBorc)
    	BEGIN
    
    		IF (@insertedTaksitPlani_FID IS NOT NULL) or (@insertedKrediCariKart_FID IS NOT NULL)
    		BEGIN
    			IF (@insertedDovizBorc > 0)
    			BEGIN
    				UPDATE CARIKART SET KREDIALACAK	= coalesce(KREDIALACAK, 0)	+ coalesce(@insertedDovizBorc, 0) - coalesce(@deletedDovizBorc, 0)
    					WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID
    
    				IF @insertedTaksitPlaniDT_FID IS NOT NULL
    					UPDATE TAKSITPLANIDT SET  FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0) + coalesce(@insertedDovizBorc, 0) - coalesce(@deletedDovizBorc, 0),
    											  KALAN_BORC  = coalesce(KALAN_BORC, 0)	 + coalesce(@deletedDovizBorc, 0)  - coalesce(@insertedDovizBorc, 0)
    					WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @insertedTaksitPlaniDT_FID
    			END
    			ELSE
    			IF (@insertedDovizAlacak > 0)
    			BEGIN
    				UPDATE CARIKART SET KREDIBORC	= coalesce(KREDIBORC, 0)	+ coalesce(@insertedDovizAlacak, 0) - coalesce(@deletedDovizAlacak, 0)
    					WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID
    
    				IF @insertedTaksitPlaniDT_FID IS NOT NULL
    				UPDATE TAKSITPLANIDT SET  FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0) + coalesce(@insertedDovizAlacak, 0) - coalesce(@deletedDovizAlacak, 0),
    										  KALAN_ALACAK  = coalesce(KALAN_ALACAK, 0)	 + coalesce(@deletedDovizAlacak, 0)  - coalesce(@insertedDovizAlacak, 0)
    				WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @insertedTaksitPlaniDT_FID
    			END
    
    			EXEC DBO.SP$BakimTaksitToplamlariWithID @insertedKrediCariKart_FID;
    		END
    		ELSE IF (@insertedCariKart_FID IS NOT NULL)
    		BEGIN
    			UPDATE CARIKART SET BORC		= coalesce(BORC, 0)		+ coalesce(@insertedDovizAlacak, 0) - coalesce(@deletedDovizAlacak, 0),
    								ALACAK		= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizBorc, 0)	- coalesce(@deletedDovizBorc, 0),
    								TLBORC		= coalesce(TLBORC, 0)		+ coalesce(@insertedTLAlacak, 0) - coalesce(@deletedTLAlacak, 0),
    								TLALACAK		= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLBorc, 0)	- coalesce(@deletedTLBorc, 0)
    			WHERE CARIKART.CariKart_ID = @insertedCariKart_FID;
    		END
    
    	END
    
    
    
    		SET NOCOUNT OFF;
    	END
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_POSTAHSIL_After_Update.md`</small>
