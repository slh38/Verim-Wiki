# __FaturaDTDelete

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Tek bir fatura satırını ve ona bağlı alt stok, hızlı üretim kaydı, stok fişleri ve fatura stok detaylarını siler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaDT_ID` | int |  |

## Açıklama

Sırayla:

1. `FATURADT` (READPAST) — trigger'lar zinciri çalışır.
2. `ALTSTOK` (FaturaDT_FID).
3. `__URETIM` (OZELKOD = satır ID'si) — hızlı üretim kaydı.
4. `STOKFISI` (BELGENO = satır ID'si) — satıra bağlı üretim/stok fişleri (döngüyle).
5. `__FATURASTOKDETAYI` (restoran ürün opsiyonları).

**Not:** Satır ID'si `__URETIM.OZELKOD` ve `STOKFISI.BELGENO` alanlarında metin olarak saklanıyor (bağlantı FK değil, metin eşleşmesi).

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md)
- [FATURADT](../tablolar/FATURADT.md)
- [STOKFISI](../tablolar/STOKFISI.md)
- [__FATURASTOKDETAYI](../tablolar/__FATURASTOKDETAYI.md)
- [__URETIM](../tablolar/__URETIM.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b2727e2771)"

    ````sql
    CREATE PROCEDURE [dbo].[__FaturaDTDelete]
    (
    	@FaturaDT_ID int
    )
    AS
    SET NOCOUNT ON;
    BEGIN
    	DECLARE @_FaturaDT_ID int
    	SET @_FaturaDT_ID = @FaturaDT_ID
    
    	DELETE FATURADT with (readpast) WHERE FaturaDT_ID = @_FaturaDT_ID
    
    	IF((SELECT COUNT(*) FROM ALTSTOK with(nolock) WHERE FaturaDT_FID = @_FaturaDT_ID) > 0)
    	BEGIN
    		DELETE ALTSTOK with (readpast) WHERE FaturaDT_FID = @_FaturaDT_ID
    	END
    
    	IF ((SELECT Uretim_ID FROM __URETIM with(nolock) WHERE OZELKOD = CONVERT(varchar ,@_FaturaDT_ID)) IS NOT NULL)
    	BEGIN
    		DELETE __URETIM with (readpast) WHERE OZELKOD = CONVERT(varchar, @_FaturaDT_ID)
    	END
    
    	IF((SELECT COUNT(*) FROM STOKFISI with(nolock) WHERE BELGENO = CONVERT(VARCHAR, @_FaturaDT_ID)) > 0)
    	BEGIN
    		DECLARE
    			@StokFisiSayisi INT = (SELECT COUNT(*) FROM STOKFISI with(nolock) WHERE BELGENO = CONVERT(VARCHAR, @_FaturaDT_ID)),
    			@Say INT = 1
    
    		DECLARE @StokFisiIdleri TABLE
    		(
    			ID INT IDENTITY,
    			StokFisID INT
    		)
    
    		INSERT INTO @StokFisiIdleri SELECT StokFisi_ID FROM STOKFISI with(nolock) WHERE BELGENO = CONVERT(VARCHAR, @_FaturaDT_ID)
    
    		WHILE(@Say <= @StokFisiSayisi)
    		BEGIN
    			DELETE STOKFISI with(readpast) WHERE StokFisi_ID = (SELECT StokFisID FROM @StokFisiIdleri WHERE ID = @Say)
    			SET @Say = @Say + 1
    		END
    	END
    
    	IF((SELECT COUNT(FaturaStokDetayi_ID) FROM __FATURASTOKDETAYI with(nolock)) > 0)
    	BEGIN
    		DELETE __FATURASTOKDETAYI with (readpast) WHERE FaturaDT_FID = @_FaturaDT_ID
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FaturaDTDelete.md`</small>
