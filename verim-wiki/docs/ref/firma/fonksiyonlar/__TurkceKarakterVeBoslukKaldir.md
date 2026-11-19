# __TurkceKarakterVeBoslukKaldir

**Tür:** Skaler Fonksiyon · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Türkçe karakterleri Latin karşılığına çevirip boşlukları kaldırır (URL/kod üretimi).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | nvarchar(100) | OUTPUT |
| 1 | `@ifade` | nvarchar(100) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__TopluFiyatStokListesi](../prosedurler/__TopluFiyatStokListesi.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash d92f8960dc)"

    ````sql
    
    	CREATE FUNCTION __TurkceKarakterVeBoslukKaldir ( @ifade NVARCHAR(100) ) RETURNS NVARCHAR(100)
    	AS
    	BEGIN
    		DECLARE @veri NVARCHAR(100)
    		set @veri = UPPER(@ifade)
    		set @veri = REPLACE(@veri,'i','I')
    		set @veri = REPLACE(@veri,'ş','S')
    		set @veri = REPLACE(@veri,'ç','C')
    		set @veri = REPLACE(@veri,'ö','O')
    		set @veri = REPLACE(@veri,'ğ','G')
    		set @veri = REPLACE(@veri,'ü','U')
    		--
    		set @veri = REPLACE(@veri,' ','')
    		return (@veri)
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TurkceKarakterVeBoslukKaldir.md`</small>
