# TGR_Uretim_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek URETIM silmesi; stok fişlerini, aşamaları, satırları ve lot hareketlerini siler, sipariş satırını günceller.

## Trigger bilgisi

- **Tablo:** [URETIM](../tablolar/URETIM.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ASAMAURT](../tablolar/ASAMAURT.md)
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `URETIMMIKTARI, Uretim_FID`
- [STOKFISI](../tablolar/STOKFISI.md)
- [URETIM](../tablolar/URETIM.md)
- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `YariMamulUretim_FID`
- [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[SP$StokUretimdekiMiktarToplami](../prosedurler/SP$StokUretimdekiMiktarToplami.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d2024cb2da)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_Uretim_InsteadOf_Delete]
       ON  [dbo].[URETIM]
       instead of DELETE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @deletedUretim_ID		int,
    		@deletedSiparisDT_FID	int,
    		@girisStokFisi_FID		int,
    		@cikisStokFisi_FID		int,
    		@deletedStokKart_FID	int;
    
    SELECT	@deletedUretim_ID		= Uretim_ID,
    		@deletedSiparisDT_FID	= SiparisDT_FID,
    		@girisStokFisi_FID		= GirisStokFisi_FID,
    		@cikisStokFisi_FID		= CikisStokFisi_FID,
    		@deletedStokKart_FID	= StokKart_FID
    	FROM deleted
    
    DELETE FROM STOKFISI		 WHERE StokFisi_ID			= @girisStokFisi_FID;
    DELETE FROM STOKFISI		 WHERE StokFisi_ID			= @cikisStokFisi_FID;
    DELETE FROM URETIMLOTHAREKET WHERE Uretim_FID			= @deletedUretim_ID;
    DELETE FROM ASAMAURT		 WHERE ASAMAURT.Uretim_FID	= @deletedUretim_ID;
    DELETE FROM URETIMDT		 WHERE URETIMDT.Uretim_FID	= @deletedUretim_ID;
    DELETE FROM URETIM			 WHERE URETIM.Uretim_ID		= @deletedUretim_ID;
    
    if @deletedSiparisDT_FID > 0
    	UPDATE SIPARISDT set Uretim_FID = NULL, URETIMMIKTARI = NULL
    		Where SiparisDT_ID = @deletedSiparisDT_FID;
    
    UPDATE URETIMDT set YariMamulUretim_FID = null where YariMamulUretim_FID = @deletedUretim_ID
    
    EXEC DBO.SP$StokUretimdekiMiktarToplami @deletedStokKart_FID;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Uretim_InsteadOf_Delete.md`</small>
