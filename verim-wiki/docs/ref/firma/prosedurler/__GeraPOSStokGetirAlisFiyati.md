# __GeraPOSStokGetirAlisFiyati

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> __GeraPOSStokGetir'in alış fiyatı döndüren kopyası (alış/iade ekranları).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@AnaStok_FID` | int |  |
| 2 | `@StokKart_ID` | int |  |
| 3 | `@CariKart_FID` | int |  |
| 4 | `@Barkodu` | nvarchar(30) |  |
| 5 | `@DepoId` | int |  |
| 6 | `@DetayliBilgi` | bit |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`
- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BIRIMI, BOYUT1_FID, BOYUT2_FID, StokKart_FID, TARTILI`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, CARPAN, StokKart_FID`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, FiyatGrubu2_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, Birimi, CariKart_FID, FiyatGrubu_FID, FiyatTurKodu, Fiyat_ID, IndirimYuzde, KdvDurumKodu, KdvDurumu, StokGrubu_FID, StokKart_FID`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `FiyatGrubu2_FID, KDVORANI`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, BirimTanim_FID, DOVIZTURU, GununUrunu, KDV, MEVCUT, STOKADI, STOKKODU, StokEtiket_FID, StokGrubu_FID, StokKart_ID, StokKategori_FID, TakimUrun, VarsayilanBirim, VarsayilanBirimCarpan, VarsayilanBirim_FID`
- [View_DepoMevcutlari](../viewler/View_DepoMevcutlari.md) — kolonlar: `Depolar_FID, MEVCUT, StokKart_FID`
- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `BIRIMFIYAT, BIRIMI, CariKart_FID, FisDT_ID, ISLEMKODU, ISLEMTARIHI, StokKart_FID`
- [__KATEGORI](../tablolar/__KATEGORI.md) — kolonlar: `StokKategori_FID, YazarKasaDeptID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `ISLEMKODU, StokKart_FID, UretimRct_ID`
- [__YAZARKASADEPARTMAN](../tablolar/__YAZARKASADEPARTMAN.md) — kolonlar: `DepartmanDegeri, DepartmanID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:50 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 8283c69739)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraPOSStokGetirAlisFiyati]
    	@AnaStok_FID int,
    	@StokKart_ID int,
    	@CariKart_FID int,
    	@Barkodu nvarchar(30),
    	@DepoId int,
    	@DetayliBilgi bit
    AS
    BEGIN
    	SET NOCOUNT ON;
    	------ STOKKART tablosu oluşturuldu
    	DECLARE @StokKart TABLE
    	(
    		StokKart_ID int,
    		StokAdi varchar(200),
    		StokKodu varchar(50),
    		StokParaBirimi varchar(10),
    		StokKdv decimal(18,6),
    		TakimUrun bit,
    		BirimTanim_FID int,
    		VarsayilanBirim_FID int,
    		StokBirimi varchar(20),
    		StokRefBirim varchar(20),
    		StokBirimCarpan decimal(18,6),
    		StokBirimFiyati decimal(18,6),
    		KdvDurumKodu varchar(20),
    		ind decimal(18,6),
    		HizliUretimVar bit,
    		VarsayilanBirim varchar(20),
    		TartiliMi bit,
    		YazarKasaDepartmanId int,
    		PLUNo int,
    		REFCARP decimal(18,6),
    		Mevcut decimal(18,6),
    		SonSatisFiyati decimal(18,6),
    		UretimRecetesiVar bit,
    		AltStokSablonId int
    	)
    
    	DECLARE @AnaStokFID int = @AnaStok_FID
    	DECLARE @StokKartID int = @StokKart_ID
    	DECLARE @CariKartID int = @CariKart_FID
    	DECLARE @Barkod nvarchar(30) = ISNULL(@Barkodu, 'BOS')
    
    	----- Yazar Kasa DepartmanID bulunuyor
    	DECLARE @DepartmanId INT
    
        IF ((SELECT YazarKasaDeptID FROM __KATEGORI WITH(NOLOCK) WHERE StokKategori_FID = (SELECT StokKategori_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKart_ID)) IS NOT NULL)
        BEGIN
    	    SET @DepartmanId = (SELECT YazarKasaDeptID AS DeptID FROM __KATEGORI WITH(NOLOCK) WHERE StokKategori_FID = (SELECT StokKategori_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKart_ID))
        END
        ELSE
        BEGIN
    	    SET @DepartmanId = (SELECT TOP 1 DepartmanID AS DeptID FROM __YAZARKASADEPARTMAN WITH(NOLOCK) WHERE DepartmanDegeri = (SELECT KDV FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKart_ID))
        END
    
        IF(@DepartmanId IS NULL)
        BEGIN
    	    DECLARE @StokKDV DECIMAL = ISNULL((SELECT KDV FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKart_ID), (SELECT TOP 1 KDVORANI FROM SECENEK WITH(NOLOCK)))
    
    	    IF(@StokKDV = 0)
    	    BEGIN
    		    SET @DepartmanId = 1
    	    END
    	    ELSE IF(@StokKDV = 1)
    	    BEGIN
    		    SET @DepartmanId = 2
    	    END
    	    ELSE IF(@StokKDV = 8)
    	    BEGIN
    		    SET @DepartmanId = 3
    	    END
    	    ELSE IF(@StokKDV = 18)
    	    BEGIN
    		    SET @DepartmanId = 4
    	    END
    
        END
    
    	----- STOKKART tablosundan ilgili alanlar çekiliyor
    	IF(@DetayliBilgi = 1)
    	BEGIN
    		INSERT INTO @StokKart (StokKart_ID, StokAdi, StokKodu, StokParaBirimi, StokKdv, TakimUrun, BirimTanim_FID, VarsayilanBirim_FID, HizliUretimVar, VarsayilanBirim, TartiliMi, YazarKasaDepartmanId, PLUNo, REFCARP, Mevcut, SonSatisFiyati)
    					  (SELECT StokKart_ID, STOKADI, STOKKODU, DOVIZTURU, ISNULL(KDV, 0), ISNULL(TakimUrun, 0), BirimTanim_FID, VarsayilanBirim_FID , ISNULL(GununUrunu,0), VarsayilanBirim, ISNULL((SELECT TOP 1 TARTILI FROM BARKOD WITH(NOLOCK) WHERE StokKart_FID = @StokKartID), 0), @DepartmanId, (SELECT StokEtiket_FID FROM STOKKART SK WITH(NOLOCK) WHERE SK.StokKart_ID = @StokKartID), ISNULL((SELECT VarsayilanBirimCarpan FROM STOKKART SK WITH(NOLOCK) WHERE SK.StokKart_ID = @StokKartID), 1),
    					  (SELECT CASE WHEN @DepoID = -1 THEN
    							(SELECT MEVCUT FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID)
    						WHEN AltStokSablonu_FID IS NOT NULL AND @Barkod != 'BOS' THEN
    							(SELECT (SUM(ISNULL(GIRENMIKTAR, 0))-SUM(ISNULL(CIKANMIKTAR, 0))) AS MEVCUT FROM ALTSTOK WHERE StokKart_FID = (SELECT StokKart_FID FROM BARKOD WHERE BARKODU = @BARKODU) AND BOYUT1_FID = (SELECT BOYUT1_FID FROM BARKOD WHERE BARKODU = @BARKODU) AND BOYUT2_FID = (SELECT BOYUT2_FID FROM BARKOD WHERE BARKODU = @BARKODU) AND Depolar_FID = @DepoID)
    						ELSE
    							(SELECT MEVCUT FROM View_DepoMevcutlari WHERE StokKart_FID = @StokKartID AND Depolar_FID = @DepoID)
    						END),
    					  (SELECT TOP 1 BIRIMFIYAT FROM View_STOKHAREKETLERI WHERE StokKart_FID = @StokKartID AND ISLEMKODU = 'FT_Alis' ORDER BY ISLEMTARIHI DESC) FROM STOKKART AS s WITH(NOLOCK) WHERE s.StokKart_ID = @StokKartID)
    	END
    	ELSE
    	BEGIN
    		INSERT INTO @StokKart (StokKart_ID, StokAdi, StokKodu, StokParaBirimi, StokKdv, TakimUrun, BirimTanim_FID, VarsayilanBirim_FID, HizliUretimVar, VarsayilanBirim, TartiliMi, YazarKasaDepartmanId, PLUNo, REFCARP)
    					  (SELECT StokKart_ID, STOKADI, STOKKODU, DOVIZTURU, ISNULL(KDV, 0), ISNULL(TakimUrun, 0), BirimTanim_FID, VarsayilanBirim_FID , ISNULL(GununUrunu,0), VarsayilanBirim, ISNULL((SELECT TOP 1 TARTILI FROM BARKOD WITH(NOLOCK) WHERE StokKart_FID = @StokKartID), 0), @DepartmanId, (SELECT StokEtiket_FID FROM STOKKART SK WITH(NOLOCK) WHERE SK.StokKart_ID = @StokKartID), ISNULL((SELECT VarsayilanBirimCarpan FROM STOKKART SK WITH(NOLOCK) WHERE SK.StokKart_ID = @StokKartID), 1) FROM STOKKART AS s WITH(NOLOCK) WHERE s.StokKart_ID = @StokKartID)
    	END
    
    
    	-----Stok birim ID tanımı alınıyor
    	DECLARE @birimTanim int
    	IF(@Barkod = 'BOS')
    	BEGIN
    		SET @birimTanim = ISNULL((SELECT TOP 1  VarsayilanBirim_FID FROM @StokKart),(SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BirimTanim_FID = (SELECT BirimTanim_FID FROM @StokKart) AND StokKart_FID IS NULL AND BirimTanim_FID IS NOT NULL))
    	END
    	ELSE
    	BEGIN
    		SET @birimTanim = ISNULL(
    		ISNULL(((SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BIRIM = ISNULL((SELECT TOP 1 BIRIMI FROM BARKOD WITH(NOLOCK) WHERE BARKODU = @Barkod AND StokKart_FID = @StokKartID), (SELECT ISNULL(VarsayilanBirim, ISNULL(VarsayilanBirim_FID, BirimTanim_FID)) FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID)) AND StokKart_FID = @StokKartID)),
    	(SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BIRIM = ISNULL((SELECT TOP 1 BIRIMI FROM BARKOD WITH(NOLOCK) WHERE BARKODU = @Barkod AND StokKart_FID = @StokKartID), (SELECT ISNULL(VarsayilanBirim, ISNULL(VarsayilanBirim_FID, BirimTanim_FID)) FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID)))),
    		(SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WHERE BirimTanim_FID = (SELECT BirimTanim_FID FROM STOKKART WHERE StokKart_ID = @StokKartID)))
    	END
    
    	----- Stok birim ID tanımlıysa
    	IF(@birimTanim = -1)
    	BEGIN
    		UPDATE @StokKart SET StokBirimi = (SELECT BIRIM FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim),
    							 StokRefBirim = (SELECT TOP 1 BIRIM FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BirimTanim_FID = (SELECT BirimTanim_FID FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BirimTanimDT_ID = @birimTanim)),
    							 StokBirimCarpan = (SELECT CARPAN FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim)
    	END
    	----- Stok birim ID tanımlı değilse
    	ELSE
    	BEGIN
    		----- Barkod boş gelmemişse
    		IF (@Barkod != 'BOS')
    		BEGIN
    			----- Barkod birim tanımına göre alınıyor
    			IF ((SELECT COUNT(*) FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim AND BT.BIRIM = (SELECT BIRIMI FROM BARKOD AS barkod WITH(NOLOCK) WHERE barkod.BARKODU = @Barkod)) > 0)
    			BEGIN
    				UPDATE @StokKart SET
    				  StokBirimi = (SELECT BIRIM FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim AND BT.BIRIM = (SELECT BIRIMI FROM BARKOD AS barkod WITH(NOLOCK) WHERE barkod.BARKODU = @Barkod)),
    				  StokRefBirim = (SELECT BIRIM FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim AND BT.BIRIM = (SELECT BIRIMI FROM BARKOD AS barkod WITH(NOLOCK) WHERE barkod.BARKODU = @Barkod)),
    				  StokBirimCarpan = (SELECT CARPAN FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim AND BT.BIRIM = (SELECT BIRIMI FROM BARKOD AS barkod WITH(NOLOCK) WHERE barkod.BARKODU = @Barkod))
    			END
    			ELSE
    			BEGIN
    				UPDATE @StokKart SET
    				  StokBirimi = (SELECT BIRIM FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim),
    				  StokRefBirim = (SELECT BIRIM FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim),
    				  StokBirimCarpan = (SELECT CARPAN FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim AND BT.BIRIM = (SELECT BIRIMI FROM BARKOD AS barkod WITH(NOLOCK) WHERE barkod.BARKODU = @Barkod))
    			END
    		END
    		----- Barkod boş gelmişse
    		ELSE
    		BEGIN
    			UPDATE @StokKart SET
    				  StokBirimi = (SELECT BIRIM FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim),
    				  StokBirimCarpan = (SELECT CARPAN FROM BIRIMTANIMDT AS BT WITH(NOLOCK) WHERE BT.BirimTanimDT_ID = @birimTanim)
    			if(ISNULL((SELECT ISNULL(BirimTanim_FID, -1) FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BirimTanimDT_ID = @birimTanim), -1)!=-1)
    			BEGIN
    				  UPDATE @StokKart SET
    				  StokRefBirim = (SELECT TOP 1 BIRIM FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BirimTanim_FID = (SELECT BirimTanim_FID FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BirimTanimDT_ID = @birimTanim))
    			END
    			ELSE
    			BEGIN
    			UPDATE @StokKart SET
    				  StokRefBirim = (SELECT TOP 1 BIRIM FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BirimTanim_FID = (SELECT BirimTanim_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID))
    			END
    		END
    	END
    
    	----- Birim Fiyat Getiriliyor
    	DECLARE @StokBirim varchar(50)
    	SET @StokBirim = (SELECT TOP 1 StokBirimi FROM @StokKart)
    
    	IF(@AnaStokFID IS NULL)
    	BEGIN
    		DECLARE @CariFiyatGrubu INT = (SELECT FiyatGrubu2_FID FROM CARIKART WITH(NOLOCK) WHERE CariKart_ID = @CariKartID)
    		DECLARE @Yapildi bit
    		SET @Yapildi = 0
    
    		IF((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu) > 0)
    		BEGIN
    			UPDATE @StokKart SET
    				StokBirimFiyati = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu),
    				KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    			SET @Yapildi = 1
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			IF ((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)>0)
    			BEGIN
    				UPDATE @StokKart SET
    					StokBirimFiyati = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu),
    					KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			IF(@CariFiyatGrubu = -2)
    			BEGIN
    				UPDATE @StokKart SET StokBirimFiyati = (SELECT TOP 1 ISNULL(BIRIMFIYAT, 0) FROM View_STOKHAREKETLERI WHERE ISLEMKODU = 'FT_Alis' AND StokKart_FID = @StokKartID AND BIRIMI = (SELECT TOP 1 StokBirimi FROM @StokKart) AND CariKart_FID = @CariKartID ORDER BY FisDT_ID DESC)
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			DECLARE @VarsayilanFiyatGrubu int
    			SET @VarsayilanFiyatGrubu = (SELECT FiyatGrubu2_FID FROM SECENEK WITH(NOLOCK))
    			IF ((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL ) > 0)
    			BEGIN
    				UPDATE @StokKart SET StokBirimFiyati = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL), KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			UPDATE @StokKart SET StokBirimFiyati = 0
    		END
    	END
    	ELSE
    	BEGIN
    		DECLARE @_VarsayilanFiyatGrubu int
    		SET @_VarsayilanFiyatGrubu = (SELECT FiyatGrubu_FID FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND FiyatTurKodu = (SELECT TOP 1 FiyatTurKodu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @AnaStokFID) AND KdvDurumu = (SELECT TOP 1 KdvDurumu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @AnaStokFID)
    )
    		IF ((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @_VarsayilanFiyatGrubu AND CariKart_FID IS NULL ) > 0)
    		BEGIN
    			UPDATE @StokKart SET StokBirimFiyati = ISNULL((SELECT BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @_VarsayilanFiyatGrubu AND CariKart_FID IS NULL), 0)
    			SET @Yapildi = 1
    		END
    	END
    
    	----- Cari indirimi alınıyor
    	DECLARE @StokGrubu_FID int
    	SET @StokGrubu_FID = ISNULL((SELECT StokGrubu_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID),-1)
    
    	-- Cari + Fiyat grubu + Stok + Birim
    	IF((SELECT TOP 1 IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu AND StokKart_FID = @StokKartID AND Birimi = @StokBirim order by Fiyat_ID desc) IS NOT NULL)
    	BEGIN
    		UPDATE @StokKart SET ind = ISNULL((SELECT TOP 1 IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu AND StokKart_FID = @StokKartID AND Birimi = @StokBirim order by Fiyat_ID desc), 0)
    	END
    	-- Cari + Fiyat grubu + Stok
    	IF((SELECT TOP 1 IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu AND StokKart_FID = @StokKartID order by Fiyat_ID desc) IS NOT NULL)
    	BEGIN
    		UPDATE @StokKart SET ind = ISNULL((SELECT TOP 1 IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu AND StokKart_FID = @StokKartID order by Fiyat_ID desc), 0)
    	END
    	-- Fiyat grubu + Stok grubu
    	ELSE IF((SELECT TOP 1 IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu AND StokGrubu_FID = @StokGrubu_FID order by Fiyat_ID desc) IS NOT NULL)
    	BEGIN
    		UPDATE @StokKart SET ind = ISNULL((SELECT TOP 1 IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu AND StokGrubu_FID = @StokGrubu_FID order by Fiyat_ID desc), 0)
    	END
    	-- Fiyat Grubu
    	ELSE IF((SELECT IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu and StokKart_FID is null and StokGrubu_FID is null) IS NOT NULL)
    	BEGIN
    		UPDATE @StokKart SET ind = ISNULL((SELECT IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu and StokKart_FID is null and StokGrubu_FID is null), 0)
    	END
    
    	------ Ürtim Recetis Kontrol ediliyor
    	UPDATE @StokKart SET UretimRecetesiVar = (CASE WHEN (SELECT UretimRct_ID FROM __URETIMRCT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND ISLEMKODU = 'Orjinal') IS NOT NULL THEN 1 ELSE 0 END)
    
    	------ Alt Stok Sablon Kontrol ediliyor
    	UPDATE @StokKart SET AltStokSablonId = ISNULL((SELECT AltStokSablonu_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID),NULL)
    UPDATE @StokKart SET StokBirimFiyati = ISNULL(StokBirimFiyati,0)
    
    	SELECT StokKart_ID, StokAdi, StokKodu, StokParaBirimi, StokKdv, TakimUrun, BirimTanim_FID, VarsayilanBirim_FID, StokBirimi, StokRefBirim, StokBirimCarpan, StokBirimFiyati, KdvDurumKodu, ind, HizliUretimVar, VarsayilanBirim, TartiliMi, YazarKasaDepartmanId, PLUNo, REFCARP, Mevcut, SonSatisFiyati, UretimRecetesiVar, AltStokSablonId FROM @StokKart
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GeraPOSStokGetirAlisFiyati.md`</small>
