# __ASAMAYETKI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kullanıcı × firma × aşama yetkisi (sipariş/üretim aşamaları). Yalnız testte (17).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `AsamaYetki_ID` 🔑 identity | int |  |  |  | **100.0** |
| 2 | `Asama_ID` | int | ✓ |  |  | **100.0** |
| 3 | `Kullanici_ID` | int | ✓ |  |  | **100.0** |
| 4 | `Firma_ID` | int | ✓ |  |  | **100.0** |
| 5 | `YetkiVar` | bit | ✓ |  |  | **82.4** |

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
| PK___ASAMAYETKI | CLUSTERED | ✓ | ✓ | AsamaYetki_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AsamaYetki_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 17 | min `1` · max `17` |

??? abstract "Asama_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 9 | min `1` · max `1004` |

??? abstract "Kullanici_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 2 | min `1` · max `2` |

??? abstract "Firma_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 2 | min `1` · max `3` |

??? abstract "YetkiVar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 82.4% | 1 | `1` (14) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2020-12-02 18:15:44 |
| SQL·test | sistem | 17 | 2023-02-04 17:01:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__ASAMAYETKI.md`</small>
