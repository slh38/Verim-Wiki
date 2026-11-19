# SP$SeriNoArttir

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Seri numarasının sondaki sayısal kısmını 1 artırır ('FTS000123' → 'FTS000124'); nokta, virgül, tire ve artı ayraç sayılır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenSeriNo` | nvarchar(25) |  |
| 2 | `@artmisSeriNo` | nvarchar(25) | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md), [TGR_CEKBORDRODT_After_Insert](../triggerlar/TGR_CEKBORDRODT_After_Insert.md), [TGR_CEKBORDRO_After_Insert](../triggerlar/TGR_CEKBORDRO_After_Insert.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:47 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 111c5592e3)"

    ````sql
    
    
    
    CREATE PROC [SP$SeriNoArttir]
    (
    	@gelenSeriNo nvarchar(25),
    	@artmisSeriNo nvarchar(25) OUTPUT
    )
    AS
    
    BEGIN
    
    DECLARE @gelenSeriNo2 nvarchar(30),
    		@sonuc_Int bigint,
    		@i_INT smallint,
    		@j_INT smallint,
    		@k_INT smallint,
    		@numericPart_ch nvarchar(25),
    		@numericPart2_ch nvarchar(25),
    		@numericPart_int bigint,
    		@nonNumericPart_ch nvarchar(25)
    
    SET @gelenSeriNo2 = @gelenSeriNo;
    
    SET @i_INT = 1
    SET @j_INT = LEN(rtrim(@gelenSeriNo))
    
    -- sondaki nümerik alanı tespit et ve @numericPart_ch değişkenine ata
    -- baştaki non nümerik alanı bul ve @nonNumericPart_ch değişkenine ata
    SET @gelenSeriNo2 = REPLACE(@gelenSeriNo2, '.','m');
    SET @gelenSeriNo2 = REPLACE(@gelenSeriNo2, ',','m');
    SET @gelenSeriNo2 = REPLACE(@gelenSeriNo2, '-','m');
    SET @gelenSeriNo2 = REPLACE(@gelenSeriNo2, '+','m');
    
    WHILE @j_INT > 0
    BEGIN
    
    	-- SELECT @sonuc_Int = ISNUMERIC((SELECT SUBSTRING(@gelenSeriNo2, @j_INT, 1)))
    	--SELECT @sonuc_Int,(SELECT SUBSTRING(@gelenSeriNo2, @j_INT, 1))
    	--If @sonuc_Int = 1
    	SELECT @sonuc_Int = ISNUMERIC(RIGHT(@gelenSeriNo2, @i_INT))
    	if @sonuc_Int = 1
    		SET @numericPart_ch = RIGHT(@gelenSeriNo2,@i_INT)
    	else
    	begin
    		SET @nonNumericPart_ch = SUBSTRING(@gelenSeriNo, 1, @j_INT)
    		break;
    	end
    
    	SET @i_INT = @i_INT + 1
    	SET @j_INT = @j_INT - 1
    END
    
    -- SELECT @numericPart_ch, @nonNumericPart_ch, @i_INT, @j_INT
    
    
    SET @numericPart_int = CAST(@numericPart_ch AS bigint) + 1
    SET @numericPart2_ch = RTRIM(CAST(@numericPart_int AS nvarchar(25)))
    
    SET @i_INT = LEN(@numericPart_ch)
    SET @j_INT = LEN(@numericPart2_ch)
    SET @k_INT = 0
    SET @numericPart_ch = ''
    
    WHILE @k_INT < (@i_INT - @j_INT)
    BEGIN
    	SET @numericPart_ch = @numericPart_ch + '0'
    
    	SET @k_INT = @k_INT + 1
    END
    
    SET @numericPart_ch = @numericPart_ch + @numericPart2_ch
    
    
    if ((LTRIM(RTRIM (@numericPart_ch)) IS NULL) and (LTRIM(RTRIM (@numericPart_ch)) = '' )) AND ((LTRIM(RTRIM (@nonNumericPart_ch)) IS NULL) and (LTRIM(RTRIM (@nonNumericPart_ch)) = '' ))
    	SET @artmisSeriNo  = '000001'
    ELSE IF ((LTRIM(RTRIM (@numericPart_ch)) IS NULL) OR (LTRIM(RTRIM (@numericPart_ch)) = '' ))
    	SET @artmisSeriNo  = @gelenSeriNo + '00001';
    ELSE
    BEGIN
    	IF @nonNumericPart_ch IS NULL
    		SET @artmisSeriNo = @numericPart_ch
    	ELSE IF @numericPart_ch IS NULL
    		SET @artmisSeriNo = @nonNumericPart_ch
    	ELSE
    		SET @artmisSeriNo = @nonNumericPart_ch + @numericPart_ch
    END
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$SeriNoArttir.md`</small>
