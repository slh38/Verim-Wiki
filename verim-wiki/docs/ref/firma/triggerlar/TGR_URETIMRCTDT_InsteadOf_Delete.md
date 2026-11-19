# TGR_URETIMRCTDT_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek reçete satırı silme; alt satırları da siler.

## Trigger bilgisi

- **Tablo:** [URETIMRCTDT](../tablolar/URETIMRCTDT.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md)
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md)
- [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 229953114d)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_URETIMRCTDT_InsteadOf_Delete]
       ON  dbo.URETIMRCTDT
       INSTEAD OF DELETE
    AS
    BEGIN
    
    DECLARE @xID INT
    DECLARE SILINENLER_RCTDT CURSOR FOR SELECT UretimRctDT_ID FROM DELETED
    OPEN SILINENLER_RCTDT
    FETCH NEXT FROM SILINENLER_RCTDT INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	DELETE FROM ALTSTOKRECETE WHERE UretimRctDT_FID = @xID;
    	DELETE FROM	URETIMRCTDTDT WHERE UretimRctDT_FID = @xID;
    	DELETE FROM	URETIMRCTDT WHERE UretimRctDT_ID = @xID;
    
    	FETCH NEXT FROM SILINENLER_RCTDT INTO  @xID;
    END
    CLOSE SILINENLER_RCTDT
    DEALLOCATE SILINENLER_RCTDT
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_URETIMRCTDT_InsteadOf_Delete.md`</small>
