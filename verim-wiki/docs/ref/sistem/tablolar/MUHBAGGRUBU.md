# MUHBAGGRUBU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Muhasebe bağlantı grupları (KesilenCekler, BagKur, Stopaj…) — firma DB'deki MUHBAGLANTISI kurallarının şablonu. 96 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `BaglantiSirasi` | varchar(20) |  |  | **100.0** | **100.0** |
| 2 | `BaglantiKodu` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 3 | `BaglantiGrubu` | varchar(50) | ✓ |  | **90.6** | **90.5** |
| 4 | `DisplayKodu` | varbinary(50) | ✓ |  | · | · |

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
| PK_MUHBAGLATISI | CLUSTERED | ✓ | ✓ | BaglantiSirasi |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BaglantiKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 95 | `KesilenCekler` (2); `BagKur` (1); `Borsa` (1); `SSDF` (1); `Stopaj` (1); `Mustahsil` (1); `IhracKayitliKDV` (1); `KdvTevkifatiOdeme` (1) |
    | SQL·test | 100.0% | 94 | `KesilenCekler` (2); `BagKur` (1); `Borsa` (1); `SSDF` (1); `Stopaj` (1); `Mustahsil` (1); `KdvTevkifatiOdeme` (1); `KdvTevkifatiSatinalma` (1) |

??? abstract "BaglantiGrubu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 90.6% | 9 | `03` (18); `02` (17); `07` (13); `01` (10); `06` (8); `05` (8); `04` (5); `08` (4) |
    | SQL·test | 90.5% | 9 | `03` (18); `02` (17); `07` (12); `01` (10); `06` (8); `05` (8); `04` (5); `08` (4) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 96 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 95 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/MUHBAGGRUBU.md`</small>
