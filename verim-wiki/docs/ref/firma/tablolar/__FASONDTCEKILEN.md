# __FASONDTCEKILEN

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Fasoncudan geri çekilen mamul (giriş stok fişi satırı, fatura satırı, fason ücreti). Insert trigger'ı emrin GERCEKLESENURT'unu, sipariş rezervini (__REZERVSTOK), __SIPARISURETIM.Karsilanan ve SIPARISDT.URETIMMIKTARI'nı artırır; delete trigger'ı bunları geri alıp stok fişi/fatura satırı/irsaliyeyi siler. adım 1.251.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FasonDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 2 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 3 | `DekontIsl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  | · |  |  | – |  |
| 4 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 5 | `Fason_FID` | int | ✓ | → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 6 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 7 | `ISLEMTIPI` | varchar(25) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 8 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 9 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 10 | `STOKADI` | varchar(100) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 11 | `FIREORANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 12 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 13 | `NETMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 14 | `FASONUCRET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 15 | `CEKILEN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **99.4** |  |  | – |  |
| 16 | `KALAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | 0.2 |  |  | – |  |
| 17 | `TUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 18 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 19 | `CARIKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 20 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 21 | `ISLEMDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 22 | `CARIKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 23 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 24 | `SATIRNO` | varchar(10) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 25 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 26 | `HAMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 27 | `CARIADI` | varchar(75) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 28 | `PLAKANO` | varchar(10) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 29 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 30 | `IADE` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 31 | `HAMTUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 32 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 33 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 34 | `StokFisiDT_FID` | int | ✓ | → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 35 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **87.2** |  |  | – |  |
| 36 | `BIRIMMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 37 | `GIRIS` | int | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |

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
    n0["__FASONDTCEKILEN"] -->|FaturaDT_FID| n1["FATURADT"]
    n0["__FASONDTCEKILEN"] -->|DekontIsl_FID| n2["DEKONTISL"]
    n0["__FASONDTCEKILEN"] -->|Depolar_FID| n3["DEPOLAR"]
    n0["__FASONDTCEKILEN"] -->|Fason_FID| n4["FASON"]
    n0["__FASONDTCEKILEN"] -->|StokKart_FID| n5["STOKKART"]
    n0["__FASONDTCEKILEN"] -->|CariKart_FID| n6["CARIKART"]
    n0["__FASONDTCEKILEN"] -->|StokFisi_FID| n7["STOKFISI"]
    n0["__FASONDTCEKILEN"] -->|StokFisiDT_FID| n8["STOKFISIDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md) | DELETE |  |
| [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___FASONDTCEKILEN | CLUSTERED | ✓ | ✓ | FasonDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FasonDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1251 | min `5` · max `1285` |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1251 | min `750` · max `30677` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |

??? abstract "Fason_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1240 | min `3` · max `1389` |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 71 | min `2026-01-15T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `Cekilen` (1251) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 113 | min `115` · max `1329` |

??? abstract "STOKKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 113 | `151.03.009` (65); `151.06.016` (62); `151.03.002` (52); `153.22.051` (39); `151.06.002` (39); `151.03.001` (39); `150.14.007` (37); `151.06.001` (35) |

??? abstract "STOKADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 113 | `KIRLENT   CAPPUCİNO  SU İTİCİLİ` (65); `MİNDER   CAPPUCİNO  SU İTİCİLİ` (62); `KIRLENT   ANTRASİT` (52); `TERZİ DOLUM` (39); `MİNDER   ANTRASİT` (39); `KIRLENT   GRİ` (39); `SAFİR KOL - HAM` (37); `MİNDER   GRİ` (35) |

??? abstract "FASONUCRET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 41 | `28.75` (363); `30` (316); `8.8` (205); `25` (64); `19` (46); `180` (39); `15` (24); `95` (24) |

??? abstract "CEKILEN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 99.4% | 295 | `5` (69); `4` (51); `100` (26); `40` (23); `1` (21); `10` (19); `50` (19); `216` (18) |

??? abstract "KALAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.2% | 3 | `40` (1); `35` (1); `18` (1) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 6 | min `4379` · max `4683` |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 8 | `335.01.05` (465); `335.80.900` (270); `320.01.05` (240); `320.38.82` (141); `335.26.041` (59); `335.38.026` (39); `335.78.501` (33); `335.26.04` (4) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `TL` (1251) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 2 | `Adet` (1250); `M2` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `UR_CekilenFason` (1251) |

??? abstract "StokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1251 | min `603` · max `27241` |

??? abstract "StokFisiDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1251 | min `1937` · max `99218` |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 87.2% | 303 | `1881.68` (32); `135.328` (32); `14.583` (28); `4244.8` (28); `180` (26); `3628.6` (24); `197.986868` (24); `1881.58` (24) |

??? abstract "GIRIS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `1` (1251) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 1.251 | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FASONDTCEKILEN.md`</small>
