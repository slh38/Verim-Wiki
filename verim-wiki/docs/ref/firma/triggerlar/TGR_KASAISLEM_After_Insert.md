# TGR_KASAISLEM_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa kartı giren/çıkan (yalnız kasa dövizinde), virman/döviz karşılık kaydı, bankaya yatan/çekilende BANKAISLEM, cari (ters yön), taksit/kredi carisi, INDMASHIZ.

## Trigger bilgisi

- **Tablo:** [KASAISLEM](../tablolar/KASAISLEM.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BankaKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, ISLEMKURU, IslemKodu, KasaIslem_FID, KasaKart_FID, OZELKOD, PARABIRIMI, SAAT, SERINO, TARIH, TLALACAK, TLBORC`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC, SONISLEMTRH, TLALACAK, TLBORC`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BankaIslem_FID, CARIDOVIZI, CARIKURU, DONEMNO, DOVIZALACAK, DOVIZBORC, HESAPADI, HESAPKODU, ISLEMKURU, IslemKodu, KarsiKasaIslem_FID, KarsiKasaKart_FID, KasaFisi_FID, KasaKart_FID, MasrafDekontIsl_FID, OZELKOD, PARABIRIMI, SAAT, SERINO, TAHSILTUTARI, TARIH, TLALACAK, TLBORC, TMP_Virman`
- [KASAKART](../tablolar/KASAKART.md) — kolonlar: `CIKAN, GIREN`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `FISEAITTOPLAM, KALAN_ALACAK, KALAN_BORC`

## Okuduğu tablolar / view'lar

- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `SISTEMDOVIZI`

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md), [SP$FindnonNumericPartOfSeriNo](../prosedurler/SP$FindnonNumericPartOfSeriNo.md), [SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md), [SP$SeriNoArttir](../prosedurler/SP$SeriNoArttir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 291c8a2b81)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_KASAISLEM_After_Insert]
       ON  dbo.KASAISLEM
       after INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    DECLARE @insertedIslemKodu			varchar(25),
    		@islemKodu					varchar(25),
    		@insertedKasaIslem_ID		int,
    		@insertedKasaKart_FID		int,
    		@insertedKarsiKasaIslem_FID int,
    		@insertedKasaKodu			varchar(20),
    		@insertedCariKart_FID		int,
    		@insertedKasaAdi			varchar(75),
    		@insertedSeriNo				varchar(20),
    		@newKasaIslem_ID			int,
    		@newBankaIslem_ID			int,
    		@insertedBankaIslem_FID		int,
    		@insertedParaBirimi			varchar(5),
    		@ilgiliKasaParaBirimi		varchar(5),
    		@sistemDovizi				varchar(5),
    		@aciklama					varchar(100),
    		@islemKuru					DECIMAL(18,6),
    		@insertedDovizAlacak		DECIMAL(18,6),
    		@insertedDovizBorc			DECIMAL(18,6),
    		@insertedTLAlacak			DECIMAL(18,6),
    		@insertedTLBorc				DECIMAL(18,6),
    		@insertedAlacak				DECIMAL(18,6),
    		@insertedBorc				DECIMAL(18,6),
    		@insertedTaksitPlani_FID	int,
    		@insertedTaksitPlaniDT_FID	int,
    		@insertedKrediCariKart_FID	int,
    		@moneyTemp					DECIMAL(18,6),
    		@insertedAciklama			varchar(100),
    		@moneyTemp2					DECIMAL(18,6),
    		@insertedIndMasHiz_FID		int
    
    DECLARE @sonSeriNo nvarchar(20), @artmisSeriNo nvarchar(20), @unNumericPart_ch nvarchar(20)
    
    SELECT  @insertedIslemKodu			= IslemKodu,
    		@insertedCariKart_FID		= CariKart_FID,
    		@insertedKasaIslem_ID		= KasaIslem_ID,
    		@insertedKasaKart_FID		= KasaKart_FID,
    		@insertedKarsiKasaIslem_FID = KarsiKasaIslem_FID,
    		@insertedBankaIslem_FID		= BankaIslem_FID,
    		@insertedIslemKodu			= IslemKodu,
    		@islemKuru					= ISLEMKURU,
    		@insertedSeriNo				= SERINO,
    		@insertedParaBirimi			= PARABIRIMI,
    		@insertedDovizBorc			= coalesce(DOVIZBORC,0),
    		@insertedDovizAlacak		= coalesce(DOVIZALACAK,0),
    		@insertedTLBorc				= coalesce(TLBORC,0),
    		@insertedTLAlacak			= coalesce(TLALACAK,0),
    		@insertedBorc				= coalesce(BORC,0),
    		@insertedAlacak				= coalesce(ALACAK,0),
    		@insertedTaksitPlani_FID	= TaksitPlani_FID,
    		@insertedTaksitPlaniDT_FID	= TaksitPlaniDT_FID,
    		@insertedAciklama			= ACIKLAMA,
    		@insertedKrediCariKart_FID	= KrediCariKart_FID,
    		@insertedIndMasHiz_FID		= IndMasHiz_FID
    	FROM inserted
    
    SELECT @sistemDovizi = SISTEMDOVIZI FROM SECENEK
    
    SELECT  @insertedKasaKodu		= KASAKART.KASAKODU,
    		@insertedKasaAdi		= KASAKART.KASAADI,
    		@ilgiliKasaParaBirimi	= KASAKART.PARABIRIMI
    	FROM KASAKART
    	WHERE KasaKart_ID = @insertedKasaKart_FID
    
    IF @insertedParaBirimi = @ilgiliKasaParaBirimi
    BEGIN
    	UPDATE KASAKART SET GIREN = coalesce(GIREN, 0) + coalesce(@insertedBorc, 0),
    						CIKAN = coalesce(CIKAN, 0) + coalesce(@insertedAlacak, 0)
    		WHERE KASAKART.KasaKart_ID = @insertedKasaKart_FID
    END
    
    if		@insertedIslemKodu	= 'KS_VirmanAlacak'		SET @islemKodu = 'KS_VirmanBorc'
    else if @insertedIslemKodu	= 'KS_VirmanBorc'		SET @islemKodu = 'KS_VirmanAlacak'
    else if @insertedIslemKodu	= 'KS_BankayaYatan'		SET @islemKodu = 'BN_KasadanYatan'
    else if @insertedIslemKodu	= 'KS_BankadanCekilen'	SET @islemKodu = 'BN_KasayaAktarilan'
    else if @insertedIslemKodu	= 'KS_DovizAlis'		SET @islemKodu = 'KS_DovizAlisE'
    else if @insertedIslemKodu	= 'KS_DovizSatis'		SET @islemKodu = 'KS_DovizSatisA'
    
    --// Karşı kasa işlemi oluşturur
    IF (@insertedIslemKodu = 'KS_VirmanBorc' or @insertedIslemKodu = 'KS_VirmanAlacak') and (@insertedKarsiKasaIslem_FID is null)
    BEGIN
    
    	EXEC DBO.SP$FindnonNumericPartOfSeriNo @insertedSeriNo, @unNumericPart_ch OUT
    	EXEC DBO.SP$GetLastSeriNo 'KASAISLEM', 'SERINO', @unNumericPart_ch, @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO KASAISLEM(KasaKart_FID, IslemKodu, HESAPKODU, TARIH, SAAT, BELGENO, OZELKOD, ACIKLAMA, BORC, ALACAK,
    						  TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, KarsiKasaIslem_FID, CARIDOVIZI, KarsiKasaKart_FID,
    						  SERINO, KasaFisi_FID, HESAPADI, MasrafDekontIsl_FID, TAHSILTUTARI, DONEMNO)
    
    	SELECT				  KarsiKasaKart_FID, @islemKodu, @insertedKasaKodu, TARIH, SAAT, BELGENO, OZELKOD, ACIKLAMA, ALACAK, BORC,
    						  TLALACAK, TLBORC, DOVIZALACAK, DOVIZBORC, PARABIRIMI, ISLEMKURU, CARIKURU, @insertedKasaIslem_ID, CARIDOVIZI, KasaKart_FID,
    						  @artmisSeriNo, KasaFisi_FID, @insertedKasaAdi, MasrafDekontIsl_FID, TAHSILTUTARI, DONEMNO
    	FROM inserted
    
    	SELECT @newKasaIslem_ID = KASAISLEM.KasaIslem_ID FROM KASAISLEM WHERE KarsiKasaIslem_FID = @insertedKasaIslem_ID
    
    	UPDATE KASAISLEM SET KarsiKasaIslem_FID = @newKasaIslem_ID, TMP_Virman = 1 WHERE KasaIslem_ID = @insertedKasaIslem_ID
    END
    
    --// banka işlem fişi oluşturur
    ELSE IF (@insertedIslemKodu = 'KS_BankayaYatan' or @insertedIslemKodu = 'KS_BankadanCekilen') and (@insertedBankaIslem_FID is null)
    BEGIN
    
    	EXEC DBO.SP$FindnonNumericPartOfSeriNo @insertedSeriNo, @unNumericPart_ch OUT
    	EXEC DBO.SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', @unNumericPart_ch, @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO BANKAISLEM(BankaKart_FID, BANKAHESAPNO, BANKAHESAPADI, ISLEMKodu, TARIH, SAAT, OZELKOD, BELGENO, ACIKLAMA, BORC, ALACAK, TLBORC, TLALACAK,
    					  DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, SERINO, KasaKart_FID, KasaIslem_FID, DONEMNO)
    
    	SELECT			       BankaKart_FID, HESAPKODU, HESAPADI, @islemKodu, TARIH, SAAT, OZELKOD, BELGENO, @insertedAciklama	, ALACAK, BORC, TLALACAK, TLBORC, DOVIZALACAK,
    						   DOVIZBORC, PARABIRIMI, ISLEMKURU, @artmisSeriNo, KasaKart_FID, KasaIslem_ID, DONEMNO
    	FROM inserted
    
    	SELECT @newBankaIslem_ID = BANKAISLEM.BankaIslem_ID FROM BANKAISLEM WHERE BANKAISLEM.KasaIslem_FID = @insertedKasaIslem_ID
    
    	UPDATE KASAISLEM SET KASAISLEM.BankaIslem_FID = @newBankaIslem_ID WHERE KasaIslem_ID = @insertedKasaIslem_ID
    END
    
    --// karşı kasa işlemi oluşturur
    ELSE IF (@insertedIslemKodu = 'KS_DovizAlis' or @insertedIslemKodu = 'KS_DovizSatis') and (@insertedKarsiKasaIslem_FID is null)
    BEGIN
    
    	EXEC DBO.SP$FindnonNumericPartOfSeriNo @insertedSeriNo, @unNumericPart_ch OUT
    	EXEC DBO.SP$GetLastSeriNo 'KASAISLEM', 'SERINO', @unNumericPart_ch, @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	if @insertedIslemKodu = 'KS_DovizAlis'
    		SET @aciklama = @insertedIslemKodu + 'A  (' + cast((cast(ROUND((SELECT BORC FROM inserted),4) AS decimal(18,2))) as varchar(12)) + (SELECT PARABIRIMI FROM inserted) + ' Kur =' + cast(ROUND(@islemKuru, 4) as varchar(12)) + ')'
    
    	else if @insertedIslemKodu = 'KS_DovizSatis'
    		SET @aciklama = @insertedIslemKodu + 'E  (' + cast((cast(ROUND((SELECT ALACAK FROM inserted),4) AS decimal(18,2))) as varchar(12)) + (SELECT PARABIRIMI FROM inserted) + ' Kur =' + cast(ROUND(@islemKuru,4) as varchar(12)) + ')'
    
    	INSERT INTO KASAISLEM(KasaKart_FID, KarsiKasaIslem_FID, KarsiKasaKart_FID, HESAPKODU, HESAPADI, TARIH, IslemKodu, BORC, ALACAK,
    					  SAAT, BELGENO, OZELKOD, ACIKLAMA, PARABIRIMI, ISLEMKURU, SERINO, KasaFisi_FID, DONEMNO)
    
    	SELECT			      KasaKart_FID, @insertedKasaIslem_ID , KasaKart_FID, HESAPKODU, HESAPADI, TARIH, @islemKodu, ALACAK*ISLEMKURU, BORC*ISLEMKURU,
    					  SAAT, BELGENO, OZELKOD, @aciklama, @sistemDovizi, ISLEMKURU, @artmisSeriNo, KasaFisi_FID, DONEMNO
    	FROM inserted
    
    	SELECT @newKasaIslem_ID = KASAISLEM.KasaIslem_ID FROM KASAISLEM WHERE KarsiKasaIslem_FID = @insertedKasaIslem_ID
    
    	UPDATE KASAISLEM SET KarsiKasaIslem_FID = @newKasaIslem_ID, KarsiKasaKart_FID = KasaKart_FID WHERE KasaIslem_ID = @insertedKasaIslem_ID
    END
    
    IF (@insertedKrediCariKart_FID IS NOT NULL)
    BEGIN
    	IF (@insertedIslemKodu = 'KS_TaksitTahsilat')
    	BEGIN
    		UPDATE CARIKART SET KREDIALACAK	= coalesce(KREDIALACAK, 0)	+ coalesce(@insertedDovizBorc, 0)
    			WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID
    
    		IF @insertedTaksitPlaniDT_FID IS NOT NULL
    			UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0)	+ coalesce(@insertedDovizBorc, 0) ,
    									 KALAN_BORC  = coalesce(KALAN_BORC, 0)	- coalesce(@insertedDovizBorc, 0)
    				WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @insertedTaksitPlaniDT_FID
    
    		EXEC DBO.SP$BakimTaksitToplamlariWithID @insertedKrediCariKart_FID; -- EXEC DBO.SP$TaksitTahsilatlariniDagit @insertedKrediCariKart_FID, @insertedDovizBorc
    	END
    	ELSE
    	IF (@insertedIslemKodu = 'KS_TaksitOdeme')
    	BEGIN
    		UPDATE CARIKART SET KREDIBORC	= coalesce(KREDIBORC, 0)	+ coalesce(@insertedDovizAlacak, 0)
    			WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID
    
    		IF @insertedTaksitPlaniDT_FID IS NOT NULL
    			UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0)	+ coalesce(@insertedDovizAlacak, 0),
    									 KALAN_ALACAK  = coalesce(KALAN_ALACAK, 0)	- coalesce(@insertedDovizAlacak, 0)
    				WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @insertedTaksitPlaniDT_FID
    
    		EXEC DBO.SP$BakimTaksitToplamlariWithID @insertedKrediCariKart_FID; -- EXEC DBO.SP$TaksitOdemeleriniDagit @insertedKrediCariKart_FID, @insertedDovizAlacak
    	END
    END
    ELSE
    IF (@insertedCariKart_FID IS NOT NULL) and (@insertedTaksitPlani_FID IS NULL)
    BEGIN
    	UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizBorc, 0),
    						TLBORC	= coalesce(TLBORC, 0)		+ coalesce(@insertedTLAlacak, 0),
    						TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLBorc, 0),
    						SONISLEMTRH = (SELECT MAX(KASAISLEM.TARIH) FROM KASAISLEM WHERE CariKart_FID = @insertedCariKart_FID)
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
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_KASAISLEM_After_Insert.md`</small>
