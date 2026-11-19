# TGR_KASAISLEM_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa işlemlerini imleçle tek tek siler (çok satır güvenli).

## Trigger bilgisi

- **Tablo:** [KASAISLEM](../tablolar/KASAISLEM.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KASAISLEM](../tablolar/KASAISLEM.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 4b62ca9a99)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    
    CREATE TRIGGER [TGR_KASAISLEM_InsteadOf_Delete]
       ON  dbo.KASAISLEM
       INSTEAD OF DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @xID INT
    	DECLARE SILINENLER3 CURSOR FOR SELECT KasaIslem_ID FROM DELETED
    	OPEN SILINENLER3
    	FETCH NEXT FROM SILINENLER3 INTO @xID
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		DELETE FROM KASAISLEM WHERE KasaIslem_ID = @xID;
    
    		FETCH NEXT FROM SILINENLER3 INTO  @xID
    	END
    	CLOSE SILINENLER3
    	DEALLOCATE SILINENLER3
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_KASAISLEM_InsteadOf_Delete.md`</small>
