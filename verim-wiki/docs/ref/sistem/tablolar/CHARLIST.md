# CHARLIST

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı tanımlı grafik/sorgu listesi (yalnız testte, 6).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `CharList_ID` 🔑 identity | int |  |  |  | **100.0** |
| 2 | `Tipi` | varchar(10) | ✓ |  |  | **100.0** |
| 3 | `Grubu` | varchar(20) | ✓ |  |  | · |
| 4 | `Adi` | varchar(50) | ✓ |  |  | **100.0** |
| 5 | `KayitSayisi` | int | ✓ |  |  | **50.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (1):**

- [CHARSERI](../tablolar/CHARSERI.md).`CharList_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CHARSERI"] -->|CharList_FID| n1["CHARLIST"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_CHARLIST | CLUSTERED | ✓ | ✓ | CharList_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CharList_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 6 | min `1` · max `6` |

??? abstract "Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 2 | `Grafik` (5); `Sorgu` (1) |

??? abstract "Adi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 6 | `Be*** To***` (1); `Se*** St*** Dö*** Sa***` (1); `Ay*** Gö*** Sa*** Ad***` (1); `En*** Fa*** Ma*** Al***` (1); `En*** Fa*** Sa*** Ür***` (1); `En*** Yü*** Ci*** Ür***` (1) |

??? abstract "KayitSayisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 50.0% | 2 | `10` (2); `100` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2023-12-31 17:35:22 |
| SQL·test | sistem | 6 | 2025-02-24 13:09:09 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/CHARLIST.md`</small>
