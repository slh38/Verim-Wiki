# TGR_ALTERNATIFSTOK_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Alternatif ilişkisi eklenince iki yönlü ve dolaylı (seviyeli) alternatifleri rpr_STOKALTERNATIFLERI'ne yazar, miAlternatifiVar=1 yapar.

## Trigger bilgisi

- **Tablo:** [ALTERNATIFSTOK](../tablolar/ALTERNATIFSTOK.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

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
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 44f00522d8)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER dbo.[TGR_ALTERNATIFSTOK_After_Insert]
       ON  [dbo].[ALTERNATIFSTOK]
       after INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @InsertedStokKart_ID			INT,
    			@InsertedAlternatifStokKart_ID	INT;
    
    	SELECT @InsertedStokKart_ID				= StokKart_FID,
    		   @InsertedAlternatifStokKart_ID	= AlternatifStokKart_FID
    		   FROM inserted;
    
    	IF NOT EXISTS (SELECT * FROM rpr_STOKALTERNATIFLERI
    					WHERE (StokKart_FID = @InsertedStokKart_ID) and (AlternatifStokKart_FID = @InsertedAlternatifStokKart_ID)
    				  )
    		INSERT INTO rpr_STOKALTERNATIFLERI
    				SELECT StokKart_FID, AlternatifStokKart_FID, 1, 0 FROM inserted;
    
    	DECLARE @x1StokID	INT,
    			@x1AlterID	INT,
    			@xSeviye	SMALLINT,
    			@x2StokID	INT,
    			@x2AlterID	INT,
    			@x3StokID	INT,
    			@x3AlterID	INT;
    	DECLARE LOOP1 CURSOR FOR SELECT StokKart_ID, StokKart_FID, Seviye FROM FN$AlternatifStoklar(@InsertedStokKart_ID);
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
    
    
    
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTERNATIFSTOK_After_Insert.md`</small>
