# TGR_POSTAHSIL_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> POS tahsilatı eklenince cariye ve taksit planına (kredi carisi) yazar.

## Trigger bilgisi

- **Tablo:** [POSTAHSIL](../tablolar/POSTAHSIL.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC, SONISLEMTRH, TLALACAK, TLBORC`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) — kolonlar: `FISEAITTOPLAM, KALAN_ALACAK, KALAN_BORC`

## Okuduğu tablolar / view'lar

- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `CariKart_FID, TARIH`

## Çağırdığı prosedür / fonksiyonlar

[SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 48b670fbb6)"

    ````sql
    
    
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_POSTAHSIL_After_Insert]
       ON  [dbo].[POSTAHSIL]
       AFTER INSERT
    AS
    BEGIN
    
    DECLARE @insertedIslemKodu			varchar(25),
    		@islemKodu					varchar(25),
    		@insertedBankaIslem_ID		int,
    		@insertedKasaIslem_FID		int,
    		@insertedKarsiBankaIslem_FID int,
    		@inserted_CekKart_FID		int,
    		@inserted_CekBordroDt_FID	int,
    		@inserted_Fatura_FID			int,
    		@insertedAlacak				decimal(18,6),
    		@insertedBorc				decimal(18,6),
    		@insertedMasraf				decimal(18,6),
    		@moneyTemp					decimal(18,6),
    		@moneyTemp2					decimal(18,6),
    		@insertedBankaKart_FID		int,
    		@insertedCariKart_FID		int,
    		@insertedKrediCariKart_FID	int,
    		@insertedTaksitPlaniDT_FID	int,
    		@insertedTaksitPlani_FID	int,
    		@insertedDovizBorc			decimal(18,6),
    		@insertedDovizAlacak		decimal(18,6),
    		@insertedTLBorc				decimal(18,6),
    		@insertedTLAlacak			decimal(18,6),
    		@miKarsiIslemSilinmis		tinyint;
    
    
    SELECT  @miKarsiIslemSilinmis		= 0,
    		@insertedIslemKodu			= IslemKodu,
    		@insertedBankaKart_FID		= BankaKart_FID,
    		@inserted_Fatura_FID		= Fatura_FID,
    		@insertedBorc				= coalesce(BORC, 0),
    		@insertedAlacak				= coalesce(ALACAK, 0),
    		@insertedCariKart_FID		= CariKart_FID,
    		@insertedDovizBorc			= coalesce(DOVIZBORC, 0),
    		@insertedDovizAlacak		= coalesce(DOVIZALACAK, 0),
    		@insertedTLBorc				= coalesce(TLBORC, 0),
    		@insertedTLAlacak			= coalesce(TLALACAK, 0),
    		@insertedTaksitPlani_FID	 = TaksitPlani_FID,
    		@insertedTaksitPlaniDT_FID	 = TaksitPlaniDT_FID,
    		@insertedKrediCariKart_FID	 = KrediCariKart_FID
    	FROM inserted
    
    
    --if @insertedCariKart_FID IS NOT NULL
    --BEGIN
    --	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(POSTAHSIL.TARIH) FROM POSTAHSIL WHERE CariKart_FID = @insertedCariKart_FID),
    --						BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizAlacak, 0),
    --						ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizBorc, 0)
    --		WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    --END
    
    
    /* Taksit toplamları .. */
    IF (@insertedKrediCariKart_FID IS NOT NULL)
    BEGIN
    	IF (@insertedDovizBorc > 0)
    	BEGIN
    		UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(POSTAHSIL.TARIH) FROM POSTAHSIL WHERE CariKart_FID = @insertedCariKart_FID),
    							KREDIALACAK	= coalesce(KREDIALACAK, 0)	+ coalesce(@insertedDovizBorc, 0)
    			WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID
    
    		IF @insertedTaksitPlaniDT_FID IS NOT NULL
    			UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0)	+ coalesce(@insertedDovizBorc, 0) ,
    									   KALAN_BORC  = coalesce(KALAN_BORC, 0)	- coalesce(@insertedDovizBorc, 0)
    				WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @insertedTaksitPlaniDT_FID
    
    		EXEC DBO.SP$BakimTaksitToplamlariWithID @insertedKrediCariKart_FID; -- EXEC DBO.SP$TaksitTahsilatlariniDagit @insertedKrediCariKart_FID, @insertedDovizBorc
    	END
    	ELSE
    	IF (@insertedDovizAlacak > 0)
    	BEGIN
    		UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(POSTAHSIL.TARIH) FROM POSTAHSIL WHERE CariKart_FID = @insertedCariKart_FID),
    							KREDIBORC	= coalesce(KREDIBORC, 0)	+ coalesce(@insertedDovizAlacak, 0)
    			WHERE CARIKART.CariKart_ID = @insertedKrediCariKart_FID;
    
    		IF @insertedTaksitPlaniDT_FID IS NOT NULL
    			UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = coalesce(FISEAITTOPLAM, 0)	+ coalesce(@insertedDovizAlacak, 0),
    									 KALAN_ALACAK  = coalesce(KALAN_ALACAK, 0)	- coalesce(@insertedDovizAlacak, 0)
    				WHERE TAKSITPLANIDT.TaksitPlaniDT_ID = @insertedTaksitPlaniDT_FID;
    
    		EXEC DBO.SP$BakimTaksitToplamlariWithID @insertedKrediCariKart_FID; -- EXEC DBO.SP$TaksitOdemeleriniDagit @insertedKrediCariKart_FID, @insertedDovizAlacak
    	END
    END
    ELSE
    IF (@insertedCariKart_FID IS NOT NULL) and (@insertedTaksitPlani_FID IS NULL)
    BEGIN
    	UPDATE CARIKART SET SONISLEMTRH = (SELECT MAX(POSTAHSIL.TARIH) FROM POSTAHSIL WHERE CariKart_FID = @insertedCariKart_FID),
    						BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizAlacak, 0),
    						ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizBorc, 0),
    						TLBORC	= coalesce(TLBORC, 0)		+ coalesce(@insertedTLAlacak, 0),
    						TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLBorc, 0)
    		WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    END
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_POSTAHSIL_After_Insert.md`</small>
