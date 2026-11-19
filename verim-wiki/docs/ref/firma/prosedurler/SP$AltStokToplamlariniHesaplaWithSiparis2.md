# SP$AltStokToplamlariniHesaplaWithSiparis2

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant mevcutlarını bekleyen siparişler düşülerek satır bazlı hesaplar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenStokKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md) — kolonlar: `AltStokBoyut1_FID, AltStokBoyut2_FID, AltStokSablonu_FID, BIRIMI, BirimTanimDT_FID, BirimTanim_FID, MEVCUT, StokKart_FID`

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, GIRENMIKTAR, StokKart_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID`
- [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) — kolonlar: `AltStokSablonu_ID`
- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, KALAN, REFCARP, StokKart_FID`
- [BIRIMTANIM](../tablolar/BIRIMTANIM.md) — kolonlar: `BirimTanim_ID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, CARPAN`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, BirimTanim_FID, StokKart_ID`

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

???+ note "Sürüm A — Rest·Altın, Sip·V1, Rest·V2, Topt·V8  (hash 592f4edc45)"

    ````sql
    CREATE PROC dbo.[SP$AltStokToplamlariniHesaplaWithSiparis2]
    	(
    	@gelenStokKart_ID	INT
    	)
    AS
    BEGIN
    
    	DECLARE @boyutStokToplami	decimal(18,6),
    			@boyutStokToplamiAtSiparis 	decimal(18,6),
    			@AltStokSablonu_ID	INT,
    			@birimi VARCHAR(10),
    			@birimTanim_FID INT,
    			@birimTanimDT_FID INT,
    			@X0 decimal(18,6);
    
    	SELECT @AltStokSablonu_ID = AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = @gelenStokKart_ID;
    	SELECT     TOP (1) @birimi = dbo.BIRIMTANIMDT.BIRIM, @birimTanim_FID = dbo.STOKKART.BirimTanim_FID, @birimTanimDT_FID = dbo.BIRIMTANIMDT.BirimTanimDT_ID
    		FROM         dbo.BIRIMTANIMDT INNER JOIN
    							  dbo.BIRIMTANIM ON dbo.BIRIMTANIMDT.BirimTanim_FID = dbo.BIRIMTANIM.BirimTanim_ID INNER JOIN
    							  dbo.STOKKART ON dbo.BIRIMTANIM.BirimTanim_ID = dbo.STOKKART.BirimTanim_FID
    		WHERE     (dbo.STOKKART.StokKart_ID = @gelenStokKart_ID) AND (dbo.BIRIMTANIMDT.CARPAN = 1)
    
    	DELETE FROM rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2 WHERE StokKart_FID = @gelenStokKart_ID;
    
    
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
    				SELECT @boyutStokToplami = SUM(COALESCE(GIRENMIKTAR,0)) - SUM(COALESCE(CIKANMIKTAR,0))
    					FROM ALTSTOK
    					WHERE (StokKart_FID = @gelenStokKart_ID ) and (BOYUT1_FID = @xID) AND (BOYUT2_FID = @xID2);
    
    				SELECT @boyutStokToplamiAtSiparis = SUM(COALESCE(KALAN,0)) * REFCARP
    					FROM ALTSTOKSIPARIS
    					WHERE (StokKart_FID = @gelenStokKart_ID ) and (BOYUT1_FID = @xID) AND (BOYUT2_FID = @xID2)
    					GROUP BY REFCARP;
    
    				SET @X0 = COALESCE(@boyutStokToplami,0) - COALESCE(@boyutStokToplamiAtSiparis,0);
    
    				INSERT rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2 ( StokKart_FID, AltStokSablonu_FID, AltStokBoyut1_FID, AltStokBoyut2_FID, MEVCUT, BIRIMI, BirimTanim_FID, BirimTanimDT_FID)
    					VALUES (@gelenStokKart_ID, @AltStokSablonu_ID, @xID, @xID2, @X0, @birimi, @birimTanim_FID, @birimTanimDT_FID)
    
    
    				FETCH NEXT FROM LOOP2 INTO @xID2
    		END
    		CLOSE LOOP2
    		DEALLOCATE LOOP2
    
    		FETCH NEXT FROM LOOP1 INTO @xID
    	END
    	CLOSE LOOP1
    	DEALLOCATE LOOP1
    
    RETURN
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$AltStokToplamlariniHesaplaWithSiparis2.md`</small>
