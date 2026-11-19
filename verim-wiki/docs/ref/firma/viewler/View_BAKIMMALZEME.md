# View_BAKIMMALZEME

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Bakım / Onarım / Servis](../moduller/bakim.md) · **Belge durumu:** ✏️ taslak

> BAKIMMALZEME listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `BakimMalzeme_ID` 🔑 identity | int |  |  |
| 2 | `BakimOnarim_FID` | int |  |  |
| 3 | `TURU` | varchar(10) | ✓ |  |
| 4 | `KODU` | varchar(30) | ✓ |  |
| 5 | `ACIKLAMA` | varchar(50) | ✓ |  |
| 6 | `MIKTAR` | decimal(18,6) | ✓ |  |
| 7 | `BIRIMI` | varchar(10) | ✓ |  |
| 8 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 9 | `InsMasHiz_FID` | int | ✓ |  |
| 10 | `StokKart_FID` | int | ✓ |  |
| 11 | `Irsalidt_FID` | int | ✓ |  |
| 12 | `FaturaDT_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BAKIMMALZEME](../tablolar/BAKIMMALZEME.md) — kolonlar: `ACIKLAMA, BIRIMFIYAT, BIRIMI, BakimMalzeme_ID, BakimOnarim_FID, FaturaDT_FID, InsMasHiz_FID, Irsalidt_FID, KODU, MIKTAR, StokKart_FID, TURU`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:49 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a433185a9d)"

    ````sql
    
    Create VIEW [View_BAKIMMALZEME]
    AS
    SELECT        dbo.BAKIMMALZEME.*
    FROM            dbo.BAKIMMALZEME
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BAKIMMALZEME.md`</small>
