# EFATURAOTVTIPI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> ÖTV tipleri ve GİB ÖTV kodları (7 kayıt).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `EFaturaOtvTipi_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `OTVTipi` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 3 | `OTVKodu` | varchar(10) | ✓ |  | **100.0** | **100.0** |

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
| PK_EFATURAOTVTIPI | CLUSTERED | ✓ | ✓ | EFaturaOtvTipi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "EFaturaOtvTipi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 7 | min `1` · max `7` |
    | SQL·test | 100.0% | 7 | min `1` · max `7` |

??? abstract "OTVTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 7 | `ÖTV 4. Liste` (1); `ÖTV 3C Liste` (1); `ÖTV 3B Liste` (1); `ÖTV 3A Liste` (1); `ÖTV 3. Liste` (1); `ÖTV 2. Liste` (1); `ÖTV 1. Liste` (1) |
    | SQL·test | 100.0% | 7 | `ÖTV 4. Liste` (1); `ÖTV 3C Liste` (1); `ÖTV 3B Liste` (1); `ÖTV 3A Liste` (1); `ÖTV 3. Liste` (1); `ÖTV 2. Liste` (1); `ÖTV 1. Liste` (1) |

??? abstract "OTVKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 7 | `0074` (1); `0077` (1); `0076` (1); `0075` (1); `0073` (1); `9077` (1); `0071` (1) |
    | SQL·test | 100.0% | 7 | `0074` (1); `0077` (1); `0076` (1); `0075` (1); `0073` (1); `9077` (1); `0071` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 7 | 2014-12-30 21:44:08 |
| SQL·test | sistem | 7 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/EFATURAOTVTIPI.md`</small>
