# TGR_CEKBORDRO_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bordro eklenince cari borç/alacak ve kasa/banka tahsil-ödeme türlerinde KASAISLEM/BANKAISLEM kaydı.

## Trigger bilgisi

- **Tablo:** [CEKBORDRO](../tablolar/CEKBORDRO.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAHESAPADI, BANKAHESAPNO, BORC, BankaKart_FID, CekBordro_FID, DOVIZALACAK, DOVIZBORC, ISLEMKURU, IslemKodu, OzelKod_FID, PARABIRIMI, SAAT, SERINO, TARIH, TLALACAK, TLBORC`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, SONISLEMTRH`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BORC, CekBordro_FID, DOVIZALACAK, DOVIZBORC, ISLEMKURU, IslemKodu, KasaKart_FID, OzelKod_FID, PARABIRIMI, SAAT, SERINO, TARIH, TLALACAK, TLBORC`

## Okuduğu tablolar / view'lar

- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `CariKart_FID, TARIHI`

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md), [SP$SeriNoArttir](../prosedurler/SP$SeriNoArttir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6f29dded5c)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_CEKBORDRO_After_Insert]
       ON  [dbo].[CEKBORDRO]
       after INSERT
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @insertedCariKart_FID		int,
    		@insertedDovizBorc			decimal(18,6),
    		@insertedDovizAlacak		decimal(18,6),
    		@inserted_DurumKodu			varchar(20),
    		@inserted_CekBordro_ID		int,
    		@islemKodu					varchar(25),
    		@islemSaati					time(0),
    		@islemTarihi				date,
    		@provizyon					decimal(18,6),
    		@bordroTutari				decimal(18,6),
    		@bordroParabirimi			varchar(5),
    		@bordroIslemKuru			decimal(18,6),
    		@bordroTarihi				date,
    		@inserted_IslemKodu			varchar(25),
    		@inserted_BordroTarihi		date,
    		@inserted_BordroSaati		time(0),
    		@bordroSeriNo				varchar(25),
    		@sonSeriNo					varchar(25),
    		@artmisSeriNo				varchar(25),
    		@ozelkod_FID					int
    
    SET 	@islemSaati					= CONVERT( TIME(0), GETDATE() );
    SET 	@islemTarihi				= CONVERT( DATE, GETDATE() );
    
    SELECT  @inserted_CekBordro_ID		= CekBordro_ID,
    		@inserted_IslemKodu			= IslemKodu,
    		@inserted_BordroTarihi		= TARIHI,
    		@bordroTutari				= TOPLAMTUTAR,
    		@bordroIslemKuru			= ISLEMKURU,
    		@bordroParabirimi			= PARABIRIMI,
    		@bordroSeriNo				= SERINO,
    		@insertedCariKart_FID		= inserted.CariKart_FID,
    		@ozelkod_FID				= inserted.OzelKod_FID,
    		@insertedDovizBorc			= coalesce(inserted.DOVIZBORC,0),
    		@insertedDovizAlacak		= coalesce(inserted.DOVIZALACAK,0)
    	FROM inserted
    
    
    IF (@inserted_IslemKodu = 'CK_CekTahsilKasa') or (@inserted_IslemKodu = 'CK_SenetTahsilKasa')
    BEGIN
    
    	IF @inserted_IslemKodu = 'CK_CekTahsilKasa'
    	   SET @islemKodu = 'KS_CekTahsil'
    	ELSE
    	   SET @islemKodu = 'KS_SenetTahsil'
    
    	EXEC DBO.SP$GetLastSeriNo 'KASAISLEM', 'SERINO', '' , @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO KASAISLEM (KasaKart_FID, IslemKodu, TARIH, SAAT
    						  ,ACIKLAMA, BORC, DOVIZBORC, TLBORC, PARABIRIMI, ISLEMKURU, SERINO, OzelKod_FID,CekBordro_FID
    						  )
    	SELECT			   KasaKart_FID, @islemKodu, @inserted_BordroTarihi, @islemSaati
    					  ,@bordroSeriNo + ' Seri nolu, ' + coalesce( RTRIM(CAST(@inserted_BordroTarihi as varchar(20))), '?') + ' tarihli belge.'
    					  ,@bordroTutari, @insertedDovizBorc, @insertedDovizBorc, @bordroParabirimi, @bordroIslemKuru , @artmisSeriNo, @ozelkod_FID,CekBordro_ID
    	FROM inserted
    END
    
    ELSE IF (@inserted_IslemKodu = 'CK_CekTahsilBanka') or (@inserted_IslemKodu = 'CK_SenetTahsilBanka')
    BEGIN
    
    	IF @inserted_IslemKodu = 'CK_CekTahsilBanka'
    	   SET @islemKodu = 'BN_CekTahsil'
    	ELSE
    	   SET @islemKodu = 'BN_SenetTahsil'
    
    	EXEC DBO.SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', '' , @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO BANKAISLEM (BankaKart_FID, IslemKodu, TARIH, SAAT, ACIKLAMA
    						  ,BORC, DOVIZBORC, TLBORC, PARABIRIMI, ISLEMKURU, SERINO, OzelKod_FID, CekBordro_FID, BANKAHESAPNO,BANKAHESAPADI
    						  )
    	SELECT			   BankaKart_FID, @islemKodu, @inserted_BordroTarihi, @islemSaati
    					  ,@bordroSeriNo + ' Seri nolu, ' + coalesce( RTRIM(CAST(@inserted_BordroTarihi as varchar(20))), '?') + ' tarihli belge.'
    					  ,@bordroTutari, @insertedDovizBorc, @insertedDovizBorc, @bordroParabirimi, @bordroIslemKuru , @artmisSeriNo, @ozelkod_FID,CekBordro_ID,HESAPKODU,HESAPADI
    	FROM inserted
    END
    ELSE IF (@inserted_IslemKodu = 'CK_CekOdemeBanka') or (@inserted_IslemKodu = 'CK_SenetOdemeBanka')
    BEGIN
    
    	IF @inserted_IslemKodu = 'CK_CekOdemeBanka'
    	   SET @islemKodu = 'BN_CekOdemeBanka'
    	ELSE
    	   SET @islemKodu = 'BN_SenetOdemeBanka'
    
    	EXEC DBO.SP$GetLastSeriNo 'BANKAISLEM', 'SERINO', '' , @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO BANKAISLEM (BankaKart_FID, IslemKodu, TARIH, SAAT, ACIKLAMA
    						  ,ALACAK, DOVIZALACAK, TLALACAK, PARABIRIMI, ISLEMKURU, SERINO, OzelKod_FID, CekBordro_FID,BANKAHESAPNO,BANKAHESAPADI
    						  )
    	SELECT			   BankaKart_FID, @islemKodu, @inserted_BordroTarihi, @islemSaati
    					  ,@bordroSeriNo + ' Seri nolu, ' + coalesce( RTRIM(CAST(@inserted_BordroTarihi as varchar(20))), '?') + ' tarihli belge.'
    					  ,@bordroTutari, @insertedDovizBorc, @insertedDovizBorc, @bordroParabirimi, @bordroIslemKuru , @artmisSeriNo, @ozelkod_FID,CekBordro_ID,HESAPKODU,HESAPADI
    	FROM inserted
    END
    ELSE IF (@inserted_IslemKodu = 'CK_CekOdemeKasa') OR (@inserted_IslemKodu = 'CK_SenetOdemeKasa')
    BEGIN
    
    	IF @inserted_IslemKodu = 'CK_CekOdemeKasa'
    	   SET @islemKodu = 'KS_CekOdeme'
    	else
    	   SET @islemKodu = 'KS_SenetOdeme';
    
    
    	EXEC DBO.SP$GetLastSeriNo 'KASAISLEM', 'SERINO', '' , @islemKodu, @sonSeriNo OUT
    	EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
    
    	INSERT INTO KASAISLEM (KasaKart_FID, IslemKodu, TARIH, SAAT
    						  ,ACIKLAMA, ALACAK, DOVIZALACAK, TLALACAK, PARABIRIMI, ISLEMKURU, SERINO, OzelKod_FID, CekBordro_FID
    						  )
    	SELECT			   KasaKart_FID, @islemKodu, @inserted_BordroTarihi, @islemSaati
    					  ,@bordroSeriNo + ' Seri nolu, ' + coalesce( RTRIM(CAST(@inserted_BordroTarihi as varchar(20))), '?') + ' tarihli belge.'
    					  ,@bordroTutari, @insertedDovizAlacak, @insertedDovizAlacak, @bordroParabirimi, @bordroIslemKuru , @artmisSeriNo, @ozelkod_FID, CekBordro_ID
    	FROM inserted
    END
    
    
    if @insertedCariKart_FID IS NOT NULL
    BEGIN
    	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(CEKBORDRO.TARIHI) FROM CEKBORDRO WHERE CariKart_FID = @insertedCariKart_FID),
    						BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizBorc, 0),
    						ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizAlacak, 0)
    		WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    END
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_CEKBORDRO_After_Insert.md`</small>
