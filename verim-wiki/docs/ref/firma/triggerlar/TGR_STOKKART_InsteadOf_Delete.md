# TGR_STOKKART_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok silinmeden önce FIYAT, BARKOD, STOKBOYUT ve TAKIMURUN kayıtlarını siler (cursor, çok satırı destekler).

## Trigger bilgisi

- **Tablo:** [STOKKART](../tablolar/STOKKART.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BARKOD](../tablolar/BARKOD.md)
- [FIYAT](../tablolar/FIYAT.md)
- [STOKBOYUT](../tablolar/STOKBOYUT.md)
- [STOKKART](../tablolar/STOKKART.md)
- [TAKIMURUN](../tablolar/TAKIMURUN.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash ff54f65e85)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER [TGR_STOKKART_InsteadOf_Delete]
       ON  dbo.STOKKART
       INSTEAD OF  DELETE
    AS
    BEGIN
    
    
    DECLARE @xID INT
    DECLARE SILINENLER CURSOR FOR SELECT StokKart_ID FROM DELETED
    OPEN SILINENLER
    FETCH NEXT FROM SILINENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	DELETE FROM FIYAT WHERE FIYAT.StokKart_FID = @xID;
    	DELETE FROM BARKOD WHERE BARKOD.StokKart_FID = @xID;
    	DELETE FROM STOKBOYUT WHERE STOKBOYUT.StokKart_FID = @xID;
    	DELETE FROM STOKKART WHERE StokKart_ID = @xID;
    	DELETE FROM TAKIMURUN WHERE StokKart_FID = @xID OR StokKart2_FID = @xID;
    
    		-- INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    		--	SELECT @xID, 'STOKKART' FROM deleted;
    
    	FETCH NEXT FROM SILINENLER INTO  @xID
    END
    CLOSE SILINENLER
    DEALLOCATE SILINENLER
    
    
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_STOKKART_InsteadOf_Delete.md`</small>
