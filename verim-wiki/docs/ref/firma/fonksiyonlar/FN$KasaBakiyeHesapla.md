# FN$KasaBakiyeHesapla

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bir kasanın döviz bazında toplam giren/çıkan/bakiyesi (View_KasaBakiyeleri).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelen_KasaKart_ID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `ToplamGiren` | decimal(18,6) | ✓ |  |
| 2 | `ToplamCikan` | decimal(18,6) | ✓ |  |
| 3 | `Bakiye` | decimal(18,6) | ✓ |  |
| 4 | `ParaBirimi` | int | ✓ |  |
| 5 | `KasaKartID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [View_KasaBakiyeleri](../viewler/View_KasaBakiyeleri.md) — kolonlar: `Bakiye, KasaKart_ID, PARABIRIMI, ToplamAlacak, ToplamBorc`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d30470ed55)"

    ````sql
    CREATE FUNCTION dbo.[FN$KasaBakiyeHesapla]
    	(
    	@gelen_KasaKart_ID int
    	)
    RETURNS  @table_variable TABLE (ToplamGiren DECIMAL(18,6), ToplamCikan DECIMAL(18,6), Bakiye DECIMAL(18,6), ParaBirimi int, KasaKartID int)
    AS
    	BEGIN
    		 INSERT INTO @table_variable
    		   SELECT * FROM View_KasaBakiyeleri where KasaKart_ID = @gelen_KasaKart_ID
    	RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$KasaBakiyeHesapla.md`</small>
