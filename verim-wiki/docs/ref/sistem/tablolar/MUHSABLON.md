# MUHSABLON

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Muhasebe şablonu: kart türü (Stok, Banka) başına hesap adları ve indeks. 33 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `MuhSablon_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `KARTADI` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 3 | `HESAPADI` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 4 | `INDEKSI` | smallint | ✓ |  | **100.0** | **100.0** |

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
| PK_MUHSABLON | CLUSTERED | ✓ | ✓ | MuhSablon_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "MuhSablon_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 33 | min `1` · max `33` |
    | SQL·test | 100.0% | 33 | min `1` · max `33` |

??? abstract "KARTADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `Stok` (17); `Banka` (16) |
    | SQL·test | 100.0% | 2 | `Stok` (17); `Banka` (16) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 33 | `Sa***` (8); `Al***` (5); `Ge***` (3); `Fi***` (2); `Kr***` (2); `Te***` (2); `Ta***` (2); `Do***` (1) |
    | SQL·test | 100.0% | 33 | `Sa***` (8); `Al***` (5); `Ge***` (3); `Fi***` (2); `Kr***` (2); `Te***` (2); `Ta***` (2); `Do***` (1) |

??? abstract "INDEKSI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 18 | `8` (3); `16` (2); `15` (2); `14` (2); `13` (2); `11` (2); `10` (2); `9` (2) |
    | SQL·test | 100.0% | 18 | `8` (3); `16` (2); `15` (2); `14` (2); `13` (2); `11` (2); `10` (2); `9` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 33 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 33 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/MUHSABLON.md`</small>
