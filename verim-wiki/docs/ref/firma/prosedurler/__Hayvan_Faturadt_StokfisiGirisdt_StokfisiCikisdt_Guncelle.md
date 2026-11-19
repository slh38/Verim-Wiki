# __Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kesimi bitirir: kulak numaralı FATURADT satırlarında OZELKOD3 = 'sıra-içsıra', EKALAN2 = 'Kesim Bitti', MIKTARI = GIRENMIKTAR = birim ağırlık. Aynı kulak numaralı çıkış fişi satırlarında OZELKOD aynı sıra, CIKANMIKTAR = MIKTARI = birim ağırlık, depo = parçalama reçetesi deposu. READPAST ile günceller. GeraPOSWeb'de çağrısı yok (muhtemelen küçükbaş/masaüstü akışı).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@sira` | int |  |
| 2 | `@icSira` | int |  |
| 3 | `@BirimAgirlik` | decimal(18,6) |  |
| 4 | `@kulakNo` | varchar(20) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `EKALAN2, GIRENMIKTAR, MIKTARI, OZELKOD3`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, MIKTARI, OZELKOD`

## Okuduğu tablolar / view'lar

- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `Depolar_FID, OZELKOD, StokKart_FID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c90a79cdce)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle]
    
    	@sira int,
    	@icSira int,
    	@BirimAgirlik decimal(18,6),
    	@kulakNo varchar(20)
    
    
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare @siraBirlesik varchar(20)
    	set @siraBirlesik = convert(varchar, @sira) + '-' + convert(varchar, @icSira)
    
    	update FATURADT with (readpast) set OZELKOD3 = @siraBirlesik, EKALAN2 = 'Kesim Bitti', MIKTARI = @BirimAgirlik, GIRENMIKTAR = @BirimAgirlik where LOKASYON = @kulakNo
    	update STOKFISIDT with (readpast) set OZELKOD = @siraBirlesik, CIKANMIKTAR = @BirimAgirlik, MIKTARI = @BirimAgirlik, Depolar_FID = (select TOP 1 Depolar_FID from __URETIMRCT where StokKart_FID=STOKFISIDT.StokKart_FID and OZELKOD = 'Parcalama' ) where LOKASYON = @kulakNo and (ISLEMKODU = 'ST_UretimCikis' )--or ISLEMKODU = 'ST_UretimCikis')
    
    
    END
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md`</small>
