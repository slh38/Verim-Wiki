# CEKKART_del

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen çek kartları arşivi. V1 8.361.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CekKart_ID` | int |  |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 2 | `TURU` | varchar(20) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 3 | `DURUMKODU` | varchar(25) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 4 | `DURUMU` | varchar(20) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 5 | `ISLEMTIPI` | varchar(25) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 6 | `ISLEMNO` | int | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 7 | `TARIH` | datetime | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **62.5** | **100.0** |
| 8 | `CEKNO` | varchar(10) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **62.5** | **100.0** |
| 9 | `OZELKOD` | varchar(20) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 10 | `ACIKLAMA` | varchar(100) | ✓ |  |  | 19.8 | 1.0 |  |  | · | **100.0** |  | · | · | 3.4 |
| 11 | `BORC` | decimal(18,6) | ✓ |  |  | 6.2 | 0.7 |  |  | 48.0 | · |  | · | · | · |
| 12 | `ALACAK` | decimal(18,6) | ✓ |  |  | **93.8** | **99.2** |  |  | **52.0** | **100.0** |  | **100.0** | **62.5** | **100.0** |
| 13 | `DOVIZBORC` | decimal(18,6) | ✓ |  |  | 6.2 | 0.5 |  |  | 48.0 | · |  | · | · | · |
| 14 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |  | **93.8** | **99.2** |  |  | **52.0** | **100.0** |  | **100.0** | **62.5** | **100.0** |
| 15 | `TLBORC` | decimal(18,6) | ✓ |  |  | 6.2 | 0.5 |  |  | 48.0 | · |  | · | · | · |
| 16 | `TLALACAK` | decimal(18,6) | ✓ |  |  | **93.8** | **99.2** |  |  | **52.0** | **100.0** |  | **100.0** | **62.5** | **100.0** |
| 17 | `TANZIMTARIHI` | datetime | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **98.3** |
| 18 | `DEVIRTARIHI` | datetime | ✓ |  |  | **100.0** | **99.6** |  |  | **92.0** | **100.0** |  | **100.0** | **62.5** | **99.2** |
| 19 | `DEVIRHESAPKODU` | varchar(20) | ✓ |  |  | **100.0** | **87.2** |  |  | **92.0** | **66.7** |  | **100.0** | **62.5** | **99.2** |
| 20 | `DEVIRHESAPADI` | varchar(75) | ✓ |  |  | **100.0** | **87.2** |  |  | **92.0** | **66.7** |  | **100.0** | **62.5** | **99.2** |
| 21 | `BORCLUADI` | varchar(75) | ✓ |  |  | **100.0** | **99.7** |  |  | **96.0** | **66.7** |  | **100.0** | **100.0** | **100.0** |
| 22 | `BANKAADI` | varchar(50) | ✓ |  |  | 7.4 | **52.2** |  |  | **100.0** | 33.3 |  | **100.0** | **50.0** | 4.2 |
| 23 | `SUBESI` | varchar(50) | ✓ |  |  | 7.4 | **52.0** |  |  | **64.0** | 33.3 |  | **100.0** | **50.0** | 4.2 |
| 24 | `ODEMEYERI` | varchar(50) | ✓ |  |  | 21.0 | **51.1** |  |  | · | 33.3 |  | 40.0 | · | 4.2 |
| 25 | `PARABIRIMI` | varchar(5) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 26 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  | **53.1** | · |  |  | · | · |  | · | · | · |
| 27 | `CARIKURU` | decimal(18,6) | ✓ |  |  | **50.6** | · |  |  | · | · |  | · | · | 1.7 |
| 28 | `CARIDOVIZI` | varchar(5) | ✓ |  |  | · | 1.2 |  |  | · | 33.3 |  | · | · | · |
| 29 | `FATURANO` | int | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 30 | `SERINO` | varchar(20) | ✓ |  |  | **100.0** | **99.7** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 31 | `PROVIZYON` | decimal(18,6) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 32 | `KEFIL` | varchar(30) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 33 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ |  | 3.7 | 0.2 |  |  | 48.0 | · |  | · | · | · |
| 34 | `DONEMI` | varchar(11) | ✓ |  |  | **100.0** | **97.9** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 35 | `HESAPADI` | varchar(75) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 36 | `HESAPKODU` | varchar(30) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 37 | `BANKAHESAPNO` | varchar(50) | ✓ |  |  | 8.6 | **51.3** |  |  | **88.0** | 33.3 |  | 40.0 | · | 0.8 |
| 38 | `DEVIR` | bit | ✓ |  |  | · | **53.8** |  |  | · | 33.3 |  | · | · | · |
| 39 | `DONEMNO` | varchar(10) | ✓ |  |  | **100.0** | **97.9** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 40 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 41 | `DEVIRHESAPNO` | int | ✓ |  |  | **100.0** | **84.5** |  |  | **92.0** | **66.7** |  | **100.0** | **62.5** | **99.2** |
| 42 | `ISLEMKODU` | varchar(25) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 43 | `TURKODU` | varchar(25) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 44 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  | · | 0.1 |  |  | · | 33.3 |  | · | · | · |
| 45 | `TCNO` | varchar(20) | ✓ |  |  | 8.6 | **94.4** |  |  | · | 33.3 |  | 40.0 | · | 4.2 |
| 46 | `SECIM` | bit | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 47 | `TMP_Serino` | int | ✓ |  |  | **100.0** | **97.8** |  |  | **100.0** | **100.0** |  | **100.0** | **62.5** | **100.0** |
| 48 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ |  | · | · |  |  | · | · |  | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CEKKART_del"] -->|BankaKart_FID| n1["BANKAKART"]
    n0["CEKKART_del"] -->|CariKart_FID| n2["CARIKART"]
    n0["CEKKART_del"] -->|OzelKod_FID| n3["OZELLIST"]
    n0["CEKKART_del"] -->|Sube_FID| n4["SUBE"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_CekKart_After_Delete](../triggerlar/TGR_CekKart_After_Delete.md)

**Okuyanlar (0):** —

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CekKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 81 | min `1` · max `81` |
    | Sip·V1 | 100.0% | 5000 | min `18` · max `15866` |
    | Topt·V8 | 100.0% | 25 | min `22097` · max `25389` |
    | eTic·Adım | 100.0% | 3 | min `3` · max `16` |
    | Ürt·Elitra | 100.0% | 5 | min `4070` · max `4134` |
    | Ürt·Zelmira | 100.0% | 8 | min `1699` · max `1748` |
    | Ürt·Brango | 100.0% | 118 | min `3150` · max `3430` |

??? abstract "DURUMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 3 | `Portfoyde` (66); `KendiSenedimiz` (12); `KendiCekimiz` (3) |
    | Sip·V1 | 100.0% | 8 | `CiroEdildi` (3594); `Portfoyde` (807); `Tahsilde` (296); `TahsilEdildi` (238); `IadeVerildi` (35); `Odendi` (14); `KendiSenedimiz` (12); `KendiCekimiz` (4) |
    | Topt·V8 | 100.0% | 2 | `Portfoyde` (13); `KendiCekimiz` (12) |
    | eTic·Adım | 100.0% | 1 | `Portfoyde` (3) |
    | Ürt·Elitra | 100.0% | 1 | `Portfoyde` (5) |
    | Ürt·Zelmira | 100.0% | 2 | `Portfoyde` (5); `KendiCekimiz` (3) |
    | Ürt·Brango | 100.0% | 1 | `Portfoyde` (118) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 42 | min `2004-02-04T00:00:00` · max `2022-08-15T00:00:00` |
    | Sip·V1 | 100.0% | 283 | min `2024-04-30T00:00:00` · max `2026-06-30T00:00:00` |
    | Topt·V8 | 100.0% | 22 | min `2024-02-20T00:00:00` · max `2025-01-07T00:00:00` |
    | eTic·Adım | 100.0% | 3 | min `2026-05-30T00:00:00` · max `2026-08-20T00:00:00` |
    | Ürt·Elitra | 100.0% | 5 | min `2026-06-20T00:00:00` · max `2027-06-30T00:00:00` |
    | Ürt·Zelmira | 62.5% | 5 | min `2026-04-25T00:00:00` · max `2027-02-05T00:00:00` |
    | Ürt·Brango | 100.0% | 44 | min `2026-04-05T00:00:00` · max `2027-02-28T00:00:00` |

??? abstract "CEKNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 74 | `1` (4); `11` (3); `2345` (2); `23456` (2); `2` (1); `3` (1); `4` (1); `5` (1) |
    | Sip·V1 | 100.0% | 4924 | `[7 hane]` (2680); `[8 hane]` (5); `S18199` (3); `S18198` (3); `S18197` (3); `S18196` (3); `S18195` (3); `S19032` (3) |
    | Topt·V8 | 100.0% | 25 | `[7 hane]` (22); `010406` (1); `31025` (1); `173919` (1) |
    | eTic·Adım | 100.0% | 3 | `252834` (1); `1` (1); `2` (1) |
    | Ürt·Elitra | 100.0% | 5 | `H3-[7 hane]` (3); `Z[7 hane]` (2) |
    | Ürt·Zelmira | 62.5% | 5 | `[7 hane]` (4); `MS032` (1) |
    | Ürt·Brango | 100.0% | 94 | `Z[7 hane]` (44); `[7 hane]` (5); `4.` (2); `92` (1); `93` (1); `94` (1); `95` (1); `96` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 19.8% | 2 | `1` (14); `11` (2) |
    | Sip·V1 | 1.0% | 7 | `CİRO EDİLDİ` (1); `TAHSİLDE` (1); `LALE ORMAN` (1); `,` (1); `LALE ORMAN ÜRÜNLERİ` (1); `PANDORA` (1); `ERKOÇ KARAOSER SAN. TİC.LTD.ŞTİ.` (1) |
    | eTic·Adım | 100.0% | 3 | `PALMERA  ÇEKİ` (1); `ALINAN  SENET` (1); `ALINAN SENET` (1) |
    | Ürt·Brango | 3.4% | 2 | `RİTAJ DOOR DAN ALINAN` (3); `Q` (1) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 6.2% | 3 | `115.3` (3); `1234.32` (1); `5566.66` (1) |
    | Sip·V1 | 0.7% | 16 | `431492.14` (8); `9250000` (4); `1000000` (3); `2125000` (2); `7750000` (2); `581634.84` (1); `4270000` (1); `50049` (1) |
    | Topt·V8 | 48.0% | 8 | `250000` (4); `1500000` (2); `80000` (1); `1250000` (1); `2000000` (1); `300000` (1); `100000` (1); `200000` (1) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 93.8% | 22 | `5436` (31); `115.3` (14); `42424` (11); `234234` (2); `23424` (1); `32456` (1); `435345` (1); `3525` (1) |
    | Sip·V1 | 99.2% | 929 | `100000` (319); `200000` (247); `50000` (227); `150000` (201); `300000` (153); `75000` (126); `60000` (110); `250000` (104) |
    | Topt·V8 | 52.0% | 8 | `100000` (3); `50000` (2); `130000` (2); `1000000` (2); `400000` (1); `125000` (1); `110000` (1); `44000` (1) |
    | eTic·Adım | 100.0% | 2 | `41000` (2); `100000` (1) |
    | Ürt·Elitra | 100.0% | 2 | `300000` (3); `100000` (2) |
    | Ürt·Zelmira | 62.5% | 4 | `250000` (2); `725000` (1); `50000` (1); `300000` (1) |
    | Ürt·Brango | 100.0% | 32 | `1000000` (15); `5000000` (15); `7500000` (10); `6000000` (8); `4000000` (6); `8000000` (6); `2000000` (6); `1050000` (5) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 6.2% | 3 | `115.3` (3); `1234.32` (1); `41104.77` (1) |
    | Sip·V1 | 0.5% | 14 | `9250000` (4); `1000000` (3); `2125000` (2); `7750000` (2); `4270000` (1); `50049` (1); `62400` (1); `312426` (1) |
    | Topt·V8 | 48.0% | 8 | `250000` (4); `1500000` (2); `80000` (1); `1250000` (1); `2000000` (1); `300000` (1); `100000` (1); `200000` (1) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 93.8% | 23 | `5436` (31); `115.3` (13); `42424` (11); `234234` (2); `23424` (1); `32456` (1); `435345` (1); `3525` (1) |
    | Sip·V1 | 99.2% | 929 | `100000` (319); `200000` (247); `50000` (227); `150000` (201); `300000` (153); `75000` (126); `60000` (110); `250000` (104) |
    | Topt·V8 | 52.0% | 8 | `100000` (3); `50000` (2); `130000` (2); `1000000` (2); `400000` (1); `125000` (1); `110000` (1); `44000` (1) |
    | eTic·Adım | 100.0% | 2 | `41000` (2); `100000` (1) |
    | Ürt·Elitra | 100.0% | 2 | `300000` (3); `100000` (2) |
    | Ürt·Zelmira | 62.5% | 4 | `250000` (2); `725000` (1); `50000` (1); `300000` (1) |
    | Ürt·Brango | 100.0% | 32 | `1000000` (15); `5000000` (15); `7500000` (10); `6000000` (8); `4000000` (6); `8000000` (6); `2000000` (6); `1050000` (5) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 6.2% | 4 | `115.3` (2); `1234.32` (1); `41104.77` (1); `851.39` (1) |
    | Sip·V1 | 0.5% | 14 | `9250000` (4); `1000000` (3); `2125000` (2); `7750000` (2); `4270000` (1); `1825552.29` (1); `2276058.72` (1); `11395832.08` (1) |
    | Topt·V8 | 48.0% | 8 | `250000` (4); `1500000` (2); `80000` (1); `1250000` (1); `2000000` (1); `300000` (1); `100000` (1); `200000` (1) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 93.8% | 23 | `40865.67` (31); `115.3` (12); `42424` (11); `1639638` (2); `851.39` (2); `23424` (1); `227192` (1); `3047415` (1) |
    | Sip·V1 | 99.2% | 929 | `100000` (319); `200000` (247); `50000` (227); `150000` (201); `300000` (153); `75000` (126); `60000` (110); `250000` (104) |
    | Topt·V8 | 52.0% | 8 | `100000` (3); `50000` (2); `130000` (2); `1000000` (2); `400000` (1); `125000` (1); `110000` (1); `44000` (1) |
    | eTic·Adım | 100.0% | 2 | `41000` (2); `100000` (1) |
    | Ürt·Elitra | 100.0% | 2 | `300000` (3); `100000` (2) |
    | Ürt·Zelmira | 62.5% | 4 | `250000` (2); `725000` (1); `50000` (1); `300000` (1) |
    | Ürt·Brango | 100.0% | 32 | `1000000` (15); `5000000` (15); `7500000` (10); `6000000` (8); `4000000` (6); `8000000` (6); `2000000` (6); `1050000` (5) |

??? abstract "TANZIMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | min `2021-02-27T00:00:00` · max `2021-03-17T00:00:00` |
    | Sip·V1 | 100.0% | 93 | min `2023-04-12T00:00:00` · max `2025-05-23T00:00:00` |
    | Topt·V8 | 100.0% | 15 | min `2024-01-05T00:00:00` · max `2024-11-07T00:00:00` |
    | eTic·Adım | 100.0% | 2 | min `2026-01-23T00:00:00` · max `2026-06-20T00:00:00` |
    | Ürt·Elitra | 100.0% | 2 | min `2025-12-25T00:00:00` · max `2026-10-08T00:00:00` |
    | Ürt·Zelmira | 100.0% | 6 | min `2026-01-01T00:00:00` · max `2026-08-17T00:00:00` |
    | Ürt·Brango | 98.3% | 10 | min `2026-01-30T00:00:00` · max `2026-10-09T00:00:00` |

??? abstract "DEVIRTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | min `2021-02-27T00:00:00` · max `2021-03-17T00:00:00` |
    | Sip·V1 | 99.6% | 110 | min `2024-05-27T00:00:00` · max `2026-02-04T00:00:00` |
    | Topt·V8 | 92.0% | 13 | min `2024-01-05T00:00:00` · max `2024-11-07T00:00:00` |
    | eTic·Adım | 100.0% | 2 | min `2026-01-23T00:00:00` · max `2026-06-20T00:00:00` |
    | Ürt·Elitra | 100.0% | 2 | min `2025-12-25T00:00:00` · max `2026-10-08T00:00:00` |
    | Ürt·Zelmira | 62.5% | 3 | min `2026-01-01T00:00:00` · max `2026-08-17T00:00:00` |
    | Ürt·Brango | 99.2% | 10 | min `2026-01-30T00:00:00` · max `2026-10-09T00:00:00` |

??? abstract "DEVIRHESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `00002` (42); `00001` (39) |
    | Sip·V1 | 87.2% | 187 | `320.34.003` (3168); `502` (335); `321.01.010` (242); `320.06.187` (195); `329.01.027` (44); `00001` (33); `120.35.028` (29); `120.27.276` (28) |
    | Topt·V8 | 92.0% | 11 | `235` (7); `665` (3); `356` (2); `145` (2); `692` (2); `061` (2); `036` (1); `255` (1) |
    | eTic·Adım | 66.7% | 1 | `120.786.07` (2) |
    | Ürt·Elitra | 100.0% | 2 | `120.66.213` (3); `120.01.300` (2) |
    | Ürt·Zelmira | 62.5% | 3 | `320.01.010` (3); `120.13.003` (1); `320.01.099` (1) |
    | Ürt·Brango | 99.2% | 7 | `120.01.001` (69); `120.001.41` (32); `120.01.00059` (10); `120.001.01` (2); `120.001.47` (2); `120.01.007` (1); `320.04.001` (1) |

??? abstract "DEVIRHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TE*** CA*** DO***` (42); `TE*** CA*** TL***` (39) |
    | Sip·V1 | 87.2% | 186 | `AR*** PA*** A.***` (3168); `YA*** KR*** BA*** SÜ***` (335); `SÜ*** YA*** KA***` (242); `GR*** SE*** İS*** EV***` (195); `TA*** Sİ*** (S*** A.***` (44); `ME*** KA***` (32); `BU*** ÖZ*** KO*** DT***` (29); `ME*** SA*** AR***` (28) |
    | Topt·V8 | 92.0% | 11 | `ES*** MÜ*** VE*** İN***` (7); `YA*** AM*** KA*** BO***` (3); `EK*** İŞ*** MA*** ÖM***` (2); `LE*** AK***` (2); `SA*** KA*** OR*** ÜR***` (2); `Kİ*** MO*** AN*** Şİ***` (2); `ER*** AM***` (1); `FA*** ÇA*** ÖC***` (1) |
    | eTic·Adım | 66.7% | 1 | `MU*** KA*** TE***` (2) |
    | Ürt·Elitra | 100.0% | 2 | `BA*** MO*** İN*** TA***` (3); `ÖZ*** ÖZ*** KA*** Tİ***` (2) |
    | Ürt·Zelmira | 62.5% | 3 | `PE*** AM*** KA*** OL***` (3); `KA*** MO*** VE*** ZÜ***` (1); `ME*** GÜ***` (1) |
    | Ürt·Brango | 99.2% | 5 | `MR*** İT*** İH*** DI***` (101); `MU*** ÇE*** KA*** YE***` (10); `Rİ*** TL*** HE***` (3); `SO*** DO*** ÇE*** KA***` (2); `TA*** AH*** VE*** ÇE***` (1) |

