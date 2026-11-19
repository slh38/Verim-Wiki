# SP$EnableAllTriggers

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> SP$DisableAllTriggers'ın tersi.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b16b618049)"

    ````sql
    CREATE PROCEDURE dbo.[SP$EnableAllTriggers]
    AS
    DECLARE @string VARCHAR(8000)
    DECLARE @tableName VARCHAR(50)
    DECLARE @databaseName VARCHAR(50)
    
    SET @databaseName = (SELECT DB_NAME());
    
    DECLARE cur CURSOR
    
    FOR SELECT name AS tbname FROM sysobjects WHERE id IN(SELECT parent_obj FROM sysobjects WHERE xtype='tr')
    	OPEN cur
    	FETCH next FROM cur INTO @tableName
    	WHILE @@fetch_status = 0
    
    	BEGIN
    		SET @string ='Alter table ' + @tableName + ' Enable trigger all'
    		EXEC (@string)
    
    		FETCH next FROM cur INTO @tableName
    	END
    CLOSE cur
    
    
    SET @string ='ALTER DATABASE ' + @databaseName + ' SET RECURSIVE_TRIGGERS ON';
    EXEC (@string)
    
    
    
    DEALLOCATE cur
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$EnableAllTriggers.md`</small>
