# __GeraBelgeSerisiOlustur

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kullanıcı × firma için __BELGESERISISABLON'daki her türe BELGESERISI yoksa açar; seri = işlem kodunun büyük harfleri + sıfır dolgu + '/' (10 karakter).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KullaniciId` | int |  |
| 2 | `@FirmaId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BELGESERISI](../tablolar/BELGESERISI.md) — kolonlar: `Firma_FID, Grubu, IslemKodu, Kullanici_FID, SeriTipi`

## Okuduğu tablolar / view'lar

- [__BELGESERISISABLON](../tablolar/__BELGESERISISABLON.md) — kolonlar: `Grubu, IslemKodu`

## Çağırdığı prosedür / fonksiyonlar

[__BuyukHarfler](../fonksiyonlar/__BuyukHarfler.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2026-04-06 23:37:31 |
| SQL·test | sistem | A | 2026-11-13 08:52:11 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis, SQL·test  (hash dac6ee182c)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__GeraBelgeSerisiOlustur]
    (
    	@KullaniciId INT,
    	@FirmaId INT
    )
    AS
    BEGIN
    SET NOCOUNT ON;
    	DECLARE @Uzunluk INT = 10
    
    	DECLARE @Grubu VARCHAR(25), @IslemKodu VARCHAR(25)
    	DECLARE CRS_BelgeSerisi CURSOR FOR
    	SELECT Grubu, IslemKodu FROM __BELGESERISISABLON
    	OPEN CRS_BelgeSerisi
    	FETCH NEXT FROM CRS_BelgeSerisi INTO @Grubu, @IslemKodu
    	WHILE @@FETCH_STATUS = 0
    	BEGIN
    		DECLARE @SeriTipi VARCHAR(100) = (SELECT dbo.__BuyukHarfler(@IslemKodu))
    		DECLARE @SeriUzunlugu INT = (SELECT LEN(@SeriTipi))
    
    		-- BELGE SERISI YOK
    		IF((SELECT COUNT(BelgeSerisi_ID) FROM BELGESERISI WHERE Firma_FID = @FirmaId AND Kullanici_FID = @KullaniciId AND Grubu = @Grubu AND IslemKodu = @IslemKodu) <= 0)
    		BEGIN
    				INSERT INTO BELGESERISI (Firma_FID, Kullanici_FID, Grubu, IslemKodu, SeriTipi)
    				VALUES (
    					@FirmaId,
    					@KullaniciId,
    					@Grubu,
    					@IslemKodu,
    					(@SeriTipi + (SELECT REPLICATE('0', (@Uzunluk - (@SeriUzunlugu + 1)))) + '/')
    				)
    		END
    
    		FETCH NEXT FROM CRS_BelgeSerisi INTO @Grubu, @IslemKodu
    	END
    	CLOSE CRS_BelgeSerisi
    	DEALLOCATE CRS_BelgeSerisi
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__GeraBelgeSerisiOlustur.md`</small>
