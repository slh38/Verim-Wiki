# SP$TaksitTahsilatlariniDagit

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bir carinin taksit tahsilatlarını vadeye göre açık taksit satırlarına dağıtır (eski yöntem).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariKart_ID` | int |  |
| 2 | `@tahsilTutari` | decimal(18,6) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `KALAN_BORC, TAHSILAT`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 1f4b06ad0e)"

    ````sql
    
    CREATE PROC [SP$TaksitTahsilatlariniDagit]
    (
    	@cariKart_ID	int,
    	@tahsilTutari	DECIMAL(18,6)
    )
    AS
    BEGIN
    
    DECLARE @xID			int,
    		@tutar_b		DECIMAL(18,6),
    		@kalanBorc		DECIMAL(18,6),
    		@fiseAitToplam	DECIMAL(18,6),
    		@toplamTahsil	DECIMAL(18,6),
    		@tahsilat		DECIMAL(18,6);
    
    if @tahsilTutari < 0
    	DECLARE SILINENLER CURSOR FOR SELECT TaksitPlaniDT_ID FROM TAKSITPLANIDT WHERE (CariKart_FID = @cariKart_ID) and ISLEMKODU = 'TK_TaksitliSatis' and (coalesce(TOPLAMTAHSIL,0) <> 0) order by TaksitPlaniDT_ID, TaksitPlani_FID, VADE DESC
    else
    	DECLARE SILINENLER CURSOR FOR SELECT TaksitPlaniDT_ID FROM TAKSITPLANIDT WHERE (CariKart_FID = @cariKart_ID) and ISLEMKODU = 'TK_TaksitliSatis' and (coalesce(KALAN_BORC,0) <> 0) order by VADE ASC
    OPEN SILINENLER
    FETCH NEXT FROM SILINENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	SELECT	@tutar_b		= COALESCE(TUTAR_B, 0),
    			@kalanBorc		= COALESCE(KALAN_BORC, 0),
    			@fiseAitToplam	= COALESCE(FISEAITTOPLAM, 0),
    			@toplamTahsil	= COALESCE(TOPLAMTAHSIL, 0),
    			@tahsilat		= COALESCE(TAHSILAT, 0)
    		FROM TAKSITPLANIDT WHERE TaksitPlaniDT_ID = @xID;
    
    	IF (@tahsilTutari < 0)
    	BEGIN
    		UPDATE TAKSITPLANIDT SET   TAHSILAT = (case when ABS(@tahsilTutari) >= @tahsilat then coalesce(@tahsilat,0) - coalesce(@tahsilat,0) else coalesce(@tahsilat,0) - ABS(@tahsilTutari) end),
    								 KALAN_BORC = (case when ABS(@tahsilTutari) >= @tahsilat then coalesce(@kalanBorc,0) + coalesce(@tahsilat,0) else coalesce(@kalanBorc,0) + ABS(@tahsilTutari) end)
    				WHERE TaksitPlaniDT_ID = @xID;
    
    		IF ABS(@tahsilTutari) > @tahsilat
    			SET @tahsilTutari = @tahsilTutari + @tahsilat
    		ELSE
    		IF ABS(@tahsilTutari) <= @tahsilat
    			SET @tahsilTutari = 0
    
    		FETCH NEXT FROM SILINENLER INTO @xID
    	END
    	ELSE IF (@tahsilTutari <> 0)
    	BEGIN
    		UPDATE TAKSITPLANIDT SET TAHSILAT = (case when @kalanBorc > @tahsilTutari then coalesce(@tahsilat,0) + @tahsilTutari else coalesce(@tahsilat,0) + @kalanBorc end),
    								 KALAN_BORC = (case when @kalanBorc > @tahsilTutari then coalesce(@kalanBorc,0) - @tahsilTutari else (0) end)
    				WHERE TaksitPlaniDT_ID = @xID;
    
    		IF @tahsilTutari <= @kalanBorc
    			SET @tahsilTutari = 0
    		ELSE
    		IF @tahsilTutari > @kalanBorc
    			SET @tahsilTutari = @tahsilTutari - @kalanBorc
    
    		IF @tahsilTutari = 0
    			break;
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
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$TaksitTahsilatlariniDagit.md`</small>
