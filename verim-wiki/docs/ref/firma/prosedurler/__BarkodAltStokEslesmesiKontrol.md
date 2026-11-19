# __BarkodAltStokEslesmesiKontrol

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Okutulan barkodun bağlı olduğu varyant boyutlarının stoğun şablonuyla tutarlı olup olmadığını kontrol eder.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Barkod` | varchar(30) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID`
- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BOYUT1_FID, BOYUT2_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, StokKart_ID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5bf0f2915b)"

    ````sql
    
    	CREATE PROCEDURE [dbo].[__BarkodAltStokEslesmesiKontrol]
    		@Barkod VARCHAR(30)
    	AS
    	BEGIN
    		SET NOCOUNT ON;
    		DECLARE
    			@HataVar BIT = 0,
    			@StokKartId INT = (SELECT StokKart_FID FROM BARKOD WHERE BARKODU = @Barkod),
    			@Boyut1Id INT = (SELECT BOYUT1_FID FROM BARKOD WHERE BARKODU = @Barkod),
    			@Boyut2Id INT = (SELECT BOYUT2_FID FROM BARKOD WHERE BARKODU = @Barkod)
    		DECLARE
    			@StokAltStokSablonu INT = (SELECT AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = @StokKartId)
    
    		IF((SELECT AltStokBoyut1_ID FROM ALTSTOKBOYUT1 WHERE AltStokSablonu_FID = @StokAltStokSablonu AND AltStokBoyut1_ID = @Boyut1Id) IS NULL) -- Boyut 1 Kontrolu
    		BEGIN
    			SET @HataVar = 1
    		END
    		ELSE IF((SELECT AltStokBoyut2_ID FROM ALTSTOKBOYUT2 WHERE AltStokSablonu_FID = @StokAltStokSablonu AND AltStokBoyut2_ID = @Boyut2Id) IS NULL) -- Boyut 2 Kontrolu
    		BEGIN
    			SET @HataVar = 1
    		END
    
    		SELECT @HataVar
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BarkodAltStokEslesmesiKontrol.md`</small>
