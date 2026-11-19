# __TrendyolBarkodUret

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Varyantlı stok için tüm boyut1 × boyut2 kombinasyonlarının BARKOD tablosundaki barkodlarını listeler. Şablonda yalnız boyut1 varsa (boyut2 yok) iç döngü hiç çalışmaz ve barkod dönmez.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKartId` | int |  |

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
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:46 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 3cd93d531b)"

    ````sql
    CREATE PROCEDURE [dbo].[__TrendyolBarkodUret]
    	@StokKartId INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @Boyut1 TABLE
    	(
    		Id INT IDENTITY,
    		Boyut1Id INT
    	)
    
    	DECLARE @Boyut2 TABLE
    	(
    		Id INT IDENTITY,
    		Boyut2Id INT
    	)
    
    	DECLARE @Barkodlar TABLE
    	(
    		Id INT IDENTITY,
    		Barkod VARCHAR(30)
    	)
    
    	DECLARE @AltStokSablonId INT = (SELECT ISNULL((SELECT AltStokSablonu_FID FROM STOKKART WHERE StokKart_ID = @StokKartId) ,-1))
    
    	IF(@AltStokSablonId <> -1)
    	BEGIN
    		INSERT INTO @Boyut1 SELECT AltStokBoyut1_ID FROM ALTSTOKBOYUT1 WHERE AltStokSablonu_FID = @AltStokSablonId
    
    		WHILE((SELECT COUNT(Boyut1Id) FROM @Boyut1) > 0)
    		BEGIN
    
    			INSERT INTO @Boyut2 SELECT AltStokBoyut2_ID FROM ALTSTOKBOYUT2 WHERE AltStokSablonu_FID = @AltStokSablonId
    
    			WHILE((SELECT COUNT(Boyut2Id) FROM @Boyut2) > 0)
    			BEGIN
    				INSERT INTO @Barkodlar (Barkod) select BARKODU FROM BARKOD WHERE StokKart_FID=@StokKartId AND BOYUT1_FID=(SELECT TOP 1 Boyut1Id FROM @Boyut1) AND BOYUT2_FID=(SELECT TOP 1 Boyut2Id FROM @Boyut2)
    				--INSERT INTO @Barkodlar (Barkod) VALUES ( CONVERT(VARCHAR(10), @StokKartId) + 'r' + CONVERT(VARCHAR(9), (SELECT TOP 1 Boyut1Id FROM @Boyut1)) + 'b' +  CONVERT(VARCHAR(9), (SELECT TOP 1 Boyut2Id FROM @Boyut2)))
    
    				DELETE TOP (1) FROM @Boyut2
    			END
    
    			DELETE TOP (1) FROM @Boyut1
    		END
    	END
    	SELECT * FROM @Barkodlar
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TrendyolBarkodUret.md`</small>
