# GRIDSEC

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Izgara görünüm ayarları (çizgi, satır yüksekliği, yazı tipi).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `GridSec_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `IZGARA` | bit | ✓ |  | **100.0** | **100.0** |
| 3 | `COL` | bit | ✓ |  | **100.0** | **100.0** |
| 4 | `ROW` | bit | ✓ |  | **100.0** | **100.0** |
| 5 | `IND` | bit | ✓ |  | **100.0** | **100.0** |
| 6 | `Renk1` | float | ✓ |  | · | · |
| 7 | `Renk2` | float | ✓ |  | · | · |
| 8 | `SatirYuksekligi` | int | ✓ |  | **50.0** | · |
| 9 | `YaziTipi` | varchar(50) | ✓ |  | **50.0** | · |
| 10 | `YaziBoyutu` | int | ✓ |  | **50.0** | · |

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
| PK__GRIDSEC__8A62CFB348CFD27E | CLUSTERED | ✓ | ✓ | GridSec_ID |  |
| primary key | NONCLUSTERED |  | ✓ | GridSec_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "GridSec_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | min `1` · max `2` |
    | SQL·test | 100.0% | 1 | min `1` · max `1` |

??? abstract "IZGARA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |
    | SQL·test | 100.0% | 1 | `1` (1) |

??? abstract "COL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |
    | SQL·test | 100.0% | 1 | `1` (1) |

??? abstract "ROW"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |
    | SQL·test | 100.0% | 1 | `1` (1) |

??? abstract "IND"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |
    | SQL·test | 100.0% | 1 | `1` (1) |

??? abstract "SatirYuksekligi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 50.0% | 1 | `20` (1) |

??? abstract "YaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 50.0% | 1 | `Arial` (1) |

??? abstract "YaziBoyutu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 50.0% | 1 | `10` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 2 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 1 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/GRIDSEC.md`</small>
