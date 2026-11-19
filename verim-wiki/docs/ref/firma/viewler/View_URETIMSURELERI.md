# View_URETIMSURELERI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek aşama süreleri (boş).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Uretim_FID` | int | ✓ |  |
| 2 | `UretimAsamaAdi_FID` | int | ✓ |  |
| 3 | `OncekiZaman` | datetime | ✓ |  |
| 4 | `Zaman` | datetime | ✓ |  |
| 5 | `Sure` | int | ✓ |  |
| 6 | `AsamaSiraNo` | int | ✓ |  |
| 7 | `Durumu` | smallint | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [URETIMASAMA](../tablolar/URETIMASAMA.md) — kolonlar: `AsamaSirasi, OncekiZaman, UretimAsamaAdi_FID, Uretim_FID, Zaman`
- [URTASAMAHAREKETI](../tablolar/URTASAMAHAREKETI.md) — kolonlar: `AsamaSiraNo, Durumu, OncekiZaman, UretimAsamaAdi_FID, Uretim_FID, Zaman`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 00254f22ad)"

    ````sql
    
    CREATE VIEW [dbo].[View_URETIMSURELERI]
    AS
    
    Select Uretim_FID,UretimAsamaAdi_FID,OncekiZaman,Zaman,DATEDIFF("Minute", OncekiZaman,Zaman)Sure,AsamaSiraNo, Durumu
    From URTASAMAHAREKETI
    UNION ALL
    select Uretim_FID,UretimAsamaAdi_FID,OncekiZaman,Zaman,DATEDIFF("Minute", OncekiZaman,Zaman)Sure,AsamaSirasi,Null
    From URETIMASAMA
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_URETIMSURELERI.md`</small>
