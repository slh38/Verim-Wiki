# ALTTOPLA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Listelerde alt toplam alınacak alanlar (tablo, alan, SUM/COUNT). Yerel 31, test 2.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `AltTopla_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `DOSYAADI` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 3 | `ALANADI` | varchar(30) | ✓ |  | **100.0** | **100.0** |
| 4 | `ISLEMTURU` | varchar(10) | ✓ |  | 12.9 | **100.0** |
| 5 | `VeriTuru` | varchar(20) | ✓ |  | 12.9 | · |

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
| PK__ALTTOPLA__8A62CFB30EA330E9 | CLUSTERED | ✓ | ✓ | AltTopla_ID |  |
| primary key | NONCLUSTERED |  | ✓ | AltTopla_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AltTopla_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 31 | min `3` · max `2695` |
    | SQL·test | 100.0% | 2 | min `1` · max `2` |

??? abstract "DOSYAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | `CARIKART` (10); `CEKKART` (6); `STOKFISI` (3); `DEPOSAY` (2); `KASAKART` (2); `FATURA` (1); `SIPARISDETAY` (1); `IRSALIYE` (1) |
    | SQL·test | 100.0% | 2 | `CARIKART` (1); `SIPARIS` (1) |

??? abstract "ALANADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 28 | `NETBORC` (2); `ALACAK` (2); `BAKIYEALACAK` (2); `ACIKLAMA` (1); `TOPLAM` (1); `MARKASI` (1); `TOPLAMTUTAR` (1); `IRSALIYENO` (1) |
    | SQL·test | 100.0% | 1 | `HESAPADI` (2) |

??? abstract "ISLEMTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 12.9% | 2 | `COUNT` (3); `SUM` (1) |
    | SQL·test | 100.0% | 1 | `COUNT` (2) |

??? abstract "VeriTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 12.9% | 1 | `date` (4) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 31 | 2024-11-04 11:50:45 |
| SQL·test | sistem | 2 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/ALTTOPLA.md`</small>
