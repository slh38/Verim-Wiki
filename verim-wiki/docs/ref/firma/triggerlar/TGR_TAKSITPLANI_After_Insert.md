# TGR_TAKSITPLANI_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Taksit planı eklenince cariye kredi borç/alacak yazar.

## Trigger bilgisi

- **Tablo:** [TAKSITPLANI](../tablolar/TAKSITPLANI.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 9e7709894e)"

    ````sql
    -- ===============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- ===============================================
    CREATE TRIGGER [TGR_TAKSITPLANI_After_Insert]
       ON  [dbo].[TAKSITPLANI]
       AFTER INSERT
    AS
    BEGIN
    
    DECLARE @insertedCariKart_FID	int,
    		@insertedBorc			decimal(18,6),
    		@insertedAlacak			decimal(18,6),
    		@deletedCariKart_FID	int,
    		@insertedAnaPara		decimal(18,6),
    		@insertedPesinat		decimal(18,6),
    		@insertedIslemKodu		varchar(25),
    		@insertedCariKuru		decimal(18,6),
    		@insertedToplamTutar	decimal(18,6);
    
    SELECT  @insertedCariKart_FID	= inserted.CariKart_FID,
    		@insertedBorc			= coalesce(BORC, 0),
    		@insertedAlacak			= coalesce(ALACAK, 0),
    		@insertedIslemKodu		= ISLEMKODU,
    		@insertedAnaPara		= coalesce(ANAPARA, 0),
    		@insertedPesinat		= coalesce(PESINAT, 0),
    		@insertedCariKuru		= coalesce(CARIKURU, 0),
    		@insertedToplamTutar	= coalesce(TOPLAMTUTAR, 0)
    	FROM inserted
    
    
    IF @insertedIslemKodu = 'TK_TaksitliSatis'
    	UPDATE CARIKART SET	ALACAK		= coalesce(ALACAK, 0) + @insertedToplamTutar + @insertedPesinat,
    						KREDIBORC	= coalesce(KREDIBORC, 0) + @insertedToplamTutar + @insertedPesinat
    		WHERE CARIKART.CariKart_ID	= @insertedCariKart_FID
    ELSE
    IF @insertedIslemKodu = 'TK_TaksitliAlis'
    	UPDATE CARIKART SET	BORC		= coalesce(BORC, 0) + @insertedToplamTutar + @insertedPesinat,
    						KREDIALACAK	= coalesce(KREDIALACAK, 0) + @insertedToplamTutar + @insertedPesinat
    		WHERE CARIKART.CariKart_ID	= @insertedCariKart_FID
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_TAKSITPLANI_After_Insert.md`</small>
