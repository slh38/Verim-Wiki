# FIYAT_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen fiyat satırları arşivi. V1 17.027, V21 5.792.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Fiyat_ID` | int |  |  | **100.0** | **100.0** | **100.0** |  |  |  |  | **100.0** | **100.0** |  |  |
| 2 | `Fiyat_FID` | int | ✓ | → [FIYAT](../tablolar/FIYAT.md) _(ad kuralından tahmin)_ | · | · | · |  |  |  |  | · | · |  |  |
| 3 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** |  |  |  |  | **100.0** | **100.0** |  |  |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **97.5** | **100.0** | **100.0** |  |  |  |  | **100.0** | **100.0** |  |  |
| 5 | `StokGrubu_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · |  |  |  |  | · | · |  |  |
| 6 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | · | **100.0** | · |  |  |  |  | · | · |  |  |
| 7 | `CariGrubu_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | **100.0** | · |  |  |  |  | · | · |  |  |
| 8 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · | · | · |  |  |  |  | · | · |  |  |
| 9 | `IndMasHizGrubu` | varchar(20) | ✓ |  | · | · | · |  |  |  |  | · | · |  |  |
| 10 | `Birimi` | varchar(10) | ✓ |  | **99.9** | **100.0** | **100.0** |  |  |  |  | **100.0** | **100.0** |  |  |
| 11 | `ParaBirimi` | varchar(5) | ✓ |  | **99.8** | · | **100.0** |  |  |  |  | **100.0** | **100.0** |  |  |
| 12 | `BirimFiyati` | decimal(18,6) | ✓ |  | **59.5** | · | **50.6** |  |  |  |  | **95.1** | 40.0 |  |  |
| 13 | `BaslangicTarihi` | datetime | ✓ |  | · | · | · |  |  |  |  | · | · |  |  |
| 14 | `BitisTarihi` | datetime | ✓ |  | · | · | · |  |  |  |  | · | · |  |  |
| 15 | `IndirimYuzde` | decimal(6,3) | ✓ |  | · | **100.0** | · |  |  |  |  | · | · |  |  |
| 16 | `ZamYuzde` | decimal(6,3) | ✓ |  | · | · | · |  |  |  |  | · | · |  |  |
| 17 | `KampanyaKodu` | varchar(20) | ✓ |  | · | · | · |  |  |  |  | · | · |  |  |
| 18 | `KdvDurumKodu` | varchar(20) | ✓ |  | **96.3** | **100.0** | **100.0** |  |  |  |  | **95.0** | **100.0** |  |  |
| 19 | `KdvDurumu` | varchar(20) | ✓ |  | 35.0 | · | · |  |  |  |  | 38.2 | **90.0** |  |  |
| 20 | `IsDefault` | bit | ✓ |  | · | · | · |  |  |  |  | · | · |  |  |
| 21 | `Yuvarlama` | smallint | ✓ |  | · | · | · |  |  |  |  | · | · |  |  |
| 22 | `FiyatTurKodu` | varchar(20) | ✓ |  | **96.1** | **100.0** | **100.0** |  |  |  |  | **95.0** | **100.0** |  |  |
| 23 | `BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ | **96.5** | **100.0** | **100.0** |  |  |  |  | **100.0** | **100.0** |  |  |
| 24 | `BirimTanimDT_FID` | int | ✓ | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_ | **96.1** | **100.0** | **97.0** |  |  |  |  | **100.0** | **100.0** |  |  |
| 25 | `AnaBirimCarpani` | decimal(18,6) | ✓ |  | **95.0** | **100.0** | **97.0** |  |  |  |  | **100.0** | **100.0** |  |  |
| 26 | `FiyatGrubuSiraNo` | smallint | ✓ |  | **95.7** | **100.0** | **97.0** |  |  |  |  | **95.0** | **90.0** |  |  |
| 27 | `ListeFiyati` | bit | ✓ |  | · | · | · |  |  |  |  | · | · |  |  |
| 28 | `Aktarim` | bit | ✓ |  | · | · | · |  |  |  |  | · | · |  |  |
| 29 | `BARKODU` | varchar(30) | ✓ |  | 0.7 | · | · |  |  |  |  | 1.0 | · |  |  |
| 30 | `SilinmeZamani` | datetime | ✓ |  | **100.0** | **100.0** | **100.0** |  |  |  |  | **100.0** | **100.0** |  |  |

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
    n0["FIYAT_DEL"] -->|Fiyat_FID| n1["FIYAT"]
    n0["FIYAT_DEL"] -->|FiyatGrubu_FID| n2["FIYATGRUBU"]
    n0["FIYAT_DEL"] -->|StokKart_FID| n3["STOKKART"]
    n0["FIYAT_DEL"] -->|StokGrubu_FID| n4["OZELLIST"]
    n0["FIYAT_DEL"] -->|CariKart_FID| n5["CARIKART"]
    n0["FIYAT_DEL"] -->|CariGrubu_FID| n4["OZELLIST"]
    n0["FIYAT_DEL"] -->|IndMasHiz_FID| n6["INDMASHIZ"]
    n0["FIYAT_DEL"] -->|BirimTanim_FID| n7["BIRIMTANIM"]
    n0["FIYAT_DEL"] -->|BirimTanimDT_FID| n8["BIRIMTANIMDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_Fiyat_After_Delete](../triggerlar/TGR_Fiyat_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FIYAT_DEL | CLUSTERED | ✓ | ✓ | Fiyat_ID |  |
| PK_FIYAT_DEL | CLUSTERED | ✓ | ✓ | Fiyat_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Fiyat_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `13245` · max `2379143` |
    | Rest·Altın | 100.0% | 1 | min `1243` · max `1243` |
    | Sip·V1 | 100.0% | 5000 | min `3` · max `22588` |
    | eTic·DBMob | 100.0% | 5000 | min `3503` · max `42363` |
    | Ürt·Elitra | 100.0% | 10 | min `43680` · max `62380` |

??? abstract "FiyatGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 19 | min `-4` · max `20` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 9 | min `1` · max `9` |
    | eTic·DBMob | 100.0% | 9 | min `-4` · max `9` |
    | Ürt·Elitra | 100.0% | 6 | min `3` · max `109` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.5% | 4814 | min `351` · max `301521` |
    | Rest·Altın | 100.0% | 1 | min `229` · max `229` |
    | Sip·V1 | 100.0% | 1889 | min `1969` · max `5442` |
    | eTic·DBMob | 100.0% | 1189 | min `14` · max `8798` |
    | Ürt·Elitra | 100.0% | 5 | min `794` · max `16944` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 0.0% | 1 | min `871` · max `871` |

??? abstract "CariGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `3` · max `3` |

??? abstract "Birimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 4 | `Adet` (4984); `Adet-0` (9); `Adet-1` (6); `Adet-2` (1) |
    | Rest·Altın | 100.0% | 1 | `Adet` (1) |
    | Sip·V1 | 100.0% | 2 | `ADET` (4999); `KG` (1) |
    | eTic·DBMob | 100.0% | 3 | `ADET` (4973); `EA` (22); `AD` (5) |
    | Ürt·Elitra | 100.0% | 2 | `TAKIM` (6); `ADET` (4) |

??? abstract "ParaBirimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (4999) |
    | eTic·DBMob | 100.0% | 3 | `TL` (2630); `$` (2367); `£` (3) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (9); `$` (1) |

??? abstract "BirimFiyati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 59.5% | 1077 | `919.99` (96); `689.99` (84); `804.99` (81); `1149.99` (80); `1034.99` (70); `1264.99` (65); `574.99` (60); `1379.99` (55) |
    | Sip·V1 | 50.6% | 885 | `2170` (19); `1887` (17); `2638` (13); `2198` (13); `2403` (13); `6729` (13); `2294` (13); `1911` (13) |
    | eTic·DBMob | 95.1% | 764 | `15` (122); `10` (121); `20` (116); `199` (91); `299` (85); `30` (82); `5` (82); `399` (81) |
    | Ürt·Elitra | 40.0% | 4 | `1700` (1); `900` (1); `0.25` (1); `1108` (1) |

??? abstract "IndirimYuzde"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `100` (1) |
    | Sip·V1 | 0.0% | 1 | `15` (1) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.3% | 2 | `Kdv_Dahil` (4961); `Kdv_Haric` (15) |
    | Rest·Altın | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Sip·V1 | 100.0% | 1 | `Kdv_Haric` (5000) |
    | eTic·DBMob | 95.0% | 1 | `Kdv_Dahil` (4677) |
    | Ürt·Elitra | 100.0% | 2 | `Kdv_Dahil` (6); `Kdv_Haric` (4) |

??? abstract "KdvDurumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 35.0% | 17 | `Trendyol Fiyatı` (69); `Hepsiburada Fiyatı` (12); `Nakit Satış` (5); `Piyasa Fiyati` (5); `EPTT Satış Fiyatı` (4); `İnternet Satış` (3); `IdefixFiyati` (2); `AmazonFiyati` (2) |
    | eTic·DBMob | 38.2% | 9 | `Trendyol Fiyatı` (786); `Hepsiburada Fiyatı` (756); `PazaramaFiyati` (479); `N11 Ücretsiz Kargo` (59); `N11 Alıcı Öder` (52); `N11 Ucretsiz Kargo` (2); `Perakende Satış` (1); `Toptan Satış` (1) |
    | Ürt·Elitra | 90.0% | 6 | `Alis_Fiyati` (4); `2020-1` (1); `2019-1` (1); `2018-2` (1); `2018-3` (1); `SATIŞ FİYAT` (1) |

??? abstract "FiyatTurKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.1% | 2 | `Satis_Fiyati` (4961); `Alis_Fiyati` (15) |
    | Rest·Altın | 100.0% | 1 | `Satis_Fiyati` (1) |
    | Sip·V1 | 100.0% | 1 | `Satis_Fiyati` (5000) |
    | eTic·DBMob | 95.0% | 2 | `Satis_Fiyati` (3831); `Alis_Fiyati` (846) |
    | Ürt·Elitra | 100.0% | 2 | `Satis_Fiyati` (6); `Alis_Fiyati` (4) |

??? abstract "BirimTanim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.5% | 2 | min `1` · max `2` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 2 | min `1` · max `4` |
    | eTic·DBMob | 100.0% | 3 | min `1` · max `6` |
    | Ürt·Elitra | 100.0% | 2 | min `3` · max `4` |

??? abstract "BirimTanimDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.1% | 4 | min `0` · max `4` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 97.0% | 2 | min `1` · max `7` |
    | eTic·DBMob | 100.0% | 3 | min `1` · max `6` |
    | Ürt·Elitra | 100.0% | 2 | min `3` · max `4` |

??? abstract "AnaBirimCarpani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.0% | 1 | `1` (4945) |
    | Rest·Altın | 100.0% | 1 | `1` (1) |
    | Sip·V1 | 97.0% | 1 | `1` (5000) |
    | eTic·DBMob | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `1` (10) |

??? abstract "FiyatGrubuSiraNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.7% | 17 | `4` (4677); `10` (164); `1` (29); `2` (24); `3` (18); `11` (16); `6` (15); `7` (8) |
    | Rest·Altın | 100.0% | 1 | `1` (1) |
    | Sip·V1 | 97.0% | 9 | `1` (1892); `9` (1824); `8` (620); `6` (150); `3` (108); `5` (106); `4` (105); `2` (100) |
    | eTic·DBMob | 95.0% | 8 | `2` (850); `3` (846); `1` (845); `5` (786); `6` (756); `8` (480); `7` (62); `9` (52) |
    | Ürt·Elitra | 90.0% | 5 | `12` (4); `13` (2); `16` (1); `15` (1); `14` (1) |

??? abstract "BARKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.7% | 60 | `TYB[9 hane]D[12 hane]` (13); `[13 hane]` (11); `[12 hane]` (6); `[14 hane]` (2); `SWİMRED` (1); `[10 haneli numara]` (1); `[15 hane]` (1); `rtgrgr[7 hane]` (1) |
    | eTic·DBMob | 1.0% | 53 | `[13 hane]` (16); `HBCV0000CCG8UI` (1); `HBCV0000APN3EG` (1); `[14 hane]` (1); `HBCV00005C8TJM` (1); `HBCV00001TXRIJ` (1); `HBCV[7 hane]KGR` (1); `HBCV00004OS6GT` (1) |

??? abstract "SilinmeZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 112 | min `2026-01-06T14:03:06` · max `2026-11-18T14:36:33` |
    | Rest·Altın | 100.0% | 1 | min `2025-12-20T16:17:56` · max `2025-12-20T16:17:56` |
    | Sip·V1 | 100.0% | 90 | min `2025-01-11T09:35:26` · max `2026-07-30T17:20:42` |
    | eTic·DBMob | 100.0% | 1203 | min `2026-01-01T15:35:12` · max `2026-11-03T12:34:39` |
    | Ürt·Elitra | 100.0% | 5 | min `2026-05-08T09:16:07` · max `2026-10-13T12:14:40` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 8.633 | 2026-01-01 08:59:25 |
| Rest·Altın | restoran | 1 | 2025-12-20 16:11:07 |
| Sip·V1 | siparis | 17.027 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:30 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:00 |
| Topt·V8 | toptan | 0 | 2025-01-02 13:36:42 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:01 |
| eTic·DBMob | eticaret | 6.482 | 2026-01-01 10:52:31 |
| Ürt·Elitra | uretim | 10 | 2026-01-05 08:07:42 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:34 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:53 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FIYAT_DEL.md`</small>
