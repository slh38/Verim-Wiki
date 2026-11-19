# A_ODEME

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> El terminali/hızlı satış ara tablosu: ödemeler (Pos Tahsilat, Tahsilat). Yerelde 4 deneme kaydı.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  | **100.0** |  |
| 2 | `ISLEMTURU` | varchar(20) | ✓ |  | **100.0** |  |
| 3 | `ISLEMTARIHI` | datetime | ✓ |  | **100.0** |  |
| 4 | `KASIYER` | varchar(20) | ✓ |  | · |  |
| 5 | `TUTARI` | float | ✓ |  | **100.0** |  |
| 6 | `ONAY` | bit | ✓ |  | · |  |
| 7 | `SAAT` | datetime | ✓ |  | **100.0** |  |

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
| PK__A_ODEME__3214EC27164452B1 | CLUSTERED | ✓ | ✓ | ID |  |
| primary key | NONCLUSTERED |  | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 4 | min `1` · max `4` |

??? abstract "ISLEMTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `Pos Tahsilat` (2); `Tahsilat` (2) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | min `2009-12-24T00:00:00` · max `2009-12-24T00:00:00` |

??? abstract "TUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | `265.0` (2); `300.0` (1); `385.5` (1) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | min `1900-01-01T15:06:00` · max `1900-01-01T16:06:00` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 4 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/A_ODEME.md`</small>
