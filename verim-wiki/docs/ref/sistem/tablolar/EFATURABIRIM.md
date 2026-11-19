# EFATURABIRIM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Birim adı → e-Fatura (UN/ECE Rec 20) birim kodu sözlüğü (102 kayıt; C62 adet, KGM kg, MTR metre…).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `EFaturaBirim_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `BirimAdi` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 3 | `EFaturaBirimi` | varchar(10) | ✓ |  | **100.0** | **100.0** |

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
| PK_EFATURABIRIM | CLUSTERED | ✓ | ✓ | EFaturaBirim_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "EFaturaBirim_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 102 | min `1` · max `103` |
    | SQL·test | 100.0% | 102 | min `1` · max `103` |

??? abstract "BirimAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 101 | `RULO` (2); `SANTİMETRE KARE` (1); `STER` (1); `GALON` (1); `MİLİLİTRE` (1); `PLAKA` (1); `TENEKE` (1); `DÖNÜM` (1) |
    | SQL·test | 100.0% | 101 | `RULO` (2); `SANTİMETRE KARE` (1); `STER` (1); `GALON` (1); `MİLİLİTRE` (1); `PLAKA` (1); `TENEKE` (1); `DÖNÜM` (1) |

??? abstract "EFaturaBirimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 102 | `CMK` (1); `G26` (1); `GLL` (1); `MLT` (1); `PG` (1); `TN` (1); `ACR` (1); `CH` (1) |
    | SQL·test | 100.0% | 102 | `CMK` (1); `G26` (1); `GLL` (1); `MLT` (1); `PG` (1); `TN` (1); `ACR` (1); `CH` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 102 | 2016-01-01 07:34:05 |
| SQL·test | sistem | 102 | 2020-08-21 13:56:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/EFATURABIRIM.md`</small>
