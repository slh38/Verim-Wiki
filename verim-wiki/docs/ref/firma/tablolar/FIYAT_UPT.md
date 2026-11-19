# FIYAT_UPT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Fiyat satırının her güncellemede eski hâli. V21 15.700.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FiyatUpt_ID` 🔑 identity | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |
| 2 | `Fiyat_ID` | int | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |
| 3 | `Fiyat_FID` | int | ✓ | → [FIYAT](../tablolar/FIYAT.md) _(ad kuralından tahmin)_ | · | · | · | · | · |  |  | · | · |  |  |
| 4 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |
| 6 | `StokGrubu_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · |  |  | · | · |  |  |
| 7 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | · | · | · | · | · |  |  | · | 0.3 |  |  |
| 8 | `CariGrubu_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · |  |  | · | · |  |  |
| 9 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · | · | · | · | · |  |  | · | · |  |  |
| 10 | `IndMasHizGrubu` | varchar(20) | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 11 | `Birimi` | varchar(10) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |
| 12 | `ParaBirimi` | varchar(5) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |
| 13 | `BirimFiyati` | decimal(18,6) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |
| 14 | `BaslangicTarihi` | datetime | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 15 | `BitisTarihi` | datetime | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 16 | `IndirimYuzde` | decimal(6,3) | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 17 | `ZamYuzde` | decimal(6,3) | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 18 | `KampanyaKodu` | varchar(20) | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 19 | `KdvDurumKodu` | varchar(20) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |
| 20 | `KdvDurumu` | varchar(20) | ✓ |  | 40.1 | 5.3 | 3.7 | **96.9** | · |  |  | **88.8** | **70.5** |  |  |
| 21 | `IsDefault` | bit | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 22 | `Yuvarlama` | smallint | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 23 | `FiyatTurKodu` | varchar(20) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |
| 24 | `BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **99.0** |  |  |
| 25 | `BirimTanimDT_FID` | int | ✓ | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_ | **100.0** | 5.3 | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **99.7** |  |  |
| 26 | `AnaBirimCarpani` | decimal(18,6) | ✓ |  | **98.8** | 5.3 | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **99.7** |  |  |
| 27 | `FiyatGrubuSiraNo` | smallint | ✓ |  | **100.0** | 5.3 | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **99.7** |  |  |
| 28 | `ListeFiyati` | bit | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 29 | `Aktarim` | bit | ✓ |  | · | · | · | · | · |  |  | · | · |  |  |
| 30 | `BARKODU` | varchar(30) | ✓ |  | 0.4 | · | · | · | · |  |  | 2.7 | · |  |  |
| 31 | `UpdateZamani` | datetime | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fiyat_FID` → [FIYAT](../tablolar/FIYAT.md) _(ad kuralından tahmin)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokGrubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `CariGrubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_
- `BirimTanimDT_FID` → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FIYAT_UPT"] -->|Fiyat_FID| n1["FIYAT"]
    n0["FIYAT_UPT"] -->|FiyatGrubu_FID| n2["FIYATGRUBU"]
    n0["FIYAT_UPT"] -->|StokKart_FID| n3["STOKKART"]
    n0["FIYAT_UPT"] -->|StokGrubu_FID| n4["OZELLIST"]
    n0["FIYAT_UPT"] -->|CariKart_FID| n5["CARIKART"]
    n0["FIYAT_UPT"] -->|CariGrubu_FID| n4["OZELLIST"]
    n0["FIYAT_UPT"] -->|IndMasHiz_FID| n6["INDMASHIZ"]
    n0["FIYAT_UPT"] -->|BirimTanim_FID| n7["BIRIMTANIM"]
    n0["FIYAT_UPT"] -->|BirimTanimDT_FID| n8["BIRIMTANIMDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_FIYAT_After_Update](../triggerlar/TGR_FIYAT_After_Update.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FIYAT_UPT | CLUSTERED | ✓ | ✓ | FiyatUpt_ID |  |
| PK_FIYAT_UPT | CLUSTERED | ✓ | ✓ | FiyatUpt_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FiyatUpt_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `17902` |
    | Rest·Altın | 100.0% | 243 | min `1` · max `1239` |
    | Sip·V1 | 100.0% | 272 | min `1` · max `272` |
    | Rest·V2 | 100.0% | 131 | min `1` · max `131` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1425 | min `1` · max `4416` |
    | Ürt·Elitra | 100.0% | 572 | min `1` · max `572` |

??? abstract "Fiyat_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4406 | min `15` · max `2379648` |
    | Rest·Altın | 100.0% | 102 | min `1017` · max `1242` |
    | Sip·V1 | 100.0% | 263 | min `3859` · max `22575` |
    | Rest·V2 | 100.0% | 79 | min `2005` · max `5541` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1011 | min `3610` · max `41320` |
    | Ürt·Elitra | 100.0% | 412 | min `43749` · max `62391` |

??? abstract "FiyatGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 18 | min `-4` · max `20` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 6 | min `1` · max `9` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 8 | min `1` · max `9` |
    | Ürt·Elitra | 100.0% | 1 | min `5` · max `5` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1270 | min `8` · max `301954` |
    | Rest·Altın | 100.0% | 102 | min `2` · max `229` |
    | Sip·V1 | 100.0% | 95 | min `1969` · max `5427` |
    | Rest·V2 | 100.0% | 79 | min `4` · max `3239` |
    | Mezb·V3 | 100.0% | 1 | min `3070` · max `3070` |
    | eTic·DBMob | 100.0% | 390 | min `18` · max `8771` |
    | Ürt·Elitra | 100.0% | 412 | min `29` · max `16973` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.3% | 1 | min `57` · max `57` |

??? abstract "Birimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (5000) |
    | Rest·Altın | 100.0% | 1 | `Adet` (243) |
    | Sip·V1 | 100.0% | 1 | `ADET` (272) |
    | Rest·V2 | 100.0% | 1 | `Adet` (131) |
    | Mezb·V3 | 100.0% | 1 | `Kg` (1) |
    | eTic·DBMob | 100.0% | 1 | `ADET` (1425) |
    | Ürt·Elitra | 100.0% | 5 | `ADET` (468); `MT` (80); `KG` (16); `TAKIM` (6); `M3` (2) |

??? abstract "ParaBirimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (243) |
    | Sip·V1 | 100.0% | 1 | `TL` (272) |
    | Rest·V2 | 100.0% | 1 | `TL` (131) |
    | Mezb·V3 | 100.0% | 1 | `TL` (1) |
    | eTic·DBMob | 100.0% | 2 | `TL` (1289); `$` (136) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (491); `$` (81) |

??? abstract "BirimFiyati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1430 | `1299.99` (195); `2499.99` (183); `1199.99` (173); `349.99` (92); `299.99` (92); `799.99` (75); `199.99` (72); `2799.99` (65) |
    | Rest·Altın | 100.0% | 83 | `70` (9); `150` (9); `240` (8); `200` (8); `160` (8); `360` (6); `50` (6); `90` (6) |
    | Sip·V1 | 100.0% | 218 | `5383` (4); `5627` (4); `5895` (4); `6190` (4); `1` (3); `500` (3); `5643` (3); `5600` (3) |
    | Rest·V2 | 100.0% | 44 | `250` (10); `600` (10); `300` (7); `900` (7); `350` (6); `650` (6); `575` (6); `750` (5) |
    | Mezb·V3 | 100.0% | 1 | `1.25` (1) |
    | eTic·DBMob | 100.0% | 229 | `1350` (72); `1200` (42); `1250` (40); `199` (40); `1000` (38); `750` (37); `1500` (34); `600` (31) |
    | Ürt·Elitra | 100.0% | 179 | `1600` (36); `135` (27); `104` (18); `123` (15); `93` (15); `90` (14); `110` (14); `120` (13) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Kdv_Dahil` (4646); `Kdv_Haric` (351) |
    | Rest·Altın | 100.0% | 1 | `Kdv_Dahil` (243) |
    | Sip·V1 | 100.0% | 2 | `Kdv_Haric` (268); `Kdv_Dahil` (4) |
    | Rest·V2 | 100.0% | 1 | `Kdv_Dahil` (131) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·DBMob | 100.0% | 1 | `Kdv_Dahil` (1425) |
    | Ürt·Elitra | 100.0% | 2 | `Kdv_Haric` (570); `Kdv_Dahil` (2) |

