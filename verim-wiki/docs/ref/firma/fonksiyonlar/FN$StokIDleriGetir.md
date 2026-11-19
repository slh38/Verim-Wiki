# FN$StokIDleriGetir

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Tüm stok ID'lerini parçalı virgüllü metin olarak döndürür (eski toplu işlem yardımcısı).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `idler` | varchar(8000) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:18 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 2242a71092)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE FUNCTION [dbo].[FN$StokIDleriGetir]()
    RETURNS @table_variable TABLE (
    								idler varchar(8000)
    								)
    AS
    BEGIN
    
    DECLARE @idler varchar(max) = ',';
    DECLARE @idler2 varchar(max) = '';
    DECLARE @idler3 varchar(max) = '';
    DECLARE @idler4 varchar(max) = '';
    DECLARE @idler5 varchar(max) = '';
    DECLARE @idler6 varchar(max) = '';
    DECLARE @idler7 varchar(max) = '';
    DECLARE @idler8 varchar(max) = '';
    DECLARE @idler9 varchar(max) = '';
    DECLARE @idler10 varchar(max) = '';
    DECLARE @idler11 varchar(max) = '';
    DECLARE @idler12 varchar(max) = '';
    DECLARE @idler13 varchar(max) = '';
    
    
    DECLARE @xID INT
    DECLARE IDLER CURSOR FOR SELECT StokKart_ID FROM STOKKART
    
    OPEN IDLER
    FETCH NEXT FROM IDLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	IF LEN(@idler) < 7980
    		SET @idler = @idler + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler2) < 7980
    		SET @idler2 = @idler2 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler3) < 7980
    		SET @idler3 = @idler3 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler4) < 7980
    		SET @idler4 = @idler4 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler5) < 7980
    		SET @idler5 = @idler5 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler6) < 7980
    		SET @idler6 = @idler6 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler7) < 7980
    		SET @idler7 = @idler7 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler8) < 7980
    		SET @idler8 = @idler8 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler9) < 7980
    		SET @idler9 = @idler9 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler10) < 7980
    		SET @idler10 = @idler10 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler11) < 7980
    		SET @idler11 = @idler11 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler12) < 7980
    		SET @idler12 = @idler12 + CAST(@xID as varchar(20)) + ',';
    
    	ELSE IF LEN(@idler13) < 7980
    		SET @idler13 = @idler13 + CAST(@xID as varchar(20)) + ',';
    
    	FETCH NEXT FROM IDLER INTO  @xID
    END
    CLOSE IDLER
    DEALLOCATE IDLER
    
    IF LEN(@idler) > 1
    	insert into @table_variable SELECT @idler;
    
    IF LEN(@idler2) > 1
    	insert into @table_variable SELECT @idler2;
    
    IF LEN(@idler3) > 1
    	insert into @table_variable SELECT @idler3;
    
    IF LEN(@idler4) > 1
    	insert into @table_variable SELECT @idler4;
    
    IF LEN(@idler5) > 1
    	insert into @table_variable SELECT @idler5;
    
    IF LEN(@idler6) > 1
    	insert into @table_variable SELECT @idler6;
    
    IF LEN(@idler7) > 1
    	insert into @table_variable SELECT @idler7;
    
    IF LEN(@idler8) > 1
    	insert into @table_variable SELECT @idler8;
    
    IF LEN(@idler9) > 1
    	insert into @table_variable SELECT @idler9;
    
    IF LEN(@idler10) > 1
    	insert into @table_variable SELECT @idler10;
    
    IF LEN(@idler11) > 1
    	insert into @table_variable SELECT @idler11;
    
    IF LEN(@idler12) > 1
    	insert into @table_variable SELECT @idler12;
    
    IF LEN(@idler13) > 1
    	insert into @table_variable SELECT @idler13;
    
    
    RETURN
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$StokIDleriGetir.md`</small>
