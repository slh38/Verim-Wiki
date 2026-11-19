# DISPLAYFORMAT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Tablo × alan sayı gösterim biçimi ('#,##.00'). Yerel 10, test 73.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `DisplayFormat_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `TabloAdi` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 3 | `AlanAdi` | varchar(30) | ✓ |  | **100.0** | **100.0** |
| 4 | `DisplayTip` | varchar(20) | ✓ |  | **90.0** | **97.3** |
| 5 | `EditTip` | varchar(20) | ✓ |  | · | · |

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
| PK_DISPLAYFORMAT | CLUSTERED | ✓ | ✓ | DisplayFormat_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DisplayFormat_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 10 | min `1` · max `10` |
    | SQL·test | 100.0% | 73 | min `1` · max `1069` |

??? abstract "TabloAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 4 | `CARIKART` (4); `KASAKART` (3); `FATURA` (2); `SIPARIS` (1) |
    | SQL·test | 100.0% | 23 | `Siparisdt` (6); `Faturadt` (5); `Irsalidt` (5); `FATURADT` (5); `KASAISLEM` (4); `IRSALIYEDT` (4); `STOKSIPARISLER` (4); `IRSALIYE` (4) |

??? abstract "AlanAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 9 | `NETBORC` (2); `BAKIYE` (1); `CIKAN` (1); `GIREN` (1); `BAKIYEALACAK` (1); `BAKIYEBORC` (1); `TLBAKIYEALACAK` (1); `TLBAKIYEBORC` (1) |
    | SQL·test | 100.0% | 31 | `TOPLAM` (9); `BIRIMFIYAT` (7); `ALACAK` (6); `BORC` (6); `KDVTL` (5); `KDV` (4); `NETALACAK` (3); `NETBORC` (3) |

??? abstract "DisplayTip"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 90.0% | 2 | `#,##.00` (8); `###` (1) |
    | SQL·test | 97.3% | 2 | `#,##.00` (70); `#,#0.00` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 10 | 2016-03-08 09:25:01 |
| SQL·test | sistem | 73 | 2020-08-21 13:56:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/DISPLAYFORMAT.md`</small>
