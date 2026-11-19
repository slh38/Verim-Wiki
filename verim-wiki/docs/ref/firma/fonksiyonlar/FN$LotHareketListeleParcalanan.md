# FN$LotHareketListeleParcalanan

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Parçalanan (ölçüsü bölünen) lot hareketlerini listeler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenStokKart_ID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `LotHareket_ID` | int | ✓ |  |
| 2 | `KarsiLotHareket_FID` | int | ✓ |  |
| 3 | `Lot_FID` | int | ✓ |  |
| 4 | `Lot` | varchar(50) | ✓ |  |
| 5 | `StokKart_FID` | int | ✓ |  |
| 6 | `Giren` | decimal(18,6) | ✓ |  |
| 7 | `Cikan` | decimal(18,6) | ✓ |  |
| 8 | `Mevcut` | decimal(18,6) | ✓ |  |
| 9 | `Olcusu` | decimal(18,6) | ✓ |  |
| 10 | `ISLEMKODU` | varchar(25) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `CikanAdet, GirenAdet, ISLEMKODU, Kalite, KarsiLotHareket_FID, Lot, LotHareket_ID, Lot_FID, Olcusu, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:48 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 285828e4d0)"

    ````sql
    
    CREATE FUNCTION [FN$LotHareketListeleParcalanan]
    (
    	@gelenStokKart_ID		  INT
    )
    RETURNS @table_variable TABLE (
    	LotHareket_ID INT,
    	KarsiLotHareket_FID INT,
    	Lot_FID int NULL,
    	Lot varchar(50) NULL,
    	StokKart_FID int NULL,
    	Giren decimal(18, 6) NULL,
    	Cikan decimal(18, 6) NULL,
    	Mevcut decimal(18, 6) NULL,
    	Olcusu decimal(18, 6) NULL,
    	ISLEMKODU varchar(25) NULL
    	)
    
    AS
    BEGIN
    
    	DECLARE @xID INT;
    	DECLARE @LotHareket_ID INT;
    	DECLARE @KarsiLotHareket_FID INT;
    	DECLARE @Lot_FID INT;
    	DECLARE @Lot varchar(50);
    	DECLARE @StokKart_FID int;
    	DECLARE @Giren decimal(18, 6);
    	DECLARE @Cikan decimal(18, 6);
    	DECLARE @Mevcut decimal(18, 6);
    	DECLARE @Olcusu decimal(18, 6);
    	DECLARE @ToplamOlcu decimal(18, 6);
    	DECLARE @ISLEMKODU varchar(25);
    
    	DECLARE update_Memtable CURSOR FOR SELECT NULL, KarsiLotHareket_FID, Lot_FID, Lot, StokKart_FID, SUM(GirenAdet) AS Giren, SUM(CikanAdet) AS Cikan,
    											  COALESCE(SUM(GirenAdet), 0) - COALESCE(SUM(CikanAdet), 0) AS Mevcut, SUM(Olcusu) As Olcusu, null
    										 FROM dbo.LOTHAREKET
    									    WHERE (CikanAdet > 0) AND ((ISLEMKODU = 'ST_UretimCikis') OR (ISLEMKODU = 'ST_FireFisi') ) AND  (KarsiLotHareket_FID is not NULL) AND (StokKart_FID = @gelenStokKart_ID)
    									 GROUP BY KarsiLotHareket_FID, StokKart_FID, Lot_FID, Lot, Kalite
    	OPEN update_Memtable
    	FETCH NEXT FROM update_Memtable INTO @LotHareket_ID, @KarsiLotHareket_FID, @Lot_FID, @Lot, @StokKart_FID, @Giren, @Cikan, @Mevcut, @Olcusu, @ISLEMKODU
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    
    		INSERT INTO @table_variable
    			 SELECT LotHareket_ID, KarsiLotHareket_FID, Lot_FID, Lot, StokKart_FID, SUM(GirenAdet) AS Giren, SUM(CikanAdet) AS Cikan,
    					COALESCE (SUM(GirenAdet), 0) - COALESCE (SUM(CikanAdet), 0) AS Mevcut, COALESCE(Olcusu, 0) - COALESCE(@Olcusu, 0), ISLEMKODU
    			   FROM dbo.LOTHAREKET
    			  WHERE (GirenAdet > 0) and (StokKart_FID = @gelenStokKart_ID) AND LotHareket_ID = @KarsiLotHareket_FID
    		   GROUP BY LotHareket_ID, KarsiLotHareket_FID, StokKart_FID, Lot_FID, Lot, Olcusu, ISLEMKODU, Olcusu;
    
    
    		FETCH NEXT FROM update_Memtable INTO @LotHareket_ID, @KarsiLotHareket_FID, @Lot_FID, @Lot, @StokKart_FID, @Giren, @Cikan, @Mevcut, @Olcusu, @ISLEMKODU
    	END
    	CLOSE update_Memtable
    	DEALLOCATE update_Memtable
    
    	if NOT exists (SELECT * FROM @table_variable)
    		INSERT INTO @table_variable
    			SELECT LotHareket_ID, KarsiLotHareket_FID, Lot_FID, Lot, StokKart_FID, GirenAdet , NULL, GirenAdet AS Mevcut, Olcusu, NULL
    			  FROM dbo.LOTHAREKET
    			 WHERE (GirenAdet > 0) AND (ISLEMKODU = 'ST_UretimGiris') AND  (KarsiLotHareket_FID is NULL) AND (StokKart_FID = @gelenStokKart_ID)
    
    RETURN
    END;
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$LotHareketListeleParcalanan.md`</small>
