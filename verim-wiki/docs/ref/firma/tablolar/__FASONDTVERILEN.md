# __FASONDTVERILEN

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Fasoncuya verilen hammadde satırları (stok, miktar, birim fiyat). adım 4.660.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FasonDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 2 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  | · |  |  | – |  |
| 3 | `DekontIsl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  | · |  |  | – |  |
| 4 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 5 | `Fason_FID` | int | ✓ | → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 6 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 7 | `ISLEMTIPI` | varchar(25) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 8 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 9 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 10 | `STOKADI` | varchar(100) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 11 | `VERILEN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 12 | `FIREORANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 13 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 14 | `NETMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 15 | `FASONUCRET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 16 | `KALAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 17 | `TUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 18 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  | **96.8** |  |  | – |  |
| 19 | `CARIKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  | **96.8** |  |  | – |  |
| 20 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  | **96.8** |  |  | – |  |
| 21 | `ISLEMDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 22 | `CARIKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 23 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 24 | `SATIRNO` | varchar(10) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 25 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 26 | `HAMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **67.7** |  |  | – |  |
| 27 | `CARIADI` | varchar(75) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 28 | `PLAKANO` | varchar(10) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 29 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 30 | `IADE` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 31 | `HAMTUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | 49.4 |  |  | – |  |
| 32 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 33 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  |  |  |  |  | · |  |  | – |  |
| 34 | `StokFisiDT_FID` | int | ✓ | → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ |  |  |  |  |  |  | · |  |  | – |  |
| 35 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **67.7** |  |  | – |  |
| 36 | `BIRIMMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `DekontIsl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Fason_FID` → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__FASONDTVERILEN"] -->|FaturaDT_FID| n1["FATURADT"]
    n0["__FASONDTVERILEN"] -->|DekontIsl_FID| n2["DEKONTISL"]
    n0["__FASONDTVERILEN"] -->|Depolar_FID| n3["DEPOLAR"]
    n0["__FASONDTVERILEN"] -->|Fason_FID| n4["FASON"]
    n0["__FASONDTVERILEN"] -->|StokKart_FID| n5["STOKKART"]
    n0["__FASONDTVERILEN"] -->|CariKart_FID| n6["CARIKART"]
    n0["__FASONDTVERILEN"] -->|StokFisi_FID| n7["STOKFISI"]
    n0["__FASONDTVERILEN"] -->|StokFisiDT_FID| n8["STOKFISIDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___FASONDTVERILEN | CLUSTERED | ✓ | ✓ | FasonDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FasonDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 4660 | min `5` · max `5153` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 2 | min `1` · max `12` |

??? abstract "Fason_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1252 | min `3` · max `1389` |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 93 | min `2026-01-15T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 2 | `Verilen` (4656); `Alınan` (4) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 89 | min `543` · max `1216` |

??? abstract "STOKKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 89 | `150.07.002` (624); `150.07.003` (487); `150.08.002` (362); `150.09.001` (362); `150.05.005` (291); `150.06.002` (204); `150.01.004` (181); `150.12.001` (179) |

??? abstract "STOKADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 87 | `FERMUAR BAŞLIĞI` (624); `MİNDER-KIRLENT-PUF FERMUARI.` (487); `MUMLU İP.` (362); `DÜĞME (KAPSÜL)` (362); `SÜNGER 59*56*9 CM.` (291); `KIRLENT KIRPIK 70*60 CM` (204); `20*30*0,8 MM PROFİL` (181); `BOYA SİYAH` (179) |

??? abstract "VERILEN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1250 | `5` (144); `4` (101); `3` (82); `40` (67); `24` (47); `20` (45); `32` (43); `2.4` (41) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 96.8% | 6 | min `4379` · max `4683` |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 96.8% | 8 | `335.01.05` (2221); `320.01.05` (972); `335.80.900` (564); `320.38.82` (369); `335.26.041` (177); `335.38.026` (159); `335.78.501` (39); `335.26.04` (8) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 96.8% | 1 | `TL` (4509) |

??? abstract "HAMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 67.7% | 260 | `1.08` (319); `0.5` (201); `0.6` (160); `680` (134); `260` (131); `0.3` (120); `1360` (109); `1.8` (96) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 5 | `Adet` (2348); `Metre` (1918); `Kg` (274); `M2` (112); `KG` (8) |

??? abstract "HAMTUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 49.4% | 1186 | `850` (23); `680` (23); `6800` (17); `408` (16); `23120` (14); `5440` (13); `411.4` (12); `16320` (12) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 2 | `UR_VerilenFason` (4656); `UR_AlınanFason` (4) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 67.7% | 117 | `1.8` (421); `0.5` (318); `170` (243); `200` (241); `0.6` (160); `0.02` (135); `145.83` (117); `58.33` (110) |

??? abstract "BIRIMMIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 57 | `1` (1750); `0.6` (618); `0.403` (218); `4` (189); `1.3` (185); `8` (173); `0.7` (150); `0.605` (144) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:19 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:01 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:15 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:39 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:07 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:01:57 |
| eTic·Adım | eticaret | 4.660 | 2026-10-31 10:03:30 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:09 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:08:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:37 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FASONDTVERILEN.md`</small>
