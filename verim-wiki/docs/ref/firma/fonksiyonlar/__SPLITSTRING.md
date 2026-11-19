# __SPLITSTRING

**Tür:** Tablo Fonksiyonu · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Metni ayraçla bölen tablo fonksiyonu.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@KELIME` | varchar(8000) |  |
| 2 | `@AYRAC` | char(1) |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ID` 🔑 identity | int |  |  |
| 2 | `ITEMS` | varchar(8000) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:40 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:42 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5dabfdd458)"

    ````sql
    
    	CREATE FUNCTION DBO.__SPLITSTRING(@KELIME VARCHAR(8000), @AYRAC CHAR(1))
    	RETURNS @TEMPTABLE TABLE (ID INT IDENTITY, ITEMS VARCHAR(8000))
    	AS
    	BEGIN
    		DECLARE @ID INT
    		DECLARE @PARCA VARCHAR(8000)
    
    		SELECT @ID = 1
    
    		IF LEN(@KELIME) < 1 OR @KELIME IS NULL
    		BEGIN
    			RETURN
    		END
    
    		WHILE @ID != 0
    		BEGIN
    			SET @ID = CHARINDEX(@AYRAC, @KELIME)
    			IF @ID != 0
    			BEGIN
    				SET @PARCA = LEFT(@KELIME,@ID - 1)
    			END
    			ELSE
    			BEGIN
    				SET @PARCA = @KELIME
    			END
    
    			IF(LEN(@PARCA) > 0)
    			BEGIN
    				INSERT INTO @TEMPTABLE(ITEMS) VALUES(@PARCA)
    			END
    
    			SET @KELIME = RIGHT(@KELIME, LEN(@KELIME) - @ID)
    			IF LEN(@KELIME) = 0
    			BEGIN
    				BREAK
    			END
    		END
    		RETURN
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SPLITSTRING.md`</small>
