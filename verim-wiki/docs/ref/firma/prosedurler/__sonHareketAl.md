# __sonHareketAl

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir stoğun son hareketindeki birim maliyeti KDV dahil/hariç döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@kdvDurumKodu` | varchar(15) |  |
| 2 | `@stokKart_ID` | int |  |
| 3 | `@sonHareketFiyat` | decimal(18,6) | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `CIKANMIKTAR, DVZBIRIMMALIYETI, GIRENMIKTAR, ISLEMTARIHI, KDVTL, MIKTARI, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__maliyetAl](../prosedurler/__maliyetAl.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:47 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash ccf2b5c91a)"

    ````sql
    CREATE PROCEDURE [dbo].[__sonHareketAl]
    	@kdvDurumKodu varchar(15),
    	@stokKart_ID int,
    	@sonHareketFiyat decimal(18,6) output
    AS
    BEGIN
    	SET NOCOUNT ON;
    	if(@kdvDurumKodu='Kdv_Haric')
    	BEGIN
    		select TOP 1 @sonHareketFiyat = (ISNULL(DVZBIRIMMALIYETI,0)) from View_STOKHAREKETLERI as vSH with(nolock) where vSH.StokKart_FID = @stokKart_ID and vSH.GIRENMIKTAR is not null and vSH.CIKANMIKTAR is null Order by ISLEMTARIHI desc
    	END
    	ELSE
    	BEGIN
    		select TOP 1 @sonHareketFiyat = (ISNULL(DVZBIRIMMALIYETI,0) + (ISNULL(KDVTL,0)/ISNULL(MIKTARI,1))) from View_STOKHAREKETLERI as vSH with(nolock) where vSH.StokKart_FID = @stokKart_ID and vSH.GIRENMIKTAR is not null and vSH.CIKANMIKTAR is null Order by ISLEMTARIHI desc
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__sonHareketAl.md`</small>
