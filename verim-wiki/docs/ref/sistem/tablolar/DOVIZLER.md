# DOVIZLER

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Döviz listesi (simge, kuruş adı, açıklama). 162 satır; içinde 'aaa' deneme kaydı ve eski YTL var. KULLAN yalnız 1 satırda işaretli.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Dovizler_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `KISAADI` | varchar(5) | ✓ |  | **100.0** | **100.0** |
| 3 | `SIMGESI` | varchar(5) | ✓ |  | **100.0** | **100.0** |
| 4 | `KURUSADI` | varchar(10) | ✓ |  | 11.7 | 11.7 |
| 5 | `DURUMU` | bit | ✓ |  | 2.5 | 2.5 |
| 6 | `ACIKLAMA` | varchar(30) | ✓ |  | **100.0** | **100.0** |
| 7 | `ACIKLAMASI` | varchar(50) | ✓ |  | · | · |
| 8 | `KULLAN` | bit | ✓ |  | 0.6 | 0.6 |
| 9 | `ENTITY` | varchar(75) | ✓ |  | · | · |
| 10 | `Currency` | varchar(75) | ✓ |  | · | · |
| 11 | `AlphabeticCode` | varchar(3) | ✓ |  | · | · |
| 12 | `NumericCode` | varchar(3) | ✓ |  | · | · |
| 13 | `MinorUnit` | varchar(4) | ✓ |  | · | · |
| 14 | `SabitKur` | decimal(18,6) | ✓ |  | · | · |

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
| PK__DOVIZLER__36F5BA337C1A6C5A | CLUSTERED | ✓ | ✓ | Dovizler_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Dovizler_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 162 | min `1` · max `162` |
    | SQL·test | 100.0% | 162 | min `1` · max `162` |

??? abstract "KISAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 162 | `aa***` (1); `RO***` (1); `YT***` (1); `UZ***` (1); `TM***` (1); `UA***` (1); `KZ***` (1); `ZW***` (1) |
    | SQL·test | 100.0% | 162 | `aa***` (1); `RO***` (1); `YT***` (1); `UZ***` (1); `TM***` (1); `UA***` (1); `KZ***` (1); `ZW***` (1) |

??? abstract "SIMGESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 162 | `aa` (1); `RON` (1); `YTL` (1); `UZS` (1); `TMM` (1); `UAH` (1); `KZT` (1); `ZWD` (1) |
    | SQL·test | 100.0% | 162 | `aa` (1); `RON` (1); `YTL` (1); `UZS` (1); `TMM` (1); `UAH` (1); `KZT` (1); `ZWD` (1) |

??? abstract "KURUSADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 11.7% | 12 | `centime` (4); `cent` (4); `penny` (2); `ban` (1); `yeni kuruş` (1); `tiin` (1); `kurus` (1); `centaro` (1) |
    | SQL·test | 11.7% | 12 | `centime` (4); `cent` (4); `penny` (2); `ban` (1); `yeni kuruş` (1); `tiin` (1); `kurus` (1); `centaro` (1) |

??? abstract "DURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 2.5% | 1 | `1` (4) |
    | SQL·test | 2.5% | 1 | `1` (4) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 162 | `aaa` (1); `Romen Yeni Leyi` (1); `Yeni Türk Lirası` (1); `Özbekistan Somu` (1); `Türkmenistan Manatı` (1); `Ukrayna Grevniyası` (1); `Kazak Tengesi` (1); `Zimbabwe Doları` (1) |
    | SQL·test | 100.0% | 162 | `aaa` (1); `Romen Yeni Leyi` (1); `Yeni Türk Lirası` (1); `Özbekistan Somu` (1); `Türkmenistan Manatı` (1); `Ukrayna Grevniyası` (1); `Kazak Tengesi` (1); `Zimbabwe Doları` (1) |

??? abstract "KULLAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 0.6% | 1 | `1` (1) |
    | SQL·test | 0.6% | 1 | `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 162 | 2018-11-14 15:01:53 |
| SQL·test | sistem | 162 | 2020-08-21 13:56:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/DOVIZLER.md`</small>
