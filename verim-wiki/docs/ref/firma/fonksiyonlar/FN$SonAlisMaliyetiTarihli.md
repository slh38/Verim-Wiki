# FN$SonAlisMaliyetiTarihli

**Tür:** Skaler Fonksiyon · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Belirli bir tarihe kadarki son alış maliyeti.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | decimal(18,6) | OUTPUT |
| 1 | `@StokKart_ID` | int |  |
| 2 | `@Tarih` | date |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `DVZBIRIMMALIYETI, FaturaDT_ID, ISLEMKODU, ISLEMTARIHI, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `DVZBIRIMMALIYETI, ISLEMKODU, ISLEMTARIHI, StokFisiDT_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-05 18:20:06 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-10-05 18:23:39 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | B | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | C | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | B | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Brango  (hash 9022e65c3e)"

    ````sql
    
    
    
    CREATE FUNCTION [dbo].[FN$SonAlisMaliyetiTarihli] (@StokKart_ID int, @Tarih Date)
    RETURNS decimal(18,6) AS
    
    BEGIN
    	DECLARE @SonSatis DECIMAL(18,6),
    			@KdvDurumu varchar(10),
    			@KdvOrani DECIMAL(18,6),
    			@F_Tarihi Date,
    			@S_Tarihi Date
    
    	Select Top(1) @F_Tarihi = ISLEMTARIHI from FATURADT Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='FT_Alis' or ISLEMKODU ='FT_Mustahsil') Order by ISLEMTARIHI DESC,FaturaDT_ID DESC
    	Select Top(1) @S_Tarihi = ISLEMTARIHI from STOKFISIDT Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='ST_Devir' or ISLEMKODU ='ST_MalSayimi' or ISLEMKODU ='ST_UretimGiris'  OR ISLEMKODU='ST_FasondanCekilen') Order by ISLEMTARIHI DESC,StokFisiDT_ID DESC
    
    	if (@F_Tarihi > @S_Tarihi) or (@S_Tarihi is null)
    		begin
    			SELECT Top(1) @SonSatis = DVZBIRIMMALIYETI
    			From FATURADT FD
    			Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='FT_Alis' or ISLEMKODU ='FT_Mustahsil')
    			Order by ISLEMTARIHI DESC,FaturaDT_ID DESC
    		end else begin
    			SELECT Top(1) @SonSatis = DVZBIRIMMALIYETI
    			From STOKFISIDT SD
    			Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='ST_Devir' or ISLEMKODU ='ST_MalSayimi' or ISLEMKODU ='ST_UretimGiris' or  ISLEMKODU='ST_FasondanCekilen')
    			Order by ISLEMTARIHI DESC,StokFisiDT_ID DESC
    		end
    
    RETURN @SonSatis
    
    END
    ````

??? note "Sürüm B — eTic·DBMob, Ürt·Zelmira  (hash b1d12032ee)"

    ````sql
    
    
    
    CREATE FUNCTION [FN$SonAlisMaliyetiTarihli] (@StokKart_ID int, @Tarih Date)
    RETURNS decimal(18,6) AS
    
    BEGIN
    	DECLARE @SonSatis DECIMAL(18,6),
    			@KdvDurumu varchar(10),
    			@KdvOrani DECIMAL(18,6),
    			@F_Tarihi Date,
    			@S_Tarihi Date
    
    	Select Top(1) @F_Tarihi = ISLEMTARIHI from FATURADT Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='FT_Alis' or ISLEMKODU ='FT_Mustahsil') Order by ISLEMTARIHI DESC,FaturaDT_ID DESC
    	Select Top(1) @S_Tarihi = ISLEMTARIHI from STOKFISIDT Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='ST_Devir' or ISLEMKODU ='ST_MalSayim' or ISLEMKODU ='ST_UretimGiris') Order by ISLEMTARIHI DESC,StokFisiDT_ID DESC
    
    	if (@F_Tarihi > @S_Tarihi) or (@S_Tarihi is null)
    		begin
    			SELECT Top(1) @SonSatis = DVZBIRIMMALIYETI
    			From FATURADT FD
    			Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='FT_Alis' or ISLEMKODU ='FT_Mustahsil')
    			Order by ISLEMTARIHI DESC,FaturaDT_ID DESC
    		end else begin
    			SELECT Top(1) @SonSatis = DVZBIRIMMALIYETI
    			From STOKFISIDT SD
    			Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='ST_Devir' or ISLEMKODU ='ST_MalSayim' or ISLEMKODU ='ST_UretimGiris')
    			Order by ISLEMTARIHI DESC,StokFisiDT_ID DESC
    		end
    
    RETURN @SonSatis
    
    END
    
    
    
    ````

??? note "Sürüm C — Ürt·Elitra  (hash 08dbcc249f)"

    ````sql
    
    
    
    CREATE FUNCTION [dbo].[FN$SonAlisMaliyetiTarihli] (@StokKart_ID int, @Tarih Date)
    RETURNS decimal(18,6) AS
    
    BEGIN
    	DECLARE @SonSatis DECIMAL(18,6),
    			@KdvDurumu varchar(10),
    			@KdvOrani DECIMAL(18,6),
    			@F_Tarihi Date,
    			@S_Tarihi Date
    
    	Select Top(1) @F_Tarihi = ISLEMTARIHI from FATURADT Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='FT_Alis' or ISLEMKODU ='FT_Mustahsil') Order by ISLEMTARIHI DESC,FaturaDT_ID DESC
    	Select Top(1) @S_Tarihi = ISLEMTARIHI from STOKFISIDT Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='ST_Devir' or ISLEMKODU ='ST_MalSayim' or ISLEMKODU ='ST_UretimGiris'  OR ISLEMKODU='ST_FasondanCekilen') Order by ISLEMTARIHI DESC,StokFisiDT_ID DESC
    
    	if (@F_Tarihi > @S_Tarihi) or (@S_Tarihi is null)
    		begin
    			SELECT Top(1) @SonSatis = DVZBIRIMMALIYETI
    			From FATURADT FD
    			Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='FT_Alis' or ISLEMKODU ='FT_Mustahsil')
    			Order by ISLEMTARIHI DESC,FaturaDT_ID DESC
    		end else begin
    			SELECT Top(1) @SonSatis = DVZBIRIMMALIYETI
    			From STOKFISIDT SD
    			Where StokKart_FID = @StokKart_ID and ISLEMTARIHI <= @Tarih and (ISLEMKODU ='ST_Devir' or ISLEMKODU ='ST_MalSayim' or ISLEMKODU ='ST_UretimGiris' or  ISLEMKODU='ST_FasondanCekilen')
    			Order by ISLEMTARIHI DESC,StokFisiDT_ID DESC
    		end
    
    RETURN @SonSatis
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$SonAlisMaliyetiTarihli.md`</small>
