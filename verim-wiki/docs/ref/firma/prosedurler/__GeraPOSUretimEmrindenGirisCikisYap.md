# __GeraPOSUretimEmrindenGirisCikisYap

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Satırın OZELKOD'unda tutulan üretim emri ID'sinden üretim giriş/çıkış stok fişlerini oluşturur (__UretimGirisCikisYap + STOKFISI/STOKFISIDT).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaDTId` | int |  |
| 2 | `@KullaniciID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, ACIKLAMA3, BELGENO, Depolar_FID, GC_Tipi, ISLEMKODU, ISLEMTIPI, PARABIRIMI, TARIH`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, BIRIMFIYAT, BIRIMI, CIKANMIKTAR, DVZBIRIMFIYAT, Depolar_FID, GC_Tipi, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, KODU, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZEDERI, StokFisi_FID, StokKart_FID, TOPLAM, TURU`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, MIKTARI, OZELKOD`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`
- [__URETIMDT](../tablolar/__URETIMDT.md) — kolonlar: `BIRIMFIYATI, BIRIMI, MIKTARI, PARABIRIMI, REFCARP, StokKart_FID, TOPLAMFIYATI, Uretim_FID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `Depolar_FID, DurumKodu, ISLEMKODU, MIKTAR, StokKart_FID, UretimRct_ID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) — kolonlar: `BIRIMFIYAT, BIRIMI, Depolar_FID, HAMSTOKADI, HAMSTOKKODU, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, StokKart_FID, TOPLAMFIYAT, UretimRct_FID`

## Çağırdığı prosedür / fonksiyonlar