??? abstract "BORCLUADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 6 | `TE*** CA*** DO***` (40); `TE*** CA*** TL***` (35); `Ke***` (4); `11***` (1); `BA*** 1***` (1) |
    | Sip·V1 | 99.7% | 1082 | `SA*** Tİ*** -*** SA***` (48); `SA*** Tİ*** -*** HA***` (47); `AY*** İN*** PA*** SA***` (47); `ME*** ÖZ*** DA*** TÜ***` (46); `ME*** SA*** AR***` (37); `ÖZ*** AK*** DT*** DO***` (33); `ÖZ*** Tİ*** -*** Sİ***` (30); `SÖ*** Tİ*** SÖ***` (30) |
    | Topt·V8 | 96.0% | 12 | `TL***` (5); `Ke***` (4); `EK*** İŞ*** MA*** ÖM***` (2); `LE*** AK***` (2); `Zİ*** VA***` (2); `Kİ*** MO*** AN*** Şİ***` (2); `YA*** AM*** KA*** BO***` (2); `ER*** AM***` (1) |
    | eTic·Adım | 66.7% | 1 | `MU*** KA*** TE***` (2) |
    | Ürt·Elitra | 100.0% | 2 | `BA*** MO*** İN*** TA***` (3); `ÖZ*** ÖZ*** KA*** Tİ***` (2) |
    | Ürt·Zelmira | 100.0% | 4 | `Ke***` (3); `PE*** AM*** KA*** OL***` (3); `KA*** MO*** VE*** ZÜ***` (1); `ME*** GÜ***` (1) |
    | Ürt·Brango | 100.0% | 8 | `MR*** İT*** İH*** DI***` (101); `MU*** ÇE*** KA*** YE***` (10); `SO*** DO*** ÇE*** KA***` (2); `Rİ*** ME*** İT*** VE***` (2); `Rİ*** ME*** İT*** Tİ***` (1); `KO*** İN*** TA*** Tİ***` (1); `mu*** gü***` (1) |

