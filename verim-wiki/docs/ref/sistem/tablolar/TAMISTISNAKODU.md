# TAMISTISNAKODU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> GİB tam KDV istisna kodları (kod, ad; 44 kayıt) — ISTISNA tipi e-faturada kullanılır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `TamIstisnaKodu_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kodu` | varchar(10) | ✓ |  | **100.0** | **100.0** |
| 3 | `Adi` | varchar(750) | ✓ |  | **97.7** | **97.7** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_ISTISNAKODLARI](../viewler/View_ISTISNAKODLARI.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_TAMISTISNAKODU | CLUSTERED | ✓ | ✓ | TamIstisnaKodu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TamIstisnaKodu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 44 | min `1` · max `44` |
    | SQL·test | 100.0% | 44 | min `1` · max `44` |

??? abstract "Kodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 44 | `339` (1); `338` (1); `337` (1); `336` (1); `335` (1); `334` (1); `333` (1); `332` (1) |
    | SQL·test | 100.0% | 44 | `339` (1); `338` (1); `337` (1); `336` (1); `335` (1); `334` (1); `333` (1); `332` (1) |

??? abstract "Adi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 97.7% | 42 | `KD*** 13*** md*** Ka***` (2); `13*** Gı*** Ta*** ve***` (2); `İm*** Sa*** il*** Tu***` (1); `İm*** Ma*** İh***` (1); `Tü*** Ak*** Ga*** Bo***` (1); `Ge*** 40*** UE*** Mü***` (1); `KD*** 13*** Ba*** Ki***` (1); `KD*** Ge*** 39*** Md***` (1) |
    | SQL·test | 97.7% | 42 | `KD*** 13*** md*** Ka***` (2); `13*** Gı*** Ta*** ve***` (2); `İm*** Sa*** il*** Tu***` (1); `İm*** Ma*** İh***` (1); `Tü*** Ak*** Ga*** Bo***` (1); `Ge*** 40*** UE*** Mü***` (1); `KD*** 13*** Ba*** Ki***` (1); `KD*** Ge*** 39*** Md***` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 44 | 2016-01-01 07:34:05 |
| SQL·test | sistem | 44 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/TAMISTISNAKODU.md`</small>
