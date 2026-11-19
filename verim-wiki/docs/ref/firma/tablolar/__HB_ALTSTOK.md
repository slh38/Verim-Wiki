# __HB_ALTSTOK

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Varyant (boyut1 × boyut2) ↔ Hepsiburada SKU ve barkod eşleştirmesi (V21 27.159, SKU %100).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `id` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `stokKart_ID` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `altBoyut1_ID` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 4 | `altBoyut2_ID` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 5 | `hepsiburadaSku` | varchar(100) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 6 | `Barkod` | varchar(100) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |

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

??? abstract "id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `30287` |

??? abstract "stokKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1159 | min `15455` · max `301930` |

??? abstract "altBoyut1_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 87 | min `1040` · max `26571` |

??? abstract "altBoyut2_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 400 | min `1039` · max `30285` |

??? abstract "hepsiburadaSku"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4974 | `HBCV[10 haneli numara]` (5); `HBCV[9 hane]K` (3); `HBCV[9 hane]D` (3); `HBCV[9 hane]Y` (3); `HBV000004J3J4` (2); `HBV000004J3J3` (2); `HBV000004J3J2` (2); `HBV000004J3J1` (2) |

??? abstract "Barkod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4972 | `[13 hane]` (4996); `[12 hane]` (3); `[14 hane]` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 27.174 | 2026-01-01 09:08:50 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:25 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:41 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HB_ALTSTOK.md`</small>
