# ALTTOPLA2

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Hareket listeleri için alt toplam alanları (FATURADT, CARIEXTR, KASAISLEM…). Yalnız yerelde (22).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `AltTopla2_ID` 🔑 identity | int |  |  | **100.0** |  |
| 2 | `DOSYAADI` | varchar(20) | ✓ |  | **100.0** |  |
| 3 | `ALANADI` | varchar(30) | ✓ |  | **100.0** |  |
| 4 | `ISLEMTURU` | varchar(10) | ✓ |  | 13.6 |  |
| 5 | `VeriTuru` | varchar(20) | ✓ |  | · |  |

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
| PK__ALTTOPL2__8A62CFB30AD2A005 | CLUSTERED | ✓ | ✓ | AltTopla2_ID |  |
| primary key | NONCLUSTERED |  | ✓ | AltTopla2_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AltTopla2_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 22 | min `1` · max `2052` |

??? abstract "DOSYAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 10 | `FATURADT` (6); `CARIEXTR` (3); `KASAISLEM` (3); `STOKHAREKET` (2); `SIPARISDT` (2); `Taksit` (2); `STOKFISIDT` (1); `STOKSIPARISLER` (1) |

??? abstract "ALANADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 16 | `MIKTARI` (3); `BORC` (3); `GIRENMIKTAR` (2); `ALACAK` (2); `BakiyeAlacak` (1); `SiparisDT_ID` (1); `INDTL` (1); `TURU` (1) |

??? abstract "ISLEMTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 13.6% | 2 | `COUNT` (2); `SUM` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 22 | 2024-11-04 11:50:45 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/ALTTOPLA2.md`</small>
