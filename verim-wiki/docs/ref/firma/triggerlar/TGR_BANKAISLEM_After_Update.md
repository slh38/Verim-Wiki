# TGR_BANKAISLEM_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka işlemi değişince banka kartı, cari ve karşı kayıt farklarını uygular.

## Trigger bilgisi

- **Tablo:** [BANKAISLEM](../tablolar/BANKAISLEM.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) — kolonlar: `Alacak, Borc, TLAlacak, TLBorc, Tutar`
- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BankaKart_FID, CARIDOVIZI, CARIHESAPADI, CARIHESAPNO, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, ISLEMKURU, OZELKOD, PARABIRIMI, POSORANI, Plasiyer_FID, SAAT, SATICIADI, SERINO, TARIH, TLALACAK, TLBORC, TMP_Virman, Upt_Flg`
- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `ALACAK, BORC`
- [BANKAKREDIDT](../tablolar/BANKAKREDIDT.md) — kolonlar: `BankaIslem_FID, DurumKodu`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC, SONISLEMTRH, TLALACAK, TLBORC`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `FISEAITTOPLAM, KALAN_ALACAK, KALAN_BORC`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:51 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 9e412a5d44)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_BANKAISLEM_After_Update]
       ON  dbo.BANKAISLEM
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
    			@insertedBankaIslem_ID		  int,
    			@insertedBankaKart_FID		  int,
    			@insertedKarsiBankaIslem_FID  int,
    			@insertedBankaHesapKodu		  varchar(20),
    			@insertedBankaHesapAdi		  varchar(50),
    			@insertedBankaAdi			  varchar(20),
    			@newBankaIslem_ID			  int,
    			@insertedBankaIslem_FID		  int,
    			@insertedKarsiBankaKart_FID	  int,
    			@insertedTMP_Virman			  int,
    			@insertedAlacak				  DECIMAL(18,6),
    			@insertedBorc				  DECIMAL(18,6),
    			@insertedMasraf				  DECIMAL(18,6),
    			@deletedAlacak				  DECIMAL(18,6),
    			@deletedBorc				  DECIMAL(18,6),
    			@deletedMasraf				  DECIMAL(18,6),
    			@deletedBankaKart_FID		  DECIMAL(18,6),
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
    			@deletedTLBorc				  DECIMAL(18,6),
    			@insertedCariKart_FID		  int,
    			@deletedCariKart_FID		  int,
    			@insertedKarsiBankaParaBirimi varchar(5),
    			@insertedParaBirimi			  varchar(5),
    			@insertedUpt_Flg			  int,
    			@insertedTaksitPlani_FID	  int,
    			@deletedTaksitPlani_FID		  int,
    			@insertedTaksitPlaniDT_FID	  int,
    			@deletedTaksitPlaniDT_FID	  int,
    			@insertedKrediCariKart_FID	  int,
    			@deletedKrediCariKart_FID	  int,
    			@deletedUpt_Flg				  int,
    			@insertedBankaKrediDT_FID	  int,
    			@insertedIndMasHiz_FID		  int,
    			@deletedIndMasHiz_FID		  int;
    
    
    	SELECT  @insertedUpt_Flg			 = Upt_Flg,
    			@insertedIslemKodu			 = IslemKodu,
    			@insertedBankaIslem_ID		 = BankaIslem_ID,
    			@insertedKarsiBankaKart_FID  = KarsiBankaKart_FID,
    			@insertedBankaKart_FID		 = BankaKart_FID,
    			@insertedKarsiBankaIslem_FID = KarsiBankaIslem_FID,
    			@insertedTMP_Virman			 = TMP_Virman,
    			@insertedBorc				 = coalesce(BORC, 0),
    			@insertedAlacak				 = coalesce(ALACAK, 0),
    			@insertedMasraf				 = coalesce(MASRAF, 0),
    			@insertedParaBirimi			 = PARABIRIMI,
    			@insertedDovizBorc			 = coalesce(DOVIZBORC, 0),
    			@insertedDovizAlacak		 = coalesce(DOVIZALACAK, 0),
    			@insertedTLBorc				 = coalesce(TLBORC, 0),
    			@insertedTLAlacak		 	 = coalesce(TLALACAK, 0),
    			@insertedCariKart_FID		 = CariKart_FID,
    			@insertedTaksitPlani_FID	 = TaksitPlani_FID,
    			@insertedTaksitPlaniDT_FID	 = TaksitPlaniDT_FID,
    			@insertedKrediCariKart_FID	 = KrediCariKart_FID,
    			@insertedBankaKrediDT_FID	 = BankaKrediDT_FID,
    			@insertedIndMasHiz_FID		 = IndMasHiz_FID
    		FROM inserted
    
    	SELECT  @deletedUpt_Flg				 = Upt_Flg,
    			@deletedBankaKart_FID		 = BankaKart_FID,
    			@deletedBorc				 = coalesce(BORC, 0),
    			@deletedAlacak				 = coalesce(ALACAK, 0),
    			@deletedMasraf				 = coalesce(MASRAF, 0),
    			@deletedDovizBorc			 = coalesce(DOVIZBORC, 0),
    			@deletedDovizAlacak			 = coalesce(DOVIZALACAK, 0),
    			@deletedTLBorc				 = coalesce(TLBORC, 0),
    			@deletedTLAlacak			 = coalesce(TLALACAK, 0),
    			@deletedCariKart_FID		 = CariKart_FID,
    			@deletedTaksitPlani_FID		 = TaksitPlani_FID,
    			@insertedTaksitPlaniDT_FID	 = TaksitPlaniDT_FID,
    			@deletedKrediCariKart_FID	 = KrediCariKart_FID,
    			@deletedIndMasHiz_FID		 = IndMasHiz_FID
    		FROM deleted
    
    	if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    	begin
    		SET Context_Info 0x55555; UPDATE BANKAISLEM SET Upt_Flg = 1 WHERE (BankaIslem_ID = @insertedBankaIslem_ID); SET Context_Info 0x44444;
    	end
    	else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    	begin
    		SET Context_Info 0x55555; UPDATE BANKAISLEM SET Upt_Flg = 2 WHERE (BankaIslem_ID = @insertedBankaIslem_ID); SET Context_Info 0x44444;
    	end
    
    	SELECT  @insertedBankaHesapKodu			= BANKAKART.HESAPNO,
    			@insertedBankaHesapAdi			= BANKAKART.HESAPADI,
    			@insertedBankaAdi				= BANKAKART.BANKA,
    			@insertedKarsiBankaParaBirimi	= BANKAKART.PARABIRIMI
    		FROM BANKAKART
    		WHERE BankaKart_ID = @insertedKarsiBankaKart_FID;
    
    	IF (@insertedIslemKodu = 'BN_VirmanAlacak' or @insertedIslemKodu = 'BN_VirmanBorc') and (@insertedTMP_Virman is NOT null)
    	BEGIN
    
    		UPDATE
    			BANKAISLEM
    		SET
    			BankaKart_FID	= inserted.KarsiBankaKart_FID,
    			CariKart_FID	= inserted.CariKart_FID,
    			Plasiyer_FID	= inserted.Plasiyer_FID,
    			BANKAHESAPNO	= inserted.CARIHESAPNO,
    			BANKAHESAPADI	= inserted.CARIHESAPADI,
    			CARIHESAPNO		= inserted.BANKAHESAPNO,
    			CARIHESAPADI	= inserted.BANKAHESAPADI,
    			TARIH			= inserted.TARIH,
    			SAAT			= inserted.SAAT,
    			OZELKOD			= inserted.OZELKOD,
    			BELGENO			= inserted.BELGENO,
    			ACIKLAMA		= inserted.ACIKLAMA,
    			BORC			= inserted.DOVIZALACAK,
    			ALACAK			= inserted.DOVIZBORC,
    			TLBORC			= inserted.TLALACAK,
    			TLALACAK		= inserted.TLBORC,
    			DOVIZBORC		= inserted.DOVIZALACAK,
    			DOVIZALACAK		= inserted.DOVIZBORC,
    			PARABIRIMI		= @insertedKarsiBankaParaBirimi,
    			ISLEMKURU		= inserted.CARIKURU,
    			CARIKURU		= inserted.ISLEMKURU,
    			CARIDOVIZI		= inserted.CARIDOVIZI,
    			SERINO			= inserted.SERINO,
    			POSORANI		= inserted.POSORANI,
    			DONEMNO			= inserted.DONEMNO,
    			SATICIADI		= inserted.SATICIADI
    		FROM
    			BANKAISLEM
    		INNER JOIN
    			inserted
    		ON
    			BANKAISLEM.BankaIslem_ID = inserted.KarsiBankaIslem_FID
    
    		-- Update yapılan satırın bayrağını kaldır
    		UPDATE BANKAISLEM SET BANKAISLEM.TMP_Virman = NULL WHERE BANKAISLEM.BankaIslem_ID = @insertedBankaIslem_ID
    	END
    
    
    	--// Banka toplamlarını alır
    
    	--// Banka Kartındaki Alacak (kredi bakiyesi) alanındaki son değeri alır
    	IF @insertedBankaKart_FID <> @deletedBankaKart_FID
    	BEGIN
    		SELECT @moneyTemp = ALACAK FROM BANKAKART
    			WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID
    
    		IF coalesce(@deletedAlacak, 0) > 0
    			UPDATE BANKAKART SET ALACAK = coalesce(ALACAK, 0) - coalesce(@deletedAlacak, 0) - coalesce(@deletedMasraf, 0)
    				WHERE BANKAKART.BankaKart_ID  = @deletedBankaKart_FID
    		ELSE
    			IF coalesce(@deletedBorc, 0) > 0
    				UPDATE BANKAKART SET BORC  = coalesce(BORC, 0) - coalesce(@deletedBorc, 0), ALACAK = coalesce(ALACAK, 0) - coalesce(@deletedMasraf, 0)
    					WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID;
    
    		SELECT @moneyTemp = BORC, @moneyTemp2 = ALACAK FROM BANKAKART
    			WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID
    
    		IF coalesce(@moneyTemp, 0) < 0
    			UPDATE	BANKAKART
    				SET ALACAK = coalesce(ALACAK, 0) + ABS(@moneyTemp),
    					BORC	 = 0
    				WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID
    
    		IF coalesce(@moneyTemp2, 0) < 0
    			UPDATE	BANKAKART
    				SET BORC	 = coalesce(BORC, 0) + ABS(@moneyTemp2),
    					ALACAK = 0
    				WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID;
    
    
    		SELECT @moneyTemp = ALACAK FROM BANKAKART
    			WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID
    
    		IF coalesce(@insertedAlacak, 0) > 0
    			UPDATE BANKAKART SET ALACAK = coalesce(ALACAK, 0) + coalesce(@insertedAlacak, 0) + coalesce(@insertedMasraf, 0)
    				WHERE BANKAKART.BankaKart_ID  = @insertedBankaKart_FID
    		ELSE
    			IF coalesce(@insertedBorc, 0) > 0
    				UPDATE BANKAKART SET BORC  = coalesce(BORC, 0) + coalesce(@insertedBorc, 0), ALACAK = coalesce(ALACAK, 0) + coalesce(@insertedMasraf, 0)
    					WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID;
    
    		SELECT @moneyTemp = BORC, @moneyTemp2 = ALACAK FROM BANKAKART
    			WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID
    
    		IF coalesce(@moneyTemp, 0) < 0
    			UPDATE	BANKAKART
    				SET ALACAK = coalesce(ALACAK, 0) + ABS(@moneyTemp),
    					BORC	 = 0
    				WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID
    
    		IF coalesce(@moneyTemp2, 0) < 0
    			UPDATE	BANKAKART
    				SET BORC	 = coalesce(BORC, 0) + ABS(@moneyTemp2),
    					ALACAK = 0
    				WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID
    	END
    	ELSE IF @insertedBankaKart_FID = @deletedBankaKart_FID
    	BEGIN
    		SELECT @moneyTemp = ALACAK FROM BANKAKART
    			WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID
    
    		IF coalesce(@insertedAlacak, 0) > 0 or coalesce(@deletedAlacak, 0) > 0
    			UPDATE BANKAKART SET ALACAK = (coalesce(ALACAK, 0) + coalesce(@insertedAlacak, 0) - coalesce(@deletedAlacak, 0)) + (coalesce(@insertedMasraf, 0) - coalesce(@deletedMasraf, 0))
    				WHERE BANKAKART.BankaKart_ID  = @insertedBankaKart_FID
    		ELSE
    			IF coalesce(@insertedBorc, 0) > 0 or coalesce(@deletedBorc, 0) > 0
    				UPDATE BANKAKART SET BORC  = (coalesce(BORC, 0) + coalesce(@insertedBorc, 0)  - coalesce(@deletedBorc, 0)) , ALACAK = coalesce(ALACAK, 0) + (coalesce(@insertedMasraf, 0)- coalesce(@deletedMasraf, 0))
    					WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID;
    
    
    		SELECT @moneyTemp = BORC, @moneyTemp2 = ALACAK FROM BANKAKART
    			WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID
    
    		IF coalesce(@moneyTemp, 0) < 0
    			UPDATE	BANKAKART
    				SET ALACAK = coalesce(ALACAK, 0) + ABS(@moneyTemp),
    					BORC	 = 0
    				WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID
    
    		IF coalesce(@moneyTemp2, 0) < 0
    			UPDATE	BANKAKART
    				SET BORC	 = coalesce(BORC, 0) + ABS(@moneyTemp2),
    					ALACAK = 0
    				WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID
    	END;
    
    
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
    
    	if (@insertedTLBorc <> @deletedTLBorc) or (@deletedTLAlacak <> @insertedTLAlacak)
    	if EXISTS(Select * from BAGLIPROJEDT Where IslemKodu like 'BN_%' and Belge_FID = @insertedBankaIslem_ID)
    		begin
    		Update BAGLIPROJEDT
    		Set Tutar = (coalesce(inserted.BORC,0) + coalesce(inserted.ALACAK,0)) / 100 * Coalesce(Oran,0),
    		Borc = coalesce(inserted.ALACAK,0) / 100 * Coalesce(Oran,0), Alacak = coalesce(inserted.BORC,0) / 100 * Coalesce(Oran,0),
    		TLBorc = coalesce(inserted.TLALACAK,0) / 100 * Coalesce(Oran,0), TLAlacak = coalesce(inserted.TLBORC,0) / 100 * Coalesce(Oran,0)
    		From BAGLIPROJEDT
    		left join inserted on @insertedBankaIslem_ID = Belge_FID
    		Where Belge_FID = @insertedBankaIslem_ID
    		END
    
    	IF (@insertedIndMasHiz_FID IS NOT NULL)
    	BEGIN
    	UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0)	+ coalesce(@insertedTLAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0) + coalesce(@insertedTLBorc, 0)
    		WHERE INDMASHIZ.IndMasHiz_ID = @insertedIndMasHiz_FID
    	END
    
    	IF (@deletedIndMasHiz_FID IS NOT NULL)
    	BEGIN
    	UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0)	- coalesce(@deletedTLAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0) - coalesce(@deletedTLBorc, 0)
    		WHERE INDMASHIZ.IndMasHiz_ID = @deletedIndMasHiz_FID
    	END
    
    		UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(BANKAISLEM.TARIH) FROM BANKAISLEM WHERE CariKart_FID = @insertedCariKart_FID) WHERE CariKart_ID = @insertedCariKart_FID
    		UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(BANKAISLEM.TARIH) FROM BANKAISLEM WHERE CariKart_FID = @deletedCariKart_FID) WHERE CariKart_ID = @deletedCariKart_FID
    
    		IF (@insertedBankaKrediDT_FID IS NOT NULL) UPDATE BANKAKREDIDT SET BankaIslem_FID = @insertedBankaIslem_ID,DurumKodu = 'Odendi' where BankaKrediDT_ID = @insertedBankaKrediDT_FID
    
    		SET NOCOUNT OFF;
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_BANKAISLEM_After_Update.md`</small>
