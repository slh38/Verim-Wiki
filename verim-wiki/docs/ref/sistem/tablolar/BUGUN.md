# BUGUN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Açılış ekranındaki 'Bugün' panosu kalemleri: grup (Stok, Kasa, Web, Faturalar…), açıklama ('Eksi olan stoklar', 'En çok satılanlar'), sayaç/tutar ve bunları üreten SQL metinleri (RAPORSQL1, DETAYSQL). 13 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Bugun_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `GRUBU` | varchar(30) | ✓ |  | **100.0** | **100.0** |
| 3 | `KULLANICIGRUBU` | varchar(50) | ✓ |  | · | · |
| 4 | `OZELKOD` | varchar(30) | ✓ |  | · | · |
| 5 | `ACIKLAMA` | varchar(100) | ✓ |  | **100.0** | **100.0** |
| 6 | `ADEDI` | decimal(18,6) | ✓ |  | **61.5** | 30.8 |
| 7 | `RAPORSQL1` | text | ✓ |  | **100.0** | **100.0** |
| 8 | `DETAYSQL` | text | ✓ |  | **100.0** | **100.0** |
| 9 | `TUTARI` | decimal(18,6) | ✓ |  | 30.8 | 23.1 |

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
| PK_BUGUN | CLUSTERED | ✓ | ✓ | Bugun_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Bugun_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Bugun_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | min `1` · max `19` |
    | SQL·test | 100.0% | 13 | min `1` · max `24` |

??? abstract "GRUBU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 9 | `Stok` (4); `Kasa` (2); `Web` (1); `Alış Faturaları` (1); `Verilen Siparişler` (1); `Alınan Siparişler` (1); `Portföydeki Çek-Senetler` (1); `Ciro Edilen Çekler` (1) |
    | SQL·test | 100.0% | 8 | `Stok` (3); `Kasa` (2); `Faturalar` (2); `Çek Senetler` (2); `Kontrol` (1); `Banka` (1); `Sipariş Alınan` (1); `Görevler` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | `Stokta olupta resmi olmayanlar` (1); `Web de yayınlanıp da resmi olmayan stoklar` (1); `Satış Yapılan Sıfır ve Eksiye Düşen Stoklar` (1); `Eksi Olan Stoklar` (1); `En Çok Satılan Stoklar` (1); `Yapılan Ödemeler` (1); `Yapılan Tahsilatlar` (1); `Bugun Alış Faturaları` (1) |
    | SQL·test | 100.0% | 13 | `Minimum Seviyenin Altındaki Stoklar` (1); `Bugün Silinen İşlemler` (1); `Eksiye Düşen Stoklar` (1); `Gelen Havaleler` (1); `PosKart Tahsilatları` (1); `Yapılan Masraf Ödemeleri` (1); `Yapılan Nakit Tahsilatlar` (1); `Satışlar Faturaları` (1) |

??? abstract "ADEDI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 61.5% | 7 | `1` (2); `1959` (1); `532` (1); `546` (1); `170` (1); `2` (1); `47` (1) |
    | SQL·test | 30.8% | 4 | `10` (1); `6` (1); `4` (1); `7` (1) |

??? abstract "TUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 30.8% | 4 | `205610.36` (1); `1225` (1); `371027.94` (1); `38318.81` (1) |
    | SQL·test | 23.1% | 3 | `20641.7` (1); `9050.5` (1); `29388.7` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 13 | 2016-05-03 22:32:45 |
| SQL·test | sistem | 13 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/BUGUN.md`</small>
