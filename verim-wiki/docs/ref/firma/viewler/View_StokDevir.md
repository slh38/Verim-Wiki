# View_StokDevir

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Depo × lokasyon × stok bazında giren/çıkan toplamları (dönem devri için).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Depolar_FID` | int | ✓ |  |
| 2 | `LOKASYON` | varchar(20) | ✓ |  |
| 3 | `StokKart_FID` | int | ✓ |  |
| 4 | `DOVIZTURU` | varchar(5) | ✓ |  |
| 5 | `GIREN` | decimal(38,6) | ✓ |  |
| 6 | `CIKAN` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `DOVIZTURU, StokKart_ID`
- [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, LOKASYON, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2021-01-03 13:10:37 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 3278ed955e)"

    ````sql
    
    
    
    
    CREATE VIEW [View_StokDevir]
    AS
    SELECT Stokdt.Depolar_FID, Coalesce(Stokdt.LOKASYON,'')LOKASYON, Stokdt.StokKart_FID, Stokkart.DOVIZTURU,SUM(GIRENMIKTAR)GIREN, SUM(CIKANMIKTAR)CIKAN
    FROM "View_STOKHAREKETLERI"Stokdt
       INNER JOIN "STOKKART" Stokkart
       ON  (Stokdt.StokKart_FID = Stokkart.StokKart_ID)
    GROUP BY Stokdt.Depolar_FID,Coalesce(Stokdt.LOKASYON,''),Stokdt.StokKart_FID, Stokkart.DOVIZTURU
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_StokDevir.md`</small>
