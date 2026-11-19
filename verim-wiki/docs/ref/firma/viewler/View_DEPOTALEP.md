# View_DEPOTALEP

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Depo talebi listesi: DEPOTALEP + giren/çıkan depo adları; DepoONAY ('+' = Onaylama=1) ve SUBEONAY ('+' = StokFisi_FID dolu, transfer fişi açılmış) göstergeleri.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `DepoTalep_ID` | int |  |  |
| 2 | `TalepNo` | varchar(20) | ✓ |  |
| 3 | `Tarih` | datetime | ✓ |  |
| 4 | `CikanDepolar_FID` | int | ✓ |  |
| 5 | `GirenDepolar_FID` | int | ✓ |  |
| 6 | `OzelKod` | varchar(30) | ✓ |  |
| 7 | `Aciklama` | varchar(100) | ✓ |  |
| 8 | `Plasiyer_FID` | int | ✓ |  |
| 9 | `Onaylama` | bit | ✓ |  |
| 10 | `StokFisi_FID` | int | ✓ |  |
| 11 | `GirisOnayi` | bit | ✓ |  |
| 12 | `KONTROL` | varchar(30) | ✓ |  |
| 13 | `TalepMiktari` | decimal(18,6) | ✓ |  |
| 13 | `DepoONAY` | varchar(1) |  |  |
| 14 | `OnayMiktari` | decimal(18,6) | ✓ |  |
| 14 | `SUBEONAY` | varchar(1) |  |  |
| 15 | `Gerceklesen` | decimal(18,0) | ✓ |  |
| 15 | `GirenDepo` | varchar(20) | ✓ |  |
| 16 | `Kalan` | decimal(25,6) | ✓ |  |
| 16 | `CikanDepo` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `DEPOADI, Depolar_ID`
- [DEPOTALEP](../tablolar/DEPOTALEP.md) — kolonlar: `Aciklama, CikanDepolar_FID, DepoTalep_ID, DepoTalep_UUID, Gerceklesen, GirenDepolar_FID, GirisOnayi, KONTROL, Kalan, OnayMiktari, Onaylama, OzelKod, Plasiyer_FID, StokFisi_FID, TalepMiktari, TalepNo, Tarih`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2023-06-09 10:10:16 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 943e13329b)"

    ````sql
    
    CREATE VIEW [View_DEPOTALEP]
    AS
    SELECT     DEPOTALEP.*, (CASE Onaylama WHEN 1 THEN '+' ELSE '' END) AS DepoONAY, (CASE WHeN StokFisi_FID>0 THEN '+' ELSE '' END) AS SUBEONAY,GIREN.DEPOADI as GirenDepo,CIKAN.DEPOADI CikanDepo
    FROM         DEPOTALEP
    LEFT JOIN DEPOLAR GIREN ON (DEPOTALEP.GirenDepolar_FID=GIREN.Depolar_ID)
    LEFT JOIN DEPOLAR CIKAN ON (DEPOTALEP.CikanDepolar_FID=CIKAN.Depolar_ID)
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_DEPOTALEP.md`</small>
