# TGR_AltStok_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant hareketi silinirken karşı (transfer) kaydını da siler.

## Trigger bilgisi

- **Tablo:** [ALTSTOK](../tablolar/ALTSTOK.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-04-06 23:29:20 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-03-24 13:34:36 |
| eTic·Adım | eticaret | A | 2026-03-23 15:24:40 |
| eTic·DBMob | eticaret | A | 2026-04-07 09:02:52 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 189a16dacd)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_AltStok_InsteadOf_Delete]
       ON  dbo.ALTSTOK
       INSTEAD OF DELETE
    AS
    BEGIN
    
    DECLARE @xID INT
    DECLARE SILINENLERALTSTOK CURSOR FOR SELECT AltStok_ID FROM DELETED
    OPEN SILINENLERALTSTOK
    FETCH NEXT FROM SILINENLERALTSTOK INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	DELETE ALTSTOK Where KarsiAltStok_FID = @xID
    	DELETE FROM ALTSTOK WHERE AltStok_ID = @xID
    	FETCH NEXT FROM SILINENLERALTSTOK INTO  @xID
    END
    CLOSE SILINENLERALTSTOK
    DEALLOCATE SILINENLERALTSTOK
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_AltStok_InsteadOf_Delete.md`</small>
