# __Hayvan_Faturadt_stokfisiDtCikis_Guncelle

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kulak numarasına göre ağırlık günceller: FATURADT GIRENMIKTAR/MIKTARI = birim ağırlık, Miktar2 = kanca ağırlığı; çıkış fişi satırında CIKANMIKTAR/MIKTARI = birim ağırlık. READPAST. GeraPOSWeb'de çağrısı yok.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@kAgirlik` | decimal(18,6) |  |
| 2 | `@tekAgirlik` | decimal(18,6) |  |
| 3 | `@kNum` | varchar(20) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `GIRENMIKTAR, MIKTARI, Miktar2`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, MIKTARI`

## Okuduğu tablolar / view'lar

—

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash d73ff4b906)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_Faturadt_stokfisiDtCikis_Guncelle]
    
    	@kAgirlik decimal(18,6), --kanca
    	@tekAgirlik decimal(18,6), --birim ağırlık
    	@kNum varchar(20) --lokasyon - kulaknumarası
    
    
    
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	update FATURADT with (readpast) set GIRENMIKTAR = @tekAgirlik, Miktar2 = @kAgirlik, MIKTARI = @tekAgirlik where LOKASYON = @kNum
    	update STOKFISIDT with (readpast) set CIKANMIKTAR = @tekAgirlik, MIKTARI = @tekAgirlik where LOKASYON = @kNum and (ISLEMKODU = 'ST_UretimCikis' )--or ISLEMKODU = 'ST_UretimCikis')
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_Faturadt_stokfisiDtCikis_Guncelle.md`</small>
