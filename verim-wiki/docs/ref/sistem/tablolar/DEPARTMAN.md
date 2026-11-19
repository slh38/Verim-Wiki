# DEPARTMAN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Terazi/yazar kasa departman tanımı (SÜT, ET, TEMİZLİK; tartılı/tartısız, KDV). Yalnız yerelde (12).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Departman_ID` 🔑 identity | int |  |  | **100.0** |  |
| 2 | `NO_` | varchar(2) | ✓ |  | **100.0** |  |
| 3 | `ISIM` | varchar(50) | ✓ |  | 33.3 |  |
| 4 | `FIYAT` | float | ✓ |  | · |  |
| 5 | `TARTI` | varchar(10) | ✓ |  | **100.0** |  |
| 6 | `KDV` | varchar(5) | ✓ |  | 16.7 |  |
| 7 | `KDVID` | int | ✓ |  | 25.0 |  |
| 8 | `DURUMU` | varchar(3) | ✓ |  | 25.0 |  |
| 9 | `DURUMU2` | varchar(3) | ✓ |  | **100.0** |  |
| 10 | `D3` | varchar(3) | ✓ |  | **100.0** |  |
| 11 | `D4` | varchar(3) | ✓ |  | **100.0** |  |
| 12 | `D5` | varchar(3) | ✓ |  | **100.0** |  |
| 13 | `D6` | varchar(3) | ✓ |  | **100.0** |  |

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
| PK__DPARTMAN__8B9212A52D27B809 | CLUSTERED | ✓ | ✓ | Departman_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Departman_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Departman_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | min `1` · max `12` |

??? abstract "NO_"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | `12` (1); `11` (1); `10` (1); `09` (1); `08` (1); `07` (1); `06` (1); `05` (1) |

??? abstract "ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 33.3% | 4 | `SÜT` (1); `ET` (1); `TEMİZLİK` (1); `TEMEL GIDA` (1) |

??? abstract "TARTI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `Tartısız` (10); `Tartılı` (2) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 16.7% | 2 | `08` (1); `01` (1) |

??? abstract "KDVID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 25.0% | 3 | `3` (1); `4` (1); `2` (1) |

??? abstract "DURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 25.0% | 3 | `019` (1); `003` (1); `011` (1) |

??? abstract "DURUMU2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `000` (10); `016` (2) |

??? abstract "D3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `124` (12) |

??? abstract "D4"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `0` (12) |

??? abstract "D5"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `0` (12) |

??? abstract "D6"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `0` (12) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 12 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/DEPARTMAN.md`</small>
