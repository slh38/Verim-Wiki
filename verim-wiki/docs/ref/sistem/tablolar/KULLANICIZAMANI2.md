# KULLANICIZAMANI2

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> KULLANICIZAMANI'nın eski kopyası (yerelde 13 oturum kaydı).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `ClientName` | varchar(50) | ✓ |  | **100.0** |  |
| 2 | `BaslamaZamani` | datetime | ✓ |  | **92.3** |  |
| 3 | `BitisZamani` | datetime | ✓ |  | **92.3** |  |
| 4 | `CalismaSuresi` | decimal(18,6) | ✓ |  | **92.3** |  |
| 5 | `UserName` | varchar(25) | ✓ |  | · |  |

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

??? abstract "BaslamaZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 92.3% | 12 | min `2014-12-30T21:49:43` · max `2018-01-01T11:48:08` |

??? abstract "BitisZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 92.3% | 12 | min `2015-07-16T11:36:02` · max `2019-12-01T10:51:57` |

??? abstract "CalismaSuresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 92.3% | 12 | `732.0718` (1); `695.392` (1); `1172.8811` (1); `119.9021` (1); `1393.8021` (1); `525.3805` (1); `0.0161` (1); `0.0077` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 13 | 2018-11-14 15:01:53 |
| SQL·test | sistem | 0 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KULLANICIZAMANI2.md`</small>
