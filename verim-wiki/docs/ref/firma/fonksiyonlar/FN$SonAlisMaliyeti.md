# FN$SonAlisMaliyeti

**Tür:** Skaler Fonksiyon · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun son alış birim maliyeti (FATURADT alış + STOKFISIDT giriş; son tarihteki ağırlıklı ortalama).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | decimal(18,6) | OUTPUT |
| 1 | `@StokKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `DVZTOPLAMMALIYET, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `DVZTOPLAMMALIYET, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$FaturaAfterInsertTriggerYerine](../prosedurler/SP$FaturaAfterInsertTriggerYerine.md), [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md), [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-05 18:19:55 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-10-05 18:23:39 |
| Topt·V8 | toptan | A | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | B | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | C | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | B | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Brango  (hash 35117cfeea)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$SonAlisMaliyeti]
    (
    	@StokKart_ID int
    )
    RETURNS decimal(18,6) AS
    
    BEGIN
    	DECLARE @SonAlis DECIMAL(18,6),
    	@SonTarih datetime,
    	@SonTarih2 datetime,
    	@ToplamAlis DECIMAL(18,6),
    	@ToplamMiktar DECIMAL(18,6)
    
    	Select @SonTarih =(select max(ISLEMTARIHI) FROM FATURADT
    	where StokKart_FID=@StokKart_ID and (ISLEMKODU='FT_Alis' or ISLEMKODU='FT_AlisIK' or ISLEMKODU='FT_Mustahsil'));
    
    	Select @SonTarih2 =(select max(ISLEMTARIHI) FROM STOKFISIDT
    	where StokKart_FID=@StokKart_ID and (ISLEMKODU = 'ST_Devir' or ISLEMKODU = 'ST_MalSayimi' or ISLEMKODU = 'ST_UretimGiris' or ISLEMKODU='ST_FasondanCekilen'))
    
    	IF Coalesce(@SonTarih,0) >= Coalesce(@SonTarih2,0)
    		SELECT @ToplamAlis = Coalesce(sum(DVZTOPLAMMALIYET),0),@ToplamMiktar = Coalesce(sum(GIRENMIKTAR),0)
    		From FATURADT
    		Where (StokKart_FID = @StokKart_ID) and (ISLEMTARIHI = @SonTarih) and (ISLEMKODU='FT_Alis' or ISLEMKODU='FT_AlisIK' or ISLEMKODU='FT_Mustahsil')
    	else
    		SELECT @ToplamAlis = Coalesce(sum(DVZTOPLAMMALIYET),0),@ToplamMiktar = Coalesce(sum(GIRENMIKTAR),0)
    		From STOKFISIDT
    		Where (StokKart_FID = @StokKart_ID) and (ISLEMTARIHI = @SonTarih2) and (ISLEMKODU = 'ST_Devir' or ISLEMKODU = 'ST_MalSayimi' or ISLEMKODU = 'ST_UretimGiris' or ISLEMKODU='ST_FasondanCekilen')
    
    	if @ToplamMiktar > 0
    	set @SonAlis = @ToplamAlis / @ToplamMiktar else set @SonAlis = 0
    
    RETURN @SonAlis
    
    END
    ````

??? note "Sürüm B — eTic·DBMob, Ürt·Zelmira  (hash c7cb487b8a)"

    ````sql
    
    
    
    
    CREATE FUNCTION [FN$SonAlisMaliyeti]
    (
    	@StokKart_ID int
    )
    RETURNS decimal(18,6) AS
    
    BEGIN
    	DECLARE @SonAlis DECIMAL(18,6),
    	@SonTarih datetime,
    	@SonTarih2 datetime,
    	@ToplamAlis DECIMAL(18,6),
    	@ToplamMiktar DECIMAL(18,6)
    
    	Select @SonTarih =(select max(ISLEMTARIHI) FROM FATURADT
    	where StokKart_FID=@StokKart_ID and (ISLEMKODU='FT_Alis' or ISLEMKODU='FT_AlisIK' or ISLEMKODU='FT_Mustahsil'));
    
    	Select @SonTarih2 =(select max(ISLEMTARIHI) FROM STOKFISIDT
    	where StokKart_FID=@StokKart_ID and (ISLEMKODU = 'ST_Devir' or ISLEMKODU = 'ST_MalSayim' or ISLEMKODU = 'ST_UretimGiris'))
    
    	IF Coalesce(@SonTarih,0) >= Coalesce(@SonTarih2,0)
    		SELECT @ToplamAlis = Coalesce(sum(DVZTOPLAMMALIYET),0),@ToplamMiktar = Coalesce(sum(GIRENMIKTAR),0)
    		From FATURADT
    		Where (StokKart_FID = @StokKart_ID) and (ISLEMTARIHI = @SonTarih) and (ISLEMKODU='FT_Alis' or ISLEMKODU='FT_AlisIK' or ISLEMKODU='FT_Mustahsil')
    	else
    		SELECT @ToplamAlis = Coalesce(sum(DVZTOPLAMMALIYET),0),@ToplamMiktar = Coalesce(sum(GIRENMIKTAR),0)
    		From STOKFISIDT
    		Where (StokKart_FID = @StokKart_ID) and (ISLEMTARIHI = @SonTarih2) and (ISLEMKODU = 'ST_Devir' or ISLEMKODU = 'ST_MalSayim' or ISLEMKODU = 'ST_UretimGiris')
    
    	if @ToplamMiktar > 0
    	set @SonAlis = @ToplamAlis / @ToplamMiktar else set @SonAlis = 0
    
    RETURN @SonAlis
    
    END
    
    
    
    
    
    ````

??? note "Sürüm C — Ürt·Elitra  (hash e77dae6e3d)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$SonAlisMaliyeti]
    (
    	@StokKart_ID int
    )
    RETURNS decimal(18,6) AS
    
    BEGIN
    	DECLARE @SonAlis DECIMAL(18,6),
    	@SonTarih datetime,
    	@SonTarih2 datetime,
    	@ToplamAlis DECIMAL(18,6),
    	@ToplamMiktar DECIMAL(18,6)
    
    	Select @SonTarih =(select max(ISLEMTARIHI) FROM FATURADT
    	where StokKart_FID=@StokKart_ID and (ISLEMKODU='FT_Alis' or ISLEMKODU='FT_AlisIK' or ISLEMKODU='FT_Mustahsil'));
    
    	Select @SonTarih2 =(select max(ISLEMTARIHI) FROM STOKFISIDT
    	where StokKart_FID=@StokKart_ID and (ISLEMKODU = 'ST_Devir' or ISLEMKODU = 'ST_MalSayim' or ISLEMKODU = 'ST_UretimGiris' or ISLEMKODU='ST_FasondanCekilen'))
    
    	IF Coalesce(@SonTarih,0) >= Coalesce(@SonTarih2,0)
    		SELECT @ToplamAlis = Coalesce(sum(DVZTOPLAMMALIYET),0),@ToplamMiktar = Coalesce(sum(GIRENMIKTAR),0)
    		From FATURADT
    		Where (StokKart_FID = @StokKart_ID) and (ISLEMTARIHI = @SonTarih) and (ISLEMKODU='FT_Alis' or ISLEMKODU='FT_AlisIK' or ISLEMKODU='FT_Mustahsil')
    	else
    		SELECT @ToplamAlis = Coalesce(sum(DVZTOPLAMMALIYET),0),@ToplamMiktar = Coalesce(sum(GIRENMIKTAR),0)
    		From STOKFISIDT
    		Where (StokKart_FID = @StokKart_ID) and (ISLEMTARIHI = @SonTarih2) and (ISLEMKODU = 'ST_Devir' or ISLEMKODU = 'ST_MalSayim' or ISLEMKODU = 'ST_UretimGiris' or ISLEMKODU='ST_FasondanCekilen')
    
    	if @ToplamMiktar > 0
    	set @SonAlis = @ToplamAlis / @ToplamMiktar else set @SonAlis = 0
    
    RETURN @SonAlis
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$SonAlisMaliyeti.md`</small>
