# SP$CheckSeriNo

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Verilen tablo/alanda belge numarasının (ör. FATURANO) başka kayıtta kullanılıp kullanılmadığını döndürür; lot/seri ile ilgisi yok. Dinamik SQL'i metin birleştirerek kurar — parametreler dışarıdan gelirse SQL enjeksiyonuna açık. SP$GetLastSeriNo çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@tabloAdi` | nvarchar(30) |  |
| 2 | `@alanAdi` | nvarchar(30) |  |
| 3 | `@seriNoAranan` | nvarchar(30) |  |
| 4 | `@islemkodu` | nvarchar(30) |  |
| 5 | `@id` | nvarchar(10) |  |
| 6 | `@seriNoVarYok` | bit | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash f35a73d6a5)"

    ````sql
    
    
    CREATE PROC dbo.[SP$CheckSeriNo]
    (
    	@tabloAdi nvarchar(30),
    	@alanAdi nvarchar(30),
    	@seriNoAranan nvarchar(30),
    	@islemkodu nvarchar(30),
    	@id	nvarchar(10),
    	@seriNoVarYok bit OUTPUT
    )
    AS
    
    BEGIN
    	DECLARE @primaryKeyFieldName nvarchar(30),
    			@seriNo nvarchar(30),
    			@SqlString nvarchar(500),
    			@paramTanimi nvarchar(500)
    	SET @seriNo = 'rr4sd54cwecv32ge2'
    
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
    
    SET @id = COALESCE(@id, '0')
    
    IF @id = ''
    	SET @id = '0'
    
    IF @islemkodu = ''
    	 SET @SqlString = N'SELECT @seriNoOUT = ' + @alanAdi + ' FROM ' + @tabloAdi +' WHERE (' + @primaryKeyFieldName + ' != ' + @id + ') AND ('+ @alanAdi + ' = ' + char(39) + @seriNoAranan + char(39) + ')'
    ELSE SET @SqlString = N'SELECT @seriNoOUT = ' + @alanAdi + ' FROM ' + @tabloAdi +' WHERE (ISLEMKODU = ' + char(39) + @islemkodu + char(39) + ') AND (' + @alanAdi +' = ' + char(39) + @seriNoAranan + char(39) + ') AND (' + @primaryKeyFieldName + ' != ' + @id + ')'
    SET @paramTanimi = N'@seriNoOUT nvarchar(30) OUTPUT'
    EXEC sp_executesql @SqlString, @paramTanimi, @seriNoOUT = @seriNo OUTPUT
    
    if(@seriNo = 'rr4sd54cwecv32ge2') OR (@seriNo = '')
    	SET @seriNoVarYok = 0
    else
    	SET @seriNoVarYok = 1
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$CheckSeriNo.md`</small>
