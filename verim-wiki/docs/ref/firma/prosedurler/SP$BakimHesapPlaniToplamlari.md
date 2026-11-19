# SP$BakimHesapPlaniToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> HESAPPLANI BORC/ALACAK'ı sıfırlayıp MUHFISIDT satırlarından (imleçle, hesap kodunun her kırılımına) yeniden kurar. Muhasebe fişi olmadığından etkisiz.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [HESAPPLANI](../tablolar/HESAPPLANI.md) — kolonlar: `ALACAK, BORC`

## Okuduğu tablolar / view'lar

- [MUHFISIDT](../tablolar/MUHFISIDT.md) — kolonlar: `ALACAK, BORC, HESAPKODU, MuhFisiDT_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:49 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:50 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d42c9b0bd8)"

    ````sql
    CREATE PROC [SP$BakimHesapPlaniToplamlari]
    AS
    
    BEGIN
    
    DECLARE @insertedBorc		decimal(18,6),
    		@insertedAlacak		decimal(18,6),
    		@insertedHesapKodu	varchar(20),
    		@altHesapKodu2		varchar(20),
    		@altHesapKodu		varchar(20),
    		@curs1				int,
    		@curs2				int
    
    UPDATE HESAPPLANI SET BORC = NULL,
    					ALACAK = NULL;
    
    DECLARE @xID INT
    DECLARE HesapPlanlari CURSOR FOR SELECT MuhFisiDT_ID, BORC, ALACAK, HESAPKODU FROM MUHFISIDT
    OPEN HesapPlanlari
    FETCH NEXT FROM HesapPlanlari INTO @xID, @insertedBorc, @insertedAlacak, @insertedHesapKodu
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	SET @curs1		= 1;
    	SET @curs2		= 1;
    	SET @altHesapKodu2 = NULL;
    	SET @altHesapKodu = NULL;
    
    	--SET @insertedHesapKodu = '191.01.18';
    	--SET @insertedBorc = 2.28;
    
    	WHILE(@curs2 <> LEN(@insertedHesapKodu) + 1 )
    	BEGIN
    		SET @curs2 = CHARINDEX('.', @insertedHesapKodu, @curs1)
    		IF @curs2 = 0
    			SET @curs2 = LEN(@insertedHesapKodu)+1
    		SET @altHesapKodu = SUBSTRING( @insertedHesapKodu ,@curs1 , @curs2 - @curs1 )
    
    
    		SET @curs1 = @curs2 + 1
    		SET @altHesapKodu2 = CASE WHEN @altHesapKodu2 IS NULL then COALESCE(@altHesapKodu2, '') + @altHesapKodu ELSE @altHesapKodu2 + '.' + @altHesapKodu end
    
    		--SELECT @insertedHesapKodu, @insertedBorc, @insertedAlacak, @altHesapKodu, @altHesapKodu2;
    
    		UPDATE HESAPPLANI SET BORC = coalesce(BORC, 0)   + coalesce(@insertedBorc, 0),
    							ALACAK = coalesce(ALACAK, 0) + coalesce(@insertedAlacak, 0)
    			WHERE HESAPPLANI.HESAPKODU = @altHesapKodu2
    	END
    
    	SET @insertedBorc = NULL;
    	SET @insertedAlacak = NULL;
    	SET @insertedHesapKodu = NULL;
    
    	FETCH NEXT FROM HesapPlanlari INTO  @xID, @insertedBorc, @insertedAlacak, @insertedHesapKodu;
    END
    CLOSE HesapPlanlari
    DEALLOCATE HesapPlanlari
    
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimHesapPlaniToplamlari.md`</small>
