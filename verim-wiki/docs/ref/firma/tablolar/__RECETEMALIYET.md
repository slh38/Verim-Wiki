# __RECETEMALIYET

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Reçete maliyet geçmişi (reçete, tarih, maliyet). Elitra 1.670, adım 257, Brango 71.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  |  |  |  |  |  | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `Rct_ID` | int | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | – | **100.0** |
| 4 | `Maliyet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  | **98.9** | – | **88.7** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___RECETEMALIYET | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 257 | min `1` · max `257` |
    | Ürt·Elitra | 100.0% | 1670 | min `1` · max `1670` |
    | Ürt·Brango | 100.0% | 71 | min `1` · max `71` |

??? abstract "Rct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 253 | min `2` · max `255` |
    | Ürt·Elitra | 100.0% | 1480 | min `310` · max `90475` |
    | Ürt·Brango | 100.0% | 71 | min `20` · max `1544` |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 2 | min `2025-11-06T00:00:00` · max `2026-01-02T00:00:00` |
    | Ürt·Elitra | 100.0% | 25 | min `2023-03-15T00:00:00` · max `2024-10-06T00:00:00` |
    | Ürt·Brango | 100.0% | 2 | min `2023-08-15T00:00:00` · max `2024-11-11T00:00:00` |

??? abstract "Maliyet"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 98.9% | 1365 | `3.59` (22); `173.34` (13); `1732.21` (12); `1722.77` (11); `3.54` (9); `145.02` (9); `246.67` (8); `32.38` (8) |
    | Ürt·Brango | 88.7% | 34 | `22.56` (7); `26.4` (6); `1036.04` (4); `860` (3); `1108.33` (3); `1433.33` (3); `1457.76` (3); `1782.76` (3) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:22 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:01 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:17 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:40 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:07 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:01:58 |
| eTic·Adım | eticaret | 257 | 2026-10-31 10:03:32 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:11 |
| Ürt·Elitra | uretim | 1.670 | 2026-09-22 10:09:08 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 71 | 2026-10-06 23:35:38 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__RECETEMALIYET.md`</small>
