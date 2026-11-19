# TGR_STOKRESIM_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Resim silinince STOKKART.ResimSayisi'nı yeniden sayar, rpr_DELETEDRECORDS'a yazar.

## Trigger bilgisi

- **Tablo:** [STOKRESIM](../tablolar/STOKRESIM.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) — kolonlar: `DeletedRecord_ID, TableNameOfDeletedRecord`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ResimSayisi`

## Okuduğu tablolar / view'lar

- [STOKRESIM](../tablolar/STOKRESIM.md) — kolonlar: `StokKart_FID, StokResim_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 23b9abf230)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_STOKRESIM_After_Delete]
       ON  dbo.STOKRESIM
       AFTER DELETE
    AS
    BEGIN
    SET NOCOUNT ON;
    
    DECLARE @resimSayisi			SMALLINT,
    		@deletedStokKart_FID	INT,
    		@deletedStokResim_ID	int;
    
    SELECT @deletedStokKart_FID = StokKart_FID,
    	   @deletedStokResim_ID = StokResim_ID
    	FROM DELETED;
    
    SELECT @resimSayisi = COUNT(StokResim_ID) FROM dbo.STOKRESIM WHERE StokKart_FID = @deletedStokKart_FID;
    
    UPDATE dbo.STOKKART SET ResimSayisi = @resimSayisi WHERE StokKart_ID = @deletedStokKart_FID;
    
    INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
    	SELECT @deletedStokResim_ID, 'STOKRESIM';
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_STOKRESIM_After_Delete.md`</small>
