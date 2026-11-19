# TGR_SERILER_Instead_Of_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Seri numarasının hareketi varsa silmeyi sessizce yok sayar; yoksa siler. Tek satır varsayar.

## Trigger bilgisi

- **Tablo:** [SERILER](../tablolar/SERILER.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SERILER](../tablolar/SERILER.md)

## Okuduğu tablolar / view'lar

- [SERIHRKT](../tablolar/SERIHRKT.md) — kolonlar: `Seriler_FID`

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
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 1aca90066f)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER dbo.[TGR_SERILER_Instead_Of_Delete]
       ON  dbo.SERILER
       INSTEAD OF DELETE
    AS
    BEGIN
    
    DECLARE @DeletedSeriler_ID	INT
    
    SELECT @DeletedSeriler_ID = Seriler_ID
    	FROM deleted
    
    IF NOT EXISTS (SELECT Seriler_FID FROM dbo.SERIHRKT
    							WHERE Seriler_FID = @DeletedSeriler_ID)
    BEGIN
    	DELETE FROM dbo.SERILER
    		WHERE Seriler_ID = @DeletedSeriler_ID
    END
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SERILER_Instead_Of_Delete.md`</small>
