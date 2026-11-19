# FN$AltStokToplamlariniGetir

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun varyant mevcutlarını (isteğe göre depo ve bekleyen sipariş düşülerek) matris olarak döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenStokKart_ID` | int |  |
| 2 | `@gelenDepolar_FID` | int |  |
| 3 | `@bekleyensiparisdus` | bit |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Boyut_1` | int | ✓ |  |
| 2 | `Y01` | decimal(18,6) | ✓ |  |
| 3 | `Y02` | decimal(18,6) | ✓ |  |
| 4 | `Y03` | decimal(18,6) | ✓ |  |
| 5 | `Y04` | decimal(18,6) | ✓ |  |
| 6 | `Y05` | decimal(18,6) | ✓ |  |
| 7 | `Y06` | decimal(18,6) | ✓ |  |
| 8 | `Y07` | decimal(18,6) | ✓ |  |
| 9 | `Y08` | decimal(18,6) | ✓ |  |
| 10 | `Y09` | decimal(18,6) | ✓ |  |
| 11 | `Y10` | decimal(18,6) | ✓ |  |
| 12 | `Y11` | decimal(18,6) | ✓ |  |
| 13 | `Y12` | decimal(18,6) | ✓ |  |
| 14 | `Y13` | decimal(18,6) | ✓ |  |
| 15 | `Y14` | decimal(18,6) | ✓ |  |
| 16 | `Y15` | decimal(18,6) | ✓ |  |
| 17 | `Y16` | decimal(18,6) | ✓ |  |
| 18 | `Y17` | decimal(18,6) | ✓ |  |
| 19 | `Y18` | decimal(18,6) | ✓ |  |
| 20 | `Y19` | decimal(18,6) | ✓ |  |
| 21 | `Y20` | decimal(18,6) | ✓ |  |
| 22 | `Y21` | decimal(18,6) | ✓ |  |
| 23 | `Y22` | decimal(18,6) | ✓ |  |
| 24 | `Y23` | decimal(18,6) | ✓ |  |
| 25 | `Y24` | decimal(18,6) | ✓ |  |
| 26 | `Y25` | decimal(18,6) | ✓ |  |
| 27 | `Y26` | decimal(18,6) | ✓ |  |
| 28 | `Y27` | decimal(18,6) | ✓ |  |
| 29 | `Y28` | decimal(18,6) | ✓ |  |
| 30 | `Y29` | decimal(18,6) | ✓ |  |
| 31 | `Y30` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID`
- [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) — kolonlar: `AltStokSablonu_ID`
- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, KALAN, SiparisDT_FID, StokKart_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, ISLEMKODU, SiparisDT_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | A | 2026-10-05 18:20:10 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-10-05 18:23:39 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | B | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Elitra, Ürt·Brango  (hash 22a457b318)"

    ````sql
    
    CREATE FUNCTION [dbo].[FN$AltStokToplamlariniGetir]
    	(
    	@gelenStokKart_ID	INT,
    	@gelenDepolar_FID	INT,
    	@bekleyensiparisdus bit
    	)
    RETURNS  @table_variable TABLE (Boyut_1 int,Y01 decimal(18,6) NULL, Y02 decimal(18,6) NULL, Y03 decimal(18,6) NULL, Y04 decimal(18,6) NULL, Y05 decimal(18,6) NULL, Y06 decimal(18,6) NULL, Y07 decimal(18,6) NULL, Y08 decimal(18,6) NULL, Y09 decimal(18,6) NULL, Y10 decimal(18,6) NULL,
    								Y11 decimal(18,6) NULL, Y12 decimal(18,6) NULL, Y13 decimal(18,6) NULL, Y14 decimal(18,6) NULL, Y15 decimal(18,6) NULL, Y16 decimal(18,6) NULL, Y17 decimal(18,6) NULL, Y18 decimal(18,6) NULL, Y19 decimal(18,6) NULL, Y20 decimal(18,6) NULL,
    								Y21 decimal(18,6) NULL, Y22 decimal(18,6) NULL, Y23 decimal(18,6) NULL, Y24 decimal(18,6) NULL, Y25 decimal(18,6) NULL, Y26 decimal(18,6) NULL, Y27 decimal(18,6) NULL, Y28 decimal(18,6) NULL, Y29 decimal(18,6) NULL, Y30 decimal(18,6) NULL  )
    with execute as caller
    AS
    BEGIN
    
    	DECLARE @boyutStokToplami	decimal(18,6),
    			@AltStokSablonu_ID	INT,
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
    			@X20 decimal(18,6),
    			@X21 decimal(18,6),
    			@X22 decimal(18,6),
    			@X23 decimal(18,6),
    			@X24 decimal(18,6),
    			@X25 decimal(18,6),
    			@X26 decimal(18,6),
    			@X27 decimal(18,6),
    			@X28 decimal(18,6),
    			@X29 decimal(18,6),
    			@sayac SMALLINT;
    
    	SELECT @AltStokSablonu_ID = AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = @gelenStokKart_ID;
    
    	SET @sayac = 0;
    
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
    				IF (COALESCE(@gelenDepolar_FID, 0) = 0)
    						SELECT @boyutStokToplami = COALESCE(SUM(GIRENMIKTAR),0) - COALESCE(SUM(CIKANMIKTAR),0)
    						FROM ALTSTOK
    						WHERE (StokKart_FID = @gelenStokKart_ID ) and (BOYUT1_FID = @xID) AND (BOYUT2_FID = @xID2);
    				ELSE
    						SELECT @boyutStokToplami = COALESCE(SUM(GIRENMIKTAR),0) - COALESCE(SUM(CIKANMIKTAR),0)
    						FROM ALTSTOK
    						WHERE (StokKart_FID = @gelenStokKart_ID ) and (BOYUT1_FID = @xID) AND (BOYUT2_FID = @xID2) AND (Depolar_FID = @gelenDepolar_FID);
    
    				if Coalesce(@bekleyensiparisdus,0) = 1
    					SELECT @boyutStokToplami = @boyutStokToplami - COALESCE(SUM(ALTSTOKSIPARIS.KALAN),0)
    					FROM ALTSTOKSIPARIS
    					INNER JOIN SIPARISDT sp on sp.SiparisDT_ID = ALTSTOKSIPARIS.SiparisDT_FID
    					WHERE sp.DURUMKODU <> 'SP_Karsilandi' and sp.DURUMKODU <> 'SP_Tamamlandi' and sp.DURUMKODU <> 'SP_IptalEdildi' and sp.DURUMKODU <> 'SP_OnayBekliyor'
    					and sp.ISLEMKODU = 'SP_AlinanSiparis'
    					and (ALTSTOKSIPARIS.StokKart_FID = @gelenStokKart_ID ) and (BOYUT1_FID = @xID) AND (BOYUT2_FID = @xID2);
    
    				IF(@sayac = 0)
    					SET @X0 = @boyutStokToplami;
    				else IF(@sayac = 1)
    					SET @X1 = @boyutStokToplami;
    				else IF(@sayac = 2)
    					SET @X2 = @boyutStokToplami;
    				else IF(@sayac = 3)
    					SET @X3 = @boyutStokToplami;
    				else IF(@sayac = 4)
    					SET @X4 = @boyutStokToplami;
    				else IF(@sayac = 5)
    					SET @X5 = @boyutStokToplami;
    				else IF(@sayac = 6)
    					SET @X6 = @boyutStokToplami;
    				else IF(@sayac = 7)
    					SET @X7 = @boyutStokToplami;
    				else IF(@sayac = 8)
    					SET @X8 = @boyutStokToplami;
    				else IF(@sayac = 9)
    					SET @X9 = @boyutStokToplami;
    				else IF(@sayac = 10)
    					SET @X10 = @boyutStokToplami;
    				else IF(@sayac = 11)
    					SET @X11 = @boyutStokToplami;
    				else IF(@sayac = 12)
    					SET @X12 = @boyutStokToplami;
    				else IF(@sayac = 13)
    					SET @X13 = @boyutStokToplami;
    				else IF(@sayac = 14)
    					SET @X14 = @boyutStokToplami;
    				else IF(@sayac = 15)
    					SET @X15 = @boyutStokToplami;
    				else IF(@sayac = 16)
    					SET @X16 = @boyutStokToplami;
    				else IF(@sayac = 17)
    					SET @X17 = @boyutStokToplami;
    				else IF(@sayac = 18)
    					SET @X18 = @boyutStokToplami;
    				else IF(@sayac = 19)
    					SET @X19 = @boyutStokToplami;
    				else IF(@sayac = 20)
    					SET @X20 = @boyutStokToplami;
    				else IF(@sayac = 21)
    					SET @X21 = @boyutStokToplami;
    				else IF(@sayac = 22)
    					SET @X22 = @boyutStokToplami;
    				else IF(@sayac = 23)
    					SET @X23 = @boyutStokToplami;
    				else IF(@sayac = 24)
    					SET @X24 = @boyutStokToplami;
    				else IF(@sayac = 25)
    					SET @X25 = @boyutStokToplami;
    				else IF(@sayac = 26)
    					SET @X26 = @boyutStokToplami;
    				else IF(@sayac = 27)
    					SET @X27 = @boyutStokToplami;
    				else IF(@sayac = 28)
    					SET @X28 = @boyutStokToplami;
    				else IF(@sayac = 29)
    					SET @X29 = @boyutStokToplami;
    
    				SET @sayac = @sayac + 1;
    				FETCH NEXT FROM LOOP2 INTO @xID2
    		END
    		CLOSE LOOP2
    		DEALLOCATE LOOP2
    		SET @sayac = 0;
    
    		INSERT INTO @table_variable (Boyut_1, Y01, Y02, Y03, Y04, Y05, Y06, Y07, Y08, Y09, Y10, Y11, Y12, Y13, Y14, Y15, Y16, Y17, Y18, Y19, Y20, Y21, Y22, Y23, Y24, Y25, Y26, Y27, Y28, Y29, Y30 )
    				VALUES (@xID, @X0, @X1, @X2, @X3, @X4, @X5, @X6, @X7,	@X8, @X9, @X10, @X11, @X12, @X13, @X14, @X15, @X16, @X17, @X18, @X19, @X20, @X21, @X22, @X23, @X24, @X25, @X26, @X27, @X28, @X29)
    
    		FETCH NEXT FROM LOOP1 INTO @xID
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    RETURN
    END
    ````

??? note "Sürüm B — eTic·DBMob, Ürt·Zelmira  (hash 1d51f6aaef)"

    ````sql
    
    CREATE FUNCTION dbo.[FN$AltStokToplamlariniGetir]
    	(
    	@gelenStokKart_ID	INT,
    	@gelenDepolar_FID	INT
    	)
    RETURNS  @table_variable TABLE (Boyut_1 int,Y01 decimal(18,6) NULL, Y02 decimal(18,6) NULL, Y03 decimal(18,6) NULL, Y04 decimal(18,6) NULL, Y05 decimal(18,6) NULL, Y06 decimal(18,6) NULL, Y07 decimal(18,6) NULL, Y08 decimal(18,6) NULL, Y09 decimal(18,6) NULL, Y10 decimal(18,6) NULL,
    								Y11 decimal(18,6) NULL, Y12 decimal(18,6) NULL, Y13 decimal(18,6) NULL, Y14 decimal(18,6) NULL, Y15 decimal(18,6) NULL, Y16 decimal(18,6) NULL, Y17 decimal(18,6) NULL, Y18 decimal(18,6) NULL, Y19 decimal(18,6) NULL, Y20 decimal(18,6) NULL,
    								Y21 decimal(18,6) NULL, Y22 decimal(18,6) NULL, Y23 decimal(18,6) NULL, Y24 decimal(18,6) NULL, Y25 decimal(18,6) NULL, Y26 decimal(18,6) NULL, Y27 decimal(18,6) NULL, Y28 decimal(18,6) NULL, Y29 decimal(18,6) NULL, Y30 decimal(18,6) NULL  )
    with execute as caller
    AS
    BEGIN
    
    	DECLARE @boyutStokToplami	decimal(18,6),
    			@AltStokSablonu_ID	INT,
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
    			@X20 decimal(18,6),
    			@X21 decimal(18,6),
    			@X22 decimal(18,6),
    			@X23 decimal(18,6),
    			@X24 decimal(18,6),
    			@X25 decimal(18,6),
    			@X26 decimal(18,6),
    			@X27 decimal(18,6),
    			@X28 decimal(18,6),
    			@X29 decimal(18,6),
    			@sayac SMALLINT;
    
    	SELECT @AltStokSablonu_ID = AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = @gelenStokKart_ID;
    
    	SET @sayac = 0;
    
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
    				IF (COALESCE(@gelenDepolar_FID, 0) = 0)
    					SELECT @boyutStokToplami = COALESCE(SUM(GIRENMIKTAR),0) - COALESCE(SUM(CIKANMIKTAR),0)
    						FROM ALTSTOK
    						WHERE (StokKart_FID = @gelenStokKart_ID ) and (BOYUT1_FID = @xID) AND (BOYUT2_FID = @xID2);
    				ELSE
    					SELECT @boyutStokToplami = COALESCE(SUM(GIRENMIKTAR),0) - COALESCE(SUM(CIKANMIKTAR),0)
    						FROM ALTSTOK
    						WHERE (StokKart_FID = @gelenStokKart_ID ) and (BOYUT1_FID = @xID) AND (BOYUT2_FID = @xID2) AND (Depolar_FID = @gelenDepolar_FID);
    
    				IF(@sayac = 0)
    					SET @X0 = @boyutStokToplami;
    				else IF(@sayac = 1)
    					SET @X1 = @boyutStokToplami;
    				else IF(@sayac = 2)
    					SET @X2 = @boyutStokToplami;
    				else IF(@sayac = 3)
    					SET @X3 = @boyutStokToplami;
    				else IF(@sayac = 4)
    					SET @X4 = @boyutStokToplami;
    				else IF(@sayac = 5)
    					SET @X5 = @boyutStokToplami;
    				else IF(@sayac = 6)
    					SET @X6 = @boyutStokToplami;
    				else IF(@sayac = 7)
    					SET @X7 = @boyutStokToplami;
    				else IF(@sayac = 8)
    					SET @X8 = @boyutStokToplami;
    				else IF(@sayac = 9)
    					SET @X9 = @boyutStokToplami;
    				else IF(@sayac = 10)
    					SET @X10 = @boyutStokToplami;
    				else IF(@sayac = 11)
    					SET @X11 = @boyutStokToplami;
    				else IF(@sayac = 12)
    					SET @X12 = @boyutStokToplami;
    				else IF(@sayac = 13)
    					SET @X13 = @boyutStokToplami;
    				else IF(@sayac = 14)
    					SET @X14 = @boyutStokToplami;
    				else IF(@sayac = 15)
    					SET @X15 = @boyutStokToplami;
    				else IF(@sayac = 16)
    					SET @X16 = @boyutStokToplami;
    				else IF(@sayac = 17)
    					SET @X17 = @boyutStokToplami;
    				else IF(@sayac = 18)
    					SET @X18 = @boyutStokToplami;
    				else IF(@sayac = 19)
    					SET @X19 = @boyutStokToplami;
    				else IF(@sayac = 20)
    					SET @X20 = @boyutStokToplami;
    				else IF(@sayac = 21)
    					SET @X21 = @boyutStokToplami;
    				else IF(@sayac = 22)
    					SET @X22 = @boyutStokToplami;
    				else IF(@sayac = 23)
    					SET @X23 = @boyutStokToplami;
    				else IF(@sayac = 24)
    					SET @X24 = @boyutStokToplami;
    				else IF(@sayac = 25)
    					SET @X25 = @boyutStokToplami;
    				else IF(@sayac = 26)
    					SET @X26 = @boyutStokToplami;
    				else IF(@sayac = 27)
    					SET @X27 = @boyutStokToplami;
    				else IF(@sayac = 28)
    					SET @X28 = @boyutStokToplami;
    				else IF(@sayac = 29)
    					SET @X29 = @boyutStokToplami;
    
    				SET @sayac = @sayac + 1;
    				FETCH NEXT FROM LOOP2 INTO @xID2
    		END
    		CLOSE LOOP2
    		DEALLOCATE LOOP2
    		SET @sayac = 0;
    
    		INSERT INTO @table_variable (Boyut_1, Y01, Y02, Y03, Y04, Y05, Y06, Y07, Y08, Y09, Y10, Y11, Y12, Y13, Y14, Y15, Y16, Y17, Y18, Y19, Y20, Y21, Y22, Y23, Y24, Y25, Y26, Y27, Y28, Y29, Y30 )
    				VALUES (@xID, @X0, @X1, @X2, @X3, @X4, @X5, @X6, @X7,	@X8, @X9, @X10, @X11, @X12, @X13, @X14, @X15, @X16, @X17, @X18, @X19, @X20, @X21, @X22, @X23, @X24, @X25, @X26, @X27, @X28, @X29)
    
    		FETCH NEXT FROM LOOP1 INTO @xID
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$AltStokToplamlariniGetir.md`</small>
