# TGR_TaksitPlaniDT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Taksit satırı değişince başlığın toplam/kalan alanlarını yeniden hesaplar.

## Trigger bilgisi

- **Tablo:** [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `TOPLAMODENEN, TOPLAMTAHSILAT`

## Okuduğu tablolar / view'lar

- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `TOPLAMODEME, TOPLAMTAHSIL, TaksitPlani_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 2080a050dd)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER dbo.[TGR_TaksitPlaniDT_After_Update]
       ON  dbo.TAKSITPLANIDT
       AFTER UPDATE
    AS
    BEGIN
    SET NOCOUNT ON;
    
    DECLARE @TaksitPlani_FID int
    
    
    SELECT @TaksitPlani_FID = TaksitPlani_FID FROM inserted
    
    UPDATE TAKSITPLANI SET	TOPLAMTAHSILAT = (SELECT SUM(TOPLAMTAHSIL) FROM TAKSITPLANIDT WHERE TaksitPlani_FID = @TaksitPlani_FID),
    						TOPLAMODENEN = (SELECT SUM(TOPLAMODEME) FROM TAKSITPLANIDT WHERE TaksitPlani_FID = @TaksitPlani_FID)
    		WHERE TaksitPlani_ID = @TaksitPlani_FID
    -- Sipariş bağlatısı var ise ilgili Sipiriş satırını güncelle işlemleri
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_TaksitPlaniDT_After_Update.md`</small>
