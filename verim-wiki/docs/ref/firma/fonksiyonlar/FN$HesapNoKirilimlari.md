# FN$HesapNoKirilimlari

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Hesap kodunu noktalardan bölüp her kırılımı sırasıyla döner ('120.01.005' → 120 / 120.01 / 120.01.005, kirilimNo 1-3). MUHFISIDT trigger'larındaki döngünün fonksiyon hâli.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@hesapKodu` | varchar(30) |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `AltHesapKodu` | varchar(30) | ✓ |  |
| 2 | `kirilimNo` | smallint | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:15 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 5785d75ce3)"

    ````sql
    CREATE FUNCTION dbo.[FN$HesapNoKirilimlari]
    (
    	@hesapKodu varchar(30)
    )
    RETURNS  @table_variable TABLE (AltHesapKodu varchar(30), kirilimNo smallint)
    AS
    BEGIN
    	DECLARE @hesapKodu2		varchar(20),
    			@altHesapKodu	varchar(20),
    			@altHesapKodu2	varchar(20),
    			@curs1			int,
    			@curs2			int,
    			@count			int
    
    	SET @curs1		= 1
    	SET @curs2		= 1
    	SET @count		= 0
    
    	WHILE(@curs2 <> LEN(@hesapKodu) + 1)
    	BEGIN
    		SET @curs2 = CHARINDEX('.', @hesapKodu, @curs1)
    		IF @curs2 = 0
    			SET @curs2 = LEN(@hesapKodu)+1
    		SET @altHesapKodu = SUBSTRING(@hesapKodu, @curs1, @curs2-@curs1)
    
    		SET @curs1 = @curs2 + 1
    		SET @count = @count + 1
    		SET @altHesapKodu2 = CASE WHEN @altHesapKodu2 IS NULL then COALESCE(@altHesapKodu2, '') + @altHesapKodu ELSE @altHesapKodu2 + '.' + @altHesapKodu end
    		INSERT INTO  @table_variable VALUES(@altHesapKodu2, @count)
    	END
    
    	RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$HesapNoKirilimlari.md`</small>
