# View_SEVKIYAT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SPSevkiyat_ID` | int |  |  |
| 2 | `CariKart_FID` | int | ✓ |  |
| 3 | `Tarih` | datetime | ✓ |  |
| 4 | `Aciklama` | varchar(150) | ✓ |  |
| 5 | `Fatura_FID` | int | ✓ |  |
| 6 | `Irsaliye_FID` | int | ✓ |  |
| 7 | `OzelKod_1` | varchar(50) | ✓ |  |
| 8 | `OzelKod_2` | varchar(50) | ✓ |  |
| 9 | `OzelKod_3` | varchar(50) | ✓ |  |
| 10 | `CariAdi` | varchar(75) | ✓ |  |
| 11 | `CariKodu` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI, HESAPKODU`
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) — kolonlar: `Aciklama, CariKart_FID, Fatura_FID, Irsaliye_FID, OzelKod_1, OzelKod_2, OzelKod_3, SPSevkiyat_ID, StokFisi_FID, Tarih`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d54c2f7c48)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_SEVKIYAT]
    AS
    
    Select SP.*, C.HESAPADI as CariAdi,C.HESAPKODU as CariKodu from SPSEVKIYAT SP
    LEFT JOIN CARIKART C on CariKart_ID = CariKart_FID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_SEVKIYAT.md`</small>
