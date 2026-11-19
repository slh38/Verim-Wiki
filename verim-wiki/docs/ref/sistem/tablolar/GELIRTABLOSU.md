# GELIRTABLOSU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Gelir tablosu şablonu: satır, hesap kodu, bağlı hesaplar ve fark hesapları listesi (tırnaklı virgüllü). 53 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `GelirTablosu_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `HesapKodu` | varchar(50) | ✓ |  | **75.5** | **75.5** |
| 3 | `HesapAdi` | varchar(150) | ✓ |  | **100.0** | **100.0** |
| 4 | `BagliHesaplar` | varchar(150) | ✓ |  | **100.0** | **100.0** |
| 5 | `FarkHesaplar` | varchar(150) | ✓ |  | 11.3 | 11.3 |
| 6 | `OncekiDonem` | decimal(18,6) | ✓ |  | · | · |
| 7 | `CariDonem` | decimal(18,6) | ✓ |  | · | · |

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
| PK_Sayfa1$ | CLUSTERED | ✓ | ✓ | GelirTablosu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "GelirTablosu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 53 | min `1` · max `53` |
    | SQL·test | 100.0% | 53 | min `1` · max `53` |

??? abstract "HesapKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 75.5% | 40 | `692` (1); `691` (1); `690` (1); `689` (1); `681` (1); `680` (1); `679` (1); `671` (1) |
    | SQL·test | 75.5% | 40 | `692` (1); `691` (1); `690` (1); `689` (1); `681` (1); `680` (1); `679` (1); `671` (1) |

??? abstract "HesapAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 53 | `3-*** Ge***` (2); `DÖ*** NE*** KÂ*** VE***` (1); `K-*** KÂ*** VE*** VE***` (1); `DÖ*** KÂ*** VE*** ZA***` (1); `3-*** Ol*** Dı*** Gi***` (1); `2-*** Dö*** Gi*** ve***` (1); `1-*** Kı*** Gi*** ve***` (1); `J-*** DI*** Gİ*** VE***` (1) |
    | SQL·test | 100.0% | 53 | `3-*** Ge***` (2); `DÖ*** NE*** KÂ*** VE***` (1); `K-*** KÂ*** VE*** VE***` (1); `DÖ*** KÂ*** VE*** ZA***` (1); `3-*** Ol*** Dı*** Gi***` (1); `2-*** Dö*** Gi*** ve***` (1); `1-*** Kı*** Gi*** ve***` (1); `J-*** DI*** Gİ*** VE***` (1) |

??? abstract "BagliHesaplar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 48 | `'600','601','602'` (4); `'600','601','602','640','641','642','643','644','645','646',…` (3); `'691'` (1); `'689'` (1); `'681'` (1); `'680'` (1); `'680','681','689'` (1); `'679'` (1) |
    | SQL·test | 100.0% | 48 | `'600','601','602'` (4); `'600','601','602','640','641','642','643','644','645','646',…` (3); `'691'` (1); `'689'` (1); `'681'` (1); `'680'` (1); `'680','681','689'` (1); `'679'` (1) |

??? abstract "FarkHesaplar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 11.3% | 4 | `'610','611','612','620','621','622','623','630','631','632',…` (3); `'610','611','612','620','621','622','623','630','631','632'` (1); `'610','611','612','620','621','622','623'` (1); `'610','611','612'` (1) |
    | SQL·test | 11.3% | 4 | `'610','611','612','620','621','622','623','630','631','632',…` (3); `'610','611','612','620','621','622','623','630','631','632'` (1); `'610','611','612','620','621','622','623'` (1); `'610','611','612'` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 53 | 2014-12-30 21:44:07 |
| SQL·test | sistem | 53 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/GELIRTABLOSU.md`</small>
