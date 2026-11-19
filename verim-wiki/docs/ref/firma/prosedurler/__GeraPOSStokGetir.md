# __GeraPOSStokGetir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> POS'un ürün bilgisi SP'si — stok ID'si ya da barkoddan ürünü; fiyatını, birimlerini, KDV'sini, depo mevcudunu, varyant/takım/reçete/opsiyon bilgisini tek satırda döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@AnaStok_FID` | int |  |
| 2 | `@StokKart_ID` | int |  |
| 3 | `@CariKart_FID` | int |  |
| 4 | `@Barkodu` | nvarchar(30) |  |
| 5 | `@DepoId` | int |  |
| 6 | `@DetayliBilgi` | bit |  |

## Açıklama

Parametreler: `@AnaStok_FID`, `@StokKart_ID`, `@CariKart_FID`, `@Barkodu` (NULL → 'BOS'), `@DepoId`, `@DetayliBilgi` (1 ise depo mevcudu, son satış fiyatı gibi ağır alanlar da hesaplanır).

Dönen kolonlar (özet): `StokKart_ID, StokAdi, StokKodu, StokParaBirimi, StokKdv, TakimUrun, BirimTanim_FID, VarsayilanBirim_FID, StokBirimi, StokRefBirim, StokBirimCarpan, StokBirimFiyati, KdvDurumKodu, ind, HizliUretimVar, VarsayilanBirim, TartiliMi, YazarKasaDepartmanId, PLUNo, REFCARP, Mevcut, SonSatisFiyati, UretimRecetesiVar, AltStokSablonId, FaturaSablonuVarMi, FaturaSablonuZorunluMu, StokDetayVar`.

Çağıranlar: `__FaturaWebIslemleri` ve `__SiparisWebIslemleri` (her satır için), GeraPOSWeb `StokGetirRepository`.

## Dikkat

- **Fiyatı çekirdek `FN$FiyatGetir` ile değil, FIYAT tablosunu kendi mantığıyla okuyarak bulur.** POS ile masaüstü Verim aynı ürün/cari için farklı fiyat bulabilir. Yeni API'de fiyat tek bir kurala bağlanmalı.
- Yazarkasa entegrasyonu için `YazarKasaDepartmanId` ve `PLUNo` (__YAZARKASADEPARTMAN) döner.
- Satır başına çağrıldığı için çok satırlı belgelerde yavaş.

Benzeri: `__GeraPOSStokGetirAlisFiyati` (aynı yapı, alış fiyatıyla), `__GeraPOSKategoriyeGoreStoklariGetir` (kategori butonuna basınca ürün listesi).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`
- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BIRIMI, BOYUT1_FID, BOYUT2_FID, StokKart_FID, TARTILI`
- [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md) — kolonlar: `BirimTanimDT_FID, Carpan, StokKart_FID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, CARPAN, StokKart_FID`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CARIDOVIZI, CariKart_ID, FiyatGrubu_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, Birimi, CariKart_FID, FiyatGrubu_FID, FiyatTurKodu, Fiyat_ID, IndirimYuzde, KdvDurumKodu, KdvDurumu, ParaBirimi, StokGrubu_FID, StokKart_FID`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `FiyatGrubu_FID, KDVORANI`
- [STOKDETAYSABLON](../tablolar/STOKDETAYSABLON.md) — kolonlar: `StokDetaySablon_ID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, BirimTanim_FID, DOVIZTURU, GununUrunu, KDV, MEVCUT, STOKADI, STOKKODU, StokEtiket_FID, StokGrubu_FID, StokKart_ID, StokKategori_FID, TakimUrun, Takip, VarsayilanBirim, VarsayilanBirimCarpan, VarsayilanBirim_FID`
- [View_DepoMevcutlari](../viewler/View_DepoMevcutlari.md) — kolonlar: `Depolar_FID, MEVCUT, StokKart_FID`
- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `BIRIMFIYAT, BIRIMI, CariKart_FID, FisDT_ID, ISLEMKODU, ISLEMTARIHI, PARABIRIMI, StokKart_FID`
- [__KATEGORI](../tablolar/__KATEGORI.md) — kolonlar: `StokKategori_FID, YazarKasaDeptID`
- [__STOKFATURASABLONU](../tablolar/__STOKFATURASABLONU.md) — kolonlar: `StokFaturaSablonu_ID, StokKart_FID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `ISLEMKODU, StokKart_FID, UretimRct_ID`
- [__YAZARKASADEPARTMAN](../tablolar/__YAZARKASADEPARTMAN.md) — kolonlar: `DepartmanDegeri, DepartmanID`

