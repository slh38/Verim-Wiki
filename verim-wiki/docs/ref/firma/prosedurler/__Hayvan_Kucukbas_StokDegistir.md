# __Hayvan_Kucukbas_StokDegistir

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Küçükbaş hayvanın stok kartını değiştirir (ör. tür düzeltme): kulak numaralı bütün FATURADT satırlarında ve eski stoklu çıkış fişi satırında stok, kod ve açıklamayı yeniler. FATURADT güncellemesi stok/işlem kodu süzmez: aynı kulak no başka belgede geçiyorsa o satır da değişir. GeraPOSWeb'de çağrısı yok.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@aciklama` | varchar(50) |  |
| 2 | `@stokkart_FID` | varchar(50) |  |
| 3 | `@eskiStokKart_ID` | varchar(50) |  |
| 4 | `@kulakNo` | varchar(50) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, KODU, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, KODU, StokKart_FID`

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKKODU, StokKart_ID`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:54 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e257e26688)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_Kucukbas_StokDegistir]
    
    	@aciklama varchar(50),
    	@stokkart_FID varchar(50),
    	@eskiStokKart_ID varchar(50),
    	@kulakNo varchar(50)
    
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare @stokkodu varchar(50) = (SELECT STOKKODU FROM STOKKART with (nolock) WHERE StokKart_ID = @stokkart_FID)
    
    	UPDATE FATURADT with (readpast) SET
    	ACIKLAMA = @aciklama
    	, KODU = @stokkodu
    	, StokKart_FID = @stokkart_FID
    		WHERE
    		LOKASYON = @kulakNo
    
    
    	UPDATE STOKFISIDT with (readpast) SET
    	StokKart_FID = @stokkart_FID
    	,ACIKLAMA = @aciklama
    	,KODU = @stokkodu
    		WHERE
    		LOKASYON = @kulakNo
    		AND ISLEMKODU = 'ST_UretimCikis'
    		AND StokKart_FID = @eskiStokKart_ID
    
    
    END
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_Kucukbas_StokDegistir.md`</small>
