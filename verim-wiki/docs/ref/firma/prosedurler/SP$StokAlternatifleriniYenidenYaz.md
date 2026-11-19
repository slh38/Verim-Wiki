# SP$StokAlternatifleriniYenidenYaz

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> rpr_STOKALTERNATIFLERI'ni ve miAlternatifiVar bitlerini ALTERNATIFSTOK'tan sıfırdan yeniden oluşturur.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [Rpr_STOKALTERNATIFLERI](../tablolar/Rpr_STOKALTERNATIFLERI.md)
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `miAlternatifiVar`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[FN$AlternatifStoklar](../fonksiyonlar/FN$AlternatifStoklar.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:20 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:37 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash fddf6fa6ce)"

    ````sql
    CREATE PROC dbo.[SP$StokAlternatifleriniYenidenYaz]
    AS
    BEGIN
    
    	DELETE FROM rpr_STOKALTERNATIFLERI;
    	UPDATE STOKKART SET miAlternatifiVar = 0;
    
    	DECLARE @xStokKart_ID	INT,
    			@x1StokID		INT,
    			@x1AlterID		INT,
    			@xSeviye		SMALLINT,
    			@x2StokID		INT,
    			@x2AlterID		INT,
    			@x3StokID		INT,
    			@x3AlterID		INT;
    
    DECLARE LOOP0 CURSOR FOR SELECT StokKart_ID FROM STOKKART;
    OPEN LOOP0
    FETCH NEXT FROM LOOP0 INTO @xStokKart_ID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	DECLARE LOOP1 CURSOR FOR SELECT StokKart_ID, StokKart_FID, Seviye FROM FN$AlternatifStoklar(@xStokKart_ID);
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @x1StokID, @x1AlterID, @xSeviye
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		IF NOT EXISTS (SELECT * FROM rpr_STOKALTERNATIFLERI
    						WHERE (StokKart_FID = @x1AlterID) and (AlternatifStokKart_FID = @x1StokID)
    					  )
    		BEGIN
    			INSERT INTO rpr_STOKALTERNATIFLERI VALUES (@x1AlterID, @x1StokID, @xSeviye, 0);
    			UPDATE STOKKART SET miAlternatifiVar = 1 WHERE StokKart_ID = @x1AlterID OR StokKart_ID = @x1StokID;
    		END;
    
    		DECLARE LOOP2 CURSOR FOR SELECT StokKart_ID, StokKart_FID, Seviye FROM FN$AlternatifStoklar(@x1AlterID);
    		OPEN LOOP2
    		FETCH NEXT FROM LOOP2 INTO @x2StokID, @x2AlterID, @xSeviye
    		WHILE @@FETCH_STATUS <> -1
    		BEGIN
    			IF NOT EXISTS (SELECT * FROM rpr_STOKALTERNATIFLERI
    							WHERE (StokKart_FID = @x2AlterID) and (AlternatifStokKart_FID = @x2StokID)
    						  )
    			BEGIN
    				INSERT INTO rpr_STOKALTERNATIFLERI VALUES (@x2AlterID, @x2StokID, @xSeviye, 0);
    				UPDATE STOKKART SET miAlternatifiVar = 1 WHERE StokKart_ID = @x2AlterID OR StokKart_ID = @x2StokID;
    			END;
    
    --			DECLARE LOOP3 CURSOR FOR SELECT StokKart_ID, StokKart_FID, Seviye FROM FN$AlternatifStoklar(@x2AlterID);
    --			OPEN LOOP3
    --			FETCH NEXT FROM LOOP3 INTO @x3StokID, @x3AlterID, @xSeviye
    --			WHILE @@FETCH_STATUS <> -1
    --			BEGIN
    --				IF NOT EXISTS (SELECT * FROM rpr_STOKALTERNATIFLERI
    --								WHERE (StokKart_FID = @x3AlterID) and (AlternatifStokKart_FID = @x3StokID)
    --							  )
    --				BEGIN
    --					INSERT INTO rpr_STOKALTERNATIFLERI VALUES (@x3AlterID, @x3StokID, @xSeviye, 0);
    --					UPDATE STOKKART SET miAlternatifiVar = 1 WHERE StokKart_ID = @x3AlterID OR StokKart_ID = @x3StokID;
    --				END;
    --
    --				FETCH NEXT FROM LOOP3 INTO @x3StokID, @x3AlterID, @xSeviye
    --			END
    --			CLOSE LOOP3
    --			DEALLOCATE LOOP3
    
    			FETCH NEXT FROM LOOP2 INTO @x2StokID, @x2AlterID, @xSeviye
    		END
    		CLOSE LOOP2
    		DEALLOCATE LOOP2
    
    		FETCH NEXT FROM LOOP1 INTO @x1StokID, @x1AlterID, @xSeviye
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    	FETCH NEXT FROM LOOP0 INTO @xStokKart_ID;
    END
    CLOSE LOOP0
    DEALLOCATE LOOP0
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$StokAlternatifleriniYenidenYaz.md`</small>
