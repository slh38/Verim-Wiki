# View_SEVKIYATDT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat satırları.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SPSevkiyatDT_ID` | int |  |  |
| 2 | `SPSevkiyat_FID` | int | ✓ |  |
| 3 | `SevkiyatBarkod_FID` | int | ✓ |  |
| 4 | `SiparisDT_FID` | int |  |  |
| 5 | `StokKart_FID` | int | ✓ |  |
| 6 | `Kullanici_ID` | int | ✓ |  |
| 7 | `SevkBarkod` | varchar(30) / varchar(50) | ✓ |  |
| 8 | `Tarih` | datetime | ✓ |  |
| 9 | `BOYUT1_FID` | int | ✓ |  |
| 10 | `BOYUT2_FID` | int | ✓ |  |
| 11 | `PaketlemeAdedi` | smallint | ✓ |  |
| 12 | `OzelKodlar` | varchar(60) | ✓ |  |
| 13 | `STOKKODU` | varchar(30) | ✓ |  |
| 14 | `STOKADI` | varchar(100) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, Kullanici_ID, OzelKodlar, PaketlemeAdedi, SPSevkiyatDT_ID, SPSevkiyat_FID, SevkBarkod, SevkiyatBarkod_FID, SiparisDT_FID, StokKart_FID, Tarih`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`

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
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash e9302fcd15)"

    ````sql
    
    
    
    
    CREATE VIEW [View_SEVKIYATDT]
    AS
    SELECT SPSEVKIYATDT.*,STOK.STOKKODU,STOK.STOKADI
    FROM  dbo.SPSEVKIYATDT
    LEFT JOIN STOKKART STOK
    ON STOK.StokKart_ID = SPSEVKIYATDT.StokKart_FID
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_SEVKIYATDT.md`</small>
