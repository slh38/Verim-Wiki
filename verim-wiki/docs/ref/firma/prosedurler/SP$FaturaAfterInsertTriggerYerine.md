# SP$FaturaAfterInsertTriggerYerine

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> TGR_FaturaDT_After_Insert'in SP sürümü — trigger atlanarak (Context_Info) toplu yazılmış bir fatura satırı için irsaliye bağlama, stok, sipariş ve alt stok güncellemelerini sonradan yapar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaDT_ID` | int |  |

## Açıklama

Parametre: `@FaturaDT_ID`. Trigger'daki mantığın aynısını tek satır için çalıştırır; ek olarak `SP$SiparisDurumuAyarla_SiparisSatirinaGore`, `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore`, `SP$AltStokToplamlariniHesapla`, son alış/satış fiyatı fonksiyonlarını çağırır.

Kullanım senaryosu: Toplu aktarım/senkron sırasında `Context_Info 0x55555` ile trigger'lar kapatılır, kayıtlar yazılır, sonra her satır için bu SP çağrılır.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, KRS_KONSINYE`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, AlinanKonsinye, Kalite, SATISFIYATI, SonHareketTarihi, VerilenKonsinye`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[FN$SonAlisMaliyeti](../fonksiyonlar/FN$SonAlisMaliyeti.md), [FN$SonSatisFiyati](../fonksiyonlar/FN$SonSatisFiyati.md), [SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md), [SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md), [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash bd854ef3c6)"

    ````sql
    
    
    
    CREATE PROC [SP$FaturaAfterInsertTriggerYerine]
    (
    	@FaturaDT_ID int
    )
    AS
    
    BEGIN
    
    	DECLARE @IRSALIYENO							varchar(20),
    			@Inserted_ISLEMKODU					varchar(25),
    			@DRM								varchar(1),
    			@Inserted_FaturaDT_ID				int,
    			@Inserted_Fatura_FID				int,
    			@Irsaliye_FID						int,
    			@inserted_SiparisDT_FID				int,
    			@inserted_SiparisDT_FID2			int,
    			@Inserted_FaturaDT_Is_Irsaliyeden	bit,
    			@fatura_ISLEMKODU					varchar(25),
    			@inserted_Fatura_ID					int,
    			@irsaliye_HAREKETTURU				smallint,
    			@fatura_FaturaNo					varchar(25),
    			@yeniIrsaliye_IslemKodu				varchar(25),
    			@unNumericPart_ch					varchar(25),
    			@insertedStokKart_FID				int,
    			@insertedGirenMiktar				DECIMAL(18,6),
    			@insertedCikanMiktar				DECIMAL(18,6),
    			@sonSatismaliyet					DECIMAL(18,6),
    			@sonAlismaliyet						DECIMAL(18,6),
    			@dovizToplamMaliyet					DECIMAL(18,6),
    			@inserted_TURU						varchar(10),
    			@inserted_IndMasHiz_FID				int,
    			@inserted_StokDovizEderi			DECIMAL(18,6),
    			@Inserted_KonsinyeFaturaDT_FID		int,
    			@toplamMiktar						DECIMAL(18,6),
    			@konsinyeGiren						DECIMAL(18,6),
    			@konsinyeCikan						DECIMAL(18,6),
    			@KonsinyeFaturaDT_REFCARP			DECIMAL(18,6),
    			@KonsinyeFaturaDT_MIKTARI			DECIMAL(18,6),
    			@insertedYeniIrsaliyeNo				varchar(20),
    			@sonSatisFiyati						DECIMAL(18,6),
    			@sonAlisFiyati						DECIMAL(18,6),
    			@sonIslemTarihi						DATETIME,
    			@maliyet							DECIMAL(18,6);
    
    	SELECT  @inserted_SiparisDt_FID				= SiparisDT_FID,
    			@inserted_SiparisDt_FID2			= SiparisDT_FID2,
    			@Inserted_FaturaDT_ID				= FaturaDT_ID,
    			@inserted_Fatura_ID					= FaturaDT_ID,
    			@Inserted_Fatura_FID				= Fatura_FID,
    			@Inserted_ISLEMKODU					= ISLEMKODU,
    			@Inserted_FaturaDT_Is_Irsaliyeden	= IS_IRSALIYEDEN,
    			@Irsaliye_FID						= Irsaliye_FID,
    			@insertedStokKart_FID				= StokKart_FID,
    			@insertedGirenMiktar				= GIRENMIKTAR,
    			@insertedCikanMiktar				= CIKANMIKTAR,
    			@dovizToplamMaliyet					= DVZTOPLAMMALIYET,
    			@inserted_IndMasHiz_FID				= IndMasHiz_FID,
    			@inserted_TURU						= TURU,
    			@inserted_StokDovizEderi			= STOKDOVIZEDERI,
    			@Inserted_KonsinyeFaturaDT_FID		= KonsinyeFaturaDT_FID
    		FROM FATURADT
    		WHERE FaturaDT_ID = @FaturaDT_ID;
    
    
    	DECLARE @sonSeriNo nvarchar(25), @artmisSeriNo nvarchar(25);
    
    	IF @Inserted_ISLEMKODU = 'FT_Satis'
    		SELECT	@sonSatisFiyati = SonSatisFiyati,
    				@sonIslemTarihi = SonIslemTarihi from FN$SonSatisFiyati(@insertedStokKart_FID);
    
    	SET @maliyet = 0;
    	IF @Inserted_ISLEMKODU = 'FT_Alis' or @Inserted_ISLEMKODU = 'FT_AlisIK'
    		SET @maliyet = dbo.FN$SonAlisMaliyeti(@insertedStokKart_FID);
    
    	/*
    	SELECT  @Irsaliye_FID			= MAX(Irsaliye_ID) FROM IRSALIYE WHERE Fatura_FID = @Inserted_Fatura_FID;
    	SELECT  @irsaliye_HAREKETTURU	= MAX(HAREKETTURU) FROM IRSALIYE WHERE Fatura_FID = @Inserted_Fatura_FID;
    
    	SELECT  @fatura_IslemKodu		= ISLEMKODU,
    			@fatura_FaturaNo		= FATURANO,
    			@insertedYeniIrsaliyeNo = YeniIrsaliyeNO
    		  FROM FATURA WHERE Fatura_ID = @Inserted_Fatura_FID;
    
    	if @fatura_IslemKodu = 'FT_Alis'
    		SET @yeniIrsaliye_IslemKodu = 'IR_Alis'
    	ELSE IF @fatura_IslemKodu = 'FT_Satis'
    		SET @yeniIrsaliye_IslemKodu = 'IR_Satis'
    	if @fatura_IslemKodu = 'FT_AlisIade'
    		SET @yeniIrsaliye_IslemKodu = 'IR_AlisIade'
    	ELSE IF @fatura_IslemKodu = 'FT_SatisIade'
    		SET @yeniIrsaliye_IslemKodu = 'IR_SatisIade'
    	ELSE IF @fatura_IslemKodu = 'FT_Mustahsil'
    		SET @yeniIrsaliye_IslemKodu = 'IR_Mustahsil'
    
    
    	-- Eğer bu kayıt Fatura tarafından yapılmış ise (Fatura kaydedilirken Irsaliye otomatik oluşuyor)
    	-- O irsaliyenin Fatura_FID si var demektir, Bu kayıdın Fatura_FID'si ile Otomatik oluşan irsaliyenin Fatura_FID'si aynı
    	-- Bu durumda bu kayıdın Irsaliye_ID si bulduğumuz Irsaliye_ID dir. Ve İşlem kodu eğer Fatura dan geliyor ise İrsaliye
    	-- oluşmuş demektir ve bu kayıdı irsaliye master tablosuna bağlayabiliriz...
    
    	IF (@Irsaliye_FID IS NULL) and (@Inserted_FaturaDT_Is_Irsaliyeden = 0) and (@fatura_IslemKodu <> 'FT_VerilenFF') and (@fatura_IslemKodu <> 'FT_AlinanFF') and (@fatura_IslemKodu <> 'IR_EmanetGiris')  and (@fatura_IslemKodu <> 'IR_EmanetCikis') and (@Inserted_KonsinyeFaturaDT_FID is null)
    	BEGIN
    		IF (@insertedYeniIrsaliyeNo is null) OR (@insertedYeniIrsaliyeNo = '')
    		BEGIN
    			EXEC DBO.SP$FindnonNumericPartOfSeriNo @fatura_FaturaNo, @unNumericPart_ch OUT
    			EXEC DBO.SP$GetLastSeriNo 'IRSALIYE', 'IRSALIYENO', @unNumericPart_ch, @yeniIrsaliye_IslemKodu, @sonSeriNo OUT
    
    			SET @IRSALIYENO = @sonSeriNo;
    		END
    		ELSE IF (@insertedYeniIrsaliyeNo is not null) OR (@insertedYeniIrsaliyeNo <> '')
    			SET @IRSALIYENO = @insertedYeniIrsaliyeNo;
    
    
    		INSERT INTO IRSALIYE (Fatura_FID, CariKart_FID, Plasiyer_FID, SevkAdres_FID, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
    							  MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
    							  TEVKIFAT_KDVSI, TEVKIFAT,  HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
    							  DONEMNO, ISLEMKODU, IRSALIYENO, HAREKETTURU, DRM, GC_Tipi, ToplamMiktar, ToplamReferansMiktar, OzelKod_FID)
    
    		SELECT @Inserted_Fatura_FID, CariKart_FID, Plasiyer_FID, SevkAdres_FID, TARIH, DONEM, HESAPKODU, BELGENO, OZELKOD, KDV, ACIKLAMA,
    			   MASRAF, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, KDVDAHIL, CARIDOVIZI,
    			   TEVKIFAT_KDVSI, TEVKIFAT, HESAPADI, SAAT, SATICI, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, Depolar_FID, VADESI,
    			   DONEMNO, @yeniIrsaliye_IslemKodu, @IRSALIYENO, 0, 'F', GC_Tipi, ToplamMiktar, ToplamReferansMiktar, OzelKod_FID
    		FROM FATURA WHERE Fatura_ID = @Inserted_Fatura_FID;
    
    		SELECT  @Irsaliye_FID = MAX(Irsaliye_ID) FROM IRSALIYE WHERE (Fatura_FID = @Inserted_Fatura_FID) and (IRSALIYENO = @IRSALIYENO);
    	END
    
    	IF  @Inserted_ISLEMKODU = 'FT_Satis' or
    		@Inserted_ISLEMKODU = 'FT_Alis' or
    		@Inserted_ISLEMKODU = 'FT_AlisIade' or
    		@Inserted_ISLEMKODU = 'FT_SatisIade' or
    		@Inserted_ISLEMKODU = 'FT_Mustahsil'
    	BEGIN
    		SET Context_Info 0x55555;
    		UPDATE FATURADT Set Irsaliye_FID = @Irsaliye_FID, InsertTriggerProcCalisti = 1 WHERE (FaturaDT_ID = @Inserted_FaturaDT_ID) AND (IS_IRSALIYEDEN <> 1)
    		SET Context_Info 0x;
    	END
    
    	*/
    
    	-- Sipariş bağlatısı var ise ilgili Sipiriş satırını güncelle işlemleri
    
    	if COALESCE(@inserted_SiparisDT_FID, 0) <> 0
    		EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore @inserted_SiparisDT_FID
    
    	IF (@Inserted_ISLEMKODU = 'FT_Alis' or @Inserted_ISLEMKODU = 'FT_SatisIade' or @Inserted_ISLEMKODU = 'IR_Alis' or @Inserted_ISLEMKODU = 'IR_SatisIade' or @Inserted_ISLEMKODU = 'FT_Mustahsil') AND (@Inserted_ISLEMKODU NOT LIKE '%IR_Konsinye%') and (@fatura_IslemKodu NOT LIKE  '%IR_Emanet%')
    	BEGIN
    
    		IF (@inserted_TURU = 'Hizmet') and (@inserted_IndMasHiz_FID is not null)
    		BEGIN
    			UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID = @inserted_IndMasHiz_FID;
    		END
    		ELSE IF (@inserted_TURU = 'Masraf') and (@inserted_IndMasHiz_FID is not null)
    		BEGIN
    			UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID = @inserted_IndMasHiz_FID;
    		END
    		ELSE IF (@inserted_TURU = 'Iskonto') and (@inserted_IndMasHiz_FID is not null)
    		BEGIN
    			UPDATE INDMASHIZ SET BORC	= coalesce(BORC, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID = @inserted_IndMasHiz_FID
    		END
    
    	END
    	ELSE IF (@Inserted_ISLEMKODU = 'FT_Satis' or @Inserted_ISLEMKODU = 'FT_AlisIade' or @Inserted_ISLEMKODU = 'IR_Satis' or @Inserted_ISLEMKODU = 'IR_AlisIade') AND (@Inserted_ISLEMKODU NOT LIKE '%IR_Konsinye%') and (@fatura_IslemKodu NOT LIKE  '%IR_Emanet%')
    	BEGIN
    
    		IF (@inserted_TURU = 'Hizmet') and (@inserted_IndMasHiz_FID is not null)
    		BEGIN
    			UPDATE INDMASHIZ SET ALACAK	= coalesce(ALACAK, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID = @inserted_IndMasHiz_FID;
    		END
    		ELSE IF (@inserted_TURU = 'Masraf') and (@inserted_IndMasHiz_FID is not null)
    		BEGIN
    			UPDATE INDMASHIZ SET ALACAK	= coalesce(ALACAK, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID = @inserted_IndMasHiz_FID;
    		END
    		ELSE IF (@inserted_TURU = 'Iskonto') and (@inserted_IndMasHiz_FID is not null)
    		BEGIN
    			UPDATE INDMASHIZ SET ALACAK	= coalesce(ALACAK, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID = @inserted_IndMasHiz_FID
    		END
    	END;
    
    
    	SET @toplammiktar = 0;
    
    	IF @Inserted_KonsinyeFaturaDT_FID is not null
    	begin
    
    		SELECT  @KonsinyeFaturaDT_MIKTARI = MIKTARI,
    				@KonsinyeFaturaDT_REFCARP = REFCARP
    		   FROM FATURADT WHERE FaturaDT_ID = @Inserted_KonsinyeFaturaDT_FID;
    
    		SELECT  @konsinyeGiren = SUM(GIRENMIKTAR),
    				@konsinyeCikan = SUM(CIKANMIKTAR)
    		   FROM FATURADT WHERE KonsinyeFaturaDT_FID = @Inserted_KonsinyeFaturaDT_FID;
    
    		Set @toplamMiktar = COALESCE(@konsinyeGiren,0) + COALESCE(@konsinyeCikan,0); -- alanlardan sadece birisi sadece 0 ın üstünde olabilir, o yüzden topladım. Şimdi hangi alan 0 ın üstünde diye if'lerle boğuşmamak için...
    
    		IF (@Inserted_ISLEMKODU LIKE '%Alis%') OR (@Inserted_ISLEMKODU LIKE '%KonsinyeGirisIade%') OR (@Inserted_ISLEMKODU LIKE '%Mustahsil%')
    			UPDATE FATURADT	SET GIRENMIKTAR = (@KonsinyeFaturaDT_MIKTARI * @KonsinyeFaturaDT_REFCARP) - @toplamMiktar , KRS_KONSINYE = @toplamMiktar WHERE (FaturaDT_ID = @Inserted_KonsinyeFaturaDT_FID);
    		ELSE IF (@Inserted_ISLEMKODU LIKE '%Satis%') OR (@Inserted_ISLEMKODU LIKE '%KonsinyeCikisIade%')
    			UPDATE FATURADT	SET CIKANMIKTAR = (@KonsinyeFaturaDT_MIKTARI * @KonsinyeFaturaDT_REFCARP) - @toplamMiktar , KRS_KONSINYE = @toplamMiktar WHERE (FaturaDT_ID = @Inserted_KonsinyeFaturaDT_FID);
    
    		UPDATE STOKKART SET AlinanKonsinye	= CASE WHEN ((@Inserted_ISLEMKODU = 'IR_KonsinyeGiris') OR (@Inserted_ISLEMKODU = 'IR_EmanetGiris')) then (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ) else AlinanKonsinye end,
    							VerilenKonsinye = CASE WHEN ((@Inserted_ISLEMKODU = 'IR_KonsinyeCikis') OR (@Inserted_ISLEMKODU = 'IR_EmanetCikis')) then (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ) else VerilenKonsinye end,
    							Kalite			= CASE WHEN KaliteBilgisi = 1 then (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and (IslemKodu LIKE '%IR_Emanet%')) else Kalite end
    			WHERE STOKKART.StokKart_ID = @insertedStokKart_FID;
    	end;
    
    	UPDATE STOKKART SET SonHareketTarihi= CASE WHEN @Inserted_ISLEMKODU = 'FT_Satis' THEN @sonIslemTarihi else SonHareketTarihi END,
    						SATISFIYATI		= CASE WHEN @Inserted_ISLEMKODU = 'FT_Satis' THEN @sonSatisFiyati else SATISFIYATI END,
    						ALISFIYATI		= CASE WHEN COALESCE(@maliyet, 0) > 0 THEN @maliyet else ALISFIYATI END
    	WHERE STOKKART.StokKart_ID = @insertedStokKart_FID;
    
    
    	IF @inserted_SiparisDT_FID2 is not null
    		EXEC DBO.SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore @inserted_SiparisDT_FID, @inserted_SiparisDT_FID2;
    
    
    	IF EXISTS (SELECT AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = @insertedStokKart_FID)
    		EXEC DBO.SP$AltStokToplamlariniHesapla @insertedStokKart_FID;
    
    	-- EXEC DBO.SP$AltStokToplamlariniHesaplaWithSiparis @insertedStokKart_FID;
    	-- EXEC DBO.SP$AltStokToplamlariniHesapla2 @insertedStokKart_FID;
    	-- EXEC DBO.SP$AltStokToplamlariniHesaplaWithSiparis2 @insertedStokKart_FID;
    
    	------------------------------------------------------------------------------------------------------------------------
    		-- SET NOCOUNT ON added to prevent extra result sets from
    		-- interfering with SELECT statements.
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$FaturaAfterInsertTriggerYerine.md`</small>
