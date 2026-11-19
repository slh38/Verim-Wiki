# __BarkodFiyatlariOlustur

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir barkod için __FIYATGRUPLARI'ndaki her fiyat grubunda __BARKODFIYAT kaydı oluşturur.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@BarkodId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__BARKODFIYAT](../tablolar/__BARKODFIYAT.md) — kolonlar: `Barkod_ID, Fiyat, FiyatGrubu_FID`

## Okuduğu tablolar / view'lar

- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `VerimFiyat`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:46 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash de2a7409c4)"

    ````sql
    CREATE PROCEDURE [dbo].[__BarkodFiyatlariOlustur]
    	@BarkodId int
    AS
    BEGIN
    	DECLARE @FiyatGruplari TABLE
    	(
    		Id INT IDENTITY(1, 1),
    		FiyatGrubuId INT
    	)
    
    	INSERT INTO @FiyatGruplari (FiyatGrubuId) SELECT VerimFiyat FROM __FIYATGRUPLARI
    
    	DECLARE
    		@maxIndex INT = (SELECT COUNT(Id) FROM @FiyatGruplari),
    		@currentIndex INT = 1
    
    	WHILE(@currentIndex <= @maxIndex)
    	BEGIN
    		DECLARE @fiyatGrubuId INT = (SELECT FiyatGrubuId FROM @FiyatGruplari WHERE Id = @currentIndex)
    
    		IF((SELECT COUNT(BarkodFiyat_ID) FROM __BARKODFIYAT WHERE Barkod_ID = @BarkodId AND FiyatGrubu_FID = @fiyatGrubuId) = 0)
    		BEGIN
    			INSERT INTO __BARKODFIYAT (Barkod_ID, FiyatGrubu_FID, Fiyat) VALUES (@BarkodId, @fiyatGrubuId, 0)
    		END
    
    		SET @currentIndex = @currentIndex + 1
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BarkodFiyatlariOlustur.md`</small>
