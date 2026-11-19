# TGR_SiparisDT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırı değişince başlık durumunu (Karşılandı/Bekliyor/Kısmi/Sipariş Edildi) ve stok rezerv/beklenen toplamlarını günceller.

## Trigger bilgisi

- **Tablo:** [SIPARISDT](../tablolar/SIPARISDT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `BIRIMI, REFCARP`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `DURUMKODU`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BEKLENENSIPARIS, REZERVMIKAR, Upt_Flg`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md), [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-06-01 22:58:03 |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-06-08 15:35:26 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-05-05 16:07:44 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Brango  (hash 119014c22a)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_SiparisDT_After_Update]
       ON  [dbo].[SIPARISDT]
       AFTER UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT ON;
    
    	DECLARE @DRM						varchar(1),
    			@insertedSiparisDT_ID		int,
    			@insertedSiparisDT_FID		int,
    			@insertedMiktar				DECIMAL(18,6),
    			@insertedKalanMiktar		DECIMAL(18,6),
    			@insertedKarsilananMiktar	DECIMAL(18,6),
    			@insertedKarsilananTedarikMiktari   DECIMAL(18,6),
    			@deletedKarsilananTedarikMiktari    DECIMAL(18,6),
    			@insertedSiparislenenTedarikMiktari DECIMAL(18,6),
    			@deletedSiparislenenTedarikMiktari  DECIMAL(18,6),
    			@SiparisBekleyenTedarik				DECIMAL(18,6),
    			@insertedSiparis_FID		int,
    			@deletedSiparisDT_ID		int,
    			@deletedSiparis_FID			int,
    			@deletedMiktar				DECIMAL(18,6),
    			@deletedKalanMiktar			DECIMAL(18,6),
    			@deletedKarsilananMiktar	DECIMAL(18,6),
    			@insertedBekleyenMiktar		DECIMAL(18,6),
    			@deletedBekleyenMiktar		DECIMAL(18,6),
    			@insertedHazirMiktar		DECIMAL(18,6),
    			@deletedHazirMiktar			DECIMAL(18,6),
    			@insertedDurumKodu			VARCHAR(25),
    			@deletedDurumKodu			VARCHAR(25),
    			@insertedStokKart_FID		int,
    			@deletedStokKart_FID		int,
    			@insertedBIRIMI				varchar(10),
    			@insertedREFCARP			DECIMAL(18,6),
    			@deletedREFCARP				DECIMAL(18,6),
    			@insertedSiparis_ID			INT,
    			@insertedUpt_Flg			SMALLINT,
    			@deletedUpt_Flg				SMALLINT,
    			@varDecimal					DECIMAL(18,6),
    			@SiparislenenTedarik		DECIMAL(18,6),
    			@siparisDurumKodu			VARCHAR(25),
    			@insertedMiktar2			DECIMAL(18,6),
    			@insertedMiktar3			DECIMAL(18,6),
    			@deletedMiktar2				DECIMAL(18,6),
    			@deletedMiktar3				DECIMAL(18,6),
    			@insertedIslemKodu			VARCHAR(25),
    			@deletedIslemKodu			VARCHAR(25),
    			@insertedTedarikDurumKodu	VARCHAR(30),
    			@sonDurumKodu				VARCHAR(30);
    
    	SELECT 	@insertedSiparisDT_ID		= SiparisDT_ID,
    			@insertedSiparisDT_FID		= SiparisDT_FID,
    			@insertedSiparis_FID		= Siparis_FID,
    			@insertedMiktar				= COALESCE(MIKTARI, 0),
    			@insertedKalanMiktar		= COALESCE(KALAN, 0),
    			@insertedKarsilananMiktar	= COALESCE(KARSILANAN, 0) + COALESCE(DevirKarsilanan, 0),
    			@insertedBekleyenMiktar		= COALESCE(BEKLEYENMIKTAR, 0),
    			@insertedHazirMiktar		= COALESCE(HAZIRMIKTAR, 0),
    			@insertedDurumKodu			= DURUMKODU,
    			@insertedIslemKodu			= ISLEMKODU,
    			@insertedStokKart_FID		= StokKart_FID,
    			@insertedBIRIMI				= BIRIMI,
    			@insertedREFCARP			= COALESCE(REFCARP, 0),
    			@insertedUpt_Flg			= Upt_Flg,
    			@insertedMiktar2			= COALESCE(Miktar2, 0),
    			@insertedMiktar3			= COALESCE(Miktar3, 0),
    			@insertedKarsilananTedarikMiktari = COALESCE(KarsilananTedarikMiktari, 0 ),
    			@insertedSiparislenenTedarikMiktari = COALESCE(SiparislenenTedarikMiktari, 0)
    			FROM INSERTED;
    
    	SELECT 	@deletedMiktar				= COALESCE(MIKTARI, 0),
    			@deletedKalanMiktar			= COALESCE(KALAN, 0),
    			@deletedKarsilananMiktar	= COALESCE(KARSILANAN, 0) + COALESCE(DevirKarsilanan, 0),
    			@deletedBekleyenMiktar		= COALESCE(BEKLEYENMIKTAR, 0),
    			@deletedHazirMiktar			= COALESCE(HAZIRMIKTAR, 0),
    			@deletedREFCARP				= COALESCE(REFCARP, 0),
    			@deletedStokKart_FID		= StokKart_FID,
    			@deletedDurumKodu			= DURUMKODU,
    			@deletedIslemKodu			= ISLEMKODU,
    			@deletedUpt_Flg				= Upt_Flg,
    			@deletedMiktar2				= COALESCE(Miktar2, 0),
    			@deletedMiktar3				= COALESCE(Miktar3, 0),
    			@deletedKarsilananTedarikMiktari = COALESCE(KarsilananTedarikMiktari, 0 ),
    			@deletedSiparislenenTedarikMiktari = COALESCE(SiparislenenTedarikMiktari, 0 )
    			FROM DELETED;
    
    	SELECT @siparisDurumKodu = DURUMKODU FROM SIPARIS WHERE Siparis_ID = @insertedSiparis_FID;
    
    	SELECT @varDecimal = SUM(COALESCE(KALAN, 0)) FROM SIPARISDT WHERE (DURUMKODU <> 'SP_Tamamlandi') and (DURUMKODU <> 'SP_IptalEdildi') and
    	(SIPARISDT.Siparis_FID = @insertedSiparis_FID) AND COALESCE(KALAN, 0) > 0
    
    	SELECT @SiparislenenTedarik = SUM(COALESCE(SiparislenenTedarikMiktari, 0)) FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_FID) AND COALESCE(SiparislenenTedarikMiktari, 0) >= 0
    	SELECT @SiparisBekleyenTedarik = SUM(COALESCE(SiparisBekleyenTedarikMiktari, 0)) FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_FID)
    
    	IF ((COALESCE(@varDecimal, 0) ) <= 0)  AND (@insertedDurumKodu <> 'SP_Tamamlandi')
    		BEGIN
    			UPDATE SIPARIS SET DURUMKODU = 'SP_Karsilandi'
    			WHERE SIPARIS.Siparis_ID = @insertedSiparis_FID
    		END
    		ELSE IF (@insertedDurumKodu <> 'SP_Tamamlandi')
    			BEGIN
    			SELECT @varDecimal = SUM(COALESCE(KALAN, 0)) FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_FID) AND COALESCE(KALAN, 0) > 0
    
    			set @sonDurumKodu = 'SP_Bekliyor'
    
    				if @insertedIslemKodu = 'SP_Tedarik'
    				begin
    					if (@SiparislenenTedarik > 0) and (@SiparisBekleyenTedarik > 0)
    					set @sonDurumKodu = 'SP_KismiSiparis'
    					if @SiparisBekleyenTedarik <= 0
    					set @sonDurumKodu = 'SP_SiparisEdildi'
    
    				UPDATE SIPARIS SET DURUMKODU = @sonDurumKodu
    				WHERE SIPARIS.Siparis_ID = @insertedSiparis_FID AND (SIPARIS.DURUMKODU <> @sonDurumKodu)
    
    				end else begin
    
    				IF (COALESCE(@varDecimal, 0) ) > 0
    				UPDATE SIPARIS SET DURUMKODU = 'SP_Bekliyor'
    				WHERE SIPARIS.Siparis_ID = @insertedSiparis_FID AND (SIPARIS.DURUMKODU = 'SP_Karsilandi')
    
    				end
    		END;
    
    	UPDATE STOKKART SET REZERVMIKAR = (SELECT SUM( COALESCE(KALAN, 0) * COALESCE(REFCARP, 0))
    							FROM SIPARISDT
    							WHERE (StokKart_FID = @insertedStokKart_FID) AND (ISLEMKODU = 'SP_AlinanSiparis')
    							AND (DURUMKODU <> 'SP_IptalEdildi')
    							AND (DURUMKODU NOT LIKE '%Teklif%')
    							AND (DURUMKODU <> 'SP_OnayBekliyor')
    							AND (DURUMKODU <> 'SP_Karsilandi')
    							AND (KALAN <> 0)
    							AND (DURUMKODU <> 'SP_Tamamlandi')),
    							Upt_Flg = 2
    	WHERE StokKart_ID = @insertedStokKart_FID;
    
    	UPDATE STOKKART SET BEKLENENSIPARIS = (SELECT SUM( COALESCE(KALAN, 0) * COALESCE(REFCARP, 0) )
    							FROM SIPARISDT
    							WHERE (StokKart_FID = @insertedStokKart_FID) AND (ISLEMKODU = 'SP_VerilenSiparis')
    							AND (DURUMKODU <> 'SP_IptalEdildi')
    							AND (DURUMKODU NOT LIKE '%Teklif%')
    							AND (DURUMKODU <> 'SP_OnayBekliyor')
    							AND (KALAN <> 0)
    							AND (DURUMKODU <> 'SP_Tamamlandi')),
    							Upt_Flg = 2
    	WHERE StokKart_ID = @insertedStokKart_FID;
    
    	if (@insertedKalanMiktar <> @deletedKalanMiktar)
    	BEGIN
    		IF (@insertedKalanMiktar <= 0 )
    		BEGIN
    		UPDATE SIPARISDT SET DURUMKODU = 'SP_Karsilandi'
    		WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    		END;
    	END
    
    	if (@insertedSiparislenenTedarikMiktari <> @deletedSiparislenenTedarikMiktari) AND (@insertedDurumKodu <> 'SP_IptalEdildi') AND (@insertedDurumKodu <> 'SP_Tamamlandi')
    	and (@insertedIslemKodu = 'SP_Tedarik')
    	BEGIN
    			Set @insertedTedarikDurumKodu = @siparisDurumKodu;
    			if @insertedSiparislenenTedarikMiktari > 0
    				SET @insertedTedarikDurumKodu = 'SP_KismiSiparis'
    			if @insertedSiparislenenTedarikMiktari >= @insertedMiktar
    				SET @insertedTedarikDurumKodu = 'SP_SiparisEdildi'
    
    			if @insertedTedarikDurumKodu <> ''
    			begin
    			UPDATE SIPARISDT SET DURUMKODU = @insertedTedarikDurumKodu
    			WHERE SiparisDT_ID = @insertedSiparisDT_ID and DURUMKODU <> @insertedTedarikDurumKodu;
    			end
    	END
    
    	IF (@insertedBekleyenMiktar <> @deletedBekleyenMiktar) AND (@insertedDurumKodu <> 'SP_IptalEdildi') AND (@insertedDurumKodu <> 'SP_Tamamlandi')
    	BEGIN
    		IF (@insertedBekleyenMiktar = 0) AND (@insertedKalanMiktar <> 0 )
    			UPDATE SIPARISDT Set DURUMKODU = 'SP_Hazir'
    				WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    	END
    
    	IF ( (@insertedKalanMiktar = 0 ) AND (@insertedDurumKodu <> 'SP_Karsilandi') AND (@insertedDurumKodu <> 'SP_Tamamlandi') )
    		UPDATE SIPARISDT SET DURUMKODU = 'SP_Karsilandi'
    			WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    
    	IF (@insertedKalanMiktar > 0 ) AND (@insertedDurumKodu = 'SP_Karsilandi') and (@insertedIslemKodu <> 'SP_Tedarik')
    		UPDATE SIPARISDT SET DURUMKODU = @siparisDurumKodu
    			WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    
    	IF (@insertedKalanMiktar > 0 ) AND (@insertedDurumKodu = 'SP_Karsilandi') and (@insertedIslemKodu = 'SP_Tedarik')
    		begin
    
    			Set @insertedTedarikDurumKodu = @siparisDurumKodu;
    			if @insertedSiparislenenTedarikMiktari > 0
    				SET @insertedTedarikDurumKodu = 'SP_KismiSiparis'
    			if @insertedSiparislenenTedarikMiktari >= @insertedMiktar
    				SET @insertedTedarikDurumKodu = 'SP_SiparisEdildi'
    
    		UPDATE SIPARISDT SET DURUMKODU = @insertedTedarikDurumKodu
    			WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    		end
    
    	UPDATE ALTSTOKSIPARIS SET BIRIMI  = @insertedBIRIMI,
    							  REFCARP = @insertedREFCARP
    			WHERE SiparisDT_FID = @insertedSiparisDT_ID;
    
    	IF (@insertedMiktar2 <> @deletedMiktar2) OR (@insertedMiktar3 <> @deletedMiktar3)
    		EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore @insertedSiparisDT_ID;
    
    	IF (@insertedMiktar <> @deletedMiktar) OR
    		(@deletedSiparislenenTedarikMiktari <> @insertedSiparislenenTedarikMiktari) OR
    		(@deletedKarsilananTedarikMiktari <> @insertedKarsilananTedarikMiktari) OR
    		(@insertedIslemKodu <> @deletedIslemKodu)
    			EXEC DBO.SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore @insertedSiparisDT_ID, @insertedSiparisDT_FID
    
    
    IF (@deletedStokKart_FID <> @insertedStokKart_FID)
    BEGIN
    	UPDATE STOKKART SET REZERVMIKAR = (	SELECT SUM(COALESCE (SIPARISDT.KALAN, 0) * COALESCE (SIPARISDT.REFCARP, 0))
    										FROM    SIPARISDT INNER JOIN
    													SIPARIS ON SIPARISDT.Siparis_FID = SIPARIS.Siparis_ID
    										WHERE   (SIPARIS.DURUMKODU <> 'SP_Karsilandi') AND (SIPARIS.ISLEMKODU = 'SP_AlinanSiparis')
    											AND (SIPARISDT.StokKart_FID = @deletedStokKart_FID)
    											AND (SIPARISDT.DURUMKODU <> 'SP_IptalEdildi')
    											AND (SIPARISDT.DURUMKODU NOT LIKE '%Teklif%')
    											AND (SIPARISDT.DURUMKODU <> 'SP_OnayBekliyor')
    											AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi'))
    						,Upt_Flg = 2
    		WHERE StokKart_ID = @deletedStokKart_FID;
    
    	END;
    END;
    
    SET NOCOUNT OFF;
    
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash d3a68472a2)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_SiparisDT_After_Update]
       ON  [dbo].[SIPARISDT]
       AFTER UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT ON;
    
    	DECLARE @DRM						varchar(1),
    			@insertedSiparisDT_ID		int,
    			@insertedSiparisDT_FID		int,
    			@insertedMiktar				DECIMAL(18,6),
    			@insertedKalanMiktar		DECIMAL(18,6),
    			@insertedKarsilananMiktar	DECIMAL(18,6),
    			@insertedKarsilananTedarikMiktari   DECIMAL(18,6),
    			@deletedKarsilananTedarikMiktari    DECIMAL(18,6),
    			@insertedSiparislenenTedarikMiktari DECIMAL(18,6),
    			@deletedSiparislenenTedarikMiktari  DECIMAL(18,6),
    			@SiparisBekleyenTedarik				DECIMAL(18,6),
    			@insertedSiparis_FID		int,
    			@deletedSiparisDT_ID		int,
    			@deletedSiparis_FID			int,
    			@deletedMiktar				DECIMAL(18,6),
    			@deletedKalanMiktar			DECIMAL(18,6),
    			@deletedKarsilananMiktar	DECIMAL(18,6),
    			@insertedBekleyenMiktar		DECIMAL(18,6),
    			@deletedBekleyenMiktar		DECIMAL(18,6),
    			@insertedHazirMiktar		DECIMAL(18,6),
    			@deletedHazirMiktar			DECIMAL(18,6),
    			@insertedDurumKodu			VARCHAR(25),
    			@deletedDurumKodu			VARCHAR(25),
    			@insertedStokKart_FID		int,
    			@deletedStokKart_FID		int,
    			@insertedBIRIMI				varchar(10),
    			@insertedREFCARP			DECIMAL(18,6),
    			@deletedREFCARP				DECIMAL(18,6),
    			@insertedSiparis_ID			INT,
    			@insertedUpt_Flg			SMALLINT,
    			@deletedUpt_Flg				SMALLINT,
    			@varDecimal					DECIMAL(18,6),
    			@SiparislenenTedarik		DECIMAL(18,6),
    			@siparisDurumKodu			VARCHAR(25),
    			@insertedMiktar2			DECIMAL(18,6),
    			@insertedMiktar3			DECIMAL(18,6),
    			@deletedMiktar2				DECIMAL(18,6),
    			@deletedMiktar3				DECIMAL(18,6),
    			@insertedIslemKodu			VARCHAR(25),
    			@deletedIslemKodu			VARCHAR(25),
    			@insertedTedarikDurumKodu	VARCHAR(30),
    			@sonDurumKodu				VARCHAR(30);
    
    	SELECT 	@insertedSiparisDT_ID		= SiparisDT_ID,
    			@insertedSiparisDT_FID		= SiparisDT_FID,
    			@insertedSiparis_FID		= Siparis_FID,
    			@insertedMiktar				= COALESCE(MIKTARI, 0),
    			@insertedKalanMiktar		= COALESCE(KALAN, 0),
    			@insertedKarsilananMiktar	= COALESCE(KARSILANAN, 0) + COALESCE(DevirKarsilanan, 0),
    			@insertedBekleyenMiktar		= COALESCE(BEKLEYENMIKTAR, 0),
    			@insertedHazirMiktar		= COALESCE(HAZIRMIKTAR, 0),
    			@insertedDurumKodu			= DURUMKODU,
    			@insertedIslemKodu			= ISLEMKODU,
    			@insertedStokKart_FID		= StokKart_FID,
    			@insertedBIRIMI				= BIRIMI,
    			@insertedREFCARP			= COALESCE(REFCARP, 0),
    			@insertedUpt_Flg			= Upt_Flg,
    			@insertedMiktar2			= COALESCE(Miktar2, 0),
    			@insertedMiktar3			= COALESCE(Miktar3, 0),
    			@insertedKarsilananTedarikMiktari = COALESCE(KarsilananTedarikMiktari, 0 ),
    			@insertedSiparislenenTedarikMiktari = COALESCE(SiparislenenTedarikMiktari, 0)
    			FROM INSERTED;
    
    	SELECT 	@deletedMiktar				= COALESCE(MIKTARI, 0),
    			@deletedKalanMiktar			= COALESCE(KALAN, 0),
    			@deletedKarsilananMiktar	= COALESCE(KARSILANAN, 0) + COALESCE(DevirKarsilanan, 0),
    			@deletedBekleyenMiktar		= COALESCE(BEKLEYENMIKTAR, 0),
    			@deletedHazirMiktar			= COALESCE(HAZIRMIKTAR, 0),
    			@deletedREFCARP				= COALESCE(REFCARP, 0),
    			@deletedStokKart_FID		= StokKart_FID,
    			@deletedDurumKodu			= DURUMKODU,
    			@deletedIslemKodu			= ISLEMKODU,
    			@deletedUpt_Flg				= Upt_Flg,
    			@deletedMiktar2				= COALESCE(Miktar2, 0),
    			@deletedMiktar3				= COALESCE(Miktar3, 0),
    			@deletedKarsilananTedarikMiktari = COALESCE(KarsilananTedarikMiktari, 0 ),
    			@deletedSiparislenenTedarikMiktari = COALESCE(SiparislenenTedarikMiktari, 0 )
    			FROM DELETED;
    
    	SELECT @siparisDurumKodu = DURUMKODU FROM SIPARIS WHERE Siparis_ID = @insertedSiparis_FID;
    	SELECT @varDecimal = SUM(COALESCE(KALAN, 0)) FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_FID) AND COALESCE(KALAN, 0) > 0
    	SELECT @SiparislenenTedarik = SUM(COALESCE(SiparislenenTedarikMiktari, 0)) FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_FID) AND COALESCE(SiparislenenTedarikMiktari, 0) >= 0
    	SELECT @SiparisBekleyenTedarik = SUM(COALESCE(SiparisBekleyenTedarikMiktari, 0)) FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_FID)
    
    	IF ((COALESCE(@varDecimal, 0) ) <= 0)  AND (@insertedDurumKodu <> 'SP_Tamamlandi')
    		BEGIN
    			UPDATE SIPARIS SET DURUMKODU = 'SP_Karsilandi'
    			WHERE SIPARIS.Siparis_ID = @insertedSiparis_FID
    		END
    		ELSE IF (@insertedDurumKodu <> 'SP_Tamamlandi')
    			BEGIN
    			SELECT @varDecimal = SUM(COALESCE(KALAN, 0)) FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_FID) AND COALESCE(KALAN, 0) > 0
    
    			set @sonDurumKodu = 'SP_Bekliyor'
    
    				if @insertedIslemKodu = 'SP_Tedarik'
    				begin
    					if (@SiparislenenTedarik > 0) and (@SiparisBekleyenTedarik > 0)
    					set @sonDurumKodu = 'SP_KismiSiparis'
    					if @SiparisBekleyenTedarik <= 0
    					set @sonDurumKodu = 'SP_SiparisEdildi'
    
    				UPDATE SIPARIS SET DURUMKODU = @sonDurumKodu
    				WHERE SIPARIS.Siparis_ID = @insertedSiparis_FID AND (SIPARIS.DURUMKODU <> @sonDurumKodu)
    
    				end else begin
    
    				IF (COALESCE(@varDecimal, 0) ) > 0
    				UPDATE SIPARIS SET DURUMKODU = 'SP_Bekliyor'
    				WHERE SIPARIS.Siparis_ID = @insertedSiparis_FID AND (SIPARIS.DURUMKODU = 'SP_Karsilandi')
    
    				end
    		END;
    
    	UPDATE STOKKART SET REZERVMIKAR = (SELECT SUM( COALESCE(KALAN, 0) * COALESCE(REFCARP, 0))
    							FROM SIPARISDT
    							WHERE (StokKart_FID = @insertedStokKart_FID) AND (ISLEMKODU = 'SP_AlinanSiparis')
    							AND (DURUMKODU <> 'SP_IptalEdildi')
    							AND (DURUMKODU NOT LIKE '%Teklif%')
    							AND (DURUMKODU <> 'SP_OnayBekliyor')
    							AND (DURUMKODU <> 'SP_Karsilandi')
    							AND (KALAN <> 0)
    							AND (DURUMKODU <> 'SP_Tamamlandi')),
    							Upt_Flg = 2
    	WHERE StokKart_ID = @insertedStokKart_FID;
    
    	UPDATE STOKKART SET BEKLENENSIPARIS = (SELECT SUM( COALESCE(KALAN, 0) * COALESCE(REFCARP, 0) )
    							FROM SIPARISDT
    							WHERE (StokKart_FID = @insertedStokKart_FID) AND (ISLEMKODU = 'SP_VerilenSiparis')
    							AND (DURUMKODU <> 'SP_IptalEdildi')
    							AND (DURUMKODU NOT LIKE '%Teklif%')
    							AND (DURUMKODU <> 'SP_OnayBekliyor')
    							AND (KALAN <> 0)
    							AND (DURUMKODU <> 'SP_Tamamlandi')),
    							Upt_Flg = 2
    	WHERE StokKart_ID = @insertedStokKart_FID;
    
    	if (@insertedKalanMiktar <> @deletedKalanMiktar) AND (@insertedDurumKodu <> 'SP_IptalEdildi') AND (@insertedDurumKodu <> 'SP_Tamamlandi')
    	BEGIN
    		IF (@insertedKalanMiktar <= 0 )
    		BEGIN
    		UPDATE SIPARISDT SET DURUMKODU = 'SP_Karsilandi'
    		WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    		END;
    	END
    
    	if (@insertedSiparislenenTedarikMiktari <> @deletedSiparislenenTedarikMiktari) AND (@insertedDurumKodu <> 'SP_IptalEdildi') AND (@insertedDurumKodu <> 'SP_Tamamlandi')
    	and (@insertedIslemKodu = 'SP_Tedarik')
    	BEGIN
    			Set @insertedTedarikDurumKodu = @siparisDurumKodu;
    			if @insertedSiparislenenTedarikMiktari > 0
    				SET @insertedTedarikDurumKodu = 'SP_KismiSiparis'
    			if @insertedSiparislenenTedarikMiktari >= @insertedMiktar
    				SET @insertedTedarikDurumKodu = 'SP_SiparisEdildi'
    
    			if @insertedTedarikDurumKodu <> ''
    			begin
    			UPDATE SIPARISDT SET DURUMKODU = @insertedTedarikDurumKodu
    			WHERE SiparisDT_ID = @insertedSiparisDT_ID and DURUMKODU <> @insertedTedarikDurumKodu;
    			end
    	END
    
    	IF (@insertedBekleyenMiktar <> @deletedBekleyenMiktar) AND (@insertedDurumKodu <> 'SP_IptalEdildi') AND (@insertedDurumKodu <> 'SP_Tamamlandi')
    	BEGIN
    		IF (@insertedBekleyenMiktar = 0) AND (@insertedKalanMiktar <> 0 )
    			UPDATE SIPARISDT Set DURUMKODU = 'SP_Hazir'
    				WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    	END
    
    	IF ( (@insertedKalanMiktar = 0 ) AND (@insertedDurumKodu <> 'SP_Karsilandi') AND (@insertedDurumKodu <> 'SP_Tamamlandi') )
    		UPDATE SIPARISDT SET DURUMKODU = 'SP_Karsilandi'
    			WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    
    	IF (@insertedKalanMiktar > 0 ) AND (@insertedDurumKodu = 'SP_Karsilandi') and (@insertedIslemKodu <> 'SP_Tedarik')
    		UPDATE SIPARISDT SET DURUMKODU = @siparisDurumKodu
    			WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    
    	IF (@insertedKalanMiktar > 0 ) AND (@insertedDurumKodu = 'SP_Karsilandi') and (@insertedIslemKodu = 'SP_Tedarik')
    		begin
    
    			Set @insertedTedarikDurumKodu = @siparisDurumKodu;
    			if @insertedSiparislenenTedarikMiktari > 0
    				SET @insertedTedarikDurumKodu = 'SP_KismiSiparis'
    			if @insertedSiparislenenTedarikMiktari >= @insertedMiktar
    				SET @insertedTedarikDurumKodu = 'SP_SiparisEdildi'
    
    		UPDATE SIPARISDT SET DURUMKODU = @insertedTedarikDurumKodu
    			WHERE SiparisDT_ID = @insertedSiparisDT_ID;
    		end
    
    	UPDATE ALTSTOKSIPARIS SET BIRIMI  = @insertedBIRIMI,
    							  REFCARP = @insertedREFCARP
    			WHERE SiparisDT_FID = @insertedSiparisDT_ID;
    
    	IF (@insertedMiktar2 <> @deletedMiktar2) OR (@insertedMiktar3 <> @deletedMiktar3)
    		EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore @insertedSiparisDT_ID;
    
    	IF (@insertedMiktar <> @deletedMiktar) OR
    		(@deletedSiparislenenTedarikMiktari <> @insertedSiparislenenTedarikMiktari) OR
    		(@deletedKarsilananTedarikMiktari <> @insertedKarsilananTedarikMiktari) OR
    		(@insertedIslemKodu <> @deletedIslemKodu)
    			EXEC DBO.SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore @insertedSiparisDT_ID, @insertedSiparisDT_FID
    
    
    IF (@deletedStokKart_FID <> @insertedStokKart_FID)
    BEGIN
    	UPDATE STOKKART SET REZERVMIKAR = (	SELECT SUM(COALESCE (SIPARISDT.KALAN, 0) * COALESCE (SIPARISDT.REFCARP, 0))
    										FROM    SIPARISDT INNER JOIN
    													SIPARIS ON SIPARISDT.Siparis_FID = SIPARIS.Siparis_ID
    										WHERE   (SIPARIS.DURUMKODU <> 'SP_Karsilandi') AND (SIPARIS.ISLEMKODU = 'SP_AlinanSiparis')
    											AND (SIPARISDT.StokKart_FID = @deletedStokKart_FID)
    											AND (SIPARISDT.DURUMKODU <> 'SP_IptalEdildi')
    											AND (SIPARISDT.DURUMKODU NOT LIKE '%Teklif%')
    											AND (SIPARISDT.DURUMKODU <> 'SP_OnayBekliyor')
    											AND (SIPARISDT.DURUMKODU <> 'SP_Karsilandi'))
    						,Upt_Flg = 2
    		WHERE StokKart_ID = @deletedStokKart_FID;
    
    	END;
    END;
    
    SET NOCOUNT OFF;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SiparisDT_After_Update.md`</small>
