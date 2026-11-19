# __Hayvan_Kucukbas_DetaylariGuncelle

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Küçükbaş tartımı: verilen giriş fişi satırıyla aynı kulak no + stoktaki giriş satırlarına kancasız ağırlık, birim kanca (Miktar2), kancalı ağırlık (Miktar3) ve depo yazar. FATURADT ve çıkış fişi satırlarının miktarını aynı ağırlığa çeker. READPAST. GeraPOSWeb'de çağrısı yok.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokfisidtId` | int |  |
| 2 | `@birimAgirlik` | decimal(18,6) |  |
| 3 | `@miktar2` | decimal(18,6) |  |
| 4 | `@miktar3` | decimal(18,6) |  |
| 5 | `@depo_ID` | int |  |
| 6 | `@stokkartId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `GIRENMIKTAR, MIKTARI, Miktar2`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, MIKTARI, Miktar2, Miktar3`

## Okuduğu tablolar / view'lar

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `IRSALIYENO, ISLEMKODU, StokFisi_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:53 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 85de24f879)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_Kucukbas_DetaylariGuncelle]
    
    	@stokfisidtId int,
    	@birimAgirlik decimal(18, 6), --kancasız ağırlığı
    	@miktar2 decimal(18, 6), --birim kanca ağırlığı
    	@miktar3 decimal(18, 6), --kancalı ağırlığı
    	@depo_ID int,
    	@stokkartId int
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    
    	declare @kulakNo varchar(50) = (select LOKASYON from STOKFISIDT with (nolock) where StokFisiDT_ID = @stokfisidtId)
    
    UPDATE STOKFISIDT with (readpast) SET
    		Depolar_FID = @depo_ID
    		, GIRENMIKTAR = @birimAgirlik
    		, CIKANMIKTAR = '0'
    		, MIKTARI = @birimAgirlik
    		, Miktar2 =@miktar2
    		, Miktar3 =@miktar3
    	WHERE
    		LOKASYON = @kulakNo
    		AND ISLEMKODU = 'ST_UretimGiris'
    		AND StokKart_FID = (SELECT StokKart_FID FROM STOKFISIDT with (nolock) WHERE StokFisiDT_ID = @stokfisidtId)
    		AND StokFisi_FID = (SELECT StokFisi_ID FROM STOKFISI with (nolock) WHERE ISLEMKODU = 'ST_UretimGiris' AND IRSALIYENO = @kulakNo)
    
    
    UPDATE FATURADT with (readpast) SET
    		MIKTARI = @birimAgirlik
    		, GIRENMIKTAR = @birimAgirlik
    		, Miktar2 = @miktar2
    	WHERE
    			LOKASYON = @kulakNo
    
    
    	UPDATE STOKFISIDT with (readpast) SET
    		 CIKANMIKTAR = @birimAgirlik
    		, MIKTARI = @birimAgirlik
    	 WHERE
    		LOKASYON = @kulakNo
    		AND ISLEMKODU ='ST_UretimCikis'
    
    
    
    
    END
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_Kucukbas_DetaylariGuncelle.md`</small>
