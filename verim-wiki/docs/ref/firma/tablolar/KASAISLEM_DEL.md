# KASAISLEM_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen kasa işlemleri arşivi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KasaIslem_ID` | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `KasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `KarsiKasaIslem_FID` | int | ✓ | → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_ | · | 8.7 | 11.0 | · | · | · | · | · | 19.0 | · | **81.1** |
| 4 | `KarsiKasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | · | 8.7 | 11.0 | · | · | · | · | · | 19.0 | · | **81.1** |
| 5 | `HESAPKODU` | varchar(20) | ✓ |  | **99.4** | **94.6** | **99.4** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **95.2** | **100.0** | **100.0** |
| 6 | `HESAPADI` | varchar(75) | ✓ |  | **99.4** | **94.6** | **99.4** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **95.2** | **100.0** | **100.0** |
| 7 | `TARIH` | datetime | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 8 | `ISLEMTIPI` | varchar(25) | ✓ |  | **97.4** | **87.4** | **83.4** | **100.0** | **75.0** | **100.0** | **100.0** | **88.9** | **57.1** | **60.0** | **51.4** |
| 9 | `BORC` | decimal(18,6) | ✓ |  | **71.6** | **81.9** | **79.0** | **100.0** | **50.0** | **60.0** | 25.0 | 44.4 | 38.1 | **60.0** | 45.9 |
| 10 | `ALACAK` | decimal(18,6) | ✓ |  | 27.5 | 18.1 | 20.4 | · | **50.0** | 40.0 | **75.0** | **55.6** | 47.6 | 40.0 | **54.1** |
| 11 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ | 23.5 | 3.6 | 0.6 | · | · | · | · | · | 33.3 | · | 2.7 |
| 12 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **61.6** | **62.8** | **50.3** | **100.0** | 33.3 | 20.0 | · | 11.1 | · | 40.0 | 6.8 |
| 13 | `TaksitPlaniDT_FID` | int | ✓ | → [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 14 | `TaksitPlani_FID` | int | ✓ | → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_ | · | 2.2 | · | · | · | · | · | · | · | · | · |
| 15 | `MasrafCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 16 | `MasrafDekontIsl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 17 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | **50.7** | **60.3** | **67.4** | **99.2** | · | · | **97.9** | · | · | · | · |
| 18 | `BankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ | 23.5 | 3.6 | 0.6 | · | · | · | · | · | 33.3 | · | 2.7 |
| 19 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **75.9** | **79.4** | **87.8** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | 42.9 | **100.0** | 16.2 |
| 20 | `KrediCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ | · | 2.9 | · | · | · | · | · | · | · | · | · |
| 21 | `CekKart_FID` | int | ✓ | → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 22 | `SAAT` | time | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 23 | `BELGENO` | varchar(10) | ✓ |  | **57.3** | **61.0** | 44.8 | **99.6** | 8.3 | 20.0 | · | · | · | · | · |
| 24 | `OZELKOD` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 25 | `ACIKLAMA` | varchar(100) | ✓ |  | **68.2** | **68.2** | **81.2** | **100.0** | **100.0** | **80.0** | **97.9** | 44.4 | 9.5 | 40.0 | 47.3 |
| 26 | `TLBORC` | decimal(18,6) | ✓ |  | **71.3** | **81.2** | **78.5** | **100.0** | **50.0** | **60.0** | 25.0 | 44.4 | 28.6 | **60.0** | 33.8 |
| 27 | `TLALACAK` | decimal(18,6) | ✓ |  | 27.5 | 17.3 | 18.8 | · | **50.0** | 40.0 | **75.0** | **55.6** | 47.6 | 40.0 | 40.5 |
| 28 | `DOVIZBORC` | decimal(18,6) | ✓ |  | **71.3** | **81.2** | **78.5** | **100.0** | **50.0** | **60.0** | 25.0 | 44.4 | 28.6 | **60.0** | 33.8 |
| 29 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | 27.5 | 17.3 | 18.8 | · | **50.0** | 40.0 | **75.0** | **55.6** | 47.6 | 40.0 | 40.5 |
| 30 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 31 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · | 14.8 | 9.4 | · | · | 20.0 | · | **55.6** | 38.1 | 20.0 | **73.0** |
| 32 | `CARIKURU` | decimal(18,6) | ✓ |  | 13.5 | 12.3 | 3.9 | · | 8.3 | 20.0 | · | **55.6** | 19.0 | · | 33.8 |
| 33 | `CARIDOVIZI` | varchar(5) | ✓ |  | **99.4** | **93.1** | **97.2** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **85.7** | **100.0** | **74.3** |
| 34 | `SERINO` | varchar(20) | ✓ |  | **100.0** | **96.8** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 35 | `KasaFisi_FID` | int | ✓ | → [KASAFISI](../tablolar/KASAFISI.md) _(ad kuralından tahmin)_ | · | 4.7 | 1.7 | · | · | · | · | · | 33.3 | · | · |
| 36 | `MASRAFCARIKODU` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 37 | `MASRAFCARIADI` | varchar(75) | ✓ |  | 3.4 | · | 16.6 | · | · | · | · | · | · | · | · |
| 38 | `TAHSILTUTARI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 39 | `IslemKodu` | varchar(25) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 40 | `DONEMNO` | varchar(10) | ✓ |  | **99.7** | **98.6** | **98.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 41 | `SATICIADI` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 42 | `ONAY` | varchar(1) | ✓ |  | · | 0.4 | · | · | · | · | · | · | · | · | · |
| 43 | `TMP_Virman` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 44 | `CekBordroDT_FID` | int | ✓ | → [CEKBORDRODT](../tablolar/CEKBORDRODT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 45 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 2.3 | · | 35.9 | · | · | · | · | · | · | · | 6.8 |
| 46 | `KurDurumu` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 47 | `BakiyeBorc` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 48 | `BakiyeAlacak` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 49 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 50 | `Fatura_FID2` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 51 | `Fatura_UUID` | varchar(36) | ✓ |  | 2.0 | 5.8 | · | · | · | · | · | · | · | – | 1.4 |
| 52 | `KasaIslem_UUID` | varchar(36) | ✓ |  | 5.4 | 5.8 | · | · | 8.3 | · | 16.7 | **55.6** | 33.3 | – | 1.4 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `KarsiKasaIslem_FID` → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_
- `KarsiKasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `TaksitPlaniDT_FID` → [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) _(ad kuralından tahmin)_
- `TaksitPlani_FID` → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_
- `MasrafCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `MasrafDekontIsl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `KrediCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `CekKart_FID` → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_
- `KasaFisi_FID` → [KASAFISI](../tablolar/KASAFISI.md) _(ad kuralından tahmin)_
- `CekBordroDT_FID` → [CEKBORDRODT](../tablolar/CEKBORDRODT.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Fatura_FID2` → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KASAISLEM_DEL"] -->|KasaKart_FID| n1["KASAKART"]
    n0["KASAISLEM_DEL"] -->|KarsiKasaIslem_FID| n2["KASAISLEM"]
    n0["KASAISLEM_DEL"] -->|KarsiKasaKart_FID| n1["KASAKART"]
    n0["KASAISLEM_DEL"] -->|BankaKart_FID| n3["BANKAKART"]
    n0["KASAISLEM_DEL"] -->|Fatura_FID| n4["FATURA"]
    n0["KASAISLEM_DEL"] -->|TaksitPlaniDT_FID| n5["TAKSITPLANIDT"]
    n0["KASAISLEM_DEL"] -->|TaksitPlani_FID| n6["TAKSITPLANI"]
    n0["KASAISLEM_DEL"] -->|MasrafCariKart_FID| n7["CARIKART"]
    n0["KASAISLEM_DEL"] -->|MasrafDekontIsl_FID| n8["DEKONTISL"]
    n0["KASAISLEM_DEL"] -->|Plasiyer_FID| n9["PLASIYER"]
    n0["KASAISLEM_DEL"] -->|BankaIslem_FID| n10["BANKAISLEM"]
    n0["KASAISLEM_DEL"] -->|CariKart_FID| n7["CARIKART"]
    n0["KASAISLEM_DEL"] -->|KrediCariKart_FID| n7["CARIKART"]
    n0["KASAISLEM_DEL"] -->|CekKart_FID| n11["CEKKART"]
    n0["KASAISLEM_DEL"] -->|KasaFisi_FID| n12["KASAFISI"]
    n0["KASAISLEM_DEL"] -->|CekBordroDT_FID| n13["CEKBORDRODT"]
    n0["KASAISLEM_DEL"] -->|OzelKod_FID| n14["OZELLIST"]
    n0["KASAISLEM_DEL"] -->|Siparis_FID| n15["SIPARIS"]
    n0["KASAISLEM_DEL"] -->|Fatura_FID2| n4["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KASAISLEM_DEL | CLUSTERED | ✓ | ✓ | KasaIslem_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KasaIslem_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 349 | min `4` · max `6663` |
    | Rest·Altın | 100.0% | 277 | min `1` · max `124858` |
    | Sip·V1 | 100.0% | 181 | min `6` · max `4302` |
    | Rest·V2 | 100.0% | 261 | min `1` · max `131003` |
    | Mezb·V3 | 100.0% | 12 | min `31` · max `2304` |
    | Topt·V8 | 100.0% | 5 | min `7` · max `116` |
    | eTic·Adım | 100.0% | 48 | min `5` · max `834` |
    | eTic·DBMob | 100.0% | 18 | min `23` · max `10140` |
    | Ürt·Elitra | 100.0% | 21 | min `90` · max `1009` |
    | Ürt·Zelmira | 100.0% | 5 | min `8` · max `125` |
    | Ürt·Brango | 100.0% | 74 | min `112` · max `1862` |

??? abstract "KasaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `1` · max `4` |
    | Rest·Altın | 100.0% | 3 | min `1` · max `4` |
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `3` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `4` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 3 | min `1` · max `3` |

??? abstract "KarsiKasaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 8.7% | 24 | min `11` · max `73` |
    | Sip·V1 | 11.0% | 20 | min `100` · max `1796` |
    | Ürt·Elitra | 19.0% | 4 | min `756` · max `1009` |
    | Ürt·Brango | 81.1% | 60 | min `271` · max `1586` |

??? abstract "KarsiKasaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 8.7% | 2 | min `1` · max `2` |
    | Sip·V1 | 11.0% | 3 | min `1` · max `3` |
    | Ürt·Elitra | 19.0% | 1 | min `4` · max `4` |
    | Ürt·Brango | 81.1% | 3 | min `1` · max `3` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.4% | 128 | `PR[14 hane]` (123); `61301` (80); `AS[14 hane]` (38); `PM1` (34); `[7 hane]` (19); `T00042` (6); `AS0702` (6); `C0002` (4) |
    | Rest·Altın | 94.6% | 6 | `00001` (229); `00002` (19); `1` (7); `PR[14 hane]` (4); `02` (3) |
    | Sip·V1 | 99.4% | 38 | `329.01.054` (71); `00001` (18); `770.27` (12); `120.27.147` (9); `100.27.005` (8); `ANT020` (6); `329.01.050` (5); `325.01.009` (4) |
    | Rest·V2 | 100.0% | 1 | `00001` (261) |
    | Mezb·V3 | 100.0% | 6 | `AS00171` (4); `AS00013` (3); `AS00359` (2); `AS00109` (1); `AS00024` (1); `AS00064` (1) |
    | Topt·V8 | 100.0% | 5 | `277` (1); `769` (1); `452` (1); `523` (1); `199` (1) |
    | eTic·Adım | 100.0% | 35 | `335.78.501` (5); `335.01.05` (4); `120.37.11` (2); `120.046.80` (2); `120.037.82` (2); `120.37.38` (2); `335.26.04` (2); `320.38.069` (2) |
    | eTic·DBMob | 100.0% | 15 | `28331` (2); `111161` (2); `1` (2); `120.HB.09661` (1); `347` (1); `00443` (1); `117` (1); `00452` (1) |
    | Ürt·Elitra | 95.2% | 16 | `PC-00428` (3); `K01` (2); `K02` (2); `C-00106` (1); `C-00540` (1); `C-00663` (1); `C-00519` (1); `1-3291` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `320.01.099` (2); `320.01.041` (1); `320.01.003` (1); `770.01.004` (1) |
    | Ürt·Brango | 100.0% | 12 | `0003` (33); `00001` (22); `136.01.004` (5); `00002` (5); `320.04.002` (2); `331.01.001` (1); `102.07.02` (1); `120.001.41` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.4% | 129 | `İŞ*** BA*** TL***` (80); `ME*** NA*** SA***` (34); `YE*** PE***` (18); `İR*** BA***` (6); `ME*** AK***` (6); `OĞ*** TU*** AR***` (6); `CA*** Bİ***` (6); `Oğ*** Öz***` (6) |
    | Rest·Altın | 94.6% | 10 | `PE*** SA***` (182); `TE*** CA*** TL***` (31); `ME*** KA***` (16); `TE*** CA*** DO***` (11); `GÜ*** KA***` (7); `BA*** 1***` (7); `DO*** BA***` (3); `Me*** Re***` (2) |
    | Sip·V1 | 99.4% | 39 | `06*** TI*** ko***` (71); `ME*** KA***` (14); `GA*** MU*** Gİ***` (12); `PE***` (9); `AH*** MI***` (8); `ES*** MI***` (6); `ÖD*** MA*** HE***` (5); `ME*** MI*** BA*** Gİ***` (4) |
    | Rest·V2 | 100.0% | 1 | `PE***` (261) |
    | Mezb·V3 | 100.0% | 6 | `MU*** AL***` (4); `MU*** SA***` (3); `SE*** KA*** NA*** Kİ***` (2); `AB*** KA*** ET*** EN***` (1); `AL*** KA***` (1); `ME*** ÖZ*** -*** BE***` (1) |
    | Topt·V8 | 100.0% | 5 | `TE*** Bİ***` (1); `YU*** PL*** VE*** AM***` (1); `Lİ*** PL*** MA*** SA***` (1); `ME*** ET*** TA***` (1); `AL*** MO***` (1) |
    | eTic·Adım | 100.0% | 35 | `AB*** HA***` (5); `TE*** YA*** US***` (4); `AH*** BA*** FA***` (3); `IR*** ST***` (2); `HÜ*** Çİ*** EV***` (2); `Hİ*** KO***` (2); `OS*** EL*** GE***` (2); `Tİ*** MO***` (1) |
    | eTic·DBMob | 100.0% | 15 | `AL*** TE*** GI*** DT***` (2); `KV*** TE*** ÜR*** VE***` (2); `ME*** PE*** SA***` (2); `ÇE*** TO***` (1); `ZE*** İL***` (1); `AR*** AK*** Tİ*** Lİ***` (1); `TA*** VO*** HA***` (1); `WA*** TE*** Lİ*** Şİ***` (1) |
    | Ürt·Elitra | 95.2% | 15 | `PI*** KE***` (3); `Me*** Ka***` (2); `MU*** ÇA*** US***` (2); `Eu*** Ka***` (2); `MA*** Dİ***` (1); `SE***` (1); `RA*** AL***` (1); `EM*** ŞA***` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `ME*** GÜ***` (2); `ÖZ*** MO***` (1); `GÜ*** HI*** GÜ***` (1); `PO*** KA*** VE*** LO***` (1) |
    | Ürt·Brango | 100.0% | 12 | `DO*** KA***` (33); `ME*** KA***` (22); `MU*** SA***` (5); `EU*** KA***` (5); `TA*** AH*** NA***` (2); `MU*** TA***` (1); `EU*** HE***` (1); `MR*** İT*** İH*** DI***` (1) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 170 | min `2026-01-01T00:00:00` · max `2026-11-15T00:00:00` |
    | Rest·Altın | 100.0% | 108 | min `2021-02-27T00:00:00` · max `2026-11-01T00:00:00` |
    | Sip·V1 | 100.0% | 47 | min `2024-12-31T00:00:00` · max `2026-06-08T00:00:00` |
    | Rest·V2 | 100.0% | 156 | min `2022-05-09T00:00:00` · max `2026-05-31T00:00:00` |
    | Mezb·V3 | 100.0% | 10 | min `2026-01-07T00:00:00` · max `2026-11-09T00:00:00` |
    | Topt·V8 | 100.0% | 5 | min `2024-01-12T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 100.0% | 40 | min `2026-01-12T00:00:00` · max `2026-11-11T00:00:00` |
    | eTic·DBMob | 100.0% | 18 | min `2026-01-03T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 14 | min `2026-01-26T00:00:00` · max `2026-10-26T00:00:00` |
    | Ürt·Zelmira | 100.0% | 5 | min `2026-01-06T00:00:00` · max `2026-10-16T00:00:00` |
    | Ürt·Brango | 100.0% | 17 | min `2026-01-20T00:00:00` · max `2026-11-10T00:00:00` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.4% | 5 | `Tahsil` (233); `Bankaya Yatan` (71); `Odeme` (24); `Bankadan Çekilen` (11); `Açılış Kartı` (1) |
    | Rest·Altın | 87.4% | 13 | `Tahsil` (188); `Ödeme` (7); `Açılış Kartı` (7); `Odeme` (6); `Taksit Tahsilat` (5); `Bankaya Yatan` (5); `Bankadan Çekilen` (5); `Virman Alacak` (4) |
    | Sip·V1 | 83.4% | 8 | `Tahsil` (131); `Ödeme` (8); `Virman Alacak` (3); `Virman Borç` (3); `Döviz Alış (+)` (3); `Döviz Satış (-)` (1); `Odeme` (1); `Bankaya Yatan` (1) |
    | Rest·V2 | 100.0% | 1 | `Tahsil` (261) |
    | Mezb·V3 | 75.0% | 3 | `Tahsil` (5); `Ödeme` (3); `Odeme` (1) |
    | Topt·V8 | 100.0% | 2 | `Tahsil` (3); `Ödeme` (2) |
    | eTic·Adım | 100.0% | 2 | `Ödeme` (36); `Tahsil` (12) |
    | eTic·DBMob | 88.9% | 2 | `Ödeme` (10); `Tahsil` (6) |
    | Ürt·Elitra | 57.1% | 5 | `Bankadan Çekilen` (6); `Döviz Satış (-)` (2); `Ödeme` (2); `Bankaya Yatan` (1); `Açılış Kartı` (1) |
    | Ürt·Zelmira | 60.0% | 2 | `Ödeme` (2); `Tahsil` (1) |
    | Ürt·Brango | 51.4% | 8 | `Döviz Alış (+)` (10); `Döviz Satış (-)` (9); `Virman Alacak` (6); `Virman Borç` (5); `Ödeme` (4); `Tahsil` (2); `Bankaya Yatan` (1); `Bankadan Çekilen` (1) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 71.6% | 158 | `669.99` (9); `3999.99` (6); `477.48` (6); `179.99` (6); `200` (5); `214.99` (5); `6974.99` (5); `800` (5) |
    | Rest·Altın | 81.9% | 76 | `1` (27); `1275.79` (19); `115.3` (13); `120` (12); `110` (11); `190` (9); `170` (6); `165` (5) |
    | Sip·V1 | 79.0% | 62 | `1` (48); `0.5` (5); `2000` (4); `0.14` (4); `0.15` (4); `2` (4); `22713.95` (3); `5000` (3) |
    | Rest·V2 | 100.0% | 174 | `1425` (11); `315` (8); `300` (8); `1250` (6); `2000` (5); `1510` (5); `30` (4); `250` (4) |
    | Mezb·V3 | 50.0% | 6 | `8200` (1); `6450` (1); `40` (1); `5540` (1); `2675` (1); `50` (1) |
    | Topt·V8 | 60.0% | 3 | `3150` (1); `3500` (1); `1` (1) |
    | eTic·Adım | 25.0% | 11 | `20000` (2); `4500` (1); `100000` (1); `27100` (1); `3648.87` (1); `6500` (1); `1600` (1); `5000` (1) |
    | eTic·DBMob | 44.4% | 8 | `245` (1); `224.98` (1); `62` (1); `1200` (1); `36799.99` (1); `1500` (1); `93` (1); `3600` (1) |
    | Ürt·Elitra | 38.1% | 8 | `191820` (1); `19350` (1); `80000` (1); `499776` (1); `400000` (1); `9500` (1); `3000` (1); `1010000` (1) |
    | Ürt·Zelmira | 60.0% | 3 | `584.1` (1); `3204` (1); `40000` (1) |
    | Ürt·Brango | 45.9% | 15 | `10000` (8); `300000` (6); `556103` (3); `509999.996` (3); `2000` (2); `1100` (2); `299999.9996` (2); `300` (1) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 27.5% | 73 | `13000` (12); `1000` (4); `5000` (4); `400` (3); `200` (3); `1400` (2); `450` (2); `419.7` (1) |
    | Rest·Altın | 18.1% | 16 | `1275.79` (18); `115.3` (11); `1` (7); `1135.45` (2); `1155` (1); `807.1` (1); `115.35` (1); `12` (1) |
    | Sip·V1 | 20.4% | 31 | `33500` (3); `2000` (2); `635` (2); `22713.95` (2); `21500` (2); `4638800` (1); `1408.83` (1); `2072` (1) |
    | Mezb·V3 | 50.0% | 6 | `1` (1); `5000` (1); `200` (1); `50` (1); `2000` (1); `8820` (1) |
    | Topt·V8 | 40.0% | 2 | `3600` (1); `19948.18` (1) |
    | eTic·Adım | 75.0% | 27 | `30000` (4); `10000` (3); `2000` (2); `3000` (2); `8000` (2); `20000` (2); `45000` (1); `9000` (1) |
    | eTic·DBMob | 55.6% | 10 | `15000` (1); `241` (1); `1195.45` (1); `508` (1); `900` (1); `208` (1); `6500` (1); `31433.32` (1) |
    | Ürt·Elitra | 47.6% | 7 | `10000` (4); `3450` (1); `3420` (1); `9120` (1); `9900` (1); `29821.66` (1); `5560` (1) |
    | Ürt·Zelmira | 40.0% | 2 | `100` (1); `30000` (1) |
    | Ürt·Brango | 54.1% | 22 | `10000` (7); `300000` (6); `556103` (5); `11000` (3); `6800` (2); `110000` (1); `209.38` (1); `14400` (1) |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.5% | 2 | min `4` · max `1026` |
    | Rest·Altın | 3.6% | 2 | min `1` · max `2` |
    | Sip·V1 | 0.6% | 1 | min `27` · max `27` |
    | Ürt·Elitra | 33.3% | 7 | min `9` · max `65` |
    | Ürt·Brango | 2.7% | 2 | min `94` · max `105` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 61.6% | 150 | min `57` · max `78771` |
    | Rest·Altın | 62.8% | 140 | min `1` · max `222475` |
    | Sip·V1 | 50.3% | 65 | min `192` · max `13138` |
    | Rest·V2 | 100.0% | 214 | min `1` · max `227981` |
    | Mezb·V3 | 33.3% | 4 | min `477` · max `8067` |
    | Topt·V8 | 20.0% | 1 | min `8681` · max `8681` |
    | eTic·DBMob | 11.1% | 2 | min `2195` · max `2251` |
    | Ürt·Zelmira | 40.0% | 2 | min `18` · max `2294` |
    | Ürt·Brango | 6.8% | 5 | min `550` · max `6236` |

??? abstract "TaksitPlani_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 2.2% | 6 | min `1` · max `6` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 50.7% | 10 | min `-1` · max `4061` |
    | Rest·Altın | 60.3% | 2 | min `1` · max `13` |
    | Sip·V1 | 67.4% | 8 | min `-1` · max `20` |
    | Rest·V2 | 99.2% | 3 | min `2` · max `6` |
    | eTic·Adım | 97.9% | 1 | min `-1` · max `-1` |

??? abstract "BankaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.5% | 82 | min `253` · max `18312` |
    | Rest·Altın | 3.6% | 10 | min `1` · max `23` |
    | Sip·V1 | 0.6% | 1 | min `35022` · max `35022` |
    | Ürt·Elitra | 33.3% | 7 | min `584` · max `3097` |
    | Ürt·Brango | 2.7% | 2 | min `1247` · max `2685` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 75.9% | 126 | min `172` · max `833091` |
    | Rest·Altın | 79.4% | 6 | min `1` · max `48` |
    | Sip·V1 | 87.8% | 35 | min `2` · max `4695` |
    | Rest·V2 | 100.0% | 1 | min `20` · max `20` |
    | Mezb·V3 | 100.0% | 6 | min `20` · max `368` |
    | Topt·V8 | 100.0% | 5 | min `5` · max `13768` |
    | eTic·Adım | 100.0% | 34 | min `1` · max `5095` |
    | eTic·DBMob | 100.0% | 15 | min `35` · max `67642` |
    | Ürt·Elitra | 42.9% | 7 | min `106` · max `13812` |
    | Ürt·Zelmira | 100.0% | 4 | min `191` · max `467` |
    | Ürt·Brango | 16.2% | 7 | min `564` · max `3547` |

??? abstract "KrediCariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 2.9% | 2 | min `2` · max `3` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 295 | min `08:36:56` · max `23:21:40` |
    | Rest·Altın | 100.0% | 213 | min `06:18:00` · max `21:19:00` |
    | Sip·V1 | 100.0% | 133 | min `08:36:42` · max `18:38:00` |
    | Rest·V2 | 100.0% | 195 | min `00:01:00` · max `23:58:00` |
    | Mezb·V3 | 100.0% | 12 | min `09:06:29` · max `15:35:58` |
    | Topt·V8 | 100.0% | 5 | min `11:21:16` · max `15:26:51` |
    | eTic·Adım | 100.0% | 48 | min `07:49:40` · max `18:19:33` |
    | eTic·DBMob | 100.0% | 18 | min `09:53:50` · max `18:10:11` |
    | Ürt·Elitra | 100.0% | 17 | min `09:04:08` · max `16:42:56` |
    | Ürt·Zelmira | 100.0% | 5 | min `10:53:52` · max `16:00:44` |
    | Ürt·Brango | 100.0% | 44 | min `09:20:39` · max `18:36:12` |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 57.3% | 105 | `213` (6); `138` (6); `208` (6); `124` (6); `365` (5); `195` (5); `268` (5); `3` (5) |
    | Rest·Altın | 61.0% | 62 | `1` (21); `3` (18); `2` (12); `4` (9); `6` (5); `115` (5); `18` (4); `25` (4) |
    | Sip·V1 | 44.8% | 30 | `no` (14); `31` (10); `23` (5); `10` (4); `11` (4); `2` (3); `8` (3); `7` (3) |
    | Rest·V2 | 99.6% | 83 | `16` (17); `1` (13); `17` (10); `29` (8); `2` (7); `36` (6); `58` (6); `15` (6) |
    | Mezb·V3 | 8.3% | 1 | `00002` (1) |
    | Topt·V8 | 20.0% | 1 | `11` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 68.2% | 150 | `TS[14 hane] nolu fatura kapatma işlemi` (125); `YF[14 hane] nolu fatura kapatma işlemi` (75); `TS[8 hane] nolu fatura kapatma işlemi` (12); `YF[8 hane] nolu fatura kapatma işlemi` (3); `yemek için` (3); `YEMEK İÇİN` (2); `m bey` (2); `AKBANK HAVALLE 12000` (1) |
    | Rest·Altın | 68.2% | 139 | `[16 hane] nolu fatura kapatma işlemi` (48); `FTS000000/001874 nolu fatura kapatma işlemi` (4); `FTS000000/000763 nolu fatura kapatma işlemi` (3); `FTS000000/001206 nolu fatura kapatma işlemi` (3); `FTS000000/007002 nolu fatura kapatma işlemi` (3); `FTS000000/012151 nolu fatura kapatma işlemi` (3); `27.02.2021 - 10 tutarındaki taksit peşinatı` (2); `00001 Seri nolu, 2021-03-17 tarihli belge.` (2) |
    | Sip·V1 | 81.2% | 89 | `FIS-069-000/0073 nolu fatura kapatma işlemi` (10); `FIS-069-000/0119 nolu fatura kapatma işlemi` (10); `aciklama` (8); `FIS-069-00 nolu fatura kapatma işlemi` (7); `DOLAR SATIŞ` (5); `[16 hane] nolu fatura kapatma işlemi` (4); `FIS-069-000/0002 nolu fatura kapatma işlemi` (4); `FIS-069-000/0065 nolu fatura kapatma işlemi` (4) |
    | Rest·V2 | 100.0% | 208 | `FTS000000/009283 nolu fatura kapatma işlemi` (7); `FTS000000/009670 nolu fatura kapatma işlemi` (6); `FTS000000/009669 nolu fatura kapatma işlemi` (6); `FTS000000/014370 nolu fatura kapatma işlemi` (5); `FTS000000/000001 nolu fatura kapatma işlemi` (4); `FTS000000/035735 nolu fatura kapatma işlemi` (4); `FTS000000/035818 nolu fatura kapatma işlemi` (4); `FTS000000/035831 nolu fatura kapatma işlemi` (4) |
    | Mezb·V3 | 100.0% | 9 | `KESİM ÖDEMESİ` (4); `[16 hane] nolu fatura kapatma işlemi` (3); `00002 nolu faturaya mahsuben` (1); `DALAK SATIŞI` (1); `YEVMİYE/ ÖMER ERGEN` (1); `KANTAR/CANER TAHSİLATI` (1); `KANTAR/GÖKHAN GÜNDÜZ` (1) |
    | Topt·V8 | 80.0% | 2 | `K.K.` (3); `FTS000000/000013 nolu fatura kapatma işlemi` (1) |
    | eTic·Adım | 97.9% | 32 | `NAKİT ÖDEME` (5); `TAHSİLAT` (4); `MUSTAFA ÇİFÇİBAŞI HESABINA` (3); `MEHMET ÇİFÇİBAŞI HESABINA` (3); `NAKİT ÖDENEN` (3); `NAKİT TAHSİLAT` (2); `ARALIK MUHASEBE ÜCRETİ` (2); `MUSTAFA ÇİFÇİBAŞI  HESABINA YATAN` (1) |
    | eTic·DBMob | 44.4% | 7 | `12000` (2); `25000` (1); `3000 KK` (1); `10,000 KK` (1); `3500 ESKİ+3000 TL DAHA ALACAKLARI VAR` (1); `FİS-MERKEZ/00020 nolu fatura kapatma işlemi` (1); `FİS-SUBE00/00075 nolu fatura kapatma işlemi` (1) |
    | Ürt·Elitra | 9.5% | 2 | `KS_DovizSatisE  (3450.00€ Kur =55.600000)` (1); `KS_DovizSatisE  (9120.00€ Kur =54.800000)` (1) |
    | Ürt·Zelmira | 40.0% | 2 | `BJM[13 hane] nolu fatura kapatma işlemi` (1); `MGF[13 hane] nolu fatura kapatma işlemi` (1) |
    | Ürt·Brango | 47.3% | 24 | `KS_DovizAlisA  (10000.00€ Kur =55.610300)` (5); `KS_DovizSatisE  (10000.00€ Kur =55.610300)` (3); `KS_DovizSatisE  (11000.00$ Kur =46.363600)` (3); `NAKİT ALINAN` (2); `KARŞENDEN ALINAN 300 BİN TL USDYE ÇEVRİLMİŞ 6800 USD 44,1176…` (2); `KS_DovizSatisE  (6800.00$ Kur =44.117600)` (2); `FİS[7 hane]/02198 nolu fatura kapatma işlemi` (1); `FİS[7 hane]/01869 nolu fatura kapatma işlemi` (1) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 71.3% | 157 | `669.99` (9); `3999.99` (6); `477.48` (6); `179.99` (6); `200` (5); `214.99` (5); `6974.99` (5); `800` (5) |
    | Rest·Altın | 81.2% | 80 | `1` (24); `120` (12); `110` (11); `1275.79` (9); `190` (9); `8930.53` (8); `115.3` (7); `170` (6) |
    | Sip·V1 | 78.5% | 63 | `1` (48); `0.5` (5); `0.14` (4); `0.15` (4); `2` (4); `73360` (3); `22713.95` (3); `5000` (3) |
    | Rest·V2 | 100.0% | 174 | `1425` (11); `315` (8); `300` (8); `1250` (6); `2000` (5); `1510` (5); `30` (4); `250` (4) |
    | Mezb·V3 | 50.0% | 6 | `8200` (1); `6450` (1); `40` (1); `5540` (1); `2675` (1); `50` (1) |
    | Topt·V8 | 60.0% | 3 | `3150` (1); `138231.8` (1); `1` (1) |
    | eTic·Adım | 25.0% | 11 | `20000` (2); `4500` (1); `100000` (1); `27100` (1); `3648.87` (1); `6500` (1); `1600` (1); `5000` (1) |
    | eTic·DBMob | 44.4% | 8 | `11965.24` (1); `10983.55` (1); `2980.89` (1); `1200` (1); `36799.99` (1); `1500` (1); `4024.31` (1); `3600` (1) |
    | Ürt·Elitra | 28.6% | 6 | `938819.43` (1); `80000` (1); `400000` (1); `441882.05` (1); `3000` (1); `1010000` (1) |
    | Ürt·Zelmira | 60.0% | 3 | `584.1` (1); `3204` (1); `40000` (1) |
    | Ürt·Brango | 33.8% | 13 | `556103` (8); `300000` (5); `45000.01` (2); `14400` (1); `106358.8` (1); `510000` (1); `509999.6` (1); `106640.2` (1) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 27.5% | 73 | `13000` (12); `1000` (4); `5000` (4); `400` (3); `200` (3); `1400` (2); `450` (2); `419.7` (1) |
    | Rest·Altın | 17.3% | 21 | `1275.79` (9); `115.3` (8); `8930.53` (6); `1` (5); `7` (2); `230.6` (2); `9338.78` (2); `1155` (1) |
    | Sip·V1 | 18.8% | 27 | `22713.95` (4); `33500` (3); `73360` (2); `21500` (2); `4638800` (1); `1408.83` (1); `2072` (1); `4640` (1) |
    | Mezb·V3 | 50.0% | 6 | `1` (1); `5000` (1); `200` (1); `50` (1); `2000` (1); `8820` (1) |
    | Topt·V8 | 40.0% | 2 | `3600` (1); `19948.18` (1) |
    | eTic·Adım | 75.0% | 27 | `30000` (4); `10000` (3); `2000` (2); `3000` (2); `8000` (2); `20000` (2); `45000` (1); `9000` (1) |
    | eTic·DBMob | 55.6% | 10 | `15000` (1); `11966.61` (1); `59296.11` (1); `24921.57` (1); `900` (1); `9943.77` (1); `6500` (1); `31433.32` (1) |
    | Ürt·Elitra | 47.6% | 7 | `10000` (4); `191820` (1); `3420` (1); `499776` (1); `460487.61` (1); `29821.66` (1); `287503.15` (1) |
    | Ürt·Zelmira | 40.0% | 2 | `5000` (1); `30000` (1) |
    | Ürt·Brango | 40.5% | 18 | `556103` (6); `300000` (5); `509999.6` (3); `299999.68` (2); `110000` (1); `209.38` (1); `14400` (1); `2055` (1) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 71.3% | 157 | `669.99` (9); `3999.99` (6); `477.48` (6); `179.99` (6); `200` (5); `214.99` (5); `6974.99` (5); `800` (5) |
    | Rest·Altın | 81.2% | 81 | `1` (25); `1275.79` (13); `120` (12); `110` (11); `190` (9); `115.3` (7); `170` (6); `165` (5) |
    | Sip·V1 | 78.5% | 62 | `1` (48); `0.5` (5); `0.14` (4); `0.15` (4); `2` (4); `2000` (3); `22713.95` (3); `5000` (3) |
    | Rest·V2 | 100.0% | 174 | `1425` (11); `315` (8); `300` (8); `1250` (6); `2000` (5); `1510` (5); `30` (4); `250` (4) |
    | Mezb·V3 | 50.0% | 6 | `8200` (1); `6450` (1); `40` (1); `5540` (1); `2675` (1); `50` (1) |
    | Topt·V8 | 60.0% | 3 | `3150` (1); `3500` (1); `1` (1) |
    | eTic·Adım | 25.0% | 11 | `20000` (2); `4500` (1); `100000` (1); `27100` (1); `3648.87` (1); `6500` (1); `1600` (1); `5000` (1) |
    | eTic·DBMob | 44.4% | 8 | `245` (1); `224.98` (1); `62` (1); `1200` (1); `36799.99` (1); `1500` (1); `93` (1); `3600` (1) |
    | Ürt·Elitra | 28.6% | 6 | `19350` (1); `80000` (1); `400000` (1); `9500` (1); `3000` (1); `1010000` (1) |
    | Ürt·Zelmira | 60.0% | 3 | `584.1` (1); `3204` (1); `40000` (1) |
    | Ürt·Brango | 33.8% | 16 | `11348.74` (6); `300000` (3); `10000` (2); `45000.01` (2); `14400` (1); `106358.8` (1); `510000` (1); `509999.6` (1) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 27.5% | 73 | `13000` (12); `1000` (4); `5000` (4); `400` (3); `200` (3); `1400` (2); `450` (2); `419.7` (1) |
    | Rest·Altın | 17.3% | 22 | `1275.79` (10); `115.3` (7); `1` (6); `8930.53` (4); `230.6` (2); `1334.11` (2); `1135.45` (2); `7` (1) |
    | Sip·V1 | 18.8% | 27 | `22713.95` (4); `33500` (3); `2000` (2); `21500` (2); `4638800` (1); `1408.83` (1); `2072` (1); `4640` (1) |
    | Mezb·V3 | 50.0% | 6 | `1` (1); `5000` (1); `200` (1); `50` (1); `2000` (1); `8820` (1) |
    | Topt·V8 | 40.0% | 2 | `3600` (1); `19948.18` (1) |
    | eTic·Adım | 75.0% | 27 | `30000` (4); `10000` (3); `2000` (2); `3000` (2); `8000` (2); `20000` (2); `45000` (1); `9000` (1) |
    | eTic·DBMob | 55.6% | 10 | `15000` (1); `241` (1); `1195.45` (1); `508` (1); `900` (1); `208` (1); `6500` (1); `31433.32` (1) |
    | Ürt·Elitra | 47.6% | 7 | `10000` (4); `191820` (1); `3420` (1); `9120` (1); `9900` (1); `29821.66` (1); `287503.15` (1) |
    | Ürt·Zelmira | 40.0% | 2 | `5000` (1); `30000` (1) |
    | Ürt·Brango | 40.5% | 23 | `10000` (3); `11348.74` (3); `300000` (3); `509999.6` (2); `110000` (1); `209.38` (1); `14400` (1); `2055` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (349) |
    | Rest·Altın | 100.0% | 2 | `TL` (240); `$` (37) |
    | Sip·V1 | 100.0% | 3 | `TL` (168); `€` (8); `$` (5) |
    | Rest·V2 | 100.0% | 1 | `TL` (261) |
    | Mezb·V3 | 100.0% | 1 | `TL` (12) |
    | Topt·V8 | 100.0% | 2 | `TL` (4); `£` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (48) |
    | eTic·DBMob | 100.0% | 2 | `$` (10); `TL` (8) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (15); `€` (3); `$` (3) |
    | Ürt·Zelmira | 100.0% | 2 | `TL` (4); `$` (1) |
    | Ürt·Brango | 100.0% | 3 | `TL` (39); `$` (18); `€` (17) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 14.8% | 6 | `7` (27); `7.3841` (5); `7.4` (3); `2` (3); `7.32` (2); `7.5176` (1) |
    | Sip·V1 | 9.4% | 6 | `36.68` (6); `35.77` (4); `37.5` (2); `38.05` (2); `38050` (2); `36.515` (1) |
    | Topt·V8 | 20.0% | 1 | `39.4948` (1) |
    | eTic·DBMob | 55.6% | 10 | `49.654` (1); `49.6015` (1); `49.0582` (1); `48.8377` (1); `48.8201` (1); `48.0788` (1); `47.8066` (1); `43.4224` (1) |
    | Ürt·Elitra | 38.1% | 5 | `55.6` (2); `54.8` (2); `46.5139` (2); `48.5178` (1); `51.7092` (1) |
    | Ürt·Zelmira | 20.0% | 1 | `50` (1) |
    | Ürt·Brango | 73.0% | 12 | `55.6103` (22); `46.363636` (8); `44.117647` (6); `48` (4); `40.90909` (4); `43.9926` (3); `43.6217` (2); `53.1794` (1) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 13.5% | 1 | `1` (47) |
    | Rest·Altın | 12.3% | 3 | `7` (16); `1` (16); `7.3841` (2) |
    | Sip·V1 | 3.9% | 3 | `36.68` (4); `37.5` (2); `36.515` (1) |
    | Mezb·V3 | 8.3% | 1 | `1` (1) |
    | Topt·V8 | 20.0% | 1 | `39.4948` (1) |
    | eTic·DBMob | 55.6% | 10 | `49.654` (1); `49.6015` (1); `49.0582` (1); `48.8377` (1); `48.8201` (1); `48.0788` (1); `47.8066` (1); `43.4224` (1) |
    | Ürt·Elitra | 19.0% | 3 | `46.5139` (2); `48.5178` (1); `54.8` (1) |
    | Ürt·Brango | 33.8% | 8 | `49.0013` (9); `55.6103` (5); `44.117647` (4); `43.9926` (2); `43.6217` (2); `46.363636` (1); `53.21` (1); `43.2721` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.4% | 1 | `TL` (347) |
    | Rest·Altın | 93.1% | 2 | `TL` (244); `$` (14) |
    | Sip·V1 | 97.2% | 3 | `TL` (169); `€` (6); `$` (1) |
    | Rest·V2 | 100.0% | 1 | `TL` (261) |
    | Mezb·V3 | 100.0% | 1 | `TL` (12) |
    | Topt·V8 | 100.0% | 2 | `TL` (4); `£` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (48) |
    | eTic·DBMob | 100.0% | 2 | `$` (10); `TL` (8) |
    | Ürt·Elitra | 85.7% | 3 | `TL` (14); `$` (3); `€` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (5) |
    | Ürt·Brango | 74.3% | 3 | `TL` (30); `$` (19); `€` (6) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 259 | `TS[14 hane]` (136); `YF[14 hane]` (95); `00019` (4); `FTS000002/00126` (4); `FTS000002/00319` (3); `FTS000002/00131` (3); `FTS000002/00073` (3); `FTS000002/00579` (2) |
    | Rest·Altın | 96.8% | 168 | `[16 hane]` (38); `00001` (22); `00002` (13); `00003` (7); `YOK00001` (5); `FTS000000/001874` (4); `00005` (3); `T[9 hane]/00005` (3) |
    | Sip·V1 | 100.0% | 106 | `FIS-069-000/0073` (10); `FIS-069-000/0119` (10); `FİŞ00001` (8); `FİŞ00003` (8); `FIS-069-000/0053` (6); `FİŞ00157` (4); `[16 hane]` (4); `FIS-069-000/0002` (4) |
    | Rest·V2 | 100.0% | 208 | `FTS000000/009283` (7); `FTS000000/009670` (6); `FTS000000/009669` (6); `FTS000000/014370` (5); `FTS000000/00001` (4); `FTS000000/035735` (4); `FTS000000/035818` (4); `FTS000000/035831` (4) |
    | Mezb·V3 | 100.0% | 12 | `00002` (1); `00104` (1); `00093` (1); `00076` (1); `00112` (1); `00044` (1); `00040` (1); `00041` (1) |
    | Topt·V8 | 100.0% | 5 | `00006` (1); `00003` (1); `00057` (1); `00004` (1); `FTS000000/000013` (1) |
    | eTic·Adım | 100.0% | 46 | `FİS[7 hane]/00226` (2); `FİS[7 hane]/00227` (2); `FİS[7 hane]/00243` (1); `FİS[7 hane]/00526` (1); `FİS[7 hane]/00510` (1); `FİS[7 hane]/00476` (1); `FİS[7 hane]/00461` (1); `FİS[7 hane]/00452` (1) |
    | eTic·DBMob | 100.0% | 18 | `MFİS000000/00174` (1); `MFİS000000/00166` (1); `MFİS000000/00163` (1); `MFİS000000/00147` (1); `MFİS000000/00534` (1); `MFİS000000/00530` (1); `MFİS000000/00137` (1); `MFİS000000/00450` (1) |
    | Ürt·Elitra | 100.0% | 16 | `ELT-013-00/00167` (3); `ELT-013-00/00005` (2); `ELT-013-00/00002` (2); `ELT-013-00/00034` (2); `ELT-013-00/00181` (1); `ELT-013-00/00052` (1); `ELT-013-00/00131` (1); `ELT-013-00/00048` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `00002` (2); `00094` (1); `00054` (1); `00005` (1) |
    | Ürt·Brango | 100.0% | 21 | `FİS[7 hane]/00002` (17); `FİS[7 hane]/00001` (12); `FİS[7 hane]/00004` (10); `FİS[7 hane]/00005` (7); `FİS[7 hane]/00003` (6); `FİS[7 hane]/00010` (5); `FİS[7 hane]/00006` (3); `FİS[7 hane]/01614` (1) |

??? abstract "KasaFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 4.7% | 7 | min `0` · max `7` |
    | Sip·V1 | 1.7% | 2 | min `0` · max `19` |
    | Ürt·Elitra | 33.3% | 5 | min `0` · max `21` |

??? abstract "MASRAFCARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.4% | 7 | `Na***` (6); `a6***` (1); `2f***` (1); `c6***` (1); `7d***` (1); `f0***` (1); `5e***` (1) |
    | Sip·V1 | 16.6% | 3 | `Na***` (28); `9a***` (1); `49***` (1) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `KS_Tahsil` (241); `KS_BankayaYatan` (71); `KS_Odeme` (24); `KS_BankadanCekilen` (11); `KS_AcilisKarti` (2) |
    | Rest·Altın | 100.0% | 17 | `KS_Tahsil` (198); `KS_Odeme` (22); `KS_VirmanBorc` (8); `KS_VirmanAlacak` (8); `KS_AcilisKarti` (7); `KS_TaksitTahsilat` (5); `KS_BankayaYatan` (5); `KS_BankadanCekilen` (5) |
    | Sip·V1 | 100.0% | 10 | `KS_Tahsil` (132); `KS_Odeme` (27); `KS_VirmanBorc` (6); `KS_VirmanAlacak` (6); `KS_DovizAlisE` (3); `KS_DovizAlis` (3); `KS_SenetTahsil` (1); `KS_DovizSatisA` (1) |
    | Rest·V2 | 100.0% | 1 | `KS_Tahsil` (261) |
    | Mezb·V3 | 100.0% | 2 | `KS_Odeme` (6); `KS_Tahsil` (6) |
    | Topt·V8 | 100.0% | 2 | `KS_Tahsil` (3); `KS_Odeme` (2) |
    | eTic·Adım | 100.0% | 2 | `KS_Odeme` (36); `KS_Tahsil` (12) |
    | eTic·DBMob | 100.0% | 2 | `KS_Odeme` (10); `KS_Tahsil` (8) |
    | Ürt·Elitra | 100.0% | 6 | `KS_Odeme` (9); `KS_BankadanCekilen` (6); `KS_DovizSatisA` (2); `KS_DovizSatis` (2); `KS_BankayaYatan` (1); `KS_AcilisKarti` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `KS_Tahsil` (3); `KS_Odeme` (2) |
    | Ürt·Brango | 100.0% | 10 | `KS_VirmanAlacak` (11); `KS_VirmanBorc` (11); `KS_DovizAlisE` (10); `KS_DovizAlis` (10); `KS_Odeme` (9); `KS_DovizSatisA` (9); `KS_DovizSatis` (9); `KS_Tahsil` (3) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.7% | 11 | `2026_03` (61); `2026_07` (48); `2026_06` (39); `2026_01` (37); `2026_08` (28); `2026_10` (27); `2026_02` (27); `2026_04` (25) |
    | Rest·Altın | 98.6% | 30 | `2021_02` (44); `2021_03` (43); `2025_03` (24); `2025_05` (20); `2025_02` (15); `2023_02` (11); `2025_07` (10); `2025_09` (10) |
    | Sip·V1 | 98.9% | 12 | `2026_04` (55); `2025_01` (39); `2026_05` (19); `2026_02` (17); `2025_03` (14); `2025_04` (11); `2026_06` (11); `2025_02` (6) |
    | Rest·V2 | 100.0% | 36 | `2026_03` (32); `2025_12` (25); `2026_05` (25); `2026_01` (21); `2024_08` (15); `2023_08` (12); `2023_07` (10); `2025_08` (10) |
    | Mezb·V3 | 100.0% | 3 | `2026_01` (7); `2026_02` (4); `2026_11` (1) |
    | Topt·V8 | 100.0% | 5 | `2024_01` (1); `2024_02` (1); `2024_07` (1); `2024_03` (1); `2026_05` (1) |
    | eTic·Adım | 100.0% | 11 | `2026_07` (8); `2026_04` (8); `2026_06` (6); `2026_05` (5); `2026_10` (4); `2026_09` (4); `2026_02` (4); `2026_01` (4) |
    | eTic·DBMob | 100.0% | 8 | `2026_01` (5); `2026_10` (3); `2026_09` (3); `2026_08` (3); `2026_11` (1); `2026_06` (1); `2026_03` (1); `2026_02` (1) |
    | Ürt·Elitra | 100.0% | 7 | `2026_10` (6); `2026_08` (4); `2026_06` (4); `2026_02` (4); `2026_09` (1); `2026_03` (1); `2026_01` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `2026_01` (2); `2026_10` (1); `2026_07` (1); `2026_02` (1) |
    | Ürt·Brango | 100.0% | 8 | `2026_09` (27); `2026_02` (18); `2026_06` (17); `2026_03` (4); `2026_05` (3); `2026_01` (3); `2026_11` (1); `2026_07` (1) |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.4% | 1 | `+` (1) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.3% | 1 | min `-1` · max `-1` |
    | Sip·V1 | 35.9% | 2 | min `-1` · max `267` |
    | Ürt·Brango | 6.8% | 1 | min `580` · max `580` |

??? abstract "Fatura_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.0% | 7 | `87EEDA41-C569-4C0B-9D57-4FDA026701B4` (1); `0424A643-C5C4-426C-B994-74844D4723CA` (1); `AF67D69C-A740-4E4C-A6E2-58292DB21CEC` (1); `4776D2AD-5A13-42BD-8DC6-A7CE7ECB909F` (1); `7F1DC4EC-6E62-4F1B-9F17-CEC2054C5A71` (1); `084A8444-391D-49CD-91F1-ED[10 haneli numara]` (1); `E401BC01-76A9-4900-BF5A-F49A815B8964` (1) |
    | Rest·Altın | 5.8% | 16 | `772B8E4D-4D84-475F-933C-688BEC064C34` (1); `23C2C710-CB9A-40A3-942A-45EFF[7 hane]` (1); `2EE690F8-D858-4177-B5E8-C3E1B58DA925` (1); `265B91C4-F870-490F-9EA9-F75D6D2AE0BB` (1); `9AC7C944-272A-4A1F-AE61-4421F35FE439` (1); `815A19F9-FDB6-4416-85B1-373B50889FAF` (1); `F5B3548E-EB6C-46AE-8192-98A5E2B615E8` (1); `BF5E1A0C-8531-491E-BD9F-853DDEECFEB1` (1) |
    | Ürt·Brango | 1.4% | 1 | `F9DDAA67-EB87-4FDA-B753-718BFC97661B` (1) |

??? abstract "KasaIslem_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 5.4% | 19 | `F17D9238-3EC7-4FC2-A1C7-[10 haneli numara]B8` (1); `EFAFCBB2-205C-4971-9932-4177C774F4FA` (1); `C563D82F-702D-44C5-80B4-C592C62D9359` (1); `DA319EB7-62E1-49CD-A2EB-986AC4D03A44` (1); `C094A434-BFB5-4968-9C73-ABE89BAE2CBB` (1); `5C69B1A9-F17C-47CD-8881-B382DE34E573` (1); `FA9EF44A-3DFC-41C2-A93B-D3E3DE3DE9ED` (1); `054BA5B7-A8CD-4DFC-B17F-3A00C90FAFD3` (1) |
    | Rest·Altın | 5.8% | 16 | `312618E6-9BDB-4AD9-AE32-0A5D784F11AA` (1); `E3F32772-8E02-4BA3-A312-AF916D45BB36` (1); `49DD4741-EC39-4EDC-AA46-8AE6A71B3831` (1); `BCB48F51-F68B-4DA6-A14E-189762B8CC65` (1); `1C9B71A7-9165-4210-B064-248A8D68595B` (1); `DD94CF54-8C43-4D0B-AE8E-E24D5739A44F` (1); `B6D2295E-1D4C-4F3E-8EE2-8314F2D0934E` (1); `AB463AAD-728C-497C-B13D-E7D[8 hane]C` (1) |
    | Mezb·V3 | 8.3% | 1 | `59ED6B25-C3E3-48E7-AD36-5983A67E5306` (1) |
    | eTic·Adım | 16.7% | 8 | `F84DAFDD-AE5B-47C2-B0C9-ACBB[8 hane]` (1); `1FCFF4BA-FDD8-4AA7-A55C-755F2E578AD0` (1); `3D03C86C-F53C-4B38-876F-CDF29E70C01A` (1); `BD48B020-B06D-49F3-B463-DC848E54AD57` (1); `15A19D18-DF5A-43E1-B8B5-742D6CE5FB90` (1); `0F085A2F-765C-46CF-8406-79D31A52BC98` (1); `EF9727CF-32B2-4864-AB50-7E298182A8D3` (1); `5FB0829D-D340-4789-AB65-36104EDE887A` (1) |
    | eTic·DBMob | 55.6% | 10 | `26826A75-04FD-4DC6-8F11-BDF551D74F89` (1); `C8E31DC4-8E7B-4DD2-9AE5-67AC12C65311` (1); `1167AA48-B829-4C73-89CF-A14DBEBD18A5` (1); `1A012A41-03CF-476B-9056-2A139ABB349D` (1); `6855D3C0-D478-4B4D-9A7D-755CF53309E1` (1); `A554204F-F95E-4133-9DC5-DEBE9CE18878` (1); `7C6A7154-6963-4B28-A0C7-7124D0D0CF55` (1); `99DC5A88-F313-4392-85D0-2A07C9CCFAD6` (1) |
    | Ürt·Elitra | 33.3% | 7 | `DAF1ACDE-963A-4E14-B3B9-F37704A9DDF5` (1); `E238338F-8775-49DC-8DF7-22B68E7C67C8` (1); `790D6772-8BAE-472D-91AD-373FBAD99FFB` (1); `D0AACFA7-1466-4467-A66C-2496D41441EC` (1); `F7E2E696-9EB4-4766-9BEE-4C4B13BDBF4A` (1); `853AD05E-4182-4D3A-A570-E8D1CAA42472` (1); `E0D4BF5D-B3CA-4C24-AD77-72FC6132F212` (1) |
    | Ürt·Brango | 1.4% | 1 | `4FE13202-5F50-412A-8B99-92F[9 hane]` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 349 | 2026-10-20 07:34:43 |
| Rest·Altın | restoran | 277 | 2026-08-07 17:33:19 |
| Sip·V1 | siparis | 181 | 2026-07-11 11:58:19 |
| Rest·V2 | restoran | 261 | 2026-08-08 15:35:09 |
| Mezb·V3 | mezbaha | 12 | 2026-08-01 18:52:00 |
| Topt·V8 | toptan | 5 | 2026-08-08 15:37:31 |
| eTic·Adım | eticaret | 48 | 2026-09-11 16:50:23 |
| eTic·DBMob | eticaret | 18 | 2026-06-25 12:05:23 |
| Ürt·Elitra | uretim | 21 | 2026-09-22 10:04:13 |
| Ürt·Zelmira | uretim | 5 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 74 | 2026-10-06 23:32:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KASAISLEM_DEL.md`</small>