## Çağırdığı prosedür / fonksiyonlar

[__ToTL](../fonksiyonlar/__ToTL.md)

## Bu nesneyi kullananlar

[__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-09-01 16:48:01 |
| eTic·Adım | eticaret | B | 2026-10-31 10:11:01 |
| eTic·DBMob | eticaret | C | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:50 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, Ürt·Elitra, Ürt·Brango  (hash e5ad670f0f)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraPOSStokGetir]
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
    		AltStokSablonId int,
    		FaturaSablonuVarMi bit,
    		FaturaSablonuZorunluMu bit,
    		StokDetayVar bit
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
    					  (SELECT TOP 1 BIRIMFIYAT FROM View_STOKHAREKETLERI WHERE StokKart_FID = @StokKartID AND ISLEMKODU = 'FT_Satis' ORDER BY ISLEMTARIHI DESC) FROM STOKKART AS s WITH(NOLOCK) WHERE s.StokKart_ID = @StokKartID)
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
    		ISNULL(((SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BIRIM = ISNULL((SELECT TOP 1 BIRIMI FROM BARKOD WITH(NOLOCK) WHERE BARKODU = @Barkod AND StokKart_FID = @StokKartID),
    		(SELECT ISNULL(VarsayilanBirim, ISNULL(VarsayilanBirim_FID, BirimTanim_FID)) FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID)) AND StokKart_FID = @StokKartID)),
    	(SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BIRIM = ISNULL((SELECT TOP 1 BIRIMI FROM BARKOD WITH(NOLOCK) WHERE BARKODU = @Barkod AND StokKart_FID = @StokKartID), (SELECT ISNULL(VarsayilanBirim, ISNULL(VarsayilanBirim_FID, BirimTanim_FID)) FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID)) and BirimTanim_FID = (Select st.BirimTanim_FID from @StokKart as st))),
    		(SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WHERE BirimTanim_FID = (SELECT BirimTanim_FID FROM STOKKART WHERE StokKart_ID = @StokKartID)and BirimTanim_FID = (Select st.BirimTanim_FID from @StokKart as st)))
    
    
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
    
    		IF exists(select * from BIRIMCARPAN where StokKart_FID = @StokKart_ID and BirimTanimDT_FID = @birimTanim)
    		BEGIN
    			update @StokKart set StokBirimCarpan = (select BIRIMCARPAN.Carpan from BIRIMCARPAN where StokKart_FID = @StokKart_ID and BirimTanimDT_FID = @birimTanim)
    		END
    	END
    
    	----- Birim Fiyat Getiriliyor
    	DECLARE @StokBirim varchar(50)
    	SET @StokBirim = (SELECT TOP 1 StokBirimi FROM @StokKart)
    
    	IF(@AnaStokFID IS NULL)
    	BEGIN
    		DECLARE @CariFiyatGrubu INT = (SELECT FiyatGrubu_FID FROM CARIKART WITH(NOLOCK) WHERE CariKart_ID = @CariKartID)
    		declare @CariFiyatGrubuDovizi varchar(5) = (select CARIKART.CARIDOVIZI from CARIKART with(nolock) where CariKart_ID = @CariKartID)
    
    		DECLARE @Yapildi bit
    		SET @Yapildi = 0
    
    		IF((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu) > 0)
    		BEGIN
    			DECLARE @birimFiyatiKuru VARCHAR(5) = (SELECT TOP 1 ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    			DECLARE @birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    
    			UPDATE @StokKart SET
    				StokBirimFiyati = (CASE WHEN @birimFiyatiKuru <> @CariFiyatGrubuDovizi THEN dbo.__ToTL(@birimFiyatiKuru, @birimFiyat) ELSE @birimFiyat END),
    				KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu),
    				StokParaBirimi = (SELECT TOP 1 FIYAT.ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    			SET @Yapildi = 1
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			IF ((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)>0)
    			BEGIN
    				DECLARE @birimFiyatiKuru1 VARCHAR(5) = (SELECT TOP 1 ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    				DECLARE @birimFiyat1 DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    
    				UPDATE @StokKart SET
    					StokBirimFiyati = (CASE WHEN @birimFiyatiKuru1 <> @CariFiyatGrubuDovizi THEN dbo.__ToTL(@birimFiyatiKuru1, @birimFiyat1) ELSE @birimFiyat1 END),
    					KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu),
    					StokParaBirimi = (SELECT TOP 1 FIYAT.ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			IF(@CariFiyatGrubu = -1)
    			BEGIN
    				DECLARE @birimFiyatiKuru2 VARCHAR(5) = (SELECT TOP 1 ISNULL(PARABIRIMI, 'TL') FROM View_STOKHAREKETLERI WHERE ISLEMKODU = 'FT_Satis' AND StokKart_FID = @StokKartID AND BIRIMI = (SELECT TOP 1 StokBirimi FROM @StokKart) AND CariKart_FID = @CariKartID ORDER BY FisDT_ID DESC)
    				DECLARE @birimFiyat2 DECIMAL(18, 6) = (SELECT TOP 1 ISNULL(BIRIMFIYAT, 0) FROM View_STOKHAREKETLERI WHERE ISLEMKODU = 'FT_Satis' AND StokKart_FID = @StokKartID AND BIRIMI = (SELECT TOP 1 StokBirimi FROM @StokKart) AND CariKart_FID = @CariKartID ORDER BY FisDT_ID DESC)
    
    				UPDATE @StokKart SET
    					StokBirimFiyati = (CASE WHEN @birimFiyatiKuru2 <> @CariFiyatGrubuDovizi THEN dbo.__ToTL(@birimFiyatiKuru2, @birimFiyat2) ELSE @birimFiyat2 END)
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			DECLARE @VarsayilanFiyatGrubu int
    			SET @VarsayilanFiyatGrubu = (SELECT FiyatGrubu_FID FROM SECENEK WITH(NOLOCK))
    			IF ((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL ) > 0)
    			BEGIN
    				DECLARE @birimFiyatiKuru3 VARCHAR(5) = (SELECT TOP 1 ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
    				DECLARE @birimFiyat3 DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
    
    				UPDATE @StokKart SET
    					StokBirimFiyati = (CASE WHEN @birimFiyatiKuru3 <> @CariFiyatGrubuDovizi THEN dbo.__ToTL(@birimFiyatiKuru3, @birimFiyat3) ELSE @birimFiyat3 END),
    					KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL),
    					StokParaBirimi = (SELECT TOP 1 FIYAT.ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
    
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
    			UPDATE @StokKart SET StokBirimFiyati = ISNULL((SELECT BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @_VarsayilanFiyatGrubu AND CariKart_FID IS NULL), 0),
    					StokParaBirimi = (SELECT TOP 1 FIYAT.ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @_VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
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
    	UPDATE @StokKart SET UretimRecetesiVar = (CASE WHEN (SELECT top 1 UretimRct_ID FROM __URETIMRCT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND ISLEMKODU = 'Orjinal') IS NOT NULL THEN 1 ELSE 0 END)
    
    	------ Alt Stok Sablon Kontrol ediliyor
    	UPDATE @StokKart SET AltStokSablonId = ISNULL((SELECT AltStokSablonu_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID),NULL)
    	if((select AltStokSablonId from @StokKart)=0)
    	BEGIN
    		update @StokKart set AltStokSablonId = null
    	END
    
    	------ Stok Fatura Sablonu Kontrol Ediliyor
    	UPDATE @StokKart SET FaturaSablonuVarMi = (CASE WHEN (SELECT COUNT(StokFaturaSablonu_ID) FROM __STOKFATURASABLONU WITH(NOLOCK) WHERE StokKart_FID = @StokKartID) > 0 THEN 1 ELSE 0 END)
    	UPDATE @StokKart SET FaturaSablonuZorunluMu = ISNULL((SELECT Takip FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID),NULL)
    
    	------ Stok Fiyati Yoksa Sifirlaniyor
    	UPDATE @StokKart SET StokBirimFiyati = ISNULL(StokBirimFiyati,0)
    
    	if exists(select top 1 StokDetaySablon_ID from STOKDETAYSABLON where StokKart_FID = @StokKartID)
    	BEGIN
    	update @StokKart set StokDetayVar=1
    	END
    
    	SELECT StokKart_ID, StokAdi, StokKodu, StokParaBirimi, StokKdv, TakimUrun, BirimTanim_FID, VarsayilanBirim_FID, StokBirimi, StokRefBirim, StokBirimCarpan, StokBirimFiyati, KdvDurumKodu, ind, HizliUretimVar, VarsayilanBirim, TartiliMi, YazarKasaDepartmanId, PLUNo, REFCARP, Mevcut, SonSatisFiyati, UretimRecetesiVar, AltStokSablonId, FaturaSablonuVarMi, FaturaSablonuZorunluMu, StokDetayVar FROM @StokKart
    END
    
    ````

??? note "Sürüm B — eTic·Adım  (hash 07a789ff59)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraPOSStokGetir]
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
    		AltStokSablonId int,
    		FaturaSablonuVarMi bit,
    		FaturaSablonuZorunluMu bit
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
    					  (SELECT TOP 1 BIRIMFIYAT FROM View_STOKHAREKETLERI WHERE StokKart_FID = @StokKartID AND ISLEMKODU = 'FT_Satis' ORDER BY ISLEMTARIHI DESC) FROM STOKKART AS s WITH(NOLOCK) WHERE s.StokKart_ID = @StokKartID)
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
    		DECLARE @CariFiyatGrubu INT = (SELECT FiyatGrubu_FID FROM CARIKART WITH(NOLOCK) WHERE CariKart_ID = @CariKartID)
    		DECLARE @Yapildi bit
    		SET @Yapildi = 0
    
    		IF((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu) > 0)
    		BEGIN
    			DECLARE @birimFiyatiKuru VARCHAR(5) = (SELECT TOP 1 ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    			DECLARE @birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    
    			UPDATE @StokKart SET
    				StokBirimFiyati = (CASE WHEN @birimFiyatiKuru <> 'TL' THEN dbo.__ToTL(@birimFiyatiKuru, @birimFiyat) ELSE @birimFiyat END),
    				KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    			SET @Yapildi = 1
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			IF ((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)>0)
    			BEGIN
    				DECLARE @birimFiyatiKuru1 VARCHAR(5) = (SELECT TOP 1 ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    				DECLARE @birimFiyat1 DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    
    				UPDATE @StokKart SET
    					StokBirimFiyati = (CASE WHEN @birimFiyatiKuru1 <> 'TL' THEN dbo.__ToTL(@birimFiyatiKuru1, @birimFiyat1) ELSE @birimFiyat1 END),
    					KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			IF(@CariFiyatGrubu = -1)
    			BEGIN
    				DECLARE @birimFiyatiKuru2 VARCHAR(5) = (SELECT TOP 1 ISNULL(PARABIRIMI, 'TL') FROM View_STOKHAREKETLERI WHERE ISLEMKODU = 'FT_Satis' AND StokKart_FID = @StokKartID AND BIRIMI = (SELECT TOP 1 StokBirimi FROM @StokKart) AND CariKart_FID = @CariKartID ORDER BY FisDT_ID DESC)
    				DECLARE @birimFiyat2 DECIMAL(18, 6) = (SELECT TOP 1 ISNULL(BIRIMFIYAT, 0) FROM View_STOKHAREKETLERI WHERE ISLEMKODU = 'FT_Satis' AND StokKart_FID = @StokKartID AND BIRIMI = (SELECT TOP 1 StokBirimi FROM @StokKart) AND CariKart_FID = @CariKartID ORDER BY FisDT_ID DESC)
    
    				UPDATE @StokKart SET
    					StokBirimFiyati = (CASE WHEN @birimFiyatiKuru2 <> 'TL' THEN dbo.__ToTL(@birimFiyatiKuru2, @birimFiyat2) ELSE @birimFiyat2 END)
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			DECLARE @VarsayilanFiyatGrubu int
    			SET @VarsayilanFiyatGrubu = (SELECT FiyatGrubu_FID FROM SECENEK WITH(NOLOCK))
    			IF ((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL ) > 0)
    			BEGIN
    				DECLARE @birimFiyatiKuru3 VARCHAR(5) = (SELECT TOP 1 ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
    				DECLARE @birimFiyat3 DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
    
    				UPDATE @StokKart SET
    					StokBirimFiyati = (CASE WHEN @birimFiyatiKuru3 <> 'TL' THEN dbo.__ToTL(@birimFiyatiKuru3, @birimFiyat3) ELSE @birimFiyat3 END),
    					KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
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
    	-- ELSE IF((SELECT IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu) IS NOT NULL)
    	-- BEGIN
    		-- UPDATE @StokKart SET ind = ISNULL((SELECT IndirimYuzde FROM FIYAT WHERE CariKart_FID = @CariKartID AND FiyatGrubu_FID = @CariFiyatGrubu), 0)
    	-- END
    
    	------ Ürtim Recetis Kontrol ediliyor
    	UPDATE @StokKart SET UretimRecetesiVar = (CASE WHEN (SELECT top 1 UretimRct_ID FROM __URETIMRCT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND ISLEMKODU = 'Orjinal') IS NOT NULL THEN 1 ELSE 0 END)
    
    	------ Alt Stok Sablon Kontrol ediliyor
    	UPDATE @StokKart SET AltStokSablonId = ISNULL((SELECT AltStokSablonu_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID),NULL)
    
    	------ Stok Fatura Sablonu Kontrol Ediliyor
    	UPDATE @StokKart SET FaturaSablonuVarMi = (CASE WHEN (SELECT COUNT(StokFaturaSablonu_ID) FROM __STOKFATURASABLONU WITH(NOLOCK) WHERE StokKart_FID = @StokKartID) > 0 THEN 1 ELSE 0 END)
    	UPDATE @StokKart SET FaturaSablonuZorunluMu = ISNULL((SELECT Takip FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID),NULL)
    
    	------ Stok Fiyati Yoksa Sifirlaniyor
    	UPDATE @StokKart SET StokBirimFiyati = ISNULL(StokBirimFiyati,0)
    
    	SELECT StokKart_ID, StokAdi, StokKodu, StokParaBirimi, StokKdv, TakimUrun, BirimTanim_FID, VarsayilanBirim_FID, StokBirimi, StokRefBirim, StokBirimCarpan, StokBirimFiyati, KdvDurumKodu, ind, HizliUretimVar, VarsayilanBirim, TartiliMi, YazarKasaDepartmanId, PLUNo, REFCARP, Mevcut, SonSatisFiyati, UretimRecetesiVar, AltStokSablonId, FaturaSablonuVarMi, FaturaSablonuZorunluMu FROM @StokKart
    END
    
    ````

??? note "Sürüm C — eTic·DBMob  (hash a90b338d7f)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraPOSStokGetir]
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
    		AltStokSablonId int,
    		FaturaSablonuVarMi bit,
    		FaturaSablonuZorunluMu bit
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
    					  (SELECT TOP 1 BIRIMFIYAT FROM View_STOKHAREKETLERI WHERE StokKart_FID = @StokKartID AND ISLEMKODU = 'FT_Satis' ORDER BY ISLEMTARIHI DESC) FROM STOKKART AS s WITH(NOLOCK) WHERE s.StokKart_ID = @StokKartID)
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
    		ISNULL(((SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BIRIM = ISNULL((SELECT TOP 1 BIRIMI FROM BARKOD WITH(NOLOCK) WHERE BARKODU = @Barkod AND StokKart_FID = @StokKartID),
    		(SELECT ISNULL(VarsayilanBirim, ISNULL(VarsayilanBirim_FID, BirimTanim_FID)) FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID)) AND StokKart_FID = @StokKartID)),
    	(SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WITH(NOLOCK) WHERE BIRIM = ISNULL((SELECT TOP 1 BIRIMI FROM BARKOD WITH(NOLOCK) WHERE BARKODU = @Barkod AND StokKart_FID = @StokKartID), (SELECT ISNULL(VarsayilanBirim, ISNULL(VarsayilanBirim_FID, BirimTanim_FID)) FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID)) and BirimTanim_FID = (Select st.BirimTanim_FID from @StokKart as st))),
    		(SELECT TOP 1 BirimTanimDT_ID FROM BIRIMTANIMDT WHERE BirimTanim_FID = (SELECT BirimTanim_FID FROM STOKKART WHERE StokKart_ID = @StokKartID)and BirimTanim_FID = (Select st.BirimTanim_FID from @StokKart as st)))
    
    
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
    
    		IF exists(select * from BIRIMCARPAN where StokKart_FID = @StokKart_ID and BirimTanimDT_FID = @birimTanim)
    		BEGIN
    			update @StokKart set StokBirimCarpan = (select BIRIMCARPAN.Carpan from BIRIMCARPAN where StokKart_FID = @StokKart_ID and BirimTanimDT_FID = @birimTanim)
    		END
    	END
    
    	----- Birim Fiyat Getiriliyor
    	DECLARE @StokBirim varchar(50)
    	SET @StokBirim = (SELECT TOP 1 StokBirimi FROM @StokKart)
    
    	IF(@AnaStokFID IS NULL)
    	BEGIN
    		DECLARE @CariFiyatGrubu INT = (SELECT FiyatGrubu_FID FROM CARIKART WITH(NOLOCK) WHERE CariKart_ID = @CariKartID)
    		declare @CariFiyatGrubuDovizi varchar(5) = (select CARIKART.CARIDOVIZI from CARIKART with(nolock) where CariKart_ID = @CariKartID)
    
    		DECLARE @Yapildi bit
    		SET @Yapildi = 0
    
    		IF((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu) > 0)
    		BEGIN
    			DECLARE @birimFiyatiKuru VARCHAR(5) = (SELECT TOP 1 ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    			DECLARE @birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    
    			UPDATE @StokKart SET
    				StokBirimFiyati = (CASE WHEN @birimFiyatiKuru <> @CariFiyatGrubuDovizi THEN dbo.__ToTL(@birimFiyatiKuru, @birimFiyat) ELSE @birimFiyat END),
    				KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu),
    				StokParaBirimi = (SELECT TOP 1 FIYAT.ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE CariKart_FID = @CariKartID AND StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    			SET @Yapildi = 1
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			IF ((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)>0)
    			BEGIN
    				DECLARE @birimFiyatiKuru1 VARCHAR(5) = (SELECT TOP 1 ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    				DECLARE @birimFiyat1 DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    
    				UPDATE @StokKart SET
    					StokBirimFiyati = (CASE WHEN @birimFiyatiKuru1 <> @CariFiyatGrubuDovizi THEN dbo.__ToTL(@birimFiyatiKuru1, @birimFiyat1) ELSE @birimFiyat1 END),
    					KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu),
    					StokParaBirimi = (SELECT TOP 1 FIYAT.ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND CariKart_FID IS NULL AND Birimi = @StokBirim AND FiyatGrubu_FID = @CariFiyatGrubu)
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			IF(@CariFiyatGrubu = -1)
    			BEGIN
    				DECLARE @birimFiyatiKuru2 VARCHAR(5) = (SELECT TOP 1 ISNULL(PARABIRIMI, 'TL') FROM View_STOKHAREKETLERI WHERE ISLEMKODU = 'FT_Satis' AND StokKart_FID = @StokKartID AND BIRIMI = (SELECT TOP 1 StokBirimi FROM @StokKart) AND CariKart_FID = @CariKartID ORDER BY FisDT_ID DESC)
    				DECLARE @birimFiyat2 DECIMAL(18, 6) = (SELECT TOP 1 ISNULL(BIRIMFIYAT, 0) FROM View_STOKHAREKETLERI WHERE ISLEMKODU = 'FT_Satis' AND StokKart_FID = @StokKartID AND BIRIMI = (SELECT TOP 1 StokBirimi FROM @StokKart) AND CariKart_FID = @CariKartID ORDER BY FisDT_ID DESC)
    
    				UPDATE @StokKart SET
    					StokBirimFiyati = (CASE WHEN @birimFiyatiKuru2 <> @CariFiyatGrubuDovizi THEN dbo.__ToTL(@birimFiyatiKuru2, @birimFiyat2) ELSE @birimFiyat2 END)
    				SET @Yapildi = 1
    			END
    		END
    		IF (@Yapildi = 0)
    		BEGIN
    			DECLARE @VarsayilanFiyatGrubu int
    			SET @VarsayilanFiyatGrubu = (SELECT FiyatGrubu_FID FROM SECENEK WITH(NOLOCK))
    			IF ((SELECT COUNT(*) FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL ) > 0)
    			BEGIN
    				DECLARE @birimFiyatiKuru3 VARCHAR(5) = (SELECT TOP 1 ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
    				DECLARE @birimFiyat3 DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
    
    				UPDATE @StokKart SET
    					StokBirimFiyati = (CASE WHEN @birimFiyatiKuru3 <> @CariFiyatGrubuDovizi THEN dbo.__ToTL(@birimFiyatiKuru3, @birimFiyat3) ELSE @birimFiyat3 END),
    					KdvDurumKodu = (SELECT TOP 1 KdvDurumKodu FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL),
    					StokParaBirimi = (SELECT TOP 1 FIYAT.ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
    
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
    			UPDATE @StokKart SET StokBirimFiyati = ISNULL((SELECT BirimFiyati FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @_VarsayilanFiyatGrubu AND CariKart_FID IS NULL), 0),
    					StokParaBirimi = (SELECT TOP 1 FIYAT.ParaBirimi FROM FIYAT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND Birimi = @StokBirim AND FiyatGrubu_FID = @_VarsayilanFiyatGrubu AND CariKart_FID IS NULL)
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
    	UPDATE @StokKart SET UretimRecetesiVar = (CASE WHEN (SELECT top 1 UretimRct_ID FROM __URETIMRCT WITH(NOLOCK) WHERE StokKart_FID = @StokKartID AND ISLEMKODU = 'Orjinal') IS NOT NULL THEN 1 ELSE 0 END)
    
    	------ Alt Stok Sablon Kontrol ediliyor
    	UPDATE @StokKart SET AltStokSablonId = ISNULL((SELECT AltStokSablonu_FID FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID),NULL)
    	if((select AltStokSablonId from @StokKart)=0)
    	BEGIN
    		update @StokKart set AltStokSablonId = null
    	END
    
    	------ Stok Fatura Sablonu Kontrol Ediliyor
    	UPDATE @StokKart SET FaturaSablonuVarMi = (CASE WHEN (SELECT COUNT(StokFaturaSablonu_ID) FROM __STOKFATURASABLONU WITH(NOLOCK) WHERE StokKart_FID = @StokKartID) > 0 THEN 1 ELSE 0 END)
    	UPDATE @StokKart SET FaturaSablonuZorunluMu = ISNULL((SELECT Takip FROM STOKKART WITH(NOLOCK) WHERE StokKart_ID = @StokKartID),NULL)
    
    	------ Stok Fiyati Yoksa Sifirlaniyor
    	UPDATE @StokKart SET StokBirimFiyati = ISNULL(StokBirimFiyati,0)
    
    	SELECT StokKart_ID, StokAdi, StokKodu, StokParaBirimi, StokKdv, TakimUrun, BirimTanim_FID, VarsayilanBirim_FID, StokBirimi, StokRefBirim, StokBirimCarpan, StokBirimFiyati, KdvDurumKodu, ind, HizliUretimVar, VarsayilanBirim, TartiliMi, YazarKasaDepartmanId, PLUNo, REFCARP, Mevcut, SonSatisFiyati, UretimRecetesiVar, AltStokSablonId, FaturaSablonuVarMi, FaturaSablonuZorunluMu FROM @StokKart
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GeraPOSStokGetir.md`</small>
