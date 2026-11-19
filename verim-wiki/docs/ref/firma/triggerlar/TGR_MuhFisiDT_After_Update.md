# TGR_MuhFisiDT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Hesap kodu değişirse eski kodun kırılımlarından düşüp yenisine ekler; kod aynıysa farkı (yeni − eski) ekler. Hesap kodu NULL'dan değere ya da değerden NULL'a değişirse iki karşılaştırma da UNKNOWN döner ve HESAPPLANI güncellenmez. Tek satır varsayar.

## Trigger bilgisi

- **Tablo:** [MUHFISIDT](../tablolar/MUHFISIDT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [HESAPPLANI](../tablolar/HESAPPLANI.md) — kolonlar: `ALACAK, BORC`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c9c84060b9)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_MuhFisiDT_After_Update]
       ON  [dbo].[MUHFISIDT]
       AFTER UPDATE
    AS
    BEGIN
    SET NOCOUNT ON;
    
    DECLARE @deletedBorc		decimal(18,6),
    		@deletedAlacak		decimal(18,6),
    		@insertedBorc		decimal(18,6),
    		@insertedAlacak		decimal(18,6),
    		@deletedHesapKodu	varchar(20),
    		@insertedHesapKodu	varchar(20),
    		@altHesapKodu2		varchar(20),
    		@altHesapKodu		varchar(20),
    		@curs1				int,
    		@curs2				int
    
    SELECT  @insertedBorc		= BORC,
    		@insertedAlacak		= ALACAK,
    		@insertedHesapKodu	= HESAPKODU
    	FROM inserted
    
    SELECT  @deletedBorc		= BORC,
    		@deletedAlacak		= ALACAK,
    		@deletedHesapKodu	= HESAPKODU
    	FROM deleted
    
    SET @curs1 = 1
    SET @curs2 = 1
    
    IF @insertedHesapKodu <> @deletedHesapKodu
    BEGIN
    	WHILE(@curs2 <> LEN(@deletedHesapKodu)+1 )
    	BEGIN
    		SET @curs2 = CHARINDEX('.', @deletedHesapKodu, @curs1)
    		IF @curs2 = 0
    			SET @curs2 = LEN(@deletedHesapKodu)+1
    		SET @altHesapKodu = SUBSTRING( @deletedHesapKodu ,@curs1 , @curs2-@curs1 )
    
    		SET @curs1 = @curs2 +1
    		SET @altHesapKodu2 = CASE WHEN @altHesapKodu2 IS NULL then COALESCE(@altHesapKodu2, '') + @altHesapKodu ELSE @altHesapKodu2 + '.' + @altHesapKodu end
    
    		UPDATE HESAPPLANI SET BORC = coalesce(BORC, 0)    - coalesce(@deletedBorc, 0),
    							ALACAK = coalesce(ALACAK, 0)  - coalesce(@deletedAlacak, 0)
    			WHERE HESAPPLANI.HESAPKODU = @altHesapKodu2
    	END
    
    
    	SET @curs1		= 1
    	SET @curs2		= 1
    	SET @altHesapKodu2 = NULL;
    	SET @altHesapKodu = NULL;
    
    	WHILE(@curs2 <> LEN(@insertedHesapKodu)+1 )
    	BEGIN
    		SET @curs2 = CHARINDEX('.', @insertedHesapKodu, @curs1)
    		IF @curs2 = 0
    			SET @curs2 = LEN(@insertedHesapKodu)+1
    		SET @altHesapKodu = SUBSTRING( @insertedHesapKodu ,@curs1 , @curs2-@curs1 )
    
    		--SELECT @curs1, @curs2-@curs1, @altHesapKodu
    		SET @curs1 = @curs2 +1
    		SET @altHesapKodu2 = CASE WHEN @altHesapKodu2 IS NULL then COALESCE(@altHesapKodu2, '') + @altHesapKodu ELSE @altHesapKodu2 + '.' + @altHesapKodu end
    
    	UPDATE HESAPPLANI SET BORC = coalesce(BORC, 0)   + coalesce(@insertedBorc, 0),
    						ALACAK = coalesce(ALACAK, 0) + coalesce(@insertedAlacak, 0)
    		WHERE HESAPPLANI.HESAPKODU = @altHesapKodu2
    	END
    
    END
    ELSE
    IF @insertedHesapKodu = @deletedHesapKodu
    BEGIN
    	WHILE(@curs2 <> LEN(@insertedHesapKodu)+1 )
    	BEGIN
    		SET @curs2 = CHARINDEX('.', @insertedHesapKodu, @curs1)
    		IF @curs2 = 0
    			SET @curs2 = LEN(@insertedHesapKodu)+1
    		SET @altHesapKodu = SUBSTRING( @insertedHesapKodu ,@curs1 , @curs2-@curs1 )
    
    		SET @curs1 = @curs2 +1
    		SET @altHesapKodu2 = CASE WHEN @altHesapKodu2 IS NULL then COALESCE(@altHesapKodu2, '') + @altHesapKodu ELSE @altHesapKodu2 + '.' + @altHesapKodu end
    
    		UPDATE HESAPPLANI SET BORC = coalesce(BORC, 0)   + coalesce(@insertedBorc, 0) - coalesce(@deletedBorc, 0),
    							ALACAK = coalesce(ALACAK, 0) + coalesce(@insertedAlacak, 0) - coalesce(@deletedAlacak, 0)
    			WHERE HESAPPLANI.HESAPKODU = @altHesapKodu2
    	END
    END
    
    ------------------------------------------------------------------------------------------------------------------------
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_MuhFisiDT_After_Update.md`</small>
