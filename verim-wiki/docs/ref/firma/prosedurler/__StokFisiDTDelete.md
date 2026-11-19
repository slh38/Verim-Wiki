# __StokFisiDTDelete

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir stok fişinin tüm satırlarını ve fişi siler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokFisi_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md)
- [STOKFISIDT](../tablolar/STOKFISIDT.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash d3a44310cd)"

    ````sql
    CREATE PROCEDURE [dbo].[__StokFisiDTDelete]
    	@StokFisi_FID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	declare @stokFisiDT_ID int
    	declare stokFisiDtCursor cursor for select sDt.StokFisiDT_ID from STOKFISIDT as sDt with(nolock) where sDt.StokFisi_FID = @StokFisi_FID
    	open stokFisiDtCursor
    	fetch next from stokFisiDtCursor
    	into @stokFisiDT_ID
    	while @@FETCH_STATUS=0
    	begin
    		delete STOKFISIDT with (readpast) where StokFisiDT_ID = @stokFisiDT_ID
    		fetch next from stokFisiDtCursor into @stokFisiDT_ID
    	end
    	close stokFisiDtCursor
    	deallocate stokFisiDtCursor
    
    	delete STOKFISI with (readpast) where StokFisi_ID=@StokFisi_FID
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__StokFisiDTDelete.md`</small>
