# __TopluFiyatGuncelleme

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> TVP (__TopluFiyatBilgileri) ile çok sayıda stoğun fiyatını FIYAT tablosunda ekler/günceller.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Fiyatlar` | __TopluFiyatBilgileri |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `AnaBirimCarpani, BirimFiyati, BirimTanimDT_FID, BirimTanim_FID, Birimi, FiyatGrubuSiraNo, FiyatGrubu_FID, FiyatTurKodu, KdvDurumKodu, KdvDurumu, ParaBirimi, StokKart_FID`

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID`
- [FIYATGRUBU](../tablolar/FIYATGRUBU.md) — kolonlar: `FiyatGrubu_ID, FiyatTurKodu, KdvDurumKodu, SiraNo, Tanim`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:46 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 9ab2bb8755)"

    ````sql
    
    	CREATE PROCEDURE [dbo].[__TopluFiyatGuncelleme]
    		@Fiyatlar AS __TopluFiyatBilgileri READONLY
    	AS
    	BEGIN
    		SET NOCOUNT ON;
    
    		DECLARE @say INT = 1, @ListeUzunlugu INT = (SELECT COUNT(StokKartId) FROM @Fiyatlar)
    
    		DECLARE @KdvDurumKodu VARCHAR(20), @KdvDurumu VARCHAR(20), @FiyatTurKodu VARCHAR(20), @FiyatSiraNo SMALLINT
    		SELECT @KdvDurumKodu = KdvDurumKodu, @KdvDurumu = Tanim, @FiyatTurKodu = FiyatTurKodu, @FiyatSiraNo = SiraNo FROM FIYATGRUBU WHERE FiyatGrubu_ID = (SELECT TOP 1 FiyatGrubuId FROM @Fiyatlar)
    
    		WHILE(@say <= @ListeUzunlugu)
    		BEGIN
    			DECLARE @StokId INT = (SELECT StokKartId FROM @Fiyatlar WHERE SiraNo = @say),
    					@BirimId INT = (SELECT BirimTanimId FROM @Fiyatlar WHERE SiraNo = @say),
    					@Birim VARCHAR(10) = (SELECT Birim FROM @Fiyatlar WHERE SiraNo = @say),
    					@FiyatGrubuId INT = (SELECT FiyatGrubuId FROM @Fiyatlar WHERE SiraNo = @say),
    					@Fiyat DECIMAL(18, 6) = (SELECT Fiyat FROM @Fiyatlar WHERE SiraNo = @say),
    					@ParaBirimi VARCHAR(5) = (SELECT ParaBirimi FROM @Fiyatlar WHERE SiraNo = @say)
    
    			DECLARE @FiyatId INT = (SELECT TOP 1 Fiyat_ID FROM FIYAT WHERE StokKart_FID = @StokId AND FiyatGrubu_FID = @FiyatGrubuId AND Birimi = @Birim)
    			IF(@FiyatId IS NULL) -- Fiyat yok(Insert)
    			BEGIN
    				INSERT INTO FIYAT (FiyatGrubu_FID, StokKart_FID, Birimi, ParaBirimi, BirimFiyati, KdvDurumKodu, KdvDurumu, FiyatTurKodu, BirimTanim_FID, BirimTanimDT_FID, AnaBirimCarpani, FiyatGrubuSiraNo)
    					VALUES (@FiyatGrubuId, @StokId, @Birim, @ParaBirimi, @Fiyat, @KdvDurumKodu, @KdvDurumu, @FiyatTurKodu, @BirimId, (SELECT BirimTanimDT_ID FROM BIRIMTANIMDT WHERE BirimTanim_FID = @BirimId AND BIRIM = @Birim), 1, @FiyatSiraNo)
    			END
    			ELSE -- Fiyat var(Update)
    			BEGIN
    				UPDATE FIYAT SET BirimFiyati = @Fiyat WHERE Fiyat_ID = @FiyatId
    			END
    
    			SET @say = @say + 1
    		END
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TopluFiyatGuncelleme.md`</small>
