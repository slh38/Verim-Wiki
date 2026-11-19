# __FASON

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Fason fişi: verilen (UR_VerilenFason: hammaddeyi fasoncuya gönder) / alınan (UR_AlınanFason); cari, mamul, miktar, fason ücreti, hizmet kartı (INDMASHIZ), reçete, bağlı üretim emri. Yalnız adım reklam (1.252). Silinince __FASONDELETE emrin fason miktarını ve aşama girişini geri alır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Fason_ID` 🔑 identity | int |  |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 2 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  | · |  |  | – |  |
| 3 | `ISLEMTIPI` | varchar(25) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 4 | `FISNO` | varchar(10) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 5 | `FISTARIHI` | datetime | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 6 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 7 | `CARIKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 8 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 9 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  | 0.8 |  |  | – |  |
| 10 | `GIREN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 11 | `CIKAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 12 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 13 | `FIRE` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 14 | `NET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 15 | `KALAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 16 | `ORTHAMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 17 | `CARIADI` | varchar(75) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 18 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 19 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 20 | `STOKADI` | varchar(100) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 21 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 22 | `BIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 23 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 24 | `TOPLAMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 25 | `TP_HAMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 26 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 27 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  | · |  |  | – |  |
| 28 | `HIZMETBELGESI` | varchar(100) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 29 | `HIZMETKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 30 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 31 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  | · |  |  | – |  |
| 32 | `ACIKLAMA2` | varchar(100) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 33 | `ACIKLAMA3` | varchar(100) | ✓ |  |  |  |  |  |  |  | · |  |  | – |  |
| 34 | `RCTKodu` | varchar(100) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 35 | `UrunDepo` | int | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |
| 36 | `INDMASHIZKODU` | varchar(100) | ✓ |  |  |  |  |  |  |  | **100.0** |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__FASON"] -->|Uretim_FID| n1["URETIM"]
    n0["__FASON"] -->|CariKart_FID| n2["CARIKART"]
    n0["__FASON"] -->|StokKart_FID| n3["STOKKART"]
    n0["__FASON"] -->|Fatura_FID| n4["FATURA"]
    n0["__FASON"] -->|OzelKod_FID| n5["OZELLIST"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__FASONDELETE](../triggerlar/__FASONDELETE.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (3):** [__CariSil](../prosedurler/__CariSil.md), [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_FASON_ | CLUSTERED | ✓ | ✓ | Fason_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Fason_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1252 | min `3` · max `1389` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 2 | `Verilen` (1251); `Alınan` (1) |

??? abstract "FISNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 771 | `01234` (26); `0548` (14); `0511` (12); `0547` (11); `0507` (10); `0726` (10); `1301` (9); `0526` (9) |

??? abstract "FISTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 94 | min `2026-01-15T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 6 | min `4379` · max `4683` |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 8 | `335.01.05` (465); `335.80.900` (270); `320.01.05` (231); `320.38.82` (144); `335.26.041` (64); `335.38.026` (39); `335.78.501` (35); `335.26.04` (4) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `Üretim Bitti` (1252) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.8% | 7 | `safir 2 li oturum` (2); `melisa kol sol` (2); `melisa kol sağ` (2); `safir kol` (1); `orta ayak` (1); `melisa 2 li oturum` (1); `melisa tekli oturum` (1) |

??? abstract "CIKAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 710 | `16.5` (30); `69.025` (19); `13.2` (17); `55.22` (16); `1` (15); `66` (10); `33` (9); `99` (9) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `TL` (1252) |

??? abstract "NET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 710 | `16.5` (30); `69.025` (19); `13.2` (17); `55.22` (16); `1` (15); `66` (10); `33` (9); `99` (9) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 6 | `TE*** YA*** US***` (696); `BO*** SE*** SI*** FA***` (270); `SA*** ME***` (144); `AH*** BA*** FA***` (68); `ME*** KW***` (39); `AB*** HA***` (35) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 113 | min `115` · max `1329` |

??? abstract "STOKKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 113 | `151.03.009` (63); `151.06.016` (61); `151.03.002` (51); `151.06.002` (38); `151.03.001` (38); `153.22.051` (37); `150.14.007` (37); `151.03.004` (34) |

??? abstract "STOKADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 114 | `KIRLENT   CAPPUCİNO  SU İTİCİLİ` (63); `MİNDER   CAPPUCİNO  SU İTİCİLİ` (61); `KIRLENT   ANTRASİT` (51); `MİNDER   ANTRASİT` (38); `KIRLENT   GRİ` (38); `TERZİ DOLUM` (37); `SAFİR KOL - HAM` (37); `KIRLENT   CAPPUCİNO` (34) |

??? abstract "MIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 298 | `5` (69); `4` (51); `100` (26); `40` (22); `1` (21); `10` (19); `50` (19); `216` (18) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 2 | `Adet` (1251); `M2` (1) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 42 | `28.75` (359); `30` (317); `8.8` (205); `25` (64); `19` (46); `180` (37); `15` (24); `95` (24) |

??? abstract "TOPLAMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 502 | `150` (61); `120` (36); `4485` (14); `1200` (13); `4140` (12); `6210` (12); `720` (12); `600` (12) |

??? abstract "BIRIMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 42 | `28.75` (359); `30` (317); `8.8` (205); `25` (64); `19` (46); `180` (37); `15` (24); `95` (24) |

??? abstract "HIZMETBELGESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 7 | `TERZİ DİKİM` (660); `BOYA FASON İŞÇİLİK` (275); `FASON KAYNAK İŞÇİLİK` (212); `EKMEKLİK PAKET İŞÇİLİK` (38); `TERZİ DOLUM` (36); `ÖRGÜ İŞÇİLİK` (30); `fason kol kaynatma` (1) |

??? abstract "HIZMETKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 7 | `1` (660); `38` (275); `32` (212); `37` (38); `31` (36); `94` (30); `23` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 2 | `UR_VerilenFason` (1251); `UR_AlınanFason` (1) |

??? abstract "RCTKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 75 | `00048` (67); `00051` (65); `00036` (61); `00052` (59); `00039` (57); `00054` (53); `00100` (41); `00049` (41) |

??? abstract "UrunDepo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `1` (1252) |

??? abstract "INDMASHIZKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 7 | `H00001` (660); `H00033` (275); `H00027` (212); `H00032` (38); `H00026` (36); `H00076` (30); `H00021` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 1.252 | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FASON.md`</small>
