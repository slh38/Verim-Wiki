# TEMARENGI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Arayüz bileşen renkleri (Edit, DBGrid, ToolBar; Delphi renk kodu).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `TemaRengi_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `TEMAKODU` | varchar(30) | ✓ |  | **100.0** | **100.0** |
| 3 | `RENK_A` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 4 | `RENK_B` | varchar(20) | ✓ |  | **66.7** | **66.7** |
| 5 | `RENK_C` | varchar(20) | ✓ |  | **66.7** | **66.7** |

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

??? abstract "TemaRengi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | min `1` · max `3` |
    | SQL·test | 100.0% | 3 | min `1` · max `3` |

??? abstract "TEMAKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | `Edit` (1); `DBGrid` (1); `ToolBar` (1) |
    | SQL·test | 100.0% | 3 | `Edit` (1); `DBGrid` (1); `ToolBar` (1) |

??? abstract "RENK_A"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `$00F0E0D2` (2); `$00A9DFFA` (1) |
    | SQL·test | 100.0% | 2 | `$00FAF2ED` (2); `$00A9DFFA` (1) |

??? abstract "RENK_B"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 66.7% | 1 | `$00FAF2ED` (2) |
    | SQL·test | 66.7% | 1 | `$00F0E0D2` (2) |

??? abstract "RENK_C"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 66.7% | 1 | `$00A9DFFA` (2) |
    | SQL·test | 66.7% | 1 | `$00A9DFFA` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 3 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 3 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/TEMARENGI.md`</small>
