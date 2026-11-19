# VERGIKODU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> GİB vergi türü kodları (ör. 0003 gelir vergisi stopajı, 0061 KKDF, 0071/0073/0074 ÖTV listeleri; kısaltma, KDV'ye etkisi, toplamdan düşülür mü) — 26 kayıt.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `VergiKodu_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kodu` | varchar(10) | ✓ |  | **100.0** | **100.0** |
| 3 | `Adi` | varchar(150) | ✓ |  | **100.0** | **100.0** |
| 4 | `Kisaltma` | varchar(25) | ✓ |  | **100.0** | **100.0** |
| 5 | `KdvEtkisi` | bit | ✓ |  | 46.2 | 46.2 |
| 6 | `ToplamdanDus` | bit | ✓ |  | 11.5 | 11.5 |
| 7 | `Listelenecek` | bit | ✓ |  | **92.3** | **92.3** |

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
| PK_VERGIKODU | CLUSTERED | ✓ | ✓ | VergiKodu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "VergiKodu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 26 | min `1` · max `26` |
    | SQL·test | 100.0% | 26 | min `1` · max `26` |

??? abstract "Kodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 26 | `9077` (1); `9040` (1); `9021` (1); `9015` (1); `8008` (1); `8007` (1); `8006` (1); `8005` (1) |
    | SQL·test | 100.0% | 26 | `9077` (1); `9040` (1); `9021` (1); `9015` (1); `8008` (1); `8007` (1); `8006` (1); `8005` (1) |

??? abstract "Adi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 26 | `50*** SA*** KA*** GÖ***` (2); `MO*** TA*** AR*** İL***` (1); `ME*** FO***` (1); `49*** BA*** Sİ*** MU***` (1); `KA*** DE*** VE*** TE***` (1); `ÇE*** TE*** VE***` (1); `TE*** RU*** ÜC***` (1); `TE*** KU*** ÜC***` (1) |
    | SQL·test | 100.0% | 26 | `50*** SA*** KA*** GÖ***` (2); `MO*** TA*** AR*** İL***` (1); `ME*** FO***` (1); `49*** BA*** Sİ*** MU***` (1); `KA*** DE*** VE*** TE***` (1); `ÇE*** TE*** VE***` (1); `TE*** RU*** ÜC***` (1); `TE*** KU*** ÜC***` (1) |

??? abstract "Kisaltma"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 26 | `ÖTV 2.LİSTE` (1); `MERA FONU` (1); `4961BANKASMV` (1); `KDV TEVKİFAT` (1); `ÇEV. TEM .VER.` (1); `TK RUHSAT` (1); `TK KULLANIM` (1); `ELK.TÜK.VER.` (1) |
    | SQL·test | 100.0% | 26 | `ÖTV 2.LİSTE` (1); `MERA FONU` (1); `4961BANKASMV` (1); `KDV TEVKİFAT` (1); `ÇEV. TEM .VER.` (1); `TK RUHSAT` (1); `TK KULLANIM` (1); `ELK.TÜK.VER.` (1) |

??? abstract "KdvEtkisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 46.2% | 1 | `1` (12) |
    | SQL·test | 46.2% | 1 | `1` (12) |

??? abstract "ToplamdanDus"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 11.5% | 1 | `1` (3) |
    | SQL·test | 11.5% | 1 | `1` (3) |

??? abstract "Listelenecek"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 92.3% | 1 | `1` (24) |
    | SQL·test | 92.3% | 1 | `1` (24) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 26 | 2016-01-01 07:34:05 |
| SQL·test | sistem | 26 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/VERGIKODU.md`</small>
