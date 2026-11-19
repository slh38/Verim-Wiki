# SP$TaksitOdemeleriniDagit

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bir carinin taksit ödemelerini vadeye göre açık taksit satırlarına dağıtır (eski yöntem; trigger'larda yorum satırında, yerine SP$BakimTaksitToplamlariWithID).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariKart_ID` | int |  |
| 2 | `@odemeTutari` | decimal(18,6) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `KALAN_ALACAK, ODEME`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b157ee6dd6)"

    ````sql
    
    CREATE PROC [SP$TaksitOdemeleriniDagit]
    (
    	@cariKart_ID	int,
    	@odemeTutari	DECIMAL(18,6)
    )
    AS
    BEGIN
    
    DECLARE @xID			int,
    		@tutar_a		DECIMAL(18,6),
    		@kalanAlacak	DECIMAL(18,6),
    		@fiseAitToplam	DECIMAL(18,6),
    		@toplamOdeme	DECIMAL(18,6),
    		@odeme			DECIMAL(18,6)
    
    if @odemeTutari < 0
    	DECLARE SILINENLER CURSOR FOR SELECT TaksitPlaniDT_ID FROM TAKSITPLANIDT WHERE (CariKart_FID = @cariKart_ID) and ISLEMKODU = 'TK_TaksitliAlis' and (coalesce(TOPLAMODEME,0) <> 0) order by TaksitPlaniDT_ID, TaksitPlani_FID, VADE DESC
    else
    	DECLARE SILINENLER CURSOR FOR SELECT TaksitPlaniDT_ID FROM TAKSITPLANIDT WHERE (CariKart_FID = @cariKart_ID) and ISLEMKODU = 'TK_TaksitliAlis' and (coalesce(KALAN_ALACAK,0) <> 0)order by VADE ASC
    OPEN SILINENLER
    FETCH NEXT FROM SILINENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	SELECT	@tutar_a		= COALESCE(TUTAR_A, 0),
    			@kalanAlacak	= COALESCE(KALAN_ALACAK, 0),
    			@fiseAitToplam	= COALESCE(FISEAITTOPLAM, 0),
    			@toplamOdeme	= COALESCE(TOPLAMODEME, 0),
    			@odeme			= COALESCE(ODEME, 0)
    		FROM TAKSITPLANIDT WHERE TaksitPlaniDT_ID = @xID
    
    	IF (@odemeTutari < 0)
    	BEGIN
    		UPDATE TAKSITPLANIDT SET ODEME		  = (case when ABS(@odemeTutari) >= @odeme then coalesce(@odeme,0) - coalesce(@odeme,0) else coalesce(@odeme,0) - ABS(@odemeTutari) end),
    								 KALAN_ALACAK = (case when ABS(@odemeTutari) >= @odeme then coalesce(@kalanAlacak,0) + coalesce(@odeme,0) else coalesce(@kalanAlacak,0) + ABS(@odemeTutari) end)
    				WHERE TaksitPlaniDT_ID = @xID;
    
    		IF ABS(@odemeTutari) > @odeme
    			SET @odemeTutari = @odemeTutari + @odeme
    		ELSE
    		IF ABS(@odemeTutari) <= @odeme
    			SET @odemeTutari = 0
    
    		FETCH NEXT FROM SILINENLER INTO @xID
    	END
    	ELSE
    	IF (@odemeTutari <> 0)
    	BEGIN
    		UPDATE TAKSITPLANIDT SET ODEME		  = (case when @kalanAlacak > @odemeTutari then coalesce(@odeme,0) + @odemeTutari else coalesce(@odeme,0) + @kalanAlacak end),
    								 KALAN_ALACAK = (case when @kalanAlacak > @odemeTutari then coalesce(@kalanAlacak,0) - @odemeTutari else (0) end)
    				WHERE TaksitPlaniDT_ID = @xID;
    
    		IF @kalanAlacak >= @odemeTutari
    			SET @odemeTutari = 0
    		ELSE
    		IF @kalanAlacak < @odemeTutari
    			SET @odemeTutari = @odemeTutari - @kalanAlacak
    
    		FETCH NEXT FROM SILINENLER INTO @xID
    	END
    	ELSE
    		FETCH NEXT FROM SILINENLER INTO @xID
    END
    CLOSE SILINENLER
    DEALLOCATE SILINENLER
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$TaksitOdemeleriniDagit.md`</small>
