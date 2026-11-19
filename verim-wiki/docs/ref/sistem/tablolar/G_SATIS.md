# G_SATIS

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> A_SATIS ile aynı yapı (hızlı satış satırları ara tablosu). Yerelde 3 deneme kaydı (ürün adları 'Delphi', 'C Sharp', 'Elma').

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  | **100.0** |  |
| 2 | `ISLEMTARIHI` | datetime | ✓ |  | **100.0** |  |
| 3 | `BARKOD` | varchar(14) | ✓ |  | **100.0** |  |
| 4 | `STOKADI` | varchar(19) | ✓ |  | **100.0** |  |
| 5 | `MIKTAR` | float | ✓ |  | **100.0** |  |
| 6 | `FIYAT` | float | ✓ |  | **100.0** |  |
| 7 | `TUTARI` | float | ✓ |  | **100.0** |  |
| 8 | `BIRIMI` | varchar(10) | ✓ |  | **100.0** |  |
| 9 | `SAAT` | datetime | ✓ |  | **100.0** |  |
| 10 | `ONAY` | bit | ✓ |  | · |  |
| 11 | `PLASIYER` | varchar(20) | ✓ |  | · |  |
| 12 | `FISNO` | varchar(10) | ✓ |  | · |  |
| 13 | `I_MIKTAR` | float | ✓ |  | · |  |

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
| PK__G_SATIS__3214EC275165187F | CLUSTERED | ✓ | ✓ | ID |  |
| primary key | NONCLUSTERED |  | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | min `13` · max `15` |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | min `2009-12-24T00:00:00` · max `2009-12-24T00:00:00` |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | `[13 hane]` (2); `[7 hane]` (1) |

??? abstract "STOKADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | `Delphi` (1); `C Sharp` (1); `Elma` (1) |

??? abstract "MIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | `25.0` (1); `13.0` (1); `4.51` (1) |

??? abstract "FIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | `22.1` (1); `16.1538461538462` (1); `5.99334811529933` (1) |

??? abstract "TUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | `552.5` (1); `210.0` (1); `27.03` (1) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `Adet` (2); `Kg` (1) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | min `1900-01-01T13:12:00` · max `1900-01-01T13:12:00` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 3 | 2014-12-30 21:44:08 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/G_SATIS.md`</small>
