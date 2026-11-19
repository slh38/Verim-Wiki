# SP$GetLastSeriNo

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Verilen tablo/alan/ön ek/işlem kodu için son seri numarasını dinamik SQL ile bulur (belge no üretimi).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@tabloAdi` | nvarchar(30) |  |
| 2 | `@alanAdi` | nvarchar(30) |  |
| 3 | `@firstChar` | nvarchar(30) |  |
| 4 | `@IslemKodu` | nvarchar(25) |  |
| 5 | `@sonSeriNo` | nvarchar(30) | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[SP$CheckSeriNo](../prosedurler/SP$CheckSeriNo.md), [SP$SeriNoArttir](../prosedurler/SP$SeriNoArttir.md)

## Bu nesneyi kullananlar

[SP$FaturaIrsaliyesiOlustur](../prosedurler/SP$FaturaIrsaliyesiOlustur.md), [TGR_CEKBORDRODT_After_Insert](../triggerlar/TGR_CEKBORDRODT_After_Insert.md), [TGR_CEKBORDRO_After_Insert](../triggerlar/TGR_CEKBORDRO_After_Insert.md), [TGR_FaturaDT_After_Insert](../triggerlar/TGR_FaturaDT_After_Insert.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md), [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__BankaIslemAl](../prosedurler/__BankaIslemAl.md), [__BankaIslemInsert](../prosedurler/__BankaIslemInsert.md), [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__Hayvan_Onliste_HayvanFaturaYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaYaz.md), [__irsaliyeCikisStokFisiKaydet](../prosedurler/__irsaliyeCikisStokFisiKaydet.md), [__irsaliyeGirisStokFisiKaydet](../prosedurler/__irsaliyeGirisStokFisiKaydet.md), [__KasaIslemInsert](../prosedurler/__KasaIslemInsert.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:48 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash fbc5cfea52)"

    ````sql
    
    CREATE PROC [SP$GetLastSeriNo]
    (
    	@tabloAdi nvarchar(30),  -- hangi tabloda seri no aranacak
    	@alanAdi nvarchar(30),   -- Seri numaranın yazıldığı alan adı
    	@firstChar nvarchar(30), -- aranacak seri numarasının ilk harfi
    	@IslemKodu nvarchar(25), -- her işlem kodunun seri numarası farklı yürür
    	@sonSeriNo nvarchar(30) OUTPUT
    )
    AS
    
    BEGIN
    IF @IslemKodu is null
    	SET @IslemKodu = '';
    
    
    	DECLARE @primaryKeyFieldName nvarchar(30),
    			@lastID nvarchar(10),
    			@SqlString nvarchar(500),
    			@paramTanimi nvarchar(500),
    			@tabloAdi_2 nvarchar(30),
    			@alanAdi_2 nvarchar(30),
    			@IslemKodu_2 nvarchar(25),
    			@trueFalse BIT,
    			@gelenSeriNo2 nvarchar(30),
    			@gelenSeriNo_ORJ nvarchar(30),
    			@sonuc_Int bigint,
    			@i_INT smallint,
    			@j_INT smallint,
    			@k_INT smallint,
    			@numericPart_ch nvarchar(25),
    			@numericPart2_ch nvarchar(25),
    			@numericPart_int bigint,
    			@nonNumericPart_ch nvarchar(25);
    
    SET @gelenSeriNo2 = @firstChar;
    SET @gelenSeriNo_ORJ = @firstChar;
    
    SET @i_INT = 1
    SET @j_INT = LEN(rtrim(@firstChar))
    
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
    		SET @nonNumericPart_ch = SUBSTRING(@firstChar, 1, @j_INT)
    		break;
    	end
    
    	SET @i_INT = @i_INT + 1
    	SET @j_INT = @j_INT - 1
    END;
    
    SET @firstChar = @nonNumericPart_ch;
    
    SET @tabloAdi_2 = @tabloAdi;
    SET	@alanAdi_2 = @alanAdi;
    SET	@IslemKodu_2 = @IslemKodu;
    
    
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
    
    SET @sonSeriNo = ''
    
    IF @firstChar IS NULL
    	SET @firstChar = ''
    
    SET @trueFalse = 1;
    
    WHILE( @trueFalse = 1 )
    BEGIN
    
    	IF (@IslemKodu = '' ) AND ((@firstChar NOT LIKE '%Web%'))
    		 SET @SqlString = N'SELECT  @lastIDOUT = MAX(' + @primaryKeyFieldName + ') FROM ' + @tabloAdi +' WHERE (' + @alanAdi +' LIKE ' + char(39) + @firstChar + '%' + char(39) + ') AND (' + @alanAdi + ' NOT LIKE ''web%'')';
    	ELSE IF (@firstChar LIKE '%Web%')
    		SET @SqlString = N'SELECT  @lastIDOUT = MAX(' + @primaryKeyFieldName + ') FROM ' + @tabloAdi +' WHERE (' + @alanAdi +' LIKE ' + char(39) + @firstChar + '%' + char(39) + ')';
    	ELSE
    		SET @SqlString = N'SELECT  @lastIDOUT = MAX(' + @primaryKeyFieldName + ') FROM ' + @tabloAdi +' WHERE (ISLEMKODU = ' + char(39) + @IslemKodu + char(39) + ') and (' + @alanAdi +' LIKE ' + char(39) + @firstChar + '%' + char(39) + ') AND (' + @alanAdi + ' NOT LIKE ''web%'')';
    	SET @paramTanimi = N'@lastIDOUT nvarchar(30) OUTPUT'
    	EXEC sp_executesql @SqlString, @paramTanimi, @lastIDOUT = @lastID OUTPUT
    
    
    	SET @SqlString = N'SELECT  @sonSeriNoOUT= ' + @alanAdi + ' FROM ' + @tabloAdi +' WHERE ' + @primaryKeyFieldName + ' =' + @lastID
    	SET @paramTanimi = N'@sonSeriNoOUT nvarchar(30) OUTPUT'
    	EXEC sp_executesql @SqlString, @paramTanimi, @sonSeriNoOUT = @sonSeriNo OUTPUT
    
    
    
    	EXEC SP$CheckSeriNo
    		@tabloAdi = @tabloAdi_2,
    		@alanAdi = @alanAdi_2,
    		@seriNoAranan = @sonSeriNo,
    		@islemkodu = @IslemKodu_2,
    		@id	= '',
    		@seriNoVarYok = @trueFalse OUTPUT
    
    
    	IF @trueFalse = 1
    	BEGIN
    		EXEC SP$SeriNoArttir
    				@gelenSeriNo = @sonSeriNo,
    				@artmisSeriNo = @firstChar OUTPUT
    		SET @sonSeriNo = @firstChar;
    	END
    
    	IF ((@sonSeriNo is null) OR (@sonSeriNo = ''))and (@trueFalse = 0)
    	BEGIN
    		EXEC SP$SeriNoArttir
    				@gelenSeriNo = @firstChar,
    				@artmisSeriNo = @firstChar OUTPUT
    		SET @sonSeriNo = @firstChar;
    	END;
    
    
    END;
    
    	SET @sonSeriNo = @firstChar;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$GetLastSeriNo.md`</small>
