# BIRIMLER

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Birim seçim listesi (Metre, Adet). 2 satır; asıl birimler firma DB'de.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Birimler_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `SIMGESI` | varchar(10) | ✓ |  | **100.0** | **100.0** |
| 3 | `ACIKLAMA` | varchar(50) | ✓ |  | · | · |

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
| PK__BIRIMLER__8A62CFB31DE57479 | CLUSTERED | ✓ | ✓ | Birimler_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Birimler_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Birimler_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | min `1` · max `2` |
    | SQL·test | 100.0% | 2 | min `1` · max `2` |

??? abstract "SIMGESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `Metre` (1); `Adet` (1) |
    | SQL·test | 100.0% | 2 | `Metre` (1); `Adet` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 2 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 2 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/BIRIMLER.md`</small>
