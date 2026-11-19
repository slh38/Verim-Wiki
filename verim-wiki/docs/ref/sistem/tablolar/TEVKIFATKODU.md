# TEVKIFATKODU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> GİB KDV tevkifat kodları, oranları ve pay/payda (32 kayıt) — FATURA.TevkifatKodu, Tevk_Payi/Paydasi bunlardan gelir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `TevkifatKodu_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kodu` | varchar(10) | ✓ |  | **100.0** | **100.0** |
| 3 | `Adi` | varchar(200) | ✓ |  | **100.0** | **100.0** |
| 4 | `Orani` | varchar(10) | ✓ |  | **100.0** | **100.0** |
| 5 | `Pay` | int | ✓ |  | **100.0** | **100.0** |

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
| PK_TEVKIFATKODLARI | CLUSTERED | ✓ | ✓ | TevkifatKodu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TevkifatKodu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 32 | min `1` · max `32` |
    | SQL·test | 100.0% | 32 | min `1` · max `32` |

??? abstract "Kodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 28 | `650` (5); `627` (1); `626` (1); `625` (1); `624` (1); `623` (1); `622` (1); `621` (1) |
    | SQL·test | 100.0% | 28 | `650` (5); `627` (1); `626` (1); `625` (1); `624` (1); `623` (1); `622` (1); `621` (1) |

??? abstract "Adi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 32 | `HU*** ME*** EL*** ED***` (2); `DE*** ÜR*** TE*** [K***` (1); `Dİ*** 9/***` (1); `Dİ*** 7/***` (1); `Dİ*** 5/***` (1); `Dİ*** 3/***` (1); `Dİ*** 2/***` (1); `Dİ*** TE*** [K***` (1) |
    | SQL·test | 100.0% | 32 | `HU*** ME*** EL*** ED***` (2); `DE*** ÜR*** TE*** [K***` (1); `Dİ*** 9/***` (1); `Dİ*** 7/***` (1); `Dİ*** 5/***` (1); `Dİ*** 3/***` (1); `Dİ*** 2/***` (1); `Dİ*** TE*** [K***` (1) |

??? abstract "Orani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 6 | `9/10` (11); `7/10` (8); `5/10` (7); `2/10` (3); `3/10` (2); `4/10` (1) |
    | SQL·test | 100.0% | 6 | `9/10` (11); `7/10` (8); `5/10` (7); `2/10` (3); `3/10` (2); `4/10` (1) |

??? abstract "Pay"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 6 | `9` (11); `7` (8); `5` (7); `2` (3); `3` (2); `4` (1) |
    | SQL·test | 100.0% | 6 | `9` (11); `7` (8); `5` (7); `2` (3); `3` (2); `4` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 32 | 2016-01-01 07:34:05 |
| SQL·test | sistem | 32 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/TEVKIFATKODU.md`</small>
