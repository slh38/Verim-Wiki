# TGR_ALTSTOK_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant hareketinde negatif (geçici) satır ID'lerini gerçek FATURADT/STOKFISIDT ID'lerine çevirir, belge bağlarını doldurur; depo transferinde karşı varyant kaydını oluşturur.

## Trigger bilgisi

- **Tablo:** [ALTSTOK](../tablolar/ALTSTOK.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStokSablonu_FID, AltStokSiparis_FID, BIRIMI, BOYUT1_FID, BOYUT2_FID, BoyutAdresi, CIKANMIKTAR, Depolar_FID, FaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, Irsaliye_FID, KarsiAltStok_FID, LOKASYON, MIKTARI, REFCARP, StokFisiDT_FID, StokFisi_FID, StokKart_FID`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `BIRIMI, Depolar_FID, FaturaDT_ID, Fatura_FID, Irsaliye_FID, LOKASYON, REFCARP, StokKart_FID, TMP_Serino`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `BIRIMI, Depolar_FID, Depolar_FID2, ISLEMKODU, LOKASYON, REFCARP, StokFisiDT_FID, StokFisiDT_ID, StokFisi_FID, StokKart_FID, TMP_Serino`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-04-06 23:29:20 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-03-24 13:34:36 |
| eTic·Adım | eticaret | A | 2026-03-23 15:24:40 |
| eTic·DBMob | eticaret | A | 2026-04-07 09:02:52 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 48d3ac0cac)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- Version	  : v0.03
    -- =============================================
    CREATE TRIGGER [TGR_ALTSTOK_After_Insert]
       ON  dbo.ALTSTOK
       after INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    DECLARE @insertedAltStok_ID			int,
    		@insertedKarsiAltStok_FID	int,
    		@insertedStokFisi_FID		int,
    		@insertedStokFisiDT_FID		int,
    		@insertedStokKart_FID		int,
    		@insertedTMP_ID				int,
    		@insertedIrsaliye_FID		int,
    		@insertedFatura_FID			int,
    		@insertedFaturaDT_FID		int,
    		@insertedAltStokSiparis_FID int,
    		@insertedBoyut1_FID			int,
    		@insertedBoyut2_FID			int,
    		@insertedMiktari			int,
    		@realFaturaDT_FID			int,
    		@realFatura_FID				int,
    		@realIrsaliye_FID			int,
    		@realStokFisi_FID			int,
    		@realStokFisiDT_FID			int,
    		@realStokKart_FID			int,
    		@realDepolar_FID			int,
    		@realDepolar_FID2			int,
    		@realLOKASYON				varchar(20),
    		@realStokKartBIRIMI			varchar(10),
    		@insertedRefCarp			decimal(18,6),
    		@insertedGirenMiktar		decimal(18,6),
    		@insertedCikanMiktar		decimal(18,6),
    		@realIslemKodu				varchar(30),
    		@insertedGC_Tipi			smallint;
    
    SELECT  @insertedAltStok_ID			= COALESCE(AltStok_ID, 0),
    		@insertedKarsiAltStok_FID	= COALESCE(KarsiAltStok_FID, 0),
    		@insertedStokKart_FID		= COALESCE(StokKart_FID, 0),
    		@insertedStokFisi_FID		= COALESCE(StokFisi_FID, 0),
    		@insertedStokFisiDT_FID		= COALESCE(StokFisiDT_FID, 0),
    		@insertedIrsaliye_FID		= COALESCE(Irsaliye_FID, 0),
    		@insertedFatura_FID			= COALESCE(Fatura_FID, 0),
    		@insertedFaturaDT_FID		= COALESCE(FaturaDT_FID, 0),
    		@insertedAltStokSiparis_FID = COALESCE(AltStokSiparis_FID, 0),
    		@insertedBoyut1_FID			= COALESCE(Boyut1_FID, 0),
    		@insertedBoyut2_FID			= COALESCE(Boyut2_FID, 0),
    		@insertedMiktari			= COALESCE(MIKTARI, 0),
    		@insertedRefCarp			= COALESCE(REFCARP, 0),
    		@insertedGirenMiktar		= COALESCE(GIRENMIKTAR, 0),
    		@insertedCikanMiktar		= COALESCE(CIKANMIKTAR,0),
    		@insertedGC_Tipi			= COALESCE(GC_Tipi, 0)
    	FROM inserted
    
    	IF COALESCE(@insertedFaturaDT_FID, 0) < 0
    	BEGIN
    	SELECT	@realFatura_FID		= Fatura_FID,
    			@realFaturaDT_FID	= FaturaDT_ID,
    			@realIrsaliye_FID	= Irsaliye_FID,
    			@realStokKart_FID	= StokKart_FID,
    			@realStokKartBIRIMI	= BIRIMI,
    			@realDepolar_FID	= Depolar_FID,
    			@realLOKASYON		= LOKASYON,
    			@insertedRefCarp	= REFCARP
    		FROM dbo.FATURADT
    		WHERE TMP_Serino = @insertedFaturaDT_FID;
    
    	UPDATE ALTSTOK SET  Fatura_FID		= @realFatura_FID,
    						FaturaDT_FID	= @realFaturaDT_FID,
    						Irsaliye_FID	= @realIrsaliye_FID,
    						StokKart_FID	= @realStokKart_FID,
    						BIRIMI			= @realStokKartBIRIMI,
    						Depolar_FID		= @realDepolar_FID,
    						LOKASYON		= @realLOKASYON,
    						REFCARP			= @insertedRefCarp,
    						GIRENMIKTAR		= (case when (@insertedGC_Tipi = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    						CIKANMIKTAR		= (case when (@insertedGC_Tipi = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end)
    			WHERE (FaturaDT_FID = @insertedFaturaDT_FID) AND (AltStok_ID = @insertedAltStok_ID)
    	END ELSE IF COALESCE(@insertedFaturaDT_FID, 0) > 0
    	BEGIN
    	SELECT	@realFatura_FID		= Fatura_FID,
    			@realFaturaDT_FID	= FaturaDT_ID,
    			@realIrsaliye_FID	= Irsaliye_FID,
    			@realStokKart_FID	= StokKart_FID,
    			@realStokKartBIRIMI	= BIRIMI,
    			@realDepolar_FID	= Depolar_FID,
    			@realLOKASYON		= LOKASYON,
    			@insertedRefCarp	= REFCARP
    		FROM dbo.FATURADT
    		WHERE FaturaDT_ID = @insertedFaturaDT_FID;
    
    	UPDATE ALTSTOK SET  Fatura_FID		= @realFatura_FID,
    						FaturaDT_FID	= @realFaturaDT_FID,
    						Irsaliye_FID	= @realIrsaliye_FID,
    						StokKart_FID	= @realStokKart_FID,
    						BIRIMI			= @realStokKartBIRIMI,
    						Depolar_FID		= @realDepolar_FID,
    						LOKASYON		= @realLOKASYON,
    						REFCARP			= @insertedRefCarp,
    						GIRENMIKTAR		= (case when (@insertedGC_Tipi = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    						CIKANMIKTAR		= (case when (@insertedGC_Tipi = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end)
    			WHERE (FaturaDT_FID = @insertedFaturaDT_FID) AND (AltStok_ID = @insertedAltStok_ID)
    END;
    
    	IF COALESCE(@insertedStokFisiDT_FID, 0) < 0
    	BEGIN
    	SELECT	@realStokFisi_FID	= StokFisi_FID,
    			@realStokFisiDT_FID = StokFisiDT_ID,
    			@realStokKart_FID	= StokKart_FID,
    			@realStokKartBIRIMI	= BIRIMI,
    			@realDepolar_FID	= Depolar_FID,
    			@realDepolar_FID2	= Depolar_FID2,
    			@realLOKASYON		= LOKASYON,
    			@insertedRefCarp	= REFCARP,
    			@realIslemKodu		= ISLEMKODU
    		FROM dbo.STOKFISIDT
    		WHERE TMP_Serino = @insertedStokFisiDT_FID AND COALESCE(StokFisiDT_FID, 0) = 0;
    
    	IF @insertedKarsiAltStok_FID = 0
    	BEGIN
    		UPDATE ALTSTOK SET  StokFisi_FID	= @realStokFisi_FID,
    							StokFisiDT_FID	= @realStokFisiDT_FID,
    							StokKart_FID	= @realStokKart_FID,
    							BIRIMI			= @realStokKartBIRIMI,
    							Depolar_FID		= @realDepolar_FID,
    							LOKASYON		= @realLOKASYON,
    							REFCARP			= @insertedRefCarp,
    							GIRENMIKTAR		= (case when (@insertedGC_Tipi = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    							CIKANMIKTAR		= (case when (@insertedGC_Tipi = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end)
    				WHERE (StokFisiDT_FID = @insertedStokFisiDT_FID) AND (AltStok_ID = @insertedAltStok_ID)
    	END
    	ELSE 	IF @insertedKarsiAltStok_FID <> 0
    	BEGIN
    		UPDATE ALTSTOK SET  StokFisi_FID	= @realStokFisi_FID,
    							StokFisiDT_FID	= @realStokFisiDT_FID,
    							StokKart_FID	= @realStokKart_FID,
    							BIRIMI			= @realStokKartBIRIMI,
    							Depolar_FID		= @realDepolar_FID2,
    							LOKASYON		= @realLOKASYON,
    							REFCARP			= @insertedRefCarp,
    							GIRENMIKTAR		= (case when (@insertedGC_Tipi = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    							CIKANMIKTAR		= (case when (@insertedGC_Tipi = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end)
    				WHERE (StokFisiDT_FID = @insertedStokFisiDT_FID) AND (AltStok_ID = @insertedAltStok_ID)
    	END;
    
    	IF (COALESCE(@insertedKarsiAltStok_FID, 0) = 0) and (@realIslemKodu = 'ST_DepoTransferi')
    	BEGIN
    		INSERT INTO ALTSTOK (KarsiAltStok_FID, BOYUT1_FID, BOYUT2_FID, Fatura_FID, Irsaliye_FID, StokFisi_FID, StokFisiDT_FID, FaturaDT_FID, StokKart_FID, MIKTARI, BIRIMI, Depolar_FID,
    							  LOKASYON, GC_tipi ,AltStokSablonu_FID, AltStokSiparis_FID, REFCARP, BoyutAdresi
    							)
    		SELECT				 AltStok_ID, BOYUT1_FID, BOYUT2_FID, Fatura_FID, Irsaliye_FID, @realStokFisi_FID, @realStokFisiDT_FID, FaturaDT_FID, @realStokKart_FID, MIKTARI, @realStokKartBIRIMI, @realDepolar_FID2,
    							  LOKASYON, 1, AltStokSablonu_FID, AltStokSiparis_FID, @insertedRefCarp, BoyutAdresi
    		FROM inserted
    	END;
    
    END
    ELSE IF COALESCE(@insertedStokFisiDT_FID, 0) > 0
    BEGIN
    	SELECT	@realStokFisi_FID	= StokFisi_FID,
    			@realStokFisiDT_FID = StokFisiDT_ID,
    			@realStokKart_FID	= StokKart_FID,
    			@realStokKartBIRIMI	= BIRIMI,
    			@realDepolar_FID	= Depolar_FID,
    			@realDepolar_FID2	= Depolar_FID2,
    			@realLOKASYON		= LOKASYON,
    			@insertedRefCarp	= REFCARP,
    			@realIslemKodu		= ISLEMKODU
    		FROM dbo.STOKFISIDT
    		WHERE StokFisiDT_ID = @insertedStokFisiDT_FID AND COALESCE(StokFisiDT_FID, 0) = 0;
    
    	IF @insertedKarsiAltStok_FID = 0
    	BEGIN
    		UPDATE ALTSTOK SET  StokFisi_FID	= @realStokFisi_FID,
    							StokFisiDT_FID	= @realStokFisiDT_FID,
    							StokKart_FID	= @realStokKart_FID,
    							BIRIMI			= @realStokKartBIRIMI,
    							Depolar_FID		= @realDepolar_FID,
    							LOKASYON		= @realLOKASYON,
    							REFCARP			= @insertedRefCarp,
    							GIRENMIKTAR		= (case when (@insertedGC_Tipi = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    							CIKANMIKTAR		= (case when (@insertedGC_Tipi = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end)
    				WHERE (StokFisiDT_FID = @insertedStokFisiDT_FID) AND (AltStok_ID = @insertedAltStok_ID)
    	END
    	ELSE 	IF @insertedKarsiAltStok_FID <> 0
    	BEGIN
    		UPDATE ALTSTOK SET  StokFisi_FID	= @realStokFisi_FID,
    							StokFisiDT_FID	= @realStokFisiDT_FID,
    							StokKart_FID	= @realStokKart_FID,
    							BIRIMI			= @realStokKartBIRIMI,
    							Depolar_FID		= @realDepolar_FID2,
    							LOKASYON		= @realLOKASYON,
    							REFCARP			= @insertedRefCarp,
    							GIRENMIKTAR		= (case when (@insertedGC_Tipi = 1) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end),
    							CIKANMIKTAR		= (case when (@insertedGC_Tipi = 2) then coalesce(@insertedMiktari,(0))*coalesce(@insertedRefCarp,(0)) else NULL end)
    				WHERE (StokFisiDT_FID = @insertedStokFisiDT_FID) AND (AltStok_ID = @insertedAltStok_ID)
    	END;
    
    	IF (COALESCE(@insertedKarsiAltStok_FID, 0) = 0) and (@realIslemKodu = 'ST_DepoTransferi')
    	BEGIN
    		INSERT INTO ALTSTOK (KarsiAltStok_FID, BOYUT1_FID, BOYUT2_FID, Fatura_FID, Irsaliye_FID, StokFisi_FID, StokFisiDT_FID, FaturaDT_FID, StokKart_FID, MIKTARI, BIRIMI, Depolar_FID,
    							  LOKASYON, GC_tipi ,AltStokSablonu_FID, AltStokSiparis_FID, REFCARP, BoyutAdresi
    							)
    		SELECT				 AltStok_ID, BOYUT1_FID, BOYUT2_FID, Fatura_FID, Irsaliye_FID, @realStokFisi_FID, @realStokFisiDT_FID, FaturaDT_FID, @realStokKart_FID, MIKTARI, @realStokKartBIRIMI, @realDepolar_FID2,
    							  LOKASYON, 1, AltStokSablonu_FID, AltStokSiparis_FID, @insertedRefCarp, BoyutAdresi
    		FROM inserted
    	END;
    
    END;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ALTSTOK_After_Insert.md`</small>
