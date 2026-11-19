# BILANCOSABLON

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Bilanço şablonu: aktif ve pasif satırları, açıklama, işaret (+/−) ve satıra giren hesap kodu listeleri (HesapAA/AE/PA/PE, tırnaklı virgüllü liste). 119 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `BilancoSablon_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kod_Aktif` | varchar(5) | ✓ |  | **100.0** | **100.0** |
| 3 | `TipAktif` | varchar(1) | ✓ |  | · | **100.0** |
| 4 | `Aciklama_Aktif` | nvarchar(150) | ✓ |  | **100.0** | **100.0** |
| 5 | `Tutar_Aktif` | decimal(18,6) | ✓ |  | · | 5.0 |
| 6 | `HesapAA` | varchar(150) | ✓ |  | · | 13.4 |
| 7 | `HesapAE` | varchar(150) | ✓ |  | · | 9.2 |
| 8 | `Kod_Pasif` | varchar(5) | ✓ |  | **93.3** | **93.3** |
| 9 | `TipPasif` | varchar(1) | ✓ |  | · | **93.3** |
| 10 | `Aciklama_Pasif` | nvarchar(150) | ✓ |  | **93.3** | **93.3** |
| 11 | `Tutar_Pasif` | decimal(18,6) | ✓ |  | · | 0.8 |
| 12 | `HesapPA` | varchar(150) | ✓ |  | · | 18.5 |
| 13 | `HesapPE` | varchar(150) | ✓ |  | · | 5.9 |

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
| PK_BILANCOSABLON | CLUSTERED | ✓ | ✓ | BilancoSablon_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BilancoSablon_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 119 | min `1` · max `119` |
    | SQL·test | 100.0% | 119 | min `1` · max `119` |

??? abstract "Kod_Aktif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 119 | `299` (1); `298` (1); `297` (1); `295` (1); `294` (1); `293` (1); `292` (1); `291` (1) |
    | SQL·test | 100.0% | 119 | `299` (1); `298` (1); `297` (1); `295` (1); `294` (1); `293` (1); `292` (1); `291` (1) |

??? abstract "TipAktif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 2 | `+` (94); `-` (25) |

??? abstract "Aciklama_Aktif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 99 | `Birikmiş Amortismanlar (-)` (3); `Verilen Avanslar` (3); `Stok Değer Düşüklüğü Karşılığı (-)` (2); `Diğer KDV` (2); `Gelir Tahakkukları` (2); `Şüpheli Alacaklar Karşılığı (-)` (2); `Diğer Çeşitli Alacaklar` (2); `Personelden Alacaklar` (2) |
    | SQL·test | 100.0% | 99 | `Birikmiş Amortismanlar (-)` (3); `Verilen Avanslar` (3); `Stok Değer Düşüklüğü Karşılığı (-)` (2); `Diğer KDV` (2); `Gelir Tahakkukları` (2); `Şüpheli Alacaklar Karşılığı (-)` (2); `Diğer Çeşitli Alacaklar` (2); `Personelden Alacaklar` (2) |

??? abstract "Tutar_Aktif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 5.0% | 3 | `752531.71` (2); `142936.23` (2); `25000` (2) |

??? abstract "HesapAA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 13.4% | 16 | `'291','292','293','294','295','297'` (1); `'280','281'` (1); `'271','272','277','279'` (1); `'260','261','262','263','264','267','269'` (1); `'250','251','252','253','254','255','256','257','258','259'` (1); `'240','242','245'` (1); `'231','232','233','235','236'` (1); `'220','221','226'` (1) |

??? abstract "HesapAE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 9.2% | 11 | `'298','299'` (1); `'278'` (1); `'268'` (1); `'241','243','244','246','247','249'` (1); `'237','239'` (1); `'199'` (1); `'158'` (1); `'137','139'` (1) |

??? abstract "Kod_Pasif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 93.3% | 111 | `591` (1); `590` (1); `59` (1); `580` (1); `58` (1); `570` (1); `57` (1); `549` (1) |
    | SQL·test | 93.3% | 111 | `591` (1); `590` (1); `59` (1); `580` (1); `58` (1); `570` (1); `57` (1); `549` (1) |

??? abstract "TipPasif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 93.3% | 2 | `+` (97); `-` (14) |

??? abstract "Aciklama_Pasif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 93.3% | 86 | `Geçmiş Yıllar Zararları (-)` (2); `Geçmiş Yıllar Karları` (2); `Gider Tahakkukları` (2); `Diğer Borç ve Gider Karşılıkları` (2); `Borç ve Gider Karşılıkları` (2); `Alınan Diğer Avanslar` (2); `Alınan Sipariş Avansları` (2); `Alınan Avanslar` (2) |
    | SQL·test | 93.3% | 86 | `Geçmiş Yıllar Zararları (-)` (2); `Geçmiş Yıllar Karları` (2); `Gider Tahakkukları` (2); `Diğer Borç ve Gider Karşılıkları` (2); `Borç ve Gider Karşılıkları` (2); `Alınan Diğer Avanslar` (2); `Alınan Sipariş Avansları` (2); `Alınan Avanslar` (2) |

??? abstract "Tutar_Pasif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 0.8% | 1 | `884290.8` (1) |

??? abstract "HesapPA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 18.5% | 22 | `'590'` (1); `'580'` (1); `'570'` (1); `'540','541','542','548','549'` (1); `'520','521','522','523','524','529'` (1); `'500','502'` (1); `'492','493','499'` (1); `'480','481'` (1) |

??? abstract "HesapPE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 5.9% | 7 | `'591'` (1); `'437'` (1); `'422'` (1); `'402','408'` (1); `'337'` (1); `'322'` (1); `'302','308'` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 119 | 2016-11-26 10:30:14 |
| SQL·test | sistem | 119 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/BILANCOSABLON.md`</small>
