# Ih_UlkeKodu

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> İhracat e-faturası — ülke kodları (257 kayıt; ad, no, ISO kod, İngilizce ad).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Ih_UlkeKodu_ID` | float | ✓ |  | **100.0** | **100.0** |
| 2 | `Ulke` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 3 | `No` | float | ✓ |  | **92.2** | **92.2** |
| 4 | `Kod` | varchar(50) | ✓ |  | **98.1** | **98.1** |
| 5 | `Country` | varchar(50) | ✓ |  | **100.0** | **100.0** |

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

??? abstract "Ih_UlkeKodu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 257 | min `1.0` · max `257.0` |
    | SQL·test | 100.0% | 257 | min `1.0` · max `257.0` |

??? abstract "Ulke"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 257 | `A.B.D.` (1); `AFGANİSTAN` (1); `ALMANYA` (1); `AMERİKA KÜÇÜK OUT. ADALARI` (1); `AMERİKAN SAMOA` (1); `AMERİKAN VİRGİN ADALARI` (1); `ANDORRA` (1); `ANGOLA` (1) |
    | SQL·test | 100.0% | 257 | `A.B.D.` (1); `AFGANİSTAN` (1); `ALMANYA` (1); `AMERİKA KÜÇÜK OUT. ADALARI` (1); `AMERİKAN SAMOA` (1); `AMERİKAN VİRGİN ADALARI` (1); `ANDORRA` (1); `ANGOLA` (1) |

??? abstract "No"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 92.2% | 237 | `400.0` (1); `660.0` (1); `4.0` (1); `832.0` (1); `830.0` (1); `457.0` (1); `43.0` (1); `330.0` (1) |
    | SQL·test | 92.2% | 237 | `400.0` (1); `660.0` (1); `4.0` (1); `832.0` (1); `830.0` (1); `457.0` (1); `43.0` (1); `330.0` (1) |

??? abstract "Kod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 98.1% | 252 | `US` (1); `AF` (1); `DE` (1); `UM` (1); `AS` (1); `AD` (1); `AO` (1); `AI` (1) |
    | SQL·test | 98.1% | 252 | `US` (1); `AF` (1); `DE` (1); `UM` (1); `AS` (1); `AD` (1); `AO` (1); `AI` (1) |

??? abstract "Country"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 257 | `UNITED STATES` (1); `AFGHANISTAN` (1); `GERMANY` (1); `US MINOR OUTLYING ISLANDS` (1); `AMERICAN SAMOA` (1); `AMERICAN VIGIN ISLANDS` (1); `ANDORRA` (1); `ANGOLA` (1) |
    | SQL·test | 100.0% | 257 | `UNITED STATES` (1); `AFGHANISTAN` (1); `GERMANY` (1); `US MINOR OUTLYING ISLANDS` (1); `AMERICAN SAMOA` (1); `AMERICAN VIGIN ISLANDS` (1); `ANDORRA` (1); `ANGOLA` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 257 | 2020-02-10 15:13:39 |
| SQL·test | sistem | 257 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/Ih_UlkeKodu.md`</small>
