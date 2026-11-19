# FN$AlternatifStoklar

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Diğer / Sınıflandırılmamış](../moduller/diger.md) · **Belge durumu:** ✏️ taslak

> Bir stokun alternatiflerini ALTERNATIFSTOK'tan, SECENEK.MaksAlternatifStokSeviyesi derinliğine kadar zincirleme döner.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKart_ID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int | ✓ |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `STOKKODU` | varchar(30) | ✓ |  |
| 4 | `STOKADI` | varchar(100) | ✓ |  |
| 5 | `Seviye` | smallint | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTERNATIFSTOK](../tablolar/ALTERNATIFSTOK.md) — kolonlar: `AlternatifStokKart_FID, StokKart_FID`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `MaksAlternatifStokSeviyesi, Secenek_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$StokAlternatifleriniYenidenYaz](../prosedurler/SP$StokAlternatifleriniYenidenYaz.md), [TGR_ALTERNATIFSTOK_After_Insert](../triggerlar/TGR_ALTERNATIFSTOK_After_Insert.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:48 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 90e7c70c22)"

    ````sql
    CREATE FUNCTION [FN$AlternatifStoklar]
    (
    	@StokKart_ID INT
    )
    RETURNS @table_variable TABLE (StokKart_ID INT, StokKart_FID INT, STOKKODU varchar(30), STOKADI varchar(100), Seviye smallint)
    with execute as CALLER
    AS
    BEGIN
    
    DECLARE @MaksAlternatifStokSeviyesi tinyint;
    DECLARE @table_variable2 TABLE (StokKart_FID INT, Seviye smallint)
    DECLARE @table_variable3 TABLE (StokKart_FID INT, Seviye smallint)
    
    SELECT @MaksAlternatifStokSeviyesi = MaksAlternatifStokSeviyesi FROM SECENEK WHERE Secenek_ID = 1;
    
    DECLARE @xID1 INT
    DECLARE LOOP1 CURSOR FOR SELECT AlternatifStokKart_FID
    							FROM ALTERNATIFSTOK WHERE StokKart_FID = @StokKart_ID;
    OPEN LOOP1
    FETCH NEXT FROM LOOP1 INTO @xID1
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	IF (@xID1 NOT IN (SELECT StokKart_FID FROM @table_variable2))
    		INSERT INTO @table_variable3 VALUES(@xID1,1)
    	FETCH NEXT FROM LOOP1 INTO @xID1
    END
    CLOSE LOOP1
    DEALLOCATE LOOP1
    INSERT INTO @table_variable2 SELECT StokKart_FID , Seviye FROM @table_variable3
    
    
    SET @xID1 = NULL
    DECLARE LOOP1 CURSOR FOR SELECT StokKart_FID
    							FROM ALTERNATIFSTOK WHERE AlternatifStokKart_FID = @StokKart_ID;
    OPEN LOOP1
    FETCH NEXT FROM LOOP1 INTO @xID1
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	IF (@xID1 NOT IN (SELECT StokKart_FID FROM @table_variable2))
    		INSERT INTO @table_variable3 VALUES(@xID1,1)
    	FETCH NEXT FROM LOOP1 INTO @xID1
    END
    CLOSE LOOP1
    DEALLOCATE LOOP1
    INSERT INTO @table_variable2 SELECT StokKart_FID , Seviye FROM @table_variable3
    
    --------------------------------------------------------------------------------------------------------------------------------
    IF @MaksAlternatifStokSeviyesi > 1
    BEGIN
    	SET @xID1 = null
    	DECLARE LOOP1 CURSOR FOR SELECT AlternatifStokKart_FID
    								FROM ALTERNATIFSTOK WHERE StokKart_FID IN (SELECT StokKart_FID FROM @table_variable2)
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID1
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF (@xID1 NOT IN ( SELECT StokKart_FID FROM @table_variable3))
    			INSERT INTO @table_variable3 VALUES(@xID1, 2)
    		FETCH NEXT FROM LOOP1 INTO @xID1
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    	DELETE FROM @table_variable2
    	INSERT INTO @table_variable2 SELECT StokKart_FID , Seviye FROM @table_variable3
    
    	SET @xID1 = null
    	DECLARE LOOP1 CURSOR FOR SELECT StokKart_FID
    								FROM ALTERNATIFSTOK WHERE AlternatifStokKart_FID IN (SELECT StokKart_FID FROM @table_variable2)
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID1
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF (@xID1 NOT IN ( SELECT StokKart_FID FROM @table_variable3))
    			INSERT INTO @table_variable3 VALUES(@xID1, 2)
    		FETCH NEXT FROM LOOP1 INTO @xID1
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    	DELETE FROM @table_variable2
    	INSERT INTO @table_variable2 SELECT StokKart_FID , Seviye FROM @table_variable3
    END;
    --------------------------------------------------------------------------------------------------------------------------------
    IF @MaksAlternatifStokSeviyesi > 2
    BEGIN
    
    	SET @xID1 = null
    	DECLARE LOOP1 CURSOR FOR SELECT AlternatifStokKart_FID
    								FROM ALTERNATIFSTOK WHERE StokKart_FID IN (SELECT StokKart_FID FROM @table_variable2)
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID1
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF (@xID1 NOT IN ( SELECT StokKart_FID FROM @table_variable3))
    			INSERT INTO @table_variable3 VALUES(@xID1, 3)
    		FETCH NEXT FROM LOOP1 INTO @xID1
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    	DELETE FROM @table_variable2
    	INSERT INTO @table_variable2 SELECT StokKart_FID , Seviye FROM @table_variable3
    
    
    	SET @xID1 = null
    	DECLARE LOOP1 CURSOR FOR SELECT StokKart_FID
    								FROM ALTERNATIFSTOK WHERE AlternatifStokKart_FID IN (SELECT StokKart_FID FROM @table_variable2)
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID1
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF (@xID1 NOT IN ( SELECT StokKart_FID FROM @table_variable3))
    			INSERT INTO @table_variable3 VALUES(@xID1, 3)
    		FETCH NEXT FROM LOOP1 INTO @xID1
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    	DELETE FROM @table_variable2
    	INSERT INTO @table_variable2 SELECT StokKart_FID , Seviye FROM @table_variable3
    END;
    
    --------------------------------------------------------------------------------------------------------------------------------
    
    IF @MaksAlternatifStokSeviyesi > 3
    BEGIN
    
    	SET @xID1 = null
    	DECLARE LOOP1 CURSOR FOR SELECT AlternatifStokKart_FID
    								FROM ALTERNATIFSTOK WHERE StokKart_FID IN (SELECT StokKart_FID FROM @table_variable2)
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID1
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF (@xID1 NOT IN ( SELECT StokKart_FID FROM @table_variable3))
    			INSERT INTO @table_variable3 VALUES(@xID1, 4)
    		FETCH NEXT FROM LOOP1 INTO @xID1
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    	DELETE FROM @table_variable2
    	INSERT INTO @table_variable2 SELECT StokKart_FID , Seviye FROM @table_variable3
    
    	SET @xID1 = null
    	DECLARE LOOP1 CURSOR FOR SELECT StokKart_FID
    								FROM ALTERNATIFSTOK WHERE AlternatifStokKart_FID IN (SELECT StokKart_FID FROM @table_variable2)
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID1
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF (@xID1 NOT IN ( SELECT StokKart_FID FROM @table_variable3))
    			INSERT INTO @table_variable3 VALUES(@xID1, 4)
    		FETCH NEXT FROM LOOP1 INTO @xID1
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    	DELETE FROM @table_variable2
    	INSERT INTO @table_variable2 SELECT StokKart_FID , Seviye FROM @table_variable3
    END;
    
    ---------------------------------------------------------------------------------------------------------------------
    
    IF @MaksAlternatifStokSeviyesi > 4
    BEGIN
    
    	SET @xID1 = null
    	DECLARE LOOP1 CURSOR FOR SELECT AlternatifStokKart_FID
    								FROM ALTERNATIFSTOK WHERE StokKart_FID IN (SELECT StokKart_FID FROM @table_variable2)
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID1
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF (@xID1 NOT IN (SELECT StokKart_FID FROM @table_variable3))
    			INSERT INTO @table_variable3 VALUES(@xID1, 5)
    		FETCH NEXT FROM LOOP1 INTO @xID1
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    	SET @xID1 = null
    	DECLARE LOOP1 CURSOR FOR SELECT StokKart_FID
    								FROM ALTERNATIFSTOK WHERE AlternatifStokKart_FID IN (SELECT StokKart_FID FROM @table_variable2)
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID1
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF (@xID1 NOT IN (SELECT StokKart_FID FROM @table_variable3))
    			INSERT INTO @table_variable3 VALUES(@xID1, 5)
    		FETCH NEXT FROM LOOP1 INTO @xID1
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    	DELETE FROM @table_variable3 WHERE StokKart_FID = @StokKart_ID
    END;
    
    
    SET @xID1 = null
    DECLARE LOOP1 CURSOR FOR SELECT StokKart_FID FROM @table_variable3
    OPEN LOOP1
    FETCH NEXT FROM LOOP1 INTO @xID1
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	INSERT INTO @table_variable
    	SELECT @StokKart_ID, StokKart_FID, dbo.STOKKART.STOKKODU, dbo.STOKKART.STOKADI, Seviye
    		FROM @table_variable3 INNER JOIN
    		dbo.STOKKART ON StokKart_FID = dbo.STOKKART.StokKart_ID
    		WHERE (StokKart_FID = @xID1);
    	FETCH NEXT FROM LOOP1 INTO @xID1
    END
    CLOSE LOOP1
    DEALLOCATE LOOP1
    
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$AlternatifStoklar.md`</small>
