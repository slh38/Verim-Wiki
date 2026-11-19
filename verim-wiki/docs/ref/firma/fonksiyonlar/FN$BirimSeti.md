# FN$BirimSeti

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir birim setinin birimlerini eski üç birim (A/B/C) biçiminde döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@BirimTanim_ID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `BirimTanim_FID` | int | ✓ |  |
| 2 | `BirimA` | nvarchar(10) | ✓ |  |
| 3 | `BirimAKat` | decimal(18,6) | ✓ |  |
| 4 | `BirimB` | nvarchar(10) | ✓ |  |
| 5 | `BirimBKat` | decimal(18,6) | ✓ |  |
| 6 | `BirimC` | nvarchar(10) | ✓ |  |
| 7 | `BirimCKat` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanim_FID, CARPAN`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:19 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 0b1aa01b07)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$BirimSeti](@BirimTanim_ID as Int)
    RETURNS @FN$BirimSeti TABLE
    (BirimTanim_FID int,
    BirimA Nvarchar(10),
    BirimAKat decimal(18,6),
    BirimB Nvarchar(10),
    BirimBKat decimal(18,6),
    BirimC Nvarchar(10),
    BirimCKat Decimal(18,6))
    
    
    BEGIN
    	DECLARE
    	@BirimTanim_FID	int,
    	@Birim Nvarchar(10),
    	@BirimKat decimal(18,6),
    	@BirimA Nvarchar(10),
    	@BirimAKat decimal(18,6),
    	@BirimB Nvarchar(10),
    	@BirimBKat decimal(18,6),
    	@BirimC Nvarchar(10),
    	@BirimCKat Decimal(18,6),
    	@x int
    
    
    
    DECLARE BIRIMTANIMDT CURSOR FOR SELECT dbo.BIRIMTANIMDT.BIRIM,dbo.BIRIMTANIMDT.CARPAN FROM dbo.BIRIMTANIMDT Where BIRIMTANIMDT.BirimTanim_FID=@BirimTanim_ID
    
    --DECLARE DETAY CURSOR FOR SELECT @Borc = Borc,@VADE = VADESI ,@ISLEMTARIHI=TARIH FROM CARIEXTR  WHERE CariKart_FID = @cariKart_ID and BORC>0
    
    SET @x=0
    OPEN BIRIMTANIMDT
    
    FETCH NEXT FROM BIRIMTANIMDT INTO @Birim,@BirimKat
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	SET @x=@x+1
    	IF @x=1
    	BEGIN
    	SET @BirimA=@Birim
    	SET @BirimAKat=@BirimKat
    	END
    
    	IF @x=2
    	BEGIN
    	SET @BirimB=@Birim
    	SET @BirimBKat=@BirimKat
    	END
    
    	IF @x=3
    	BEGIN
    	SET @BirimC=@Birim
    	SET @BirimCKat=@BirimKat
    	END
    
    
    FETCH NEXT FROM BIRIMTANIMDT INTO @Birim,@BirimKat
    END
    CLOSE BIRIMTANIMDT
    
    INSERT INTO @FN$BirimSeti (BirimTanim_FID,BirimA,BirimAKat,BirimB,BirimBKat,BirimC,BirimCKat)
    	Select @BirimTanim_ID,@BirimA,@BirimAKat,@BirimB,@BirimBKat,@BirimC,@BirimCKat
    
    --INSERT INTO @CARI_VALOR (CariKart_FID,GunSayisi)
    
    RETURN
    
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$BirimSeti.md`</small>
