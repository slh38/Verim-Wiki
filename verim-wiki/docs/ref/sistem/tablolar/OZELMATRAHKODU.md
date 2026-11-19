# OZELMATRAHKODU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> GİB özel matrah kodları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `OzelMatrahKodu_ID` 🔑 identity | int |  |  | **100.0** |  |
| 2 | `Kodu` | varchar(10) | ✓ |  | **100.0** |  |
| 3 | `Adi` | varchar(200) | ✓ |  | **100.0** |  |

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
| PK_OZELMATRAHKODU | CLUSTERED | ✓ | ✓ | OzelMatrahKodu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "OzelMatrahKodu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 11 | min `1` · max `11` |

??? abstract "Kodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 11 | `811` (1); `810` (1); `809` (1); `808` (1); `807` (1); `806` (1); `805` (1); `804` (1) |

??? abstract "Adi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 11 | `Tü*** Şo*** ve*** Ot***` (1); `Te*** ka*** ve*** je***` (1); `Be*** ta*** ya*** şe***` (1); `Kü*** gü*** ve*** gü***` (1); `Ga*** de*** ve*** be***` (1); `Tü*** ma*** ve*** ba***` (1); `Al*** ma*** ve*** al***` (1); `Gü*** de*** ve*** mü***` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 11 | 2016-01-01 07:34:05 |
| SQL·test | sistem | 0 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/OZELMATRAHKODU.md`</small>
