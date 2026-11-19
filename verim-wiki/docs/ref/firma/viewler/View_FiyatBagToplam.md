# View_FiyatBagToplam

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat bağlantısı satırı bazında gerçekleşen giren/çıkan miktar ve tutarlar.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FiyatBagla_FID` | int | ✓ |  |
| 2 | `FiyatBaglaDT_FID` | int | ✓ |  |
| 3 | `Giren` | decimal(38,6) | ✓ |  |
| 4 | `Cikan` | decimal(38,6) | ✓ |  |
| 5 | `ToplamAlis` | decimal(38,6) | ✓ |  |
| 6 | `ToplamSatis` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, FiyatBaglaDT_FID, FiyatBagla_FID, GIRENMIKTAR, KDVTL, SATIRTUTARI`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash ac45ee82e3)"

    ````sql
    
    
    
    CREATE VIEW [View_FiyatBagToplam]
    AS
    SELECT        FiyatBagla_FID,FiyatBaglaDT_FID, sum(GIRENMIKTAR)Giren, sum(CIKANMIKTAR)Cikan,
    SUM(CASE WHEN GIRENMIKTAR > 0 THEN SATIRTUTARI + KDVTL END)ToplamAlis,
    SUM(CASE WHEN CIKANMIKTAR > 0 THEN SATIRTUTARI + KDVTL END)ToplamSatis
    FROM            dbo.FATURADT
    where FiyatBaglaDT_FID > 0
    Group by FiyatBagla_FID,FiyatBaglaDT_FID
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FiyatBagToplam.md`</small>
