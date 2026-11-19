# CEKBORDRO_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen çek bordrosu başlıkları arşivi. V1 1.373.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CekBordro_ID` | int |  |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 2 | `SERINO` | varchar(20) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 3 | `ISLEMTIPI` | varchar(25) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 4 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  | **51.6** | **77.6** |  |  | **100.0** | **100.0** |  | **72.7** | **100.0** | **95.5** |
| 5 | `TARIHI` | datetime | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 6 | `SAAT` | time | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 7 | `OZELKOD` | varchar(20) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 8 | `BELGENO` | varchar(20) | ✓ |  |  | · | 0.1 |  |  | · | · |  | · | · | · |
| 9 | `CARIDOVIZI` | varchar(5) | ✓ |  |  | **98.4** | **99.3** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 10 | `CARIKURU` | decimal(18,6) | ✓ |  |  | 48.4 | 0.4 |  |  | · | · |  | · | · | 9.1 |
| 11 | `TOPLAMTUTAR` | decimal(18,6) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 12 | `KAYITSAYISI` | smallint | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 13 | `ORTALAMAVADE` | datetime | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 14 | `BORC` | decimal(18,6) | ✓ |  |  | **68.8** | 29.2 |  |  | **50.0** | 33.3 |  | **54.5** | **50.0** | **54.5** |
| 15 | `ALACAK` | decimal(18,6) | ✓ |  |  | 31.2 | **70.8** |  |  | **50.0** | **66.7** |  | 45.5 | **50.0** | 45.5 |
| 16 | `DOVIZBORC` | decimal(18,6) | ✓ |  |  | **68.8** | 29.2 |  |  | **50.0** | 33.3 |  | **54.5** | **50.0** | **54.5** |
| 17 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |  | 31.2 | **70.8** |  |  | **50.0** | **66.7** |  | 45.5 | **50.0** | 45.5 |
| 18 | `TLBORC` | decimal(18,6) | ✓ |  |  | **68.8** | 29.2 |  |  | **50.0** | 33.3 |  | **54.5** | **50.0** | **54.5** |
| 19 | `TLALACAK` | decimal(18,6) | ✓ |  |  | 31.2 | **70.8** |  |  | **50.0** | **66.7** |  | 45.5 | **50.0** | 45.5 |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 21 | `ACIKLAMA` | varchar(100) | ✓ |  |  | · | 5.5 |  |  | · | · |  | 9.1 | · | 9.1 |
| 22 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ |  | 40.6 | 10.0 |  |  | · | · |  | 27.3 | · | 4.5 |
| 23 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  | 32.8 | 0.4 |  |  | · | · |  | · | · | · |
| 24 | `HESAPADI` | varchar(75) | ✓ |  |  | **98.4** | **99.3** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 25 | `HESAPKODU` | varchar(50) | ✓ |  |  | **98.4** | **99.3** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 26 | `ISLEMKODU` | varchar(25) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 27 | `DONEMNO` | varchar(10) | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 28 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  | · | **75.2** |  |  | · | · |  | 36.4 | · | · |
| 29 | `SATICIADI` | varchar(30) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 30 | `ONAY` | varchar(1) | ✓ |  |  | 1.6 | 1.3 |  |  | · | · |  | · | · | · |
| 31 | `KasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ |  | 6.2 | 11.7 |  |  | · | · |  | · | · | · |
| 32 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  | · | **81.8** |  |  | · | · |  | · | · | · |
| 33 | `BakiyeBorc` | decimal(18,6) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 34 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 35 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ |  | · | · |  |  | · | · |  | · | · | · |
| 36 | `FaizTarihi` | datetime | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 37 | `VadeUygula` | bit | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 38 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ |  | · | · |  |  | · | · |  | · | · | · |
| 39 | `VadeFarki` | decimal(18,6) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |
| 40 | `Upt_Flg` | smallint | ✓ |  |  | **100.0** | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 41 | `Muhasebe` | varchar(2) | ✓ |  |  | · | · |  |  | · | · |  | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CEKBORDRO_DEL"] -->|CariKart_FID| n1["CARIKART"]
    n0["CEKBORDRO_DEL"] -->|BankaKart_FID| n2["BANKAKART"]
    n0["CEKBORDRO_DEL"] -->|Plasiyer_FID| n3["PLASIYER"]
    n0["CEKBORDRO_DEL"] -->|KasaKart_FID| n4["KASAKART"]
    n0["CEKBORDRO_DEL"] -->|OzelKod_FID| n5["OZELLIST"]
    n0["CEKBORDRO_DEL"] -->|Sube_FID| n6["SUBE"]
    n0["CEKBORDRO_DEL"] -->|VFDekontisl_FID| n7["DEKONTISL"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__CEKBORDRO_DEL | CLUSTERED | ✓ | ✓ | CekBordro_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CekBordro_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 64 | min `1` · max `64` |
    | Sip·V1 | 100.0% | 1373 | min `1` · max `1373` |
    | Topt·V8 | 100.0% | 20 | min `5` · max `3260` |
    | eTic·Adım | 100.0% | 3 | min `25` · max `56` |
    | Ürt·Elitra | 100.0% | 11 | min `11` · max `136` |
    | Ürt·Zelmira | 100.0% | 4 | min `5` · max `31` |
    | Ürt·Brango | 100.0% | 22 | min `15` · max `222` |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 45 | `00001` (10); `00002` (7); `G-İAÇ/00001` (3); `G-İAÇ/00002` (2); `00003` (2); `G-KÇT/00001` (1); `G-TSİ/00002` (1); `G-BSİ/00003` (1) |
    | Sip·V1 | 100.0% | 698 | `FİŞ00001` (15); `FİŞ00002` (14); `FİŞ00005` (13); `FİŞ00004` (13); `FİŞ00003` (13); `FİŞ00006` (12); `FİŞ00007` (9); `00002` (6) |
    | Topt·V8 | 100.0% | 17 | `00001` (3); `00005` (2); `00013` (1); `00014` (1); `00026` (1); `00018` (1); `00021` (1); `00028` (1) |
    | eTic·Adım | 100.0% | 3 | `FİS[7 hane]/00025` (1); `FİS[7 hane]/00002` (1); `FİS[7 hane]/00001` (1) |
    | Ürt·Elitra | 100.0% | 9 | `00004` (2); `ELT-013-00/00045` (2); `ELT-013-00/00044` (1); `ELT-013-00/00043` (1); `ELT-013-00/00027` (1); `ELT-013-00/00021` (1); `ELT-013-00/00020` (1); `ELT-013-00/00001` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `00015` (1); `00001` (1); `00005` (1); `00002` (1) |
    | Ürt·Brango | 100.0% | 17 | `FİS[7 hane]/00015` (4); `FİS[7 hane]/00011` (3); `FİS[7 hane]/00064` (1); `FİS[7 hane]/00057` (1); `FİS[7 hane]/00056` (1); `FİS[7 hane]/00054` (1); `FİS[7 hane]/00051` (1); `FİS[7 hane]/00047` (1) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 24 | `İade Alınan Çek` (6); `Senet Çıkış (Cari Hesaba)` (5); `Çek Çıkış (Cari Hesaba)` (5); `Çek Giriş` (5); `Senet Çıkış (Banka Tahsil` (4); `Senet Giriş` (4); `Bankadan Senet İade` (3); `Çek Çıkış (Banka Teminat)` (3) |
    | Sip·V1 | 100.0% | 21 | `Çek Giriş` (545); `Senet Giriş` (380); `Kasadan Senet Tahsil` (154); `Bankadan Senet Tahsil` (65); `Çek Çıkış (Cari Hesaba)` (56); `İade Verilen Senet` (44); `Bankadan Çek Tahsil` (23); `İade Verilen Çek` (20) |
    | Topt·V8 | 100.0% | 4 | `Çek Çıkış (Cari Hesaba)` (9); `Çek Giriş` (9); `İade Verilen Çek` (1); `İade Alınan Çek` (1) |
    | eTic·Adım | 100.0% | 2 | `Senet Giriş` (2); `Çek Çıkış (Cari Hesaba)` (1) |
    | Ürt·Elitra | 100.0% | 5 | `Çek Giriş` (4); `Çek Çıkış (Cari Hesaba)` (4); `Bankadan Cek Odeme` (1); `Bankadan Senet Tahsil` (1); `Çek Çıkış (Banka Tahsil)` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `Çek Giriş` (2); `Senet Çıkış (Cari Hesaba)` (1); `Çek Çıkış (Cari Hesaba)` (1) |
    | Ürt·Brango | 100.0% | 3 | `Çek Çıkış (Cari Hesaba)` (11); `Çek Giriş` (10); `Çek Çıkış (Banka Teminat)` (1) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 51.6% | 2 | min `2` · max `3` |
    | Sip·V1 | 77.6% | 613 | min `3` · max `4827` |
    | Topt·V8 | 100.0% | 17 | min `7` · max `12749` |
    | eTic·Adım | 100.0% | 2 | min `4373` · max `4621` |
    | Ürt·Elitra | 72.7% | 6 | min `410` · max `13713` |
    | Ürt·Zelmira | 100.0% | 3 | min `270` · max `411` |
    | Ürt·Brango | 95.5% | 12 | min `529` · max `3843` |

??? abstract "TARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | min `2021-02-27T00:00:00` · max `2021-03-17T00:00:00` |
    | Sip·V1 | 100.0% | 103 | min `2024-12-31T00:00:00` · max `2025-05-23T00:00:00` |
    | Topt·V8 | 100.0% | 15 | min `2024-01-05T00:00:00` · max `2024-11-07T00:00:00` |
    | eTic·Adım | 100.0% | 2 | min `2026-06-20T00:00:00` · max `2026-09-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 7 | min `2025-12-25T00:00:00` · max `2026-11-02T00:00:00` |
    | Ürt·Zelmira | 100.0% | 3 | min `2026-02-12T00:00:00` · max `2026-08-17T00:00:00` |
    | Ürt·Brango | 100.0% | 15 | min `2026-01-30T00:00:00` · max `2026-10-09T00:00:00` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 64 | min `08:07:06` · max `11:23:56` |
    | Sip·V1 | 100.0% | 1354 | min `08:21:50` · max `19:12:38` |
    | Topt·V8 | 100.0% | 20 | min `09:48:09` · max `18:10:39` |
    | eTic·Adım | 100.0% | 3 | min `09:09:35` · max `16:21:25` |
    | Ürt·Elitra | 100.0% | 11 | min `07:31:26` · max `17:12:29` |
    | Ürt·Zelmira | 100.0% | 4 | min `12:53:40` · max `16:01:14` |
    | Ürt·Brango | 100.0% | 22 | min `09:44:51` · max `17:30:02` |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.1% | 1 | `EVRAK` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 98.4% | 2 | `TL` (32); `$` (31) |
    | Sip·V1 | 99.3% | 2 | `TL` (1359); `$` (5) |
    | Topt·V8 | 100.0% | 1 | `TL` (20) |
    | eTic·Adım | 100.0% | 1 | `TL` (3) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (11) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (4) |
    | Ürt·Brango | 100.0% | 2 | `TL` (20); `$` (2) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 48.4% | 6 | `7.5176` (14); `7` (11); `7.3841` (3); `7.8` (1); `7.6` (1); `7.3248` (1) |
    | Sip·V1 | 0.4% | 5 | `38.5799` (1); `38.0716` (1); `37.9756` (1); `37.9283` (1); `36.4753` (1) |
    | Ürt·Brango | 9.1% | 2 | `44.3232` (1); `43.9704` (1) |

??? abstract "TOPLAMTUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 23 | `115.3` (25); `42424` (8); `5436` (6); `4456.66` (3); `32456` (2); `56743` (2); `23442` (2); `169696` (1) |
    | Sip·V1 | 100.0% | 912 | `100000` (27); `1000000` (25); `500000` (23); `50000` (21); `300000` (18); `75000` (13); `250000` (12); `750000` (12) |
    | Topt·V8 | 100.0% | 16 | `400000` (3); `50000` (3); `200000` (1); `260000` (1); `500000` (1); `1929591.6` (1); `3300000` (1); `150000` (1) |
    | eTic·Adım | 100.0% | 2 | `41000` (2); `150000` (1) |
    | Ürt·Elitra | 100.0% | 8 | `300000` (3); `200000` (2); `240564` (1); `500000` (1); `2150000` (1); `800000` (1); `585000` (1); `250000` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `800000` (1); `225000` (1); `500000` (1); `50000` (1) |
    | Ürt·Brango | 100.0% | 19 | `2954000` (2); `440000` (2); `14666000` (2); `1000000` (1); `320000` (1); `59727935` (1); `12600000` (1); `78000000` (1) |

??? abstract "KAYITSAYISI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 8 | `1` (53); `2` (3); `11` (2); `7` (2); `4` (1); `5` (1); `12` (1); `31` (1) |
    | Sip·V1 | 100.0% | 58 | `1` (470); `3` (232); `2` (179); `5` (155); `4` (84); `7` (61); `6` (56); `8` (20) |
    | Topt·V8 | 100.0% | 6 | `1` (10); `2` (5); `3` (2); `20` (1); `4` (1); `10` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (3) |
    | Ürt·Elitra | 100.0% | 4 | `1` (7); `2` (2); `8` (1); `3` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `3` (3); `1` (1) |
    | Ürt·Brango | 100.0% | 14 | `2` (4); `1` (4); `4` (2); `10` (2); `21` (1); `3` (1); `6` (1); `5` (1) |

??? abstract "ORTALAMAVADE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 23 | min `2004-02-04T00:00:00` · max `2022-02-15T00:00:00` |
    | Sip·V1 | 100.0% | 291 | min `2024-09-16T00:00:00` · max `2026-03-16T00:00:00` |
    | Topt·V8 | 100.0% | 17 | min `2024-02-20T00:00:00` · max `2025-01-07T00:00:00` |
    | eTic·Adım | 100.0% | 3 | min `2026-07-20T00:00:00` · max `2027-02-28T00:00:00` |
    | Ürt·Elitra | 100.0% | 11 | min `2026-06-30T00:00:00` · max `2027-06-30T00:00:00` |
    | Ürt·Zelmira | 100.0% | 4 | min `2026-04-25T00:00:00` · max `2027-01-06T00:00:00` |
    | Ürt·Brango | 100.0% | 18 | min `2026-05-06T00:00:00` · max `2027-02-09T00:00:00` |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 68.8% | 19 | `115.3` (10); `42424` (8); `5436` (6); `4456.66` (2); `32456` (2); `56743` (2); `23442` (2); `169696` (1) |
    | Sip·V1 | 29.2% | 252 | `50000` (15); `100000` (14); `40000` (11); `34000` (8); `25000` (8); `1000000` (7); `48000` (6); `250000` (6) |
    | Topt·V8 | 50.0% | 9 | `400000` (2); `50000` (1); `500000` (1); `1929591.6` (1); `3300000` (1); `383222.3` (1); `621634` (1); `600000` (1) |
    | eTic·Adım | 33.3% | 1 | `150000` (1) |
    | Ürt·Elitra | 54.5% | 6 | `500000` (1); `2150000` (1); `800000` (1); `200000` (1); `585000` (1); `250000` (1) |
    | Ürt·Zelmira | 50.0% | 2 | `225000` (1); `500000` (1) |
    | Ürt·Brango | 54.5% | 11 | `2954000` (2); `1000000` (1); `320000` (1); `440000` (1); `12600000` (1); `5470700` (1); `14666000` (1); `12175000` (1) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 31.2% | 6 | `115.3` (15); `490088` (1); `985162` (1); `220064` (1); `4456.66` (1); `168516` (1) |
    | Sip·V1 | 70.8% | 731 | `500000` (19); `1000000` (18); `300000` (16); `100000` (13); `750000` (11); `600000` (11); `75000` (8); `150000` (8) |
    | Topt·V8 | 50.0% | 9 | `50000` (2); `400000` (1); `200000` (1); `260000` (1); `150000` (1); `110000` (1); `2000000` (1); `44000` (1) |
    | eTic·Adım | 66.7% | 1 | `41000` (2) |
    | Ürt·Elitra | 45.5% | 3 | `300000` (3); `240564` (1); `200000` (1) |
    | Ürt·Zelmira | 50.0% | 2 | `800000` (1); `50000` (1) |
    | Ürt·Brango | 45.5% | 10 | `440000` (1); `59727935` (1); `78000000` (1); `14666000` (1); `50000000` (1); `84455000` (1); `67445000` (1); `69000000` (1) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 68.8% | 20 | `115.3` (10); `42424` (8); `5436` (5); `4456.66` (2); `32456` (2); `56743` (2); `23442` (2); `40865.67` (1) |
    | Sip·V1 | 29.2% | 252 | `50000` (15); `100000` (14); `40000` (11); `34000` (8); `25000` (8); `1000000` (7); `48000` (6); `250000` (6) |
    | Topt·V8 | 50.0% | 9 | `400000` (2); `50000` (1); `500000` (1); `1929591.6` (1); `3300000` (1); `383222.3` (1); `621634` (1); `600000` (1) |
    | eTic·Adım | 33.3% | 1 | `150000` (1) |
    | Ürt·Elitra | 54.5% | 6 | `500000` (1); `2150000` (1); `800000` (1); `200000` (1); `585000` (1); `250000` (1) |
    | Ürt·Zelmira | 50.0% | 2 | `225000` (1); `500000` (1) |
    | Ürt·Brango | 54.5% | 11 | `2954000` (2); `1000000` (1); `320000` (1); `440000` (1); `12600000` (1); `123427.46` (1); `14666000` (1); `12175000` (1) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 31.2% | 8 | `115.3` (12); `16.47` (2); `490088` (1); `985162` (1); `220064` (1); `851.39` (1); `4456.66` (1); `168516` (1) |
    | Sip·V1 | 70.8% | 731 | `500000` (19); `1000000` (18); `300000` (16); `100000` (13); `750000` (11); `600000` (11); `75000` (8); `150000` (8) |
    | Topt·V8 | 50.0% | 9 | `50000` (2); `400000` (1); `200000` (1); `260000` (1); `150000` (1); `110000` (1); `2000000` (1); `44000` (1) |
    | eTic·Adım | 66.7% | 1 | `41000` (2) |
    | Ürt·Elitra | 45.5% | 3 | `300000` (3); `240564` (1); `200000` (1) |
    | Ürt·Zelmira | 50.0% | 2 | `800000` (1); `50000` (1) |
    | Ürt·Brango | 45.5% | 10 | `440000` (1); `59727935` (1); `78000000` (1); `333542.56` (1); `50000000` (1); `84455000` (1); `67445000` (1); `69000000` (1) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 68.8% | 24 | `42424` (7); `40865.67` (6); `115.3` (5); `866.78` (2); `227192` (2); `56743` (2); `807.1` (2); `23442` (2) |
    | Sip·V1 | 29.2% | 252 | `50000` (15); `100000` (14); `40000` (11); `34000` (8); `25000` (8); `1000000` (7); `48000` (6); `250000` (6) |
    | Topt·V8 | 50.0% | 9 | `400000` (2); `50000` (1); `500000` (1); `1929591.6` (1); `3300000` (1); `383222.3` (1); `621634` (1); `600000` (1) |
    | eTic·Adım | 33.3% | 1 | `150000` (1) |
    | Ürt·Elitra | 54.5% | 6 | `500000` (1); `2150000` (1); `800000` (1); `200000` (1); `585000` (1); `250000` (1) |
    | Ürt·Zelmira | 50.0% | 2 | `225000` (1); `500000` (1) |
    | Ürt·Brango | 54.5% | 11 | `2954000` (2); `1000000` (1); `320000` (1); `440000` (1); `12600000` (1); `5470700` (1); `14666000` (1); `12175000` (1) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 31.2% | 9 | `115.3` (10); `866.78` (2); `851.39` (2); `490088` (1); `807.1` (1); `6896134` (1); `220064` (1); `32908.42` (1) |
    | Sip·V1 | 70.8% | 731 | `500000` (19); `1000000` (18); `300000` (16); `100000` (13); `750000` (11); `600000` (11); `75000` (8); `150000` (8) |
    | Topt·V8 | 50.0% | 9 | `50000` (2); `400000` (1); `200000` (1); `260000` (1); `150000` (1); `110000` (1); `2000000` (1); `44000` (1) |
    | eTic·Adım | 66.7% | 1 | `41000` (2) |
    | Ürt·Elitra | 45.5% | 3 | `300000` (3); `240564` (1); `200000` (1) |
    | Ürt·Zelmira | 50.0% | 2 | `800000` (1); `50000` (1) |
    | Ürt·Brango | 45.5% | 10 | `440000` (1); `59727935` (1); `78000000` (1); `14666000` (1); `50000000` (1); `84455000` (1); `67445000` (1); `69000000` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TL` (34); `$` (30) |
    | Sip·V1 | 100.0% | 2 | `TL` (1368); `$` (5) |
    | Topt·V8 | 100.0% | 1 | `TL` (20) |
    | eTic·Adım | 100.0% | 1 | `TL` (3) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (11) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (4) |
    | Ürt·Brango | 100.0% | 1 | `TL` (22) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 5.5% | 57 | `SÜSLER BAĞLANTI EVRAKI` (8); `İKRA METAL` (4); `İPLİKÇİ MEVLÜT` (3); `DEHA MALZEME` (3); `EFE BAŞLIK` (3); `EMAN MOBİLYA` (2); `GİZ GRUP` (2); `ERPOLAT NAKLİYET` (1) |
    | Ürt·Elitra | 9.1% | 1 | `G.R. 20.07.26 vadeli metin abiye verildi` (1) |
    | Ürt·Brango | 9.1% | 2 | `BALCIOĞLU NA VERİLEN` (1); `RİTAJ DOOR DAN ALINAN` (1) |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 40.6% | 2 | min `1` · max `2` |
    | Sip·V1 | 10.0% | 11 | min `2` · max `41` |
    | Ürt·Elitra | 27.3% | 3 | min `60` · max `70` |
    | Ürt·Brango | 4.5% | 1 | min `118` · max `118` |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 32.8% | 3 | `7.5176` (15); `7.3841` (5); `7` (1) |
    | Sip·V1 | 0.4% | 5 | `38.5799` (1); `38.0716` (1); `37.9756` (1); `37.9283` (1); `36.4753` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 98.4% | 6 | `TE*** CA*** TL***` (17); `TE*** CA*** DO***` (16); `DO*** BA***` (15); `TL*** BA***` (11); `ME*** KA***` (3); `GÜ*** KA***` (1) |
    | Sip·V1 | 99.3% | 625 | `ME*** KA***` (162); `YA*** KR*** BA*** SÜ***` (77); `SÜ*** YA*** KA***` (27); `AR*** PA*** A.***` (22); `Fİ*** SÜ*** A.***` (14); `KU*** BA***` (11); `TU*** TE*** MA*** MU***` (9); `SA*** Tİ*** -*** HA***` (8) |
    | Topt·V8 | 100.0% | 17 | `AL*** DI*** Tİ*** LT***` (2); `HA***` (2); `ES*** MÜ*** VE*** İN***` (2); `YB*** AM*** LT***` (1); `ER*** AM***` (1); `FA*** ÇA*** ÖC***` (1); `EK*** İŞ*** MA*** ÖM***` (1); `LE*** AK***` (1) |
    | eTic·Adım | 100.0% | 2 | `MU*** KA*** TE***` (2); `DE*** MA*** SA*** VE***` (1) |
    | Ürt·Elitra | 100.0% | 9 | `BA*** MO*** İN*** TA***` (3); `EL*** TL***` (1); `Zİ*** G.***` (1); `ŞA*** BE*** İS***` (1); `Çö*** Ma*** Sa*** Ti***` (1); `GÖ*** İH*** MA*** GI***` (1); `MU*** ÇA*** TL*** RE***` (1); `ÖZ*** ÖZ*** KA*** Tİ***` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `TU*** YA*** Sİ*** LT***` (2); `PE*** AM*** KA*** OL***` (1); `ME*** GÜ***` (1) |
    | Ürt·Brango | 100.0% | 13 | `MR*** İT*** İH*** DI***` (10); `BA*** HI*** SA*** Tİ***` (1); `ÜÇ*** OF*** MA***` (1); `FO*** İN*** ÇE*** KA***` (1); `TA*** AH*** VE*** ÇE***` (1); `TE*** HE***` (1); `EM*** US*** HE***` (1); `MK*** KI*** İN*** MÜ***` (1) |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 98.4% | 4 | `00001` (20); `00002` (17); `02` (15); `1` (11) |
    | Sip·V1 | 99.3% | 626 | `00001` (161); `502` (77); `321.01.010` (27); `320.34.003` (22); `504` (14); `120.55.003` (11); `120.31.149` (9); `120.55.026` (8) |
    | Topt·V8 | 100.0% | 17 | `267` (2); `627` (2); `235` (2); `602` (1); `036` (1); `255` (1); `356` (1); `145` (1) |
    | eTic·Adım | 100.0% | 2 | `120.786.07` (2); `120.38.004` (1) |
    | Ürt·Elitra | 100.0% | 9 | `120.66.213` (3); `5-5646` (1); `2-5011` (1); `320.38.193` (1); `320.38.122` (1); `320.38.403` (1); `1-5004` (1); `120.01.300` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `320.99.039` (2); `320.01.010` (1); `320.01.099` (1) |
    | Ürt·Brango | 100.0% | 14 | `120.001.41` (7); `120.01.001` (3); `320.02.110` (1); `320.08.004` (1); `320.02.122` (1); `320.04.001` (1); `102.11.02` (1); `120.001.02` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 24 | `CK_IadeAlinanCek` (6); `CK_SenetCikisCH` (5); `CK_CekCikisCH` (5); `CK_CekGiris` (5); `CK_SenetCikisBT` (4); `CK_SenetGiris` (4); `CK_BankadanSenetIade` (3); `CK_CekCikisTM` (3) |
    | Sip·V1 | 100.0% | 21 | `CK_CekGiris` (545); `CK_SenetGiris` (380); `CK_SenetTahsilKasa` (154); `CK_SenetTahsilBanka` (65); `CK_CekCikisCH` (56); `CK_IadeVerilenSenet` (44); `CK_CekTahsilBanka` (23); `CK_IadeVerilenCek` (20) |
    | Topt·V8 | 100.0% | 4 | `CK_CekCikisCH` (9); `CK_CekGiris` (9); `CK_IadeVerilenCek` (1); `CK_IadeAlinanCek` (1) |
    | eTic·Adım | 100.0% | 2 | `CK_SenetGiris` (2); `CK_CekCikisCH` (1) |
    | Ürt·Elitra | 100.0% | 5 | `CK_CekGiris` (4); `CK_CekCikisCH` (4); `CK_CekOdemeBanka` (1); `CK_SenetTahsilBanka` (1); `CK_CekCikisBT` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `CK_CekGiris` (2); `CK_SenetCikisCH` (1); `CK_CekCikisCH` (1) |
    | Ürt·Brango | 100.0% | 3 | `CK_CekCikisCH` (11); `CK_CekGiris` (10); `CK_CekCikisTM` (1) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `2021_03` (55); `2021_02` (9) |
    | Sip·V1 | 100.0% | 6 | `2025_01` (367); `2025_02` (310); `2025_03` (305); `2025_04` (290); `2025_05` (99); `2024_12` (2) |
    | Topt·V8 | 100.0% | 7 | `2024_01` (7); `2024_09` (4); `2024_02` (3); `2024_03` (2); `2024_06` (2); `2024_04` (1); `2024_11` (1) |
    | eTic·Adım | 100.0% | 2 | `2026_06` (2); `2026_09` (1) |
    | Ürt·Elitra | 100.0% | 7 | `2026_10` (3); `2026_07` (3); `2026_11` (1); `2026_09` (1); `2026_05` (1); `2025_12` (1); `2026_01` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `2026_04` (2); `2026_08` (1); `2026_02` (1) |
    | Ürt·Brango | 100.0% | 8 | `2026_02` (9); `2026_09` (3); `2026_03` (3); `2026_08` (2); `2026_05` (2); `2026_10` (1); `2026_07` (1); `2026_01` (1) |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 75.2% | 26 | min `1` · max `31` |
    | Ürt·Elitra | 36.4% | 2 | min `2` · max `5` |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 1.6% | 1 | `+` (1) |
    | Sip·V1 | 1.3% | 1 | `+` (18) |

??? abstract "KasaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 6.2% | 2 | min `1` · max `2` |
    | Sip·V1 | 11.7% | 1 | min `1` · max `1` |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 81.8% | 4 | min `115` · max `2422` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `1` (64) |
    | Sip·V1 | 100.0% | 1 | `1` (1373) |
    | Topt·V8 | 100.0% | 1 | `1` (20) |
    | eTic·Adım | 100.0% | 1 | `1` (3) |
    | Ürt·Elitra | 100.0% | 1 | `1` (11) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (4) |
    | Ürt·Brango | 100.0% | 1 | `1` (22) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:47:07 |
| Rest·Altın | restoran | 64 | 2020-08-21 13:36:15 |
| Sip·V1 | siparis | 1.373 | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:08:42 |
| Topt·V8 | toptan | 20 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 3 | 2026-01-25 22:04:28 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:57:42 |
| Ürt·Elitra | uretim | 11 | 2026-02-19 09:13:19 |
| Ürt·Zelmira | uretim | 4 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 22 | 2026-01-13 10:29:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CEKBORDRO_DEL.md`</small>
