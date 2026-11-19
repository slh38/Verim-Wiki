# FN$LotMevcudu

**Tür:** Skaler Fonksiyon · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lot + stok + ölçü + kalite için kalan miktar (imleçle karşı hareketleri düşer).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | decimal(18,6) | OUTPUT |
| 1 | `@gelenlot_ID` | int |  |
| 2 | `@gelenStokKart_ID` | int |  |
| 3 | `@gelenolcu` | decimal(18,6) |  |
| 4 | `@gelenkalite` | varchar(30) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `CikanAdet, GirenAdet, ISLEMKODU, Kalite, KarsiLotHareket_FID, Lot, LotHareket_ID, Lot_FID, Olcusu, StokKart_FID, Uretim_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d3f7375b30)"

    ````sql
    
    CREATE FUNCTION [FN$LotMevcudu]
    (
    	@gelenlot_ID		int,
    	@gelenStokKart_ID	int,
    	@gelenolcu			decimal(18, 6),
    	@gelenkalite		varchar(30)
    )
    RETURNS decimal(18, 6) AS
    BEGIN
    
    DECLARE @returnValue DECIMAL(18,6);
    
    SET @gelenkalite = COALESCE(@gelenkalite, '');
    SET @gelenolcu = COALESCE(@gelenolcu, 0);
    
    DECLARE @table_variable TABLE (
    	LotHareket_ID INT,
    	KarsiLotHareket_FID INT,
    	Lot_FID int NULL,
    	Lot varchar(50) NULL,
    	StokKart_FID int NULL,
    	Giren decimal(18, 6) NULL,
    	Cikan decimal(18, 6) NULL,
    	Mevcut decimal(18, 6) NULL,
    	Olcusu decimal(18, 6) NULL,
    	ISLEMKODU varchar(25) NULL,
    	Kalite varchar(30) NULL
    	)
    
    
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
    DECLARE @ISLEMKODU varchar(25);
    DECLARE @Kalite varchar(30);
    
    DECLARE update_Memtable CURSOR FOR SELECT NULL, KarsiLotHareket_FID, Lot_FID, Lot, StokKart_FID, SUM(GirenAdet) AS Giren, SUM(CikanAdet) AS Cikan,
    											COALESCE(SUM(GirenAdet), 0) - COALESCE(SUM(CikanAdet), 0) AS Mevcut, SUM(Olcusu) As Olcusu, null, COALESCE(Kalite, '') AS Kalite
    										FROM dbo.LOTHAREKET
    									WHERE (CikanAdet > 0) AND ((ISLEMKODU = 'ST_UretimCikis') OR (ISLEMKODU = 'ST_FireFisi') ) AND (KarsiLotHareket_FID is not NULL) AND (StokKart_FID = @gelenStokKart_ID)
    											 AND (Lot_FID = @gelenlot_ID) AND (COALESCE(Kalite, '') = @gelenkalite)
    									GROUP BY KarsiLotHareket_FID, StokKart_FID, Lot_FID, Lot, Kalite
    OPEN update_Memtable
    FETCH NEXT FROM update_Memtable INTO @LotHareket_ID, @KarsiLotHareket_FID, @Lot_FID, @Lot, @StokKart_FID, @Giren, @Cikan, @Mevcut, @Olcusu, @ISLEMKODU, @Kalite
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	INSERT INTO @table_variable
    			SELECT LotHareket_ID, KarsiLotHareket_FID, Lot_FID, Lot, StokKart_FID, SUM(GirenAdet) AS Giren, SUM(CikanAdet) AS Cikan,
    				COALESCE (SUM(GirenAdet), 0) - COALESCE (SUM(CikanAdet), 0) AS Mevcut, COALESCE(Olcusu, 0) - COALESCE(@Olcusu, 0), null, COALESCE(Kalite, '') as Kalite
    			FROM dbo.LOTHAREKET
    			WHERE (GirenAdet > 0) and (StokKart_FID = @gelenStokKart_ID) AND (LotHareket_ID = @KarsiLotHareket_FID)
    				AND (Lot_FID = @gelenlot_ID) AND (COALESCE(Kalite, '') = @gelenkalite)
    		GROUP BY LotHareket_ID, KarsiLotHareket_FID, StokKart_FID, Lot_FID, Lot, Olcusu, ISLEMKODU, Olcusu, Kalite;
    
    
    	-- UPDATE @table_variable SET Olcusu = COALESCE(Olcusu, 0) - COALESCE(@Olcusu, 0) WHERE LotHareket_ID = @KarsiLotHareket_FID;
    
    	FETCH NEXT FROM update_Memtable INTO @LotHareket_ID, @KarsiLotHareket_FID, @Lot_FID, @Lot, @StokKart_FID, @Giren, @Cikan, @Mevcut, @Olcusu, @ISLEMKODU, @Kalite
    END
    CLOSE update_Memtable
    DEALLOCATE update_Memtable
    
    -- if NOT exists (SELECT * FROM @table_variable)
    begin
    	INSERT INTO @table_variable
    		SELECT LotHareket_ID, KarsiLotHareket_FID, Lot_FID, Lot, StokKart_FID, SUM(GirenAdet) AS Giren, SUM(CikanAdet) AS Cikan,
    			COALESCE (SUM(GirenAdet), 0) - COALESCE (SUM(CikanAdet), 0) AS Mevcut, COALESCE(Olcusu, 0), null, COALESCE(Kalite, '') as Kalite
    		FROM dbo.LOTHAREKET
    		WHERE ((GirenAdet > 0) OR  ((CikanAdet > 0) AND (KarsiLotHareket_FID is null))) and (StokKart_FID = @gelenStokKart_ID) AND (LotHareket_ID NOT IN (SELECT LotHareket_ID FROM @table_variable))
    				AND (Lot_FID = @gelenlot_ID) AND (COALESCE(Kalite, '') = @gelenkalite)
    	GROUP BY LotHareket_ID, KarsiLotHareket_FID, StokKart_FID, Lot_FID, Lot, Olcusu, ISLEMKODU, Olcusu, Kalite;
    end;
    
    INSERT INTO @table_variable
    	SELECT NULL, NULL, Lot_FID, Lot, StokKart_FID, SUM(GirenAdet) AS Giren, SUM(CikanAdet) AS Cikan, COALESCE (SUM(GirenAdet), 0) - COALESCE (SUM(CikanAdet), 0) AS Mevcut, Olcusu, null, COALESCE(Kalite, '') as Kalite
    		FROM dbo.LOTHAREKET
    		WHERE (GirenAdet > 0) and (StokKart_FID = @gelenStokKart_ID)  AND (Uretim_FID is null) AND (ISLEMKODU = 'ST_UretimGiris') AND (LotHareket_ID NOT IN (SELECT LotHareket_ID FROM @table_variable))
    				 AND (Lot_FID = @gelenlot_ID) AND (COALESCE(Kalite, '') = @gelenkalite)
    	GROUP BY StokKart_FID, Lot_FID, Lot, Olcusu, Kalite
    
    /*
    UPDATE @table_variable SET LotHareket_ID = NULL, KarsiLotHareket_FID = NULL;
    */
    
    SELECT @returnValue = COALESCE (SUM(Giren), 0) - COALESCE (SUM(Cikan), 0)
    	FROM  @table_variable
    	WHERE (COALESCE(Olcusu, 0) = @gelenolcu) AND (COALESCE(Kalite, '') = @gelenkalite)
    GROUP BY  Lot_FID, Lot, StokKart_FID, Olcusu, Kalite, ISLEMKODU
    having COALESCE (SUM(Giren), 0) - COALESCE (SUM(Cikan), 0) > 0
    
    RETURN @returnValue;
    
    END
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$LotMevcudu.md`</small>
