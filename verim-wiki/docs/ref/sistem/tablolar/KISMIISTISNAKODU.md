# KISMIISTISNAKODU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> GİB kısmi KDV istisna kodları (kod, ad; 40 kayıt).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `KismiIstisnaKodu_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kodu` | varchar(10) | ✓ |  | **100.0** | **100.0** |
| 3 | `Adi` | varchar(250) | ✓ |  | **100.0** | **100.0** |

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
| PK_KISMIISTISNAKODU | CLUSTERED | ✓ | ✓ | KismiIstisnaKodu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KismiIstisnaKodu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 40 | min `1` · max `43` |
    | SQL·test | 100.0% | 40 | min `1` · max `43` |

??? abstract "Kodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 40 | `242` (1); `241` (1); `250` (1); `240` (1); `239` (1); `238` (1); `237` (1); `236` (1) |
    | SQL·test | 100.0% | 40 | `242` (1); `241` (1); `250` (1); `240` (1); `239` (1); `238` (1); `237` (1); `236` (1) |

??? abstract "Adi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 40 | `KD*** 17*** md*** Gü***` (1); `Tü*** Ga*** Bo*** Ha***` (1); `Di***` (1); `17*** Pa*** Ve*** Fa***` (1); `17*** Ta*** Fi*** Ki***` (1); `17*** Va*** Va*** Ki***` (1); `17*** 53*** Sa*** Ka***` (1); `19*** Us*** Gö*** Yü***` (1) |
    | SQL·test | 100.0% | 40 | `KD*** 17*** md*** Gü***` (1); `Tü*** Ga*** Bo*** Ha***` (1); `Di***` (1); `17*** Pa*** Ve*** Fa***` (1); `17*** Ta*** Fi*** Ki***` (1); `17*** Va*** Va*** Ki***` (1); `17*** 53*** Sa*** Ka***` (1); `19*** Us*** Gö*** Yü***` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 40 | 2016-01-01 07:34:05 |
| SQL·test | sistem | 40 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KISMIISTISNAKODU.md`</small>
