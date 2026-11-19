# TGR_FaturaDT_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Silinen fatura satırının stok, sipariş, tedarik, İndirim-Masraf-Hizmet ve konsinye etkilerini geri alır; satırı FATURADT_DEL'e arşivler.

## Trigger bilgisi

- **Tablo:** [FATURADT](../tablolar/FATURADT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Açıklama

## Ne yapar

1. Satış satırıysa son satış fiyatını hesaplar (`FN$SonSatisFiyati`).
2. `SP$SiparisDurumuAyarla_SiparisSatirinaGore` (SiparisDT_FID) ve `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore` (SiparisDT_FID2).
3. INDMASHIZ bakiyesinden satır değerini düşer.
4. STOKKART GIREN/CIKAN ve ilgili toplamlardan düşer.
5. `FATURADT_DEL`'e satırın kopyasını yazar.
6. Konsinye karşılama satırıysa ana satırın kalanını yeniden hesaplar.
7. `rpr_DELETEDRECORDS`'a (ID, 'FATURADT') yazar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, KRS_KONSINYE`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BAGLIMASRAF, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, FATURANO, FFFaturaDT_FID, FFTUTARI, FasonDT_FID, FaturaDT_FID, FaturaDT_ID, Fatura_FID, GC_Tipi, GIRENMIKTAR, HazirMiktar, IND, IND2, IND3, IND4, INDTL, IRSALIYETARIHI, IR_SATIR, ISLEMKODU` …
- [INDMASHIZ](../tablolar/INDMASHIZ.md) — kolonlar: `ALACAK, BORC`
- [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) — kolonlar: `DeletedRecord_ID, TableNameOfDeletedRecord`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, AlinanKonsinye, AlisMiktari, CIKAN, DovizToplamMaliyet, GIREN, Kalite, SATISFIYATI, SonHareketTarihi, Upt_Flg, VerilenKonsinye`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[FN$SonAlisMaliyeti](../fonksiyonlar/FN$SonAlisMaliyeti.md), [FN$SonSatisFiyati](../fonksiyonlar/FN$SonSatisFiyati.md), [SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md), [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c2de2ef574)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_FaturaDT_After_Delete]
       ON  [dbo].[FATURADT]
       AFTER DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @IRSALIYENO							varchar(20),
    		@Deleted_ISLEMKODU					varchar(25),
    		@DRM								varchar(1),
    		@deleted_FaturaDT_ID				int,
    		@deleted_Fatura_FID					int,
    		@deleted_Irsaliye_FID				int,
    		@deleted_SiparisDT_FID				int,
    		@deleted_SiparisDT_FID2				int,
    		@deleted_FaturaDT_Is_Irsaliyeden	bit,
    		@deletedStokKart_FID				int,
    		@deletedGirenMiktar					DECIMAL(18,6),
    		@deletedCikanMiktar					DECIMAL(18,6),
    		@sonSatisFiyati						DECIMAL(18,6),
    		@sonAlisFiyati						DECIMAL(18,6),
    		@sonIslemTarihi						DATETIME,
    		@deleted_TURU						varchar(10),
    		@deleted_IndMasHiz_FID				int,
    		@deleted_StokDovizEderi				DECIMAL(18,6),
    		@sonHareketTarihi					datetime,
    		@deleted_KonsinyeFaturaDT_FID		int,
    		@toplamMiktar						DECIMAL(18,6),
    		@konsinyeGiren						DECIMAL(18,6),
    		@konsinyeCikan						DECIMAL(18,6),
    		@KonsinyeFaturaDT_MIKTARI			DECIMAL(18,6),
    		@KonsinyeFaturaDT_REFCARP			DECIMAL(18,6),
    		@DeletedDovizToplamMaliyet			DECIMAL(18,6),
    		@deletedTakimUrun_Bit				bit;
    
    SELECT	@deleted_FaturaDT_ID				= FaturaDT_ID,
    		@deleted_Irsaliye_FID				= Irsaliye_FID,
    		@deleted_Fatura_FID					= Fatura_FID,
    		@deleted_SiparisDT_FID				= SiparisDT_FID,
    		@deleted_SiparisDT_FID2				= SiparisDT_FID2,
    		@deleted_FaturaDT_Is_Irsaliyeden	= IS_IRSALIYEDEN,
    		@deletedStokKart_FID				= StokKart_FID,
    		@deletedGirenMiktar					= GIRENMIKTAR,
    		@deletedCikanMiktar					= CIKANMIKTAR,
    		@Deleted_ISLEMKODU					= ISLEMKODU,
    		@deleted_TURU						= TURU,
    		@deleted_StokDovizEderi				= COALESCE(STOKDOVIZEDERI, 0),
    		@deleted_KonsinyeFaturaDT_FID		= KonsinyeFaturaDT_FID,
    		@konsinyeGiren						= GIRENMIKTAR,
    		@konsinyeCikan						= CIKANMIKTAR,
    		@DeletedDovizToplamMaliyet			= COALESCE(DVZTOPLAMMALIYET, 0),
    		@deletedTakimUrun_bit				= TakimUrun,
    		@deleted_IndMasHiz_FID				= IndMasHiz_FID
    		FROM deleted
    
    IF @Deleted_ISLEMKODU = 'FT_Satis'
    	SELECT @sonSatisFiyati = SonSatisFiyati, @sonIslemTarihi = SonIslemTarihi from FN$SonSatisFiyati(@deletedStokKart_FID);
    
    -- Sipariş bağlatısı var ise ilgili Sipiriş satırını güncelle işlemleri
    if @deleted_SiparisDT_FID is not null
    	EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore @deleted_SiparisDT_FID
    
    
    if @deleted_SiparisDT_FID2 is not null
    	EXEC DBO.SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore @deleted_SiparisDT_FID, @deleted_SiparisDT_FID2;
    
    	IF (@deleted_IndMasHiz_FID is not null)
    	BEGIN
    			IF (@Deleted_ISLEMKODU = 'FT_Alis') or (@Deleted_ISLEMKODU = 'FT_SatisIade') or (@Deleted_ISLEMKODU = 'FT_AlisIK')
    			begin
    				UPDATE INDMASHIZ
    				SET BORC = coalesce(BORC, 0) - coalesce(@deleted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From deleted)
    			end
    			IF (@Deleted_ISLEMKODU = 'FT_Satis') or (@Deleted_ISLEMKODU = 'FT_AlisIade') or (@Deleted_ISLEMKODU = 'FT_SatisIK')
    			begin
    				UPDATE INDMASHIZ
    				SET ALACAK	= coalesce(ALACAK, 0) - coalesce(@deleted_StokDovizEderi, 0)
    				WHERE INDMASHIZ.IndMasHiz_ID in(Select IndMasHiz_FID From deleted)
    			end
    	END
    
    UPDATE STOKKART SET GIREN			= coalesce(GIREN, 0) - coalesce(@deletedGirenMiktar, 0),
    					CIKAN			= coalesce(CIKAN, 0) - coalesce(@deletedCikanMiktar, 0),
    					AlisMiktari		= CASE WHEN (@Deleted_ISLEMKODU <> 'FT_SatisIade') then coalesce(GIREN, 0) - coalesce(@deletedGirenMiktar, 0) else AlisMiktari end,
    					DovizToplamMaliyet	= CASE WHEN ((@Deleted_ISLEMKODU = 'FT_Alis') OR (@Deleted_ISLEMKODU = 'FT_AlisIK') OR (@Deleted_ISLEMKODU = 'FT_Mustahsil')) then COALESCE(DovizToplamMaliyet, 0) - COALESCE(@DeletedDovizToplamMaliyet, 0) else DovizToplamMaliyet end,
    				    AlinanKonsinye	= CASE WHEN ((@Deleted_ISLEMKODU = 'IR_KonsinyeGiris') OR (@Deleted_ISLEMKODU = 'IR_EmanetGiris')) then (SELECT SUM(GIRENMIKTAR) FROM FATURADT WHERE (StokKart_FID = @deletedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeGiris') or (ISLEMKODU = 'IR_EmanetGiris')) ) else AlinanKonsinye end,
    					VerilenKonsinye = CASE WHEN ((@Deleted_ISLEMKODU = 'IR_KonsinyeCikis') OR (@Deleted_ISLEMKODU = 'IR_EmanetCikis')) then (SELECT SUM(CIKANMIKTAR) FROM FATURADT WHERE (StokKart_FID = @deletedStokKart_FID) and ((ISLEMKODU = 'IR_KonsinyeCikis') or (ISLEMKODU = 'IR_EmanetCikis')) ) else VerilenKonsinye end,
    					Kalite			= CASE WHEN KaliteBilgisi = 1 then (SELECT SUM(COALESCE(Kalite, 0) * (COALESCE(MIKTARI,0) )) / (SUM(COALESCE(MIKTARI, 0) * COALESCE(REFCARP,0))) FROM FATURADT WHERE (StokKart_FID = @deletedStokKart_FID) and (IslemKodu LIKE '%IR_Emanet%')) else Kalite end,
    					SonHareketTarihi= CASE WHEN @Deleted_ISLEMKODU = 'FT_Satis' THEN @sonIslemTarihi ELSE SonHareketTarihi END,
    					SATISFIYATI		= CASE WHEN @Deleted_ISLEMKODU = 'FT_Satis' THEN @sonSatisFiyati ELSE SATISFIYATI END,
    					ALISFIYATI		= CASE WHEN @Deleted_ISLEMKODU = 'FT_Alis' OR @Deleted_ISLEMKODU = 'FT_AlisIK' OR @Deleted_ISLEMKODU = 'FT_Mustahsil' THEN dbo.FN$SonAlisMaliyeti(@deletedStokKart_FID) ELSE ALISFIYATI END,
    					Upt_Flg			= 2
    WHERE STOKKART.StokKart_ID = @deletedStokKart_FID;
    
    
    INSERT INTO  FATURADT_DEL (FaturaDT_ID, FaturaDT_FID, Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID,
                          Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                         BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI,
                          BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2,
                           SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON,
                          KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN,
                           ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar
                          )
    SELECT     FaturaDT_ID, FaturaDT_FID, Fatura_FID, Irsaliye_FID, StokKart_FID, CariKart_FID, SiparisDT_FID, FFFaturaDT_FID, IndMasHiz_FID, FasonDT_FID, Depolar_FID,
                          Depolar_FID2, Seriler_FID, TMP_Serino, ISLEMTARIHI, DONEM, TURU, CARIKODU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                          BIRIMFIYAT, PARABIRIMI, TOPLAM, OZELKOD, MASRAF, IND, INDTL, KDV, KDVTL, FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, IND2, IND3, IND4, SEVKTARIHI,
                          BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, SATICIPRIMORANI, SATICIPRIMI, KODU, KALAN, ALTIND, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2,
                          SATIR, OTV, OTVTUTARI, BARKOD, KDVSIZTOPLAM, IR_SATIR, TEVKIFAT_KDVSI, SEVIYE, KALANTUTAR, FFTUTARI, BAGLIMASRAF, ISLEMTIPI, LOKASYON,
                           KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, TOTALSTOK, SATIRTUTARI, SATIRKARI, STOKDOVIZI, IS_IRSALIYEDEN,
                          ISLEMKODU, OzelKod_FID, OzelKod2_FID, OzelKod3_FID, ANABIRIMFIYAT, GC_Tipi, SATIRKARORANI, Upt_Flg, KarDurum, HazirMiktar
     FROM         deleted;
    
    SET @toplamMiktar = 0;
    
    if @Deleted_KonsinyeFaturaDT_FID is not null
    BEGIN
    
    	SELECT  @KonsinyeFaturaDT_MIKTARI = MIKTARI,
    			@KonsinyeFaturaDT_REFCARP = REFCARP
    	   FROM FATURADT WHERE FaturaDT_ID = @deleted_KonsinyeFaturaDT_FID;
    
    	SELECT  @konsinyeGiren = SUM(GIRENMIKTAR),
                @konsinyeCikan = SUM(CIKANMIKTAR)
           FROM FATURADT WHERE KonsinyeFaturaDT_FID = @Deleted_KonsinyeFaturaDT_FID;
    
    	Set @toplamMiktar = COALESCE(@konsinyeGiren,0) + COALESCE(@konsinyeCikan,0); -- alanlardan sadece birisi sadece 0 ın üstünde olabilir, o yüzden topladım. Şimdi hangi alan 0 ın üstünde diye if'lerle boğuşmamak için...
    
    	IF (@Deleted_ISLEMKODU LIKE '%Alis%') OR (@Deleted_ISLEMKODU LIKE '%KonsinyeGirisIade%') OR (@Deleted_ISLEMKODU LIKE '%Mustahsil%')
    		UPDATE FATURADT	SET GIRENMIKTAR = (@KonsinyeFaturaDT_MIKTARI * @KonsinyeFaturaDT_REFCARP) - @toplamMiktar , KRS_KONSINYE = @toplamMiktar WHERE (FaturaDT_ID = @Deleted_KonsinyeFaturaDT_FID);
    	ELSE IF (@Deleted_ISLEMKODU LIKE '%Satis%') OR (@Deleted_ISLEMKODU LIKE '%KonsinyeCikisIade%')
    		UPDATE FATURADT	SET CIKANMIKTAR = (@KonsinyeFaturaDT_MIKTARI * @KonsinyeFaturaDT_REFCARP) - @toplamMiktar , KRS_KONSINYE = @toplamMiktar WHERE (FaturaDT_ID = @Deleted_KonsinyeFaturaDT_FID);
    END
    
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deleted_FaturaDT_ID, 'FATURADT';
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_FaturaDT_After_Delete.md`</small>
