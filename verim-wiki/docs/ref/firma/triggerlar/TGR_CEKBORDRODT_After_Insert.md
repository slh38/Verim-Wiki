# TGR_CEKBORDRODT_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bordro satırı eklenince CEKKART'ı oluşturur/günceller (durum, devir hesabı) ve tahsil/ödeme türlerinde kasa/banka kaydı yazar.

## Trigger bilgisi

- **Tablo:** [CEKBORDRODT](../tablolar/CEKBORDRODT.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, BankaKart_FID, CekBordroDT_FID, CekKart_FID, ISLEMKURU, IslemKodu, OZELKOD, PARABIRIMI, SAAT, SERINO, TARIH`
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md) — kolonlar: `CanDelete, CekKart_FID`
- [CEKKART](../tablolar/CEKKART.md) — kolonlar: `DEVIRHESAPADI, DEVIRHESAPKODU, DEVIRHESAPNO, DEVIRTARIHI, DURUMKODU`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, CekBordroDT_FID, CekKart_FID, ISLEMKURU, IslemKodu, KasaKart_FID, OZELKOD, PARABIRIMI, SAAT, SERINO, TARIH`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md), [SP$SeriNoArttir](../prosedurler/SP$SeriNoArttir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash dd5e84b534)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER dbo.[TGR_CEKBORDRODT_After_Insert]
       ON  [dbo].[CEKBORDRODT]
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @inserted_CekKart_FID		int,
    		@inserted_DurumKodu			varchar(20),
    		@inserted_CekBordro_ID		int,
    		@inserted_CekBordro_FID		int,
    		@inserted_CekBordroDT_ID	int,
    		@inserted_DevirKart_FID		int,
    		@inserted_DevirHesapKodu	varchar(20),
    		@inserted_DevirHesapAdi		varchar(75),
    		@inserted_DevirYeri			varchar(30),
    		@inserted_DevirTarihi		date,
    		@cekTurKodu					varchar(25),
    		@islemKodu					varchar(25),
    		@islemSaati					time(0),
    		@islemTarihi				date,
    		@provizyon					decimal(18,6),
    		@cekTutari					decimal(18,6),
    		@cekParabirimi				varchar(5),
    		@cekIslemKuru				decimal(18,6),
    		@cekTarihi					date,
    		@cekHesapAdi				varchar(75),
    		@cekinBankasi				int,
    		@inserted_IslemKodu			varchar(25),
    		@inserted_FisTuru			varchar(25),
    		@inserted_BordroTarihi		date,
    		@inserted_BordroSaati		time(0),
    		@real_CekKart_FID			int;
    
    
    DECLARE @sonSeriNo varchar(25), @artmisSeriNo varchar(25);
    
    SET 	@islemSaati					= CONVERT( TIME(0), GETDATE() );
    SET 	@islemTarihi				= CONVERT( DATE, GETDATE() );
    
    SELECT  @inserted_CekBordroDT_ID	= CekBordroDT_ID,
    		@inserted_CekBordro_ID		= CekBordro_FID,
    		@inserted_CekKart_FID		= CekKart_FID,
    		@inserted_DurumKodu			= DURUMKODU,
    		@inserted_DevirKart_FID		= DevirKart_FID,
    		@inserted_DevirYeri			= DEVIRYERI,
    		@inserted_DevirHesapKodu	= DVRHESAPKODU,
    		@inserted_DevirHesapAdi		= DVRHESAPADI,
    		@inserted_IslemKodu			= IslemKodu,
    		@inserted_FisTuru			= FISTURU,
    		@inserted_BordroTarihi		= ISLEMTARIHI,
    		@inserted_CekBordro_FID		= CekBordro_FID
    		FROM inserted;
    
    IF @inserted_IslemKodu is null
    	SET @inserted_IslemKodu = '';
    
    
    IF @inserted_CekKart_FID < 0
    	SELECT  @real_CekKart_FID = CekKart_ID
    			FROM CEKKART
    			WHERE TMP_Serino  = @inserted_CekKart_FID;
    ELSE IF @inserted_CekKart_FID > 0
    	SET @real_CekKart_FID  = @inserted_CekKart_FID;
    
    -- SET @inserted_BordroSaati = CONVERT( TIME(0), @inserted_BordroTarihi );
    
    IF (  (@inserted_IslemKodu = 'CK_CekTahsilKasa') or (@inserted_FisTuru = 'CK_CekTahsilKasa') or (@inserted_IslemKodu = 'CK_SenetTahsilKasa') or (@inserted_FisTuru = 'CK_SenetTahsilKasa')  ) AND @inserted_CekBordro_FID IS NULL
    BEGIN
    
    	SELECT	@cekTurKodu		= TURKODU,
    			@provizyon		= PROVIZYON,
    			@cekTarihi		= TARIH,
    			@cekTutari		= coalesce(ALACAK,0) + coalesce(BORC,0),
    			@cekParabirimi	= PARABIRIMI,
    			@cekIslemKuru	= ISLEMKURU,
    			@cekHesapAdi	= HESAPADI
    		FROM CEKKART WHERE CekKart_ID = @real_CekKart_FID
    
    	IF @CekTurKodu = 'CK_MusteriCeki'
    	   SET @islemKodu = 'KS_CekTahsil'
    	ELSE
    	   SET @islemKodu = 'KS_SenetTahsil'
    
    	EXEC DBO.SP$GetLastSeriNo 'KASAISLEM', 'SERINO', '' , @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO KASAISLEM (KasaKart_FID, IslemKodu, TARIH, SAAT, OZELKOD
    						  ,ACIKLAMA,BORC, PARABIRIMI, ISLEMKURU, SERINO, CekKart_FID, CekBordroDT_FID
    						  )
    		SELECT			   DevirKart_FID, @islemKodu, @inserted_BordroTarihi, @islemSaati, OZELKOD
    						  ,SUBSTRING ( @cekHesapAdi, 0 , 50 )  + ' adına, ' + coalesce( RTRIM(CAST(@cekTarihi as varchar(20))), '?') + ' vade tarihli belge.'
    						  ,@cekTutari - coalesce(@provizyon,0), @cekParabirimi, @cekIslemKuru , @artmisSeriNo, CekKart_FID, CekBordroDT_ID
    		FROM inserted
    END
    
    ELSE IF (  (@inserted_IslemKodu = 'CK_CekTahsilBanka') or (@inserted_FisTuru = 'CK_CekTahsilBanka') or (@inserted_IslemKodu = 'CK_SenetTahsilBanka') or (@inserted_FisTuru = 'CK_SenetTahsilBanka')  ) AND @inserted_CekBordro_FID IS NULL
    BEGIN
    
    	SELECT	@cekTurKodu		= TURKODU,
    			@provizyon		= PROVIZYON,
    			@cekTarihi		= TARIH,
    			@cekTutari		= coalesce(ALACAK,0) + coalesce(BORC,0),
    			@cekParabirimi	= PARABIRIMI,
    			@cekIslemKuru	= ISLEMKURU,
    			@cekHesapAdi	= HESAPADI
    		FROM CEKKART WHERE CekKart_ID = @real_CekKart_FID
    
    	IF @CekTurKodu = 'CK_MusteriCeki'
    	   SET @islemKodu = 'BN_CekTahsil'
    	ELSE
    	   SET @islemKodu = 'BN_SenetTahsil'
    
    	EXEC DBO.SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', '' , @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO BANKAISLEM (BankaKart_FID, IslemKodu, TARIH, SAAT, OZELKOD, ACIKLAMA
    						  ,BORC, PARABIRIMI, ISLEMKURU, SERINO, CekKart_FID, CekBordroDT_FID
    						  )
    		SELECT			   DevirKart_FID, @islemKodu, @inserted_BordroTarihi, @islemSaati, OZELKOD
    						  ,SUBSTRING ( @cekHesapAdi, 0 , 50 )   + ' adına, ' + coalesce( RTRIM(CAST(@cekTarihi as varchar(20))), '?') + ' vade tarihli belge.'
    						  ,@cekTutari - coalesce(@provizyon,0), @cekParabirimi, @cekIslemKuru , @artmisSeriNo, CekKart_FID, CekBordroDT_ID
    		FROM inserted
    END
    ELSE IF (  (@inserted_IslemKodu = 'CK_CekOdemeBanka') or (@inserted_FisTuru = 'CK_CekOdemeBanka') or (@inserted_IslemKodu = 'CK_SenetOdemeBanka') or (@inserted_FisTuru = 'CK_SenetOdemeBanka')  ) AND @inserted_CekBordro_FID IS NULL
    BEGIN
    
    	SELECT	@cekTurKodu		= TURKODU,
    			@provizyon		= PROVIZYON,
    			@cekTarihi		= TARIH,
    			@cekTutari		= coalesce(BORC,0),
    			@cekParabirimi	= PARABIRIMI,
    			@cekIslemKuru	= ISLEMKURU,
    			@cekHesapAdi	= HESAPADI,
    			@cekinBankasi	= BankaKart_FID
    		FROM CEKKART WHERE CekKart_ID = @real_CekKart_FID
    
    	IF @CekTurKodu = 'CK_KendiCekimiz'
    	   SET @islemKodu = 'BN_CekOdemeBanka'
    	ELSE
    	   SET @islemKodu = 'BN_SenetOdemeBanka'
    
    	EXEC DBO.SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', '' , @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO BANKAISLEM (BankaKart_FID, IslemKodu, TARIH, SAAT, OZELKOD, ACIKLAMA
    						  ,ALACAK, PARABIRIMI, ISLEMKURU, SERINO, CekKart_FID, CekBordroDT_FID
    						  )
    
    		SELECT			   @cekinBankasi, @islemKodu, @inserted_BordroTarihi, @islemSaati, OZELKOD
    						  ,SUBSTRING ( @cekHesapAdi, 0 , 50 )   + ' adına, ' + coalesce( RTRIM(CAST(@cekTarihi as varchar(20))), '?') + ' vade tarihli belge.'
    						  ,@cekTutari - coalesce(@provizyon,0), @cekParabirimi, @cekIslemKuru , @artmisSeriNo, CekKart_FID, CekBordroDT_ID
    		FROM inserted
    END
    ELSE IF (  (@inserted_IslemKodu = 'CK_SenetOdemeKasa') or (@inserted_FisTuru = 'CK_SenetOdemeKasa')  ) AND @inserted_CekBordro_FID IS NULL
    BEGIN
    
    	SELECT	@cekTurKodu		= TURKODU,
    			@provizyon		= PROVIZYON,
    			@cekTarihi		= TARIH,
    			@cekTutari		= coalesce(BORC,0),
    			@cekParabirimi	= PARABIRIMI,
    			@cekIslemKuru	= ISLEMKURU,
    			@cekHesapAdi	= HESAPADI,
    			@cekinBankasi	= BankaKart_FID
    		FROM CEKKART WHERE CekKart_ID = @real_CekKart_FID
    
    	IF @CekTurKodu = 'CK_KendiSenedimiz'
    	   SET @islemKodu = 'KS_SenetOdeme';
    
    	EXEC DBO.SP$GetLastSeriNo 'KASAISLEM', 'SERINO', '' , @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO KASAISLEM (KasaKart_FID, IslemKodu, TARIH, SAAT, OZELKOD
    						  ,ACIKLAMA,ALACAK, PARABIRIMI, ISLEMKURU, SERINO, CekKart_FID, CekBordroDT_FID
    						  )
    		SELECT			   DevirKart_FID, @islemKodu, @inserted_BordroTarihi, @islemSaati, OZELKOD
    						  ,SUBSTRING ( @cekHesapAdi, 0 , 50 )   + ' adına, ' + coalesce( RTRIM(CAST(@cekTarihi as varchar(20))), '?') + ' vade tarihli belge.'
    						  ,@cekTutari - coalesce(@provizyon,0), @cekParabirimi, @cekIslemKuru , @artmisSeriNo, CekKart_FID, CekBordroDT_ID
    		FROM inserted
    END
    
    IF @inserted_IslemKodu = 'CK_CekTahsilCiro'
    	UPDATE CEKKART
    		SET DURUMKODU		= @inserted_DurumKodu
    		WHERE CekKart_ID	= @real_CekKart_FID;
    ELSE IF @inserted_IslemKodu <> 'CK_CekTahsilCiro'
    	UPDATE CEKKART
    		SET DURUMKODU		= @inserted_DurumKodu,
    			DEVIRHESAPADI	= @inserted_DevirHesapAdi,
    			DEVIRHESAPKODU	= @inserted_DevirHesapKodu,
    			DEVIRHESAPNO	= @inserted_DevirKart_FID,
    			DEVIRTARIHI		= @inserted_BordroTarihi
    		WHERE CekKart_ID	= @real_CekKart_FID
    
    IF @inserted_CekKart_FID < 0
    	UPDATE CEKBORDRODT SET CekKart_FID = @real_CekKart_FID WHERE CekKart_FID = @inserted_CekKart_FID;
    
    UPDATE CEKBORDRODT
    	SET CanDelete = 0
    	WHERE (CekKart_FID = @real_CekKart_FID) and (CekBordroDT_ID != @inserted_CekBordroDT_ID)
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_CEKBORDRODT_After_Insert.md`</small>
