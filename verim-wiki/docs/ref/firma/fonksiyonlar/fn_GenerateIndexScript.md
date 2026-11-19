# fn_GenerateIndexScript

**Tür:** Skaler Fonksiyon · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> İndekslerin CREATE INDEX betiğini üretir (yönetim aracı).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | nvarchar(max) | OUTPUT |
| 1 | `@SchemaName` | sysname |  |
| 2 | `@TableName` | sysname |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-05 18:20:26 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-10-05 18:23:39 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Elitra, Ürt·Brango  (hash 70354f2cd4)"

    ````sql
    
    CREATE FUNCTION [dbo].[fn_GenerateIndexScript]
    (
        @SchemaName SYSNAME,
        @TableName  SYSNAME
    )
    RETURNS NVARCHAR(MAX)
    AS
    BEGIN
    
        DECLARE @ObjectId INT;
        DECLARE @Result NVARCHAR(MAX);
    
        SET @ObjectId = OBJECT_ID(
            QUOTENAME(@SchemaName) + '.' + QUOTENAME(@TableName)
        );
    
        IF @ObjectId IS NULL
            RETURN '-- Table not found: ' +
                   QUOTENAME(@SchemaName) + '.' +
                   QUOTENAME(@TableName);
    
        SET @Result = '';
    
        /*
            INDEXLER
        */
        SELECT @Result = @Result +
            CHAR(13) + CHAR(10) +
            'CREATE ' +
            CASE
                WHEN i.is_unique = 1 AND i.type = 2 THEN 'UNIQUE '
                ELSE ''
            END +
            CASE
                WHEN i.type = 1 THEN 'CLUSTERED '
                WHEN i.type = 2 THEN 'NONCLUSTERED '
                ELSE ''
            END +
            'INDEX ' + QUOTENAME(i.name) +
            ' ON ' +
            QUOTENAME(@SchemaName) + '.' +
            QUOTENAME(@TableName) +
            ' (' +
    
            /*
                KEY COLUMNS
            */
            STUFF(
            (
                SELECT
                    ', ' + QUOTENAME(c.name) +
                    CASE
                        WHEN ic.is_descending_key = 1
                            THEN ' DESC'
                        ELSE ' ASC'
                    END
                FROM sys.index_columns ic
                INNER JOIN sys.columns c
                    ON c.object_id = ic.object_id
                    AND c.column_id = ic.column_id
                WHERE ic.object_id = i.object_id
                  AND ic.index_id = i.index_id
                  AND ic.key_ordinal > 0
                ORDER BY ic.key_ordinal
                FOR XML PATH(''), TYPE
            ).value('.', 'NVARCHAR(MAX)'), 1, 2, '') +
    
            ')' +
    
            /*
                INCLUDE COLUMNS
            */
            CASE
                WHEN EXISTS
                (
                    SELECT 1
                    FROM sys.index_columns ic
                    WHERE ic.object_id = i.object_id
                      AND ic.index_id = i.index_id
                      AND ic.is_included_column = 1
                )
                THEN
                    ' INCLUDE (' +
    
                    STUFF(
                    (
                        SELECT
                            ', ' + QUOTENAME(c.name)
                        FROM sys.index_columns ic
                        INNER JOIN sys.columns c
                            ON c.object_id = ic.object_id
                            AND c.column_id = ic.column_id
                        WHERE ic.object_id = i.object_id
                          AND ic.index_id = i.index_id
                          AND ic.is_included_column = 1
                        ORDER BY ic.index_column_id
                        FOR XML PATH(''), TYPE
                    ).value('.', 'NVARCHAR(MAX)'), 1, 2, '') +
    
                    ')'
                ELSE ''
            END +
    
            /*
                FILTER
            */
            CASE
                WHEN i.has_filter = 1
                    THEN ' WHERE ' + i.filter_definition
                ELSE ''
            END +
    
            /*
                OPTIONS
            */
            ' WITH (' +
    
            'PAD_INDEX = ' +
            CASE
                WHEN i.is_padded = 1 THEN 'ON'
                ELSE 'OFF'
            END +
    
            ', FILLFACTOR = ' +
            CAST(
                CASE
                    WHEN i.fill_factor = 0
                        THEN 0
                    ELSE i.fill_factor
                END
                AS VARCHAR(3)
            ) +
    
            ', IGNORE_DUP_KEY = ' +
            CASE
                WHEN i.ignore_dup_key = 1 THEN 'ON'
                ELSE 'OFF'
            END +
    
            ', ALLOW_ROW_LOCKS = ' +
            CASE
                WHEN i.allow_row_locks = 1 THEN 'ON'
                ELSE 'OFF'
            END +
    
            ', ALLOW_PAGE_LOCKS = ' +
            CASE
                WHEN i.allow_page_locks = 1 THEN 'ON'
                ELSE 'OFF'
            END +
    
            ')' +
    
            /*
                DISABLED INDEX
            */
            CASE
                WHEN i.is_disabled = 1
                THEN
                    ';' + CHAR(13) + CHAR(10) +
                    'ALTER INDEX ' + QUOTENAME(i.name) +
                    ' ON ' +
                    QUOTENAME(@SchemaName) + '.' +
                    QUOTENAME(@TableName) +
                    ' DISABLE;'
                ELSE
                    ';'
            END
    
        FROM sys.indexes i
        WHERE i.object_id = @ObjectId
          AND i.type IN (1, 2)
          AND i.is_primary_key = 0
          AND i.is_unique_constraint = 0
        ORDER BY i.index_id;
    
    
        RETURN @Result;
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/fn_GenerateIndexScript.md`</small>
