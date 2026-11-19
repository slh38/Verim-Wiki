# RTBASLIK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> BASLIK'ın başka sürüm/yerleşim için kopyası (yalnız yerelde, 1.736).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `RTBaslik_ID` 🔑 identity | int |  |  | **100.0** |  |
| 2 | `FormAdi` | varchar(50) | ✓ |  | **100.0** |  |
| 3 | `ComponentAdi` | varchar(50) | ✓ |  | **100.0** |  |
| 4 | `ComponentTipi` | varchar(50) | ✓ |  | **100.0** |  |
| 5 | `ReferansAdi` | varchar(100) | ✓ |  | **100.0** |  |
| 6 | `Turkce` | varchar(150) | ✓ |  | **100.0** |  |
| 7 | `Ingilizce` | varchar(150) | ✓ |  | **88.8** |  |
| 8 | `Almanca` | varchar(150) | ✓ |  | 0.8 |  |
| 9 | `Hollandaca` | varchar(150) | ✓ |  | **98.0** |  |
| 10 | `Kurtce` | varchar(150) | ✓ |  | **61.4** |  |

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
| PK_RTBASLIK | CLUSTERED | ✓ | ✓ | RTBaslik_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "RTBaslik_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1736 | min `1` · max `1736` |

??? abstract "FormAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 71 | `Data` (516); `Stokkrt` (117); `Frmfatura` (82); `Frmsec` (66); `Cari` (55); `FrmIrsaliye` (52); `Sutunbicim` (40); `Animsatfrm` (35) |

??? abstract "ComponentAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 811 | `Label1` (57); `Label2` (54); `Label3` (48); `Label4` (36); `Label6` (32); `Label5` (30); `Label7` (27); `Label8` (27) |

??? abstract "ComponentTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | `TLabel` (610); `TMenuItem` (419); `TdxBarButton` (337); `TAction` (104); `TcxButton` (93); `TToolButton` (49); `TDBCheckBox` (42); `TGroupBox` (35) |

??? abstract "ReferansAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 936 | `-` (65); `Vazgeç` (41); `Sil` (26); `Yeni` (25); `Kaydet` (25); `Yeni Ekle` (21); `New Button` (21); `Tamam` (17) |

??? abstract "Turkce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 936 | `-` (65); `Vazgeç` (41); `Sil` (26); `Yeni` (25); `Kaydet` (25); `Yeni Ekle` (21); `New Button` (21); `Tamam` (17) |

??? abstract "Ingilizce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 88.8% | 774 | `-` (65); `Cancel` (45); `Delete` (26); `Save` (26); `New` (25); `New Button` (21); `Add New` (19); `Explanation` (15) |

??? abstract "Almanca"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 0.8% | 14 | `1` (1); `2` (1); `3` (1); `0` (1); `6` (1); `5` (1); `4` (1); `7` (1) |

??? abstract "Hollandaca"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 98.0% | 859 | `-` (65); `Annuleren` (47); `Opslaan` (27); `Wissen` (26); `Nieuw` (25); `Voeg nieuwe` (21); `New Button` (21); `Okay` (17) |

??? abstract "Kurtce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 61.4% | 535 | `Tê Bore` (31); `Xêz Bike` (20); `Nû` (19); `Nû Lê Zêde Bike` (18); `Ravek` (17); `Qeyd Bike` (17); `Koda Taybet` (12); `-` (12) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 1.736 | 2016-05-03 22:32:45 |
| SQL·test | sistem | 0 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/RTBASLIK.md`</small>
