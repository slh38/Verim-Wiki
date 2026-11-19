# View_FiyatBagTopOzet

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat bağlantısı bazında gerçekleşen alış/satış miktar ve tutar özeti (FATURADT'den).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FiyatBagla_FID` | int | ✓ |  |
| 2 | `Giren` | decimal(38,6) | ✓ |  |
| 3 | `Cikan` | decimal(38,6) | ✓ |  |
| 4 | `ToplamAlis` | decimal(38,6) | ✓ |  |
| 5 | `ToplamSatis` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, FiyatBaglaDT_FID, FiyatBagla_FID, GIRENMIKTAR, KDVTL, SATIRTUTARI`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[View_FIYATBAG](../viewler/View_FIYATBAG.md), [View_FiyatBagla](../viewler/View_FiyatBagla.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:35 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 1c887d8c77)"

    ````sql
    
    CREATE VIEW [dbo].[View_FiyatBagTopOzet]
    AS
    
    with FiyatBag_Toplam as (SELECT FiyatBagla_FID,FiyatBaglaDT_FID,
    		sum(GIRENMIKTAR)Giren,
    		sum(CIKANMIKTAR)Cikan,
    		SUM(CASE WHEN GIRENMIKTAR > 0 THEN SATIRTUTARI + KDVTL END)ToplamAlis,
    		SUM(CASE WHEN CIKANMIKTAR > 0 THEN SATIRTUTARI + KDVTL END)ToplamSatis
    		FROM            dbo.FATURADT
    		where FiyatBaglaDT_FID > 0
    		Group by FiyatBagla_FID,FiyatBaglaDT_FID)
    
    Select FiyatBagla_FID,SUM(Giren)Giren,Sum(Cikan)Cikan,SUM(ToplamAlis)ToplamAlis,sum(ToplamSatis)ToplamSatis
    from FiyatBag_Toplam
    Group by FiyatBagla_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FiyatBagTopOzet.md`</small>
