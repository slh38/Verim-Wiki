# TGR_SERIHRKT_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Seri hareketinin geçici ID'lerini çözer; aynı seri no'nun önceki hareketlerini MUDAHALE='H' ile silinemez yapar; SERILER'e son durumu, depoyu, lokasyonu ve ilk giriş belgesini yazar.

## Trigger bilgisi

- **Tablo:** [SERIHRKT](../tablolar/SERIHRKT.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SERIHRKT](../tablolar/SERIHRKT.md) — kolonlar: `Depolar_FID, FaturaDT_FID, Fatura_FID, ISLEMKODU, Irsaliye_FID, LOKASYON, MUDAHALE, StokFisiDT_FID, StokFisi_FID`
- [SERILER](../tablolar/SERILER.md) — kolonlar: `DURUM, Depolar_FID, GirisFaturaDT_FID, GirisStokFisiDT_FID, LOKASYON, SonSeriHareket_FID`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Depolar_FID, FaturaDT_ID, Fatura_FID, ISLEMKODU, Irsaliye_FID, LOKASYON, TMP_Serino`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `Depolar_FID, ISLEMKODU, LOKASYON, StokFisiDT_ID, StokFisi_FID, TMP_Serino`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 531084c33a)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [TGR_SERIHRKT_After_Insert]
       ON  dbo.SERIHRKT
       After INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @InsertedSeriHareket_ID int,
    		@InsertedSeriler_FID	int,
    		@insertedStokKart_FID	int,
    		@insertedStokFisi_FID	int,
    		@insertedStokFisiDT_FID int,
    		@insertedTMP_ID			int,
    		@insertedIrsaliye_FID	int,
    		@insertedFatura_FID		int,
    		@insertedFaturaDT_FID	int,
    		@realFaturaDT_FID		int,
    		@realFatura_FID			int,
    		@realIrsaliye_FID		int,
    		@realStokFisi_FID		int,
    		@realStokFisiDT_FID		int,
    		@realDepolar_FID		int,
    		@realLOKASYON			varchar(20),
    		@InsertedDURUMU			varchar(5),
    		@realIslemKodu			varchar(25)
    
    SELECT  @InsertedSeriHareket_ID = SeriHareket_ID,
    		@InsertedSeriler_FID	= Seriler_FID,
    		@InsertedDURUMU			= DURUMU,
    		@insertedStokKart_FID	= StokKart_FID,
    		@insertedIrsaliye_FID	= Irsaliye_FID,
    		@insertedFatura_FID		= Fatura_FID,
    		@insertedFaturaDT_FID	= FaturaDT_FID,
    		@insertedStokFisi_FID	= StokFisi_FID,
    		@insertedStokFisiDT_FID = StokFisiDT_FID
    	FROM INSERTED
    
    IF COALESCE(@insertedFaturaDT_FID, 0) < 0
    BEGIN
    	SELECT	@realFatura_FID		= Fatura_FID,
    			@realFaturaDT_FID	= FaturaDT_ID,
    			@realIrsaliye_FID	= Irsaliye_FID,
    			@realIslemKodu		= ISLEMKODU,
    			@realDepolar_FID	= Depolar_FID,
    			@realLOKASYON		= LOKASYON
    		FROM dbo.FATURADT
    		WHERE TMP_Serino = @insertedFaturaDT_FID;
    
    	UPDATE SERIHRKT SET Fatura_FID		= @realFatura_FID,
    						FaturaDT_FID	= @realFaturaDT_FID,
    						Irsaliye_FID	= @realIrsaliye_FID,
    						ISLEMKODU		= @realIslemKodu,
    						Depolar_FID		= @realDepolar_FID,
    						LOKASYON		= @realLOKASYON
    			WHERE (FaturaDT_FID = @insertedFaturaDT_FID) AND (SeriHareket_ID = @InsertedSeriHareket_ID)
    END
    ELSE IF COALESCE(@insertedFaturaDT_FID, 0) > 0
    BEGIN
    	SELECT	@realFatura_FID		= Fatura_FID,
    			@realFaturaDT_FID	= FaturaDT_ID,
    			@realIrsaliye_FID	= Irsaliye_FID,
    			@realIslemKodu		= ISLEMKODU,
    			@realDepolar_FID	= Depolar_FID,
    			@realLOKASYON		= LOKASYON
    		FROM dbo.FATURADT
    		WHERE FaturaDT_ID = @insertedFaturaDT_FID;
    
    	UPDATE SERIHRKT SET Fatura_FID		= @realFatura_FID,
    						FaturaDT_FID	= @realFaturaDT_FID,
    						Irsaliye_FID	= @realIrsaliye_FID,
    						ISLEMKODU		= @realIslemKodu,
    						Depolar_FID		= @realDepolar_FID,
    						LOKASYON		= @realLOKASYON
    			WHERE (FaturaDT_FID = @insertedFaturaDT_FID) AND (SeriHareket_ID = @InsertedSeriHareket_ID)
    END
    ELSE IF COALESCE(@insertedStokFisiDT_FID, 0) < 0
    BEGIN
    	SELECT	@realStokFisi_FID	= StokFisi_FID,
    			@realStokFisiDT_FID = StokFisiDT_ID,
    			@realIslemKodu		= ISLEMKODU,
    			@realDepolar_FID	= Depolar_FID,
    			@realLOKASYON		= LOKASYON
    		FROM dbo.STOKFISIDT
    		WHERE TMP_Serino = @insertedStokFisiDT_FID;
    
    	UPDATE SERIHRKT SET StokFisi_FID	= @realStokFisi_FID,
    						StokFisiDT_FID	= @realStokFisiDT_FID,
    						ISLEMKODU		= @realIslemKodu,
    						Depolar_FID		= @realDepolar_FID,
    						LOKASYON		= @realLOKASYON
    			WHERE (StokFisiDT_FID = @insertedStokFisiDT_FID) AND (SeriHareket_ID = @InsertedSeriHareket_ID)
    END
    ELSE IF COALESCE(@insertedStokFisiDT_FID, 0) > 0
    BEGIN
    	SELECT	@realStokFisi_FID	= StokFisi_FID,
    			@realStokFisiDT_FID = StokFisiDT_ID,
    			@realIslemKodu		= ISLEMKODU,
    			@realDepolar_FID	= Depolar_FID,
    			@realLOKASYON		= LOKASYON
    		FROM dbo.STOKFISIDT
    		WHERE StokFisiDT_ID = @insertedStokFisiDT_FID;
    
    	UPDATE SERIHRKT SET StokFisi_FID	= @realStokFisi_FID,
    						StokFisiDT_FID	= @realStokFisiDT_FID,
    						ISLEMKODU		= @realIslemKodu,
    						Depolar_FID		= @realDepolar_FID,
    						LOKASYON		= @realLOKASYON
    			WHERE (StokFisiDT_FID = @insertedStokFisiDT_FID) AND (SeriHareket_ID = @InsertedSeriHareket_ID)
    END
    
    -- Son girilen hariç diğer tüm seri no hareketlerinin MUHAHALE alanına H yazarak silinmesine engel olunur
    UPDATE SERIHRKT
    	SET MUDAHALE = 'H'
    	WHERE (Seriler_FID = @InsertedSeriler_FID) and (SeriHareket_ID != @InsertedSeriHareket_ID)
    
    -- Son seri hareketinin DURUMU'nu SERILER tablosundaki ilgili Seri No nun DURUM'una yazar
    DECLARE @tmp_int int;
    
    IF COALESCE(@insertedFaturaDT_FID, 0) <> 0
    BEGIN
    	SELECT  @tmp_int = GirisFaturaDT_FID
    			FROM dbo.SERILER
    			WHERE Seriler_ID = @InsertedSeriler_FID
    
    	IF (COALESCE(@tmp_int, 0) <= 0)
    	BEGIN
    		UPDATE SERILER
    			SET DURUM				= @InsertedDURUMU,
    				SonSeriHareket_FID	= @InsertedSeriHareket_ID,
    				GirisFaturaDT_FID	= @realFaturaDT_FID,
    				Depolar_FID			= @realDepolar_FID,
    				LOKASYON			= @realLOKASYON
    			WHERE Seriler_ID = @InsertedSeriler_FID
    	END
    	ELSE
    	BEGIN
    		UPDATE SERILER
    			SET DURUM				= @InsertedDURUMU,
    				SonSeriHareket_FID	= @InsertedSeriHareket_ID,
    				Depolar_FID			= @realDepolar_FID,
    				LOKASYON			= @realLOKASYON
    			WHERE Seriler_ID = @InsertedSeriler_FID
    	END
    END
    ELSE IF COALESCE(@insertedFaturaDT_FID, 0) = 0
    BEGIN
    	SELECT  @tmp_int = GirisStokFisiDT_FID
    			FROM dbo.SERILER
    			WHERE Seriler_ID = @InsertedSeriler_FID
    
    	IF (COALESCE(@tmp_int, 0) <= 0)
    	BEGIN
    		UPDATE SERILER
    			SET DURUM				= @InsertedDURUMU,
    				SonSeriHareket_FID	= @InsertedSeriHareket_ID,
    				GirisStokFisiDT_FID	= @realStokFisiDT_FID,
    				Depolar_FID			= @realDepolar_FID,
    				LOKASYON			= @realLOKASYON
    			WHERE Seriler_ID = @InsertedSeriler_FID
    	END
    	ELSE
    	BEGIN
    		UPDATE SERILER
    			SET DURUM				= @InsertedDURUMU,
    				SonSeriHareket_FID	= @InsertedSeriHareket_ID,
    				Depolar_FID			= @realDepolar_FID,
    				LOKASYON			= @realLOKASYON
    			WHERE Seriler_ID = @InsertedSeriler_FID
    	END
    END
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SERIHRKT_After_Insert.md`</small>
