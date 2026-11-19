# TGR_KASAISLEM_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa işlemi değişince kasa kartı, cari ve karşı kayıt farklarını uygular.

## Trigger bilgisi

- **Tablo:** [KASAISLEM](../tablolar/KASAISLEM.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) — kolonlar: `Alacak, Borc, TLAlacak, TLBorc, Tutar`
- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BankaKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, ISLEMKURU, OZELKOD, PARABIRIMI, SAAT, SERINO, TARIH, TLALACAK, TLBORC`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC, SONISLEMTRH, TLALACAK, TLBORC`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, CARIDOVIZI, CARIKURU, DONEMNO, DOVIZALACAK, DOVIZBORC, HESAPADI, HESAPKODU, ISLEMKURU, KasaFisi_FID, KasaKart_FID, OZELKOD, PARABIRIMI, SAAT, SERINO, TAHSILTUTARI, TARIH, TLALACAK, TLBORC, TMP_Virman, Upt_Flg`
- [KASAKART](../tablolar/KASAKART.md) — kolonlar: `CIKAN, GIREN`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `FISEAITTOPLAM, KALAN_ALACAK, KALAN_BORC`

## Okuduğu tablolar / view'lar

- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `SISTEMDOVIZI`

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
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c2c85db7f6)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_KASAISLEM_After_Update]
       ON  dbo.KASAISLEM
       after UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT ON;
    
    	DECLARE @insertedIslemKodu			varchar(25),
    			@islemKodu					varchar(25),
    			@insertedKasaIslem_ID		int,
    			@insertedKasaKart_FID		int,
    			@insertedKarsiKasaIslem_FID int,
    			@insertedKasaKodu			varchar(20),
    			@insertedKasaAdi			varchar(75),
    			@insertedTMP_Virman			int,
    			@sistemDovizi				varchar(5),
    			@aciklama					varchar(100),
    			@islemKuru					DECIMAL(18,6),
    			@insertedCariKuru			DECIMAL(18,6),
    			@deletedCariKuru			DECIMAL(18,6),
    			@insertedAlacak				DECIMAL(18,6),
    			@insertedBorc				DECIMAL(18,6),
    			@deletedAlacak				DECIMAL(18,6),
    			@deletedBorc				DECIMAL(18,6),
    			@deletedParaBirimi			varchar(5),
    			@insertedParaBirimi			varchar(5),
    			@ilgiliKasaParaBirimi		varchar(5),
    			@deletedKasaParaBirimi		varchar(5),
    			@insertedDovizAlacak		DECIMAL(18,6),
    			@insertedDovizBorc			DECIMAL(18,6),
    			@deletedDovizAlacak			DECIMAL(18,6),
    			@deletedDovizBorc			DECIMAL(18,6),
    			@insertedTLAlacak			DECIMAL(18,6),
    			@insertedTLBorc				DECIMAL(18,6),
    			@deletedTLAlacak			DECIMAL(18,6),
    			@deletedTLBorc				DECIMAL(18,6),
    			@insertedCariKart_FID		int,
    			@deletedCariKart_FID		int,
    			@insertedKrediCariKart_FID	int,
    			@deletedKrediCariKart_FID	int,
    			@moneyTemp					DECIMAL(18,6),
    			@moneyTemp2					DECIMAL(18,6),
    			@insertedTaksitPlani_FID	int,
    			@insertedTaksitPlaniDT_FID	int,
    			@deletedKasaKart_FID		int,
    			@insertedUpt_Flg			int,
    			@deletedUpt_Flg				int,
    			@insertedIndMasHiz_FID		int,
    			@deletedIndMasHiz_FID		int;
    
    	SELECT @sistemDovizi = SISTEMDOVIZI FROM SECENEK;
    
    	SELECT  @insertedUpt_Flg			= Upt_Flg,
    			@insertedIslemKodu			= ISLEMKodu,
    			@insertedKasaIslem_ID		= KasaIslem_ID,
    			@insertedKasaKart_FID		= KasaKart_FID,
    			@insertedKarsiKasaIslem_FID	= KarsiKasaIslem_FID,
    			@insertedTMP_Virman			= TMP_Virman,
    			@islemKuru					= ISLEMKURU,
    			@insertedAlacak				= coalesce(ALACAK,0),
    			@insertedBorc				= coalesce(BORC,0),
    			@insertedParaBirimi			= PARABIRIMI,
    			@insertedDovizBorc			= coalesce(DOVIZBORC,0),
    			@insertedDovizAlacak		= coalesce(DOVIZALACAK,0),
    			@insertedTLBorc				= coalesce(TLBORC,0),
    			@insertedTLAlacak			= coalesce(TLALACAK,0),
    			@insertedKrediCariKart_FID	= KrediCariKart_FID,
    			@insertedCariKart_FID		= CariKart_FID,
    			@insertedTaksitPlani_FID	= TaksitPlani_FID,
    			@insertedTaksitPlaniDT_FID	= TaksitPlaniDT_FID,
    			@insertedCariKuru			= CARIKURU,
    			@insertedIndMasHiz_FID		= IndMasHiz_FID
    		FROM inserted
    
    	SELECT	@deletedUpt_Flg				= Upt_Flg,
    			@deletedCariKart_FID		= CariKart_FID,
    			@deletedAlacak				= coalesce(ALACAK,0),
    			@deletedBorc				= coalesce(BORC,0),
    			@deletedParaBirimi			= PARABIRIMI,
    			@deletedDovizBorc			= coalesce(DOVIZBORC,0),
    			@deletedDovizAlacak			= coalesce(DOVIZALACAK,0),
    			@deletedTLBorc				= coalesce(TLBORC,0),
    			@deletedTLAlacak			= coalesce(TLALACAK,0),
    			@deletedKrediCariKart_FID	= KrediCariKart_FID,
    			@deletedCariKart_FID		= CariKart_FID,
    			@deletedKasaKart_FID		= KasaKart_FID,
    			@insertedCariKuru			= CARIKURU,
    			@deletedIndMasHiz_FID		= IndMasHiz_FID
    		FROM deleted
    
    	if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    	begin
    		SET Context_Info 0x55555; UPDATE KASAISLEM SET Upt_Flg = 1 WHERE (KasaIslem_ID = @insertedKasaIslem_ID); SET Context_Info 0x44444;
    	end
    	else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    	begin
    		SET Context_Info 0x55555; UPDATE KASAISLEM SET Upt_Flg = 2 WHERE (KasaIslem_ID = @insertedKasaIslem_ID); SET Context_Info 0x44444;
    	end
    
    	SELECT  @insertedKasaKodu		= KASAKART.KASAKODU,
    			@insertedKasaAdi		= KASAKART.KASAADI,
    			@ilgiliKasaParaBirimi	= KASAKART.PARABIRIMI
    		FROM KASAKART
    		WHERE KasaKart_ID = @insertedKasaKart_FID
    
    	SELECT  @deletedKasaParaBirimi	= KASAKART.PARABIRIMI
    		FROM KASAKART
    		WHERE KasaKart_ID = @deletedKasaKart_FID
    
    
    	IF ((@insertedIslemKodu = 'KS_VirmanBorc') or (@insertedIslemKodu = 'KS_VirmanAlacak')) and @insertedTMP_Virman IS NOT NULL
    	BEGIN
    		UPDATE
    			KASAISLEM
    		SET
    			KasaKart_FID = inserted.KarsiKasaKart_FID,
    			HESAPKODU	 = @insertedKasaKodu,
    			TARIH		 = inserted.TARIH,
    			SAAT		 = inserted.SAAT,
    			BELGENO		 = inserted.BELGENO,
    			OZELKOD		 = inserted.OZELKOD,
    			ACIKLAMA	 = inserted.ACIKLAMA,
    			BORC		 = inserted.ALACAK,
    			ALACAK		 = inserted.BORC,
    			TLBORC		 = inserted.TLALACAK,
    			TLALACAK	 = inserted.TLBORC,
    			DOVIZBORC	 = inserted.DOVIZALACAK,
    			DOVIZALACAK  = inserted.DOVIZBORC,
    			PARABIRIMI	 = inserted.PARABIRIMI,
    			ISLEMKURU	 = inserted.ISLEMKURU,
    			CARIKURU	 = inserted.CARIKURU,
    			CARIDOVIZI	 = inserted.CARIDOVIZI,
    			SERINO		 = inserted.SERINO,
    			KasaFisi_FID = inserted.KasaFisi_FID,
    			HESAPADI	 = @insertedKasaAdi,
    			TAHSILTUTARI = inserted.TAHSILTUTARI,
    			DONEMNO		 = inserted.DONEMNO
    		FROM
    			KASAISLEM
    		INNER JOIN
    			inserted
    		ON
    			KASAISLEM.KasaIslem_ID = inserted.KarsiKasaIslem_FID
    
    		-- Update yapılan satırın bayrağını kaldır
    		UPDATE KASAISLEM SET KASAISLEM.TMP_Virman = NULL WHERE KASAISLEM.KasaIslem_ID = @insertedKasaIslem_ID
    	END
    
    
    	ELSE IF ( (@insertedIslemKodu = 'KS_BankayaYatan') or (@insertedIslemKodu = 'KS_BankadanCekilen') ) and @insertedTMP_Virman IS NOT NULL
    	BEGIN
    		UPDATE
    			BANKAISLEM
    		SET
    			BankaKart_FID	= inserted.BankaKart_FID,
    			BANKAHESAPNO	= inserted.HESAPKODU,
    			BANKAHESAPADI	= inserted.HESAPADI,
    			TARIH			= inserted.TARIH,
    			SAAT			= inserted.SAAT,
    			OZELKOD			= inserted.OZELKOD,
    			BELGENO			= inserted.BELGENO,
    			BORC			= inserted.ALACAK,
    			ALACAK			= inserted.BORC,
    			TLBORC			= inserted.TLALACAK,
    			TLALACAK		= inserted.TLBORC,
    			DOVIZBORC		= inserted.DOVIZALACAK,
    			DOVIZALACAK		= inserted.DOVIZBORC,
    			PARABIRIMI		= inserted.PARABIRIMI,
    			ISLEMKURU		= inserted.ISLEMKURU,
    			SERINO			= inserted.SERINO,
    			DONEMNO			= inserted.DONEMNO,
    			ACIKLAMA		= inserted.ACIKLAMA
    		FROM
    			BANKAISLEM
    		INNER JOIN
    			inserted
    		ON
    			BANKAISLEM.KasaIslem_FID = inserted.KasaIslem_ID
    
    		-- Update yapılan satırın bayrağını kaldır
    		UPDATE KASAISLEM SET KASAISLEM.TMP_Virman = NULL WHERE KASAISLEM.KasaIslem_ID = @insertedKasaIslem_ID
    	END
    	ELSE IF (@insertedIslemKodu = 'KS_DovizAlis' or @insertedIslemKodu = 'KS_DovizSatis') and @insertedTMP_Virman IS NOT NULL
    	BEGIN
    		if @insertedIslemKodu = 'KS_DovizAlis'
    			SET @aciklama = @insertedIslemKodu + 'A  (' + cast((cast(ROUND((SELECT BORC FROM inserted),4) AS decimal(18,2))) as varchar(12)) + (SELECT PARABIRIMI FROM inserted) + ' Kur =' + cast(ROUND(@islemKuru, 4) as varchar(12)) + ')'
    
    		else if @insertedIslemKodu = 'KS_DovizSatis'
    			SET @aciklama = @insertedIslemKodu + 'E  (' + cast((cast(ROUND((SELECT ALACAK FROM inserted),4) AS decimal(18,2))) as varchar(12)) + (SELECT PARABIRIMI FROM inserted) + ' Kur =' + cast(ROUND(@islemKuru, 4) as varchar(12)) + ')'
    
    		UPDATE
    			KASAISLEM
    		SET
    			TARIH		 = inserted.TARIH,
    			SAAT		 = inserted.SAAT,
    			BELGENO		 = inserted.BELGENO,
    			OZELKOD		 = inserted.OZELKOD,
    			ACIKLAMA	 = @aciklama,
    			BORC		 = inserted.TLALACAK,
    			ALACAK		 = inserted.TLBORC,
    			PARABIRIMI	 = @sistemDovizi,
    			ISLEMKURU	 = inserted.ISLEMKURU,
    			SERINO		 = inserted.SERINO,
    			KasaFisi_FID = inserted.KasaFisi_FID,
    			HESAPADI	 = inserted.HESAPADI,
    			TAHSILTUTARI = inserted.TAHSILTUTARI,
    			DONEMNO		 = inserted.DONEMNO
    		FROM
    			KASAISLEM
    		INNER JOIN
    			inserted
    		ON
    			KASAISLEM.KasaIslem_ID = inserted.KarsiKasaIslem_FID
    
    		-- Update yapılan satırın bayrağını kaldır
    		UPDATE KASAISLEM SET KASAISLEM.TMP_Virman = NULL WHERE KASAISLEM.KasaIslem_ID = @insertedKasaIslem_ID
    	END
    
    	IF (@deletedKasaKart_FID <> @insertedKasaKart_FID)
    	BEGIN
    		IF (@deletedParaBirimi = @deletedKasaParaBirimi)
    		BEGIN
    			UPDATE KASAKART SET GIREN = coalesce(GIREN, 0) - coalesce(@deletedBorc, 0)
    				WHERE KASAKART.KasaKart_ID = @deletedKasaKart_FID;
    
    			UPDATE KASAKART SET CIKAN = coalesce(CIKAN, 0) - coalesce(@deletedAlacak, 0)
    				WHERE KASAKART.KasaKart_ID = @deletedKasaKart_FID;
    		END;
    		IF (@insertedParaBirimi = @ilgiliKasaParaBirimi)
    		BEGIN
    			UPDATE KASAKART SET GIREN = coalesce(GIREN, 0) + coalesce(@insertedBorc, 0)
    				WHERE KASAKART.KasaKart_ID = @insertedKasaKart_FID;
    
    			UPDATE KASAKART SET CIKAN = coalesce(CIKAN, 0) + coalesce(@insertedAlacak, 0)
    				WHERE KASAKART.KasaKart_ID = @insertedKasaKart_FID;
    		END;
    	END
    	ELSE IF (@insertedParaBirimi = @ilgiliKasaParaBirimi) AND (@deletedParaBirimi <> @ilgiliKasaParaBirimi)
    	BEGIN
    		--IF (coalesce(@insertedBorc, 0) <> coalesce(@deletedBorc, 0))
    		BEGIN
    			UPDATE KASAKART SET GIREN = coalesce(GIREN, 0) + coalesce(@insertedBorc, 0)
    				WHERE KASAKART.KasaKart_ID = @insertedKasaKart_FID
    		END
    		--ELSE IF (coalesce(@insertedAlacak, 0) <> coalesce(@deletedAlacak, 0))
    		BEGIN
    			UPDATE KASAKART SET CIKAN = coalesce(CIKAN, 0) + coalesce(@insertedAlacak, 0)
    				WHERE KASAKART.KasaKart_ID = @insertedKasaKart_FID
    		END
    	END
    	ELSE IF (@insertedParaBirimi = @ilgiliKasaParaBirimi)
    	BEGIN
    		IF (coalesce(@insertedBorc, 0) <> coalesce(@deletedBorc, 0))
    		BEGIN
    			UPDATE KASAKART SET GIREN = coalesce(GIREN, 0) + (coalesce(@insertedBorc, 0) - coalesce(@deletedBorc, 0))
    				WHERE KASAKART.KasaKart_ID = @insertedKasaKart_FID
    		END
    		ELSE IF (coalesce(@insertedAlacak, 0) <> coalesce(@deletedAlacak, 0))
    		BEGIN
    			UPDATE KASAKART SET CIKAN = coalesce(CIKAN, 0) + (coalesce(@insertedAlacak, 0) - coalesce(@deletedAlacak, 0))
    				WHERE KASAKART.KasaKart_ID = @insertedKasaKart_FID
    		END
    	END
    	ELSE IF (@deletedParaBirimi = @ilgiliKasaParaBirimi)
    	BEGIN
    		IF coalesce(@deletedBorc, 0) > 0
    		BEGIN
    			UPDATE KASAKART SET GIREN = coalesce(GIREN, 0) - coalesce(@deletedBorc, 0)
    				WHERE KASAKART.KasaKart_ID = @insertedKasaKart_FID
    		END
    		ELSE IF coalesce(@deletedAlacak, 0) > 0
    		BEGIN
    			UPDATE KASAKART SET CIKAN = coalesce(CIKAN, 0) - coalesce(@deletedAlacak, 0)
    				WHERE KASAKART.KasaKart_ID = @insertedKasaKart_FID
    		END
    	END
    
    
    	IF (@insertedCariKart_FID <> @deletedCariKart_FID) or (@insertedKrediCariKart_FID <> @deletedKrediCariKart_FID)
    	BEGIN
    
    		--// eski cari kartın Kredi bakiyelerinden peşinatı geri çıkartır yeni cari kartın kredi bakiyesine ekler
    		IF (@insertedKrediCariKart_FID IS NOT NULL)
    		BEGIN
    			IF (@insertedDovizBorc > 0)
    				UPDATE CARIKART SET KREDIALACAK	= coalesce(KREDIALACAK, 0)	- coalesce(@deletedDovizBorc, 0)
    					WHERE CARIKART.CariKart_ID = @deletedKrediCariKart_FID
    			ELSE
    			IF (@insertedDovizAlacak > 0)
    				UPDATE CARIKART SET KREDIBORC	= coalesce(KREDIBORC, 0)	- coalesce(@deletedDovizAlacak, 0)
    					WHERE CARIKART.CariKart_ID = @deletedKrediCariKart_FID
    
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
    			UPDATE CARIKART SET BORC	= coalesce(BORC, 0)	- coalesce(@deletedDovizAlacak, 0),
    								ALACAK	= coalesce(ALACAK, 0) - coalesce(@deletedDovizBorc, 0)
    				WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    
    			UPDATE CARIKART SET BORC	= coalesce(BORC, 0)	+ coalesce(@insertedDovizAlacak, 0),
    								ALACAK	= coalesce(ALACAK, 0) + coalesce(@insertedDovizBorc, 0)
    				WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    		END
    	END
    	ELSE
    	IF (@insertedDovizAlacak <> @deletedDovizAlacak) or (@insertedDovizBorc <> @deletedDovizBorc)
    	BEGIN
    
    		IF (@insertedKrediCariKart_FID IS NOT NULL)
    		BEGIN
    			IF (@insertedDovizBorc > 0)
    			BEGIN
    				UPDATE CARIKART SET KREDIALACAK	= coalesce(KREDIALACAK, 0)	+ coalesce(@insertedDovizBorc, 0) - coalesce(@deletedDovizBorc, 0)
    					WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID
    
    				IF @insertedTaksitPlaniDT_FID IS NOT NULL
    					UPDATE TAKSITPLANIDT SET  FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0) + coalesce(@insertedDovizBorc, 0) - coalesce(@deletedDovizBorc, 0),
    											  KALAN_BORC  = coalesce(KALAN_BORC, 0)	 + coalesce(@deletedDovizBorc, 0)  - coalesce(@insertedDovizBorc, 0)
    					WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @insertedTaksitPlaniDT_FID;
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
    		ELSE
    		IF (@insertedCariKart_FID IS NOT NULL)
    		BEGIN
    			UPDATE CARIKART SET BORC	= coalesce(BORC, 0)	+ coalesce(@insertedDovizAlacak, 0) - coalesce(@deletedDovizAlacak, 0),
    								ALACAK	= coalesce(ALACAK, 0) + coalesce(@insertedDovizBorc, 0)	- coalesce(@deletedDovizBorc, 0),
    								TLBORC	= coalesce(TLBORC, 0) + coalesce(@insertedTLAlacak, 0) - coalesce(@deletedTLAlacak, 0),
    								TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLBorc, 0)	- coalesce(@deletedTLBorc, 0)
    				WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    		END
    	END
    	END
    
    	if (@insertedTLBorc <> @deletedTLBorc) or (@deletedTLAlacak <> @insertedTLAlacak)
    	if EXISTS(Select * from BAGLIPROJEDT Where IslemKodu like 'KS_%' and Belge_FID = @insertedKasaIslem_ID)
    		begin
    		Update BAGLIPROJEDT
    		Set Tutar = (coalesce(inserted.BORC,0) + coalesce(inserted.ALACAK,0)) / 100 * Coalesce(Oran,0),
    		Borc = coalesce(inserted.ALACAK,0) / 100 * Coalesce(Oran,0), Alacak = coalesce(inserted.BORC,0) / 100 * Coalesce(Oran,0),
    		TLBorc = coalesce(inserted.TLALACAK,0) / 100 * Coalesce(Oran,0), TLAlacak = coalesce(inserted.TLBORC,0) / 100 * Coalesce(Oran,0)
    		From BAGLIPROJEDT
    		left join inserted on @insertedKasaIslem_ID = Belge_FID
    		Where Belge_FID = @insertedKasaIslem_ID and BAGLIPROJEDT.IslemKodu like 'KS_%'
    		END
    
    
    	if (@insertedCariKart_FID is not null)
    	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(KASAISLEM.TARIH) FROM KASAISLEM WHERE CariKart_FID = @insertedCariKart_FID) WHERE CariKart_ID = @insertedCariKart_FID
    
    	if (@deletedCariKart_FID is not null) and (@insertedCariKart_FID <> @deletedCariKart_FID)
    	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(KASAISLEM.TARIH) FROM KASAISLEM WHERE CariKart_FID = @deletedCariKart_FID) WHERE CariKart_ID = @deletedCariKart_FID
    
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
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_KASAISLEM_After_Update.md`</small>
