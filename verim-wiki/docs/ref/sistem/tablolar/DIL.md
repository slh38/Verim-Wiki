# DIL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Arayüz dilleri (Türkçe, İngilizce, Almanca, Flemenkçe, Kürtçe).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Dil_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `DilAdi` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 3 | `Turkce` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 4 | `Ingilizce` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 5 | `Almanca` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 6 | `Flemenkce` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 7 | `Kurtce` | varchar(20) | ✓ |  | **100.0** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (1):**

- [KULLANICI](../tablolar/KULLANICI.md).`Dil_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KULLANICI"] -->|Dil_FID| n1["DIL"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_DIL | CLUSTERED | ✓ | ✓ | Dil_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Dil_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5 | min `1` · max `5` |
    | SQL·test | 100.0% | 5 | min `1` · max `5` |

??? abstract "DilAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5 | `Kurtce` (1); `Flemenkce` (1); `Almanca` (1); `Ingilizce` (1); `Turkce` (1) |
    | SQL·test | 100.0% | 5 | `Kurtce` (1); `Flemenkce` (1); `Almanca` (1); `Ingilizce` (1); `Turkce` (1) |

??? abstract "Turkce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5 | `Kürtçe` (1); `Flemenkçe` (1); `Almanca` (1); `İngilizce` (1); `Türkçe` (1) |
    | SQL·test | 100.0% | 5 | `Kürtçe` (1); `Flemenkçe` (1); `Almanca` (1); `İngilizce` (1); `Türkçe` (1) |

??? abstract "Ingilizce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5 | `Kurdish` (1); `Flemenkce` (1); `German` (1); `English` (1); `Turkish` (1) |
    | SQL·test | 100.0% | 5 | `Kurdish` (1); `Flemenkce` (1); `German` (1); `English` (1); `Turkish` (1) |

??? abstract "Almanca"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5 | `Kurdisch` (1); `Holländisch` (1); `Deutsch` (1); `Englisch` (1); `Türkisch` (1) |
    | SQL·test | 100.0% | 5 | `Kurdisch` (1); `Holländisch` (1); `Deutsch` (1); `Englisch` (1); `Türkisch` (1) |

??? abstract "Flemenkce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5 | `Koerdisch` (1); `Nederlands` (1); `Duits` (1); `Engels` (1); `Turks` (1) |
    | SQL·test | 100.0% | 5 | `Koerdisch` (1); `Nederlands` (1); `Duits` (1); `Engels` (1); `Turks` (1) |

??? abstract "Kurtce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5 | `Kurdish` (1); `Dutch` (1); `German` (1); `English` (1); `Turkish` (1) |
    | SQL·test | 100.0% | 5 | `Kurdish` (1); `Dutch` (1); `German` (1); `English` (1); `Turkish` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 5 | 2016-11-26 10:30:14 |
| SQL·test | sistem | 5 | 2020-08-21 13:56:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/DIL.md`</small>
