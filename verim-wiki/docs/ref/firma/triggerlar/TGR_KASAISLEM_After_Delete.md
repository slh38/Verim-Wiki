# TGR_KASAISLEM_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa işlemi silinince kasa kartı, cari, taksit ve INDMASHIZ toplamlarını geri alır, FATURA'yı günceller; karşı kasa/banka kaydını, bağlı masraf dekontunu (DEKONTISL), çek bordrosunu ve proje bağını siler; KASAISLEM_DEL arşivi.

## Trigger bilgisi

- **Tablo:** [KASAISLEM](../tablolar/KASAISLEM.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md)
- [BANKAISLEM](../tablolar/BANKAISLEM.md)
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC, SONISLEMTRH, TLALACAK, TLBORC`
- [CEKBORDRO](../tablolar/CEKBORDRO.md)
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md)
- [DEKONTISL](../tablolar/DEKONTISL.md)
- [FATURA](../tablolar/FATURA.md) — kolonlar: `KAPATMA`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [KASAISLEM](../tablolar/KASAISLEM.md)
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_FID, BankaKart_FID, CARIDOVIZI, CARIKURU, CariKart_FID, CekBordroDT_FID, CekKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, Fatura_FID, Fatura_FID2, Fatura_UUID, HESAPADI, HESAPKODU, ISLEMKURU, ISLEMTIPI, IslemKodu, KarsiKasaIslem_FID, KarsiKasaKart_FID, KasaFisi_FID, KasaIslem_ID, KasaIslem_UUID, KasaKart_FID, KrediCariKart_FID, KurDurumu, MASRAFCARIADI, MASRAFCARIKODU, MasrafCariKart_FID, MasrafDekontIsl_FID, ONAY, OZELKOD, OzelKod_FID, PARABIRIMI` …
- [KASAKART](../tablolar/KASAKART.md) — kolonlar: `CIKAN, GIREN`
- [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) — kolonlar: `DeletedRecord_ID, TableNameOfDeletedRecord`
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
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 16e8c898c4)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_KASAISLEM_After_Delete]
       ON  dbo.KASAISLEM
       AFTER DELETE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @deletedIslemKodu			varchar(25),
    		@deletedCariKart_FID		int,
    		@deletedKasaIslem_ID		int,
    		@deletedKasaKart_FID		int,
    		@deletedBankaIslem_FID		int,
    		@deletedKarsiKasaIslem_FID	int,
    		@deletedCekKart_FID			int,
    		@deletedCekBordroDT_FID		int,
    		@deletedCekBordro_FID		int,
    		@deletedFatura_FID			int,
    		@deletedAlacak				decimal(18,6),
    		@deletedBorc				decimal(18,6),
    		@deletedParaBirimi			varchar(5),
    		@ilgiliKasaParaBirimi		varchar(5),
    		@deletedDovizAlacak			decimal(18,6),
    		@deletedDovizBorc			decimal(18,6),
    		@deletedTLAlacak			decimal(18,6),
    		@deletedTLBorc				decimal(18,6),
    		@deletedTaksitPlani_FID		int,
    		@deletedTaksitPlaniDT_FID	int,
    		@deletedKrediCariKart_FID	int,
    		@moneyTemp					decimal(18,6),
    		@CekBordro_FID				int,
    		@deletedIndMasHiz_FID		int;
    
    
    SELECT  @deletedIslemKodu			= IslemKodu,
    		@deletedCariKart_FID		= CariKart_FID,
    		@deletedKasaIslem_ID		= KasaIslem_ID,
    		@deletedKasaKart_FID		= KasaKart_FID,
    		@deletedBankaIslem_FID		= BankaIslem_FID,
    		@deletedKarsiKasaIslem_FID	= KarsiKasaIslem_FID,
    		@deletedCekKart_FID			= CekKart_FID,
    		@deletedCekBordroDT_FID		= CekBordroDT_FID,
    		@deletedCekBordro_FID		= CekBordro_FID,
    		@deletedFatura_FID			= Fatura_FID,
    		@deletedAlacak				= coalesce(Alacak,0),
    		@deletedBorc				= coalesce(Borc,0),
    		@deletedParaBirimi			= PARABIRIMI,
    		@deletedDovizBorc			= coalesce(DOVIZBORC,0),
    		@deletedDovizAlacak			= coalesce(DOVIZALACAK,0),
    		@deletedTLBorc				= coalesce(TLBORC,0),
    		@deletedTLAlacak			= coalesce(TLALACAK,0),
    		@deletedTaksitPlani_FID		= TaksitPlani_FID,
    		@deletedTaksitPlaniDT_FID	= TaksitPlaniDT_FID,
    		@deletedKrediCariKart_FID	= KrediCariKart_FID,
    		@deletedIndMasHiz_FID		= IndMasHiz_FID
    	FROM deleted
    
    	SELECT  @ilgiliKasaParaBirimi = KASAKART.PARABIRIMI
    		FROM KASAKART
    		WHERE KasaKart_ID = @deletedKasaKart_FID
    
    	IF (@deletedIslemKodu = 'KS_VirmanBorc' or @deletedIslemKodu = 'KS_VirmanAlacak')
    	BEGIN
    		DELETE FROM KASAISLEM WHERE (KasaIslem_ID = @deletedKarsiKasaIslem_FID) and (KarsiKasaIslem_FID = @deletedKasaIslem_ID)
    	END
    
    	ELSE IF (@deletedIslemKodu = 'KS_BankayaYatan' or @deletedIslemKodu = 'KS_BankadanCekilen')
    	BEGIN
    		DELETE FROM BANKAISLEM WHERE (BankaIslem_ID = @deletedBankaIslem_FID) AND (KasaIslem_FID = @deletedKasaIslem_ID)
    	END
    
    	ELSE IF (@deletedIslemKodu = 'KS_DovizAlis' or @deletedIslemKodu = 'KS_DovizSatis') or (@deletedIslemKodu = 'KS_DovizAlisE' or @deletedIslemKodu = 'KS_DovizSatisA')
    	BEGIN
    		DELETE FROM KASAISLEM WHERE (KasaIslem_ID = @deletedKarsiKasaIslem_FID) and (KarsiKasaIslem_FID = @deletedKasaIslem_ID)
    	END
    
    	ELSE IF (@deletedIslemKodu = 'KS_CekTahsil') or (@deletedIslemKodu = 'KS_SenetTahsil') OR (@deletedIslemKodu = 'KS_SenetOdeme') or (@deletedIslemKodu = 'KS_SenetOdeme')
    	BEGIN
    		IF EXISTS(SELECT * FROM CEKBORDRODT WHERE CekBordroDT_ID = @deletedCekBordroDT_FID)
    			DELETE FROM CEKBORDRODT WHERE CekBordroDT_ID = @deletedCekBordroDT_FID;
    
    		IF EXISTS(SELECT * FROM CEKBORDRO WHERE CekBordro_ID = @deletedCekBordro_FID)
    			DELETE FROM CEKBORDRO WHERE CekBordro_ID = @deletedCekBordro_FID;
    	END
    
    
    	IF COALESCE(@deletedFatura_FID, 0) <> 0
    	BEGIN
    		UPDATE FATURA SET KAPATMA = NULL WHERE Fatura_ID = @deletedFatura_FID
    	END
    
    	IF @ilgiliKasaParaBirimi = @deletedParaBirimi
    	BEGIN
    		UPDATE KASAKART SET GIREN = coalesce(GIREN, 0) - coalesce(@deletedBorc, 0),
    							CIKAN = coalesce(CIKAN, 0) - coalesce(@deletedAlacak, 0)
    			WHERE KASAKART.KasaKart_ID = @deletedKasaKart_FID
    	END
    
    
    	IF (@deletedKrediCariKart_FID IS NOT NULL)
    	BEGIN
    		IF (@deletedIslemKodu = 'KS_TaksitTahsilat')
    		BEGIN
    			UPDATE CARIKART SET KREDIALACAK	= coalesce(KREDIALACAK, 0)	- coalesce(@deletedDovizBorc, 0)
    				 WHERE CARIKART.CariKart_ID = @deletedKrediCariKart_FID
    
    			IF @deletedTaksitPlaniDT_FID IS NOT NULL
    				UPDATE TAKSITPLANIDT SET  FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0) - coalesce(@deletedDovizBorc, 0),
    											KALAN_BORC  = coalesce(KALAN_BORC, 0)	 + coalesce(@deletedDovizBorc, 0)
    				WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @deletedTaksitPlaniDT_FID
    			ELSE
    			BEGIN
    				SET @moneyTemp = 0 - coalesce(@deletedDovizBorc, 0);
    				--EXEC DBO.SP$TaksitTahsilatlariniDagit @deletedKrediCariKart_FID, @moneyTemp
    			END
    		END
    		ELSE
    		BEGIN
    		IF (@deletedIslemKodu = 'KS_TaksitOdeme')
    			UPDATE CARIKART SET KREDIBORC	= coalesce(KREDIBORC, 0)	- coalesce(@deletedDovizAlacak, 0)
    				 WHERE CARIKART.CariKart_ID = @deletedKrediCariKart_FID
    
    			IF @deletedTaksitPlaniDT_FID IS NOT NULL
    				UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0)	- coalesce(@deletedDovizAlacak, 0),
    										 KALAN_ALACAK  = coalesce(KALAN_ALACAK, 0)	+ coalesce(@deletedDovizAlacak, 0)
    					WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @deletedTaksitPlaniDT_FID
    			ELSE
    			BEGIN
    				SET @moneyTemp = 0 - coalesce(@deletedDovizAlacak, 0);
    				-- EXEC DBO.SP$TaksitOdemeleriniDagit @deletedKrediCariKart_FID, @moneyTemp
    			END
    		END
    
    		-- yukarıdaki iptal edilenlerin yerine
    		EXEC DBO.SP$BakimTaksitToplamlariWithID @deletedKrediCariKart_FID;;
    	END
    	ELSE
    	IF (@deletedCariKart_FID IS NOT NULL) and (@deletedTaksitPlani_FID IS NULL)
    	BEGIN
    		UPDATE CARIKART
    			SET BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizAlacak, 0),
    				ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizBorc, 0),
    				TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLAlacak, 0),
    				TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLBorc, 0)
    			WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    	END
    
    UPDATE CARIKART
    SET SONISLEMTRH = (SELECT MAX(KASAISLEM.TARIH) FROM KASAISLEM WHERE CariKart_FID = @deletedCariKart_FID) WHERE CariKart_ID = @deletedCariKart_FID
    
    INSERT INTO KASAISLEM_DEL (KasaIslem_ID, KasaKart_FID, KarsiKasaIslem_FID, KarsiKasaKart_FID, HESAPKODU, HESAPADI, TARIH, ISLEMTIPI, BORC, ALACAK, BankaKart_FID, Fatura_FID,
            TaksitPlaniDT_FID, TaksitPlani_FID, MasrafCariKart_FID, MasrafDekontIsl_FID, Plasiyer_FID, BankaIslem_FID, CariKart_FID, KrediCariKart_FID, CekKart_FID, SAAT,
            BELGENO, OZELKOD, ACIKLAMA, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, KasaFisi_FID,
            MASRAFCARIKODU, MASRAFCARIADI, TAHSILTUTARI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, KurDurumu,
            BakiyeBorc, BakiyeAlacak, Siparis_FID, Fatura_FID2,Fatura_UUID,KasaIslem_UUID)
    SELECT  KasaIslem_ID, KasaKart_FID, KarsiKasaIslem_FID, KarsiKasaKart_FID, HESAPKODU, HESAPADI, TARIH, ISLEMTIPI, BORC, ALACAK, BankaKart_FID, Fatura_FID,
            TaksitPlaniDT_FID, TaksitPlani_FID, MasrafCariKart_FID, MasrafDekontIsl_FID, Plasiyer_FID, BankaIslem_FID, CariKart_FID, KrediCariKart_FID, CekKart_FID, SAAT,
            BELGENO, OZELKOD, ACIKLAMA, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, KasaFisi_FID,
            MASRAFCARIKODU, MASRAFCARIADI, TAHSILTUTARI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, KurDurumu,
            BakiyeBorc, BakiyeAlacak, Siparis_FID, Fatura_FID2,Fatura_UUID,KasaIslem_UUID
    FROM    DELETED
    
    
    IF (@deletedIndMasHiz_FID IS NOT NULL)
    	BEGIN
    	UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0)	- coalesce(@deletedTLAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0) - coalesce(@deletedTLBorc, 0)
    		WHERE INDMASHIZ.IndMasHiz_ID = @deletedIndMasHiz_FID
    	END
    
    DELETE BAGLIPROJEDT Where Belge_FID = @deletedKasaIslem_ID and IslemKodu like 'KS_%'
    DELETE DEKONTISL Where MasrafKasaIslem_FID = @deletedKasaIslem_ID
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedKasaIslem_ID, 'KASAISLEM';
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash d6eb35acb5)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_KASAISLEM_After_Delete]
       ON  [dbo].[KASAISLEM]
       AFTER DELETE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @deletedIslemKodu			varchar(25),
    		@deletedCariKart_FID		int,
    		@deletedKasaIslem_ID		int,
    		@deletedKasaKart_FID		int,
    		@deletedBankaIslem_FID		int,
    		@deletedKarsiKasaIslem_FID	int,
    		@deletedCekKart_FID			int,
    		@deletedCekBordroDT_FID		int,
    		@deletedCekBordro_FID		int,
    		@deletedFatura_FID			int,
    		@deletedAlacak				decimal(18,6),
    		@deletedBorc				decimal(18,6),
    		@deletedParaBirimi			varchar(5),
    		@ilgiliKasaParaBirimi		varchar(5),
    		@deletedDovizAlacak			decimal(18,6),
    		@deletedDovizBorc			decimal(18,6),
    		@deletedTLAlacak			decimal(18,6),
    		@deletedTLBorc				decimal(18,6),
    		@deletedTaksitPlani_FID		int,
    		@deletedTaksitPlaniDT_FID	int,
    		@deletedKrediCariKart_FID	int,
    		@moneyTemp					decimal(18,6),
    		@CekBordro_FID				int,
    		@deletedIndMasHiz_FID		int;
    
    
    SELECT  @deletedIslemKodu			= IslemKodu,
    		@deletedCariKart_FID		= CariKart_FID,
    		@deletedKasaIslem_ID		= KasaIslem_ID,
    		@deletedKasaKart_FID		= KasaKart_FID,
    		@deletedBankaIslem_FID		= BankaIslem_FID,
    		@deletedKarsiKasaIslem_FID	= KarsiKasaIslem_FID,
    		@deletedCekKart_FID			= CekKart_FID,
    		@deletedCekBordroDT_FID		= CekBordroDT_FID,
    		@deletedCekBordro_FID		= CekBordro_FID,
    		@deletedFatura_FID			= Fatura_FID,
    		@deletedAlacak				= coalesce(Alacak,0),
    		@deletedBorc				= coalesce(Borc,0),
    		@deletedParaBirimi			= PARABIRIMI,
    		@deletedDovizBorc			= coalesce(DOVIZBORC,0),
    		@deletedDovizAlacak			= coalesce(DOVIZALACAK,0),
    		@deletedTLBorc				= coalesce(TLBORC,0),
    		@deletedTLAlacak			= coalesce(TLALACAK,0),
    		@deletedTaksitPlani_FID		= TaksitPlani_FID,
    		@deletedTaksitPlaniDT_FID	= TaksitPlaniDT_FID,
    		@deletedKrediCariKart_FID	= KrediCariKart_FID,
    		@deletedIndMasHiz_FID		= IndMasHiz_FID
    	FROM deleted
    
    	SELECT  @ilgiliKasaParaBirimi = KASAKART.PARABIRIMI
    		FROM KASAKART
    		WHERE KasaKart_ID = @deletedKasaKart_FID
    
    	IF (@deletedIslemKodu = 'KS_VirmanBorc' or @deletedIslemKodu = 'KS_VirmanAlacak')
    	BEGIN
    		DELETE FROM KASAISLEM WHERE (KasaIslem_ID = @deletedKarsiKasaIslem_FID) and (KarsiKasaIslem_FID = @deletedKasaIslem_ID)
    	END
    
    	ELSE IF (@deletedIslemKodu = 'KS_BankayaYatan' or @deletedIslemKodu = 'KS_BankadanCekilen')
    	BEGIN
    		DELETE FROM BANKAISLEM WHERE (BankaIslem_ID = @deletedBankaIslem_FID) AND (KasaIslem_FID = @deletedKasaIslem_ID)
    	END
    
    	ELSE IF (@deletedIslemKodu = 'KS_DovizAlis' or @deletedIslemKodu = 'KS_DovizSatis') or (@deletedIslemKodu = 'KS_DovizAlisE' or @deletedIslemKodu = 'KS_DovizSatisA')
    	BEGIN
    		DELETE FROM KASAISLEM WHERE (KasaIslem_ID = @deletedKarsiKasaIslem_FID) and (KarsiKasaIslem_FID = @deletedKasaIslem_ID)
    	END
    
    	ELSE IF (@deletedIslemKodu = 'KS_CekTahsil') or (@deletedIslemKodu = 'KS_SenetTahsil') OR (@deletedIslemKodu = 'KS_SenetOdeme') or (@deletedIslemKodu = 'KS_SenetOdeme')
    	BEGIN
    		IF EXISTS(SELECT * FROM CEKBORDRODT WHERE CekBordroDT_ID = @deletedCekBordroDT_FID)
    			DELETE FROM CEKBORDRODT WHERE CekBordroDT_ID = @deletedCekBordroDT_FID;
    
    		IF EXISTS(SELECT * FROM CEKBORDRO WHERE CekBordro_ID = @deletedCekBordro_FID)
    			DELETE FROM CEKBORDRO WHERE CekBordro_ID = @deletedCekBordro_FID;
    	END
    
    
    	IF COALESCE(@deletedFatura_FID, 0) <> 0
    	BEGIN
    		UPDATE FATURA SET KAPATMA = NULL WHERE Fatura_ID = @deletedFatura_FID
    	END
    
    	IF @ilgiliKasaParaBirimi = @deletedParaBirimi
    	BEGIN
    		UPDATE KASAKART SET GIREN = coalesce(GIREN, 0) - coalesce(@deletedBorc, 0),
    							CIKAN = coalesce(CIKAN, 0) - coalesce(@deletedAlacak, 0)
    			WHERE KASAKART.KasaKart_ID = @deletedKasaKart_FID
    	END
    
    
    	IF (@deletedKrediCariKart_FID IS NOT NULL)
    	BEGIN
    		IF (@deletedIslemKodu = 'KS_TaksitTahsilat')
    		BEGIN
    			UPDATE CARIKART SET KREDIALACAK	= coalesce(KREDIALACAK, 0)	- coalesce(@deletedDovizBorc, 0)
    				 WHERE CARIKART.CariKart_ID = @deletedKrediCariKart_FID
    
    			IF @deletedTaksitPlaniDT_FID IS NOT NULL
    				UPDATE TAKSITPLANIDT SET  FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0) - coalesce(@deletedDovizBorc, 0),
    											KALAN_BORC  = coalesce(KALAN_BORC, 0)	 + coalesce(@deletedDovizBorc, 0)
    				WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @deletedTaksitPlaniDT_FID
    			ELSE
    			BEGIN
    				SET @moneyTemp = 0 - coalesce(@deletedDovizBorc, 0);
    				--EXEC DBO.SP$TaksitTahsilatlariniDagit @deletedKrediCariKart_FID, @moneyTemp
    			END
    		END
    		ELSE
    		BEGIN
    		IF (@deletedIslemKodu = 'KS_TaksitOdeme')
    			UPDATE CARIKART SET KREDIBORC	= coalesce(KREDIBORC, 0)	- coalesce(@deletedDovizAlacak, 0)
    				 WHERE CARIKART.CariKart_ID = @deletedKrediCariKart_FID
    
    			IF @deletedTaksitPlaniDT_FID IS NOT NULL
    				UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0)	- coalesce(@deletedDovizAlacak, 0),
    										 KALAN_ALACAK  = coalesce(KALAN_ALACAK, 0)	+ coalesce(@deletedDovizAlacak, 0)
    					WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @deletedTaksitPlaniDT_FID
    			ELSE
    			BEGIN
    				SET @moneyTemp = 0 - coalesce(@deletedDovizAlacak, 0);
    				-- EXEC DBO.SP$TaksitOdemeleriniDagit @deletedKrediCariKart_FID, @moneyTemp
    			END
    		END
    
    		-- yukarıdaki iptal edilenlerin yerine
    		EXEC DBO.SP$BakimTaksitToplamlariWithID @deletedKrediCariKart_FID;;
    	END
    	ELSE
    	IF (@deletedCariKart_FID IS NOT NULL) and (@deletedTaksitPlani_FID IS NULL)
    	BEGIN
    		UPDATE CARIKART
    			SET BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizAlacak, 0),
    				ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizBorc, 0),
    				TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLAlacak, 0),
    				TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLBorc, 0)
    			WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    	END
    
    UPDATE CARIKART
    SET SONISLEMTRH = (SELECT MAX(KASAISLEM.TARIH) FROM KASAISLEM WHERE CariKart_FID = @deletedCariKart_FID) WHERE CariKart_ID = @deletedCariKart_FID
    
    INSERT INTO KASAISLEM_DEL (KasaIslem_ID, KasaKart_FID, KarsiKasaIslem_FID, KarsiKasaKart_FID, HESAPKODU, HESAPADI, TARIH, ISLEMTIPI, BORC, ALACAK, BankaKart_FID, Fatura_FID,
            TaksitPlaniDT_FID, TaksitPlani_FID, MasrafCariKart_FID, MasrafDekontIsl_FID, Plasiyer_FID, BankaIslem_FID, CariKart_FID, KrediCariKart_FID, CekKart_FID, SAAT,
            BELGENO, OZELKOD, ACIKLAMA, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, KasaFisi_FID,
            MASRAFCARIKODU, MASRAFCARIADI, TAHSILTUTARI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, KurDurumu,
            BakiyeBorc, BakiyeAlacak, Siparis_FID, Fatura_FID2)
    SELECT  KasaIslem_ID, KasaKart_FID, KarsiKasaIslem_FID, KarsiKasaKart_FID, HESAPKODU, HESAPADI, TARIH, ISLEMTIPI, BORC, ALACAK, BankaKart_FID, Fatura_FID,
            TaksitPlaniDT_FID, TaksitPlani_FID, MasrafCariKart_FID, MasrafDekontIsl_FID, Plasiyer_FID, BankaIslem_FID, CariKart_FID, KrediCariKart_FID, CekKart_FID, SAAT,
            BELGENO, OZELKOD, ACIKLAMA, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, KasaFisi_FID,
            MASRAFCARIKODU, MASRAFCARIADI, TAHSILTUTARI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, KurDurumu,
            BakiyeBorc, BakiyeAlacak, Siparis_FID, Fatura_FID2
    FROM    DELETED
    
    
    IF (@deletedIndMasHiz_FID IS NOT NULL)
    	BEGIN
    	UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0)	- coalesce(@deletedTLAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0) - coalesce(@deletedTLBorc, 0)
    		WHERE INDMASHIZ.IndMasHiz_ID = @deletedIndMasHiz_FID
    	END
    
    DELETE BAGLIPROJEDT Where Belge_FID = @deletedKasaIslem_ID and IslemKodu like 'KS_%'
    DELETE DEKONTISL Where MasrafKasaIslem_FID = @deletedKasaIslem_ID
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedKasaIslem_ID, 'KASAISLEM';
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_KASAISLEM_After_Delete.md`</small>
