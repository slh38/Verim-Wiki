# SP$BakimTaksitToplamlariWithID

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Bir carinin taksit planı toplamlarını yeniden hesaplar; ödeme ve tahsilatları taksitlere yeniden dağıtır (SP$TaksitOdemeleriniDagit, SP$TaksitTahsilatlariniDagit).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `TOPLAMTAHSILAT`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `FISEAITTOPLAM, KALAN_ALACAK, KALAN_BORC, ODEME, TAHSILAT`

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ALACAK, BORC, KrediCariKart_FID, TaksitPlaniDT_FID, TaksitPlani_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ALACAK, BORC, KrediCariKart_FID, TaksitPlaniDT_FID, TaksitPlani_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `ALACAK, BORC, KrediCariKart_FID, TaksitPlaniDT_FID, TaksitPlani_FID`

## Çağırdığı prosedür / fonksiyonlar

[SP$TaksitOdemeleriniDagit](../prosedurler/SP$TaksitOdemeleriniDagit.md), [SP$TaksitTahsilatlariniDagit](../prosedurler/SP$TaksitTahsilatlariniDagit.md)

## Bu nesneyi kullananlar

[SP$BakimTaksitToplamlari](../prosedurler/SP$BakimTaksitToplamlari.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_BANKAISLEM_After_Insert](../triggerlar/TGR_BANKAISLEM_After_Insert.md), [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md), [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md), [TGR_POSTAHSIL_After_Delete](../triggerlar/TGR_POSTAHSIL_After_Delete.md), [TGR_POSTAHSIL_After_Insert](../triggerlar/TGR_POSTAHSIL_After_Insert.md), [TGR_POSTAHSIL_After_Update](../triggerlar/TGR_POSTAHSIL_After_Update.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-07-15 14:38:31 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-08-01 18:52:18 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e752b8d752)"

    ````sql
    
    CREATE PROC [dbo].[SP$BakimTaksitToplamlariWithID]
    (
    	@cariKart_ID int
    )
    AS
    
    BEGIN
    
    DECLARE @xID			int,
    		@toplamBorc		DECIMAL(18,6),
    		@toplamAlacak	DECIMAL(18,6)
    
    
    UPDATE TAKSITPLANIDT SET   TAHSILAT		 = NULL,
    						   ODEME		 = NULL,
    						   FISEAITTOPLAM = NULL,
    						   KALAN_BORC	 = TUTAR_B,
    						   KALAN_ALACAK  = TUTAR_A
    		WHERE CariKart_FID = @cariKart_ID;
    
    UPDATE TAKSITPLANI SET   TOPLAMTAHSILAT = NULL
    		WHERE CariKart_FID = @cariKart_ID;
    
    --//Seçili satırdan tahsil etleri hesaplar
    DECLARE SIRADAKILER CURSOR FOR SELECT DISTINCT TaksitPlaniDT_FID FROM KASAISLEM WHERE (KrediCariKart_FID = @cariKart_ID) and (TaksitPlaniDT_FID IS NOT NULL)
    								UNION
    								SELECT DISTINCT TaksitPlaniDT_FID FROM BANKAISLEM WHERE (KrediCariKart_FID = @cariKart_ID) and (TaksitPlaniDT_FID IS NOT NULL)
    								UNION
    								SELECT DISTINCT TaksitPlaniDT_FID FROM POSTAHSIL WHERE (KrediCariKart_FID = @cariKart_ID) and (TaksitPlaniDT_FID IS NOT NULL)
    
    OPEN SIRADAKILER
    FETCH NEXT FROM SIRADAKILER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	With FisToplam as(
    	SELECT	SUM(BORC)Borc,
    			SUM(ALACAK)Alacak
    		FROM KASAISLEM WHERE TaksitPlaniDT_FID = @xID
    		UNION
    	SELECT	SUM(BORC)Borc,
    			SUM(ALACAK)Alacak
    		FROM BANKAISLEM WHERE TaksitPlaniDT_FID = @xID
    		UNION
    	SELECT	SUM(BORC)Borc,
    			SUM(ALACAK)Alacak
    		FROM POSTAHSIL WHERE TaksitPlaniDT_FID = @xID
    		)
    
    	SELECT	@toplamBorc		= SUM(BORC),
    			@toplamAlacak	= SUM(ALACAK)
    	FROM FisToplam
    
    	UPDATE TAKSITPLANIDT SET   FISEAITTOPLAM = coalesce(@toplamBorc, 0) + coalesce(@toplamAlacak, 0),
    							   KALAN_BORC	 = case when ISLEMKODU = 'TK_TaksitliSatis' then
    							   coalesce(KALAN_BORC, 0) - coalesce(@toplamBorc, 0) else NULL END,
    							   KALAN_ALACAK  = case when ISLEMKODU = 'TK_TaksitliAlis' then
    							   coalesce(KALAN_ALACAK, 0) - coalesce(@toplamAlacak, 0) else NULL END
    			WHERE TaksitPlaniDT_ID = @xID
    
    	FETCH NEXT FROM SIRADAKILER INTO @xID
    END
    CLOSE SIRADAKILER
    DEALLOCATE SIRADAKILER
    
    
    --// TaksitTahsilat ve TaksitOdeme fişlerinin hesaplar
    SELECT	@toplamBorc   = coalesce(SUM(BORC), 0),
    		@toplamAlacak = coalesce(SUM(ALACAK), 0)
    	FROM KASAISLEM WHERE (TaksitPlaniDT_FID IS NULL) AND (TaksitPlani_FID IS NULL) AND (KrediCariKart_FID = @cariKart_ID);
    
    --// Banka TaksitTahsilat ve Banka TaksitOdeme fişlerini üstüne ekler
    SELECT	@toplamBorc   = @toplamBorc + coalesce(SUM(BORC), 0),
    		@toplamAlacak = @toplamAlacak + coalesce(SUM(ALACAK), 0)
    	FROM BANKAISLEM WHERE (TaksitPlaniDT_FID IS NULL) AND (TaksitPlani_FID IS NULL) AND (KrediCariKart_FID = @cariKart_ID);
    
    SELECT	@toplamBorc   = @toplamBorc + coalesce(SUM(BORC), 0),
    		@toplamAlacak = @toplamAlacak + coalesce(SUM(ALACAK), 0)
    	FROM POSTAHSIL WHERE (TaksitPlaniDT_FID IS NULL) AND (TaksitPlani_FID IS NULL) AND (KrediCariKart_FID = @cariKart_ID);
    
    if EXISTS(Select TaksitPLani_ID From TAKSITPLANI where CariKart_FID = @cariKart_ID and ISLEMKODU = 'TK_TaksitliSatis')
    EXEC DBO.SP$TaksitTahsilatlariniDagit @cariKart_ID, @toplamBorc;
    
    if EXISTS(Select TaksitPLani_ID From TAKSITPLANI where CariKart_FID = @cariKart_ID and ISLEMKODU = 'TK_TaksitliAlis')
    EXEC DBO.SP$TaksitOdemeleriniDagit @cariKart_ID, @toplamAlacak;
    
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash fb719ed36e)"

    ````sql
    
    
    
    
    CREATE PROC [dbo].[SP$BakimTaksitToplamlariWithID]
    (
    	@cariKart_ID int
    )
    AS
    
    BEGIN
    
    DECLARE @xID			int,
    		@toplamBorc		DECIMAL(18,6),
    		@toplamAlacak	DECIMAL(18,6)
    
    
    UPDATE TAKSITPLANIDT SET   TAHSILAT		 = NULL,
    						   ODEME		 = NULL,
    						   FISEAITTOPLAM = NULL,
    						   KALAN_BORC	 = TUTAR_B,
    						   KALAN_ALACAK  = TUTAR_A
    		WHERE CariKart_FID = @cariKart_ID;
    
    UPDATE TAKSITPLANI SET   TOPLAMTAHSILAT = NULL
    		WHERE CariKart_FID = @cariKart_ID;
    
    --//Seçili satırdan tahsil etleri hesaplar
    DECLARE SIRADAKILER CURSOR FOR SELECT DISTINCT TaksitPlaniDT_FID FROM KASAISLEM WHERE (KrediCariKart_FID = @cariKart_ID) and (TaksitPlaniDT_FID IS NOT NULL)
    								UNION
    								SELECT DISTINCT TaksitPlaniDT_FID FROM BANKAISLEM WHERE (KrediCariKart_FID = @cariKart_ID) and (TaksitPlaniDT_FID IS NOT NULL)
    								UNION
    								SELECT DISTINCT TaksitPlaniDT_FID FROM POSTAHSIL WHERE (KrediCariKart_FID = @cariKart_ID) and (TaksitPlaniDT_FID IS NOT NULL)
    
    OPEN SIRADAKILER
    FETCH NEXT FROM SIRADAKILER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	SELECT	@toplamBorc		= SUM(BORC),
    			@toplamAlacak	= SUM(ALACAK)
    		FROM KASAISLEM WHERE TaksitPlaniDT_FID = @xID
    
    	UPDATE TAKSITPLANIDT SET   FISEAITTOPLAM = coalesce(@toplamBorc, 0) + coalesce(@toplamAlacak, 0),
    							   KALAN_BORC	 = coalesce(KALAN_BORC, 0) - coalesce(@toplamBorc, 0),
    							   KALAN_ALACAK  = coalesce(KALAN_ALACAK, 0) - coalesce(@toplamAlacak, 0)
    			WHERE TaksitPlaniDT_ID = @xID
    
    	FETCH NEXT FROM SIRADAKILER INTO @xID
    END
    CLOSE SIRADAKILER
    DEALLOCATE SIRADAKILER
    
    
    --// TaksitTahsilat ve TaksitOdeme fişlerinin hesaplar
    SELECT	@toplamBorc   = coalesce(SUM(BORC), 0),
    		@toplamAlacak = coalesce(SUM(ALACAK), 0)
    	FROM KASAISLEM WHERE (TaksitPlaniDT_FID IS NULL) AND (TaksitPlani_FID IS NULL) AND (KrediCariKart_FID = @cariKart_ID);
    
    --// Banka TaksitTahsilat ve Banka TaksitOdeme fişlerini üstüne ekler
    SELECT	@toplamBorc   = @toplamBorc + coalesce(SUM(BORC), 0),
    		@toplamAlacak = @toplamAlacak + coalesce(SUM(ALACAK), 0)
    	FROM BANKAISLEM WHERE (TaksitPlaniDT_FID IS NULL) AND (TaksitPlani_FID IS NULL) AND (KrediCariKart_FID = @cariKart_ID);
    
    SELECT	@toplamBorc   = @toplamBorc + coalesce(SUM(BORC), 0),
    		@toplamAlacak = @toplamAlacak + coalesce(SUM(ALACAK), 0)
    	FROM POSTAHSIL WHERE (TaksitPlaniDT_FID IS NULL) AND (TaksitPlani_FID IS NULL) AND (KrediCariKart_FID = @cariKart_ID);
    
    if EXISTS(Select TaksitPLani_ID From TAKSITPLANI where CariKart_FID = @cariKart_ID and ISLEMKODU = 'TK_TaksitliSatis')
    EXEC DBO.SP$TaksitTahsilatlariniDagit @cariKart_ID, @toplamBorc;
    
    if EXISTS(Select TaksitPLani_ID From TAKSITPLANI where CariKart_FID = @cariKart_ID and ISLEMKODU = 'TK_TaksitliAlis')
    EXEC DBO.SP$TaksitOdemeleriniDagit @cariKart_ID, @toplamAlacak;
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimTaksitToplamlariWithID.md`</small>
