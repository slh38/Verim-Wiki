# TGR_BIRIMCARPAN_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stoğa özel birim çarpanı eklenince o stok/birimin FIYAT.AnaBirimCarpani'nı günceller.

## Trigger bilgisi

- **Tablo:** [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `AnaBirimCarpani, Upt_Flg`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 60a000a06a)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_BIRIMCARPAN_After_Insert]
       ON  [dbo].[BIRIMCARPAN]
       after INSERT
    AS
    BEGIN
    SET NOCOUNT ON;
    
    DECLARE @insertedStokKart_FID		int,
    		@insertedBirimTanimDT_FID	DECIMAL(18,6),
    		@insertedCarpan				DECIMAL(18,6),
    		@insertedBolen				DECIMAL(18,6);
    
    SELECT  @insertedStokKart_FID		= StokKart_FID,
    		@insertedBirimTanimDT_FID	= BirimTanimDT_FID,
    		@insertedCarpan				= Carpan,
    		@insertedBolen				= Bolen
    	FROM inserted;
    
    UPDATE FIYAT SET AnaBirimCarpani = @insertedCarpan, Upt_Flg = (CASE WHEN Upt_Flg <> 1 THEN 2 ELSE Upt_Flg END) WHERE StokKart_FID = @insertedStokKart_FID and BirimTanimDT_FID = @insertedBirimTanimDT_FID;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_BIRIMCARPAN_After_Insert.md`</small>
