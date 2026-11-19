# FN$BirimSetiOzeti

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Tüm birim setlerinin 'Birim=çarpan;' biçiminde metin özeti.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `BirimTanim_FID` | int | ✓ |  |
| 2 | `BirimSablon` | nvarchar(250) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BIRIMTANIM](../tablolar/BIRIMTANIM.md) — kolonlar: `BirimTanim_ID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanim_FID, CARPAN`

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
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 15e57e68dc)"

    ````sql
    
    
    CREATE FUNCTION [FN$BirimSetiOzeti]()
    RETURNS @FN$BirimSetiYeni TABLE
    (BirimTanim_FID int,
    BirimSablon Nvarchar(250))
    
    
    BEGIN
    	DECLARE
    	@BirimTanim_FID	int,
    	@BirimSablon Nvarchar(250),
    	@Birim Nvarchar(10),
    	@BirimKat decimal(18,6),
    	@Birim_id int
    
    
    DECLARE BIRIMSB CURSOR FOR SELECT BirimTanim_ID FROM dbo.BIRIMTANIM
    Open BIRIMSB
    
    FETCH NEXT FROM BIRIMSB
    INTO @Birim_id
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    		DECLARE BIRIMDETAY CURSOR FOR SELECT BIRIM,CARPAN FROM dbo.BIRIMTANIMDT Where BIRIMTANIMDT.BirimTanim_FID=@Birim_id
    		OPEN BIRIMDETAY
    		SET @BirimSablon=''
    		FETCH NEXT FROM BIRIMDETAY INTO @Birim,@BirimKat
    		WHILE @@FETCH_STATUS <> -1
    		BEGIN
    
    		SET @BirimSablon = @BirimSablon + @Birim + 'x' + cast(CAST(@BirimKat as float) as varchar)+';'
    
    		FETCH NEXT FROM BIRIMDETAY INTO @Birim,@BirimKat
    		END
    		CLOSE BIRIMDETAY
    		DEALLOCATE BIRIMDETAY
    
    INSERT INTO @FN$BirimSetiYeni(BirimTanim_FID,BirimSablon)
    	Select @Birim_id,@BirimSablon
    
    FETCH NEXT FROM BIRIMSB INTO @Birim_id
    END
    
    CLOSE BIRIMSB
    DEALLOCATE BIRIMSB
    
    RETURN
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$BirimSetiOzeti.md`</small>
