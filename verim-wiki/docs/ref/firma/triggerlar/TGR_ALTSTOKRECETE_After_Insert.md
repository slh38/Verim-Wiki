# TGR_ALTSTOKRECETE_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek ALTSTOKRECETE insert trigger'ı (boş tablo).

## Trigger bilgisi

- **Tablo:** [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md) — kolonlar: `BIRIMI, StokKart_FID, UretimRctDT_FID, UretimRct_FID`

## Okuduğu tablolar / view'lar

- [URETIMRCTDT](../tablolar/URETIMRCTDT.md) — kolonlar: `BIRIMI, StokKart_FID, TMP_Serino, UretimRctDT_ID, UretimRct_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b8ed792eec)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER dbo.[TGR_ALTSTOKRECETE_After_Insert]
       ON  [dbo].[ALTSTOKRECETE]
       after INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    DECLARE @insertedAltStokUretimRct_ID	int,
    		@insertedStokKart_FID			int,
    		@insertedUretimRct_FID			int,
    		@insertedUretimRctDT_FID		int,
    		@insertedTMP_ID					int,
    		@realUretimRct_FID				int,
    		@realUretimRctDT_FID			int,
    		@realStokKart_FID				int,
    		@realStokKartBIRIMI				varchar(10)
    
    SELECT  @insertedAltStokUretimRct_ID	= AltStokRecete_ID,
    		@insertedStokKart_FID			= StokKart_FID,
    		@insertedUretimRct_FID			= UretimRct_FID,
    		@insertedUretimRctDT_FID		= UretimRctDT_FID
    	FROM inserted
    
    IF COALESCE(@insertedUretimRctDT_FID, 0) < 0
    BEGIN
    	SELECT	@realUretimRct_FID		= UretimRct_FID,
    			@realUretimRctDT_FID	= UretimRctDT_ID,
    			@realStokKart_FID		= StokKart_FID,
    			@realStokKartBIRIMI		= BIRIMI
    		FROM dbo.URETIMRCTDT
    		WHERE TMP_Serino = @insertedUretimRctDT_FID;
    
    	UPDATE ALTSTOKRECETE SET  UretimRct_FID		= @realUretimRct_FID,
    							  UretimRctDT_FID	= @realUretimRctDT_FID,
    							  StokKart_FID		= @realStokKart_FID,
    							  BIRIMI			= @realStokKartBIRIMI
    		WHERE (UretimRctDT_FID = @insertedUretimRctDT_FID) AND (AltStokRecete_ID = @insertedAltStokUretimRct_ID)
    END
    ELSE IF COALESCE(@insertedUretimRctDT_FID, 0) > 0
    BEGIN
    	SELECT	@realUretimRct_FID		= UretimRct_FID,
    			@realUretimRctDT_FID	= UretimRctDT_ID,
    			@realStokKart_FID		= StokKart_FID,
    			@realStokKartBIRIMI		= BIRIMI
    		FROM dbo.URETIMRCTDT
    		WHERE UretimRctDT_ID = @insertedUretimRctDT_FID;
    
    	UPDATE ALTSTOKRECETE SET    UretimRct_FID	= @realUretimRct_FID,
    								UretimRctDT_FID	= @realUretimRctDT_FID,
    								StokKart_FID	= @realStokKart_FID,
    								BIRIMI			= @realStokKartBIRIMI
    		WHERE (UretimRctDT_FID = @insertedUretimRctDT_FID) AND (AltStokRecete_ID = @insertedAltStokUretimRct_ID)
    END
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOKRECETE_After_Insert.md`</small>
