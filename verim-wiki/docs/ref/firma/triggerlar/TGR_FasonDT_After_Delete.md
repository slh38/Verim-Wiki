# TGR_FasonDT_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek FASONDT silinince bağlı dekont ve stok fişini siler (boş tablo).

## Trigger bilgisi

- **Tablo:** [FASONDT](../tablolar/FASONDT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEKONTISL](../tablolar/DEKONTISL.md)
- [STOKFISI](../tablolar/STOKFISI.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-04 17:03:14 |
| Sip·V1 | siparis | A | 2026-10-13 12:28:43 |
| Rest·V2 | restoran | A | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-10-13 12:32:16 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:50 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:23 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 27d6f15e1c)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_FasonDT_After_Delete]
       ON  [dbo].[FASONDT]
       after DELETE
    AS
    BEGIN
    
    DECLARE @deletedFasonDT_ID		int,
    		@deletedDekontIsl_FID	int,
    		@deletedStokFisi_FID	int;
    
    
    SELECT	@deletedFasonDT_ID		= FasonDT_ID,
    		@deletedDekontIsl_FID	= DekontIsl_FID,
    		@deletedStokFisi_FID	= StokFisi_FID
    	FROM deleted;
    
    DELETE FROM DEKONTISL WHERE DekontIsl_ID = @deletedDekontIsl_FID;
    DELETE FROM STOKFISI WHERE StokFisi_ID = @deletedStokFisi_FID;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_FasonDT_After_Delete.md`</small>
