# View_SonAlisFiyatlari

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Her stoğun son alış fiyatı ve tarihi (FATURADT FT_Alis).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Son_StokKart_FID` | int | ✓ |  |
| 2 | `Son_ID` | int | ✓ |  |
| 3 | `Son_AlisTarihi` | datetime | ✓ |  |
| 4 | `Son_AlisFiyati` | decimal(18,6) | ✓ |  |
| 5 | `Son_AlisCariKod` | varchar(20) | ✓ |  |
| 6 | `Son_AlisCariAd` | varchar(75) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `BIRIMFIYAT, CARIADI, CARIKODU, FaturaDT_ID, ISLEMKODU, ISLEMTARIHI, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 9cd093bd24)"

    ````sql
    
    
    create VIEW [View_SonAlisFiyatlari]
    AS
    with SonTarih as (Select StokKart_FID as Son_StokKart_FID, Max(ISLEMTARIHI)Son_AlisTarihi,Max(FaturaDT_ID)Son_ID from FATURADT Where ISLEMKODU = 'FT_Alis' Group by StokKart_FID)
    Select Son_StokKart_FID,Son_ID,ST.Son_AlisTarihi,F.BIRIMFIYAT as Son_AlisFiyati,F.CARIKODU as Son_AlisCariKod,F.CARIADI as Son_AlisCariAd From SonTarih ST
    Left join FATURADT F on F.StokKart_FID = Son_StokKart_FID and F.ISLEMTARIHI = ST.Son_AlisTarihi and F.FaturaDT_ID = Son_ID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_SonAlisFiyatlari.md`</small>
