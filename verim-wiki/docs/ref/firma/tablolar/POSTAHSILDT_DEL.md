# POSTAHSILDT_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen POS taksit satırları arşivi. V1'de yalnız 1.189 (14.412 başlık silinmesine rağmen; trigger tek satır varsayıyor, bkz. Finans).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `PosTahsilDT_ID` | int |  |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 2 | `PosTahsil_FID` | int | ✓ | → [POSTAHSIL](../tablolar/POSTAHSIL.md) _(ad kuralından tahmin)_ |  |  | 41.0 |  |  | **100.0** |  |  |  |  |  |
| 3 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ |  |  | 41.0 |  |  | **100.0** |  |  |  |  |  |
| 4 | `TARIH` | datetime | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 5 | `TUTAR` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 6 | `ISKONTO` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 7 | `GUN` | smallint | ✓ |  |  |  | **97.9** |  |  | · |  |  |  |  |  |
| 8 | `HIZMETKOMS` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 9 | `PUAN` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 10 | `YATMATARIHI` | datetime | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 11 | `KESINTITOPLAMI` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 12 | `NETBORC` | decimal(18,6) | ✓ |  |  |  | **99.7** |  |  | · |  |  |  |  |  |
| 13 | `NETALACAK` | decimal(18,6) | ✓ |  |  |  | 0.3 |  |  | **100.0** |  |  |  |  |  |
| 14 | `FATURAID` | int | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 15 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  | 41.0 |  |  | **100.0** |  |  |  |  |  |
| 16 | `ACIKLAMA` | varchar(50) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 17 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **99.3** |  |  | **100.0** |  |  |  |  |  |
| 18 | `CARIKODU` | varchar(30) | ✓ |  |  |  | 41.0 |  |  | **100.0** |  |  |  |  |  |
| 19 | `CARIADI` | varchar(75) | ✓ |  |  |  | **97.9** |  |  | **100.0** |  |  |  |  |  |
| 20 | `TLBORC` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 21 | `TLALACAK` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 22 | `DOVIZBORC` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 23 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 24 | `HESABAGECME` | bit | ✓ |  |  |  | 1.9 |  |  | · |  |  |  |  |  |
| 25 | `BankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ |  |  | 1.9 |  |  | · |  |  |  |  |  |
| 26 | `HESAPNO` | varchar(20) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 27 | `BANKAHESAPADI` | varchar(50) | ✓ |  |  |  | 41.0 |  |  | **100.0** |  |  |  |  |  |
| 28 | `ISLEMTIPI` | varchar(20) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 29 | `BORC` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 30 | `ALACAK` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 31 | `TAKSITSAYISI` | smallint | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 32 | `KARTSAHIBI` | varchar(30) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 33 | `BANKAADI` | varchar(30) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 34 | `BASKABANKA` | bit | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 35 | `VERGILER` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 36 | `SECIM` | bit | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `PosTahsil_FID` → [POSTAHSIL](../tablolar/POSTAHSIL.md) _(ad kuralından tahmin)_
- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["POSTAHSILDT_DEL"] -->|PosTahsil_FID| n1["POSTAHSIL"]
    n0["POSTAHSILDT_DEL"] -->|BankaKart_FID| n2["BANKAKART"]
    n0["POSTAHSILDT_DEL"] -->|CariKart_FID| n3["CARIKART"]
    n0["POSTAHSILDT_DEL"] -->|BankaIslem_FID| n4["BANKAISLEM"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_POSTAHSILDT_After_Delete](../triggerlar/TGR_POSTAHSILDT_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__POSTAHSILDT_DEL | CLUSTERED | ✓ | ✓ | PosTahsilDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "PosTahsilDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1189 | min `216306` · max `284213` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "PosTahsil_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 41.0% | 109 | min `0` · max `15143` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 41.0% | 8 | min `2` · max `10` |
    | Topt·V8 | 100.0% | 1 | min `11` · max `11` |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 66 | min `2002-02-26T00:00:00` · max `2025-05-06T00:00:00` |
    | Topt·V8 | 100.0% | 1 | min `2024-09-04T00:00:00` · max `2024-09-04T00:00:00` |

??? abstract "TUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 159 | `1857.140014` (48); `4285.70996` (43); `1428.569946` (39); `2857.139892` (35); `1000` (30); `2428.570068` (27); `2142.860107` (25); `5000` (23) |
    | Topt·V8 | 100.0% | 1 | `67000` (1) |

??? abstract "GUN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 97.9% | 52 | `1` (210); `151` (48); `121` (48); `31` (48); `90` (44); `120` (44); `212` (43); `41` (41) |

??? abstract "YATMATARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 270 | min `2002-02-27T00:00:00` · max `2026-01-24T00:00:00` |
    | Topt·V8 | 100.0% | 1 | min `2024-10-04T00:00:00` · max `2024-10-04T00:00:00` |

??? abstract "NETBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 99.7% | 159 | `1857.14` (48); `4285.71` (43); `1428.57` (39); `2857.14` (35); `1000` (30); `2428.57` (27); `2142.86` (25); `5000` (23) |

??? abstract "NETALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.3% | 3 | `8500` (1); `9000` (1); `10000` (1) |
    | Topt·V8 | 100.0% | 1 | `67000` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 41.0% | 1 | `TL` (487) |
    | Topt·V8 | 100.0% | 1 | `TL` (1) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 99.3% | 144 | min `0` · max `4648` |
    | Topt·V8 | 100.0% | 1 | min `10493` · max `10493` |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 41.0% | 70 | `120.27.677` (39); `00001` (36); `120.64.016` (22); `120.34.017` (19); `120.06.234` (16); `120.21.084` (15); `120.07.102` (13); `120.27.042` (12) |
    | Topt·V8 | 100.0% | 1 | `504` (1) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 97.9% | 141 | `TU*** TE*** MA*** MU***` (73); `DE*** CA***` (39); `İP*** ED*** PO***` (39); `OR*** DT*** TE*** İN***` (37); `ÇU*** D.*** İT*** Tİ***` (34); `ÖZ*** DT*** SA*** VE***` (27); `VE*** İN*** BE*** EŞ***` (24); `NE*** PO***` (24) |
    | Topt·V8 | 100.0% | 1 | `UN*** GR*** TE*** A.***` (1) |

??? abstract "HESABAGECME"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 1.9% | 1 | `1` (23) |

??? abstract "BankaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 1.9% | 23 | min `5438` · max `59694` |

??? abstract "BANKAHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 41.0% | 8 | `YA*** KR*** BA*** SÜ***` (141); `GA*** BA*** SÜ*** A.***` (107); `Zİ*** SÜ*** A.***` (51); `AK*** SÜ*** A.***` (45); `TÜ*** İŞ*** BA*** SÜ***` (45); `Fİ*** SÜ*** A.***` (40); `HA*** SÜ*** A.***` (31); `Sİ*** ÖD*** Sİ*** A.***` (27) |
    | Topt·V8 | 100.0% | 1 | `KU***` (1) |

??? abstract "TAKSITSAYISI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 9 | `1` (224); `2` (170); `3` (169); `4` (163); `5` (159); `6` (151); `7` (149); `8` (2) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:34 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:15 |
| Sip·V1 | siparis | 1.189 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:08 |
| Topt·V8 | toptan | 1 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:08 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:47 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:49 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:41 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/POSTAHSILDT_DEL.md`</small>
