# __URETIMRCTHESAPSABLONU

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Ana reçete → alt reçete ölçü formülleri (Deger1-15Sablon: '[Kapı_En]-[…]', '[İç Pervaz Sağ]'). Yalnız Brango (7.565): alt parçaların ölçüleri kapı ölçüsünden türetilir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 2 | `AnaRct_ID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 3 | `AltRct_ID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 4 | `Deger1Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 5 | `Deger2Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 6 | `Deger3Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 7 | `Deger4Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 8 | `OlcuTipiSablonDT_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 9 | `Deger5Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 10 | `Deger6Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 11 | `Deger7Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 12 | `Deger8Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 13 | `Deger9Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 14 | `Deger10Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | **100.0** |
| 15 | `Deger11Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | 15.5 |
| 16 | `Deger12Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | 15.5 |
| 17 | `Deger13Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | 15.5 |
| 18 | `Deger14Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | 15.5 |
| 19 | `Deger15Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | 15.5 |
| 20 | `Deger16Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 21 | `Deger17Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 22 | `Deger18Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 23 | `Deger19Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 24 | `Deger20Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 25 | `Deger21Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 26 | `Deger22Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 27 | `Deger23Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 28 | `Deger24Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 29 | `Deger25Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 30 | `Deger26Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 31 | `Deger27Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 32 | `Deger28Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 33 | `Deger29Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 34 | `Deger30Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 35 | `Deger31Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 36 | `Deger32Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 37 | `Deger33Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 38 | `Deger34Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 39 | `Deger35Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 40 | `Deger36Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 41 | `Deger37Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 42 | `Deger38Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 43 | `Deger39Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 44 | `Deger40Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 45 | `Deger41Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 46 | `Deger42Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 47 | `Deger43Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 48 | `Deger44Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 49 | `Deger45Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 50 | `Deger46Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 51 | `Deger47Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 52 | `Deger48Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 53 | `Deger49Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 54 | `Deger50Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 55 | `Deger51Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 56 | `Deger52Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 57 | `Deger53Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 58 | `Deger54Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 59 | `Deger55Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 60 | `Deger56Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 61 | `Deger57Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 62 | `Deger58Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 63 | `Deger59Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |
| 64 | `Deger60Sablon` | varchar(max) | ✓ |  |  |  |  |  |  |  |  |  |  | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `OlcuTipiSablonDT_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___URETIMRCTHESAPSABLONU | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 5000 | min `3065` · max `11259` |

??? abstract "AnaRct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 18 | min `1278` · max `4257` |

??? abstract "AltRct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 74 | min `1` · max `14060` |

??? abstract "Deger1Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 28 | `-` (3160); `[Büyük Knt En]` (592); `[Kapı_En]-[İç Pervaz Sağ]-[İç Pervaz Sol]` (380); `[Yavru Knt En]` (120); `[Kapı_En]` (108); `[Kapı_En]-[Dış Pervaz Sağ]-[Dış Pervaz Sol]+4` (92); `[Kapı_En]-[İç Pervaz Sağ]-[İç Pervaz Sol]-[Büyük Knt En]-2` (88); `[Yavru Knt En]-5` (72) |

??? abstract "Deger2Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 20 | `-` (3160); `[Kapı_Boy]-[İç Pervaz Üst]` (364); `[Kapı_Boy]-[İç Pervaz Üst]-[Alt Boşluk]-0,5` (326); `[Kapı_Boy]-[İç Pervaz Üst]-[Üst Modül Yük]-9-[Alt Boşluk]-0,…` (192); `[Kapı_Boy]-[Dış Pervaz Üst]-[Alt Boşluk]+2-0,5` (163); `[Kapı_Boy]-[Alt Boşluk]-0,5` (163); `[Kapı_Boy]` (100); `[Kapı_Boy]-[Dış Pervaz Üst]-[Üst Modül Yük]-9-[Alt Boşluk]+2…` (96) |

??? abstract "Deger3Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 2 | `-` (4452); `[Duval Kal]` (548) |

??? abstract "Deger4Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 3 | `-` (4452); `[İç Pervaz Sağ]` (434); `[İç Pervaz Sağ]-0,5` (114) |

??? abstract "OlcuTipiSablonDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 5 | min `1` · max `10` |

??? abstract "Deger5Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 4 | `-` (4452); `[İç Pervaz Sol]` (434); `[İç Pervaz Sol]-,05` (78); `[İç Pervaz Sol]-0,5` (36) |

??? abstract "Deger6Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 3 | `-` (4452); `[İç Pervaz Üst]` (434); `[İç Pervaz Üst]-0,5` (114) |

??? abstract "Deger7Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 3 | `-` (4452); `[Dış Pervaz Sağ]` (434); `[Dış Pervaz Sağ]-0,5` (114) |

??? abstract "Deger8Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 3 | `-` (4452); `[Dış Pervaz Sol]` (434); `[Dış Pervaz Sol]-0,5` (114) |

??? abstract "Deger9Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 3 | `-` (4452); `[Dış Pervaz Üst]` (434); `[Dış Pervaz Üst]-0,5` (114) |

??? abstract "Deger10Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 1 | `-` (5000) |

??? abstract "Deger11Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 15.5% | 1 | `-` (105) |

??? abstract "Deger12Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 15.5% | 1 | `-` (105) |

??? abstract "Deger13Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 15.5% | 1 | `-` (105) |

??? abstract "Deger14Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 15.5% | 1 | `-` (105) |

??? abstract "Deger15Sablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 15.5% | 1 | `-` (105) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:30 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:20 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:43 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:08 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:38 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:15 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 7.565 | 2026-10-06 23:35:40 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMRCTHESAPSABLONU.md`</small>
