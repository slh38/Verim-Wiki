# TGR_TAKIMURUN_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Takım bileşeni silinince otomatik oluşturulmuş (AutoCreated) takım fiyatını siler, rpr_DELETEDRECORDS'a yazar.

## Trigger bilgisi

- **Tablo:** [TAKIMURUN](../tablolar/TAKIMURUN.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FIYAT](../tablolar/FIYAT.md)
- [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) — kolonlar: `DeletedRecord_ID, TableNameOfDeletedRecord`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6c4de942fc)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER [TGR_TAKIMURUN_After_Delete]
       ON  [dbo].[TAKIMURUN]
       after  DELETE
    AS
    BEGIN
    
    
    DECLARE @deletedTakimUrun_ID INT,
    		@deletedStokKart_FID	INT;
    
    SELECT	@deletedTakimUrun_ID = TakimUrun_ID,
    		@deletedStokKart_FID = StokKart2_FID
    	FROM deleted;
    
    	INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    		SELECT @deletedTakimUrun_ID, 'TAKIMURUN';
    
    --UPDATE STOKKART SET TakimUrun = 1 WHERE StokKart_ID = @deletedStokKart_FID;
    
    DELETE FIYAT WHERE (StokKart_FID = @deletedStokKart_FID)  AND (AutoCreated = 1)
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_TAKIMURUN_After_Delete.md`</small>
