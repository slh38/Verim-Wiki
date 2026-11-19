# TGR_POSTAHSIL_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> POS tahsilatı silinince satırlarını siler, cari ve taksitleri geri alır, arşivler. Tek satır varsayar: toplu silmede yalnız bir başlığın satırları silinir (V1'de 132.920 yetim satır).

## Trigger bilgisi

- **Tablo:** [POSTAHSIL](../tablolar/POSTAHSIL.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC, TLALACAK, TLBORC`
- [POSTAHSILDT](../tablolar/POSTAHSILDT.md)
- [POSTAHSIL_DEL](../tablolar/POSTAHSIL_DEL.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAADI, BANKAHESAPADI, BASKABANKA, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_FID, BankaKart_FID, CALISMASEKLI, CARIADI, CARIDOVIZI, CARIKODU, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, FaizTarihi, Fatura_FID, Fatura_UUID, HESAPNO, ISLEMKODU, ISLEMKURU, ISLEMTIPI, KARTSAHIBI, KENDIBANKASI, Muhasebe, OZELKOD, PARABIRIMI, Plasiyer_FID, PosTahsil_ID, SAAT, SERINO, TAKSITSAYISI, TARIH, TLALACAK, TLBORC` …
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
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-06-25 12:05:50 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash d925749216)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_POSTAHSIL_After_Delete]
       ON  [dbo].[POSTAHSIL]
       AFTER DELETE
    AS
    BEGIN
    
    DECLARE @deletedIslemKodu			varchar(25),
    		@islemKodu					varchar(25),
    		@deletedPosTahsil_ID		int,
    		@deletedBankaIslem_ID		int,
    		@deletedKasaIslem_FID		int,
    		@deletedKarsiBankaIslem_FID int,
    		@deleted_CekKart_FID		int,
    		@deleted_CekBordroDt_FID	int,
    		@deleted_Fatura_FID			int,
    		@deletedKrediCariKart_FID	int,
    		@deletedTaksitPlaniDT_FID	int,
    		@deletedTaksitPlani_FID		int,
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
    		@miKarsiIslemSilinmis		tinyint;
    
    
    SELECT  @deletedPosTahsil_ID		= PosTahsil_ID,
    		@miKarsiIslemSilinmis		= 0,
    		@deletedIslemKodu			= IslemKodu,
    		@deletedBankaKart_FID		= BankaKart_FID,
    		@deleted_Fatura_FID			= Fatura_FID,
    		@deletedBorc				= coalesce(BORC, 0),
    		@deletedAlacak				= coalesce(ALACAK, 0),
    		@deletedCariKart_FID		= CariKart_FID,
    		@deletedDovizBorc			= coalesce(DOVIZBORC, 0),
    		@deletedDovizAlacak			= coalesce(DOVIZALACAK, 0),
    		@deletedTLBorc				= coalesce(TLBORC, 0),
    		@deletedTLAlacak			= coalesce(TLALACAK, 0),
    		@deletedKrediCariKart_FID	= KrediCariKart_FID,
    		@deletedTaksitPlaniDT_FID	= TaksitPlaniDT_FID,
    		@deletedTaksitPlani_FID		= TaksitPlani_FID
    	FROM deleted
    
    
    --if @deletedCariKart_FID IS NOT NULL
    --BEGIN
    --	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(POSTAHSIL.TARIH) FROM POSTAHSIL WHERE CariKart_FID = @deletedCariKart_FID),
    --						BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizAlacak, 0),
    --						ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizBorc, 0),
    --						TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLAlacak, 0),
    --						TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLBorc, 0)
    --		WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    --END
    
    DELETE POSTAHSILDT WHERE POSTAHSILDT.PosTahsil_FID = @deletedPosTahsil_ID;
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedPosTahsil_ID, 'POSTAHSIL';
    
    /* Taksit tahsilatı varsa*/
    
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
    
    INSERT INTO POSTAHSIL_DEL (PosTahsil_ID, BankaKart_FID, HESAPNO, BANKAHESAPADI, ISLEMTIPI, TARIH, OZELKOD, BELGENO, SERINO, TUTAR, Fatura_FID, PARABIRIMI, CARIDOVIZI, ACIKLAMA, CARIKODU, CARIADI,
                          CARIKURU, ISLEMKURU, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, BankaIslem_FID, TAKSITSAYISI, KARTSAHIBI, BANKAADI, KENDIBANKASI, Fatura_UUID,
                          BASKABANKA, CALISMASEKLI, DONEMNO, CariKart_FID, ISLEMKODU, BakiyeBorc, BakiyeAlacak, Plasiyer_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, SAAT, Upt_Flg, Muhasebe)
    SELECT     PosTahsil_ID, BankaKart_FID, HESAPNO, BANKAHESAPADI, ISLEMTIPI, TARIH, OZELKOD, BELGENO, SERINO, TUTAR, Fatura_FID, PARABIRIMI, CARIDOVIZI, ACIKLAMA, CARIKODU, CARIADI,
                          CARIKURU, ISLEMKURU, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, BankaIslem_FID, TAKSITSAYISI, KARTSAHIBI, BANKAADI, KENDIBANKASI, Fatura_UUID,
                          BASKABANKA, CALISMASEKLI, DONEMNO, CariKart_FID, ISLEMKODU, BakiyeBorc, BakiyeAlacak, Plasiyer_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, SAAT, Upt_Flg, Muhasebe
    FROM         deleted
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash 7c59bb0ca9)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_POSTAHSIL_After_Delete]
       ON  [dbo].[POSTAHSIL]
       AFTER DELETE
    AS
    BEGIN
    
    DECLARE @deletedIslemKodu			varchar(25),
    		@islemKodu					varchar(25),
    		@deletedPosTahsil_ID		int,
    		@deletedBankaIslem_ID		int,
    		@deletedKasaIslem_FID		int,
    		@deletedKarsiBankaIslem_FID int,
    		@deleted_CekKart_FID		int,
    		@deleted_CekBordroDt_FID	int,
    		@deleted_Fatura_FID			int,
    		@deletedKrediCariKart_FID	int,
    		@deletedTaksitPlaniDT_FID	int,
    		@deletedTaksitPlani_FID		int,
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
    		@miKarsiIslemSilinmis		tinyint;
    
    
    SELECT  @deletedPosTahsil_ID		= PosTahsil_ID,
    		@miKarsiIslemSilinmis		= 0,
    		@deletedIslemKodu			= IslemKodu,
    		@deletedBankaKart_FID		= BankaKart_FID,
    		@deleted_Fatura_FID			= Fatura_FID,
    		@deletedBorc				= coalesce(BORC, 0),
    		@deletedAlacak				= coalesce(ALACAK, 0),
    		@deletedCariKart_FID		= CariKart_FID,
    		@deletedDovizBorc			= coalesce(DOVIZBORC, 0),
    		@deletedDovizAlacak			= coalesce(DOVIZALACAK, 0),
    		@deletedTLBorc				= coalesce(TLBORC, 0),
    		@deletedTLAlacak			= coalesce(TLALACAK, 0),
    		@deletedKrediCariKart_FID	= KrediCariKart_FID,
    		@deletedTaksitPlaniDT_FID	= TaksitPlaniDT_FID,
    		@deletedTaksitPlani_FID		= TaksitPlani_FID
    	FROM deleted
    
    
    --if @deletedCariKart_FID IS NOT NULL
    --BEGIN
    --	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(POSTAHSIL.TARIH) FROM POSTAHSIL WHERE CariKart_FID = @deletedCariKart_FID),
    --						BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizAlacak, 0),
    --						ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizBorc, 0),
    --						TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLAlacak, 0),
    --						TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLBorc, 0)
    --		WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    --END
    
    DELETE POSTAHSILDT WHERE POSTAHSILDT.PosTahsil_FID = @deletedPosTahsil_ID;
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedPosTahsil_ID, 'POSTAHSIL';
    
    /* Taksit tahsilatı varsa*/
    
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
    
    INSERT INTO POSTAHSIL_DEL (PosTahsil_ID, BankaKart_FID, HESAPNO, BANKAHESAPADI, ISLEMTIPI, TARIH, OZELKOD, BELGENO, SERINO, TUTAR, Fatura_FID, PARABIRIMI, CARIDOVIZI, ACIKLAMA, CARIKODU, CARIADI,
                          CARIKURU, ISLEMKURU, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, BankaIslem_FID, TAKSITSAYISI, KARTSAHIBI, BANKAADI, KENDIBANKASI,
                          BASKABANKA, CALISMASEKLI, DONEMNO, CariKart_FID, ISLEMKODU, BakiyeBorc, BakiyeAlacak, Plasiyer_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, SAAT, Upt_Flg, Muhasebe)
    SELECT     PosTahsil_ID, BankaKart_FID, HESAPNO, BANKAHESAPADI, ISLEMTIPI, TARIH, OZELKOD, BELGENO, SERINO, TUTAR, Fatura_FID, PARABIRIMI, CARIDOVIZI, ACIKLAMA, CARIKODU, CARIADI,
                          CARIKURU, ISLEMKURU, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, BankaIslem_FID, TAKSITSAYISI, KARTSAHIBI, BANKAADI, KENDIBANKASI,
                          BASKABANKA, CALISMASEKLI, DONEMNO, CariKart_FID, ISLEMKODU, BakiyeBorc, BakiyeAlacak, Plasiyer_FID, FaizTarihi, VadeUygula, VFDekontisl_FID, SAAT, Upt_Flg, Muhasebe
    FROM         deleted
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_POSTAHSIL_After_Delete.md`</small>
