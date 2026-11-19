# E_SERI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> e-belge seri tanımları — tür (E-Fatura, E-Arsiv, E-Irsaliye), 3 harfli seri, varsayılan.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `E_Seri_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  | **100.0** |  |  |  |  |  |
| 2 | `Turu` | varchar(10) | ✓ |  | **100.0** |  |  |  |  | **80.0** |  |  |  |  |  |
| 3 | `Seri` | varchar(3) | ✓ |  | **100.0** |  |  |  |  | **80.0** |  |  |  |  |  |
| 4 | `Varsayilan` | bit | ✓ |  | **100.0** |  |  |  |  | **80.0** |  |  |  |  |  |
| 5 | `Aciklama` | varchar(50) | ✓ |  | · |  |  |  |  | **80.0** |  |  |  |  |  |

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
| PK_E_SERI | CLUSTERED | ✓ | ✓ | E_Seri_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "E_Seri_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 5 | min `1` · max `5` |

??? abstract "Turu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `E-Irsaliye` (1) |
    | Topt·V8 | 80.0% | 2 | `E-Arsiv` (2); `E-Fatura` (2) |

??? abstract "Seri"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `EIS` (1) |
    | Topt·V8 | 80.0% | 4 | `TEF` (1); `TRF` (1); `TRE` (1); `TRA` (1) |

??? abstract "Varsayilan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (1) |
    | Topt·V8 | 80.0% | 1 | `1` (4) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 80.0% | 4 | `ESKİ TARİHLİ E ARŞİV` (1); `GÜNCEL` (1); `E-ARŞİV` (1); `ESKİ TARİHLİ` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1 | 2026-01-01 09:01:03 |
| Rest·Altın | restoran | 0 | 2023-01-07 17:17:07 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:47 |
| Topt·V8 | toptan | 5 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:05 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:27 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:44 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:21 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/E_SERI.md`</small>