??? abstract "BANKAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 7.4% | 3 | `1` (4); `BANKA 1` (1); `11` (1) |
    | Sip·V1 | 52.2% | 61 | `010-ZİRAAT` (529); `012-HALKBANK` (465); `046-AKBANK` (232); `067-YAPIKREDİ` (199); `015-VAKIFBANK` (193); `111-QNB FİNANSBANK` (139); `062-GARANTİ` (136); `064-İŞ` (120) |
    | Topt·V8 | 100.0% | 10 | `HALKBANK` (11); `ZİRAAT BANKASI` (3); `ziraat` (2); `İŞBANKASI` (2); `HALK` (2); `KUVEYTTURK` (1); `YAPI KREDİ` (1); `ZİRAAT` (1) |
    | eTic·Adım | 33.3% | 1 | `ZİRAAT` (1) |
    | Ürt·Elitra | 100.0% | 2 | `DENİZBANK` (3); `AKBANK` (2) |
    | Ürt·Zelmira | 50.0% | 1 | `KUVEYTTÜRK` (4) |
    | Ürt·Brango | 4.2% | 4 | `TÜRKİYE FİNANS` (2); `FİNANSBANK` (1); `halkbank` (1); `TÜRKİYEFİNANS` (1) |

??? abstract "SUBESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 7.4% | 2 | `11` (3); `1` (3) |
    | Sip·V1 | 52.0% | 742 | `1260-MAMAK` (40); `6000-ADANA` (25); `0575-GEVAŞ` (22); `2331-KARAPÜRÇEK` (21); `0573-DEMİRCİ` (19); `0009-KAYAPINAR` (18); `0142-VAN` (17); `0117-AKHİSAR` (17) |
    | Topt·V8 | 64.0% | 9 | `9490` (6); `YENİ SANANYİ` (3); `ELAZIĞ` (1); `1133` (1); `1526` (1); `5304` (1); `5353` (1); `Antalya Hal şube` (1) |
    | eTic·Adım | 33.3% | 1 | `KAYSERİ` (1) |
    | Ürt·Elitra | 100.0% | 2 | `YOZGAT` (3); `TOROS` (2) |
    | Ürt·Zelmira | 50.0% | 2 | `ORGANİZE SANAYİ` (3); `OSB` (1) |
    | Ürt·Brango | 4.2% | 3 | `GAZİANTEP` (3); `KAYSERİ ERCİYES ŞUBE` (1); `kırıkhan hatay` (1) |

