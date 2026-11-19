# G_ODEME

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> A_ODEME ile aynı yapı (el terminali/hızlı satış ödemeleri ara tablosu). Yerelde 2 deneme kaydı.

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
| PK__G_ODEME__3214EC274D94879B | CLUSTERED | ✓ | ✓ | ID |  |
| primary key | NONCLUSTERED |  | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | min `7` · max `8` |

??? abstract "ISLEMTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `Pos Tahsilat` (1); `Tahsilat` (1) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | min `2009-12-24T00:00:00` · max `2009-12-24T00:00:00` |

??? abstract "TUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `385.5` (1); `265.0` (1) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | min `1900-01-01T13:13:00` · max `1900-01-01T13:13:00` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 2 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/G_ODEME.md`</small>
