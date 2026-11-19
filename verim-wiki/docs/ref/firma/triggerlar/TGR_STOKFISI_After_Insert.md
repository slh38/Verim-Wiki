# TGR_STOKFISI_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> ST_UretimRezerve fişi eklenince URETIM.RezerveStokFisi_FID'yi doldurur.

## Trigger bilgisi

- **Tablo:** [STOKFISI](../tablolar/STOKFISI.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [URETIM](../tablolar/URETIM.md) — kolonlar: `RezerveStokFisi_FID`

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
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a7aa7cd789)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_STOKFISI_After_Insert]
       ON  [dbo].[STOKFISI]
       after INSERT
    AS
    BEGIN
    
    DECLARE @insertedStokFisi_ID			int,
    		@insertedUretim_FID				int,
    		@insertedIslemKodu				varchar(30)
    
    SELECT  @insertedStokFisi_ID		 = inserted.StokFisi_ID,
    		@insertedIslemKodu			 = inserted.ISLEMKODU,
    		@insertedUretim_FID			 = inserted.Uretim_FID
    	FROM inserted
    
    
    	if (@insertedIslemKodu = 'ST_UretimRezerve') and (@insertedUretim_FID > 0)
    	BEGIN
    	UPDATE URETIM SET RezerveStokFisi_FID = @insertedStokFisi_ID where Uretim_ID = @insertedUretim_FID
    	END
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_STOKFISI_After_Insert.md`</small>