??? abstract "KdvDurumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 40.1% | 19 | `Trendyol Fiyatı` (307); `Hepsiburada Fiyatı` (304); `Nakit Satış` (286); `İnternet Satış` (233); `Kredili Satış` (183); `Piyasa Fiyati` (170); `N11 Ücretsiz Kargo` (81); `Akakçe Satış Fiyatı` (63) |
    | Rest·Altın | 5.3% | 1 | `Satış Fiyatı` (13) |
    | Sip·V1 | 3.7% | 4 | `KREDİ KARTI` (3); `PEŞİN FİYAT` (3); `PERAKENDE` (2); `ÇEK` (2) |
    | Rest·V2 | 96.9% | 1 | `Nakit Satış` (127) |
    | eTic·DBMob | 88.8% | 7 | `Hepsiburada Fiyatı` (434); `Trendyol Fiyatı` (411); `PazaramaFiyati` (383); `N11 Ücretsiz Kargo` (20); `N11 Alıcı Öder` (16); `İnternet Satış` (1); `Alış Fiyatı` (1) |
    | Ürt·Elitra | 70.5% | 2 | `Alis_Fiyati` (401); `SATIŞ FİYAT` (2) |

??? abstract "FiyatTurKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Satis_Fiyati` (4646); `Alis_Fiyati` (350) |
    | Rest·Altın | 100.0% | 1 | `Satis_Fiyati` (243) |
    | Sip·V1 | 100.0% | 1 | `Satis_Fiyati` (272) |
    | Rest·V2 | 100.0% | 1 | `Satis_Fiyati` (131) |
    | Mezb·V3 | 100.0% | 1 | `Satis_Fiyati` (1) |
    | eTic·DBMob | 100.0% | 2 | `Satis_Fiyati` (1336); `Alis_Fiyati` (89) |
    | Ürt·Elitra | 100.0% | 2 | `Alis_Fiyati` (570); `Satis_Fiyati` (2) |

