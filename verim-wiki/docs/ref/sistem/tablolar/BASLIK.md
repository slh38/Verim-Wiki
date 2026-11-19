# BASLIK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Masaüstü uygulamanın (Delphi + DevExpress) form bileşen başlıkları ve çevirileri: FormAdi, ComponentAdi, ComponentTipi (TLabel, TdxBarButton, TMenuItem…), Türkçe/İngilizce/Hollandaca/Kürtçe. 3.898 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Baslik_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `FormAdi` | varchar(50) | ✓ |  | **99.9** | **99.9** |
| 3 | `ComponentAdi` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 4 | `ComponentTipi` | varchar(50) | ✓ |  | **99.9** | **99.9** |
| 5 | `ReferansAdi` | varchar(100) | ✓ |  | **99.7** | **99.7** |
| 6 | `Turkce` | varchar(150) | ✓ |  | **99.7** | **99.7** |
| 7 | `Ingilizce` | varchar(150) | ✓ |  | **73.4** | **73.4** |
| 8 | `Almanca` | varchar(150) | ✓ |  | · | · |
| 9 | `Hollandaca` | varchar(150) | ✓ |  | **77.4** | **77.4** |
| 10 | `Kurtce` | varchar(150) | ✓ |  | **53.7** | **53.7** |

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
| PK_BASLIK | CLUSTERED | ✓ | ✓ | Baslik_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Baslik_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3898 | min `1` · max `3901` |
    | SQL·test | 100.0% | 3898 | min `1` · max `3901` |

??? abstract "FormAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 99.9% | 181 | `Data` (886); `Stokkrt` (157); `Frmfatura` (111); `Cari` (91); `Frmsec` (89); `Frmsiparis` (87); `Uretimfrm` (72); `FrmIrsaliye` (62) |
    | SQL·test | 99.9% | 181 | `Data` (886); `Stokkrt` (157); `Frmfatura` (111); `Cari` (91); `Frmsec` (89); `Frmsiparis` (87); `Uretimfrm` (72); `FrmIrsaliye` (62) |

??? abstract "ComponentAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1567 | `Label1` (137); `Label2` (118); `Label3` (104); `Label4` (86); `Label5` (79); `dxBarManager1Bar1` (75); `Label6` (68); `Label7` (60) |
    | SQL·test | 100.0% | 1567 | `Label1` (137); `Label2` (118); `Label3` (104); `Label4` (86); `Label5` (79); `dxBarManager1Bar1` (75); `Label6` (68); `Label7` (60) |

??? abstract "ComponentTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 99.9% | 17 | `TLabel` (1389); `TdxBarButton` (690); `TMenuItem` (675); `TAction` (235); `TForm` (178); `TdxBar` (140); `TcxButton` (115); `TToolButton` (107) |
    | SQL·test | 99.9% | 17 | `TLabel` (1389); `TdxBarButton` (690); `TMenuItem` (675); `TAction` (235); `TForm` (178); `TdxBar` (140); `TcxButton` (115); `TToolButton` (107) |

??? abstract "ReferansAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 99.7% | 1939 | `Vazgeç` (98); `Custom 1` (74); `Kaydet` (74); `...` (57); `Sil` (54); `Yeni Ekle` (43); `Tamam` (35); `Yeni` (34) |
    | SQL·test | 99.7% | 1939 | `Vazgeç` (98); `Custom 1` (74); `Kaydet` (74); `...` (57); `Sil` (54); `Yeni Ekle` (43); `Tamam` (35); `Yeni` (34) |

??? abstract "Turkce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 99.7% | 1937 | `Vazgeç` (98); `Custom 1` (74); `Kaydet` (74); `...` (57); `Sil` (54); `Yeni Ekle` (43); `Tamam` (36); `Yeni` (34) |
    | SQL·test | 99.7% | 1937 | `Vazgeç` (98); `Custom 1` (74); `Kaydet` (74); `...` (57); `Sil` (54); `Yeni Ekle` (43); `Tamam` (36); `Yeni` (34) |

??? abstract "Ingilizce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 73.4% | 1424 | `Cancel` (115); `Save` (71); `...` (53); `Delete` (52); `Add New` (40); `New` (36); `Ok` (30); `Print` (29) |
    | SQL·test | 73.4% | 1424 | `Cancel` (115); `Save` (71); `...` (53); `Delete` (52); `Add New` (40); `New` (36); `Ok` (30); `Print` (29) |

??? abstract "Hollandaca"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 77.4% | 1417 | `Annuleren` (97); `Opslaan` (68); `Wissen` (52); `Voeg nieuwe` (40); `Beschrijving` (35); `Nieuw` (34); `Okay` (29); `Aangepaste Code` (27) |
    | SQL·test | 77.4% | 1417 | `Annuleren` (97); `Opslaan` (68); `Wissen` (52); `Voeg nieuwe` (40); `Beschrijving` (35); `Nieuw` (34); `Okay` (29); `Aangepaste Code` (27) |

??? abstract "Kurtce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 53.7% | 818 | `Tê Bore` (78); `Qeyd Bike` (56); `...` (53); `Xêz Bike` (45); `Ravek` (39); `Nû Lê Zêde Bike` (37); `Nû` (28); `Temam` (26) |
    | SQL·test | 53.7% | 818 | `Tê Bore` (78); `Qeyd Bike` (56); `...` (53); `Xêz Bike` (45); `Ravek` (39); `Nû Lê Zêde Bike` (37); `Nû` (28); `Temam` (26) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 3.898 | 2016-03-08 09:25:01 |
| SQL·test | sistem | 3.898 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/BASLIK.md`</small>
