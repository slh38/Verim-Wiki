# KOSULLUBICIM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Listelerde koşullu renklendirme (liste, alan, koşul, değer, renk). Yalnız yerelde (24).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `KosulluBicim_ID` 🔑 identity | int |  |  | **100.0** |  |
| 2 | `LISTEADI` | varchar(20) | ✓ |  | **100.0** |  |
| 3 | `AKTIF` | bit | ✓ |  | 41.7 |  |
| 4 | `ALAN1` | varchar(25) | ✓ |  | **70.8** |  |
| 5 | `ALAN2` | varchar(25) | ✓ |  | 8.3 |  |
| 6 | `ALAN3` | varchar(25) | ✓ |  | · |  |
| 7 | `ESIT1` | varchar(20) | ✓ |  | **70.8** |  |
| 8 | `ESIT2` | varchar(20) | ✓ |  | 8.3 |  |
| 9 | `ESIT3` | varchar(20) | ✓ |  | · |  |
| 10 | `EDER1` | varchar(30) | ✓ |  | **66.7** |  |
| 11 | `EDER2` | varchar(30) | ✓ |  | 8.3 |  |
| 12 | `EDER3` | varchar(30) | ✓ |  | · |  |
| 13 | `RENK1` | float | ✓ |  | **62.5** |  |
| 14 | `RENK2` | float | ✓ |  | 8.3 |  |
| 15 | `RENK3` | float | ✓ |  | · |  |
| 16 | `ALAN4` | varchar(25) | ✓ |  | · |  |
| 17 | `ALAN5` | varchar(25) | ✓ |  | · |  |
| 18 | `ESIT4` | varchar(20) | ✓ |  | · |  |
| 19 | `ESIT5` | varchar(20) | ✓ |  | · |  |
| 20 | `EDER4` | varchar(30) | ✓ |  | · |  |
| 21 | `EDER5` | varchar(30) | ✓ |  | · |  |
| 22 | `RENK4` | float | ✓ |  | · |  |
| 23 | `RENK5` | float | ✓ |  | · |  |
| 24 | `GRIDADI` | varchar(20) | ✓ |  | · |  |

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
| PK__KSLBICIM__8A62CFB359FA5E80 | CLUSTERED | ✓ | ✓ | KosulluBicim_ID |  |
| primary key | NONCLUSTERED |  | ✓ | KosulluBicim_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KosulluBicim_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 24 | min `1` · max `29` |

??? abstract "LISTEADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 23 | `CEKKART` (2); `STOKKART` (1); `BANKAKART` (1); `MUHFISI` (1); `IRSALIYE` (1); `KASAKART` (1); `CARIKART` (1); `PRFATURA` (1) |

??? abstract "AKTIF"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 41.7% | 1 | `1` (10) |

??? abstract "ALAN1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 70.8% | 14 | `ISLEMTIPI` (3); `DURUMKODU` (2); `MEVCUT` (1); `BankaKart_ID` (1); `FISTURU` (1); `ISLEMKODU` (1); `PARABIRIMI` (1); `TLBAKIYEBORC` (1) |

??? abstract "ALAN2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 8.3% | 2 | `KDV` (1); `SEVIYE` (1) |

??? abstract "ESIT1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 70.8% | 7 | `esit` (6); `eşit` (4); `buyuk` (3); `esit_degil` (1); `ile_baslar` (1); `küçük` (1); `büyük` (1) |

??? abstract "ESIT2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 8.3% | 1 | `eşit` (2) |

??? abstract "EDER1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 66.7% | 14 | `Portfoyde` (2); `0` (2); `50` (1); `4` (1); `MH_AcilisFisi` (1); `IR_Alis` (1); `TL` (1); `1500` (1) |

??? abstract "EDER2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 8.3% | 1 | `1` (2) |

??? abstract "RENK1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 62.5% | 11 | `255.0` (3); `8421504.0` (2); `33023.0` (2); `65280.0` (1); `12615935.0` (1); `32896.0` (1); `32768.0` (1); `16776960.0` (1) |

??? abstract "RENK2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 8.3% | 2 | `10485760.0` (1); `16711680.0` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 24 | 2014-12-30 21:44:07 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KOSULLUBICIM.md`</small>
