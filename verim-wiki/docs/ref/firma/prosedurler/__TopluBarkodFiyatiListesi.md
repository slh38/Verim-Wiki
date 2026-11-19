# __TopluBarkodFiyatiListesi

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Seçilen fiyat grubu ve stok filtrelerine (grup, özel kod 1–4, marka) göre barkod-fiyat listesi.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FiyatGrubu_FID` | int |  |
| 2 | `@StokGrubu_FID` | int |  |
| 3 | `@OzelKod1_FID` | int |  |
| 4 | `@OzelKod2_FID` | int |  |
| 5 | `@OzelKod3_FID` | int |  |
| 6 | `@OzelKod4_FID` | int |  |
| 7 | `@Markasi_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BARKODU, BirimFiyati, FiyatGrubu_FID, Fiyat_ID, StokKart_FID`
- [FIYATGRUBU](../tablolar/FIYATGRUBU.md) — kolonlar: `FiyatGrubu_ID, Tanim`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 470e7902d1)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__TopluBarkodFiyatiListesi]
    	@FiyatGrubu_FID INT,
    	@StokGrubu_FID INT,
    	@OzelKod1_FID INT,
    	@OzelKod2_FID INT,
    	@OzelKod3_FID INT,
    	@OzelKod4_FID INT,
    	@Markasi_FID INT
    AS
    BEGIN
    	-- Temp Table Kald�r�l�yor
    	IF OBJECT_ID('tempdb..#STOKLAR') IS NOT NULL DROP TABLE #STOKLAR
    
    	DECLARE @fiyatGrubuTanim VARCHAR(20) = (SELECT Tanim FROM FIYATGRUBU WHERE FiyatGrubu_ID = @FiyatGrubu_FID)
    
    	-- Temel Tablo Olusturuluyor
    	CREATE TABLE #STOKLAR
    	(
    		ID INT IDENTITY(1, 1),
    		-- STOKKART
    		StokKart_ID INT,
    		STOKKODU VARCHAR(30),
    		STOKADI VARCHAR(100),
    		ALISFIYATISK DECIMAL(18, 6),
    		SATISFIYATISK DECIMAL(18, 6),
    		ORTMALIYET DECIMAL(38,22),
    		KDV DECIMAL(18, 6),
    		AlisKdvOrani DECIMAL(18, 6),
    		DOVIZTURU VARCHAR(5),
    		BirimTanim_FID INT,
    		StokKategori_FID INT,
    		GRUBU VARCHAR(20),
    		-- StokKategori
    		StokKategoriAdi VARCHAR(35),
    		-- OzelList
    		StokGrupAdi VARCHAR(40),
    		-- BIRIMTANIMDT
    		BIRIM VARCHAR(10),
    		--BARKOD
    		Barkod_ID INT,
    		BARKODU VARCHAR(30),
    		ACIKLAMA VARCHAR(50),
    		-- FIYATGRUBU
    		FiyatGrubu_FID INT,
    		FiyatGrubuTanimi VARCHAR(20),
    		-- FIYAT
    		Fiyat_ID INT,
    		FiyatBirimFiyati DECIMAL(18, 6),
    
    		-- Kontrol alani
    		DegisenSatir bit
    	)
    	DECLARE @SqlInsertSorgu VARCHAR(1250) = 'INSERT INTO #STOKLAR (StokKart_ID, STOKKODU, STOKADI, ALISFIYATISK, SATISFIYATISK, ORTMALIYET, KDV,AlisKdvOrani, DOVIZTURU, BirimTanim_FID, StokKategori_FID, GRUBU, StokKategoriAdi, StokGrupAdi, BIRIM, Barkod_ID, BARKODU, ACIKLAMA) SELECT S.StokKart_ID, S.STOKKODU, S.STOKADI, S.ALISFIYATI, S.SATISFIYATI, S.ORTMALIYET, S.KDV, S.AlisKdvOrani, S.DOVIZTURU, S.BirimTanim_FID, S.StokKategori_FID, S.GRUBU, (SELECT KategoriAdi FROM STOKKATEGORI WHERE StokKategori_ID = S.StokKategori_FID) AS StokKategoriAdi, (SELECT OZELKOD FROM OZELLIST WHERE TURU = ''StokKart_StokGrubu_FID'' AND OzelList_ID = S.StokGrubu_FID) AS StokGrupAdi, (SELECT  COALESCE((SELECT BIRIM FROM BIRIMTANIMDT WHERE BirimTanimDT_ID = VarsayilanBirim_FID), (SELECT TOP 1 BIRIM FROM BIRIMTANIMDT WHERE CARPAN = 1 AND BirimTanim_FID = STOKKART.BirimTanim_FID), (SELECT BIRIM FROM BIRIMTANIMDT WHERE BIRIM = STOKKART.VarsayilanBirim)) AS Varsayilan FROM STOKKART WHERE StokKart_ID = S.StokKart_ID) AS BIRIM, B.Barkod_ID, B.BARKODU, B.ACIKLAMA FROM STOKKART AS S
    	INNER JOIN BARKOD AS B ON '
    
    	DECLARE @StokKartFiltre VARCHAR(300) = 'S.StokKart_ID = B.StokKart_FID'
    	IF(@StokGrubu_FID != -1)
    	BEGIN
    		SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '%S.StokKart_ID = B.StokKart_FID' THEN ' WHERE StokGrubu_FID = ' + CONVERT(VARCHAR(10), @StokGrubu_FID) ELSE  ' AND StokGrubu_FID = ' + CONVERT(VARCHAR(10), @StokGrubu_FID) END
    	END
    	IF(@OzelKod1_FID != -1)
    	BEGIN
    		SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '%S.StokKart_ID = B.StokKart_FID' THEN ' WHERE OzelKod1_FID = ' + CONVERT(VARCHAR(10), @OzelKod1_FID) ELSE  ' AND OzelKod1_FID = ' + CONVERT(VARCHAR(10), @OzelKod1_FID) END
    	END
    	IF(@OzelKod2_FID != -1)
    	BEGIN
    		SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '%S.StokKart_ID = B.StokKart_FID' THEN ' WHERE OzelKod2_FID = ' + CONVERT(VARCHAR(10), @OzelKod2_FID) ELSE  ' AND OzelKod2_FID = ' + CONVERT(VARCHAR(10), @OzelKod2_FID) END
    	END
    	IF(@OzelKod3_FID != -1)
    	BEGIN
    		SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '%S.StokKart_ID = B.StokKart_FID' THEN ' WHERE OzelKod3_FID = ' + CONVERT(VARCHAR(10), @OzelKod3_FID) ELSE  ' AND OzelKod3_FID = ' + CONVERT(VARCHAR(10), @OzelKod3_FID) END
    	END
    	IF(@OzelKod4_FID != -1)
    	BEGIN
    		SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '%S.StokKart_ID = B.StokKart_FID' THEN ' WHERE OzelKod4_FID = ' + CONVERT(VARCHAR(10), @OzelKod4_FID) ELSE  ' AND OzelKod4_FID = ' + CONVERT(VARCHAR(10), @OzelKod4_FID) END
    	END
    	IF(@Markasi_FID != -1)
    	BEGIN
    		SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '%S.StokKart_ID = B.StokKart_FID' THEN ' WHERE Markasi_FID = ' + CONVERT(VARCHAR(10), @Markasi_FID) ELSE  ' AND Markasi_FID = ' + CONVERT(VARCHAR(10), @Markasi_FID) END
    	END
    
    	EXEC (@SqlInsertSorgu + ' ' + @StokKartFiltre)
    
    	DECLARE @satirId INT, @stokId INT, @barkodu VARCHAR(30)
    	DECLARE CRS_BarkodFiyat CURSOR FOR
    		SELECT ID, StokKart_ID, BARKODU FROM #STOKLAR
    	OPEN CRS_BarkodFiyat
    	FETCH NEXT FROM CRS_BarkodFiyat INTO @satirId, @stokId, @barkodu
    	WHILE @@FETCH_STATUS = 0
    	BEGIN
    		DECLARE
    			@fiyatId INT = (SELECT TOP 1 Fiyat_ID FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @barkodu AND FiyatGrubu_FID = @FiyatGrubu_FID),
    			@birimFiyat DECIMAL(18, 6) = (SELECT TOP 1 BirimFiyati FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @barkodu AND FiyatGrubu_FID = @FiyatGrubu_FID)
    
    		UPDATE #STOKLAR SET FiyatGrubu_FID = @FiyatGrubu_FID, FiyatGrubuTanimi = @fiyatGrubuTanim, Fiyat_ID = @fiyatId, FiyatBirimFiyati = @birimFiyat WHERE ID = @satirId
    
    		FETCH NEXT FROM CRS_BarkodFiyat INTO @satirId, @stokId, @barkodu
    	END
    	CLOSE CRS_BarkodFiyat
    	DEALLOCATE CRS_BarkodFiyat
    
    	SELECT * FROM #STOKLAR ORDER BY STOKADI
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TopluBarkodFiyatiListesi.md`</small>
