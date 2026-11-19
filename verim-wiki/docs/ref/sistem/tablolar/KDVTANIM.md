# KDVTANIM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> KDV oran tanımları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `SIRA` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `KDV` | varchar(2) | ✓ |  | **100.0** | **100.0** |
| 3 | `ACIKLAMA` | varchar(50) | ✓ |  | 12.5 | 12.5 |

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
| PK__KDVTANIM__8A62CFB35629CD9C | CLUSTERED | ✓ | ✓ | SIRA |  |
| primary key | NONCLUSTERED |  | ✓ | SIRA |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SIRA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 8 | min `1` · max `8` |
    | SQL·test | 100.0% | 8 | min `1` · max `8` |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 8 | `40` (1); `35` (1); `30` (1); `25` (1); `18` (1); `08` (1); `01` (1); `00` (1) |
    | SQL·test | 100.0% | 8 | `40` (1); `35` (1); `30` (1); `25` (1); `18` (1); `08` (1); `01` (1); `00` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 12.5% | 1 | `Kdv siz` (1) |
    | SQL·test | 12.5% | 1 | `Kdv siz` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 8 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 8 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KDVTANIM.md`</small>
