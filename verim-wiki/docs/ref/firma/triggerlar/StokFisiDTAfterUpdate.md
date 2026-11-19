# StokFisiDTAfterUpdate

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Stoğu değişen satırın eski stoğunu DEGISENSATIR kuyruğuna yazar.

## Trigger bilgisi

- **Tablo:** [STOKFISIDT](../tablolar/STOKFISIDT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEGISENSATIR](../tablolar/DEGISENSATIR.md) — kolonlar: `StokFisiDT_FID, StokFisi_FID, StokKart_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-02-12 13:48:30 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-02-11 08:24:19 |
| eTic·Adım | eticaret | A | 2026-11-17 12:04:38 |
| eTic·DBMob | eticaret | A | 2026-03-11 14:56:21 |
| Ürt·Elitra | uretim | A | 2026-02-18 16:48:17 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 4d648bca61)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- ALTER date: <ALTER Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[StokFisiDTAfterUpdate]
       ON  dbo.STOKFISIDT
       AFTER UPDATE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE
    		@deleted_StokFisiDT_ID				int,
    		@deleted_StokFisi_FID				int,
    		@deleted_SiparisDT_FID				int,
    		@deleted_SiparisDT_FID2				int,
    		@deleted_StokKart_FID				int,
    		@Inserted_StokFisiDT_ID				int,
    		@Inserted_StokFisi_FID				int,
    		@Inserted_StokKart_FID				int;
    
    SELECT	@deleted_StokFisiDT_ID				= StokFisiDT_ID,
    		@deleted_StokFisi_FID				= StokFisi_FID,
    		@deleted_StokFisi_FID				= StokFisi_FID,
    		@deleted_StokKart_FID				= StokKart_FID
    		FROM deleted
    
    SELECT	@Inserted_StokFisiDT_ID				= StokFisiDT_ID,
    		@Inserted_StokFisi_FID				= StokFisi_FID,
    		@Inserted_StokFisi_FID				= StokFisi_FID,
    		@Inserted_StokKart_FID				= StokKart_FID
    		FROM Inserted
    
    if @deleted_StokKart_FID = @Inserted_StokKart_FID
    set @deleted_StokKart_FID = null
    
    if (@deleted_StokKart_FID <> @Inserted_StokKart_FID)
    INSERT INTO DEGISENSATIR (StokFisiDT_FID, StokFisi_FID, StokKart_FID)
    	SELECT @deleted_StokFisiDT_ID, @deleted_StokFisi_FID, @deleted_StokKart_FID;
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/StokFisiDTAfterUpdate.md`</small>
