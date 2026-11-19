# __BuyukHarfler

**Tür:** Skaler Fonksiyon · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Metindeki yalnız A-Z büyük harflerini döner ('MH_TahsilFisi' → 'MHTF'); Türkçe harfleri (Ç, Ş, İ…) atar. master..spt_values ile özyinelemeli CTE.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | varchar(50) | OUTPUT |
| 1 | `@Deger` | varchar(50) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__GeraBelgeSerisiOlustur](../prosedurler/__GeraBelgeSerisiOlustur.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2026-04-06 23:37:26 |
| SQL·test | sistem | A | 2026-11-13 08:52:10 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis, SQL·test  (hash 44549397fe)"

    ````sql
    
    CREATE FUNCTION [dbo].[__BuyukHarfler]
    (
    	@Deger VARCHAR(50)
    )
    RETURNS VARCHAR(50)
    AS
    BEGIN
    
    	Declare @Val Varchar(100)
    	Set @Val=@Deger
    
    	Declare @RetCapWord varchar(100)
    	Set @RetCapWord=''
    
    	;WITH CTE AS
    	(
    		Select @Val As oldVal,1 As TotalLen,SUBSTRING(@Val,1,1) As newVal,
    		ASCII(SUBSTRING(@Val,1,1)) As AsciVal
    
    		UNION ALL
    
    		Select oldVal,TotalLen+1 As TotalLen,
    		substring(@Val,TotalLen+1,1) As newVal,
    		ASCII(SUBSTRING(@Val,TotalLen+1,1)) As AsciVal
    		From CTE
    		where CTE.TotalLen<=LEN(@Val)
    	)
    	Select @RetCapWord=@RetCapWord+newVal
    	From CTE
    	Inner Join master..spt_values as m on CTE.AsciVal=m.number and CTE.AsciVal between 65 and 90
    	RETURN @RetCapWord
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__BuyukHarfler.md`</small>
