# CEVIRI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Menü ve modül adı çevirileri (169 satır).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `ReferansAdi` | varchar(100) |  |  | **100.0** | **100.0** |
| 2 | `Turkce` | varchar(150) | ✓ |  | **100.0** | **100.0** |
| 3 | `Ingilizce` | varchar(150) | ✓ |  | **97.6** | **97.6** |
| 4 | `Kurtce` | varchar(150) | ✓ |  | 28.4 | 28.4 |
| 5 | `Hollandaca` | varchar(150) | ✓ |  | **95.9** | **95.9** |
| 6 | `Almanca` | varchar(150) | ✓ |  | · | · |
| 7 | `Grubu` | varchar(20) | ✓ |  | 8.9 | 8.9 |
| 8 | `Sira` | smallint | ✓ |  | 5.3 | 5.3 |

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
| PK_CEVIRI | CLUSTERED | ✓ | ✓ | ReferansAdi |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Turkce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 155 | `Üretim` (2); `Stok İşlemleri` (2); `Stok Hareketleri` (2); `Siparişler` (2); `Muhasebe` (2); `Kasalar` (2); `Görevler` (2); `Faturalar` (2) |
    | SQL·test | 100.0% | 155 | `Üretim` (2); `Stok İşlemleri` (2); `Stok Hareketleri` (2); `Siparişler` (2); `Muhasebe` (2); `Kasalar` (2); `Görevler` (2); `Faturalar` (2) |

??? abstract "Ingilizce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 97.6% | 144 | `Stock Transactions` (3); `Production` (2); `Installment Transactions` (2); `Installment Payment` (2); `Installment Plans` (2); `Orders` (2); `Order Details` (2); `Accountant` (2) |
    | SQL·test | 97.6% | 144 | `Stock Transactions` (3); `Production` (2); `Installment Transactions` (2); `Installment Payment` (2); `Installment Plans` (2); `Orders` (2); `Order Details` (2); `Accountant` (2) |

??? abstract "Kurtce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 28.4% | 39 | `Kirariyên Stokê` (2); `Tevgerên Stokan` (2); `Jimaryarî` (2); `Kase` (2); `Barname` (2); `Çek Sened` (2); `Kartên Rewacê` (2); `Benqe` (2) |
    | SQL·test | 28.4% | 39 | `Kirariyên Stokê` (2); `Tevgerên Stokan` (2); `Jimaryarî` (2); `Kase` (2); `Barname` (2); `Çek Sened` (2); `Kartên Rewacê` (2); `Benqe` (2) |

??? abstract "Hollandaca"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 95.9% | 149 | `Productie` (2); `Voorraad serienummers afschriften` (2); `Voorraad` (2); `Bestellingen` (2); `boekhouding` (2); `kassabeheer` (2); `Zendingen` (2); `opdrachtbeheer` (2) |
    | SQL·test | 95.9% | 149 | `Productie` (2); `Voorraad serienummers afschriften` (2); `Voorraad` (2); `Bestellingen` (2); `boekhouding` (2); `kassabeheer` (2); `Zendingen` (2); `opdrachtbeheer` (2) |

??? abstract "Grubu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 8.9% | 2 | `Filtreleme` (9); `Satir Turu` (6) |
    | SQL·test | 8.9% | 2 | `Filtreleme` (9); `Satir Turu` (6) |

??? abstract "Sira"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 5.3% | 9 | `6` (1); `5` (1); `9` (1); `8` (1); `7` (1); `2` (1); `1` (1); `4` (1) |
    | SQL·test | 5.3% | 9 | `6` (1); `5` (1); `9` (1); `8` (1); `7` (1); `2` (1); `1` (1); `4` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 169 | 2017-10-11 07:09:16 |
| SQL·test | sistem | 169 | 2020-08-21 13:56:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/CEVIRI.md`</small>
