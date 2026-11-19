# TGR_KASAKART_InsteadOf_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa kartı güncellenirken döviz değiştiyse giren/çıkanı yeni dövizdeki hareketlerden yeniden hesaplar; değişmediyse gelen değerleri yazar (NULL → 0).

## Trigger bilgisi

- **Tablo:** [KASAKART](../tablolar/KASAKART.md)
- **Olaylar:** UPDATE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KASAKART](../tablolar/KASAKART.md) — kolonlar: `ACIKLAMA, CIKAN, DurumKodu, GIREN, HesapPlani_FID, KASAADI, KASAKODU, MUHASEBEKODU, OzelKod_FID, PARABIRIMI`

## Okuduğu tablolar / view'lar

- [View_KasaBakiyeleri](../viewler/View_KasaBakiyeleri.md) — kolonlar: `KasaKart_ID, PARABIRIMI, ToplamAlacak, ToplamBorc`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 7f8a5b8375)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER dbo.[TGR_KASAKART_InsteadOf_Update]
       ON  [dbo].[KASAKART]
       instead of UPDATE
    AS
    BEGIN
    
    DECLARE @insertedKaraKart_ID int,
    		@deletedParaBirimi varchar(5),
    		@insertedParaBirimi varchar(5),
    		@insertedDurumKodu varchar(25),
    		@yeniGiren DECIMAL(18,6),
    		@yeniCikan DECIMAL(18,6)
    
    SELECT	@deletedParaBirimi	= PARABIRIMI
    	FROM deleted
    
    SELECT  @insertedKaraKart_ID = inserted.KasaKart_ID,
    		@insertedParaBirimi	 = inserted.PARABIRIMI
    	FROM inserted
    
    SELECT @yeniGiren = coalesce(ToplamBorc, 0), @yeniCikan = coalesce(ToplamAlacak, 0)
    	FROM View_KasaBakiyeleri
    	WHERE (View_KasaBakiyeleri.KasaKart_ID = @insertedKaraKart_ID) and (View_KasaBakiyeleri.PARABIRIMI = @insertedParaBirimi)
    
    IF @deletedParaBirimi <> @insertedParaBirimi
    BEGIN
    
    	UPDATE
    		KASAKART
    	SET
    		GIREN		 = coalesce(@yeniGiren, NULL),
    		CIKAN		 = coalesce(@yeniCikan, NULL),
    		KASAADI		 = inserted.KASAADI,
    		KASAKODU	 = inserted.KASAKODU,
    		PARABIRIMI	 = inserted.PARABIRIMI,
    		MUHASEBEKODU = inserted.MUHASEBEKODU,
    		ACIKLAMA	 = inserted.ACIKLAMA,
    		OzelKod_FID  = inserted.OzelKod_FID,
    		HesapPlani_FID  = inserted.HesapPlani_FID,
    		DurumKodu	 = inserted.DurumKodu
    	FROM
    		KASAKART
    	INNER JOIN
    		inserted
    	ON
    		KASAKART.KasaKart_ID = inserted.KasaKart_ID
    END
    ELSE
    BEGIN
    	UPDATE
    		KASAKART
    	SET
    		KASAADI		 = inserted.KASAADI,
    		KASAKODU	 = inserted.KASAKODU,
    		PARABIRIMI	 = inserted.PARABIRIMI,
    		MUHASEBEKODU = inserted.MUHASEBEKODU,
    		GIREN		 = coalesce(inserted.GIREN,0),
    		CIKAN		 = coalesce(inserted.CIKAN,0),
    		ACIKLAMA	 = inserted.ACIKLAMA,
    		OzelKod_FID  = inserted.OzelKod_FID,
    		HesapPlani_FID  = inserted.HesapPlani_FID,
    		DurumKodu	 = inserted.DurumKodu
    	FROM
    		KASAKART
    	INNER JOIN
    		inserted
    	ON
    		KASAKART.KasaKart_ID = inserted.KasaKart_ID
    END
    
    
    SET NOCOUNT ON;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_KASAKART_InsteadOf_Update.md`</small>
