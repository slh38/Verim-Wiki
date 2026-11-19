# __SonHareketEderiAl

**Tür:** Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir stoğun son hareket birim değeri (birim çarpanına ve KDV durumuna göre).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKartId` | int |  |
| 2 | `@Birimi` | varchar(10) |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `KDVDahil` | decimal(18,6) | ✓ |  |
| 2 | `KDVHaric` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `DVZBIRIMMALIYETI, GIRENMIKTAR, ISLEMTARIHI, KDVTL, MIKTARI, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[FN$StokBirimGetir](../fonksiyonlar/FN$StokBirimGetir.md)

## Bu nesneyi kullananlar

[__MaliyetHesapla](../prosedurler/__MaliyetHesapla.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:40 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:42 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5c5f333bf7)"

    ````sql
    CREATE FUNCTION [dbo].[__SonHareketEderiAl]
    (
    	@StokKartId INT,
    	@Birimi VARCHAR(10)
    )
    RETURNS @Sonuc TABLE(KDVDahil DECIMAL(18, 6), KDVHaric DECIMAL(18, 6))
    AS
    BEGIN
    	DECLARE
    		@DonecekDeger DECIMAL(18, 6),
    		@Carpan DECIMAL(18, 6) = 1,
    		@KdvDahil DECIMAL(18, 6) = 0,
    		@KdvHaric DECIMAL(18, 6) = 0
    
    	SET @Carpan = (SELECT ISNULL((SELECT ISNULL(CARPAN, 1) FROM [dbo].[FN$StokBirimGetir] (@StokKartId) where BIRIM = @Birimi), 1))
    	SET @KdvHaric = (SELECT TOP 1 DVZBIRIMMALIYETI FROM View_STOKHAREKETLERI WHERE StokKart_FID = @StokKartId AND GIRENMIKTAR is not null ORDER BY ISLEMTARIHI DESC)
    	IF((SELECT TOP 1 ISNULL(KDVTL, -1) FROM View_STOKHAREKETLERI WHERE StokKart_FID = @StokKartId AND GIRENMIKTAR is not null ORDER BY ISLEMTARIHI DESC) != -1)
    	BEGIN
    		IF((SELECT TOP 1 ISNULL(DVZBIRIMMALIYETI, -1) FROM View_STOKHAREKETLERI WHERE StokKart_FID = @StokKartId AND GIRENMIKTAR is not null ORDER BY ISLEMTARIHI DESC) != -1)
    		BEGIN
    			IF((SELECT TOP 1 ISNULL(MIKTARI, -1) FROM View_STOKHAREKETLERI WHERE StokKart_FID = @StokKartId AND GIRENMIKTAR is not null ORDER BY ISLEMTARIHI DESC) != -1)
    			BEGIN
    				SET @KdvDahil = (SELECT TOP 1 ((DVZBIRIMMALIYETI + KDVTL) / MIKTARI) FROM View_STOKHAREKETLERI WHERE StokKart_FID = @StokKartId AND GIRENMIKTAR is not null ORDER BY ISLEMTARIHI DESC)
    			END
    		END
    	END
    
    
    	INSERT INTO @Sonuc (KDVDahil, KDVHaric) VALUES ((@KdvDahil / @Carpan), (@KdvHaric / @Carpan))
    	RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SonHareketEderiAl.md`</small>
