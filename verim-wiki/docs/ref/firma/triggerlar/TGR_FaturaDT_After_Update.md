# TGR_FaturaDT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura satırı güncellenince sipariş durumunu, irsaliye-fatura bağını, stok kartı toplamlarını, son alış/satış fiyatlarını, alt stok ve konsinye karşılamalarını yeniden hesaplar.

## Trigger bilgisi

- **Tablo:** [FATURADT](../tablolar/FATURADT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Açıklama

## Ne yapar

`Context_Info = 0x55555` ise atlanır. Tek satır varsayar.

1. `SiparisDT_FID` doluysa `SP$SiparisDurumuAyarla_SiparisSatirinaGore` çağrılır.
2. Satır irsaliyeden geliyorsa (`IS_IRSALIYEDEN=1`): Fatura_FID doluysa `IRSALIYE.Fatura_FID = …, DRM = 'F'`; NULL ise `Fatura_FID = NULL, DRM = ''`.
3. **STOKKART** (konsinye satırı değilse):
    - Stok kartı değiştiyse: eski karttan düşer, yeni karta ekler.
    - Konsinye/emanet miktarı değiştiyse: farkı uygular.
    - Giren/çıkan/maliyet/fiyat değiştiyse: farkı uygular.
    - Satışta `SATISFIYATI` ve `SonHareketTarihi` = `FN$SonSatisFiyati`; alışta `ALISFIYATI = FN$SonAlisMaliyeti`; `Upt_Flg = 2`.
4. INDMASHIZ bakiyesinde eski değeri düşüp yenisini ekler.
5. Stok alt stok (varyant) şablonluysa `ALTSTOK`'ta BIRIMI, REFCARP, LOKASYON, Depolar_FID'yi eşitler.
6. `SiparisDT_FID2` doluysa `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore`.
7. Konsinye karşılama (`KonsinyeFaturaDT_FID`): ana satırın GIREN/CIKAN ve `KRS_KONSINYE`'sini yeniden hesaplar, STOKKART konsinye toplamlarını günceller; konsinye irsaliyesinin `DRM`'sini (kapalı 'F' / açık NULL) ayarlar.

## Dikkat

- Stok değişiminde `GirenMiktarToplam/CikanMiktarToplam` yeni karta **eski** miktarlar eklenerek yazılıyor (kodda `@deletedGirenMiktar` kullanılmış) — bu toplamlar kart değişiminde hatalı olabilir.
- `TGR_FaturaDT_InsteadOf_Update` bulunan kurulumlarda bu trigger, instead-of trigger'ın yaptığı iç UPDATE ile tetiklenir.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BIRIMI, Depolar_FID, LOKASYON, REFCARP`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, KRS_KONSINYE`
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `DRM, Fatura_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, AlinanKonsinye, AlisMiktari, CIKAN, CikanMiktarToplam, DovizToplamMaliyet, GIREN, GirenMiktarToplam, Kalite, SATISFIYATI, SonHareketTarihi, Upt_Flg, VerilenKonsinye`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[FN$SonAlisMaliyeti](../fonksiyonlar/FN$SonAlisMaliyeti.md), [FN$SonSatisFiyati](../fonksiyonlar/FN$SonSatisFiyati.md), [SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md), [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-06-01 22:58:04 |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-04-17 10:29:45 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Zelmira, Ürt·Brango  (hash 4ff7a9888d)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_FaturaDT_After_Update]
       ON  [dbo].[FATURADT]
       AFTER UPDATE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    begin
    
    	DECLARE @IRSALIYENO							varchar(20),
    			@Updated_ISLEMKODU					varchar(25),
    			@DRM								varchar(1),
    			@Inserted_Fatura_FID				int,
    			@Inserted_FaturaDT_ID				int,
    			@Inserted_Irsaliye_FID				int,
    			@inserted_SiparisDT_FID				int,
    			@inserted_SiparisDT_FID2			int,
    			@Inserted_FaturaDT_Is_Irsaliyeden	bit,
    			@insertedStokKart_FID				int,
    			@insertedGirenMiktar				DECIMAL(18,6),
    			@insertedCikanMiktar				DECIMAL(18,6),
    			@deletedStokKart_FID				int,
    			@deletedGirenMiktar					DECIMAL(18,6),
    			@deletedCikanMiktar					DECIMAL(18,6),
    			@insertedBIRIMI						varchar(10),
    			@insertedREFCARP					DECIMAL(18,6),
    			@deletedREFCARP						DECIMAL(18,6),
    			@insertedLOKASYON					varchar(20),
    			@insertedDepolar_FID				int,
    			@sonSatisFiyati						DECIMAL(18,6),
    			@sonAlisFiyati						DECIMAL(18,6),
    			@sonIslemTarihi						DATETIME,
    			@inserted_TURU						varchar(10),
    			@inserted_IndMasHiz_FID				int,
    			@inserted_StokDovizEderi			DECIMAL(18,6),
    			@deleted_TURU						varchar(10),
    			@deleted_IndMasHiz_FID				int,
    			@deleted_StokDovizEderi				DECIMAL(18,6),
    			@sonHareketTarihi					datetime,
    			@Inserted_KonsinyeFaturaDT_FID		int,
    			@Deleted_KonsinyeFaturaDT_FID		int,
    			@toplamMiktar						DECIMAL(18,6),
    			@konsinyeGiren						DECIMAL(18,6),
    			@konsinyeCikan						DECIMAL(18,6),
    			@KonsinyeFaturaDT_MIKTARI			DECIMAL(18,6),
    			@KonsinyeFaturaDT_REFCARP			DECIMAL(18,6),
    			@insertedDovizToplamMaliyet			DECIMAL(18,6),
    			@deletedDovizToplamMaliyet			DECIMAL(18,6),
    			@insertedUpt_Flg					int,
    			@deletedUpt_Flg						int,
    			@insertedMIKTARI					decimal(18,6),
    			@deletedMIKTARI						decimal(18,6),
    			@insertedBirimFiyat					decimal(18,6),
    			@deletedBirimFiyat					decimal(18,6);
    
    	SELECT  @insertedUpt_Flg					= Upt_Flg,
    			@Inserted_Irsaliye_FID				= Irsaliye_FID,
    			@Inserted_Fatura_FID				= Fatura_FID,
    			@inserted_SiparisDt_FID				= SiparisDT_FID,
    			@inserted_SiparisDT_FID2			= SiparisDT_FID2,
    			@Inserted_FaturaDT_ID				= FaturaDT_ID,
    			@Updated_ISLEMKODU					= ISLEMKODU,
    			@Inserted_FaturaDT_Is_Irsaliyeden	= IS_IRSALIYEDEN,
    			@insertedStokKart_FID				= coalesce(StokKart_FID, 0),
    			@insertedGirenMiktar				= coalesce(GIRENMIKTAR, 0),
    			@insertedCikanMiktar				= coalesce(CIKANMIKTAR, 0),
    			@insertedBIRIMI						= BIRIMI,
    			@insertedREFCARP					= coalesce(REFCARP, 1),
    			@insertedLOKASYON					= LOKASYON,
    			@insertedDepolar_FID				= Depolar_FID,
    			@inserted_IndMasHiz_FID				= IndMasHiz_FID,
    			@inserted_TURU						= TURU,
    			@inserted_StokDovizEderi			= coalesce(STOKDOVIZEDERI, 0),
    			@Inserted_KonsinyeFaturaDT_FID		= KonsinyeFaturaDT_FID,
    			@insertedDovizToplamMaliyet			= coalesce(DVZTOPLAMMALIYET, 0),
    			@insertedMIKTARI					= MIKTARI,
    			@insertedBirimFiyat					= BIRIMFIYAT
    	   FROM inserted
    
    	SELECT	@deletedUpt_Flg						= Upt_Flg,
    			@deletedStokKart_FID				= coalesce(StokKart_FID, 0),
    			@deletedGirenMiktar					= coalesce(GIRENMIKTAR, 0),
    			@deletedCikanMiktar					= coalesce(CIKANMIKTAR, 0),
    			@deletedREFCARP						= coalesce(REFCARP, 1),
    			@deleted_IndMasHiz_FID				= IndMasHiz_FID,
    			@deleted_TURU						= TURU,
    			@deleted_StokDovizEderi				= STOKDOVIZEDERI,
    			@Deleted_KonsinyeFaturaDT_FID		= KonsinyeFaturaDT_FID,
    			@deletedDovizToplamMaliyet			= coalesce(DVZTOPLAMMALIYET, 0),
    			@deletedMIKTARI						= MIKTARI,
    			@deletedBirimFiyat					= BIRIMFIYAT
    	   FROM deleted
    
    
    	-- Sipariş bağlatısı var ise ilgili Sipariş satırını güncelle işlemleri
    	if COALESCE(@inserted_SiparisDT_FID, 0) <> 0
    		EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore @inserted_SiparisDT_FID
    
    	-- update edilecek irsaliyenin Fatura_FID sini alır
    	DECLARE @irsaliye_Fatura_FID int;
    
    	SELECT @irsaliye_Fatura_FID = Fatura_FID
    		FROM IRSALIYE
    		WHERE Irsaliye_ID = @Inserted_Irsaliye_FID
    
    	-- update edilecek irsaliyenin Fatura_FID sini boş ise ve IS_IRSALIYEDEN satırı 'True' ise...
    	if (@Inserted_FaturaDT_Is_Irsaliyeden = 1) and (@Inserted_Fatura_FID IS NOT NULL)
    	BEGIN
    		UPDATE IRSALIYE SET Fatura_FID = @Inserted_Fatura_FID, DRM = 'F' WHERE Irsaliye_ID = @Inserted_Irsaliye_FID
    	END
    	ELSE IF (@Inserted_FaturaDT_Is_Irsaliyeden = 1) and (@Inserted_Fatura_FID IS NULL)
    		UPDATE IRSALIYE SET Fatura_FID = NULL, DRM = '' WHERE Irsaliye_ID = @Inserted_Irsaliye_FID
    
    
    	IF (@insertedStokKart_FID <> @deletedStokKart_FID) AND @Inserted_KonsinyeFaturaDT_FID is null
    	BEGIN
    		IF (@Updated_ISLEMKODU = 'FT_Satis') or (@Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK')
    			SELECT @sonSatisFiyati = SonSatisFiyati, @sonIslemTarihi = SonIslemTarihi from FN$SonSatisFiyati(@deletedStokKart_FID);
    
    		UPDATE STOKKART SET GIREN = coalesce(GIREN, 0) - coalesce(@deletedGirenMiktar, 0),
    							CIKAN = coalesce(CIKAN, 0) - coalesce(@deletedCikanMiktar, 0),
    							AlisMiktari	= CASE WHEN (@Updated_ISLEMKODU <> 'FT_SatisIade') then coalesce(GIREN, 0) - coalesce(@deletedGirenMiktar, 0) else AlisMiktari end,
    							GirenMiktarToplam = COALESCE(GirenMiktarToplam, 0) - coalesce(@deletedGirenMiktar, 0),
    							CikanMiktarToplam = COALESCE(CikanMiktarToplam, 0) - coalesce(@deletedCikanMiktar, 0),
    							DovizToplamMaliyet = CASE WHEN ((@Updated_ISLEMKODU = 'FT_Alis') OR (@Updated_ISLEMKODU = 'FT_AlisIK') OR (@Updated_ISLEMKODU = 'FT_Mustahsil')) then COALESCE(DovizToplamMaliyet, 0) - COALESCE(@deletedDovizToplamMaliyet, 0) else DovizToplamMaliyet end,
    							AlinanKonsinye = CASE WHEN ((@Updated_ISLEMKODU = 'IR_KonsinyeGiris') OR (@Updated_ISLEMKODU = 'IR_EmanetGiris')) then (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ) else AlinanKonsinye end,
    							VerilenKonsinye = CASE WHEN ((@Updated_ISLEMKODU = 'IR_KonsinyeCikis') OR (@Updated_ISLEMKODU = 'IR_EmanetCikis')) then (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ) else VerilenKonsinye end,
    							Kalite = CASE WHEN KaliteBilgisi = 1 then (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and (IslemKodu LIKE '%IR_Emanet%')) else Kalite end,
    							SonHareketTarihi= CASE WHEN (@Updated_ISLEMKODU = 'FT_Satis' OR @Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK') THEN @sonIslemTarihi else SonHareketTarihi END,
    							SATISFIYATI		= CASE WHEN (@Updated_ISLEMKODU = 'FT_Satis' OR @Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK') THEN @sonSatisFiyati else SATISFIYATI END,
    							ALISFIYATI		= CASE WHEN @Updated_ISLEMKODU = 'FT_Alis' OR @Updated_ISLEMKODU = 'FT_AlisIK' OR @Updated_ISLEMKODU = 'FT_Mustahsil' THEN dbo.FN$SonAlisMaliyeti(@insertedStokKart_FID) else ALISFIYATI END,
    							Upt_Flg = 2
    			WHERE STOKKART.StokKart_ID = @deletedStokKart_FID;
    
    		IF (@Updated_ISLEMKODU = 'FT_Satis') or (@Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK')
    			SELECT @sonSatisFiyati = SonSatisFiyati, @sonIslemTarihi = SonIslemTarihi from FN$SonSatisFiyati(@insertedStokKart_FID);
    
    		UPDATE STOKKART SET GIREN = coalesce(GIREN, 0) + coalesce(@insertedGirenMiktar, 0),
    							CIKAN = coalesce(CIKAN, 0) + coalesce(@insertedCikanMiktar, 0),
    							AlisMiktari	= CASE WHEN (@Updated_ISLEMKODU <> 'FT_SatisIade') then coalesce(GIREN, 0) + coalesce(@insertedGirenMiktar, 0) else AlisMiktari end,
    							GirenMiktarToplam = COALESCE(GirenMiktarToplam, 0) + coalesce(@deletedGirenMiktar, 0),
    							CikanMiktarToplam = COALESCE(CikanMiktarToplam, 0) + coalesce(@deletedCikanMiktar, 0),
    							DovizToplamMaliyet = CASE WHEN ((@Updated_ISLEMKODU = 'FT_Alis') OR (@Updated_ISLEMKODU = 'FT_AlisIK') OR (@Updated_ISLEMKODU = 'FT_Mustahsil')) then COALESCE(DovizToplamMaliyet, 0) + COALESCE(@insertedDovizToplamMaliyet, 0) else DovizToplamMaliyet end,
    							AlinanKonsinye = CASE WHEN ((@Updated_ISLEMKODU = 'IR_KonsinyeGiris') OR (@Updated_ISLEMKODU = 'IR_EmanetGiris')) then (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ) else AlinanKonsinye end,
    							VerilenKonsinye = CASE WHEN ((@Updated_ISLEMKODU = 'IR_KonsinyeCikis') OR (@Updated_ISLEMKODU = 'IR_EmanetCikis')) then (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ) else VerilenKonsinye end,
    							Kalite = CASE WHEN KaliteBilgisi = 1 then (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and (IslemKodu LIKE '%IR_Emanet%')) else Kalite end,
    							SonHareketTarihi= CASE WHEN (@Updated_ISLEMKODU = 'FT_Satis' OR @Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK') THEN @sonIslemTarihi else SonHareketTarihi END,
    							SATISFIYATI		= CASE WHEN (@Updated_ISLEMKODU = 'FT_Satis' OR @Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK') THEN @sonSatisFiyati else SATISFIYATI END,
    							ALISFIYATI		= CASE WHEN @Updated_ISLEMKODU = 'FT_Alis' OR @Updated_ISLEMKODU = 'FT_AlisIK' OR  @Updated_ISLEMKODU = 'FT_Mustahsil' THEN dbo.FN$SonAlisMaliyeti(@insertedStokKart_FID) else ALISFIYATI END,
    							Upt_Flg = 2
    			WHERE STOKKART.StokKart_ID = @insertedStokKart_FID;
    	END
    	ELSE IF (@insertedMIKTARI <> @deletedMIKTARI) AND ((@Updated_ISLEMKODU LIKE '%Konsinye%') OR (@Updated_ISLEMKODU LIKE '%Emanet%')) AND @Inserted_KonsinyeFaturaDT_FID is null
    	BEGIN
    
    		IF (@Updated_ISLEMKODU = 'FT_Satis') or (@Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK')
    			SELECT @sonSatisFiyati = SonSatisFiyati, @sonIslemTarihi = SonIslemTarihi from FN$SonSatisFiyati(@insertedStokKart_FID);
    
    		UPDATE STOKKART SET GIREN = CASE WHEN @insertedGirenMiktar > 0 THEN coalesce(GIREN, 0) + ((coalesce(@insertedMIKTARI, 0) * @insertedREFCARP) - (coalesce(@deletedMIKTARI, 0) * @deletedREFCARP)) ELSE GIREN END,
    							CIKAN = CASE WHEN @insertedCikanMiktar > 0 THEN coalesce(CIKAN, 0) + ((coalesce(@insertedMIKTARI, 0) * @insertedREFCARP) - (coalesce(@deletedMIKTARI, 0) * @deletedREFCARP)) ELSE CIKAN END,
    							AlisMiktari	= CASE WHEN (@Updated_ISLEMKODU <> 'FT_SatisIade') then coalesce(GIREN, 0) + (coalesce(@insertedGirenMiktar, 0) - coalesce(@deletedGirenMiktar, 0)) else AlisMiktari end,
    							GirenMiktarToplam	= COALESCE(GirenMiktarToplam, 0) + coalesce(@insertedGirenMiktar, 0) - coalesce(@deletedGirenMiktar, 0),
    							CikanMiktarToplam	= COALESCE(CikanMiktarToplam, 0) + coalesce(@insertedCikanMiktar, 0) - coalesce(@deletedCikanMiktar, 0),
    							DovizToplamMaliyet	= CASE WHEN ((@Updated_ISLEMKODU = 'FT_Alis') OR (@Updated_ISLEMKODU = 'FT_AlisIK') OR (@Updated_ISLEMKODU = 'FT_Mustahsil')) then COALESCE(DovizToplamMaliyet, 0) + COALESCE(@insertedDovizToplamMaliyet, 0) - COALESCE(@deletedDovizToplamMaliyet, 0) else DovizToplamMaliyet end,
    							AlinanKonsinye	= CASE WHEN ((@Updated_ISLEMKODU = 'IR_KonsinyeGiris') OR (@Updated_ISLEMKODU = 'IR_EmanetGiris')) then (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ) else AlinanKonsinye end,
    							VerilenKonsinye = CASE WHEN ((@Updated_ISLEMKODU = 'IR_KonsinyeCikis') OR (@Updated_ISLEMKODU = 'IR_EmanetCikis')) then (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ) else VerilenKonsinye end,
    							Kalite			= CASE WHEN KaliteBilgisi = 1 then (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and (IslemKodu LIKE '%IR_Emanet%')) else Kalite end,
    							SonHareketTarihi= CASE WHEN (@Updated_ISLEMKODU = 'FT_Satis' OR @Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK') THEN @sonIslemTarihi ELSE SonHareketTarihi END,
    							SATISFIYATI		= CASE WHEN (@Updated_ISLEMKODU = 'FT_Satis' OR @Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK') THEN @sonSatisFiyati ELSE SATISFIYATI END,
    							ALISFIYATI		= CASE WHEN @Updated_ISLEMKODU = 'FT_Alis' OR (@Updated_ISLEMKODU = 'FT_AlisIK') OR @Updated_ISLEMKODU = 'FT_Mustahsil' THEN dbo.FN$SonAlisMaliyeti(@insertedStokKart_FID) ELSE ALISFIYATI END,
    							Upt_Flg			= 2
    			WHERE STOKKART.StokKart_ID = @insertedStokKart_FID
    	END
    	ELSE IF ((@insertedGirenMiktar <> @deletedGirenMiktar) or (@insertedCikanMiktar <> @deletedCikanMiktar) or (@insertedDovizToplamMaliyet <> @deletedDovizToplamMaliyet) or (@insertedBirimFiyat <> @deletedBirimFiyat))
    			AND @Inserted_KonsinyeFaturaDT_FID is null
    	BEGIN
    
    		IF (@Updated_ISLEMKODU = 'FT_Satis') or (@Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK')
    			SELECT @sonSatisFiyati = SonSatisFiyati, @sonIslemTarihi = SonIslemTarihi from FN$SonSatisFiyati(@insertedStokKart_FID);
    
    		UPDATE STOKKART SET GIREN = coalesce(GIREN, 0) + (coalesce(@insertedGirenMiktar, 0) - coalesce(@deletedGirenMiktar, 0)),
    
    							CIKAN = coalesce(CIKAN, 0) + (coalesce(@insertedCikanMiktar, 0) - coalesce(@deletedCikanMiktar, 0)),
    							AlisMiktari	= CASE WHEN (@Updated_ISLEMKODU <> 'FT_SatisIade') then coalesce(GIREN, 0) + (coalesce(@insertedGirenMiktar, 0) - coalesce(@deletedGirenMiktar, 0)) else AlisMiktari end,
    							GirenMiktarToplam	= COALESCE(GirenMiktarToplam, 0) + coalesce(@insertedGirenMiktar, 0) - coalesce(@deletedGirenMiktar, 0),
    							CikanMiktarToplam	= COALESCE(CikanMiktarToplam, 0) + coalesce(@insertedCikanMiktar, 0) - coalesce(@deletedCikanMiktar, 0),
    							DovizToplamMaliyet	= CASE WHEN ((@Updated_ISLEMKODU = 'FT_Alis') OR (@Updated_ISLEMKODU = 'FT_AlisIK') OR (@Updated_ISLEMKODU = 'FT_Mustahsil')) then COALESCE(DovizToplamMaliyet, 0) + COALESCE(@insertedDovizToplamMaliyet, 0) - COALESCE(@deletedDovizToplamMaliyet, 0) else DovizToplamMaliyet end,
    							AlinanKonsinye	= CASE WHEN ((@Updated_ISLEMKODU = 'IR_KonsinyeGiris') OR (@Updated_ISLEMKODU = 'IR_EmanetGiris')) then (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ) else AlinanKonsinye end,
    							VerilenKonsinye = CASE WHEN ((@Updated_ISLEMKODU = 'IR_KonsinyeCikis') OR (@Updated_ISLEMKODU = 'IR_EmanetCikis')) then (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ) else VerilenKonsinye end,
    							Kalite			= CASE WHEN KaliteBilgisi = 1 then (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and (IslemKodu LIKE '%IR_Emanet%')) else Kalite end,
    							SonHareketTarihi= CASE WHEN (@Updated_ISLEMKODU = 'FT_Satis' OR @Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK') THEN @sonIslemTarihi ELSE SonHareketTarihi END,
    							SATISFIYATI		= CASE WHEN (@Updated_ISLEMKODU = 'FT_Satis' OR @Updated_ISLEMKODU = 'FT_Ihracat') or (@Updated_ISLEMKODU = 'FT_SatisIK') THEN @sonSatisFiyati ELSE SATISFIYATI END,
    							ALISFIYATI		= CASE WHEN @Updated_ISLEMKODU = 'FT_Alis' OR @Updated_ISLEMKODU = 'FT_AlisIK' OR @Updated_ISLEMKODU = 'FT_Mustahsil' THEN dbo.FN$SonAlisMaliyeti(@insertedStokKart_FID) ELSE ALISFIYATI END,
    							Upt_Flg			= 2
    			WHERE STOKKART.StokKart_ID = @insertedStokKart_FID
    	END
    
    	IF (@deleted_IndMasHiz_FID is not null)
    	BEGIN
    			IF (@Updated_ISLEMKODU = 'FT_Alis') or (@Updated_ISLEMKODU = 'FT_SatisIade') or (@Updated_ISLEMKODU = 'FT_AlisIK')
    			begin
    				UPDATE INDMASHIZ
    				SET BORC = coalesce(BORC, 0) - coalesce(@deleted_StokDovizEderi, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From inserted)
    			end
    			IF (@Updated_ISLEMKODU = 'FT_Satis') or (@Updated_ISLEMKODU = 'FT_AlisIade') or (@Updated_ISLEMKODU = 'FT_SatisIK') or (@Updated_ISLEMKODU = 'FT_Ihracat')
    			begin
    				UPDATE INDMASHIZ
    				SET ALACAK	= coalesce(ALACAK, 0) - coalesce(@deleted_StokDovizEderi, 0) + coalesce(@inserted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From inserted)
    			end
    	END
    
    	IF EXISTS (SELECT AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = @insertedStokKart_FID)
    	begin
    
    		UPDATE ALTSTOK SET 	BIRIMI			= @insertedBIRIMI,
    							REFCARP			= @insertedREFCARP,
    							LOKASYON		= @insertedLOKASYON,
    							Depolar_FID		= @insertedDepolar_FID
    			WHERE FaturaDT_FID = @Inserted_FaturaDT_ID;
    	end;
    
    	IF @inserted_SiparisDT_FID2 is not null
    		EXEC DBO.SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore @inserted_SiparisDT_FID, @inserted_SiparisDT_FID2;
    
    	SET @toplammiktar = 0;
    
    	if @Inserted_KonsinyeFaturaDT_FID is not null
    	begin
    
    		SELECT  @KonsinyeFaturaDT_MIKTARI = MIKTARI,
    				@KonsinyeFaturaDT_REFCARP = REFCARP
    		   FROM FATURADT WHERE FaturaDT_ID = @Inserted_KonsinyeFaturaDT_FID;
    
    		SELECT  @konsinyeGiren = SUM(GIRENMIKTAR),
    				@konsinyeCikan = SUM(CIKANMIKTAR)
    		   FROM FATURADT WHERE KonsinyeFaturaDT_FID = @Inserted_KonsinyeFaturaDT_FID;
    
    		Set @toplamMiktar = COALESCE(@konsinyeGiren,0) + COALESCE(@konsinyeCikan,0); -- alanlardan sadece birisi sadece 0 ın üstünde olabilir, o yüzden topladım. Şimdi hangi alan 0 ın üstünde diye if'lerle boğuşmamak için...
    
    		IF (@Updated_ISLEMKODU LIKE '%Alis%') OR (@Updated_ISLEMKODU LIKE '%KonsinyeGirisIade%') OR (@Updated_ISLEMKODU LIKE '%Mustahsil%')
    			UPDATE FATURADT	SET GIRENMIKTAR = (@KonsinyeFaturaDT_MIKTARI * @KonsinyeFaturaDT_REFCARP) - @toplamMiktar, KRS_KONSINYE = @toplamMiktar WHERE (FaturaDT_ID = @Inserted_KonsinyeFaturaDT_FID);
    		ELSE IF (@Updated_ISLEMKODU LIKE '%Satis%') OR (@Updated_ISLEMKODU LIKE '%KonsinyeCikisIade%')
    			UPDATE FATURADT	SET CIKANMIKTAR = (@KonsinyeFaturaDT_MIKTARI * @KonsinyeFaturaDT_REFCARP) - @toplamMiktar, KRS_KONSINYE = @toplamMiktar WHERE (FaturaDT_ID = @Inserted_KonsinyeFaturaDT_FID);
    
    		UPDATE STOKKART SET AlinanKonsinye = (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ),
    							VerilenKonsinye = (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ),
    							Kalite = CASE WHEN KaliteBilgisi = 1 then (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @insertedStokKart_FID) and (IslemKodu LIKE '%IR_Emanet%')) else Kalite end
    			WHERE STOKKART.StokKart_ID = @insertedStokKart_FID
    	END
    	ELSE if (@Inserted_KonsinyeFaturaDT_FID is null) AND (@Updated_ISLEMKODU LIKE '%Konsinye%')
    	BEGIN
    		IF (@Updated_ISLEMKODU LIKE '%IR_KonsinyeGiris%') AND (@insertedGirenMiktar <= 0)
    			UPDATE IRSALIYE SET DRM = 'F' WHERE Irsaliye_ID = @Inserted_Irsaliye_FID;
    
    		ELSE IF (@Updated_ISLEMKODU LIKE '%IR_KonsinyeGiris%') AND (@insertedGirenMiktar > 0)
    			UPDATE IRSALIYE SET DRM = NULL WHERE Irsaliye_ID = @Inserted_Irsaliye_FID;
    
    		ELSE IF (@Updated_ISLEMKODU LIKE '%IR_KonsinyeCikis%') AND (@insertedCikanMiktar <= 0)
    			UPDATE IRSALIYE SET DRM = 'F' WHERE Irsaliye_ID = @Inserted_Irsaliye_FID;
    
    		ELSE IF (@Updated_ISLEMKODU LIKE '%IR_KonsinyeCikis%') AND (@insertedCikanMiktar > 0)
    			UPDATE IRSALIYE SET DRM = NULL WHERE Irsaliye_ID = @Inserted_Irsaliye_FID;
    	END
    
    end
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_FaturaDT_After_Update.md`</small>