??? abstract "ODEMEYERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 21.0% | 3 | `1` (14); `11` (2); `123123` (1) |
    | Sip·V1 | 51.1% | 256 | `ANKARA` (265); `GAZİANTEP` (147); `İZMİR` (136); `ADANA` (120); `VAN` (69); `DİYARBAKIR` (60); `SAMSUN` (57); `K.MARAŞ` (49) |
    | eTic·Adım | 33.3% | 1 | `KAYSERİ` (1) |
    | Ürt·Elitra | 40.0% | 1 | `ADANA` (2) |
    | Ürt·Brango | 4.2% | 3 | `GAZİANTEP` (3); `KAYSERİ` (1); `kırıkhan` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `$` (43); `TL` (38) |
    | Sip·V1 | 100.0% | 2 | `TL` (4996); `$` (4) |
    | Topt·V8 | 100.0% | 1 | `TL` (25) |
    | eTic·Adım | 100.0% | 1 | `TL` (3) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (5) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (8) |
    | Ürt·Brango | 100.0% | 1 | `TL` (118) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 53.1% | 3 | `7.5176` (31); `7` (7); `7.3841` (5) |
    | Sip·V1 | 0.0% | 1 | `36.4753` (4) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.6% | 3 | `7.5176` (31); `7` (7); `7.3841` (3) |
    | Sip·V1 | 0.0% | 1 | `36.4753` (4) |
    | Ürt·Brango | 1.7% | 1 | `43.9704` (2) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 1.2% | 1 | `TL` (2) |
    | eTic·Adım | 33.3% | 1 | `TL` (1) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 25 | `10` (7); `11` (7); `12` (6); `13` (5); `14` (5); `3` (4); `2` (4); `1` (4) |
    | Sip·V1 | 99.7% | 4915 | `S18199` (3); `S18198` (3); `S18197` (3); `S18196` (3); `S18195` (3); `S19032` (3); `S19033` (3); `S19034` (3) |
    | Topt·V8 | 100.0% | 25 | `Z[7 hane]` (24); `11` (1) |
    | eTic·Adım | 100.0% | 3 | `3` (1); `1` (1); `2` (1) |
    | Ürt·Elitra | 100.0% | 5 | `ELT-013-000/01565` (1); `ELT-013-000/01566` (1); `ELT-013-000/01673` (1); `ELT-013-000/01674` (1); `ELT-013-000/01675` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `10` (6); `11` (1); `12` (1) |
    | Ürt·Brango | 100.0% | 74 | `Z[7 hane]` (71); `[7 hane]` (5); `92` (1); `93` (1); `94` (1); `95` (1); `96` (1); `97` (1) |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 3.7% | 1 | min `1` · max `1` |
    | Sip·V1 | 0.2% | 8 | min `3` · max `41` |
    | Topt·V8 | 48.0% | 4 | min `1` · max `13` |

