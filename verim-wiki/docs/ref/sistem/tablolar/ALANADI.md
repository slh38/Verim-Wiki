# ALANADI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kolon adı → ekran başlığı çevirisi (Türkçe, İngilizce, Kürtçe…). 1.591 satır; masaüstü arayüz için.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `ReferansAdi` | varchar(50) |  |  | **100.0** | **100.0** |
| 2 | `Turkce` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 3 | `Ingilizce` | varchar(50) | ✓ |  | 37.4 | 37.4 |
| 4 | `Kurtce` | varchar(50) | ✓ |  | 30.1 | 30.1 |
| 5 | `Hollandaca` | varchar(50) | ✓ |  | · | · |
| 6 | `Almanca` | varchar(50) | ✓ |  | · | · |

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
| PK_alanlar | CLUSTERED | ✓ | ✓ | ReferansAdi |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Turkce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1591 | `ZamYuzde` (1); `Zaman` (1); `YUVARLAMA` (1); `YUKSEKLIK` (1); `YnciAdetIndirimYuzde` (1); `YnciAdet` (1); `YEVMIYENO` (1); `YetkiVarYok` (1) |
    | SQL·test | 100.0% | 1591 | `ZamYuzde` (1); `Zaman` (1); `YUVARLAMA` (1); `YUKSEKLIK` (1); `YnciAdetIndirimYuzde` (1); `YnciAdet` (1); `YEVMIYENO` (1); `YetkiVarYok` (1) |

??? abstract "Ingilizce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 37.4% | 560 | `Term` (3); `Price` (3); `Type` (3); `Term Date` (2); `Length` (2); `Extension` (2); `Phone` (2); `Date` (2) |
    | SQL·test | 37.4% | 560 | `Term` (3); `Price` (3); `Type` (3); `Term Date` (2); `Length` (2); `Extension` (2); `Phone` (2); `Date` (2) |

??? abstract "Kurtce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 30.1% | 454 | `Yekûn` (3); `Cure` (3); `Wade` (2); `Dirêjayî` (2); `Têlefon` (2); `Dîrok` (2); `Rêz` (2); `Referans Lêkdank` (2) |
    | SQL·test | 30.1% | 454 | `Yekûn` (3); `Cure` (3); `Wade` (2); `Dirêjayî` (2); `Têlefon` (2); `Dîrok` (2); `Rêz` (2); `Referans Lêkdank` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 1.591 | 2017-10-11 07:09:16 |
| SQL·test | sistem | 1.591 | 2020-08-21 13:56:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/ALANADI.md`</small>
