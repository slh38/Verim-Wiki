# SP$UretimHarcananRezerve

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretim satırı için harcanan rezerve miktarı ST_UretimRezerve stok fişi satırlarına yazar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@UretimDT_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, HarcananRezerve`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md), [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md), [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 4a16ef67cb)"

    ````sql
    
    CREATE PROC [dbo].[SP$UretimHarcananRezerve]
    (
    	@UretimDT_FID	INT
    )
    AS
    BEGIN
    
    DECLARE	@toplamharcananrezerve	decimal(18,6);
    
    set @toplamharcananrezerve = (Select sum(CIKANMIKTAR) from STOKFISIDT Where UretimDT_FID = @UretimDT_FID and ISLEMKODU = 'ST_UretimCikis')
    
    		UPDATE STOKFISIDT
    		SET HarcananRezerve = @toplamharcananrezerve,
    		CIKANMIKTAR = (MIKTARI * REFCARP) - Coalesce(@toplamharcananrezerve,0)
    		Where ISLEMKODU = 'ST_UretimRezerve' and UretimDT_FID = @UretimDT_FID
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$UretimHarcananRezerve.md`</small>
