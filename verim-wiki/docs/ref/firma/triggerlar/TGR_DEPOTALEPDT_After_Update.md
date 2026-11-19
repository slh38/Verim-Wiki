# TGR_DEPOTALEPDT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Talep satırındaki değişikliğin farkını DEPOTALEP toplamına yansıtır. DELETE karşılığı yok.

## Trigger bilgisi

- **Tablo:** [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEPOTALEP](../tablolar/DEPOTALEP.md) — kolonlar: `Gerceklesen, OnayMiktari, TalepMiktari`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 24b4d89409)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_DEPOTALEPDT_After_Update]
       ON  [dbo].[DEPOTALEPDT]
       after UPDATE
    AS
    BEGIN
    
    UPDATE DEPOTALEP
    	SET TalepMiktari = Coalesce(DT.TalepMiktari,0) + Coalesce(i.TalepMiktari,0) - Coalesce(d.TalepMiktari,0),
    		OnayMiktari = Coalesce(Dt.OnayMiktari,0) + Coalesce(i.OnayMiktari,0) - Coalesce(d.OnayMiktari,0),
    		Gerceklesen = Coalesce(Dt.Gerceklesen,0) + Coalesce(i.Gerceklesen,0) - Coalesce(d.Gerceklesen,0)
    	From DEPOTALEP DT
    	LEFT JOIN inserted i on i.DepoTalep_FID = DepoTalep_ID
    	LEFT JOIN deleted d on d.DepoTalep_FID = DepoTalep_ID
    	WHERE DepoTalep_ID = (Select DepoTalep_FID from inserted)
    
    SET NOCOUNT OFF;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_DEPOTALEPDT_After_Update.md`</small>
