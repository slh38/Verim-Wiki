# CEKBORDRODT_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen çek bordrosu satırları arşivi. V1 16.319 (çok yoğun silme), Altın 144, V8 72.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CekBordroDT_ID` | int |  |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 2 | `CekBordro_FID` | int | ✓ | → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_ |  | **100.0** | **72.4** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 3 | `CEKNO` | varchar(10) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 4 | `ISLEMTARIHI` | datetime | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 5 | `TARIH` | datetime | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 6 | `OZELKOD` | varchar(20) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 7 | `DURUMKODU` | varchar(25) | ✓ |  |  | **98.6** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 8 | `DURUMU` | varchar(20) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 9 | `HESAPADI` | varchar(75) | ✓ |  |  | **100.0** | **99.9** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 10 | `ODEMEYERI` | varchar(20) | ✓ |  |  | 20.8 | 43.8 |  |  | · | · |  | **87.0** | · | 42.5 |
| 11 | `TUTARI` | decimal(18,6) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 12 | `PARABIRIMI` | varchar(5) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 13 | `FISNO` | varchar(20) | ✓ |  |  | **100.0** | **72.4** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 14 | `FISTURU` | varchar(30) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 15 | `DVRHESAPKODU` | varchar(20) | ✓ |  |  | **99.3** | **84.7** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 16 | `DVRHESAPADI` | varchar(75) | ✓ |  |  | **99.3** | **84.7** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 17 | `DEVIRYERI` | varchar(30) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 18 | `CekKart_FID` | int | ✓ | → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_ |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 19 | `CEKHRKNO` | int | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 20 | `DevirCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ |  | · | · |  |  | · | · |  | · | · | · |
| 21 | `DevirBankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_ |  | · | · |  |  | · | · |  | · | · | · |
| 22 | `DevirKasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ |  | · | · |  |  | · | · |  | · | · | · |
| 23 | `CanDelete` | bit | ✓ |  |  | **100.0** | **52.5** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 24 | `DevirKart_FID` | int | ✓ |  |  | **97.2** | **83.2** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 25 | `IslemKodu` | varchar(25) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 26 | `SERINO` | varchar(20) | ✓ |  |  | **100.0** | **99.8** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 27 | `TLTUTARI` | decimal(18,6) | ✓ |  |  | **100.0** | **72.3** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 28 | `TURKODU` | varchar(25) | ✓ |  |  | **100.0** | **72.4** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CekBordro_FID` → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_
- `CekKart_FID` → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_
- `DevirCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `DevirBankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_
- `DevirKasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `DevirKart_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CEKBORDRODT_DEL"] -->|CekBordro_FID| n1["CEKBORDRO"]
    n0["CEKBORDRODT_DEL"] -->|CekKart_FID| n2["CEKKART"]
    n0["CEKBORDRODT_DEL"] -->|DevirCariKart_FID| n3["CARIKART"]
    n0["CEKBORDRODT_DEL"] -->|DevirBankaKart_FID| n4["BANKAKART"]
    n0["CEKBORDRODT_DEL"] -->|DevirKasaKart_FID| n5["KASAKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_CEKBORDRODT_After_Delete](../triggerlar/TGR_CEKBORDRODT_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__CEKBORDRODT_DEL | CLUSTERED | ✓ | ✓ | CekBordroDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CekBordroDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 144 | min `1` · max `144` |
    | Sip·V1 | 100.0% | 5000 | min `1` · max `16319` |
    | Topt·V8 | 100.0% | 72 | min `1088` · max `4641` |
    | eTic·Adım | 100.0% | 3 | min `26` · max `59` |
    | Ürt·Elitra | 100.0% | 23 | min `84` · max `352` |
    | Ürt·Zelmira | 100.0% | 11 | min `683` · max `757` |
    | Ürt·Brango | 100.0% | 200 | min `626` · max `1215` |

??? abstract "CekBordro_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 61 | min `1` · max `64` |
    | Sip·V1 | 72.4% | 158 | min `0` · max `1373` |
    | Topt·V8 | 100.0% | 29 | min `5` · max `3260` |
    | eTic·Adım | 100.0% | 3 | min `25` · max `56` |
    | Ürt·Elitra | 100.0% | 12 | min `11` · max `136` |
    | Ürt·Zelmira | 100.0% | 5 | min `1` · max `31` |
    | Ürt·Brango | 100.0% | 29 | min `15` · max `222` |

??? abstract "CEKNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 74 | `1` (12); `11` (8); `426` (4); `eqwe` (4); `234656` (4); `eqwe16` (3); `431` (3); `429` (3) |
    | Sip·V1 | 100.0% | 4890 | `[7 hane]` (2495); `[8 hane]` (6); `S18277` (3); `S18751` (3); `20` (3); `GNC005` (3); `ASAASA22` (3); `S18210` (2) |
    | Topt·V8 | 100.0% | 66 | `[7 hane]` (66); `[8 hane]` (2); `Z[7 hane]` (1); `010406` (1); `173919` (1); `31025` (1) |
    | eTic·Adım | 100.0% | 3 | `[7 hane]` (1); `2` (1); `1` (1) |
    | Ürt·Elitra | 100.0% | 23 | `[7 hane]` (10); `H3-[7 hane]` (6); `Z[7 hane]` (6); `1/8` (1) |
    | Ürt·Zelmira | 100.0% | 10 | `[7 hane]` (7); `MS034` (2); `MS033` (1); `MS032` (1) |
    | Ürt·Brango | 100.0% | 155 | `[7 hane]` (83); `Z[7 hane]` (46); `4.` (2); `[8 hane]` (1); `123` (1); `122` (1); `121` (1); `120` (1) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | min `2021-02-27T00:00:00` · max `2021-03-17T00:00:00` |
    | Sip·V1 | 100.0% | 27 | min `2024-05-27T00:00:00` · max `2025-05-23T00:00:00` |
    | Topt·V8 | 100.0% | 23 | min `2024-01-05T00:00:00` · max `2024-11-07T00:00:00` |
    | eTic·Adım | 100.0% | 2 | min `2026-06-20T00:00:00` · max `2026-09-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 8 | min `2025-12-25T00:00:00` · max `2026-11-02T00:00:00` |
    | Ürt·Zelmira | 100.0% | 4 | min `2026-01-01T00:00:00` · max `2026-08-17T00:00:00` |
    | Ürt·Brango | 100.0% | 19 | min `2026-01-30T00:00:00` · max `2026-10-09T00:00:00` |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 42 | min `2004-02-04T00:00:00` · max `2022-08-15T00:00:00` |
    | Sip·V1 | 100.0% | 269 | min `2024-04-30T00:00:00` · max `2026-06-30T00:00:00` |
    | Topt·V8 | 100.0% | 49 | min `2024-02-20T00:00:00` · max `2025-01-16T00:00:00` |
    | eTic·Adım | 100.0% | 3 | min `2026-07-20T00:00:00` · max `2027-02-28T00:00:00` |
    | Ürt·Elitra | 100.0% | 17 | min `2026-05-31T00:00:00` · max `2027-06-30T00:00:00` |
    | Ürt·Zelmira | 100.0% | 10 | min `2026-04-25T00:00:00` · max `2027-02-05T00:00:00` |
    | Ürt·Brango | 100.0% | 53 | min `2026-02-06T00:00:00` · max `2027-03-13T00:00:00` |

??? abstract "DURUMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 98.6% | 9 | `Portfoyde` (81); `Tahsilde` (21); `KendiSenedimiz` (12); `TahsilEdildi` (7); `CiroEdildi` (6); `Teminatta` (5); `IadeVerildi` (4); `KendiCekimiz` (4) |
    | Sip·V1 | 100.0% | 8 | `CiroEdildi` (3837); `Portfoyde` (861); `Tahsilde` (183); `TahsilEdildi` (69); `KendiSenedimiz` (36); `IadeVerildi` (6); `Odendi` (5); `KendiCekimiz` (3) |
    | Topt·V8 | 100.0% | 4 | `CiroEdildi` (47); `Portfoyde` (14); `KendiCekimiz` (10); `IadeVerildi` (1) |
    | eTic·Adım | 100.0% | 2 | `Portfoyde` (2); `CiroEdildi` (1) |
    | Ürt·Elitra | 100.0% | 5 | `CiroEdildi` (14); `Portfoyde` (5); `Tahsilde` (2); `Odendi` (1); `TahsilEdildi` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `CiroEdildi` (6); `Portfoyde` (5) |
    | Ürt·Brango | 100.0% | 4 | `Portfoyde` (117); `CiroEdildi` (75); `Tahsilde` (5); `Teminatta` (3) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 6 | `TE*** CA*** DO***` (69); `TE*** CA*** TL***` (61); `Ke***` (8); `BA*** 1***` (3); `11***` (3) |
    | Sip·V1 | 99.9% | 696 | `KU*** BA***` (317); `SA*** BU*** CE***` (142); `VA*** DT*** Tİ*** SA***` (115); `VE*** İN*** BE*** EŞ***` (83); `SA*** Tİ*** -*** HA***` (65); `AS*** NA*** BE*** VE***` (58); `SA*** Tİ*** -*** SA***` (57); `RE*** PO***` (44) |
    | Topt·V8 | 100.0% | 31 | `EN*** AM*** GI*** İN***` (8); `YA*** YA*** VE*** YO***` (7); `TL***` (5); `Ke***` (4); `Kİ*** MO*** AN*** Şİ***` (4); `FA*** ÇA*** ÖC***` (3); `AS*** YA*** EV*** TE***` (3); `AS*** MO*** SA*** LT***` (3) |
    | eTic·Adım | 100.0% | 2 | `MU*** KA*** TE***` (2); `ÖZ*** MO*** TE*** HI***` (1) |
    | Ürt·Elitra | 100.0% | 11 | `BA*** MO*** İN*** TA***` (6); `ÖZ*** BA*** HA*** MO***` (3); `TÜ*** ŞE*** MO*** DA***` (2); `GÜ*** MO*** -*** RE***` (2); `BO*** DÖ*** MO*** TA***` (2); `Kı*** Da*** Tü*** Ma***` (2); `ÖZ*** ÖZ*** KA*** Tİ***` (2); `EL*** TL***` (1) |
    | Ürt·Zelmira | 100.0% | 7 | `PE*** AM*** KA*** OL***` (3); `UK*** HO*** CO*** /***` (2); `KA*** MO*** VE*** ZÜ***` (2); `AH*** YI***` (1); `RA*** MO*** ÇO*** GE***` (1); `Sİ*** DT*** LT***` (1); `ME*** GÜ***` (1) |
    | Ürt·Brango | 100.0% | 18 | `MR*** İT*** İH*** DI***` (101); `MU*** ÇE*** KA*** YE***` (48); `ÖZ*** ÇE*** KA*** SA***` (13); `Rİ*** TL*** HE***` (6); `TA*** AH*** VE*** ÇE***` (4); `ÖZ*** Dİ*** İN*** OT***` (4); `SO*** DO*** ÇE*** KA***` (4); `SU*** ÇE*** KA*** İN***` (4) |

??? abstract "ODEMEYERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 20.8% | 3 | `1` (23); `11` (6); `123123` (1) |
    | Sip·V1 | 43.8% | 101 | `İZMİR` (32); `GAZİANTEP` (16); `K.MARAŞ` (14); `DİYARBAKIR` (13); `ANKARA` (9); `AĞRI` (9); `BODRUM` (9); `DALAMAN` (9) |
    | Ürt·Elitra | 87.0% | 11 | `ÇANKIRI` (3); `YOZGAT` (3); `TÜRKELİ` (2); `DÜZİÇİ` (2); `SORGUN` (2); `ERZURUM` (2); `ADANA` (2); `KAYSERİ` (1) |
    | Ürt·Brango | 42.5% | 15 | `GAZİANTEP` (46); `İSTANBUL` (10); `ANKARA` (7); `YOZGAT` (4); `KAYSERİ` (3); `DİYARBAKIR` (2); `PENDİK` (2); `SARAY` (2) |

??? abstract "TUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 24 | `5436` (51); `115.3` (34); `42424` (23); `56743` (4); `4456.66` (3); `32456` (3); `23442` (3); `234234` (3) |
    | Sip·V1 | 100.0% | 848 | `100000` (442); `50000` (427); `200000` (206); `60000` (196); `150000` (182); `70000` (136); `250000` (132); `300000` (90) |
    | Topt·V8 | 100.0% | 46 | `50000` (6); `400000` (4); `250000` (4); `100000` (3); `200000` (3); `58000` (3); `130000` (2); `125000` (2) |
    | eTic·Adım | 100.0% | 2 | `41000` (2); `150000` (1) |
    | Ürt·Elitra | 100.0% | 9 | `300000` (9); `200000` (4); `500000` (2); `150000` (2); `100000` (2); `240564` (1); `400000` (1); `85000` (1) |
    | Ürt·Zelmira | 100.0% | 6 | `50000` (4); `300000` (2); `250000` (2); `125000` (1); `150000` (1); `725000` (1) |
    | Ürt·Brango | 100.0% | 49 | `1000000` (28); `5000000` (21); `500000` (12); `7500000` (10); `4000000` (9); `2000000` (9); `6000000` (8); `460000` (8) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `$` (77); `TL` (67) |
    | Sip·V1 | 100.0% | 1 | `TL` (5000) |
    | Topt·V8 | 100.0% | 1 | `TL` (72) |
    | eTic·Adım | 100.0% | 1 | `TL` (3) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (23) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (11) |
    | Ürt·Brango | 100.0% | 1 | `TL` (200) |

??? abstract "FISNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 44 | `G-SG/00002` (31); `G-SG/00001` (12); `G-SÇ-CH/00001` (11); `G-ÇG/00001` (11); `00001` (9); `00002` (7); `G-SÇ-BTA/00001` (7); `G-ÇG/00002` (7) |
    | Sip·V1 | 72.4% | 83 | `FİŞ00039` (121); `FİŞ00006` (38); `FİŞ00031` (38); `FİŞ00004` (25); `00001` (24); `FİŞ00011` (23); `FİŞ00035` (20); `FİŞ00043` (18) |
    | Topt·V8 | 100.0% | 25 | `00021` (21); `00043` (10); `00032` (4); `00001` (3); `00028` (3); `00049` (3); `00005` (2); `00014` (2) |
    | eTic·Adım | 100.0% | 3 | `FİS[7 hane]/00025` (1); `FİS[7 hane]/00002` (1); `FİS[7 hane]/00001` (1) |
    | Ürt·Elitra | 100.0% | 10 | `ELT-013-00/00027` (8); `ELT-013-00/00045` (3); `ELT-013-00/00021` (3); `00004` (2); `ELT-013-00/00001` (2); `ELT-013-00/00044` (1); `ELT-013-00/00043` (1); `ELT-013-00/00020` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `00001` (4); `00015` (3); `00005` (3); `00002` (1) |
    | Ürt·Brango | 100.0% | 19 | `FİS[7 hane]/00013` (34); `FİS[7 hane]/00011` (34); `FİS[7 hane]/00015` (28); `FİS[7 hane]/00012` (27); `FİS[7 hane]/00045` (21); `FİS[7 hane]/00014` (15); `FİS[7 hane]/00006` (10); `FİS[7 hane]/00057` (6) |

??? abstract "DVRHESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 99.3% | 4 | `00002` (53); `00001` (51); `02` (25); `1` (14) |
    | Sip·V1 | 84.7% | 222 | `320.34.003` (3261); `321.01.010` (285); `502` (202); `320.06.187` (105); `329.01.027` (44); `00001` (33); `320.34.018` (32); `120.27.136` (23) |
    | Topt·V8 | 100.0% | 19 | `541` (20); `058` (10); `235` (7); `601` (6); `692` (5); `267` (3); `627` (3); `665` (3) |
    | eTic·Adım | 100.0% | 2 | `120.786.07` (2); `120.38.004` (1) |
    | Ürt·Elitra | 100.0% | 9 | `320.38.193` (8); `120.66.213` (3); `320.38.122` (3); `1-5004` (2); `120.01.300` (2); `320.38.134` (2); `5-5646` (1); `2-5011` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `320.99.039` (6); `320.01.010` (3); `320.01.099` (1); `120.13.003` (1) |
    | Ürt·Brango | 100.0% | 21 | `120.01.001` (69); `120.001.41` (63); `320.01.003` (15); `120.01.` (11); `120.01.00059` (10); `120.001.02` (6); `320.03.001` (4); `102.11.02` (3) |

??? abstract "DVRHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 99.3% | 6 | `TE*** CA*** DO***` (52); `TE*** CA*** TL***` (48); `DO*** BA***` (25); `TL*** BA***` (14); `ME*** KA***` (3); `GÜ*** KA***` (1) |
    | Sip·V1 | 84.7% | 223 | `AR*** PA*** A.***` (3261); `SÜ*** YA*** KA***` (285); `YA*** KR*** BA*** SÜ***` (202); `GR*** SE*** İS*** EV***` (105); `TA*** Sİ*** (S*** A.***` (44); `ME*** KA***` (32); `AT*** EL***` (32); `SÖ*** Tİ*** SÖ***` (23) |
    | Topt·V8 | 100.0% | 19 | `ZE*** TA*** MO*** SA***` (20); `KM*** KA*** KA*** SA***` (10); `ES*** MÜ*** VE*** İN***` (7); `Zİ*** BA***` (6); `SA*** KA*** OR*** ÜR***` (5); `AL*** DI*** Tİ*** LT***` (3); `HA***` (3); `YA*** AM*** KA*** BO***` (3) |
    | eTic·Adım | 100.0% | 2 | `MU*** KA*** TE***` (2); `DE*** MA*** SA*** VE***` (1) |
    | Ürt·Elitra | 100.0% | 9 | `ŞA*** BE*** İS***` (8); `BA*** MO*** İN*** TA***` (3); `Çö*** Ma*** Sa*** Ti***` (3); `MU*** ÇA*** TL*** RE***` (2); `ÖZ*** ÖZ*** KA*** Tİ***` (2); `KA*** İS*** -*** İS***` (2); `EL*** TL***` (1); `Zİ*** G.***` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `TU*** YA*** Sİ*** LT***` (6); `PE*** AM*** KA*** OL***` (3); `ME*** GÜ***` (1); `KA*** MO*** VE*** ZÜ***` (1) |
    | Ürt·Brango | 100.0% | 18 | `MR*** İT*** İH*** DI***` (132); `ZI*** ME*** AŞ*** TL***` (15); `SI*** YA*** /*** ER***` (11); `MU*** ÇE*** KA*** YE***` (10); `EM*** US*** HE***` (6); `ÖZ*** BO*** HI*** İN***` (4); `Rİ*** TL*** HE***` (3); `TL*** HE***` (3) |

??? abstract "CekKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 81 | min `1` · max `81` |
    | Sip·V1 | 100.0% | 4905 | min `18` · max `15866` |
    | Topt·V8 | 100.0% | 67 | min `21080` · max `25389` |
    | eTic·Adım | 100.0% | 3 | min `15` · max `30` |
    | Ürt·Elitra | 100.0% | 23 | min `4006` · max `4134` |
    | Ürt·Zelmira | 100.0% | 11 | min `1699` · max `1748` |
    | Ürt·Brango | 100.0% | 179 | min `3124` · max `3430` |

??? abstract "CanDelete"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `1` (144) |
    | Sip·V1 | 52.5% | 1 | `1` (369) |
    | Topt·V8 | 100.0% | 1 | `1` (72) |
    | eTic·Adım | 100.0% | 1 | `1` (3) |
    | Ürt·Elitra | 100.0% | 1 | `1` (23) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (11) |
    | Ürt·Brango | 100.0% | 1 | `1` (200) |

??? abstract "DevirKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 97.2% | 3 | min `1` · max `3` |
    | Sip·V1 | 83.2% | 221 | min `1` · max `4827` |
    | Topt·V8 | 100.0% | 19 | min `7` · max `12749` |
    | eTic·Adım | 100.0% | 2 | min `4373` · max `4621` |
    | Ürt·Elitra | 100.0% | 9 | min `60` · max `13713` |
    | Ürt·Zelmira | 100.0% | 4 | min `223` · max `411` |
    | Ürt·Brango | 100.0% | 19 | min `1` · max `3843` |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 24 | `CK_SenetGiris` (45); `CK_CekGiris` (21); `CK_SenetCikisBT` (18); `CK_SenetCikisCH` (15); `CK_CekCikisCH` (7); `CK_IadeAlinanCek` (4); `CK_BankadanSenetIade` (3); `CK_CekCikisTM` (3) |
    | Sip·V1 | 100.0% | 18 | `CK_Devir` (4307); `CK_SenetGiris` (240); `CK_CekCikisCH` (169); `CK_CekGiris` (152); `CK_SenetCikisCH` (40); `CK_SenetTahsilKasa` (29); `CK_SenetTahsilBanka` (19); `CK_SenetTahsilCiro` (11) |
    | Topt·V8 | 100.0% | 4 | `CK_CekCikisCH` (57); `CK_CekGiris` (13); `CK_IadeVerilenCek` (1); `CK_IadeAlinanCek` (1) |
    | eTic·Adım | 100.0% | 2 | `CK_SenetGiris` (2); `CK_CekCikisCH` (1) |
    | Ürt·Elitra | 100.0% | 5 | `CK_CekCikisCH` (14); `CK_CekGiris` (5); `CK_CekCikisBT` (2); `CK_CekOdemeBanka` (1); `CK_SenetTahsilBanka` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `CK_CekGiris` (4); `CK_SenetCikisCH` (3); `CK_CekCikisCH` (3); `CK_SenetGiris` (1) |
    | Ürt·Brango | 100.0% | 4 | `CK_CekGiris` (117); `CK_CekCikisCH` (75); `CK_CekCikisBT` (5); `CK_CekCikisTM` (3) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 25 | `11` (14); `10` (13); `1` (12); `2` (11); `6` (8); `3` (8); `14` (8); `13` (8) |
    | Sip·V1 | 99.8% | 4854 | `S18277` (3); `S18751` (3); `11` (3); `S18210` (2); `S18211` (2); `S18212` (2); `S18213` (2); `S18214` (2) |
    | Topt·V8 | 100.0% | 60 | `Z[7 hane]` (72) |
    | eTic·Adım | 100.0% | 3 | `10` (1); `2` (1); `1` (1) |
    | Ürt·Elitra | 100.0% | 23 | `23` (1); `ELT-013-000/01675` (1); `ELT-013-000/01674` (1); `ELT-013-000/01673` (1); `9` (1); `ELT-013-000/01639` (1); `ELT-013-000/01638` (1); `ELT-013-000/01637` (1) |
    | Ürt·Zelmira | 100.0% | 5 | `10` (5); `11` (3); `12` (1); `14` (1); `13` (1) |
    | Ürt·Brango | 100.0% | 135 | `[7 hane]` (84); `Z[7 hane]` (73); `[8 hane]` (1); `123` (1); `122` (1); `121` (1); `120` (1); `119` (1) |

??? abstract "TLTUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 25 | `40865.67` (51); `115.3` (24); `42424` (23); `851.39` (10); `56743` (4); `32908.42` (3); `227192` (3); `23442` (3) |
    | Sip·V1 | 72.3% | 228 | `100000` (47); `50000` (44); `150000` (24); `200000` (23); `110000` (19); `32000` (18); `133000` (16); `500000` (16) |
    | Topt·V8 | 100.0% | 46 | `50000` (6); `400000` (4); `250000` (4); `100000` (3); `200000` (3); `58000` (3); `130000` (2); `125000` (2) |
    | eTic·Adım | 100.0% | 2 | `41000` (2); `150000` (1) |
    | Ürt·Elitra | 100.0% | 9 | `300000` (9); `200000` (4); `500000` (2); `150000` (2); `100000` (2); `240564` (1); `400000` (1); `85000` (1) |
    | Ürt·Zelmira | 100.0% | 6 | `50000` (4); `300000` (2); `250000` (2); `125000` (1); `150000` (1); `725000` (1) |
    | Ürt·Brango | 100.0% | 49 | `1000000` (28); `5000000` (21); `500000` (12); `7500000` (10); `4000000` (9); `2000000` (9); `6000000` (8); `460000` (8) |

??? abstract "TURKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | `CK_MusteriSenedi` (83); `CK_MusteriCeki` (38); `CK_KendiSenedimiz` (15); `CK_KendiCekimiz` (8) |
    | Sip·V1 | 72.4% | 4 | `CK_MusteriSenedi` (348); `CK_MusteriCeki` (340); `CK_KendiSenedimiz` (5); `CK_KendiCekimiz` (1) |
    | Topt·V8 | 100.0% | 2 | `CK_MusteriCeki` (62); `CK_KendiCekimiz` (10) |
    | eTic·Adım | 100.0% | 2 | `CK_MusteriSenedi` (2); `CK_MusteriCeki` (1) |
    | Ürt·Elitra | 100.0% | 3 | `CK_MusteriCeki` (21); `CK_KendiCekimiz` (1); `CK_MusteriSenedi` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `CK_MusteriCeki` (7); `CK_MusteriSenedi` (4) |
    | Ürt·Brango | 100.0% | 1 | `CK_MusteriCeki` (200) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:19 |
| Rest·Altın | restoran | 144 | 2020-08-21 13:36:15 |
| Sip·V1 | siparis | 16.319 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:55 |
| Topt·V8 | toptan | 72 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 3 | 2026-01-05 23:58:56 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:20 |
| Ürt·Elitra | uretim | 23 | 2026-01-05 08:07:37 |
| Ürt·Zelmira | uretim | 11 | 2026-01-05 11:05:29 |
| Ürt·Brango | uretim | 200 | 2026-01-05 10:44:49 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CEKBORDRODT_DEL.md`</small>
