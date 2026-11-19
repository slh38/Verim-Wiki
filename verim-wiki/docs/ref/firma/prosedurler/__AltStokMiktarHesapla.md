# __AltStokMiktarHesapla

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir stoğun varyant bazında mevcut, sipariş ve barkod bilgisini döndürür (GeraPOS).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKartId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, GIRENMIKTAR, StokKart_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) — kolonlar: `Aciklama, AltStokSablonu_ID`
- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, GIRENMIKTAR, StokKart_FID`
- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BOYUT1_FID, BOYUT2_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, MEVCUT, StokKart_ID`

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
| eTic·Adım | eticaret | A | 2026-10-31 10:03:41 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:45 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash ac899ed360)"

    ````sql
    CREATE PROCEDURE [dbo].[__AltStokMiktarHesapla]
    	@StokKartId INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    	DECLARE @StokMiktar TABLE
    	(
    		Id INT IDENTITY(1, 1),
    		Boyut1Name VARCHAR(20),
    		Boyut1Value VARCHAR(20),
    		Boyut2Name VARCHAR(20),
    		Boyut2Value VARCHAR(20),
    		Boyut1 INT,
    		Boyut2 INT,
    		Miktar INT,
    		Barkod VARCHAR(30)
    	)
    
    	DECLARE @AltStokSablonId INT = (SELECT ISNULL(AltStokSablonu_FID, 0) FROM STOKKART WHERE StokKart_ID = @StokKartId)
    	IF(@AltStokSablonId > 0)
    	BEGIN
    
    		DECLARE @AltStokBoyut1Sayisi INT = (Select Count(ALTSTOKBOYUT1.AltStokSablonu_FID) from ALTSTOKBOYUT1 where ALTSTOKBOYUT1.AltStokSablonu_FID = @AltStokSablonId)
    
    		IF(@AltStokBoyut1Sayisi>1)
    		BEGIN
    			DECLARE @AltStokBoyut1Name VARCHAR(20), @AltStokBoyut2Name VARCHAR(20)
    			SELECT   @AltStokBoyut1Name = SUBSTRING(Aciklama, 1, CHARINDEX('-', Aciklama)-1), @AltStokBoyut2Name = SUBSTRING(Aciklama, CHARINDEX('-', Aciklama)+1, LEN(Aciklama)-CHARINDEX('-', Aciklama)) FROM ALTSTOKSABLONU where ALTSTOKSABLONU.AltStokSablonu_ID = @AltStokSablonId
    
    			DECLARE @Boyut1Id INT, @Boyut2Id INT
    
    			INSERT INTO @StokMiktar (Boyut1Name, Boyut1Value, Boyut2Name, Boyut2Value, Boyut1, Boyut2) SELECT @AltStokBoyut1Name, ALTSTOKBOYUT1.Tanim, @AltStokBoyut2Name, ALTSTOKBOYUT2.Tanim, ALTSTOKBOYUT1.AltStokBoyut1_ID, ALTSTOKBOYUT2.AltStokBoyut2_ID FROM ALTSTOKBOYUT1, ALTSTOKBOYUT2 WHERE	ALTSTOKBOYUT1.AltStokSablonu_FID = @AltStokSablonId AND ALTSTOKBOYUT2.AltStokSablonu_FID = @AltStokSablonId
    
    			DECLARE @Id INT
    			DECLARE CRS_AltStok CURSOR FOR
    				SELECT Id FROM @StokMiktar
    			OPEN CRS_AltStok
    			FETCH NEXT FROM CRS_AltStok INTO @Id
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    				DECLARE @MiktarAltStok INT
    				DECLARE @MiktarSiparis INT
    				DECLARE @AltStokBarkod VARCHAR(30)=null
    
    				SELECT @MiktarAltStok = (ISNULL(SUM(GIRENMIKTAR), 0) - ISNULL(SUM(CIKANMIKTAR), 0)) FROM ALTSTOK WHERE StokKart_FID = @StokKartId AND BOYUT1_FID = (SELECT Boyut1 FROM @StokMiktar WHERE Id = @Id) AND BOYUT2_FID = (SELECT Boyut2 FROM		@StokMiktar WHERE Id = @Id)
    
    				SELECT @MiktarSiparis = (ISNULL(SUM(GIRENMIKTAR), 0) - ISNULL(SUM(CIKANMIKTAR), 0)) FROM ALTSTOKSIPARIS WHERE StokKart_FID = @StokKartId AND BOYUT1_FID = (SELECT Boyut1 FROM @StokMiktar WHERE Id = @Id) AND BOYUT2_FID = (SELECT Boyut2 FROM  	@StokMiktar WHERE Id = @Id)
    
    				SELECT @AltStokBarkod = ISNULL(BARKODU, null) FROM BARKOD WHERE StokKart_FID = @StokKartId AND BOYUT1_FID = (SELECT Boyut1 FROM @StokMiktar WHERE Id = @Id) AND BOYUT2_FID = (SELECT Boyut2 FROM @StokMiktar WHERE Id = @Id)
    
    				UPDATE @StokMiktar SET Miktar = (@MiktarAltStok + @MiktarSiparis), Barkod = @AltStokBarkod WHERE Id = @Id
    
    				FETCH NEXT FROM CRS_AltStok INTO @Id
    			END
    			CLOSE CRS_AltStok
    			DEALLOCATE CRS_AltStok
    		END
    		ELSE
    		BEGIN
    			set @AltStokBarkod =null
    
    			INSERT INTO @StokMiktar (Boyut1Name, Boyut1Value, Boyut1, Boyut2) SELECT ALTSTOKBOYUT1.Tanim, ALTSTOKBOYUT2.Tanim, ALTSTOKBOYUT1.AltStokBoyut1_ID, ALTSTOKBOYUT2.AltStokBoyut2_ID FROM ALTSTOKBOYUT1, ALTSTOKBOYUT2 WHERE	ALTSTOKBOYUT1.AltStokSablonu_FID = @AltStokSablonId AND ALTSTOKBOYUT2.AltStokSablonu_FID = @AltStokSablonId
    
    
    			DECLARE CRS_AltStok CURSOR FOR
    				SELECT Id FROM @StokMiktar
    			OPEN CRS_AltStok
    			FETCH NEXT FROM CRS_AltStok INTO @Id
    			WHILE @@FETCH_STATUS = 0
    			BEGIN
    
    				SELECT @MiktarAltStok = (ISNULL(SUM(GIRENMIKTAR), 0) - ISNULL(SUM(CIKANMIKTAR), 0)) FROM ALTSTOK WHERE StokKart_FID = @StokKartId AND BOYUT1_FID = (SELECT Boyut1 FROM @StokMiktar WHERE Id = @Id) AND BOYUT2_FID = (SELECT Boyut2 FROM		@StokMiktar WHERE Id = @Id)
    
    				SELECT @MiktarSiparis = (ISNULL(SUM(GIRENMIKTAR), 0) - ISNULL(SUM(CIKANMIKTAR), 0)) FROM ALTSTOKSIPARIS WHERE StokKart_FID = @StokKartId AND BOYUT1_FID = (SELECT Boyut1 FROM @StokMiktar WHERE Id = @Id) AND BOYUT2_FID = (SELECT Boyut2 FROM  	@StokMiktar WHERE Id = @Id)
    
    				SELECT @AltStokBarkod = BARKODU FROM BARKOD WHERE StokKart_FID = @StokKartId AND BOYUT1_FID = (SELECT Boyut1 FROM @StokMiktar WHERE Id = @Id) AND BOYUT2_FID = (SELECT Boyut2 FROM @StokMiktar WHERE Id = @Id)
    
    				UPDATE @StokMiktar SET Miktar = (@MiktarAltStok + @MiktarSiparis), Barkod = @AltStokBarkod WHERE Id = @Id
    
    				FETCH NEXT FROM CRS_AltStok INTO @Id
    			END
    			CLOSE CRS_AltStok
    			DEALLOCATE CRS_AltStok
    		END
    	END
    	ELSE
    	BEGIN
    		INSERT INTO @StokMiktar (Miktar, Barkod) VALUES ((SELECT MEVCUT FROM STOKKART WHERE StokKart_ID = @StokKartId), (SELECT TOP 1 BARKODU FROM BARKOD WHERE StokKart_FID = @StokKartId AND BOYUT1_FID IS NULL AND BOYUT2_FID IS NULL))
    	END
    
    	SELECT * FROM @StokMiktar
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AltStokMiktarHesapla.md`</small>
