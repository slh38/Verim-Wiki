# Ih_KapKodu

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> İhracat e-faturası — kap/paket cinsi kodları (378 kayıt).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Ih_KapKodu_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `KapKodu` | varchar(10) | ✓ |  | **100.0** | **100.0** |
| 3 | `KapAdi` | varchar(100) | ✓ |  | **100.0** | **100.0** |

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
| PK_Ih_KapKodu | CLUSTERED | ✓ | ✓ | Ih_KapKodu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Ih_KapKodu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 378 | min `1` · max `378` |
    | SQL·test | 100.0% | 378 | min `1` · max `378` |

??? abstract "KapKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 377 | `PB` (2); `AD` (1); `MW` (1); `PR` (1); `MR` (1); `AC` (1); `AB` (1); `SV` (1) |
    | SQL·test | 100.0% | 377 | `PB` (2); `AD` (1); `MW` (1); `PR` (1); `MR` (1); `AC` (1); `AB` (1); `SV` (1) |

??? abstract "KapAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 361 | `Orta boy büyüklükte konteyner, sıkıştırılmış liflerden yapıl…` (3); `Büyük fıçı` (3); `Teneke kutu` (2); `Sandık` (2); `Parça` (2); `Paket` (2); `Orta boy büyüklükte konteyner, örme plastik, kaplamalı ve as…` (2); `Kasa, tahta` (2) |
    | SQL·test | 100.0% | 361 | `Orta boy büyüklükte konteyner, sıkıştırılmış liflerden yapıl…` (3); `Büyük fıçı` (3); `Teneke kutu` (2); `Sandık` (2); `Parça` (2); `Paket` (2); `Orta boy büyüklükte konteyner, örme plastik, kaplamalı ve as…` (2); `Kasa, tahta` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 378 | 2020-02-10 15:13:39 |
| SQL·test | sistem | 378 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/Ih_KapKodu.md`</small>
