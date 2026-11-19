# KDVORAN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> KDV oranı seçim listesi (0, 1, 10, 20; eski 8, 18). V21'de kullanıcı hatası olarak girilmiş 122 ve 1225 değerleri de var; API oran doğrulamasında bu listeye güvenmemeli.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KdvOran_ID` 🔑 identity | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `KdvOrani` | decimal(18,6) | ✓ |  | **90.0** | **75.0** | **71.4** | **75.0** | **80.0** | **100.0** | **83.3** | **83.3** | **92.3** | **100.0** | **100.0** |
| 3 | `Nace` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |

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
| PK_KDVORAN | CLUSTERED | ✓ | ✓ | KdvOran_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KdvOran_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 10 | min `1` · max `1039` |
    | Rest·Altın | 100.0% | 4 | min `1` · max `4` |
    | Sip·V1 | 100.0% | 7 | min `1` · max `7` |
    | Rest·V2 | 100.0% | 4 | min `1` · max `4` |
    | Mezb·V3 | 100.0% | 5 | min `1` · max `5` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 6 | min `1` · max `6` |
    | eTic·DBMob | 100.0% | 6 | min `1` · max `6` |
    | Ürt·Elitra | 100.0% | 13 | min `1` · max `13` |
    | Ürt·Zelmira | 100.0% | 5 | min `1` · max `5` |
    | Ürt·Brango | 100.0% | 6 | min `1` · max `6` |

??? abstract "KdvOrani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 90.0% | 9 | `1225` (1); `122` (1); `12` (1); `2` (1); `1` (1); `20` (1); `10` (1); `8` (1) |
    | Rest·Altın | 75.0% | 3 | `10` (1); `20` (1); `1` (1) |
    | Sip·V1 | 71.4% | 4 | `20` (2); `2` (1); `10` (1); `1` (1) |
    | Rest·V2 | 75.0% | 3 | `20` (1); `10` (1); `1` (1) |
    | Mezb·V3 | 80.0% | 4 | `10` (1); `20` (1); `1` (1); `18` (1) |
    | Topt·V8 | 100.0% | 1 | `20` (1) |
    | eTic·Adım | 83.3% | 5 | `8` (1); `2` (1); `20` (1); `10` (1); `1` (1) |
    | eTic·DBMob | 83.3% | 5 | `20` (1); `10` (1); `18` (1); `8` (1); `1` (1) |
    | Ürt·Elitra | 92.3% | 12 | `2` (1); `20` (1); `10` (1); `11` (1); `48` (1); `4` (1); `81` (1); `188` (1) |
    | Ürt·Zelmira | 100.0% | 5 | `20` (1); `10` (1); `18` (1); `8` (1); `1` (1) |
    | Ürt·Brango | 100.0% | 6 | `2` (1); `20` (1); `10` (1); `18` (1); `8` (1); `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 10 | 2026-04-06 23:28:58 |
| Rest·Altın | restoran | 4 | 2026-06-05 10:30:39 |
| Sip·V1 | siparis | 7 | 2026-04-27 10:38:37 |
| Rest·V2 | restoran | 4 | 2026-04-04 15:51:57 |
| Mezb·V3 | mezbaha | 5 | 2026-06-15 12:58:04 |
| Topt·V8 | toptan | 1 | 2026-03-31 12:40:04 |
| eTic·Adım | eticaret | 6 | 2026-03-30 12:38:49 |
| eTic·DBMob | eticaret | 6 | 2026-04-07 09:02:25 |
| Ürt·Elitra | uretim | 13 | 2026-09-22 10:04:13 |
| Ürt·Zelmira | uretim | 5 | 2026-03-30 09:30:00 |
| Ürt·Brango | uretim | 6 | 2026-10-06 23:32:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KDVORAN.md`</small>
