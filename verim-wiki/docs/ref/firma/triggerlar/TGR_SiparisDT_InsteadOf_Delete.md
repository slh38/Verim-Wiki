# TGR_SiparisDT_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırı silinmeden önce varyant, stok detayı, lot, takım, sevkiyat barkodu ve sevkiyat satırlarını siler.

## Trigger bilgisi

- **Tablo:** [SIPARISDT](../tablolar/SIPARISDT.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md)
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md)
- [SIPARISDT](../tablolar/SIPARISDT.md)
- [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md)
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md)
- [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md)
- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md)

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
| Topt·V8 | toptan | A | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash bb950040e7)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_SiparisDT_InsteadOf_Delete]
       ON  dbo.SIPARISDT
       INSTEAD OF DELETE
    AS
    BEGIN
    
    DECLARE @xID INT
    DECLARE SILINENLER CURSOR FOR SELECT SiparisDT_ID FROM DELETED
    OPEN SILINENLER
    FETCH NEXT FROM SILINENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	DELETE FROM ALTSTOKSIPARIS WHERE SiparisDT_FID = @xID;
    	DELETE FROM SIPARISSTOKDETAY WHERE SiparisDT_FID = @xID;
    	DELETE FROM SPRLOTHAREKET WHERE SiparisDT_FID = @xID;
    	DELETE FROM SIPARISTAKIMDT WHERE SiparisDT_FID = @xID;
    	DELETE FROM SEVKIYATBARKOD WHERE SiparisDT_FID = @xID;
    	DELETE FROM SPSEVKIYATDT WHERE SiparisDT_FID = @xID;
    	DELETE FROM SIPARISDT WHERE SiparisDT_ID = @xID;
    
    	FETCH NEXT FROM SILINENLER INTO  @xID
    END
    CLOSE SILINENLER
    DEALLOCATE SILINENLER
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SiparisDT_InsteadOf_Delete.md`</small>
