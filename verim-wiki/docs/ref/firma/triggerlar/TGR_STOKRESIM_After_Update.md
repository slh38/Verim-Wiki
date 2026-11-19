# TGR_STOKRESIM_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir resim vitrin resmi yapılınca aynı stoğun diğer resimlerinin VitrinResim bitini 0 yapar.

## Trigger bilgisi

- **Tablo:** [STOKRESIM](../tablolar/STOKRESIM.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKRESIM](../tablolar/STOKRESIM.md) — kolonlar: `VitrinResim`

## Okuduğu tablolar / view'lar

—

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash dc65b8b69b)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_STOKRESIM_After_Update]
       ON  dbo.STOKRESIM
       AFTER UPDATE
    AS
    BEGIN
    SET NOCOUNT ON;
    
    DECLARE @x						INT,
    		@insertedStokResim_ID	INT,
    		@insertedStokKart_FID	INT;
    
    SELECT @x = COALESCE(VitrinResim, 0),
    	   @insertedStokResim_ID = StokResim_ID,
    	   @insertedStokKart_FID = StokKart_FID
    FROM INSERTED;
    
    IF (@x = 1)
    	UPDATE STOKRESIM SET VitrinResim = 0
    		WHERE (StokKart_FID = @insertedStokKart_FID) AND (StokResim_ID <> @insertedStokResim_ID) AND (VitrinResim = 1)
    
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_STOKRESIM_After_Update.md`</small>
