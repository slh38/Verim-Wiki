# TGR_BANKAISLEM_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka kartı borç/alacak (+masraf), cari (ters yön), virmanda karşı banka kaydı, taksit/kredi carisi, INDMASHIZ. Virman karşılığında SERINO NULL.

## Trigger bilgisi

- **Tablo:** [BANKAISLEM](../tablolar/BANKAISLEM.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BankaKart_FID, CARIDOVIZI, CARIHESAPADI, CARIHESAPNO, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, ISLEMKURU, ISLEMTIPI, IslemAltKodu, IslemKodu, KarsiBankaIslem_FID, KarsiBankaKart_FID, OZELKOD, PARABIRIMI, POSORANI, Plasiyer_FID, SAAT, SATICIADI, SERINO, TARIH, TLALACAK, TLBORC`
- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `ALACAK, BORC`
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
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6fdc720eb2)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_BANKAISLEM_After_Insert]
       ON  dbo.BANKAISLEM
       after INSERT
    AS
    BEGIN
    SET NOCOUNT ON;
    
    DECLARE @insertedIslemKodu			  varchar(25),
    		@islemKodu					  varchar(25),
    		@insertedCariKart_FID		  int,
    		@insertedBankaIslem_ID		  int,
    		@insertedBankaKart_FID		  int,
    		@insertedKarsiBankaIslem_FID  int,
    		@insertedBankaHesapKodu		  varchar(20),
    		@insertedBankaHesapAdi		  varchar(50),
    		@insertedBankaAdi			  varchar(20),
    		@insertedSeriNo				  varchar(20),
    		@newBankaIslem_ID			  int,
    		@insertedBankaIslem_FID		  int,
    		@insertedKarsiBankaKart_FID	  int,
    		@insertedKarsiBankaParaBirimi varchar(5),
    		@insertedParaBirimi			  varchar(5),
    		@insertedAlacak				  DECIMAL(18,6),
    		@insertedBorc				  DECIMAL(18,6),
    		@insertedMasraf				  DECIMAL(18,6),
    		@moneyTemp					  DECIMAL(18,6),
    		@moneyTemp2					  DECIMAL(18,6),
    		@insertedDovizBorc			  DECIMAL(18,6),
    		@insertedDovizAlacak		  DECIMAL(18,6),
    		@insertedTLBorc				  DECIMAL(18,6),
    		@insertedTLAlacak			  DECIMAL(18,6),
    		@insertedTaksitPlani_FID	  int,
    		@insertedTaksitPlaniDT_FID	  int,
    		@insertedKrediCariKart_FID	  int,
    		@insertedTaksitOdemesi		  bit,
    		@insertedIndMasHiz_FID		  int;
    
    SELECT  @insertedIslemKodu			 = inserted.IslemKodu,
    		@insertedBankaIslem_ID		 = inserted.BankaIslem_ID,
    		@insertedKarsiBankaKart_FID  = inserted.KarsiBankaKart_FID,
    		@insertedBankaKart_FID		 = inserted.BankaKart_FID,
    		@insertedKarsiBankaIslem_FID = inserted.KarsiBankaIslem_FID,
    		@insertedBorc				 = coalesce(inserted.BORC, 0),
    		@insertedAlacak				 = coalesce(inserted.ALACAK, 0),
    		@insertedMasraf				 = coalesce(inserted.MASRAF, 0),
    		@insertedCariKart_FID		 = inserted.CariKart_FID,
    		@insertedDovizBorc			 = coalesce(inserted.DOVIZBORC, 0),
    		@insertedDovizAlacak		 = coalesce(inserted.DOVIZALACAK, 0),
    		@insertedTLBorc				 = coalesce(inserted.TLBORC, 0),
    		@insertedTLAlacak			 = coalesce(inserted.TLALACAK, 0),
    		@insertedParaBirimi			 = inserted.PARABIRIMI,
    		@insertedTaksitPlani_FID	 = TaksitPlani_FID,
    		@insertedTaksitPlaniDT_FID	 = TaksitPlaniDT_FID,
    		@insertedTaksitOdemesi		 = TaksitOdemesi,
    		@insertedKrediCariKart_FID	 = KrediCariKart_FID,
    		@insertedIndMasHiz_FID		 = IndMasHiz_FID
    	FROM inserted
    
    SELECT  @insertedBankaHesapKodu			= BANKAKART.HESAPNO,
    		@insertedBankaHesapAdi			= BANKAKART.HESAPADI,
    		@insertedBankaAdi				= BANKAKART.BANKA,
    		@insertedKarsiBankaParaBirimi	= BANKAKART.PARABIRIMI
    	FROM BANKAKART
    	WHERE BankaKart_ID = @insertedKarsiBankaKart_FID;
    
    
    if @insertedIslemKodu = 'BN_VirmanAlacak' SET @islemKodu =  'BN_VirmanBorc'
    else if @insertedIslemKodu = 'BN_VirmanBorc' SET @islemKodu =  'BN_VirmanAlacak'
    
    
    DECLARE @sonSeriNo nvarchar(20), @artmisSeriNo nvarchar(20), @unNumericPart_ch nvarchar(20)
    --EXEC DBO.SP$FindnonNumericPartOfSeriNo @insertedSeriNo , @unNumericPart_ch OUT
    --EXEC DBO.SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', @unNumericPart_ch, @islemKodu, @sonSeriNo OUT
    --EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    
    IF (@insertedIslemKodu = 'BN_VirmanAlacak' or @insertedIslemKodu = 'BN_VirmanBorc') and (@insertedKarsiBankaIslem_FID is null)
    BEGIN
    	IF @insertedKarsiBankaParaBirimi <> @insertedParaBirimi
    	BEGIN
    		INSERT INTO BANKAISLEM(BankaKart_FID, KarsiBankaIslem_FID, CariKart_FID, Plasiyer_FID, KarsiBankaKart_FID,IslemAltKodu,
    						  BANKAHESAPNO, BANKAHESAPADI, CARIHESAPNO, CARIHESAPADI, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC,
    						  DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, POSORANI, ISLEMKODU, DONEMNO, SATICIADI)
    
    		SELECT			  KarsiBankaKart_FID, @insertedBankaIslem_ID, CariKart_FID, Plasiyer_FID, BankaKart_FID,IslemAltKodu,
    						  CARIHESAPNO, CARIHESAPADI, BANKAHESAPNO, BANKAHESAPADI, @islemKodu, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, DOVIZALACAK,
    						  DOVIZBORC, @insertedKarsiBankaParaBirimi, CARIKURU, ISLEMKURU, CARIDOVIZI, @artmisSeriNo, POSORANI, @islemKodu, DONEMNO, SATICIADI
    		FROM inserted
    	END
    	ELSE
    	BEGIN
    		INSERT INTO BANKAISLEM(BankaKart_FID, KarsiBankaIslem_FID, CariKart_FID, Plasiyer_FID, KarsiBankaKart_FID,IslemAltKodu,
    						  BANKAHESAPNO, BANKAHESAPADI, CARIHESAPNO, CARIHESAPADI, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC,
    						  DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, POSORANI, ISLEMKODU, DONEMNO, SATICIADI)
    
    		SELECT			  KarsiBankaKart_FID, @insertedBankaIslem_ID, CariKart_FID, Plasiyer_FID, BankaKart_FID,IslemAltKodu,
    						  CARIHESAPNO, CARIHESAPADI, BANKAHESAPNO, BANKAHESAPADI, @islemKodu, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, ALACAK, BORC, TLALACAK, TLBORC, DOVIZALACAK,
    						  DOVIZBORC, @insertedKarsiBankaParaBirimi, CARIKURU, ISLEMKURU, CARIDOVIZI, @artmisSeriNo, POSORANI, @islemKodu, DONEMNO, SATICIADI
    		FROM inserted
    	END
    
    	SELECT @newBankaIslem_ID = BANKAISLEM.BankaIslem_ID FROM BANKAISLEM WHERE BANKAISLEM.KarsiBankaIslem_FID = @insertedBankaIslem_ID
    	UPDATE BANKAISLEM SET BANKAISLEM.KarsiBankaIslem_FID = @newBankaIslem_ID WHERE BANKAISLEM.BankaIslem_ID = @insertedBankaIslem_ID
    END
    
    
    --// Banka toplamlarını alır
    IF coalesce(@insertedAlacak, 0) > 0
    	UPDATE BANKAKART SET ALACAK = coalesce(ALACAK, 0) + coalesce(@insertedAlacak, 0) + coalesce(@insertedMasraf, 0)
    		WHERE BANKAKART.BankaKart_ID  = @insertedBankaKart_FID
    ELSE
    	IF coalesce(@insertedBorc, 0) > 0
    		UPDATE BANKAKART SET BORC  = coalesce(BORC, 0) + coalesce(@insertedBorc, 0), ALACAK = coalesce(ALACAK, 0) + coalesce(@insertedMasraf, 0)
    			WHERE BANKAKART.BankaKart_ID = @insertedBankaKart_FID;
    
    
    SELECT @moneyTemp = coalesce(BORC,0), @moneyTemp2 = coalesce(ALACAK,0) FROM BANKAKART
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
    
    IF (@insertedKrediCariKart_FID IS NOT NULL)
    BEGIN
    	IF (@insertedDovizBorc > 0)
    	BEGIN
    		UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(BANKAISLEM.TARIH) FROM BANKAISLEM WHERE CariKart_FID = @insertedCariKart_FID),
    							KREDIALACAK	= coalesce(KREDIALACAK, 0)	+ coalesce(@insertedDovizBorc, 0)
    			WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID
    
    		IF @insertedTaksitPlaniDT_FID IS NOT NULL
    			UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0)	+ coalesce(@insertedDovizBorc, 0) ,
    									   KALAN_BORC  = coalesce(KALAN_BORC, 0)	- coalesce(@insertedDovizBorc, 0)
    				WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @insertedTaksitPlaniDT_FID
    
    		EXEC DBO.SP$BakimTaksitToplamlariWithID @insertedKrediCariKart_FID; -- EXEC DBO.SP$TaksitTahsilatlariniDagit @insertedKrediCariKart_FID, @insertedDovizBorc
    	END
    	ELSE
    	IF (@insertedDovizAlacak > 0)
    	BEGIN
    		UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(BANKAISLEM.TARIH) FROM BANKAISLEM WHERE CariKart_FID = @insertedCariKart_FID),
    							KREDIBORC	= coalesce(KREDIBORC, 0)	+ coalesce(@insertedDovizAlacak, 0)
    			WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID;
    
    		IF @insertedTaksitPlaniDT_FID IS NOT NULL
    			UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0)	+ coalesce(@insertedDovizAlacak, 0),
    									 KALAN_ALACAK  = coalesce(KALAN_ALACAK, 0)	- coalesce(@insertedDovizAlacak, 0)
    				WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @insertedTaksitPlaniDT_FID;
    
    		EXEC DBO.SP$BakimTaksitToplamlariWithID @insertedKrediCariKart_FID; -- EXEC DBO.SP$TaksitOdemeleriniDagit @insertedKrediCariKart_FID, @insertedDovizAlacak
    	END
    END
    ELSE
    IF (@insertedCariKart_FID IS NOT NULL) and (@insertedTaksitPlani_FID IS NULL)
    BEGIN
    	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(BANKAISLEM.TARIH) FROM BANKAISLEM WHERE CariKart_FID = @insertedCariKart_FID),
    						BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizBorc, 0),
    						TLBORC	= coalesce(TLBORC, 0)		+ coalesce(@insertedTLAlacak, 0),
    						TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLBorc, 0)
    		WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    END
    
    
    IF (@insertedIndMasHiz_FID IS NOT NULL)
    BEGIN
    	UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0)	+ coalesce(@insertedTLAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0) + coalesce(@insertedTLBorc, 0)
    		WHERE INDMASHIZ.IndMasHiz_ID = @insertedIndMasHiz_FID
    END
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_BANKAISLEM_After_Insert.md`</small>
