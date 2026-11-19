# SP$VarmiTablodaArananID

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Tablonun kümelenmiş anahtarını sistem kataloğundan bulup verilen ID'nin var olup olmadığını dinamik SQL ile döner.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@tabloAdi` | nvarchar(30) |  |
| 2 | `@arananID` | nvarchar(10) |  |
| 3 | `@outputValue` | bit | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash e9ddbf0b41)"

    ````sql
    
    CREATE PROC dbo.[SP$VarmiTablodaArananID]
    (
    	@tabloAdi nvarchar(30),
    	@arananID nvarchar(10),
    	@outputValue bit OUTPUT
    )
    AS
    
    BEGIN
    
    DECLARE @primaryKeyFieldName nvarchar(30),
    		@sonuc int,
    		@SqlString nvarchar(500),
    		@paramTanimi nvarchar(500)
    
    SELECT @primaryKeyFieldName = [name]
      FROM syscolumns
     WHERE [id] IN (SELECT [id]
                      FROM sysobjects
                     WHERE [name] = @tabloAdi)
       AND colid IN (SELECT SIK.colid
                       FROM sysindexkeys SIK
                       JOIN sysobjects SO ON SIK.[id] = SO.[id]
                      WHERE SIK.indid = 1
                        AND SO.[name] = @tabloAdi)
    
    
    SET @SqlString = N'SELECT @outputValueOUT = ' + @primaryKeyFieldName +  ' FROM ' + @tabloAdi +' WHERE ' + @primaryKeyFieldName +' =' + CAST((@arananID) as nvarchar(10))
    SET @paramTanimi = N'@outputValueOUT int OUTPUT'
    EXEC sp_executesql @SqlString, @paramTanimi, @outputValueOUT = @sonuc OUTPUT
    
    SET @sonuc = COALESCE(LTRIM(RTRIM(@sonuc)),0)
    
    IF @sonuc = 0
    	SET @outputValue = 0
    ELSE
    	SET @outputValue = 1
    
    END
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$VarmiTablodaArananID.md`</small>
