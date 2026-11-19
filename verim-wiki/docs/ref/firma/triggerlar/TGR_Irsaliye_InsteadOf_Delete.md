# TGR_Irsaliye_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

> Faturalanmış satırı yoksa irsaliye satırlarını (FATURADT) siler; irsaliyeyi her durumda siler ve SPSEVKIYAT bağını kaldırır. Faturalı satırlar kalırsa Irsaliye_FID boşa düşer.

## Trigger bilgisi

- **Tablo:** [IRSALIYE](../tablolar/IRSALIYE.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md)
- [IRSALIYE](../tablolar/IRSALIYE.md)
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) — kolonlar: `Irsaliye_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash fb991e62ee)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [TGR_Irsaliye_InsteadOf_Delete]
       ON  dbo.IRSALIYE
       instead of DELETE
    AS
    BEGIN
    
    DECLARE @Deleted_Irsaliye_ID int
    
    SELECT @Deleted_Irsaliye_ID  = Irsaliye_ID FROM deleted
    
    if NOT EXISTS(
    	SELECT FaturaDT_ID FROM FATURADT
    	WHERE (FATURADT.Irsaliye_FID = @Deleted_Irsaliye_ID) AND (FATURADT.Fatura_FID IS NOT NULL))
    BEGIN
    	DELETE FROM FATURADT WHERE FATURADT.Irsaliye_FID = @Deleted_Irsaliye_ID
    	DELETE FROM IRSALIYE WHERE IRSALIYE.Irsaliye_ID = @Deleted_Irsaliye_ID
    END
    
    DELETE FROM IRSALIYE WHERE Irsaliye_ID = @Deleted_Irsaliye_ID;
    UPDATE SPSEVKIYAT SET Irsaliye_FID = NULL WHERE Irsaliye_FID = @Deleted_Irsaliye_ID
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Irsaliye_InsteadOf_Delete.md`</small>
