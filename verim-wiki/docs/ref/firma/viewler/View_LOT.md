# View_LOT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lot kartı listesi (stok bilgisiyle).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Lot_ID` | int |  |  |
| 2 | `Lot` | varchar(50) | ✓ |  |
| 3 | `StokKart_FID` | int | ✓ |  |
| 4 | `ToplamGirenAdet` | decimal(18,6) | ✓ |  |
| 5 | `ToplamCikanAdet` | decimal(18,6) | ✓ |  |
| 6 | `MevcutMiktar` | decimal(18,6) | ✓ |  |
| 6 | `MevcutAdet` | decimal(19,6) | ✓ |  |
| 7 | `SonKullanmaTarihi` | datetime | ✓ |  |
| 8 | `Aciklama` | varchar(50) | ✓ |  |
| 9 | `UretimTarihi` | datetime | ✓ |  |
| 9 | `STOKKODU` | varchar(30) | ✓ |  |
| 10 | `STOKADI` | varchar(100) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [LOT](../tablolar/LOT.md) — kolonlar: `Aciklama, Lot, Lot_ID, MevcutAdet, MevcutMiktar, SonKullanmaTarihi, StokKart_FID, ToplamCikanAdet, ToplamGirenAdet, UretimTarihi`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2021-02-26 11:46:36 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash f6ea841e8b)"

    ````sql
    
    create VIEW [View_LOT]
    AS
    SELECT L.*,S.STOKKODU,S.STOKADI
    FROM  dbo.LOT L
    LEFT JOIN STOKKART S ON S.STokKart_ID = StokKart_FID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_LOT.md`</small>
