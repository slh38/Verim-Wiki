# __BarkodFiyatOlustur

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir stok/fiyat grubu/birim için barkod bazında fiyat listesi üretir (etiket yazdırma).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokId` | int |  |
| 2 | `@fiyatGrubuId` | int |  |
| 3 | `@birimi` | varchar(10) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `ACIKLAMA, BARKODU, BIRIMI, Barkod_ID, StokKart_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BARKODU, BirimFiyati, FiyatGrubu_FID, Fiyat_ID, StokKart_FID`
- [FIYATGRUBU](../tablolar/FIYATGRUBU.md) — kolonlar: `FiyatGrubu_ID, Tanim`
- [View_STOKBIRIMLERI](../viewler/View_STOKBIRIMLERI.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, Carpan_2, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:46 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 87360c73cc)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__BarkodFiyatOlustur]
    	@stokId INT,
    	@fiyatGrubuId INT,
    	@birimi VARCHAR(10)
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @barkodFiyatTable TABLE(
    		Id INT IDENTITY(1, 1),
    		Barkod_ID INT,
    		BARKODU VARCHAR(30),
    		ACIKLAMA VARCHAR(50),
    		FiyatGrubu_FID INT,
    		FiyatGrubuTanimi VARCHAR(20),
    		Fiyat_ID INT,
    		FiyatBirimFiyati DECIMAL(18, 6),
    		BIRIMI varchar(20),
    		BirimCarpan decimal(18,6),
    		BirimTanim_FID int,
    		BirimTanimDT_FID int
    	)
    
    	IF(@birimi<>'')
    	BEGIN
    		IF(@fiyatGrubuId <> -1)
    		BEGIN
    			DECLARE @fiyatGrubuTanim VARCHAR(20) = (SELECT Tanim FROM FIYATGRUBU WHERE FiyatGrubu_ID = @fiyatGrubuId)
    			INSERT INTO @barkodFiyatTable (Barkod_ID, BARKODU, ACIKLAMA, FiyatGrubu_FID, FiyatGrubuTanimi, BIRIMI, BirimTanim_FID, BirimTanimDT_FID, BirimCarpan)
    			SELECT Barkod_ID, BARKODU, ACIKLAMA, @fiyatGrubuId, @fiyatGrubuTanim, BARKOD.BIRIMI, (SELECT birimler.BirimTanim_FID FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI), (SELECT birimler.BirimTanimDT_ID FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI), (SELECT ISNULL(birimler.Carpan_2, 1) FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI) FROM BARKOD WHERE StokKart_FID = @stokId and BARKOD.BIRIMI = @birimi
    
    			DECLARE @Id INT, @barkodu VARCHAR(30)
    			DECLARE CRS CURSOR FOR
    				SELECT Id, BARKODU FROM @barkodFiyatTable
    			OPEN CRS
    			FETCH NEXT FROM CRS INTO @Id, @barkodu
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    				DECLARE
    					@fiyatId INT = (SELECT ISNULL(Fiyat_ID, 0) FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @barkodu AND FiyatGrubu_FID = @fiyatGrubuId),
    					@birimFiyat DECIMAL(18, 6) = (SELECT BirimFiyati FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @barkodu AND FiyatGrubu_FID = @fiyatGrubuId)
    
    				UPDATE @barkodFiyatTable SET Fiyat_ID = @fiyatId, FiyatBirimFiyati = @birimFiyat WHERE Id = @Id
    
    				FETCH NEXT FROM CRS INTO @Id, @barkodu
    			END
    			CLOSE CRS
    			DEALLOCATE CRS
    		END
    		ELSE
    		BEGIN
    			--- Fiyat Grubu & Barkod Tamami
    			DECLARE @fiyatGrubu_Id INT, @fiyatGrubu_Tanim VARCHAR(20)
    			DECLARE CRS_FiyatGrubu CURSOR FOR
    				SELECT FiyatGrubu_ID, Tanim FROM FIYATGRUBU
    			OPEN CRS_FiyatGrubu
    			FETCH NEXT FROM CRS_FiyatGrubu INTO @fiyatGrubu_Id, @fiyatGrubu_Tanim
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    				INSERT INTO @barkodFiyatTable (Barkod_ID, BARKODU, ACIKLAMA, FiyatGrubu_FID, FiyatGrubuTanimi, BIRIMI, BirimTanim_FID, BirimTanimDT_FID, BirimCarpan)
    			SELECT Barkod_ID, BARKODU, ACIKLAMA, @fiyatGrubuId, @fiyatGrubuTanim, BARKOD.BIRIMI, (SELECT birimler.BirimTanim_FID FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI), (SELECT birimler.BirimTanimDT_ID FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI), (SELECT ISNULL(birimler.Carpan_2, 1) FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI) FROM BARKOD WHERE StokKart_FID = @stokId and BARKOD.BIRIMI = @birimi
    
    				FETCH NEXT FROM CRS_FiyatGrubu INTO @fiyatGrubu_Id, @fiyatGrubu_Tanim
    			END
    			CLOSE CRS_FiyatGrubu
    			DEALLOCATE CRS_FiyatGrubu
    
    			--- Fiyat Bilgileri Aliniyor
    			DECLARE @table_Id INT, @table_barkodu VARCHAR(30), @table_fiyatGrubuId INT
    			DECLARE CRS_Fiyatlar CURSOR FOR
    				SELECT Id, BARKODU, FiyatGrubu_FID FROM @barkodFiyatTable
    			OPEN CRS_Fiyatlar
    			FETCH NEXT FROM CRS_Fiyatlar INTO @table_Id, @table_barkodu, @table_fiyatGrubuId
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    				DECLARE
    					@tumu_fiyatId INT = (SELECT ISNULL(Fiyat_ID, 0) FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @table_barkodu AND FiyatGrubu_FID = @table_fiyatGrubuId),
    					@tumu_birimFiyat DECIMAL(18, 6) = (SELECT BirimFiyati FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @table_barkodu AND FiyatGrubu_FID = @table_fiyatGrubuId)
    
    				UPDATE @barkodFiyatTable SET Fiyat_ID = @tumu_fiyatId, FiyatBirimFiyati = @tumu_birimFiyat WHERE Id = @table_Id
    
    				FETCH NEXT FROM CRS_Fiyatlar INTO @table_Id, @table_barkodu, @table_fiyatGrubuId
    			END
    			CLOSE CRS_Fiyatlar
    			DEALLOCATE CRS_Fiyatlar
    		END
    	END
    	ELSE
    	BEGIN
    	IF(@fiyatGrubuId <> -1)
    		BEGIN
    			DECLARE @fiyatGrubuTanim2 VARCHAR(20) = (SELECT Tanim FROM FIYATGRUBU WHERE FiyatGrubu_ID = @fiyatGrubuId)
    			INSERT INTO @barkodFiyatTable (Barkod_ID, BARKODU, ACIKLAMA, FiyatGrubu_FID, FiyatGrubuTanimi, BIRIMI, BirimTanim_FID, BirimTanimDT_FID, BirimCarpan)
    			SELECT Barkod_ID, BARKODU, ACIKLAMA, @fiyatGrubuId, @fiyatGrubuTanim2, BARKOD.BIRIMI, (SELECT birimler.BirimTanim_FID FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI), (SELECT birimler.BirimTanimDT_ID FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI), (SELECT ISNULL(birimler.Carpan_2, 1) FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI) FROM BARKOD WHERE StokKart_FID = @stokId
    
    			DECLARE @Id2 INT, @barkodu2 VARCHAR(30)
    			DECLARE CRS CURSOR FOR
    				SELECT Id, BARKODU FROM @barkodFiyatTable
    			OPEN CRS
    			FETCH NEXT FROM CRS INTO @Id2, @barkodu2
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    				DECLARE
    					@fiyatId2 INT = (SELECT ISNULL(Fiyat_ID, 0) FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @barkodu AND FiyatGrubu_FID = @fiyatGrubuId),
    					@birimFiyat2 DECIMAL(18, 6) = (SELECT BirimFiyati FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @barkodu AND FiyatGrubu_FID = @fiyatGrubuId)
    
    				UPDATE @barkodFiyatTable SET Fiyat_ID = @fiyatId2, FiyatBirimFiyati = @birimFiyat2 WHERE Id = @Id2
    
    				FETCH NEXT FROM CRS INTO @Id2, @barkodu2
    			END
    			CLOSE CRS
    			DEALLOCATE CRS
    		END
    		ELSE
    		BEGIN
    			--- Fiyat Grubu & Barkod Tamami
    			DECLARE @fiyatGrubu_Id2 INT, @fiyatGrubu_Tanim2 VARCHAR(20)
    			DECLARE CRS_FiyatGrubu CURSOR FOR
    				SELECT FiyatGrubu_ID, Tanim FROM FIYATGRUBU
    			OPEN CRS_FiyatGrubu
    			FETCH NEXT FROM CRS_FiyatGrubu INTO @fiyatGrubu_Id2, @fiyatGrubu_Tanim2
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    				INSERT INTO @barkodFiyatTable (Barkod_ID, BARKODU, ACIKLAMA, FiyatGrubu_FID, FiyatGrubuTanimi, BIRIMI, BirimTanim_FID, BirimTanimDT_FID, BirimCarpan)
    			SELECT Barkod_ID, BARKODU, ACIKLAMA, @fiyatGrubu_Id2, @fiyatGrubu_Tanim2, BARKOD.BIRIMI, (SELECT birimler.BirimTanim_FID FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI), (SELECT birimler.BirimTanimDT_ID FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI), (SELECT ISNULL(birimler.Carpan_2, 1) FROM [dbo].[View_STOKBIRIMLERI] as birimler where birimler.StokKart_ID = BARKOD.StokKart_FID and birimler.BIRIM = BARKOD.BIRIMI) FROM BARKOD WHERE StokKart_FID = @stokId
    
    				FETCH NEXT FROM CRS_FiyatGrubu INTO @fiyatGrubu_Id2, @fiyatGrubu_Tanim2
    			END
    			CLOSE CRS_FiyatGrubu
    			DEALLOCATE CRS_FiyatGrubu
    
    			--- Fiyat Bilgileri Aliniyor
    			DECLARE @table_Id2 INT, @table_barkodu2 VARCHAR(30), @table_fiyatGrubuId2 INT
    			DECLARE CRS_Fiyatlar CURSOR FOR
    				SELECT Id, BARKODU, FiyatGrubu_FID FROM @barkodFiyatTable
    			OPEN CRS_Fiyatlar
    			FETCH NEXT FROM CRS_Fiyatlar INTO @table_Id2, @table_barkodu2, @table_fiyatGrubuId2
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    				DECLARE
    					@tumu_fiyatId2 INT = (SELECT ISNULL(Fiyat_ID, 0) FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @table_barkodu2 AND FiyatGrubu_FID = @table_fiyatGrubuId2),
    					@tumu_birimFiyat2 DECIMAL(18, 6) = (SELECT BirimFiyati FROM FIYAT WHERE StokKart_FID = @stokId AND BARKODU = @table_barkodu2 AND FiyatGrubu_FID = @table_fiyatGrubuId2)
    
    				UPDATE @barkodFiyatTable SET Fiyat_ID = @tumu_fiyatId2, FiyatBirimFiyati = @tumu_birimFiyat2 WHERE Id = @table_Id2
    
    				FETCH NEXT FROM CRS_Fiyatlar INTO @table_Id2, @table_barkodu2, @table_fiyatGrubuId2
    			END
    			CLOSE CRS_Fiyatlar
    			DEALLOCATE CRS_Fiyatlar
    		END
    	END
    
    	SELECT * FROM @barkodFiyatTable
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BarkodFiyatOlustur.md`</small>
