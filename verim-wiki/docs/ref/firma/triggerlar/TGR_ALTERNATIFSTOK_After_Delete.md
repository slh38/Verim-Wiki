# TGR_ALTERNATIFSTOK_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Alternatif ilişkisi silinince rpr_STOKALTERNATIFLERI'nden siler, başka alternatifi kalmayan stokların miAlternatifiVar bitini 0 yapar.

## Trigger bilgisi

- **Tablo:** [ALTERNATIFSTOK](../tablolar/ALTERNATIFSTOK.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [Rpr_STOKALTERNATIFLERI](../tablolar/Rpr_STOKALTERNATIFLERI.md)
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `miAlternatifiVar`

## Okuduğu tablolar / view'lar

- [ALTERNATIFSTOK](../tablolar/ALTERNATIFSTOK.md) — kolonlar: `AlternatifStok_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6e36cfd0d0)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER dbo.[TGR_ALTERNATIFSTOK_After_Delete]
       ON  [dbo].[ALTERNATIFSTOK]
       after DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @DeletedStokKart_ID				INT,
    			@DeletedAlternatifStokKart_ID	INT;
    
    	SELECT @DeletedStokKart_ID				= StokKart_FID,
    		   @DeletedAlternatifStokKart_ID	= AlternatifStokKart_FID
    		   FROM Deleted;
    
    	DELETE FROM rpr_STOKALTERNATIFLERI
    			WHERE (StokKart_FID = @DeletedStokKart_ID) OR (AlternatifStokKart_FID = @DeletedAlternatifStokKart_ID)
    
    	DELETE FROM rpr_STOKALTERNATIFLERI
    			WHERE (StokKart_FID = @DeletedAlternatifStokKart_ID) OR (AlternatifStokKart_FID = @DeletedStokKart_ID)
    
    	IF NOT EXISTS( SELECT * FROM ALTERNATIFSTOK WHERE ALTERNATIFSTOK.StokKart_FID = @DeletedStokKart_ID OR ALTERNATIFSTOK.AlternatifStok_ID = @DeletedStokKart_ID)
    		UPDATE STOKKART SET miAlternatifiVar = 0 WHERE StokKart_ID = @DeletedStokKart_ID;
    
    	IF NOT EXISTS( SELECT * FROM ALTERNATIFSTOK WHERE ALTERNATIFSTOK.StokKart_FID = @DeletedAlternatifStokKart_ID OR ALTERNATIFSTOK.AlternatifStok_ID = @DeletedAlternatifStokKart_ID)
    		UPDATE STOKKART SET miAlternatifiVar = 0 WHERE StokKart_ID = @DeletedAlternatifStokKart_ID;
    
    --	DECLARE @xID1 INT
    --	DECLARE LOOP1 CURSOR FOR SELECT StokKart_FID FROM FN$AlternatifStoklar(@DeletedAlternatifStokKart_ID);
    --	OPEN LOOP1
    --	FETCH NEXT FROM LOOP1 INTO @xID1
    --	WHILE @@FETCH_STATUS <> -1
    --	BEGIN
    --		INSERT INTO rpr_STOKALTERNATIFLERI
    --			SELECT StokKart_ID, StokKart_FID, Seviye, 0 FROM FN$AlternatifStoklar(@xID1);
    --
    --		FETCH NEXT FROM LOOP1 INTO @xID1
    --	END
    --	CLOSE LOOP1
    --	DEALLOCATE LOOP1
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTERNATIFSTOK_After_Delete.md`</small>
