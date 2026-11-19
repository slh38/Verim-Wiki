# __TablolardaVeriAra

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Adı verilen ön ekle başlayan kolonu olan bütün tablolarda bir değeri arar (dinamik SQL; ör. bir kartın kullanılıp kullanılmadığını, silinebilirliğini kontrol için).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@AranacakDeger` | nvarchar(max) |  |
| 2 | `@AranacakColumn` | nvarchar(max) |  |
| 3 | `@AranmayacakTabloAdi` | nvarchar(max) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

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
| eTic·Adım | eticaret | A | 2026-10-31 10:03:45 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1351ebca24)"

    ````sql
    
    CREATE  PROCEDURE [dbo].[__TablolardaVeriAra]
    	@AranacakDeger NVARCHAR(MAX),
    	@AranacakColumn NVARCHAR(MAX),
    	@AranmayacakTabloAdi NVARCHAR(MAX)
    AS
    BEGIN
    	SET NOCOUNT ON;
    	DECLARE @TabloAdlari TABLE
    	(
    		Id INT IDENTITY,
    		TabloAdi NVARCHAR(MAX)
    	)
    	DECLARE @Sorgular TABLE
    	(
    		Id INT IDENTITY,
    		Sorgu NVARCHAR(MAX),
    		TabloAdi NVARCHAR(MAX)
    	)
    
    	DECLARE @IslemVar BIT = 0
    	DECLARE @KontrolVerisi NVARCHAR(MAX) = @AranacakDeger
    	DECLARE @KontrolAlani NVARCHAR(MAX) = @AranacakColumn
    	DECLARE @HariciTabloAdi NVARCHAR(MAX) = @AranmayacakTabloAdi
    	DECLARE @DoluTablo NVARCHAR(MAX)
    	DECLARE @VeriSayisi NVARCHAR(MAX)
    
    	INSERT INTO @TabloAdlari SELECT TABLE_NAME FROM INFORMATION_SCHEMA.COLUMNS
    								WHERE COLUMN_NAME LIKE ''+@KontrolAlani+'%' GROUP BY TABLE_NAME
    
    	WHILE((SELECT COUNT(Id) FROM @TabloAdlari) > 0)
    	BEGIN
    
    		DECLARE @TabloAdi NVARCHAR(MAX) = (SELECT TOP 1 TabloAdi FROM @TabloAdlari)
    		DECLARE @PKey NVARCHAR(50) = (SELECT column_name as PRIMARYKEYCOLUMN
    									FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS AS TC
    									INNER JOIN INFORMATION_SCHEMA.KEY_COLUMN_USAGE AS KU ON TC.CONSTRAINT_TYPE = 'PRIMARY KEY' AND TC.CONSTRAINT_NAME = KU.CONSTRAINT_NAME
    									AND KU.table_name=@TabloAdi)
    
    		IF(@HariciTabloAdi IS NOT NULL)
    		BEGIN
    			IF(@HariciTabloAdi <> @TabloAdi)
    			BEGIN
    				INSERT INTO @Sorgular (Sorgu, TabloAdi) VALUES ('SELECT @VeriSayisi = CASE WHEN (SELECT COUNT(' + @PKey + ') FROM ' + @TabloAdi + ' WHERE ' + @KontrolAlani + ' = ' + @KontrolVerisi + ') > 0 THEN 1 ELSE 0 END', @TabloAdi)
    			END
    		END
    		ELSE
    		BEGIN
    			INSERT INTO @Sorgular (Sorgu, TabloAdi) VALUES ('SELECT @VeriSayisi = CASE WHEN (SELECT COUNT(' + @PKey + ') FROM ' + @TabloAdi + ' WHERE ' + @KontrolAlani + ' = ' + @KontrolVerisi + ') > 0 THEN 1 ELSE 0 END', @TabloAdi)
    		END
    
    		DELETE TOP (1) @TabloAdlari
    	END
    
    	WHILE(@IslemVar = 0)
    	BEGIN
    		IF((SELECT COUNT(Id) FROM @Sorgular) > 0)
    		BEGIN
    			DECLARE @SQLSorgusu NVARCHAR(MAX);
    			SET @SQLSorgusu = (SELECT TOP 1 Sorgu FROM @Sorgular WHERE Sorgu IS NOT NULL)
    			DECLARE @x NVARCHAR(MAX)
    
    			EXEC sys.sp_executesql
    			@SQLSorgusu, N'@VeriSayisi NVARCHAR(MAX) OUTPUT',
    			@VeriSayisi OUTPUT
    
    			IF(CONVERT(INT, @VeriSayisi) > 0)
    			BEGIN
    				SET @DoluTablo = (SELECT TOP 1 TabloAdi FROM @Sorgular WHERE Sorgu IS NOT NULL)
    				SET @IslemVar = 1
    			END
    			DELETE TOP (1) @Sorgular
    		END
    		ELSE
    		BEGIN
    			BREAK;
    		END
    	END
    
    	SELECT @IslemVar AS SONUC, @DoluTablo AS TabloAdi
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TablolardaVeriAra.md`</small>
