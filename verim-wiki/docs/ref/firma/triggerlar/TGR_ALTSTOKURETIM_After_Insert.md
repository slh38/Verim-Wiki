# TGR_ALTSTOKURETIM_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek ALTSTOKURETIM insert trigger'ı (boş tablo).

## Trigger bilgisi

- **Tablo:** [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md) — kolonlar: `BIRIMI, StokKart_FID, UretimDT_FID, Uretim_FID`

## Okuduğu tablolar / view'lar

- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `BIRIMI, StokKart_FID, TMP_Serino, UretimDT_ID, Uretim_FID`

## Çağırdığı prosedür / fonksiyonlar

[SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md), [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md), [SP$AltStokToplamlariniHesaplaWithSiparis](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis.md), [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 7df7a56050)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER dbo.[TGR_ALTSTOKURETIM_After_Insert]
       ON  [dbo].[ALTSTOKURETIM]
       after INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    DECLARE @insertedAltStokUretim_ID	int,
    		@insertedStokKart_FID		int,
    		@insertedUretim_FID			int,
    		@insertedUretimDT_FID		int,
    		@insertedTMP_ID				int,
    		@realUretim_FID				int,
    		@realUretimDT_FID			int,
    		@realStokKart_FID			int,
    		@realStokKartBIRIMI			varchar(10)
    
    SELECT  @insertedAltStokUretim_ID	= AltStokUretim_ID,
    		@insertedStokKart_FID		= StokKart_FID,
    		@insertedUretim_FID			= Uretim_FID,
    		@insertedUretimDT_FID		= UretimDT_FID
    	FROM inserted
    
    IF COALESCE(@insertedUretimDT_FID, 0) < 0
    BEGIN
    	SELECT	@realUretim_FID		= Uretim_FID,
    			@realUretimDT_FID	= UretimDT_ID,
    			@realStokKart_FID	= StokKart_FID,
    			@realStokKartBIRIMI	= BIRIMI
    		FROM dbo.URETIMDT
    		WHERE TMP_Serino = @insertedUretimDT_FID;
    
    	UPDATE ALTSTOKURETIM SET  Uretim_FID	= @realUretim_FID,
    							  UretimDT_FID	= @realUretimDT_FID,
    							  StokKart_FID	= @realStokKart_FID,
    							  BIRIMI		= @realStokKartBIRIMI
    		WHERE (UretimDT_FID = @insertedUretimDT_FID) AND (AltStokUretim_ID = @insertedAltStokUretim_ID)
    END
    ELSE IF COALESCE(@insertedUretimDT_FID, 0) > 0
    BEGIN
    	SELECT	@realUretim_FID		= Uretim_FID,
    			@realUretimDT_FID	= UretimDT_ID,
    			@realStokKart_FID	= StokKart_FID,
    			@realStokKartBIRIMI	= BIRIMI
    		FROM dbo.URETIMDT
    		WHERE UretimDT_ID = @insertedUretimDT_FID;
    
    	UPDATE ALTSTOKURETIM SET    Uretim_FID		= @realUretim_FID,
    								UretimDT_FID	= @realUretimDT_FID,
    								StokKart_FID	= @realStokKart_FID,
    								BIRIMI			= @realStokKartBIRIMI
    		WHERE (UretimDT_FID = @insertedUretimDT_FID) AND (AltStokUretim_ID = @insertedAltStokUretim_ID)
    END
    
    
    EXEC DBO.SP$AltStokToplamlariniHesapla				@realStokKart_FID;
    EXEC DBO.SP$AltStokToplamlariniHesaplaWithSiparis	@realStokKart_FID;
    EXEC DBO.SP$AltStokToplamlariniHesapla2				@realStokKart_FID;
    EXEC DBO.SP$AltStokToplamlariniHesaplaWithSiparis2	@realStokKart_FID;
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOKURETIM_After_Insert.md`</small>
