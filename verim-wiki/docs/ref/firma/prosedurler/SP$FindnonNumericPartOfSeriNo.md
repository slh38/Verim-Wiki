# SP$FindnonNumericPartOfSeriNo

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Seri numarasının sayısal olmayan önekini döner ('FTS000123' → 'FTS').

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenSeriNo` | nvarchar(25) |  |
| 2 | `@nonNumericPartOfSeriNo` | nvarchar(25) | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[TGR_FaturaDT_After_Insert](../triggerlar/TGR_FaturaDT_After_Insert.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash cdfc23aafe)"

    ````sql
    
    CREATE PROC dbo.[SP$FindnonNumericPartOfSeriNo]
    (
    	@gelenSeriNo nvarchar(25),
    	@nonNumericPartOfSeriNo nvarchar(25) OUTPUT
    )
    AS
    
    BEGIN
    DECLARE @sonuc_Int smallint,
    		@i_INT smallint,
    		@j_INT smallint,
    		@k_INT smallint,
    		@numericPart_ch nvarchar(25),
    		@unNumericPart_ch nvarchar(25),
    		@gelenSeriNo2 nvarchar(25);
    
    SET @i_INT = 1
    SET @j_INT = LEN(rtrim(@gelenSeriNo))
    SET @gelenSeriNo2 = @gelenSeriNo;
    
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
    		SET @unNumericPart_ch = SUBSTRING(@gelenSeriNo, 1, @j_INT)
    		break;
    	end
    
    	SET @i_INT = @i_INT + 1
    	SET @j_INT = @j_INT - 1
    END
    
    
    SET @numericPart_ch = RTRIM(@numericPart_ch)
    SET @unNumericPart_ch = RTRIM(@unNumericPart_ch)
    IF @unNumericPart_ch IS NULL
    	SET @unNumericPart_ch = ''
    
    SET @nonNumericPartOfSeriNo = @unNumericPart_ch
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$FindnonNumericPartOfSeriNo.md`</small>