??? abstract "BirimTanim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 99.0% | 5 | min `1` · max `5` |

??? abstract "BirimTanimDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Rest·Altın | 5.3% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 99.7% | 14 | min `1` · max `506` |

??? abstract "AnaBirimCarpani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.8% | 1 | `1` (4938) |
    | Rest·Altın | 5.3% | 1 | `1` (13) |
    | Sip·V1 | 100.0% | 1 | `1` (272) |
    | Rest·V2 | 100.0% | 1 | `1` (131) |
    | Mezb·V3 | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (1425) |
    | Ürt·Elitra | 99.7% | 1 | `1` (570) |

??? abstract "FiyatGrubuSiraNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 16 | `1` (1187); `2` (1067); `11` (644); `10` (545); `6` (350); `3` (342); `7` (266); `4` (196) |
    | Rest·Altın | 5.3% | 1 | `1` (13) |
    | Sip·V1 | 100.0% | 6 | `1` (93); `3` (60); `9` (52); `7` (51); `4` (8); `2` (8) |
    | Rest·V2 | 100.0% | 1 | `1` (131) |
    | Mezb·V3 | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 9 | `6` (440); `5` (421); `8` (384); `3` (89); `1` (29); `2` (25); `7` (20); `9` (16) |
    | Ürt·Elitra | 99.7% | 1 | `12` (570) |

??? abstract "BARKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.4% | 4 | `[13 hane]` (2); `PRA-[7 hane]-4807` (1); `Lune-[13 hane]` (1) |
    | eTic·DBMob | 2.7% | 27 | `[13 hane]` (10); `HBCV000063K0J1` (3); `HBCV000003FZ1I` (3); `HBCV000032ZR48` (2); `HBCV00002EK3E9` (2); `HBCV00002WM7LT` (2); `HBCV0000A6DKMQ` (2); `HBCV0000A5Z2DO` (1) |

??? abstract "UpdateZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1264 | min `2026-01-01T16:39:18` · max `2026-11-18T14:12:01` |
    | Rest·Altın | 100.0% | 243 | min `2025-12-20T16:14:27` · max `2026-11-06T19:01:04` |
    | Sip·V1 | 100.0% | 102 | min `2025-03-20T13:50:38` · max `2026-08-31T17:51:58` |
    | Rest·V2 | 100.0% | 131 | min `2025-11-21T20:07:27` · max `2026-05-15T17:48:34` |
    | Mezb·V3 | 100.0% | 1 | min `2026-10-22T18:38:05` · max `2026-10-22T18:38:05` |
    | eTic·DBMob | 100.0% | 679 | min `2026-01-07T14:30:46` · max `2026-11-07T14:27:54` |
    | Ürt·Elitra | 100.0% | 572 | min `2026-01-08T09:46:12` · max `2026-10-20T09:01:34` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 15.905 | 2026-01-01 08:59:25 |
| Rest·Altın | restoran | 243 | 2025-12-20 16:11:07 |
| Sip·V1 | siparis | 272 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 131 | 2025-11-20 16:07:30 |
| Mezb·V3 | mezbaha | 1 | 2026-01-02 11:35:00 |
| Topt·V8 | toptan | 0 | 2025-01-02 13:36:42 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:01 |
| eTic·DBMob | eticaret | 1.425 | 2026-01-01 10:52:31 |
| Ürt·Elitra | uretim | 572 | 2026-01-05 08:07:42 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:34 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:53 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FIYAT_UPT.md`</small>
