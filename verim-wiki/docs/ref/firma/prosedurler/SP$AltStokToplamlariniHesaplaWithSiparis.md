# SP$AltStokToplamlariniHesaplaWithSiparis

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant mevcut matrisini bekleyen siparişler düşülerek hesaplar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenStokKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS.md) — kolonlar: `AltStokBoyut1_FID, AltStokBoyut2_FID, AltStokSablonu_FID, AnaBirim, StokKart_FID, Y01, Y02, Y03, Y04, Y05, Y06, Y07, Y08, Y09, Y10, Y11, Y12, Y13, Y14, Y15, Y16, Y17, Y18, Y19, Y20`

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, GIRENMIKTAR, StokKart_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID`
- [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) — kolonlar: `AltStokSablonu_ID`
- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, KALAN, REFCARP, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, BIRIMA, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[TGR_ALTSTOKURETIM_After_Insert](../triggerlar/TGR_ALTSTOKURETIM_After_Insert.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | A | 2020-08-21 13:36:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — Rest·Altın, Sip·V1, Rest·V2, Topt·V8  (hash 573f07c63c)"

    ````sql
    CREATE PROC dbo.[SP$AltStokToplamlariniHesaplaWithSiparis]
    	(
    	@gelenStokKart_ID	INT
    	)
    AS
    BEGIN
    
    	DECLARE @boyutStokToplami	decimal(18,6),
    			@boyutStokToplamiAtSiparis 	decimal(18,6),
    			@AltStokSablonu_ID	INT,
    			@anaBirim	varchar(10),
    			@X0 decimal(18,6),
    			@X1 decimal(18,6),
    			@X2 decimal(18,6),
    			@X3 decimal(18,6),
    			@X4 decimal(18,6),
    			@X5 decimal(18,6),
    			@X6 decimal(18,6),
    			@X7 decimal(18,6),
    			@X8 decimal(18,6),
    			@X9 decimal(18,6),
    			@X10 decimal(18,6),
    			@X11 decimal(18,6),
    			@X12 decimal(18,6),
    			@X13 decimal(18,6),
    			@X14 decimal(18,6),
    			@X15 decimal(18,6),
    			@X16 decimal(18,6),
    			@X17 decimal(18,6),
    			@X18 decimal(18,6),
    			@X19 decimal(18,6),
    			@sayac SMALLINT;
    
    	SELECT @AltStokSablonu_ID = AltStokSablonu_FID, @anaBirim = BIRIMA FROM STOKKART WHERE StokKart_ID = @gelenStokKart_ID;
    
    	SET @sayac = 0;
    
    	DELETE FROM rpr_ALTSTOKTOPLAMLARIWITHSIPARIS WHERE StokKart_FID = @gelenStokKart_ID;
    
    
    	DECLARE @xID INT
    	DECLARE LOOP1 CURSOR FOR SELECT DISTINCT dbo.ALTSTOKBOYUT1.AltStokBoyut1_ID
    									FROM         dbo.ALTSTOKBOYUT1 INNER JOIN
    														  dbo.ALTSTOKSABLONU ON dbo.ALTSTOKBOYUT1.AltStokSablonu_FID = dbo.ALTSTOKSABLONU.AltStokSablonu_ID INNER JOIN
    														  dbo.STOKKART ON dbo.ALTSTOKSABLONU.AltStokSablonu_ID = dbo.STOKKART.AltStokSablonu_FID
    									WHERE     (dbo.ALTSTOKSABLONU.AltStokSablonu_ID = @AltStokSablonu_ID)
    	OPEN LOOP1
    	FETCH NEXT FROM LOOP1 INTO @xID
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    
    		DECLARE @xID2 INT
    		DECLARE LOOP2 CURSOR FOR SELECT DISTINCT dbo.ALTSTOKBOYUT2.AltStokBoyut2_ID
    									FROM         dbo.ALTSTOKBOYUT2 INNER JOIN
    														  dbo.ALTSTOKSABLONU ON dbo.ALTSTOKBOYUT2.AltStokSablonu_FID = dbo.ALTSTOKSABLONU.AltStokSablonu_ID INNER JOIN
    														  dbo.STOKKART ON dbo.ALTSTOKSABLONU.AltStokSablonu_ID = dbo.STOKKART.AltStokSablonu_FID
    									WHERE     (dbo.ALTSTOKSABLONU.AltStokSablonu_ID = @AltStokSablonu_ID)
    		OPEN LOOP2
    		FETCH NEXT FROM LOOP2 INTO @xID2
    		WHILE @@FETCH_STATUS <> -1
    		BEGIN
    				SELECT  @boyutStokToplami = ( SUM(COALESCE(GIRENMIKTAR,0)) - SUM(COALESCE(CIKANMIKTAR,0)) )
    					FROM ALTSTOK
    					WHERE (StokKart_FID = @gelenStokKart_ID) and (BOYUT1_FID = @xID) AND (BOYUT2_FID = @xID2);
    
    				SELECT @boyutStokToplamiAtSiparis = SUM(COALESCE(KALAN,0)) * REFCARP
    					FROM ALTSTOKSIPARIS
    					WHERE (StokKart_FID = @gelenStokKart_ID ) and (BOYUT1_FID = @xID) AND (BOYUT2_FID = @xID2)
    					GROUP BY REFCARP;
    
    
    				IF(@sayac = 0)
    					SET @X0 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 1)
    					SET @X1 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 2)
    					SET @X2 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 3)
    					SET @X3 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 4)
    					SET @X4 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 5)
    					SET @X5 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 6)
    					SET @X6 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 7)
    					SET @X7 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 8)
    					SET @X8 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 9)
    					SET @X9 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 10)
    					SET @X10 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 11)
    					SET @X11 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 12)
    					SET @X12 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 13)
    					SET @X13 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 14)
    					SET @X14 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 15)
    					SET @X15 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 16)
    					SET @X16 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 17)
    					SET @X17 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 18)
    					SET @X18 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    				else IF(@sayac = 19)
    					SET @X19 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    
    				SET @sayac = @sayac + 1;
    				FETCH NEXT FROM LOOP2 INTO @xID2
    		END
    		CLOSE LOOP2
    		DEALLOCATE LOOP2
    		SET @sayac = 0;
    
    		INSERT rpr_ALTSTOKTOPLAMLARIWITHSIPARIS ( AltStokSablonu_FID, AltStokBoyut1_FID, AltStokBoyut2_FID, StokKart_FID, AnaBirim, Y01, Y02, Y03, Y04, Y05, Y06, Y07, Y08, Y09, Y10, Y11, Y12, Y13, Y14, Y15, Y16, Y17, Y18, Y19, Y20)
    				VALUES (@AltStokSablonu_ID, @xID, @xID2, @gelenStokKart_ID, @anaBirim, @X0, @X1, @X2, @X3, @X4, @X5, @X6, @X7, @X8, @X9, @X10, @X11, @X12, @X13, @X14, @X15, @X16, @X17, @X18, @X19)
    
    		FETCH NEXT FROM LOOP1 INTO @xID
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    RETURN
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$AltStokToplamlariniHesaplaWithSiparis.md`</small>
