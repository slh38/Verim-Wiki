# TGR_MuhFisi_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Fiş silinince önce satırlarını, sonra başlığı siler. Tek satır varsayar: toplu silmede yalnız bir fiş silinir (diğerleri sessizce kalır). Açıklama yorumu fatura trigger'ından kopyalanmış.

## Trigger bilgisi

- **Tablo:** [MUHFISI](../tablolar/MUHFISI.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [MUHFISI](../tablolar/MUHFISI.md)
- [MUHFISIDT](../tablolar/MUHFISIDT.md)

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
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 811a8995c2)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER dbo.[TGR_MuhFisi_InsteadOf_Delete]
       ON  dbo.MUHFISI
       instead of DELETE
    AS
    BEGIN
    
    DECLARE @DeletedMuhFisi_ID int
    
    SELECT @DeletedMuhFisi_ID = MuhFisi_ID FROM deleted
    
    DELETE FROM MUHFISIDT WHERE MUHFISIDT.MuhFisi_FID = @DeletedMuhFisi_ID
    
    DELETE FROM MUHFISI WHERE MUHFISI.MuhFisi_ID = @DeletedMuhFisi_ID
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_MuhFisi_InsteadOf_Delete.md`</small>
