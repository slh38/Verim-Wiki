# View_STOKOZET

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Depo bazında stok hareket özeti (FATURADT ∪ STOKFISIDT; stok, depo, giren, çıkan).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `Depolar_FID` | int | ✓ |  |
| 3 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 4 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 5 | `Belge_ID` | int |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, FaturaDT_ID, GIRENMIKTAR, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokFisiDT_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[FN$DepoyaGoreStoklar](../fonksiyonlar/FN$DepoyaGoreStoklar.md), [FN$StokHH](../fonksiyonlar/FN$StokHH.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6678fae22c)"

    ````sql
    
    
    CREATE VIEW [View_STOKOZET]
    AS
    SELECT StokKart_FID,Depolar_FID,GIRENMIKTAR,CIKANMIKTAR,FaturaDT_ID as Belge_ID
    From FATURADT
    where StokKart_FID > 0
    UNION
    SELECT StokKart_FID,Depolar_FID,GIRENMIKTAR,CIKANMIKTAR,StokFisiDT_ID
    From STOKFISIDT
    where StokKart_FID > 0
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKOZET.md`</small>
