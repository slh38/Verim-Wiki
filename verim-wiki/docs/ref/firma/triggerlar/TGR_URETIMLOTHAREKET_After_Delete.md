# TGR_URETIMLOTHAREKET_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek; lot hareketini geri alır.

## Trigger bilgisi

- **Tablo:** [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [LOT](../tablolar/LOT.md)
- [LOTHAREKET](../tablolar/LOTHAREKET.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | A | 2026-10-05 18:19:58 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | A | 2026-07-07 15:18:47 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 2dada683bc)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_URETIMLOTHAREKET_After_Delete]
       ON  dbo.URETIMLOTHAREKET
       AFTER DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @deleted_UretimLotHareket_ID int,
    		@deleted_Lot_ID int;
    
    SELECT	@deleted_UretimLotHareket_ID = UretimLotHareket_ID,
    		@deleted_Lot_ID = Lot_FID
    		FROM DELETED;
    
    DELETE FROM LOTHAREKET WHERE UretimLotHareket_FID = @deleted_UretimLotHareket_ID;
    
    DELETE FROM LOT WHERE Lot_ID = @deleted_Lot_ID
    	and (not exists (select 1 from LOTHAREKET where Lot_FID = @deleted_Lot_ID));
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash 0531d47105)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_URETIMLOTHAREKET_After_Delete]
       ON  dbo.URETIMLOTHAREKET
       AFTER DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @deleted_UretimLotHareket_ID int;
    
    SELECT @deleted_UretimLotHareket_ID = UretimLotHareket_ID FROM DELETED;
    
    DELETE FROM LOTHAREKET WHERE UretimLotHareket_FID = @deleted_UretimLotHareket_ID;
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_URETIMLOTHAREKET_After_Delete.md`</small>
