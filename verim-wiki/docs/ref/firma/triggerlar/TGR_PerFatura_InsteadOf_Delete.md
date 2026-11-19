# TGR_PerFatura_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Periyodik fatura şablonu silinirken önce satırlarını (PERFATURADT) siler.

## Trigger bilgisi

- **Tablo:** [PERFATURA](../tablolar/PERFATURA.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Açıklama

`PERFATURA` silinmeden önce `PERFATURADT` (PerFatura_FID) satırlarını, ardından şablonun kendisini siler. Tek kayıt varsayar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [PERFATURA](../tablolar/PERFATURA.md)
- [PERFATURADT](../tablolar/PERFATURADT.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:50 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:23 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 3f380500d9)"

    ````sql
    
    CREATE TRIGGER [dbo].[TGR_PerFatura_InsteadOf_Delete]
       ON  [dbo].[PERFATURA]
       instead of DELETE
    AS
    BEGIN
    
    
    DECLARE @deletedPerFatura_ID	int;
    
    SELECT	@deletedPerFatura_ID	= PerFatura_ID
    	FROM deleted
    
    
    DELETE	FROM PERFATURADT WHERE PerFatura_FID = @deletedPerFatura_ID;
    DELETE	FROM PERFATURA WHERE PerFatura_ID = @deletedPerFatura_ID;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_PerFatura_InsteadOf_Delete.md`</small>
