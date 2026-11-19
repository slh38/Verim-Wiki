# __UretimDetayliTumListe

**Tür:** Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Tüm emirlerin aşama ayrıntısı (bitmemiş aşamalar).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Uretim_FID` | int | ✓ |  |
| 2 | `Operator_FID` | int | ✓ |  |
| 3 | `AsamaId` | int | ✓ |  |
| 4 | `Sira` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__ASAMAURT](../tablolar/__ASAMAURT.md) — kolonlar: `UretimAsamaAdi_FID, Uretim_FID`
- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `Uretim_ID`
- [__URETIMBITTI](../tablolar/__URETIMBITTI.md) — kolonlar: `Uretim_FID`

## Çağırdığı prosedür / fonksiyonlar

[__UretimDetayli](../fonksiyonlar/__UretimDetayli.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:41 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:43 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c1555be6fb)"

    ````sql
    CREATE FUNCTION [dbo].[__UretimDetayliTumListe]
    (
    
    )
    RETURNS @UretimDetaylari TABLE
    (
    	[Uretim_FID] int NULL,
    	[Operator_FID] [int] NULL,
    	[AsamaId] int,
    	[Sira] [int] NULL
    	)
    AS
    BEGIN
    	DECLARE @uretim_ID int
    	DECLARE Crs_Uretim CURSOR FOR
    	SELECT __URETIM.Uretim_ID FROM __URETIM where __URETIM.Uretim_ID not in (Select __URETIMBITTI.Uretim_FID from __URETIMBITTI)
    	OPEN Crs_Uretim
    	FETCH NEXT FROM Crs_Uretim INTO @uretim_ID
    	WHILE @@FETCH_STATUS =0
    	BEGIN
    		declare @asamaId int
    		declare Crs_asama cursor for
    		select __ASAMAURT.UretimAsamaAdi_FID from __ASAMAURT where __ASAMAURT.Uretim_FID=@uretim_ID
    		open Crs_asama
    		fetch next from Crs_asama into @asamaId
    		while @@FETCH_STATUS= 0
    		begin
    			if((SELECT Count(*) FROM [dbo].[__UretimDetayli] (@uretim_ID, @asamaId, 1))!=0)
    			BEGIN
    			insert into @UretimDetaylari(Uretim_FID, Operator_FID, AsamaId, Sira)(SELECT [__UretimDetayli].Uretim_FID, [__UretimDetayli].BaslayanOperator_FID, @asamaId, [__UretimDetayli].Sira FROM [dbo].[__UretimDetayli] (@uretim_ID, @asamaId, 1))
    			END
    		fetch next from Crs_asama into @asamaId
    		end
    		close Crs_asama
    		deallocate Crs_asama
    
    
    	FETCH NEXT FROM Crs_Uretim INTO @uretim_ID
    	END
    	CLOSE Crs_Uretim
    	DEALLOCATE Crs_Uretim
    
    return
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimDetayliTumListe.md`</small>