[__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:51 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1cf09346d7)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraPOSUretimEmrindenGirisCikisYap]
    	@FaturaDTId INT,
    	@KullaniciID INT
    AS
    BEGIN
    	SET NOCOUNT OFF
    	-- Tanimlamalar
    	DECLARE
    		@FatDtID INT = @FaturaDTId,
    		@UretimEmriID INT = CONVERT(INT, ISNULL((SELECT OZELKOD FROM FATURADT WHERE FaturaDT_ID = @FaturaDTId),0))
    
    	DECLARE @EmirStoklari TABLE
    	(
    		Emir_ID INT IDENTITY,
    		StokKart_FID INT,
    		Miktar DECIMAL(18,6),
    		RefCarp DECIMAL(18,6),
    		Birimi VARCHAR(10),
    		BirimFiyati DECIMAL(18,6),
    		ToplamFiyati DECIMAL(18,6),
    		ParaBirimi VARCHAR(5)
    	)
    
    	DECLARE @StokReceteleri TABLE
    	(
    		StokRecete_ID INT IDENTITY,
    		Recete_ID INT
    	)
    	---------------
    
    	-- Islemler
    	INSERT INTO @EmirStoklari SELECT StokKart_FID, MIKTARI, REFCARP, BIRIMI, ISNULL(BIRIMFIYATI,0), TOPLAMFIYATI, PARABIRIMI FROM __URETIMDT WHERE Uretim_FID = @UretimEmriID
    
    	DECLARE
    		@EmirStok_ID INT = 1,
    		@GirisFisID INT,
    		@CikisFisiID INT
    
    	----------------- Uretim Giris Cikis Proc.
    	DECLARE @UretimMiktari DECIMAL(18,6) = (SELECT MIKTARI FROM FATURADT WHERE FaturaDT_ID = @FaturaDTID)
    	EXEC __UretimGirisCikisYap @UretimEmriID, @UretimMiktari, -1, NULL, @KullaniciID
    	--===============================
    
    	----------------- Stok Fisi Giris
    	INSERT INTO STOKFISI (ACIKLAMA, TARIH, PARABIRIMI, ISLEMTIPI, Depolar_FID, ISLEMKODU, GC_Tipi, BELGENO, ACIKLAMA3)
    	VALUES ((CONVERT(VARCHAR(20), @FaturaDTID) + ' ID''li FaturaDT Giriş İşlemi'),
    			CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME),
    			'TL',
    			'Üretim Giriş',
    			(SELECT Depolar_FID FROM __URETIMRCT WHERE StokKart_FID = (SELECT StokKart_FID FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID) AND ISLEMKODU = 'Orjinal' AND DurumKodu = 'Aktif'),
    			'ST_UretimGiris',
    			1,
    			@FaturaDTID,
    			CONVERT(VARCHAR(20), @FaturaDTID) + ' ID''li FaturaDT işlemi')
    	SET @GirisFisID = SCOPE_IDENTITY()
    	--===============================
    	----------------- Stok Fisi Cikis
    	INSERT INTO STOKFISI (ACIKLAMA, TARIH, PARABIRIMI, ISLEMTIPI, Depolar_FID, ISLEMKODU, GC_Tipi, BELGENO, ACIKLAMA3)
    		VALUES((CONVERT(VARCHAR(20), @FaturaDTID) + ' ID''li FaturaDT Çıkış İşlemi'),
    				CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME),
    				'TL',
    				'Üretim Çıkış',
    				(SELECT Depolar_FID FROM __URETIMRCT WHERE StokKart_FID = (SELECT StokKart_FID FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID) AND ISLEMKODU = 'Orjinal' AND DurumKodu = 'Aktif'),
    				'ST_UretimCikis',
    				2,
    				@FaturaDTID,
    				CONVERT(VARCHAR(20), @FaturaDTID) + ' ID''li FaturaDT işlemi')
    	SET @CikisFisiID = SCOPE_IDENTITY()
    --===============================
    
    
    	WHILE((SELECT COUNT(StokKart_FID) FROM @EmirStoklari) > 0)
    	BEGIN
    		----------------- StokFisiDT Giris
    		INSERT INTO STOKFISIDT (StokFisi_FID, StokKart_FID, ACIKLAMA, Depolar_FID, ISLEMTARIHI, TURU, GIRENMIKTAR, MIKTARI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAM, DVZBIRIMFIYAT, STOKDOVIZEDERI, KODU, ISLEMKODU)
    		VALUES (@GirisFisID,
    				(SELECT StokKart_FID FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT STOKADI FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID)),
    				(SELECT Depolar_FID FROM __URETIMRCT WHERE StokKart_FID = (SELECT StokKart_FID FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID) AND ISLEMKODU = 'Orjinal' AND DurumKodu = 'Aktif'),
    				CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME),
    				'Stok',
    				(SELECT Miktar FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT Miktar FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT RefCarp FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT Birimi FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT BirimFiyati FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT ParaBirimi FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT ToplamFiyati FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT ToplamFiyati FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT ToplamFiyati FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID),
    				(SELECT STOKKODU FROM STOKKART WHERE StokKart_ID = (SELECT StokKart_FID FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID)),
    				'ST_UretimGiris')
    		--==============================
    
    
    		--------------- Alt Uretim Stok Cikislarini Yap
    		----------------- Stok Fisi Cikis
    		DECLARE
    			@EklenenStokKartID INT,
    			@EklenenMiktar DECIMAL
    
    		DECLARE @UretimDT TABLE
    		(
    			ID INT IDENTITY,
    			StokFisi_FID INT,
    			StokKart_FID INT,
    			Depolar_FID INT,
    			Aciklama VARCHAR(100),
    			CikanMiktar DECIMAL (18,6),
    			Miktari DECIMAL (18,6),
    			RefBirimi VARCHAR(10),
    			RefCarp DECIMAL (18,6),
    			Birimi VARCHAR(10),
    			BirimFiyat DECIMAL (18,6),
    			ParaBirimi VARCHAR(5),
    			Toplam DECIMAL (18,6),
    			Kodu VARCHAR(30)
    		)
    
    		SELECT @EklenenStokKartID = (SELECT StokKart_FID FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID), @EklenenMiktar = (SELECT Miktar FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID)
    
    		INSERT INTO @UretimDT SELECT @CikisFisiID, StokKart_FID, Depolar_FID, HAMSTOKADI, MIKTARI, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, PARABIRIMI, TOPLAMFIYAT, HAMSTOKKODU FROM __URETIMRCTDT WHERE UretimRct_FID = (SELECT UretimRct_ID FROM __URETIMRCT WHERE StokKart_FID = @EklenenStokKartID AND ISLEMKODU = 'Orjinal')
    		--==============================
    		----------------- StokFisiDT Cikis
    		DECLARE
    			@_Id INT,
    			@NID INT
    		DECLARE @RCTMiktar DECIMAL = (SELECT TOP 1 MIKTAR FROM __URETIMRCT WHERE StokKart_FID = @EklenenStokKartID AND ISLEMKODU = 'Orjinal')
    
    		DECLARE @RCTID INT -- Recetenin IDsi
    		SET @RCTID = (SELECT UretimRct_ID FROM __URETIMRCT WHERE StokKart_FID = @EklenenStokKartID AND ISLEMKODU = 'Orjinal')
    
    		DECLARE @StokFisiCikisID TABLE (ID INT)
    		DECLARE @_CikisFisiID INT
    
    			SET @_Id = 1
    			SET @NID = @_Id
    		WHILE ((SELECT COUNT(ID) FROM @UretimDT) > 0)
    		BEGIN
    			SELECT TOP 1 @_Id = @NID FROM @UretimDT
    
    			INSERT INTO STOKFISIDT (StokFisi_FID, StokKart_FID, Depolar_FID, ISLEMTARIHI, TURU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, PARABIRIMI, KODU, ISLEMKODU, GC_Tipi) SELECT @CikisFisiID, StokKart_FID, Depolar_FID, CAST(CONVERT(VARCHAR, GETDATE(), 101) AS DATETIME), 'Stok', Aciklama, 0, ((rctdt.Miktari / @RCTMiktar) * (SELECT Miktar FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID)), ((rctdt.Miktari / @RCTMiktar) * (SELECT Miktar FROM @EmirStoklari WHERE Emir_ID = @EmirStok_ID)), RefBirimi, RefCarp,Birimi, ParaBirimi, Kodu, 'ST_UretimCikis', 2 FROM @UretimDT as rctdt WHERE ID = @_Id
    
    			Delete @UretimDT Where ID = @_Id
    			SET @NID = @NID + 1
    		END
    		--==============================
    
    		DELETE @EmirStoklari WHERE Emir_ID = @EmirStok_ID
    		SET @EmirStok_ID = @EmirStok_ID + 1
    	END
    	---------------
    
    
    	SET NOCOUNT ON
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GeraPOSUretimEmrindenGirisCikisYap.md`</small>
