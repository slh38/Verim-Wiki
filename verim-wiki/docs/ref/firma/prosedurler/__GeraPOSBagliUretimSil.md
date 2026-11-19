# __GeraPOSBagliUretimSil

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir fatura satırına bağlı hızlı üretim kaydının giriş/çıkış stok fişlerini ve satır ID'siyle (BELGENO) açılmış diğer stok fişlerini siler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@FaturaDT_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md)

## Okuduğu tablolar / view'lar

- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `CikisStokFisi_FID, GirisStokFisi_FID, OZELKOD, Uretim_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:49 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b3c156bd2f)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraPOSBagliUretimSil]
    	@FaturaDT_ID INT
    AS
    BEGIN
    	DECLARE @_FaturaDT_ID INT = @FaturaDT_ID
    
    	IF ((SELECT Uretim_ID FROM __URETIM WHERE OZELKOD = CONVERT(varchar ,@_FaturaDT_ID)) IS NOT NULL)
    	BEGIN
    		DELETE STOKFISI WHERE StokFisi_ID = (SELECT GirisStokFisi_FID FROM __URETIM WHERE OZELKOD = CONVERT(varchar ,@_FaturaDT_ID))
    		DELETE STOKFISI WHERE StokFisi_ID = (SELECT CikisStokFisi_FID FROM __URETIM WHERE OZELKOD = CONVERT(varchar ,@_FaturaDT_ID))
    	END
    
    	IF((SELECT COUNT(*) FROM STOKFISI WHERE BELGENO = CONVERT(VARCHAR, @_FaturaDT_ID)) > 0)
    	BEGIN
    		DECLARE
    			@StokFisiSayisi INT = (SELECT COUNT(*) FROM STOKFISI WHERE BELGENO = CONVERT(VARCHAR, @_FaturaDT_ID)),
    			@Say INT = 1
    
    		DECLARE @StokFisiIdleri TABLE
    		(
    			ID INT IDENTITY,
    			StokFisID INT
    		)
    
    		INSERT INTO @StokFisiIdleri SELECT StokFisi_ID FROM STOKFISI WHERE BELGENO = CONVERT(VARCHAR, @_FaturaDT_ID)
    
    		WHILE(@Say <= @StokFisiSayisi)
    		BEGIN
    			DELETE STOKFISI WHERE StokFisi_ID = (SELECT StokFisID FROM @StokFisiIdleri WHERE ID = @Say)
    			SET @Say = @Say + 1
    		END
    	END
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GeraPOSBagliUretimSil.md`</small>
