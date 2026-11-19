# TGR_STOKFISIDT_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Satır silinmeden önce ALTSTOK, SERIHRKT ve LOTHAREKET kayıtlarını siler (çok satır güvenli).

## Trigger bilgisi

- **Tablo:** [STOKFISIDT](../tablolar/STOKFISIDT.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md)
- [LOTHAREKET](../tablolar/LOTHAREKET.md)
- [SERIHRKT](../tablolar/SERIHRKT.md)
- [STOKFISIDT](../tablolar/STOKFISIDT.md)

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
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-11-17 12:04:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 9069ab8321)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_STOKFISIDT_InsteadOf_Delete]
       ON  dbo.STOKFISIDT
       INSTEAD OF DELETE
    AS
    BEGIN
    
    DECLARE @xID INT
    DECLARE SILINENLER55 CURSOR FOR SELECT StokFisiDT_ID FROM DELETED
    OPEN SILINENLER55
    FETCH NEXT FROM SILINENLER55 INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	DELETE FROM ALTSTOK WHERE StokFisiDT_FID = @xID;
    	DELETE FROM SERIHRKT WHERE StokFisiDT_FID = @xID
    	DELETE FROM LOTHAREKET WHERE StokFisiDT_FID = @xID;
    	DELETE FROM STOKFISIDT WHERE StokFisiDT_ID = @xID;
    
    	FETCH NEXT FROM SILINENLER55 INTO  @xID;
    END
    CLOSE SILINENLER55
    DEALLOCATE SILINENLER55
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_STOKFISIDT_InsteadOf_Delete.md`</small>
