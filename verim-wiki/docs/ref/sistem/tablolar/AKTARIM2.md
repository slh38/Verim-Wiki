# AKTARIM2

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> AKTARIM'ın ikinci sürümü (151 satır, aynı yapı).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Aktarim_ID` 🔑 identity | int |  |  | **100.0** |  |
| 2 | `DOSYAADI` | varchar(20) | ✓ |  | **100.0** |  |
| 3 | `ALANADI` | varchar(30) | ✓ |  | **100.0** |  |
| 4 | `UZUNLUK` | smallint | ✓ |  | **100.0** |  |
| 5 | `ONDALIK` | smallint | ✓ |  | 11.3 |  |
| 6 | `ACIKLAMA` | varchar(30) | ✓ |  | 5.3 |  |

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
| PK__AKTARIM2__8A62CFB307020F21 | CLUSTERED | ✓ | ✓ | Aktarim_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Aktarim_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Aktarim_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 151 | min `1` · max `151` |

??? abstract "DOSYAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | `STOKKART` (22); `CARIKART` (16); `IRSALIYE` (16); `FATURA` (16); `DEKNTISL` (14); `KASAISL` (14); `FATURADT` (14); `TAHSILAT` (13) |

??? abstract "ALANADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 74 | `2` (20); `HESAPKODU` (8); `OZELKOD` (6); `SAAT` (6); `TARIH` (6); `ISLEMTIPI` (5); `KDV` (5); `ACIKLAMA` (4) |

??? abstract "UZUNLUK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 19 | `10` (25); `20` (22); `12` (15); `8` (13); `30` (12); `4` (12); `3` (11); `6` (7) |

??? abstract "ONDALIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 11.3% | 2 | `4` (9); `2` (8) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 5.3% | 7 | `DEPONO YUKARI ALINDI` (2); `NK,CK,SN,KR` (1); `İRSALİYE NO YERİNE ...` (1); `HESAP ADI GEREKSIZ` (1); `HESAP KODU YERİNE TURU` (1); `faturano yerine belge no` (1); `HESAP ADI GEREKSİZ` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 151 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/AKTARIM2.md`</small>
