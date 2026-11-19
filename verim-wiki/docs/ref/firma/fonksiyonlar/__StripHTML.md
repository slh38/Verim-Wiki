# __StripHTML

**Tür:** Skaler Fonksiyon · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Metinden HTML etiketlerini temizler (pazar yeri ürün açıklamaları için).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | varchar(max) | OUTPUT |
| 1 | `@HTMLText` | varchar(max) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__AKAKCE](../viewler/__AKAKCE.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:21 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:43 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 9707a76bff)"

    ````sql
    
    	CREATE FUNCTION [dbo].[__StripHTML]
    
    (
    @HTMLText varchar(MAX)
    )
    RETURNS varchar(MAX)
    AS
    BEGIN
    DECLARE @Start  int
    DECLARE @End    int
    DECLARE @Length int
    declare @NewLine char(2)
    set @NewLine=char(13)+char(10)
    
    set @HTMLText = replace(@htmlText, '<br>',CHAR(13) + CHAR(10))
    set @HTMLText = replace(@htmlText, '<br/>',CHAR(13) + CHAR(10))
    set @HTMLText = replace(@htmlText, '<br />',CHAR(13) + CHAR(10))
    set @HTMLText = replace(@htmlText, '<li>','- ')
    set @HTMLText = replace(@htmlText, '</li>',CHAR(13) + CHAR(10))
    
    set @HTMLText = replace(@htmlText, '&rsquo;' collate Latin1_General_CS_AS, ''''  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&quot;' collate Latin1_General_CS_AS, '"'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&amp;' collate Latin1_General_CS_AS, '&'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&euro;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&lt;' collate Latin1_General_CS_AS, '<'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&gt;' collate Latin1_General_CS_AS, '>'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&oelig;' collate Latin1_General_CS_AS, 'oe'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&nbsp;' collate Latin1_General_CS_AS, ' '  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&copy;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&laquo;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&reg;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&plusmn;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&sup2;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&sup3;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&micro;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&middot;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&ordm;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&raquo;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&frac14;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&frac12;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&frac34;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&Aelig' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&Ccedil;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&Egrave;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&Eacute;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&Ecirc;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&Ouml;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&agrave;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&acirc;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&auml;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&aelig;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&ccedil;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&egrave;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&eacute;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&ecirc;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&euml;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&icirc;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&ocirc;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&ouml;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&divide;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&oslash;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&ugrave;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&uacute;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&ucirc;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&uuml;' collate Latin1_General_CS_AS, '�'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&quot;' collate Latin1_General_CS_AS, '"'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&amp;' collate Latin1_General_CS_AS, '&'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&lsaquo;' collate Latin1_General_CS_AS, '<'  collate Latin1_General_CS_AS)
    set @HTMLText = replace(@htmlText, '&rsaquo;' collate Latin1_General_CS_AS, '>'  collate Latin1_General_CS_AS)
    
    
    -- Remove anything between <STYLE> tags
    SET @Start = CHARINDEX('<STYLE', @HTMLText)
    SET @End = CHARINDEX('</STYLE>', @HTMLText, CHARINDEX('<', @HTMLText)) + 7
    SET @Length = (@End - @Start) + 1
    
    WHILE (@Start > 0 AND @End > 0 AND @Length > 0) BEGIN
    SET @HTMLText = STUFF(@HTMLText, @Start, @Length, '')
    SET @Start = CHARINDEX('<STYLE', @HTMLText)
    SET @End = CHARINDEX('</STYLE>', @HTMLText, CHARINDEX('</STYLE>', @HTMLText)) + 7
    SET @Length = (@End - @Start) + 1
    END
    
    -- Remove anything between <whatever> tags
    SET @Start = CHARINDEX('<', @HTMLText)
    SET @End = CHARINDEX('>', @HTMLText, CHARINDEX('<', @HTMLText))
    SET @Length = (@End - @Start) + 1
    
    WHILE (@Start > 0 AND @End > 0 AND @Length > 0) BEGIN
    SET @HTMLText = STUFF(@HTMLText, @Start, @Length, '')
    SET @Start = CHARINDEX('<', @HTMLText)
    SET @End = CHARINDEX('>', @HTMLText, CHARINDEX('<', @HTMLText))
    SET @Length = (@End - @Start) + 1
    END
    
    RETURN LTRIM(RTRIM(@HTMLText))
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__StripHTML.md`</small>