??? abstract "DONEMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 12 | `Mart` (33); `Haziran` (6); `Nisan` (5); `Mayıs` (5); `Temmuz` (5); `Ağustos` (5); `Eylül` (4); `Ekim` (4) |
    | Sip·V1 | 97.9% | 12 | `Ağustos` (791); `Temmuz` (750); `Eylül` (727); `Haziran` (664); `Mayıs` (509); `Ekim` (505); `Kasım` (295); `Nisan` (291) |
    | Topt·V8 | 100.0% | 12 | `Ağustos` (4); `Eylül` (4); `Nisan` (3); `Mart` (2); `Mayıs` (2); `Temmuz` (2); `Kasım` (2); `Aralık` (2) |
    | eTic·Adım | 100.0% | 3 | `Mayıs` (1); `Temmuz` (1); `Ağustos` (1) |
    | Ürt·Elitra | 100.0% | 3 | `Haziran` (2); `Temmuz` (2); `Mayıs` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `Aralık` (4); `Ocak` (2); `Nisan` (1); `Şubat` (1) |
    | Ürt·Brango | 100.0% | 11 | `Ocak` (15); `Ağustos` (14); `Ekim` (14); `Aralık` (13); `Eylül` (12); `Mayıs` (11); `Kasım` (11); `Temmuz` (10) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TE*** CA*** DO***` (42); `TE*** CA*** TL***` (39) |
    | Sip·V1 | 100.0% | 684 | `KU*** BA***` (141); `VA*** DT*** Tİ*** SA***` (92); `SA*** BU*** CE***` (83); `BU*** ÖZ*** KO*** DT***` (70); `VE*** İN*** BE*** EŞ***` (65); `YÜ*** KA*** DT*** LT***` (53); `TU*** TE*** MA*** MU***` (50); `SA*** Tİ*** -*** SA***` (48) |
    | Topt·V8 | 100.0% | 13 | `ES*** MÜ*** VE*** İN***` (7); `YA*** AM*** KA*** BO***` (3); `EK*** İŞ*** MA*** ÖM***` (2); `LE*** AK***` (2); `SA*** KA*** OR*** ÜR***` (2); `Kİ*** MO*** AN*** Şİ***` (2); `ER*** AM***` (1); `FA*** ÇA*** ÖC***` (1) |
    | eTic·Adım | 100.0% | 2 | `MU*** KA*** TE***` (2); `PL*** AM***` (1) |
    | Ürt·Elitra | 100.0% | 2 | `BA*** MO*** İN*** TA***` (3); `ÖZ*** ÖZ*** KA*** Tİ***` (2) |
    | Ürt·Zelmira | 100.0% | 5 | `PE*** AM*** KA*** OL***` (3); `LA*** OR*** A.***` (2); `KA*** MO*** VE*** ZÜ***` (1); `ME*** GÜ***` (1); `TU*** YA*** Sİ*** LT***` (1) |
    | Ürt·Brango | 100.0% | 6 | `MR*** İT*** İH*** DI***` (101); `MU*** ÇE*** KA*** YE***` (10); `Rİ*** TL*** HE***` (3); `SO*** DO*** ÇE*** KA***` (2); `KO*** İN*** TA*** Tİ***` (1); `TA*** AH*** VE*** ÇE***` (1) |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `00002` (42); `00001` (39) |
    | Sip·V1 | 100.0% | 682 | `120.55.003` (141); `120.65.031` (92); `120.71.020` (83); `120.35.028` (70); `120.65.029` (65); `120.31.149` (50); `120.33.121` (48); `120.55.026` (47) |
    | Topt·V8 | 100.0% | 13 | `235` (7); `665` (3); `356` (2); `145` (2); `692` (2); `061` (2); `036` (1); `255` (1) |
    | eTic·Adım | 100.0% | 2 | `120.786.07` (2); `320.90.80` (1) |
    | Ürt·Elitra | 100.0% | 2 | `120.66.213` (3); `120.01.300` (2) |
    | Ürt·Zelmira | 100.0% | 5 | `320.01.010` (3); `320.01.001` (2); `120.13.003` (1); `320.01.099` (1); `320.99.039` (1) |
    | Ürt·Brango | 100.0% | 8 | `120.01.001` (69); `120.001.41` (32); `120.01.00059` (10); `120.001.01` (2); `120.001.47` (2); `120.01.007` (1); `120.001.166` (1); `320.04.001` (1) |

??? abstract "BANKAHESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 8.6% | 3 | `1***` (4); `11***` (2); `SJ***` (1) |
    | Sip·V1 | 51.3% | 850 | `[8 haneli numara]` (1036); `[14 haneli numara]` (527); `[7 haneli numara]` (339); `[15 haneli numara]` (205); `[9 haneli numara]` (71); `[13 haneli numara]` (68); `83***` (21); `13***` (18) |
    | Topt·V8 | 88.0% | 10 | `[8 haneli numara]` (13); `[15 haneli numara]` (3); `[12 haneli numara]` (2); `84***` (2); `[7 haneli numara]` (1); `28***` (1) |
    | eTic·Adım | 33.3% | 1 | `25***` (1) |
    | Ürt·Elitra | 40.0% | 1 | `TR***` (2) |
    | Ürt·Brango | 0.8% | 1 | `7.***` (1) |

??? abstract "DEVIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 53.8% | 1 | `1` (1141) |
    | eTic·Adım | 33.3% | 1 | `1` (1) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 29 | `2021_03` (30); `2021_06` (3); `2021_07` (3); `2021_08` (3); `2021_09` (3); `2021_10` (3); `2021_11` (3); `2021_12` (3) |
    | Sip·V1 | 97.9% | 21 | `2025_08` (791); `2025_07` (750); `2025_09` (727); `2025_06` (662); `2025_10` (505); `2025_05` (503); `2025_11` (295); `2025_04` (285) |
    | Topt·V8 | 100.0% | 12 | `2024_08` (4); `2024_09` (4); `2024_04` (3); `2024_03` (2); `2024_05` (2); `2024_07` (2); `2024_11` (2); `2024_12` (2) |
    | eTic·Adım | 100.0% | 3 | `2026_05` (1); `2026_07` (1); `2026_08` (1) |
    | Ürt·Elitra | 100.0% | 4 | `2026_07` (2); `2026_06` (1); `2027_05` (1); `2027_06` (1) |
    | Ürt·Zelmira | 100.0% | 5 | `1899_12` (3); `2027_01` (2); `2026_04` (1); `2026_12` (1); `2027_02` (1) |
    | Ürt·Brango | 100.0% | 11 | `2027_01` (15); `2026_08` (14); `2026_10` (14); `2026_12` (13); `2026_09` (12); `2026_05` (11); `2026_11` (11); `2026_07` (10) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | min `2` · max `3` |
    | Sip·V1 | 100.0% | 682 | min `2` · max `4827` |
    | Topt·V8 | 100.0% | 13 | min `15` · max `12749` |
    | eTic·Adım | 100.0% | 2 | min `4373` · max `4538` |
    | Ürt·Elitra | 100.0% | 2 | min `7018` · max `13713` |
    | Ürt·Zelmira | 100.0% | 5 | min `223` · max `411` |
    | Ürt·Brango | 100.0% | 6 | min `563` · max `3812` |

??? abstract "DEVIRHESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `3` (42); `2` (39) |
    | Sip·V1 | 84.5% | 184 | `2787` (3168); `3` (336); `2820` (242); `2776` (195); `2924` (44); `1526` (29); `1132` (28); `1087` (28) |
    | Topt·V8 | 92.0% | 11 | `80` (7); `12658` (3); `3354` (2); `131` (2); `12687` (2); `139` (2); `76` (1); `85` (1) |
    | eTic·Adım | 66.7% | 1 | `4373` (2) |
    | Ürt·Elitra | 100.0% | 2 | `13713` (3); `7018` (2) |
    | Ürt·Zelmira | 62.5% | 3 | `339` (3); `223` (1); `270` (1) |
    | Ürt·Brango | 99.2% | 5 | `648` (101); `3723` (10); `654` (3); `3547` (2); `563` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | `CK_SenetGiris` (45); `CK_CekGiris` (21); `CK_SenetCikisCH` (12); `CK_CekCikisCH` (3) |
    | Sip·V1 | 100.0% | 4 | `CK_CekGiris` (2684); `CK_SenetGiris` (2286); `CK_CekCikisCH` (17); `CK_SenetCikisCH` (13) |
    | Topt·V8 | 100.0% | 2 | `CK_CekGiris` (13); `CK_CekCikisCH` (12) |
    | eTic·Adım | 100.0% | 2 | `CK_SenetGiris` (2); `CK_CekGiris` (1) |
    | Ürt·Elitra | 100.0% | 1 | `CK_CekGiris` (5) |
    | Ürt·Zelmira | 100.0% | 3 | `CK_CekGiris` (4); `CK_CekCikisCH` (3); `CK_SenetGiris` (1) |
    | Ürt·Brango | 100.0% | 1 | `CK_CekGiris` (118) |

??? abstract "TURKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | `CK_MusteriSenedi` (45); `CK_MusteriCeki` (21); `CK_KendiSenedimiz` (12); `CK_KendiCekimiz` (3) |
    | Sip·V1 | 100.0% | 4 | `CK_MusteriCeki` (2684); `CK_MusteriSenedi` (2286); `CK_KendiCekimiz` (17); `CK_KendiSenedimiz` (13) |
    | Topt·V8 | 100.0% | 2 | `CK_MusteriCeki` (13); `CK_KendiCekimiz` (12) |
    | eTic·Adım | 100.0% | 2 | `CK_MusteriSenedi` (2); `CK_MusteriCeki` (1) |
    | Ürt·Elitra | 100.0% | 1 | `CK_MusteriCeki` (5) |
    | Ürt·Zelmira | 100.0% | 3 | `CK_MusteriCeki` (4); `CK_KendiCekimiz` (3); `CK_MusteriSenedi` (1) |
    | Ürt·Brango | 100.0% | 1 | `CK_MusteriCeki` (118) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.1% | 2 | min `267` · max `268` |
    | eTic·Adım | 33.3% | 1 | min `180` · max `180` |

??? abstract "TCNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 8.6% | 3 | `11***` (3); `1***` (3); `12***` (1) |
    | Sip·V1 | 94.4% | 1008 | `[11 haneli numara]` (2648); `[10 haneli numara]` (2292); `[12 haneli numara]` (12); `[9 haneli numara]` (10) |
    | eTic·Adım | 33.3% | 1 | `[11 haneli numara]` (1) |
    | Ürt·Elitra | 40.0% | 1 | `[11 haneli numara]` (2) |
    | Ürt·Brango | 4.2% | 3 | `[10 haneli numara]` (4); `[11 haneli numara]` (1) |

??? abstract "TMP_Serino"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 81 | `-89` (1); `-90` (1); `-91` (1); `-92` (1); `-93` (1); `-94` (1); `-95` (1); `-96` (1) |
    | Sip·V1 | 97.8% | 4712 | `-7351` (2); `-7354` (2); `-7348` (2); `-7345` (2); `-7353` (2); `-7347` (2); `-7350` (2); `-7355` (2) |
    | Topt·V8 | 100.0% | 25 | `-1019` (1); `-6` (1); `-1021` (1); `-1022` (1); `-1052` (1); `-1046` (1); `-1047` (1); `-1070` (1) |
    | eTic·Adım | 100.0% | 3 | `-1740` (1); `-28556` (1); `-28557` (1) |
    | Ürt·Elitra | 100.0% | 5 | `-79` (1); `-80` (1); `-183` (1); `-184` (1); `-185` (1) |
    | Ürt·Zelmira | 62.5% | 5 | `-1181` (1); `-1516` (1); `-4242` (1); `-4243` (1); `-4244` (1) |
    | Ürt·Brango | 100.0% | 118 | `-84` (1); `-85` (1); `-86` (1); `-87` (1); `-88` (1); `-89` (1); `-90` (1); `-91` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:19 |
| Rest·Altın | restoran | 81 | 2020-08-21 13:36:15 |
| Sip·V1 | siparis | 8.361 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:55 |
| Topt·V8 | toptan | 25 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 3 | 2026-01-05 23:58:56 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:20 |
| Ürt·Elitra | uretim | 5 | 2026-01-05 08:07:38 |
| Ürt·Zelmira | uretim | 8 | 2026-01-05 11:05:29 |
| Ürt·Brango | uretim | 118 | 2026-01-05 10:44:49 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CEKKART_del.md`</small>
