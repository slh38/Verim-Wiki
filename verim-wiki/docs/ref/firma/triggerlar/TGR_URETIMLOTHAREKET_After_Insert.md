# TGR_URETIMLOTHAREKET_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek; lot hareketi yazar.

## Trigger bilgisi

- **Tablo:** [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md) — kolonlar: `UretimDT_FID, UretimMamul_FID, Uretim_FID`

## Okuduğu tablolar / view'lar

- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `TMP_Serino, UretimDT_ID, Uretim_FID`
- [URETIMMAMUL](../tablolar/URETIMMAMUL.md) — kolonlar: `TMP_Serino, UretimMamul_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 1e10a493ad)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_URETIMLOTHAREKET_After_Insert]
       ON  dbo.URETIMLOTHAREKET
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @inserted_UretimDT_FID		int,
    		@inserted_UretimMamul_FID	int,
    		@real_UretimMamul_FID		int,
    		@real_UretimDT_ID			int,
    		@real_Uretim_FID			int;
    
    SELECT  @inserted_UretimDT_FID	= UretimDT_FID
    		FROM inserted;
    
    IF @inserted_UretimDT_FID < 0
    BEGIN
    	SELECT  @real_UretimDT_ID	= UretimDT_ID,
    			@real_Uretim_FID	= Uretim_FID
    		FROM URETIMDT
    		WHERE TMP_Serino  = @inserted_UretimDT_FID;
    
    	if @inserted_UretimMamul_FID < 0
    		SELECT  @real_UretimMamul_FID = UretimMamul_ID
    			FROM URETIMMAMUL
    			WHERE TMP_Serino  = @inserted_UretimMamul_FID;
    
    	UPDATE URETIMLOTHAREKET SET UretimDT_FID = @real_UretimDT_ID,
    								Uretim_FID = @real_Uretim_FID,
    								UretimMamul_FID = CASE WHEN @inserted_UretimMamul_FID < 0 THEN @real_UretimMamul_FID ELSE UretimMamul_FID END
    					WHERE UretimDT_FID = @inserted_UretimDT_FID;
    
    END;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_URETIMLOTHAREKET_After_Insert.md`</small>
