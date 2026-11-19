# TGR_BANKAISLEM_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka işlemi silinince banka kartı, cari, taksit, INDMASHIZ toplamlarını geri alır, FATURA ve POSTAHSILDT'yi (hesaba geçme) günceller; karşı banka/kasa kaydını, masraf dekontunu, çek bordrosunu ve proje bağını siler; BANKAISLEM_DEL arşivi.

## Trigger bilgisi

- **Tablo:** [BANKAISLEM](../tablolar/BANKAISLEM.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md)
- [BANKAISLEM](../tablolar/BANKAISLEM.md)
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_ID, BankaIslem_UUID, BankaKart_FID, CARIDOVIZI, CARIHESAPADI, CARIHESAPNO, CARIKURU, CariKart_FID, CekBordroDT_FID, CekBordro_FID, CekKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, FaizTarihi, Fatura_FID, Fatura_UUID, ISLEMKURU, ISLEMTIPI, IslemHesapPlani_FID, IslemKodu, KarsiBankaIslem_FID, KarsiBankaKart_FID, KasaIslem_FID, KasaKart_FID, MASRAF, Muhasebe, ONAY, OZELKOD, OzelKod_FID, PARABIRIMI, POSORANI` …
- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `ALACAK, BORC`
- [BANKAKREDIDT](../tablolar/BANKAKREDIDT.md) — kolonlar: `BankaIslem_FID, DurumKodu`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC, SONISLEMTRH, TLALACAK, TLBORC`
- [CEKBORDRO](../tablolar/CEKBORDRO.md)
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md)
- [DEKONTISL](../tablolar/DEKONTISL.md)
- [FATURA](../tablolar/FATURA.md) — kolonlar: `KAPATMA`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [KASAISLEM](../tablolar/KASAISLEM.md)
- [POSTAHSILDT](../tablolar/POSTAHSILDT.md) — kolonlar: `BankaIslem_FID, HESABAGECME`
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
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash bcd6d678f9)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_BANKAISLEM_After_Delete]
       ON  dbo.BANKAISLEM
       AFTER DELETE
    AS
    BEGIN
    
    	SET NOCOUNT ON;
    
    DECLARE @deletedIslemKodu			varchar(25),
    		@islemKodu					varchar(25),
    		@deletedBankaIslem_ID		int,
    		@deletedKasaIslem_FID		int,
    		@deletedKarsiBankaIslem_FID int,
    		@deleted_CekKart_FID		int,
    		@deleted_CekBordro_FID		int,
    		@deleted_CekBordroDt_FID	int,
    		@deleted_Fatura_FID			int,
    		@deletedAlacak				decimal(18,6),
    		@deletedBorc				decimal(18,6),
    		@deletedMasraf				decimal(18,6),
    		@moneyTemp					decimal(18,6),
    		@moneyTemp2					decimal(18,6),
    		@deletedBankaKart_FID		int,
    		@deletedCariKart_FID		int,
    		@deletedDovizBorc			decimal(18,6),
    		@deletedDovizAlacak			decimal(18,6),
    		@deletedTLBorc				decimal(18,6),
    		@deletedTLAlacak			decimal(18,6),
    		@miKarsiIslemSilinmis		tinyint,
    		@deletedKrediCariKart_FID	int,
    		@deletedTaksitPlaniDT_FID	int,
    		@deletedTaksitPlani_FID		int,
    		@deletedBankaKrediDT_FID	int,
    		@deletedIndMasHiz_FID		int;
    
    SELECT  @miKarsiIslemSilinmis		= 0,
    		@deletedIslemKodu			= IslemKodu,
    		@deletedBankaIslem_ID		= BankaIslem_ID,
    		@deletedKasaIslem_FID		= KasaIslem_FID,
    		@deletedKarsiBankaIslem_FID = KarsiBankaIslem_FID,
    		@deletedBankaKart_FID		= BankaKart_FID,
    		@deleted_CekKart_FID		= CekKart_FID,
    		@deleted_CekBordro_FID		= CekBordro_FID,
    		@deleted_CekBordroDT_FID	= CekBordroDT_FID,
    		@deleted_Fatura_FID			= Fatura_FID,
    		@deletedBorc				= coalesce(BORC, 0),
    		@deletedAlacak				= coalesce(ALACAK, 0),
    		@deletedMasraf				= coalesce(MASRAF, 0),
    		@deletedCariKart_FID		= CariKart_FID,
    		@deletedDovizBorc			= coalesce(DOVIZBORC, 0),
    		@deletedDovizAlacak			= coalesce(DOVIZALACAK, 0),
    		@deletedTLBorc				= coalesce(TLBORC, 0),
    		@deletedTLAlacak			= coalesce(TLALACAK, 0),
    		@deletedKrediCariKart_FID	= KrediCariKart_FID,
    		@deletedTaksitPlaniDT_FID	= TaksitPlaniDT_FID,
    		@deletedTaksitPlani_FID		= TaksitPlani_FID,
    		@deletedBankaKrediDT_FID	= BankaKrediDT_FID,
    		@deletedIndMasHiz_FID		= IndMasHiz_FID
    	FROM deleted
    
    if exists (SELECT * FROM KASAISLEM WHERE KasaIslem_ID = @deletedKasaIslem_FID)
    	SET @miKarsiIslemSilinmis = 1;
    ELSE
    	SET @miKarsiIslemSilinmis = 0;
    
    IF (@deletedIslemKodu = 'BN_KasadanYatan' or @deletedIslemKodu = 'BN_KasayaAktarilan') AND (@miKarsiIslemSilinmis = 1)
    BEGIN
    	DELETE FROM KASAISLEM WHERE (KasaIslem_ID = @deletedKasaIslem_FID) and (BankaIslem_FID = @deletedBankaIslem_ID)
    END
    
    ELSE IF (@deletedIslemKodu = 'BN_VirmanAlacak' or @deletedIslemKodu = 'BN_VirmanBorc')
    BEGIN
    	DELETE FROM BANKAISLEM WHERE (BankaIslem_ID = @deletedKarsiBankaIslem_FID) and (KarsiBankaIslem_FID = @deletedBankaIslem_ID)
    END
    
    ELSE IF (@deletedIslemKodu = 'BN_CekTahsil') or (@deletedIslemKodu = 'BN_SenetTahsil') or (@deletedIslemKodu = 'BN_CekOdemeBanka') or (@deletedIslemKodu = 'BN_SenetOdemeBanka')
    BEGIN
    	IF EXISTS(SELECT * FROM CEKBORDRODT WHERE CekBordroDT_ID = @deleted_CekBordroDT_FID)
    		DELETE FROM CEKBORDRODT WHERE CekBordroDT_ID = @deleted_CekBordroDT_FID;
    
    	IF EXISTS(SELECT * FROM CEKBORDRO WHERE CekBordro_ID = @deleted_CekBordro_FID)
    		DELETE FROM CEKBORDRO WHERE CekBordro_ID = @deleted_CekBordro_FID;
    END
    
    ELSE IF COALESCE(@deleted_Fatura_FID, 0) <> 0
    BEGIN
    	UPDATE FATURA SET KAPATMA = NULL WHERE Fatura_ID = @deleted_Fatura_FID
    END
    
    
    --// Banka toplamlarını alır
    IF coalesce(@deletedAlacak, 0) > 0
    	UPDATE BANKAKART SET ALACAK = coalesce(ALACAK, 0) - coalesce(@deletedAlacak, 0) - coalesce(@deletedMasraf, 0)
    		WHERE BANKAKART.BankaKart_ID  = @deletedBankaKart_FID
    ELSE
    	IF coalesce(@deletedBorc, 0) > 0
    		UPDATE BANKAKART SET BORC  = coalesce(BORC, 0) - coalesce(@deletedBorc, 0), ALACAK = coalesce(ALACAK, 0) - coalesce(@deletedMasraf, 0)
    			WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID;
    
    
    SELECT @moneyTemp = BORC, @moneyTemp2 = ALACAK FROM BANKAKART
    	WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID
    
    UPDATE POSTAHSILDT SET HESABAGECME = 0, BankaIslem_FID = Null
    WHERE POSTAHSILDT.BankaIslem_FID = @deletedBankaIslem_ID
    
    IF coalesce(@moneyTemp, 0) < 0
    	UPDATE	BANKAKART
    		SET ALACAK = coalesce(ALACAK, 0) + ABS(@moneyTemp),
    			BORC	 = 0
    		WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID
    
    IF coalesce(@moneyTemp2, 0) < 0
    	UPDATE	BANKAKART
    		SET BORC	 = coalesce(BORC, 0) + ABS(@moneyTemp2),
    			ALACAK = 0
    		WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID
    
    	IF (@deletedKrediCariKart_FID IS NOT NULL)
    	BEGIN
    		IF (@deletedDovizBorc > 0)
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
    		IF (@deletedDovizAlacak > 0)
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
    		UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizAlacak, 0),
    							ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizBorc, 0),
    							TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLAlacak, 0),
    							TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLBorc, 0)
    			WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    	END
    
    INSERT INTO BANKAISLEM_DEL (BankaIslem_ID, BankaKart_FID, Fatura_FID, KasaKart_FID, KarsiBankaKart_FID, KarsiBankaIslem_FID, CariKart_FID, Plasiyer_FID, KasaIslem_FID, CekKart_FID, BANKAHESAPNO, BANKAHESAPADI,
            CARIHESAPNO, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO,
            MASRAF, POSORANI, CARIHESAPADI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, TURU, BakiyeBorc, BakiyeAlacak, Muhasebe, Sube_FID, CekBordro_FID,
            FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, WebOdeme_FID, IslemHesapPlani_FID,Fatura_UUID,BankaIslem_UUID)
    SELECT  BankaIslem_ID, BankaKart_FID, Fatura_FID, KasaKart_FID, KarsiBankaKart_FID, KarsiBankaIslem_FID, CariKart_FID, Plasiyer_FID, KasaIslem_FID, CekKart_FID, BANKAHESAPNO, BANKAHESAPADI,
            CARIHESAPNO, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO,
            MASRAF, POSORANI, CARIHESAPADI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, TURU, BakiyeBorc, BakiyeAlacak, Muhasebe, Sube_FID, CekBordro_FID,
            FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, WebOdeme_FID, IslemHesapPlani_FID,Fatura_UUID,BankaIslem_UUID
    FROM    DELETED
    
    IF (@deletedBankaKrediDT_FID IS NOT NULL) UPDATE BANKAKREDIDT SET BankaIslem_FID = null,DurumKodu = '' where BankaKrediDT_ID = @deletedBankaKrediDT_FID
    
    UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(BANKAISLEM.TARIH) FROM BANKAISLEM WHERE CariKart_FID = @deletedCariKart_FID)
    					WHERE CARIKART.CariKart_ID = @deletedCariKart_FID;
    
    IF (@deletedIndMasHiz_FID IS NOT NULL)
    	BEGIN
    	UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0)	- coalesce(@deletedTLAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0) - coalesce(@deletedTLBorc, 0)
    		WHERE INDMASHIZ.IndMasHiz_ID = @deletedIndMasHiz_FID
    	END
    
    DELETE DEKONTISL Where MasrafBankaIslem_FID = @deletedBankaIslem_ID;
    DELETE BAGLIPROJEDT Where Belge_FID = @deletedBankaIslem_ID and IslemKodu like 'BN_%'
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedBankaIslem_ID, 'BANKAISLEM';
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash 71627950c7)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_BANKAISLEM_After_Delete]
       ON  [dbo].[BANKAISLEM]
       AFTER DELETE
    AS
    BEGIN
    
    	SET NOCOUNT ON;
    
    DECLARE @deletedIslemKodu			varchar(25),
    		@islemKodu					varchar(25),
    		@deletedBankaIslem_ID		int,
    		@deletedKasaIslem_FID		int,
    		@deletedKarsiBankaIslem_FID int,
    		@deleted_CekKart_FID		int,
    		@deleted_CekBordro_FID		int,
    		@deleted_CekBordroDt_FID	int,
    		@deleted_Fatura_FID			int,
    		@deletedAlacak				decimal(18,6),
    		@deletedBorc				decimal(18,6),
    		@deletedMasraf				decimal(18,6),
    		@moneyTemp					decimal(18,6),
    		@moneyTemp2					decimal(18,6),
    		@deletedBankaKart_FID		int,
    		@deletedCariKart_FID		int,
    		@deletedDovizBorc			decimal(18,6),
    		@deletedDovizAlacak			decimal(18,6),
    		@deletedTLBorc				decimal(18,6),
    		@deletedTLAlacak			decimal(18,6),
    		@miKarsiIslemSilinmis		tinyint,
    		@deletedKrediCariKart_FID	int,
    		@deletedTaksitPlaniDT_FID	int,
    		@deletedTaksitPlani_FID		int,
    		@deletedBankaKrediDT_FID	int,
    		@deletedIndMasHiz_FID		int;
    
    SELECT  @miKarsiIslemSilinmis		= 0,
    		@deletedIslemKodu			= IslemKodu,
    		@deletedBankaIslem_ID		= BankaIslem_ID,
    		@deletedKasaIslem_FID		= KasaIslem_FID,
    		@deletedKarsiBankaIslem_FID = KarsiBankaIslem_FID,
    		@deletedBankaKart_FID		= BankaKart_FID,
    		@deleted_CekKart_FID		= CekKart_FID,
    		@deleted_CekBordro_FID		= CekBordro_FID,
    		@deleted_CekBordroDT_FID	= CekBordroDT_FID,
    		@deleted_Fatura_FID			= Fatura_FID,
    		@deletedBorc				= coalesce(BORC, 0),
    		@deletedAlacak				= coalesce(ALACAK, 0),
    		@deletedMasraf				= coalesce(MASRAF, 0),
    		@deletedCariKart_FID		= CariKart_FID,
    		@deletedDovizBorc			= coalesce(DOVIZBORC, 0),
    		@deletedDovizAlacak			= coalesce(DOVIZALACAK, 0),
    		@deletedTLBorc				= coalesce(TLBORC, 0),
    		@deletedTLAlacak			= coalesce(TLALACAK, 0),
    		@deletedKrediCariKart_FID	= KrediCariKart_FID,
    		@deletedTaksitPlaniDT_FID	= TaksitPlaniDT_FID,
    		@deletedTaksitPlani_FID		= TaksitPlani_FID,
    		@deletedBankaKrediDT_FID	= BankaKrediDT_FID,
    		@deletedIndMasHiz_FID		= IndMasHiz_FID
    	FROM deleted
    
    if exists (SELECT * FROM KASAISLEM WHERE KasaIslem_ID = @deletedKasaIslem_FID)
    	SET @miKarsiIslemSilinmis = 1;
    ELSE
    	SET @miKarsiIslemSilinmis = 0;
    
    IF (@deletedIslemKodu = 'BN_KasadanYatan' or @deletedIslemKodu = 'BN_KasayaAktarilan') AND (@miKarsiIslemSilinmis = 1)
    BEGIN
    	DELETE FROM KASAISLEM WHERE (KasaIslem_ID = @deletedKasaIslem_FID) and (BankaIslem_FID = @deletedBankaIslem_ID)
    END
    
    ELSE IF (@deletedIslemKodu = 'BN_VirmanAlacak' or @deletedIslemKodu = 'BN_VirmanBorc')
    BEGIN
    	DELETE FROM BANKAISLEM WHERE (BankaIslem_ID = @deletedKarsiBankaIslem_FID) and (KarsiBankaIslem_FID = @deletedBankaIslem_ID)
    END
    
    ELSE IF (@deletedIslemKodu = 'BN_CekTahsil') or (@deletedIslemKodu = 'BN_SenetTahsil') or (@deletedIslemKodu = 'BN_CekOdemeBanka') or (@deletedIslemKodu = 'BN_SenetOdemeBanka')
    BEGIN
    	IF EXISTS(SELECT * FROM CEKBORDRODT WHERE CekBordroDT_ID = @deleted_CekBordroDT_FID)
    		DELETE FROM CEKBORDRODT WHERE CekBordroDT_ID = @deleted_CekBordroDT_FID;
    
    	IF EXISTS(SELECT * FROM CEKBORDRO WHERE CekBordro_ID = @deleted_CekBordro_FID)
    		DELETE FROM CEKBORDRO WHERE CekBordro_ID = @deleted_CekBordro_FID;
    END
    
    ELSE IF COALESCE(@deleted_Fatura_FID, 0) <> 0
    BEGIN
    	UPDATE FATURA SET KAPATMA = NULL WHERE Fatura_ID = @deleted_Fatura_FID
    END
    
    
    --// Banka toplamlarını alır
    IF coalesce(@deletedAlacak, 0) > 0
    	UPDATE BANKAKART SET ALACAK = coalesce(ALACAK, 0) - coalesce(@deletedAlacak, 0) - coalesce(@deletedMasraf, 0)
    		WHERE BANKAKART.BankaKart_ID  = @deletedBankaKart_FID
    ELSE
    	IF coalesce(@deletedBorc, 0) > 0
    		UPDATE BANKAKART SET BORC  = coalesce(BORC, 0) - coalesce(@deletedBorc, 0), ALACAK = coalesce(ALACAK, 0) - coalesce(@deletedMasraf, 0)
    			WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID;
    
    
    SELECT @moneyTemp = BORC, @moneyTemp2 = ALACAK FROM BANKAKART
    	WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID
    
    UPDATE POSTAHSILDT SET HESABAGECME = 0, BankaIslem_FID = Null
    WHERE POSTAHSILDT.BankaIslem_FID = @deletedBankaIslem_ID
    
    IF coalesce(@moneyTemp, 0) < 0
    	UPDATE	BANKAKART
    		SET ALACAK = coalesce(ALACAK, 0) + ABS(@moneyTemp),
    			BORC	 = 0
    		WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID
    
    IF coalesce(@moneyTemp2, 0) < 0
    	UPDATE	BANKAKART
    		SET BORC	 = coalesce(BORC, 0) + ABS(@moneyTemp2),
    			ALACAK = 0
    		WHERE BANKAKART.BankaKart_ID = @deletedBankaKart_FID
    
    	IF (@deletedKrediCariKart_FID IS NOT NULL)
    	BEGIN
    		IF (@deletedDovizBorc > 0)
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
    		IF (@deletedDovizAlacak > 0)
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
    		UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizAlacak, 0),
    							ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizBorc, 0),
    							TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLAlacak, 0),
    							TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLBorc, 0)
    			WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    	END
    
    INSERT INTO BANKAISLEM_DEL (BankaIslem_ID, BankaKart_FID, Fatura_FID, KasaKart_FID, KarsiBankaKart_FID, KarsiBankaIslem_FID, CariKart_FID, Plasiyer_FID, KasaIslem_FID, CekKart_FID, BANKAHESAPNO, BANKAHESAPADI,
            CARIHESAPNO, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO,
            MASRAF, POSORANI, CARIHESAPADI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, TURU, BakiyeBorc, BakiyeAlacak, Muhasebe, Sube_FID, CekBordro_FID,
            FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, WebOdeme_FID, IslemHesapPlani_FID)
    SELECT  BankaIslem_ID, BankaKart_FID, Fatura_FID, KasaKart_FID, KarsiBankaKart_FID, KarsiBankaIslem_FID, CariKart_FID, Plasiyer_FID, KasaIslem_FID, CekKart_FID, BANKAHESAPNO, BANKAHESAPADI,
            CARIHESAPNO, ISLEMTIPI, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO,
            MASRAF, POSORANI, CARIHESAPADI, IslemKodu, DONEMNO, SATICIADI, ONAY, TMP_Virman, CekBordroDT_FID, OzelKod_FID, TURU, BakiyeBorc, BakiyeAlacak, Muhasebe, Sube_FID, CekBordro_FID,
            FaizTarihi, VadeUygula, VFDekontisl_FID, VadeFarki, Upt_Flg, WebOdeme_FID, IslemHesapPlani_FID
    FROM    DELETED
    
    IF (@deletedBankaKrediDT_FID IS NOT NULL) UPDATE BANKAKREDIDT SET BankaIslem_FID = null,DurumKodu = '' where BankaKrediDT_ID = @deletedBankaKrediDT_FID
    
    UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(BANKAISLEM.TARIH) FROM BANKAISLEM WHERE CariKart_FID = @deletedCariKart_FID)
    					WHERE CARIKART.CariKart_ID = @deletedCariKart_FID;
    
    IF (@deletedIndMasHiz_FID IS NOT NULL)
    	BEGIN
    	UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0)	- coalesce(@deletedTLAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0) - coalesce(@deletedTLBorc, 0)
    		WHERE INDMASHIZ.IndMasHiz_ID = @deletedIndMasHiz_FID
    	END
    
    DELETE DEKONTISL Where MasrafBankaIslem_FID = @deletedBankaIslem_ID;
    DELETE BAGLIPROJEDT Where Belge_FID = @deletedBankaIslem_ID and IslemKodu like 'BN_%'
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedBankaIslem_ID, 'BANKAISLEM';
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_BANKAISLEM_After_Delete.md`</small>
