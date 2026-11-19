# View_STOKOZELLIST

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stoğun tüm OZELLIST bağlantılarının (özel kod 1–5, marka, grup) adları.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Stokkart_ID` | int |  |  |
| 2 | `OzelKod1_FID` | int | ✓ |  |
| 3 | `OzelKod2_FID` | int | ✓ |  |
| 4 | `OzelKod3_FID` | int | ✓ |  |
| 5 | `OzelKod4_FID` | int | ✓ |  |
| 6 | `OzelKod5_FID` | int | ✓ |  |
| 7 | `Markasi_FID` | int | ✓ |  |
| 8 | `StokGrubu_FID` | int | ✓ |  |
| 9 | `OZELKOD1` | varchar(40) / varchar(50) | ✓ |  |
| 10 | `OZELKOD2` | varchar(40) / varchar(50) | ✓ |  |
| 11 | `OZELKOD3` | varchar(40) / varchar(50) | ✓ |  |
| 12 | `OZELKOD4` | varchar(40) / varchar(50) | ✓ |  |
| 13 | `OZELKOD5` | varchar(40) / varchar(50) | ✓ |  |
| 14 | `MARKASI` | varchar(40) / varchar(50) | ✓ |  |
| 15 | `GRUBU` | varchar(40) / varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `Markasi_FID, OzelKod1_FID, OzelKod2_FID, OzelKod3_FID, OzelKod4_FID, OzelKod5_FID, StokGrubu_FID, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:48 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 88bd26c3ca)"

    ````sql
    CREATE View View_STOKOZELLIST
    as
    Select Stokkart_ID,STOKKART.OzelKod1_FID,STOKKART.OzelKod2_FID,STOKKART.OzelKod3_FID,STOKKART.OzelKod4_FID,STOKKART.OzelKod5_FID,
    STOKKART.Markasi_FID,STOKKART.StokGrubu_FID,
    O1.OZELKOD As OZELKOD1,O2.OZELKOD AS OZELKOD2,O3.OZELKOD AS OZELKOD3,O4.OZELKOD AS OZELKOD4,O5.OZELKOD AS OZELKOD5,
    M.OZELKOD As MARKASI,G.OZELKOD as GRUBU
    from STOKKART
    LEFT JOIN OZELLIST O1 ON (O1.OzelList_ID=STOKKART.OzelKod1_FID)
    LEFT JOIN OZELLIST O2 ON (O2.OzelList_ID=STOKKART.OzelKod2_FID)
    LEFT JOIN OZELLIST O3 ON (O3.OzelList_ID=STOKKART.OzelKod3_FID)
    LEFT JOIN OZELLIST O4 ON (O4.OzelList_ID=STOKKART.OzelKod4_FID)
    LEFT JOIN OZELLIST O5 ON (O5.OzelList_ID=STOKKART.OzelKod5_FID)
    LEFT JOIN OZELLIST M ON (M.OzelList_ID=STOKKART.Markasi_FID)
    LEFT JOIN OZELLIST G ON (G.OzelList_ID=STOKKART.StokGrubu_FID)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKOZELLIST.md`</small>
