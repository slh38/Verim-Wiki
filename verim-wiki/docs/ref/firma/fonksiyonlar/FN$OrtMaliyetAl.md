# FN$OrtMaliyetAl

**Tür:** Skaler Fonksiyon · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun hareketlerden hesaplanan ortalama maliyeti (toplam maliyet / giren miktar).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | decimal(18,6) | OUTPUT |
| 1 | `@StokKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `DVZTOPLAMMALIYET, GIRENMIKTAR, ISLEMKODU, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-05 18:20:16 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-10-05 18:23:39 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 45bf981d64)"

    ````sql
    
    CREATE FUNCTION [dbo].[FN$OrtMaliyetAl]
    (
    	@StokKart_ID int
    )
    RETURNS decimal(18,6) AS
    
    BEGIN
    	DECLARE @OrtMaliyetAl DECIMAL(18,6), @SqlString nvarchar(500)
    
    	SET @OrtMaliyetAl =
    	(SELECT SUM(DVZTOPLAMMALIYET)/ SUM(GIRENMIKTAR)
    		FROM View_STOKHAREKETLERI
    		WHERE StokKart_FID = @StokKart_ID
    			AND (COALESCE(GIRENMIKTAR, 0) > 0)
    			AND (ISLEMKODU = 'FT_Alis' OR ISLEMKODU = 'ST_Devir' OR ISLEMKODU = 'ST_UretimGiris' OR ISLEMKODU = 'ST_MalSayimi' AND ISLEMKODU = 'FT_Mustahsil' ))
    RETURN @OrtMaliyetAl
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$OrtMaliyetAl.md`</small>
