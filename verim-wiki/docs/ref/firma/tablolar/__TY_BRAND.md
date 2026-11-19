# __TY_BRAND

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Trendyol marka listesinin yerel kopyası (TYBrand_ID, ad) — V21 595.498 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TYBrand_ID` | int | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 2 | `TYBrandName` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TYBrand_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `11` · max `2322893` |
    | eTic·DBMob | 100.0% | 5000 | min `11` · max `2677122` |

??? abstract "TYBrandName"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | `[7 hane]` (893); `[kod]` (47); `[13 hane]` (31); `[10 haneli numara]` (13); `[8 hane]` (13); `[12 hane]` (11); `[9 hane]` (8); `[14 hane]` (5) |
    | eTic·DBMob | 100.0% | 5000 | `[7 hane]` (1278); `[13 hane]` (29); `[8 hane]` (16); `[10 hane]` (15); `[12 hane]` (10); `[9 hane]` (8); `[11 hane]` (6); `[14 hane]` (6) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 595.498 | 2026-01-01 09:09:06 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:49 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:21 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:18 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:31 |
| eTic·DBMob | eticaret | 717.726 | 2026-01-01 10:58:44 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TY_BRAND.md`</small>
