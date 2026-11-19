# BANKAISLEM_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen banka işlemlerinin arşivi (TGR_BANKAISLEM_After_Delete). V2 993, V1 315, V21 245.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BankaIslem_ID` | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | 22.2 | **86.0** | 19.4 | **100.0** |  | 3.2 | 3.2 | · | 3.2 | · | 17.6 |
| 4 | `KasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | 32.5 | · | 0.3 | · |  | · | · | · | 7.4 | · | 2.0 |
| 5 | `KarsiBankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_ | · | · | 0.6 | · |  | · | · | · | **50.5** | · | 23.5 |
| 6 | `KarsiBankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(SQL kodundan)_ | · | · | 0.6 | · |  | · | · | · | **50.5** | · | 23.5 |
| 7 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **67.5** | **100.0** | **62.2** | **100.0** |  | **98.4** | **100.0** | **100.0** | 30.5 | **100.0** | **51.0** |
| 8 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | 17.1 | **84.2** | 34.3 | **99.1** |  | 7.9 | 3.2 | · | · | · | · |
| 9 | `KasaIslem_FID` | int | ✓ | → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_ | 32.5 | · | 0.3 | · |  | · | · | · | 7.4 | · | 2.0 |
| 10 | `CekKart_FID` | int | ✓ | → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 11 | `BANKAHESAPNO` | varchar(20) | ✓ |  | **100.0** | **96.5** | **100.0** | **100.0** |  | **98.4** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 12 | `BANKAHESAPADI` | varchar(50) | ✓ |  | **100.0** | **96.5** | **100.0** | **100.0** |  | **98.4** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 13 | `CARIHESAPNO` | varchar(20) | ✓ |  | **67.5** | **100.0** | **62.9** | **100.0** |  | **98.4** | **100.0** | **100.0** | **81.1** | **100.0** | **74.5** |
| 14 | `ISLEMTIPI` | varchar(25) | ✓ |  | **65.9** | **100.0** | 39.4 | **100.0** |  | **98.4** | **96.8** | **100.0** | **78.9** | **100.0** | **64.7** |
| 15 | `TARIH` | datetime | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 16 | `SAAT` | time | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** |  | **98.4** | **100.0** | **100.0** | **100.0** | **100.0** | **78.4** |
| 17 | `OZELKOD` | varchar(20) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 18 | `BELGENO` | varchar(20) | ✓ |  | 22.2 | **86.0** | 21.0 | **100.0** |  | 3.2 | · | · | · | · | · |
| 19 | `ACIKLAMA` | varchar(100) | ✓ |  | 26.6 | **86.0** | **92.7** | **100.0** |  | 25.4 | **96.8** | · | 18.9 | · | **79.4** |
| 20 | `BORC` | decimal(18,6) | ✓ |  | **94.0** | **93.0** | **70.2** | **100.0** |  | **65.1** | **51.6** | **100.0** | 33.7 | **50.0** | 43.1 |
| 21 | `ALACAK` | decimal(18,6) | ✓ |  | 6.0 | 7.0 | 26.0 | · |  | 34.9 | 48.4 | · | **60.0** | **50.0** | **56.9** |
| 22 | `TLBORC` | decimal(18,6) | ✓ |  | **94.0** | **93.0** | **70.2** | **100.0** |  | **65.1** | **51.6** | **100.0** | 33.7 | **50.0** | 43.1 |
| 23 | `TLALACAK` | decimal(18,6) | ✓ |  | 6.0 | 7.0 | 25.7 | · |  | 34.9 | 48.4 | · | **58.9** | **50.0** | **56.9** |
| 24 | `DOVIZBORC` | decimal(18,6) | ✓ |  | **94.0** | **93.0** | **70.2** | **100.0** |  | **65.1** | **51.6** | **100.0** | 33.7 | **50.0** | 43.1 |
| 25 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | 6.0 | 7.0 | 25.7 | · |  | 33.3 | 48.4 | · | **58.9** | **50.0** | **56.9** |
| 26 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** | **100.0** | **95.6** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 27 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · | · | 0.3 | · |  | 6.3 | · | · | 14.7 | · | 21.6 |
| 28 | `CARIKURU` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | · | · | 14.7 | · | 14.7 |
| 29 | `CARIDOVIZI` | varchar(5) | ✓ |  | **67.5** | **100.0** | **62.5** | **100.0** |  | **98.4** | **100.0** | **100.0** | **81.1** | **100.0** | **74.5** |
| 30 | `SERINO` | varchar(20) | ✓ |  | **100.0** | **100.0** | **67.3** | **100.0** |  | **98.4** | **100.0** | **100.0** | **76.8** | **100.0** | **88.2** |
| 31 | `MASRAF` | decimal(18,6) | ✓ |  | · | · | 0.3 | · |  | · | · | · | · | · | · |
| 32 | `POSORANI` | decimal(18,6) | ✓ |  | · | · | 0.3 | · |  | · | · | · | · | · | · |
| 33 | `CARIHESAPADI` | varchar(75) | ✓ |  | **67.5** | **100.0** | **62.9** | **100.0** |  | **98.4** | **100.0** | **100.0** | **81.1** | **100.0** | **74.5** |
| 34 | `IslemKodu` | varchar(25) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 35 | `DONEMNO` | varchar(10) | ✓ |  | **100.0** | **100.0** | **99.7** | **100.0** |  | **98.4** | **100.0** | **100.0** | **98.9** | **100.0** | **100.0** |
| 36 | `SATICIADI` | varchar(30) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 37 | `ONAY` | varchar(1) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 38 | `TMP_Virman` | int | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 39 | `CekBordroDT_FID` | int | ✓ | → [CEKBORDRODT](../tablolar/CEKBORDRODT.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 40 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | 13.3 | 0.2 |  | · | 3.2 | · | · | · | 17.6 |
| 41 | `TURU` | varchar(25) | ✓ |  | · | · | 32.4 | · |  | · | · | · | · | · | · |
| 42 | `BakiyeBorc` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 43 | `BakiyeAlacak` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 44 | `Muhasebe` | varchar(2) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 45 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | **65.5** | **50.9** | 13.3 | **80.8** |  | 3.2 | · | **100.0** | · | · | · |
| 46 | `CekBordro_FID` | int | ✓ | → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_ | · | · | 0.3 | · |  | · | · | · | 2.1 | · | · |
| 47 | `FaizTarihi` | datetime | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 48 | `VadeUygula` | bit | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 49 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 50 | `VadeFarki` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 51 | `Upt_Flg` | smallint | ✓ |  | **97.2** | **100.0** | **100.0** | **100.0** |  | **98.4** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 52 | `WebOdeme_FID` | int | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 53 | `IslemHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 54 | `Fatura_UUID` | varchar(36) | ✓ |  | 4.4 | 1.8 | · | · |  | · | · | · | · | – | 1.0 |
| 55 | `BankaIslem_UUID` | varchar(36) | ✓ |  | 10.3 | 1.8 | · | · |  | · | 16.1 | **100.0** | 22.1 | – | 3.9 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `KarsiBankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_
- `KarsiBankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `KasaIslem_FID` → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_
- `CekKart_FID` → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_
- `CekBordroDT_FID` → [CEKBORDRODT](../tablolar/CEKBORDRODT.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `CekBordro_FID` → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `WebOdeme_FID` → ❓ _hedef bulunamadı_
- `IslemHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BANKAISLEM_DEL"] -->|BankaKart_FID| n1["BANKAKART"]
    n0["BANKAISLEM_DEL"] -->|Fatura_FID| n2["FATURA"]
    n0["BANKAISLEM_DEL"] -->|KasaKart_FID| n3["KASAKART"]
    n0["BANKAISLEM_DEL"] -->|KarsiBankaKart_FID| n1["BANKAKART"]
    n0["BANKAISLEM_DEL"] -->|KarsiBankaIslem_FID| n4["BANKAISLEM"]
    n0["BANKAISLEM_DEL"] -->|CariKart_FID| n5["CARIKART"]
    n0["BANKAISLEM_DEL"] -->|Plasiyer_FID| n6["PLASIYER"]
    n0["BANKAISLEM_DEL"] -->|KasaIslem_FID| n7["KASAISLEM"]
    n0["BANKAISLEM_DEL"] -->|CekKart_FID| n8["CEKKART"]
    n0["BANKAISLEM_DEL"] -->|CekBordroDT_FID| n9["CEKBORDRODT"]
    n0["BANKAISLEM_DEL"] -->|OzelKod_FID| n10["OZELLIST"]
    n0["BANKAISLEM_DEL"] -->|Sube_FID| n11["SUBE"]
    n0["BANKAISLEM_DEL"] -->|CekBordro_FID| n12["CEKBORDRO"]
    n0["BANKAISLEM_DEL"] -->|VFDekontisl_FID| n13["DEKONTISL"]
    n0["BANKAISLEM_DEL"] -->|IslemHesapPlani_FID| n14["HESAPPLANI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__BANKAISLEM_DEL | CLUSTERED | ✓ | ✓ | BankaIslem_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BankaIslem_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 252 | min `29` · max `18495` |
    | Rest·Altın | 100.0% | 57 | min `1` · max `150052` |
    | Sip·V1 | 100.0% | 315 | min `1942` · max `67021` |
    | Rest·V2 | 100.0% | 993 | min `42359` · max `207007` |
    | Topt·V8 | 100.0% | 63 | min `4` · max `3565` |
    | eTic·Adım | 100.0% | 31 | min `14` · max `1478` |
    | eTic·DBMob | 100.0% | 2 | min `2080` · max `2113` |
    | Ürt·Elitra | 100.0% | 95 | min `100` · max `3952` |
    | Ürt·Zelmira | 100.0% | 2 | min `1155` · max `1289` |
    | Ürt·Brango | 100.0% | 102 | min `122` · max `5131` |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 13 | min `1` · max `1030` |
    | Rest·Altın | 100.0% | 4 | min `-1` · max `3` |
    | Sip·V1 | 100.0% | 17 | min `2` · max `37` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Topt·V8 | 100.0% | 8 | min `1` · max `12` |
    | eTic·Adım | 100.0% | 3 | min `1` · max `7` |
    | eTic·DBMob | 100.0% | 1 | min `5` · max `5` |
    | Ürt·Elitra | 100.0% | 23 | min `2` · max `93` |
    | Ürt·Zelmira | 100.0% | 1 | min `3` · max `3` |
    | Ürt·Brango | 100.0% | 20 | min `1` · max `124` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 22.2% | 51 | min `35` · max `79750` |
    | Rest·Altın | 86.0% | 42 | min `21` · max `207374` |
    | Sip·V1 | 19.4% | 60 | min `10895` · max `13156` |
    | Rest·V2 | 100.0% | 914 | min `49723` · max `227911` |
    | Topt·V8 | 3.2% | 2 | min `8697` · max `8703` |
    | eTic·Adım | 3.2% | 1 | min `18205` · max `18205` |
    | Ürt·Elitra | 3.2% | 3 | min `2514` · max `3926` |
    | Ürt·Brango | 17.6% | 18 | min `136` · max `6371` |

??? abstract "KasaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 32.5% | 4 | min `1` · max `4` |
    | Sip·V1 | 0.3% | 1 | min `3` · max `3` |
    | Ürt·Elitra | 7.4% | 2 | min `1` · max `3` |
    | Ürt·Brango | 2.0% | 2 | min `2` · max `3` |

??? abstract "KarsiBankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.6% | 2 | min `7` · max `12` |
    | Ürt·Elitra | 50.5% | 17 | min `2` · max `93` |
    | Ürt·Brango | 23.5% | 12 | min `1` · max `107` |

??? abstract "KarsiBankaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.6% | 2 | min `27697` · max `27698` |
    | Ürt·Elitra | 50.5% | 48 | min `215` · max `3396` |
    | Ürt·Brango | 23.5% | 24 | min `122` · max `3320` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 67.5% | 126 | min `202` · max `833527` |
    | Rest·Altın | 100.0% | 3 | min `1` · max `23` |
    | Sip·V1 | 62.2% | 74 | min `2` · max `4822` |
    | Rest·V2 | 100.0% | 1 | min `20` · max `20` |
    | Topt·V8 | 98.4% | 37 | min `58` · max `14856` |
    | eTic·Adım | 100.0% | 27 | min `7` · max `5064` |
    | eTic·DBMob | 100.0% | 2 | min `1816` · max `66497` |
    | Ürt·Elitra | 30.5% | 22 | min `1` · max `13831` |
    | Ürt·Zelmira | 100.0% | 2 | min `467` · max `3570` |
    | Ürt·Brango | 51.0% | 26 | min `564` · max `3845` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 17.1% | 7 | min `8` · max `4061` |
    | Rest·Altın | 84.2% | 4 | min `1` · max `13` |
    | Sip·V1 | 34.3% | 6 | min `1` · max `30` |
    | Rest·V2 | 99.1% | 2 | min `3` · max `5` |
    | Topt·V8 | 7.9% | 2 | min `1` · max `2` |
    | eTic·Adım | 3.2% | 1 | min `-1` · max `-1` |

??? abstract "KasaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 32.5% | 82 | min `82` · max `6645` |
    | Sip·V1 | 0.3% | 1 | min `1767` · max `1767` |
    | Ürt·Elitra | 7.4% | 7 | min `203` · max `872` |
    | Ürt·Brango | 2.0% | 2 | min `499` · max `945` |

??? abstract "BANKAHESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 13 | `00***` (81); `61***` (80); `1***` (42); `3***` (24); `2***` (8); `4***` (6); `6***` (5); `12***` (2) |
    | Rest·Altın | 96.5% | 5 | `01***` (38); `1***` (7); `02***` (5); `03***` (4); `00***` (1) |
    | Sip·V1 | 100.0% | 17 | `50***` (295); `90***` (16); `51***` (2); `70***` (1); `80***` (1) |
    | Rest·V2 | 100.0% | 2 | `02***` (947); `0***` (46) |
    | Topt·V8 | 98.4% | 8 | `[12 haneli numara]` (46); `[15 haneli numara]` (8); `[14 haneli numara]` (4); `[8 haneli numara]` (3); `[9 haneli numara]` (1) |
    | eTic·Adım | 100.0% | 5 | `02***` (17); `01***` (9); `10***` (3); `07***` (1); `09***` (1) |
    | eTic·DBMob | 100.0% | 1 | `5***` (2) |
    | Ürt·Elitra | 100.0% | 23 | `1-***` (42); `5-***` (17); `4-***` (15); `6-***` (12); `2-***` (9) |
    | Ürt·Zelmira | 100.0% | 1 | `10***` (2) |
    | Ürt·Brango | 100.0% | 20 | `10***` (102) |

??? abstract "BANKAHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 14 | `İŞ*** BA*** TL***` (80); `PA*** ME***` (57); `Ga*** Ba*** PO***` (42); `PA*** YA***` (24); `Fi*** Ba*** PO***` (17); `Ak*** PO***` (8); `QN*** PO***` (7); `İş*** Ba*** PO***` (6) |
    | Rest·Altın | 96.5% | 3 | `KR*** KA***` (46); `SE*** PO***` (5); `YE*** KA***` (4) |
    | Sip·V1 | 100.0% | 18 | `YA*** KR*** BA*** SÜ***` (82); `TÜ*** İŞ*** BA*** SÜ***` (74); `Fİ*** SÜ*** A.***` (42); `HA*** SÜ*** A.***` (42); `AK*** SÜ*** A.***` (22); `Fİ*** PO*** HE***` (19); `Zİ*** SÜ*** A.***` (8); `GA*** BA*** SÜ*** A.***` (5) |
    | Rest·V2 | 100.0% | 2 | `SE*** PO***` (947); `KR*** KA***` (46) |
    | Topt·V8 | 98.4% | 9 | `Zİ*** VA***` (45); `HA***` (4); `KU***` (4); `Zİ*** ST***` (3); `HA*** TL***` (2); `TL***` (1); `zi*** eu***` (1); `el*** ta***` (1) |
    | eTic·Adım | 100.0% | 7 | `İŞ*** BA***` (10); `İŞ*** BA*** HE***` (7); `İŞ*** BA*** OS*** ŞU***` (7); `Fİ*** 10***` (3); `İŞ*** BA*** 63***` (2); `Fİ*** 10*** KR*** KA***` (1); `İŞ*** BA*** KR*** KA***` (1) |
    | eTic·DBMob | 100.0% | 1 | `GA*** BA***` (2) |
    | Ürt·Elitra | 100.0% | 13 | `MU*** ÇA*** TL*** RE***` (36); `MU*** ÇA*** TL*** (M***` (12); `MU*** ÇA*** TL***` (11); `Zİ*** G.***` (9); `EL*** TL***` (7); `EL*** US***` (7); `MU*** ÇA*** US***` (4); `EL*** BA*** BA*** -***` (2) |
    | Ürt·Zelmira | 100.0% | 1 | `KU*** TL*** HE***` (2) |
    | Ürt·Brango | 100.0% | 12 | `TL*** HE***` (45); `SE*** AK*** ŞA*** TL***` (15); `MU*** TA*** ŞA*** TL***` (10); `KR*** KA*** HE***` (10); `US*** HE***` (9); `EU*** HE***` (6); `İZ*** DO*** LE*** HE***` (2); `US*** HE*** /*** İG***` (1) |

??? abstract "CARIHESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 67.5% | 127 | `PR***` (100); `AS***` (34); `11***` (9); `PM***` (9); `P0***` (5); `AK***` (5); `we***` (4); `CR***` (1) |
    | Rest·Altın | 100.0% | 2 | `00***` (56); `PR***` (1) |
    | Sip·V1 | 62.9% | 76 | `32***` (100); `KA***` (50); `12***` (31); `SA***` (4); `00***` (4); `10***` (4); `77***` (3); `50***` (1) |
    | Rest·V2 | 100.0% | 1 | `00***` (993) |
    | Topt·V8 | 98.4% | 37 | `31***` (14); `60***` (6); `35***` (5); `18***` (3); `70***` (3); `77***` (3); `03***` (3); `79***` (3) |
    | eTic·Adım | 100.0% | 28 | `12***` (19); `33***` (5); `32***` (5); `TR***` (1); `10***` (1) |
    | eTic·DBMob | 100.0% | 2 | `32***` (1); `PA***` (1) |
    | Ürt·Elitra | 81.1% | 39 | `1-***` (22); `6-***` (12); `5-***` (9); `C-***` (8); `32***` (7); `12***` (6); `PC***` (4); `33***` (4) |
    | Ürt·Zelmira | 100.0% | 2 | `32***` (1); `12***` (1) |
    | Ürt·Brango | 74.5% | 38 | `10***` (24); `13***` (17); `12***` (15); `33***` (12); `32***` (8) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 65.9% | 3 | `Pos Kart Tahsil` (152); `Gelen Havale` (10); `Pos Kart Odeme` (4) |
    | Rest·Altın | 100.0% | 2 | `Pos Kart Tahsil` (53); `Pos Kart Odeme` (4) |
    | Sip·V1 | 39.4% | 8 | `Pos Kart Tahsil` (78); `Pos Kart Ödeme` (15); `Banka İşlemi` (13); `Gelen Havale` (8); `Gönderilen Havale` (4); `Pos Kart Odeme` (4); `BN_VirmanBorc` (1); `Banka Virman Alacak` (1) |
    | Rest·V2 | 100.0% | 1 | `Pos Kart Tahsil` (993) |
    | Topt·V8 | 98.4% | 4 | `Gelen Havale` (24); `Gönderilen Havale` (20); `Pos Kart Tahsil` (17); `Pos Kart Ödeme` (1) |
    | eTic·Adım | 96.8% | 4 | `Gönderilen Havale` (14); `Gelen Havale` (12); `Pos Kart Tahsil` (3); `Pos Kart Ödeme` (1) |
    | eTic·DBMob | 100.0% | 1 | `Gelen Havale` (2) |
    | Ürt·Elitra | 78.9% | 5 | `BN_VirmanBorc` (24); `Banka Virman Alacak` (24); `Gönderilen Havale` (11); `Banka İşlemi` (9); `Gelen Havale` (7) |
    | Ürt·Zelmira | 100.0% | 2 | `Gönderilen Havale` (1); `Gelen Havale` (1) |
    | Ürt·Brango | 64.7% | 5 | `Banka İşlemi` (23); `Gönderilen Havale` (15); `BN_VirmanBorc` (12); `Gelen Havale` (10); `Banka Virman Alacak` (6) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 138 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Rest·Altın | 100.0% | 36 | min `2023-02-09T00:00:00` · max `2026-10-02T00:00:00` |
    | Sip·V1 | 100.0% | 56 | min `2024-12-31T00:00:00` · max `2026-06-08T00:00:00` |
    | Rest·V2 | 100.0% | 570 | min `2023-05-21T00:00:00` · max `2026-05-31T00:00:00` |
    | Topt·V8 | 100.0% | 52 | min `2024-01-02T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 100.0% | 30 | min `2026-01-06T00:00:00` · max `2026-11-13T00:00:00` |
    | eTic·DBMob | 100.0% | 2 | min `2026-07-11T00:00:00` · max `2026-10-28T00:00:00` |
    | Ürt·Elitra | 100.0% | 46 | min `2026-01-10T00:00:00` · max `2026-11-02T00:00:00` |
    | Ürt·Zelmira | 100.0% | 2 | min `2026-01-06T00:00:00` · max `2026-10-16T00:00:00` |
    | Ürt·Brango | 100.0% | 67 | min `2026-01-08T00:00:00` · max `2026-11-13T00:00:00` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 250 | min `10:12:58` · max `23:21:40` |
    | Rest·Altın | 100.0% | 47 | min `07:49:00` · max `20:13:00` |
    | Sip·V1 | 100.0% | 167 | min `08:44:51` · max `18:17:00` |
    | Rest·V2 | 100.0% | 549 | min `00:00:00` · max `23:59:00` |
    | Topt·V8 | 98.4% | 62 | min `09:28:48` · max `19:32:57` |
    | eTic·Adım | 100.0% | 31 | min `07:42:27` · max `17:43:10` |
    | eTic·DBMob | 100.0% | 2 | min `09:02:17` · max `17:18:51` |
    | Ürt·Elitra | 100.0% | 68 | min `07:32:02` · max `17:25:36` |
    | Ürt·Zelmira | 100.0% | 2 | min `15:13:48` · max `15:28:18` |
    | Ürt·Brango | 78.4% | 74 | min `09:37:31` · max `17:37:05` |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 22.2% | 50 | `[16 hane]` (20); `CNB[13 hane]` (9); `505` (6); `BH[14 hane]` (6); `224` (2); `YF[14 hane]` (1); `243` (1); `206` (1) |
    | Rest·Altın | 86.0% | 40 | `MN[14 hane]` (11); `4` (3); `56` (3); `41` (2); `19` (2); `76` (2); `115` (2); `122` (2) |
    | Sip·V1 | 21.0% | 58 | `[16 hane]` (7); `no` (5); `J8S[13 hane]` (4); `16` (2); `15` (2); `12` (2); `MPJ[13 hane]` (2); `79` (2) |
    | Rest·V2 | 100.0% | 137 | `6` (30); `23` (21); `38` (20); `37` (19); `47` (18); `32` (18); `31` (17); `33` (17) |
    | Topt·V8 | 3.2% | 2 | `13` (1); `19` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 26.6% | 29 | `[10 haneli numara] nolu fatura kapatma işlemi` (20); `TS[14 hane] nolu fatura kapatma işlemi` (14); `CNB[7 hane] nolu fatura kapatma işlemi` (9); `BH[8 hane] nolu fatura kapatma işlemi` (6); `YF[14 hane] nolu fatura kapatma işlemi` (5); `m bey` (2); `YF[8 hane] nolu fatura kapatma işlemi` (1); `yemek için` (1) |
    | Rest·Altın | 86.0% | 27 | `MN[8 hane] nolu fatura kapatma işlemi` (11); `[16 hane] nolu fatura kapatma işlemi` (8); `FTS000000/ nolu fatura kapatma işlemi` (6); `FTS000000/004065 nolu fatura kapatma işlemi` (3); `FTS000000/000833 nolu fatura kapatma işlemi` (2); `FTS000000/004492 nolu fatura kapatma işlemi` (2); `FTS000000/006395 nolu fatura kapatma işlemi` (2); `FTS000000/000498 nolu fatura kapatma işlemi` (2) |
    | Sip·V1 | 92.7% | 165 | `MART AYI MAAŞ ÖDEMESİ` (48); `FIS-069-00 nolu fatura kapatma işlemi` (15); `POS KESİNTİSİ` (7); `Çekilen Pos : [ ÇUHADAROĞLU D.T.M. İTH.İHR.PAZ.VE TİC.LTD.ŞT…` (7); `Çekilen Pos : [ YAZGANLAR TİCARET - SİBEL YAZGAN ] adına hes…` (7); `[10 hane] nolu fatura kapatma işlemi` (7); `Çekilen Pos : [ ORUÇOĞLU DTM TEKS İNŞ SAN VE TİC LTD ŞTİ - T…` (4); `FIS-069-000/0002 nolu fatura kapatma işlemi` (4) |
    | Rest·V2 | 100.0% | 890 | `FTS000000/001181 nolu fatura kapatma işlemi` (23); `FTS000000/ nolu fatura kapatma işlemi` (13); `FTS000000/005768 nolu fatura kapatma işlemi` (7); `FTS000000/020853 nolu fatura kapatma işlemi` (6); `FTS000000/006822 nolu fatura kapatma işlemi` (5); `FTS000000/005884 nolu fatura kapatma işlemi` (4); `FTS000000/006447 nolu fatura kapatma işlemi` (4); `FTS000000/027529 nolu fatura kapatma işlemi` (4) |
    | Topt·V8 | 25.4% | 15 | `ZİRAAT POS` (2); `paratika menekşe karahan` (1); `halk` (1); `HALKBANK POS` (1); `paratika/ayşe erkinay` (1); `HALKBANK/ZANESSA` (1); `kuveyturk` (1); `KUVEYT POS` (1) |
    | eTic·Adım | 96.8% | 21 | `İŞ BANKAISNA GELEN HAVALE` (5); `GELEN HAVALE` (4); `İŞ BANKASINA GELEN HAVALE` (3); `K.KART TAHSİLAT` (1); `SUDENAZ AVANS` (1); `FİS[7 hane]/02520 nolu fatura kapatma işlemi` (1); `SUDENAZ AGUSTOS MAAŞ` (1); `İŞBAKASINA  GELEN HAVALE` (1) |
    | Ürt·Elitra | 18.9% | 16 | `dbs tahsilatı` (2); `kk` (2); `BKI[13 hane] nolu fatura kapatma işlemi` (1); `Bordro : 00004 - Evrak No:[7 hane]` (1); `ELT-013-00/01585 nolu fatura kapatma işlemi` (1); `MERVE SALMAN PERSONEL ÜCRETİ` (1); `DBS TAHSİLATI` (1); `Bordro : 00004 - Evrak No:1/8` (1) |
    | Ürt·Brango | 79.4% | 52 | `HESAPLAR ARASI VİRMAN` (12); `GÖNDERİLEN HAVALE` (8); `LEASING MASRAFI` (4); `KREDİ KULLANIMI` (3); `GELEN HAVALE` (2); `KREDİ 11 TAKSİT ÖDEMESİ` (2); `KREDİ 12. TAKSİT ÖDEMESİ` (2); `GÖNDERİLEN ŞUBAT AYI BANKA MAAŞ` (2) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 94.0% | 190 | `13000` (13); `12000.09` (6); `5000` (5); `50` (5); `6500` (4); `1600` (3); `1000` (3); `14600` (3) |
    | Rest·Altın | 93.0% | 41 | `1` (8); `99` (2); `3` (2); `1000` (2); `600` (2); `550` (2); `777` (1); `10` (1) |
    | Sip·V1 | 70.2% | 116 | `1` (52); `4285.71` (7); `3` (7); `18000` (6); `500` (6); `13920` (5); `37500` (4); `1000` (4) |
    | Rest·V2 | 100.0% | 568 | `675` (9); `625` (9); `1550` (9); `2325` (7); `700` (6); `1730` (6); `600` (6); `1420` (6) |
    | Topt·V8 | 65.1% | 31 | `20000` (4); `75000` (3); `13000` (2); `50000` (2); `3500` (2); `4274.41` (2); `1` (2); `21330` (1) |
    | eTic·Adım | 51.6% | 15 | `50000` (2); `590` (1); `12372.45` (1); `6000` (1); `500` (1); `42460.49` (1); `7250` (1); `50863.38` (1) |
    | eTic·DBMob | 100.0% | 2 | `30691` (1); `750000` (1) |
    | Ürt·Elitra | 33.7% | 29 | `7000` (2); `220000` (2); `520000` (2); `80000` (1); `165000` (1); `35000` (1); `16867` (1); `5227.21` (1) |
    | Ürt·Zelmira | 50.0% | 1 | `16940` (1) |
    | Ürt·Brango | 43.1% | 37 | `10000` (3); `50000` (3); `185000` (2); `800000` (2); `26.78` (2); `69000` (1); `4786145` (1); `400000` (1) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 6.0% | 14 | `1400` (2); `620` (1); `2699` (1); `2002` (1); `167.27` (1); `454.7` (1); `484.01` (1); `1000` (1) |
    | Rest·Altın | 7.0% | 3 | `66` (2); `888` (1); `777` (1) |
    | Sip·V1 | 26.0% | 75 | `1` (4); `24000` (3); `1129.5` (2); `32000` (2); `501.08` (1); `1560` (1); `880000` (1); `273.1` (1) |
    | Topt·V8 | 34.9% | 19 | `11600` (3); `12180` (2); `22040` (1); `10000` (1); `3500` (1); `205000` (1); `10500` (1); `16820` (1) |
    | eTic·Adım | 48.4% | 13 | `5000` (2); `4800` (2); `27140` (1); `3712.8` (1); `9120` (1); `5725` (1); `3971.4` (1); `123427.15` (1) |
    | Ürt·Elitra | 60.0% | 51 | `80000` (2); `7000` (2); `793.93` (2); `10000` (2); `220000` (2); `520000` (2); `4654.32` (1); `240564` (1) |
    | Ürt·Zelmira | 50.0% | 1 | `20000` (1) |
    | Ürt·Brango | 56.9% | 49 | `50000` (6); `1000` (2); `6586` (2); `23396.25` (2); `26.78` (2); `3008.35` (1); `200000` (1); `10000` (1) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 94.0% | 190 | `13000` (13); `12000.09` (6); `5000` (5); `50` (5); `6500` (4); `1600` (3); `1000` (3); `14600` (3) |
    | Rest·Altın | 93.0% | 41 | `1` (8); `99` (2); `3` (2); `1000` (2); `600` (2); `550` (2); `777` (1); `10` (1) |
    | Sip·V1 | 70.2% | 116 | `1` (52); `4285.71` (7); `3` (7); `18000` (6); `500` (6); `13920` (5); `37500` (4); `1000` (4) |
    | Rest·V2 | 100.0% | 568 | `675` (9); `625` (9); `1550` (9); `2325` (7); `700` (6); `1730` (6); `600` (6); `1420` (6) |
    | Topt·V8 | 65.1% | 31 | `20000` (4); `75000` (3); `13000` (2); `50000` (2); `143500` (2); `4274.41` (2); `1` (2); `21330` (1) |
    | eTic·Adım | 51.6% | 15 | `50000` (2); `590` (1); `12372.45` (1); `6000` (1); `500` (1); `42460.49` (1); `7250` (1); `50863.38` (1) |
    | eTic·DBMob | 100.0% | 2 | `30691` (1); `750000` (1) |
    | Ürt·Elitra | 33.7% | 29 | `7000` (2); `220000` (2); `520000` (2); `80000` (1); `165000` (1); `35000` (1); `16867` (1); `5227.21` (1) |
    | Ürt·Zelmira | 50.0% | 1 | `16940` (1) |
    | Ürt·Brango | 43.1% | 38 | `50000` (3); `10000` (2); `185000` (2); `800000` (2); `1385.37` (2); `69000` (1); `4786145` (1); `400000` (1) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 6.0% | 14 | `1400` (2); `620` (1); `2699` (1); `2002` (1); `167.27` (1); `454.7` (1); `484.01` (1); `1000` (1) |
    | Rest·Altın | 7.0% | 3 | `66` (2); `888` (1); `777` (1) |
    | Sip·V1 | 25.7% | 74 | `1` (4); `24000` (3); `1129.5` (2); `32000` (2); `501.08` (1); `1560` (1); `880000` (1); `273.1` (1) |
    | Topt·V8 | 34.9% | 19 | `11600` (3); `12180` (2); `22040` (1); `10000` (1); `143500` (1); `205000` (1); `10500` (1); `16820` (1) |
    | eTic·Adım | 48.4% | 13 | `5000` (2); `4800` (2); `27140` (1); `3712.8` (1); `9120` (1); `5725` (1); `3971.4` (1); `123427.15` (1) |
    | Ürt·Elitra | 58.9% | 50 | `80000` (2); `7000` (2); `793.93` (2); `10000` (2); `220000` (2); `520000` (2); `4654.32` (1); `460` (1) |
    | Ürt·Zelmira | 50.0% | 1 | `20000` (1) |
    | Ürt·Brango | 56.9% | 49 | `50000` (6); `1000` (2); `6586` (2); `23396.25` (2); `1385.37` (2); `3008.35` (1); `200000` (1); `10000` (1) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 94.0% | 190 | `13000` (13); `12000.09` (6); `5000` (5); `50` (5); `6500` (4); `1600` (3); `1000` (3); `14600` (3) |
    | Rest·Altın | 93.0% | 41 | `1` (8); `99` (2); `3` (2); `1000` (2); `600` (2); `550` (2); `777` (1); `10` (1) |
    | Sip·V1 | 70.2% | 116 | `1` (52); `4285.71` (7); `3` (7); `18000` (6); `500` (6); `13920` (5); `37500` (4); `1000` (4) |
    | Rest·V2 | 100.0% | 568 | `675` (9); `625` (9); `1550` (9); `2325` (7); `700` (6); `1730` (6); `600` (6); `1420` (6) |
    | Topt·V8 | 65.1% | 31 | `20000` (4); `75000` (3); `13000` (2); `50000` (2); `143500` (2); `4274.41` (2); `1` (2); `21330` (1) |
    | eTic·Adım | 51.6% | 15 | `50000` (2); `590` (1); `12372.45` (1); `6000` (1); `500` (1); `42460.49` (1); `7250` (1); `50863.38` (1) |
    | eTic·DBMob | 100.0% | 2 | `30691` (1); `750000` (1) |
    | Ürt·Elitra | 33.7% | 29 | `7000` (2); `220000` (2); `520000` (2); `80000` (1); `165000` (1); `35000` (1); `16867` (1); `5227.21` (1) |
    | Ürt·Zelmira | 50.0% | 1 | `16940` (1) |
    | Ürt·Brango | 43.1% | 38 | `50000` (3); `10000` (2); `185000` (2); `800000` (2); `26.78` (2); `69000` (1); `99052.04` (1); `400000` (1) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 6.0% | 14 | `1400` (2); `620` (1); `2699` (1); `2002` (1); `167.27` (1); `454.7` (1); `484.01` (1); `1000` (1) |
    | Rest·Altın | 7.0% | 3 | `66` (2); `888` (1); `777` (1) |
    | Sip·V1 | 25.7% | 74 | `1` (4); `24000` (3); `1129.5` (2); `32000` (2); `501.08` (1); `1560` (1); `880000` (1); `273.1` (1) |
    | Topt·V8 | 33.3% | 18 | `11600` (3); `12180` (2); `22040` (1); `10000` (1); `143500` (1); `10500` (1); `16820` (1); `10907.08` (1) |
    | eTic·Adım | 48.4% | 13 | `5000` (2); `4800` (2); `27140` (1); `3712.8` (1); `9120` (1); `5725` (1); `3971.4` (1); `123427.15` (1) |
    | Ürt·Elitra | 58.9% | 50 | `80000` (2); `7000` (2); `793.93` (2); `10000` (2); `220000` (2); `520000` (2); `4654.32` (1); `460` (1) |
    | Ürt·Zelmira | 50.0% | 1 | `20000` (1) |
    | Ürt·Brango | 56.9% | 49 | `50000` (6); `1000` (2); `6586` (2); `23396.25` (2); `26.78` (2); `3008.35` (1); `200000` (1); `10000` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (252) |
    | Rest·Altın | 100.0% | 1 | `TL` (57) |
    | Sip·V1 | 95.6% | 2 | `TL` (300); `$` (1) |
    | Rest·V2 | 100.0% | 1 | `TL` (993) |
    | Topt·V8 | 100.0% | 3 | `TL` (59); `£` (3); `€` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (31) |
    | eTic·DBMob | 100.0% | 1 | `TL` (2) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (81); `$` (13); `€` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (2) |
    | Ürt·Brango | 100.0% | 3 | `TL` (80); `$` (13); `€` (9) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.3% | 1 | `36.515` (1) |
    | Topt·V8 | 6.3% | 2 | `41` (3); `37.0702` (1) |
    | Ürt·Elitra | 14.7% | 9 | `43.4195` (4); `1.0955` (2); `46.5139` (2); `48.5178` (1); `47.5201` (1); `47.1868` (1); `45.9171` (1); `44.5959` (1) |
    | Ürt·Brango | 21.6% | 14 | `46.7178` (4); `51.7314` (4); `43.9926` (2); `50.543` (2); `47.9662` (1); `47.8066` (1); `47.0705` (1); `46.8697` (1) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 14.7% | 10 | `43.4195` (4); `1.0955` (2); `47.5201` (1); `53.9012` (1); `47.1868` (1); `45.9171` (1); `52.8631` (1); `52.67777` (1) |
    | Ürt·Brango | 14.7% | 7 | `46.7178` (4); `51.7314` (4); `48.319519` (2); `50.543` (2); `53.5004` (1); `55.588235` (1); `43.4` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 67.5% | 1 | `TL` (170) |
    | Rest·Altın | 100.0% | 1 | `TL` (57) |
    | Sip·V1 | 62.5% | 1 | `TL` (197) |
    | Rest·V2 | 100.0% | 1 | `TL` (993) |
    | Topt·V8 | 98.4% | 1 | `TL` (62) |
    | eTic·Adım | 100.0% | 1 | `TL` (31) |
    | eTic·DBMob | 100.0% | 1 | `TL` (2) |
    | Ürt·Elitra | 81.1% | 3 | `TL` (63); `$` (10); `€` (4) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (2) |
    | Ürt·Brango | 74.5% | 3 | `TL` (62); `€` (8); `$` (6) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 222 | `CNB[13 hane]` (56); `[16 hane]` (47); `TS[14 hane]` (11); `BH[14 hane]` (8); `00038` (4); `FTS000002/00254` (4); `RMF[13 hane]` (3); `FTS000002/00640` (3) |
    | Rest·Altın | 100.0% | 49 | `MN[14 hane]` (26); `00001` (5); `00002` (4); `YOK00001` (2); `YOK00004` (1); `YOK00003` (1); `YOK00002` (1); `[16 hane]` (1) |
    | Sip·V1 | 67.3% | 101 | `FİŞ00304` (44); `FİŞ00226` (29); `00001` (21); `[16 hane]` (7); `FIS-069-000/00001` (5); `FİŞ00128` (4); `FİŞ00305` (4); `FİS[7 hane]/00028` (4) |
    | Rest·V2 | 100.0% | 971 | `FTS000000/004181` (2); `FTS000000/005914` (2); `FTS000000/006221` (2); `FTS000000/007293` (2); `FTS000000/007676` (2); `KST000000/00111` (2); `KST000000/00110` (2); `KST000000/00109` (2) |
    | Topt·V8 | 98.4% | 59 | `00001` (2); `00016` (2); `00116` (2); `00030` (1); `00039` (1); `00051` (1); `00050` (1); `00049` (1) |
    | eTic·Adım | 100.0% | 30 | `FİS[7 hane]/00655` (2); `FİS[7 hane]/00040` (1); `FİS[7 hane]/00488` (1); `FİS[7 hane]/00713` (1); `FİS[7 hane]/00039` (1); `FİS[7 hane]/00657` (1); `FİS[7 hane]/00650` (1); `FİS[7 hane]/00639` (1) |
    | eTic·DBMob | 100.0% | 2 | `FİS[7 hane]/00105` (1); `FİS[7 hane]/00074` (1) |
    | Ürt·Elitra | 76.8% | 67 | `ELT-013-00/00714` (3); `ELT-013-00/00674` (2); `ELT-013-00/00582` (2); `ELT-013-00/00536` (2); `ELT-013-00/00061` (2); `ELT-013-00/02071` (1); `00004` (1); `ELT-013-00/02009` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `00070` (1); `00029` (1) |
    | Ürt·Brango | 88.2% | 79 | `FİS[7 hane]/00034` (3); `FİS[7 hane]/00016` (3); `FİS[7 hane]/00056` (2); `FİS[7 hane]/00643` (2); `FİS[7 hane]/00592` (2); `FİS[7 hane]/02224` (2); `FİS[7 hane]/01706` (2); `FİS[7 hane]/00476` (2) |

??? abstract "MASRAF"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.3% | 1 | `3` (1) |

??? abstract "POSORANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.3% | 1 | `12` (1) |

??? abstract "CARIHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 67.5% | 126 | `BA*** AR*** (P***` (9); `ME*** NA*** SA***` (9); `Ay*** ço*** ne*** ço***` (6); `ZE*** DA***` (5); `KE*** PA***` (4); `Me*** Er***` (4); `Mu*** Us*** pe***` (3); `MU*** OL***` (2) |
    | Rest·Altın | 100.0% | 2 | `PE*** SA***` (56); `Ha*** Bi***` (1) |
    | Sip·V1 | 62.9% | 76 | `06*** TI*** ko***` (49); `ÖD*** MA*** HE***` (34); `PE***` (19); `DE*** CA***` (4); `ZA*** HO*** -*** RA***` (4); `GA*** MU*** Gİ***` (3); `Zİ*** BA*** SÜ***` (3); `06*** TI***` (3) |
    | Rest·V2 | 100.0% | 1 | `PE***` (993) |
    | Topt·V8 | 98.4% | 37 | `ŞE*** AR*** NA***` (13); `TÜ*** DI*** Tİ*** Lİ***` (4); `BO*** PL*** VE*** İH***` (3); `DO*** OF*** MA*** AH***` (3); `RO*** ME*** AH*** MO***` (2); `BU*** KA*** SA*** Tİ***` (2); `EK*** İŞ*** MA*** ÖM***` (2); `AT*** YA*** Sİ*** Tİ***` (2) |
    | eTic·Adım | 100.0% | 27 | `TE*** YA*** US***` (3); `HE***` (2); `ME*** KW***` (2); `MO*** MO*** (D*** Tİ***` (1); `TU*** LE*** AY*** İT***` (1); `ME*** Nİ***` (1); `Vİ*** MO*** A.***` (1); `HD*** SA*** BO***` (1) |
    | eTic·DBMob | 100.0% | 2 | `DS*** GR*** DA*** SA***` (1); `PA***` (1) |
    | Ürt·Elitra | 81.1% | 33 | `MU*** ÇA*** TL*** RE***` (22); `MU*** ÇA*** TL***` (8); `EL*** US***` (6); `MU*** ÇA***` (4); `OR*** SE***` (3); `MU*** ÇA*** TL*** (M***` (3); `MA*** FU***` (2); `EL*** TL***` (2) |
    | Ürt·Zelmira | 100.0% | 2 | `ÖZ*** MO***` (1); `CA*** Vİ***` (1) |
    | Ürt·Brango | 74.5% | 36 | `MU*** SA***` (17); `TL*** HE***` (7); `ER*** ÇE*** KA*** /E***` (4); `MU*** TA***` (3); `SE*** AK*** ŞA*** TL***` (3); `US*** HE***` (3); `EU*** HE***` (3); `SE*** AK***` (2) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `BN_PosKartTahsil` (156); `BN_KasadanYatan` (71); `BN_KasayaAktarilan` (11); `BN_GelenHavale` (10); `BN_PosKartOdeme` (4) |
    | Rest·Altın | 100.0% | 2 | `BN_PosKartTahsil` (53); `BN_PosKartOdeme` (4) |
    | Sip·V1 | 100.0% | 9 | `BN_BankaIslemi` (115); `BN_GonderilenHavale` (91); `BN_PosKartTahsil` (78); `BN_PosKartOdeme` (19); `BN_GelenHavale` (8); `BN_SenetOdemeBanka` (1); `BN_VirmanBorc` (1); `BN_VirmanAlacak` (1) |
    | Rest·V2 | 100.0% | 1 | `BN_PosKartTahsil` (993) |
    | Topt·V8 | 100.0% | 5 | `BN_GelenHavale` (24); `BN_GonderilenHavale` (20); `BN_PosKartTahsil` (17); `BN_AcilisKarti` (1); `BN_PosKartOdeme` (1) |
    | eTic·Adım | 100.0% | 4 | `BN_GonderilenHavale` (14); `BN_GelenHavale` (12); `BN_PosKartTahsil` (4); `BN_PosKartOdeme` (1) |
    | eTic·DBMob | 100.0% | 1 | `BN_GelenHavale` (2) |
    | Ürt·Elitra | 100.0% | 9 | `BN_VirmanBorc` (24); `BN_VirmanAlacak` (24); `BN_GonderilenHavale` (22); `BN_BankaIslemi` (9); `BN_GelenHavale` (7); `BN_KasayaAktarilan` (6); `BN_CekOdemeBanka` (1); `BN_SenetTahsil` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `BN_GonderilenHavale` (1); `BN_GelenHavale` (1) |
    | Ürt·Brango | 100.0% | 7 | `BN_GonderilenHavale` (37); `BN_BankaIslemi` (24); `BN_GelenHavale` (15); `BN_VirmanBorc` (12); `BN_VirmanAlacak` (12); `BN_KasadanYatan` (1); `BN_KasayaAktarilan` (1) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `2026_03` (55); `2026_07` (27); `2026_09` (25); `2026_10` (24); `2026_11` (20); `2026_06` (20); `2026_08` (19); `2026_04` (17) |
    | Rest·Altın | 100.0% | 19 | `2023_10` (9); `2023_02` (7); `2025_08` (6); `2025_03` (5); `2025_04` (3); `2025_05` (3); `2025_06` (3); `2025_09` (3) |
    | Sip·V1 | 99.7% | 12 | `2025_03` (99); `2025_05` (40); `2025_01` (33); `2026_02` (32); `2025_02` (25); `2026_04` (25); `2025_04` (24); `2026_06` (22) |
    | Rest·V2 | 100.0% | 37 | `2026_02` (49); `2025_12` (47); `2024_08` (47); `2024_05` (44); `2024_09` (43); `2024_10` (43); `2025_06` (42); `2025_01` (38) |
    | Topt·V8 | 98.4% | 13 | `2024_08` (10); `2024_01` (8); `2024_09` (8); `2024_02` (7); `2024_05` (7); `2024_12` (7); `2024_03` (3); `2024_10` (3) |
    | eTic·Adım | 100.0% | 11 | `2026_09` (6); `2026_01` (6); `2026_08` (4); `2026_07` (3); `2026_04` (3); `2026_06` (2); `2026_03` (2); `2026_02` (2) |
    | eTic·DBMob | 100.0% | 2 | `2026_10` (1); `2026_07` (1) |
    | Ürt·Elitra | 98.9% | 10 | `2026_07` (21); `2026_06` (15); `2026_09` (14); `2026_08` (10); `2026_05` (10); `2026_04` (8); `2026_02` (7); `2026_10` (6) |
    | Ürt·Zelmira | 100.0% | 2 | `2026_10` (1); `2026_01` (1) |
    | Ürt·Brango | 100.0% | 10 | `2026_07` (21); `2026_03` (16); `2026_02` (13); `2026_05` (13); `2026_09` (8); `2026_04` (8); `2026_01` (8); `2026_06` (7) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 13.3% | 1 | min `267` · max `267` |
    | Rest·V2 | 0.2% | 1 | min `-1` · max `-1` |
    | eTic·Adım | 3.2% | 1 | min `180` · max `180` |
    | Ürt·Brango | 17.6% | 2 | min `580` · max `581` |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 32.4% | 1 | `POS` (102) |

??? abstract "Sube_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 65.5% | 2 | min `1` · max `12` |
    | Rest·Altın | 50.9% | 2 | min `-1` · max `1` |
    | Sip·V1 | 13.3% | 3 | min `-1` · max `2` |
    | Rest·V2 | 80.8% | 1 | min `2` · max `2` |
    | Topt·V8 | 3.2% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `3` · max `3` |

??? abstract "CekBordro_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.3% | 1 | min `98` · max `98` |
    | Ürt·Elitra | 2.1% | 2 | min `107` · max `136` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.2% | 1 | `1` (245) |
    | Rest·Altın | 100.0% | 1 | `1` (57) |
    | Sip·V1 | 100.0% | 1 | `1` (315) |
    | Rest·V2 | 100.0% | 1 | `1` (993) |
    | Topt·V8 | 98.4% | 1 | `1` (62) |
    | eTic·Adım | 100.0% | 1 | `1` (31) |
    | eTic·DBMob | 100.0% | 1 | `1` (2) |
    | Ürt·Elitra | 100.0% | 1 | `1` (95) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (2) |
    | Ürt·Brango | 100.0% | 1 | `1` (102) |

??? abstract "Fatura_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.4% | 11 | `A1911BA4-400E-4FDF-A88E-0D750267F300` (1); `85EA49E5-83B2-4B6B-951C-59718C627462` (1); `031EDB85-5497-485B-AE94-47EECD964A09` (1); `15036DF7-2376-434D-AFDA-38D7F32DEC5E` (1); `D86DCFC5-8663-4B77-BB07-8CE0DA6380C3` (1); `6C463A20-7AE9-45C8-8C2B-3E26E3F70BBA` (1); `99DD164B-7864-47ED-BB7D-3C0584D55225` (1); `F8DAFA6D-2AE3-40DA-B432-EE7ED08553BA` (1) |
    | Rest·Altın | 1.8% | 1 | `6B20A741-33E5-4072-AD66-23B69F10CE36` (1) |
    | Ürt·Brango | 1.0% | 1 | `44EF198B-F9C4-4467-BBEC-057CBCB1CA92` (1) |

??? abstract "BankaIslem_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.3% | 26 | `DE2C0E56-B83E-4E22-8DD9-C6CDCBB9314A` (1); `C77A722E-FC73-4152-9F39-3CC90073A170` (1); `F31C5C86-D76A-4149-B8C4-5B4431DB3521` (1); `C772F9D1-96AC-40B2-BF3D-139A748E9EF6` (1); `68582E2D-4F70-4688-93BD-9DD10BF4C0C5` (1); `88E8D2C9-FBA9-45BA-BC2D-5C1B5268F221` (1); `BB962948-E8C9-446F-AF86-43F9D[7 hane]` (1); `1ED54A2C-66F4-4D6B-A7F2-E873C31C1300` (1) |
    | Rest·Altın | 1.8% | 1 | `E1D184AA-075E-4580-9226-649C8FD4C5AA` (1) |
    | eTic·Adım | 16.1% | 5 | `8D19082A-8FA9-41F3-8C63-AAAFD5DE7FEA` (1); `5398F02D-8857-4A24-9757-41BB8DCF1D67` (1); `F7512BBA-E4BE-4ED8-99A2-65C8EC1B350C` (1); `0F9082EA-74F3-4307-A140-CDC45A0A8BD7` (1); `D07B4BB8-5693-4914-9ABD-0D15212B2A7E` (1) |
    | eTic·DBMob | 100.0% | 2 | `EA7743D9-B7AA-46E8-849C-04EE236AA595` (1); `ABFBEC8E-BF12-453B-A0D7-6AB9E67C892E` (1) |
    | Ürt·Elitra | 22.1% | 21 | `5C93AE04-1ACC-4CB4-BB1B-6AA694E4B83F` (1); `3CB82047-BE92-4F44-83AC-9A02DB951BD7` (1); `[8 hane]-3A01-4A05-85E9-0B6E[7 hane]B` (1); `D5671CF0-2B5D-4BE2-B2C8-54B22BCC02BB` (1); `20CB5D59-C5D7-4D7E-BE0C-0E89770E4440` (1); `6AAEF1D0-0CE1-4AD8-BA6A-[7 hane]C7E34` (1); `7F312E45-F0E5-4D90-8ACC-8AA3E66CA6D9` (1); `FF4B1554-CFD9-40F0-A6E7-3C1CAEED641C` (1) |
    | Ürt·Brango | 3.9% | 4 | `F7ABA91F-EAE9-41A6-84D9-4D[10 hane]` (1); `2BAF3572-7FA7-4AAF-8A10-4F712CE99F0D` (1); `EAEC68D8-8B0C-49C9-97A1-2E44F4565BD4` (1); `99F6605F-9342-48F1-A1AB-D2F04AB23283` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 252 | 2026-10-20 07:34:41 |
| Rest·Altın | restoran | 57 | 2026-08-07 17:33:14 |
| Sip·V1 | siparis | 315 | 2026-07-11 11:58:14 |
| Rest·V2 | restoran | 993 | 2026-08-08 15:35:02 |
| Mezb·V3 | mezbaha | 0 | 2026-08-01 18:51:54 |
| Topt·V8 | toptan | 63 | 2026-08-08 15:37:27 |
| eTic·Adım | eticaret | 31 | 2026-09-11 16:50:13 |
| eTic·DBMob | eticaret | 2 | 2026-06-25 12:05:16 |
| Ürt·Elitra | uretim | 95 | 2026-09-22 10:04:05 |
| Ürt·Zelmira | uretim | 2 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 102 | 2026-10-06 23:32:38 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BANKAISLEM_DEL.md`</small>
