# STOKFISIDT_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen stok fişi satırlarının arşivi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokFisiDT_ID` | int |  |  | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 2 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 3 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | · |  |  |  |  | · | 32.5 |  | · | **100.0** | · |
| 4 | `StokFisiDT_FID` | int | ✓ | → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ | 8.4 |  |  |  |  | · | · |  | · | · | · |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 6 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | · |  |  |  |  | · | · |  | · | · | · |
| 7 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ | · |  |  |  |  | · | **51.2** |  | **100.0** | · | · |
| 8 | `FFFaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_ | · |  |  |  |  | · | · |  | · | · | · |
| 9 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · |  |  |  |  | · | · |  | · | · | · |
| 10 | `FasonDT_FID` | int | ✓ | → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_ | · |  |  |  |  | · | · |  | · | · | · |
| 11 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **99.0** |  |  |  |  | **100.0** | **99.7** |  | **100.0** | **98.7** | **100.0** |
| 12 | `Depolar_FID2` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | 8.4 |  |  |  |  | · | · |  | · | · | · |
| 13 | `TMP_Serino` | int | ✓ |  | 4.1 |  |  |  |  | · | · |  | · | · | · |
| 14 | `ISLEMTARIHI` | datetime | ✓ |  | **100.0** |  |  |  |  | **100.0** | **99.7** |  | **100.0** | **98.7** | **100.0** |
| 15 | `DONEM` | varchar(10) | ✓ |  | 40.1 |  |  |  |  | **99.4** | **67.5** |  | **100.0** | · | · |
| 16 | `TURU` | varchar(10) | ✓ |  | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 17 | `CARIKODU` | varchar(10) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 18 | `ACIKLAMA` | varchar(100) | ✓ |  | **100.0** |  |  |  |  | **89.8** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 19 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  | **71.4** |  |  |  |  | **89.8** | 9.4 |  | 14.6 | · | **100.0** |
| 20 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  | 23.6 |  |  |  |  | 10.2 | **57.2** |  | **74.2** | 2.5 | · |
| 21 | `MIKTARI` | decimal(18,6) | ✓ |  | **95.0** |  |  |  |  | **100.0** | **97.9** |  | **88.8** | **100.0** | **100.0** |
| 22 | `REFBIRIMI` | varchar(10) | ✓ |  | **100.0** |  |  |  |  | **100.0** | **67.5** |  | **96.6** | · | **100.0** |
| 23 | `REFCARP` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  | **100.0** | **67.8** |  | **100.0** | 2.5 | **100.0** |
| 24 | `BIRIMI` | varchar(10) | ✓ |  | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 25 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  | 25.7 |  |  |  |  | **89.8** | 35.9 |  | **91.0** | · | **100.0** |
| 26 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  |  |  |  | **100.0** | **67.5** |  | **100.0** | · | **100.0** |
| 27 | `TOPLAM` | decimal(18,6) | ✓ |  | 25.7 |  |  |  |  | **89.8** | 35.0 |  | **79.8** | · | **100.0** |
| 28 | `OZELKOD` | varchar(20) | ✓ |  | · |  |  |  |  | · | · |  | 37.1 | · | · |
| 29 | `MASRAF` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 30 | `IND` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 31 | `INDTL` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 32 | `KDV` | decimal(18,6) | ✓ |  | 34.4 |  |  |  |  | · | 0.2 |  | 23.6 | · | · |
| 33 | `KDVTL` | decimal(18,6) | ✓ |  | 10.0 |  |  |  |  | · | 26.1 |  | 25.8 | · | · |
| 34 | `FATURANO` | varchar(20) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 35 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  | 25.4 |  |  |  |  | **89.8** | 35.9 |  | **91.0** | · | **100.0** |
| 36 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  | 10.0 |  |  |  |  | **89.8** | 35.0 |  | **79.8** | · | **100.0** |
| 37 | `IND2` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 38 | `IND3` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 39 | `IND4` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 40 | `SEVKTARIHI` | datetime | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 41 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  | 16.1 |  |  |  |  | **89.8** | 35.3 |  | **91.0** | · | **100.0** |
| 42 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  | 16.0 |  |  |  |  | **89.2** | 35.0 |  | **79.8** | · | · |
| 43 | `IRSALIYETARIHI` | datetime | ✓ |  | **100.0** |  |  |  |  | **89.8** | **99.7** |  | **100.0** | **98.7** | **100.0** |
| 44 | `SATICIPRIMORANI` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 45 | `SATICIPRIMI` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 46 | `KODU` | varchar(30) | ✓ |  | **99.0** |  |  |  |  | **89.8** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 47 | `KALAN` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 48 | `ALTIND` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 49 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ |  | 15.9 |  |  |  |  | **89.8** | 35.9 |  | **91.0** | · | **100.0** |
| 50 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ |  | 15.9 |  |  |  |  | **89.8** | 35.0 |  | **79.8** | · | **100.0** |
| 51 | `OZELKOD2` | varchar(20) | ✓ |  | · |  |  |  |  | · | · |  | 37.1 | · | · |
| 52 | `SATIR` | varchar(8) | ✓ |  | 4.6 |  |  |  |  | 10.2 | · |  | 37.1 | · | · |
| 53 | `OTV` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 54 | `OTVTUTARI` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 55 | `BARKOD` | varchar(30) | ✓ |  | 16.3 |  |  |  |  | · | · |  | · | · | · |
| 56 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  | 23.7 |  |  |  |  | **89.2** | 35.0 |  | **79.8** | · | · |
| 57 | `IR_SATIR` | varchar(8) | ✓ |  | 26.2 |  |  |  |  | · | **67.5** |  | **70.8** | · | · |
| 58 | `TEVKIFAT` | bit | ✓ |  | 4.6 |  |  |  |  | · | · |  | · | · | · |
| 59 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 60 | `SEVIYE` | smallint | ✓ |  | · |  |  |  |  | · | 11.1 |  | · | · | · |
| 61 | `KALANTUTAR` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 62 | `FFTUTARI` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 63 | `BAGLIMASRAF` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 64 | `ISLEMTIPI` | varchar(25) | ✓ |  | · |  |  |  |  | 10.2 | **67.1** |  | **100.0** | · | · |
| 65 | `LOKASYON` | varchar(20) | ✓ |  | · |  |  |  |  | · | · |  | 41.6 | · | · |
| 66 | `KARSILOKASYON` | varchar(20) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 67 | `CARIADI` | varchar(75) | ✓ |  | · |  |  |  |  | · | 32.2 |  | · | **98.7** | · |
| 68 | `EKFIYAT1` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 69 | `EKFIYAT2` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 70 | `EKACIKLAMA` | varchar(60) | ✓ |  | · |  |  |  |  | · | 32.2 |  | · | **98.7** | · |
| 71 | `OZELKOD3` | varchar(20) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 72 | `EKALAN` | varchar(5) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 73 | `TOTALSTOK` | decimal(18,6) | ✓ |  | 30.1 |  |  |  |  | 10.2 | 14.7 |  | · | · | · |
| 74 | `SATIRTUTARI` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 75 | `SATIRKARI` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · | · |
| 76 | `STOKDOVIZI` | varchar(10) | ✓ |  | 18.8 |  |  |  |  | 10.2 | **67.3** |  | **100.0** | · | · |
| 77 | `IS_IRSALIYEDEN` | bit | ✓ |  | 9.5 |  |  |  |  | · | **52.6** |  | **100.0** | · | · |
| 78 | `Seriler_FID` | int | ✓ | → [SERILER](../tablolar/SERILER.md) _(ad kuralından tahmin)_ | · |  |  |  |  | · | · |  | · | · | · |
| 79 | `ISLEMKODU` | varchar(25) | ✓ |  | **100.0** |  |  |  |  | **100.0** | **68.0** |  | **100.0** | 2.5 | **100.0** |
| 80 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  |  | · | · |  | · | · | · |
| 81 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  |  | · | · |  | · | · | · |
| 82 | `OzelKod3_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  |  | · | · |  | · | · | · |
| 83 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  | 9.8 |  |  |  |  | · | 35.9 |  | **91.0** | · | · |
| 84 | `GC_Tipi` | smallint | ✓ |  | 34.5 |  |  |  |  | 10.2 | **99.7** |  | **100.0** | **98.7** | · |
| 85 | `DeleteDateTime` | datetime | ✓ |  | 40.5 |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `FFFaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `FasonDT_FID` → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Depolar_FID2` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Seriler_FID` → [SERILER](../tablolar/SERILER.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKFISIDT_DEL"] -->|StokFisi_FID| n1["STOKFISI"]
    n0["STOKFISIDT_DEL"] -->|Fatura_FID| n2["FATURA"]
    n0["STOKFISIDT_DEL"] -->|StokFisiDT_FID| n3["STOKFISIDT"]
    n0["STOKFISIDT_DEL"] -->|StokKart_FID| n4["STOKKART"]
    n0["STOKFISIDT_DEL"] -->|CariKart_FID| n5["CARIKART"]
    n0["STOKFISIDT_DEL"] -->|SiparisDT_FID| n6["SIPARISDT"]
    n0["STOKFISIDT_DEL"] -->|FFFaturaDT_FID| n7["FATURADT"]
    n0["STOKFISIDT_DEL"] -->|IndMasHiz_FID| n8["INDMASHIZ"]
    n0["STOKFISIDT_DEL"] -->|FasonDT_FID| n9["FASONDT"]
    n0["STOKFISIDT_DEL"] -->|Depolar_FID| n10["DEPOLAR"]
    n0["STOKFISIDT_DEL"] -->|Depolar_FID2| n10["DEPOLAR"]
    n0["STOKFISIDT_DEL"] -->|Seriler_FID| n11["SERILER"]
    n0["STOKFISIDT_DEL"] -->|OzelKod_FID| n12["OZELLIST"]
    n0["STOKFISIDT_DEL"] -->|OzelKod2_FID| n12["OZELLIST"]
    n0["STOKFISIDT_DEL"] -->|OzelKod3_FID| n12["OZELLIST"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__STOKFISIDT_DEL | CLUSTERED | ✓ | ✓ | StokFisiDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokFisiDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4007 | min `2` · max `31498` |
    | Topt·V8 | 100.0% | 157 | min `1` · max `157` |
    | eTic·Adım | 100.0% | 969 | min `401` · max `99049` |
    | Ürt·Elitra | 100.0% | 89 | min `81094` · max `413326` |
    | Ürt·Zelmira | 100.0% | 319 | min `732` · max `11520` |
    | Ürt·Brango | 100.0% | 1 | min `413` · max `413` |

??? abstract "StokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 172 | min `1` · max `2877` |
    | Topt·V8 | 100.0% | 14 | min `1` · max `14` |
    | eTic·Adım | 100.0% | 191 | min `2` · max `27207` |
    | Ürt·Elitra | 100.0% | 34 | min `10004` · max `55592` |
    | Ürt·Zelmira | 100.0% | 109 | min `66` · max `5934` |
    | Ürt·Brango | 100.0% | 1 | min `3` · max `3` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 32.5% | 8 | min `1633` · max `13512` |
    | Ürt·Zelmira | 100.0% | 27 | min `10` · max `4751` |

??? abstract "StokFisiDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.4% | 335 | min `11461` · max `31497` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2488 | min `42` · max `301418` |
    | Topt·V8 | 100.0% | 142 | min `32` · max `12716` |
    | eTic·Adım | 100.0% | 171 | min `3` · max `1329` |
    | Ürt·Elitra | 100.0% | 42 | min `73` · max `16341` |
    | Ürt·Zelmira | 100.0% | 147 | min `372` · max `2283` |
    | Ürt·Brango | 100.0% | 1 | min `6471` · max `6471` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 51.2% | 50 | min `11615` · max `39269` |
    | Ürt·Elitra | 100.0% | 10 | min `85771` · max `93187` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.0% | 3 | min `1` · max `3` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 99.7% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Zelmira | 98.7% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 1 | min `1` · max `1` |

??? abstract "Depolar_FID2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.4% | 2 | `2` (326); `1` (9) |

??? abstract "TMP_Serino"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.1% | 104 | `-8423793` (2); `-8423791` (2); `-8423781` (2); `-8423752` (2); `-8423748` (2); `-8423737` (2); `-8423736` (2); `-8423735` (2) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 61 | min `2026-01-01T00:00:00` · max `2026-09-27T00:00:00` |
    | Topt·V8 | 100.0% | 2 | min `2024-01-02T00:00:00` · max `2026-03-23T00:00:00` |
    | eTic·Adım | 99.7% | 36 | min `2026-01-07T00:00:00` · max `2026-11-11T00:00:00` |
    | Ürt·Elitra | 100.0% | 4 | min `2026-02-23T00:00:00` · max `2026-09-16T00:00:00` |
    | Ürt·Zelmira | 98.7% | 24 | min `2026-01-06T00:00:00` · max `2026-11-13T00:00:00` |
    | Ürt·Brango | 100.0% | 1 | min `2026-01-05T00:00:00` · max `2026-01-05T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 40.1% | 9 | `Şubat` (649); `Ocak` (385); `Nisan` (256); `Mart` (175); `Mayıs` (78); `Haziran` (38); `Eylül` (16); `Temmuz` (6) |
    | Topt·V8 | 99.4% | 2 | `Ocak` (140); `Mart` (16) |
    | eTic·Adım | 67.5% | 11 | `Şubat` (170); `Haziran` (129); `Mart` (86); `Ocak` (85); `Temmuz` (67); `Mayıs` (29); `Ağustos` (26); `Ekim` (21) |
    | Ürt·Elitra | 100.0% | 4 | `Mart` (43); `Şubat` (34); `Eylül` (6); `Haziran` (6) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Stok` (4005); `Masraf` (2) |
    | Topt·V8 | 100.0% | 1 | `Stok` (157) |
    | eTic·Adım | 100.0% | 1 | `Stok` (969) |
    | Ürt·Elitra | 100.0% | 1 | `Stok` (89) |
    | Ürt·Zelmira | 100.0% | 1 | `Stok` (319) |
    | Ürt·Brango | 100.0% | 1 | `Stok` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2527 | `Slipstop Cherish Kız Çocuk Deniz Ve Havuz Ayakkabısı Pembe S…` (16); `Babyjem Toz Mama Kabı Beyaz 496` (16); `Jadeer Serkon Kız Çocuk Bolero Ekru M 0871` (14); `Otri Bebe Nazal Aspiratör Yedek Ucu` (13); `Andywawa Kız Bebek Müslin Elbise Takım Lila AC25574` (13); `Wee Baby Güvenlikli Yumuşak Kulak Çubuğu 60 Adet 894` (12); `Lansinoh Lanolin Göğüs Kremi 40 Gr` (12); `Otri Monodoz İzotonik Ve Steril Deniz Suyu 5 Ml x 20 Adet` (12) |
    | Topt·V8 | 89.8% | 132 | `İADE` (3); `PETEK PANEL 1000X1000X18 MM` (2); `NAKLİYE` (2); `KLİŞE` (2); `PALET` (2); `TUTKAL` (2); `PETEK PANEL 1000X1000X25 MM` (2); `İHRACAT İLAVE ARAÇ` (2) |
    | eTic·Adım | 100.0% | 177 | `KOL KLAPA    AHŞAP` (78); `SAFİR KOL  SİYAH` (27); `ELMAS KOL SOL    CAPPUCCİNO` (25); `ELMAS KOL CAPPUCCİNO  SAĞ` (25); `SAFİR-İNCİ TEKLİ OTURUM    SİYAH` (25); `ŞERİT.` (24); `ASPİRİN NAYLON 105CM.` (24); `ŞERİT KANCASI` (23) |
    | Ürt·Elitra | 100.0% | 42 | `SİDE BERJER` (6); `SİDE KANEPE 3'LÜ` (6); `SİDE KOLTUK (33BB)` (6); `MABEL 3'LÜ KANEPE` (4); `DİANA TEKLİ` (3); `DİANA 3'LÜ KANEPE` (3); `18 DNS STD RULO 145*1,5 (1 RULO: 70 MT)` (3); `OSB 15 MM 122*244 (CM)` (3) |
    | Ürt·Zelmira | 100.0% | 147 | `BELLA ÇALIŞMA MASASI 3 / 3` (7); `BELLA ÇALIŞMA MASASI 3 / 2` (7); `BELLA ÇALIŞMA MASASI 3 /1` (7); `LİNEA KOMODİN 2 / 2` (6); `LİNEA KOMODİN 2 / 1` (6); `BELLA KOMODİN 2 / 2` (5); `BELLA KOMODİN 2 / 1` (5); `PRONTO RANZA BEYAZ-MEŞE 6 / 6` (4) |
    | Ürt·Brango | 100.0% | 1 | `HASTANE KOL` (1) |

??? abstract "GIRENMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 71.4% | 23 | `1` (987); `2` (581); `3` (458); `4` (342); `5` (175); `6` (126); `7` (59); `8` (43) |
    | Topt·V8 | 89.8% | 108 | `1` (15); `2` (4); `10` (4); `8` (3); `3` (3); `36` (2); `7` (2); `17` (2) |
    | eTic·Adım | 9.4% | 23 | `1` (38); `2` (14); `5` (5); `51` (4); `52` (4); `3` (3); `50` (3); `428` (3) |
    | Ürt·Elitra | 14.6% | 1 | `1` (13) |
    | Ürt·Brango | 100.0% | 1 | `15853` (1) |

??? abstract "CIKANMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.6% | 20 | `1` (558); `2` (125); `4` (70); `3` (65); `5` (38); `6` (27); `7` (21); `8` (10) |
    | Topt·V8 | 10.2% | 7 | `22.132` (10); `182.36` (1); `182.38` (1); `136.36` (1); `132` (1); `88.2` (1); `88.99` (1) |
    | eTic·Adım | 57.2% | 100 | `1` (109); `2` (87); `6` (42); `4` (42); `3` (33); `5` (30); `8` (20); `12` (13) |
    | Ürt·Elitra | 74.2% | 17 | `1` (26); `2` (20); `4` (4); `12` (2); `0.1` (2); `3` (1); `2.5` (1); `0.0441` (1) |
    | Ürt·Zelmira | 2.5% | 3 | `1` (6); `30` (1); `5` (1) |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.0% | 33 | `1` (1543); `2` (705); `3` (522); `4` (411); `5` (213); `6` (152); `7` (80); `8` (53) |
    | Topt·V8 | 100.0% | 115 | `1` (15); `22.132` (10); `2` (4); `10` (4); `8` (3); `3` (3); `36` (2); `7` (2) |
    | eTic·Adım | 97.9% | 104 | `1` (189); `2` (152); `6` (66); `5` (62); `4` (62); `3` (54); `10` (40); `8` (22) |
    | Ürt·Elitra | 88.8% | 17 | `1` (39); `2` (20); `4` (4); `12` (2); `0.1` (2); `3` (1); `2.5` (1); `0.0441` (1) |
    | Ürt·Zelmira | 100.0% | 29 | `1` (151); `2` (33); `20` (12); `15` (10); `39` (9); `10` (8); `40` (8); `7` (8) |
    | Ürt·Brango | 100.0% | 1 | `15853` (1) |

??? abstract "REFBIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Adet` (4004); `Adet-0` (1) |
    | Topt·V8 | 100.0% | 3 | `Adet` (100); `Kg` (55); `Mt` (2) |
    | eTic·Adım | 67.5% | 11 | `Adet` (509); `Takım` (40); `Metre` (37); `Kg` (15); `santimetre` (11); `Gram` (11); `GRAM` (10); `CM` (10) |
    | Ürt·Elitra | 96.6% | 5 | `ADET` (62); `TAKIM` (15); `MT` (5); `KG` (3); `M3` (1) |
    | Ürt·Brango | 100.0% | 1 | `Adet` (1) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (4005) |
    | Topt·V8 | 100.0% | 1 | `1` (157) |
    | eTic·Adım | 67.8% | 5 | `1` (605); `0.01` (48); `0.029736` (2); `0.03599` (1); `6` (1) |
    | Ürt·Elitra | 100.0% | 1 | `1` (89) |
    | Ürt·Zelmira | 2.5% | 1 | `1` (8) |
    | Ürt·Brango | 100.0% | 1 | `1` (1) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Adet` (4004); `Adet-0` (1) |
    | Topt·V8 | 100.0% | 3 | `Adet` (100); `Kg` (55); `Mt` (2) |
    | eTic·Adım | 100.0% | 10 | `Adet` (815); `Takım` (45); `Metre` (39); `Kg` (15); `CM` (12); `GRAM` (12); `santimetre` (12); `Gram` (11) |
    | Ürt·Elitra | 100.0% | 5 | `ADET` (65); `TAKIM` (15); `MT` (5); `KG` (3); `M3` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Adet` (319) |
    | Ürt·Brango | 100.0% | 1 | `Adet` (1) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 25.7% | 210 | `619.99` (49); `519.48` (24); `272.9` (24); `207.79` (22); `689.99` (21); `684.99` (20); `469.99` (20); `299.9` (19) |
    | Topt·V8 | 89.8% | 126 | `600` (4); `14.5` (3); `100` (2); `5500` (2); `11.5` (2); `200` (2); `11` (2); `2` (2) |
    | eTic·Adım | 35.9% | 140 | `19` (40); `8.8` (23); `358.9112` (12); `23.383` (10); `35` (9); `125` (7); `203.4` (7); `68.33022` (6) |
    | Ürt·Elitra | 91.0% | 53 | `4059.03` (6); `5944.85` (6); `10003.88` (6); `675` (3); `180` (3); `0.52` (2); `228` (2); `918.19` (2) |
    | Ürt·Brango | 100.0% | 1 | `65` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (4007) |
    | Topt·V8 | 100.0% | 1 | `TL` (157) |
    | eTic·Adım | 67.5% | 1 | `TL` (654) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (89) |
    | Ürt·Brango | 100.0% | 1 | `TL` (1) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 25.7% | 268 | `519.48` (24); `207.79` (22); `2479.96` (20); `1227.27` (16); `545.8` (16); `619.99` (15); `684.99` (14); `639.99` (14) |
    | Topt·V8 | 89.8% | 138 | `600` (2); `5500` (2); `1000` (2); `6815` (1); `55723.89` (1); `2678.308191` (1); `5348.7` (1); `171876.8` (1) |
    | eTic·Adım | 35.0% | 226 | `57` (10); `38` (9); `8.8` (8); `19` (7); `637.5` (4); `1086.3` (4); `758.316` (4); `1215.916` (4) |
    | Ürt·Elitra | 79.8% | 54 | `8118.06` (6); `11889.7` (6); `576` (3); `12.38` (2); `1824` (2); `918.19` (2); `8.04` (2); `8651.01` (2) |
    | Ürt·Brango | 100.0% | 1 | `1030445` (1) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 37.1% | 6 | `135365` (8); `135367` (7); `155420` (6); `135363` (6); `135366` (4); `135364` (2) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 34.4% | 3 | `10` (934); `20` (396); `1` (50) |
    | eTic·Adım | 0.2% | 1 | `10` (2) |
    | Ürt·Elitra | 23.6% | 3 | `20` (19); `10` (1); `1` (1) |

??? abstract "KDVTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.0% | 107 | `51.948` (24); `20.779` (22); `122.727` (16); `16.645` (10); `136.998` (10); `112.498` (10); `53.124` (8); `8.6001` (8) |
    | eTic·Adım | 26.1% | 155 | `5.7` (10); `3.8` (9); `0.88` (8); `1.9` (7); `28.5` (4); `11.4` (4); `9.20235` (4); `2.64` (4) |
    | Ürt·Elitra | 25.8% | 18 | `2.064` (2); `304` (2); `153.03` (2); `1.34` (2); `96` (2); `62.978909` (1); `62.98` (1); `18.913378` (1) |

??? abstract "DVZBIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 25.4% | 204 | `619.99` (49); `519.48` (24); `272.9` (24); `207.79` (22); `689.99` (21); `684.99` (20); `469.99` (20); `299.9` (19) |
    | Topt·V8 | 89.8% | 126 | `600` (4); `14.5` (3); `100` (2); `5500` (2); `11.5` (2); `200` (2); `11` (2); `2` (2) |
    | eTic·Adım | 35.9% | 140 | `19` (40); `8.8` (23); `358.9112` (12); `23.383` (10); `35` (9); `125` (7); `203.4` (7); `68.33022` (6) |
    | Ürt·Elitra | 91.0% | 53 | `4059.03` (6); `5944.85` (6); `10003.88` (6); `675` (3); `180` (3); `0.52` (2); `228` (2); `918.19` (2) |
    | Ürt·Brango | 100.0% | 1 | `65` (1) |

??? abstract "STOKDOVIZEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.0% | 105 | `519.48` (24); `207.79` (22); `1227.27` (16); `166.45` (10); `684.99` (10); `562.49` (10); `265.62` (8); `860.01` (8) |
    | Topt·V8 | 89.8% | 138 | `600` (2); `5500` (2); `1000` (2); `6815` (1); `55723.89` (1); `2678.308191` (1); `5348.7` (1); `171876.8` (1) |
    | eTic·Adım | 35.0% | 226 | `57` (10); `38` (9); `8.8` (8); `19` (7); `637.5` (4); `1086.3` (4); `758.316` (4); `1215.916` (4) |
    | Ürt·Elitra | 79.8% | 54 | `8118.06` (6); `11889.7` (6); `576` (3); `12.38` (2); `1824` (2); `1836.38` (2); `8.04` (2); `8651.01` (2) |
    | Ürt·Brango | 100.0% | 1 | `1030445` (1) |

??? abstract "BIRIMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.1% | 134 | `619.99` (49); `272.9` (24); `689.99` (21); `469.99` (20); `299.9` (19); `649.99` (19); `750` (14); `559.99` (13) |
    | Topt·V8 | 89.8% | 126 | `600` (4); `14.5` (3); `100` (2); `5500` (2); `11.5` (2); `200` (2); `11` (2); `2` (2) |
    | eTic·Adım | 35.3% | 125 | `19` (40); `8.8` (23); `0.6` (12); `219.7` (12); `358.9112` (12); `65` (10); `23.383` (10); `35` (9) |
    | Ürt·Elitra | 91.0% | 53 | `4059.03` (6); `5944.85` (6); `10003.88` (6); `675` (3); `180` (3); `0.52` (2); `228` (2); `918.19` (2) |
    | Ürt·Brango | 100.0% | 1 | `65` (1) |

??? abstract "TOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.0% | 175 | `2479.96` (20); `545.8` (16); `619.99` (15); `469.99` (10); `489.99` (10); `639.99` (10); `1119.98` (10); `2069.97` (10) |
    | Topt·V8 | 89.2% | 137 | `600` (2); `5500` (2); `1000` (2); `55723.89` (1); `2678.31` (1); `5348.7` (1); `171876.8` (1); `6293155.75` (1) |
    | eTic·Adım | 35.0% | 204 | `57` (10); `38` (9); `8.8` (8); `125` (7); `19` (7); `94.74` (5); `65` (4); `1086.3` (4) |
    | Ürt·Elitra | 79.8% | 54 | `8118.06` (6); `11889.7` (6); `576` (3); `12.38` (2); `1824` (2); `918.19` (2); `8.04` (2); `8651.01` (2) |

??? abstract "IRSALIYETARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 61 | min `2026-01-01T00:00:00` · max `2026-09-27T00:00:00` |
    | Topt·V8 | 89.8% | 1 | min `2024-01-02T00:00:00` · max `2024-01-02T00:00:00` |
    | eTic·Adım | 99.7% | 36 | min `2026-01-07T00:00:00` · max `2026-11-11T00:00:00` |
    | Ürt·Elitra | 100.0% | 5 | min `2026-02-23T00:00:00` · max `2026-09-17T00:00:00` |
    | Ürt·Zelmira | 98.7% | 24 | min `2026-01-06T00:00:00` · max `2026-11-13T00:00:00` |
    | Ürt·Brango | 100.0% | 1 | min `2026-01-05T00:00:00` · max `2026-01-05T00:00:00` |

??? abstract "KODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.0% | 2472 | `063941` (16); `063884` (16); `032194` (16); `059751` (14); `059334` (13); `028220` (12); `063919` (12); `063924` (12) |
    | Topt·V8 | 89.8% | 141 | `PETEK18` (1); `127` (1); `104` (1); `CHPETEK18` (1); `760.22` (1); `A101` (1); `MB00001` (1); `75` (1) |
    | eTic·Adım | 100.0% | 171 | `151.04.001` (78); `151.05.003` (27); `151.05.005` (25); `151.05.006` (25); `151.07.004` (25); `150.03.028` (24); `150.10.007` (24); `150.03.027` (23) |
    | Ürt·Elitra | 100.0% | 42 | `S-000927` (6); `S-000757` (6); `S-000996` (6); `S-006273` (4); `S-005999` (3); `S-005968` (3); `S-005767` (3); `S-005826` (3) |
    | Ürt·Zelmira | 100.0% | 147 | `152.002.1.041` (7); `152.002.1.040` (7); `152.002.1.039` (7); `152.002.1.095` (6); `152.002.1.094` (6); `152.002.1.046` (5); `152.002.1.045` (5); `152.002.1.176` (4) |
    | Ürt·Brango | 100.0% | 1 | `152.27.178` (1) |

??? abstract "DVZBIRIMMALIYETI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 15.9% | 130 | `619.99` (49); `272.9` (24); `689.99` (21); `469.99` (20); `299.9` (19); `649.99` (19); `750` (14); `559.99` (13) |
    | Topt·V8 | 89.8% | 126 | `600` (4); `14.5` (3); `100` (2); `5500` (2); `11.5` (2); `200` (2); `11` (2); `2` (2) |
    | eTic·Adım | 35.9% | 140 | `19` (40); `8.8` (23); `358.9112` (12); `23.383` (10); `35` (9); `125` (7); `203.4` (7); `68.33022` (6) |
    | Ürt·Elitra | 91.0% | 53 | `4059.03` (6); `5944.85` (6); `10003.88` (6); `675` (3); `180` (3); `0.52` (2); `228` (2); `918.19` (2) |
    | Ürt·Brango | 100.0% | 1 | `65` (1) |

??? abstract "DVZTOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 15.9% | 175 | `2479.96` (20); `545.8` (16); `619.99` (15); `469.99` (10); `489.99` (10); `639.99` (10); `1119.98` (10); `2069.97` (10) |
    | Topt·V8 | 89.8% | 138 | `600` (2); `5500` (2); `1000` (2); `6815` (1); `55723.89` (1); `2678.308191` (1); `5348.7` (1); `171876.8` (1) |
    | eTic·Adım | 35.0% | 204 | `57` (10); `38` (9); `8.8` (8); `125` (7); `19` (7); `94.74` (5); `65` (4); `1086.3` (4) |
    | Ürt·Elitra | 79.8% | 54 | `8118.06` (6); `11889.7` (6); `576` (3); `12.38` (2); `1824` (2); `918.19` (2); `8.04` (2); `8651.01` (2) |
    | Ürt·Brango | 100.0% | 1 | `1030445` (1) |

??? abstract "OZELKOD2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 37.1% | 2 | `DEVİR` (27); `9-6` (6) |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.6% | 73 | `0-00036` (9); `0-00078` (6); `0-00033` (6); `0-00004` (6); `0-00003` (6); `0-00025` (4); `0-00014` (4); `0-00043` (4) |
    | Topt·V8 | 10.2% | 3 | `0-0001` (13); `0-0002` (2); `0-0003` (1) |
    | Ürt·Elitra | 37.1% | 7 | `0-0001` (12); `0-0002` (6); `0-0003` (5); `0-0004` (4); `0-0005` (3); `0-0006` (2); `0-0007` (1) |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.3% | 195 | `[13 hane]` (640); `[12 hane]` (14) |

??? abstract "KDVSIZTOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.7% | 237 | `519.48` (24); `207.79` (22); `2479.96` (20); `1227.27` (16); `545.8` (16); `619.99` (15); `684.99` (14); `639.99` (14) |
    | Topt·V8 | 89.2% | 137 | `600` (2); `5500` (2); `1000` (2); `55723.89` (1); `2678.308191` (1); `5348.7` (1); `171876.8` (1); `6293155.75` (1) |
    | eTic·Adım | 35.0% | 226 | `57` (10); `38` (9); `8.8` (8); `19` (7); `637.5` (4); `1086.3` (4); `758.316` (4); `1215.916` (4) |
    | Ürt·Elitra | 79.8% | 55 | `8118.06` (6); `11889.7` (6); `12.38` (2); `1824` (2); `765.16` (2); `576` (2); `8.04` (2); `8651.01` (2) |

??? abstract "IR_SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 26.2% | 387 | `0-00001` (97); `0-00002` (16); `0-00003` (15); `0-0009` (12); `0-0005` (11); `0-0014` (11); `0-0012` (11); `0-00008` (10) |
    | eTic·Adım | 67.5% | 4 | `0-00001` (510); `0-0001` (127); `0-0002` (14); `0-0003` (3) |
    | Ürt·Elitra | 70.8% | 1 | `0-00001` (63) |

??? abstract "TEVKIFAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.6% | 1 | `1` (185) |

??? abstract "SEVIYE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 11.1% | 1 | `-1` (108) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 10.2% | 1 | `ST_SairCikis` (16) |
    | eTic·Adım | 67.1% | 2 | `Üretim Çıkış` (559); `Üretim Giriş` (91) |
    | Ürt·Elitra | 100.0% | 2 | `Üretim Çıkış` (66); `Üretim Giriş` (23) |

??? abstract "LOKASYON"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 41.6% | 21 | `114114` (3); `114112` (3); `113812` (3); `113810` (3); `124359` (2); `113939` (2); `113937` (2); `113935` (2) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 32.2% | 7 | `EV*** Dİ*** TA*** DA***` (77); `İN*** MO*** DI*** Tİ***` (72); `AL*** MO*** FU***` (60); `PR*** DI*** Tİ*** MO***` (54); `Nİ*** HO***` (31); `NE*** HO*** MO***` (17); `TO*** GR*** PE*** TA***` (1) |
    | Ürt·Zelmira | 98.7% | 16 | `AH*** SA***` (135); `Sİ*** DT*** LT*** EL***` (30); `ZA*** TE*** İN*** TA***` (23); `CA*** HA*** MO*** SA***` (22); `UK*** HO*** CO*** /***` (20); `Mİ*** BE*** MU*** BE***` (15); `AL*** MO*** YA*** BA***` (13); `KA*** MO*** VE*** ZÜ***` (11) |

??? abstract "EKACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 32.2% | 8 | `F:FİS[7 hane]/00640-EVREN DİZAYN TAS. DAN.REK.MOB.SAN.TİC.A.Ş` (77); `F:FİS[7 hane]/00596-İNFİNİTY MOBİLYA DIŞ TİC.LTD.ŞTİ` (72); `F:FİS[7 hane]/00466-ALLONİ MOBİLYA FUAR` (60); `F:FİS[7 hane]/02167-NİMOSA HOME-TOKAT` (31); `F:FİS[7 hane]/00534-PRENSES DIŞ TİCARET MOB.SAN VE İHR.İTH.LT` (27); `F:FİS[7 hane]/00412-PRENSES DIŞ TİCARET MOB.SAN VE İHR.İTH.LT` (27); `F:FİS[7 hane]/00413-NESSİ HOME MOB.FUAR` (17); `F:FİS[7 hane]/01322-TOSUN GRUP  PETROL TAŞ. GIDA.İNŞ.SAN.TİC.` (1) |
    | Ürt·Zelmira | 98.7% | 26 | `F:RAM[13 hane]-AHMET SAKA` (135); `F:RAM[13 hane]-SİS-TEM DTM LTD.ŞTİ ELBİSTAN` (30); `F:RAM[13 hane]-ZAHİR TEKSTİL İNŞAAT TAAHÜT TRUZİM TİC. L` (23); `F:ZMF[13 hane]-CANSIZLAR HALI MOBİLYA SANAYİ TİCARET LTD` (13); `F:RAM[13 hane]-ALFİMO MOBİLYA YATAK BAZA İMALATI VE TİCA` (13); `F:RAM[13 hane]-UKİMO HOME CONCEPT / ALİ ERTUĞRUL` (12); `F:RAM[13 hane]-SİS-TEM DTM LTD.ŞTİ` (10); `F:RAM[13 hane]-BEBE YATMAZ` (10) |

??? abstract "TOTALSTOK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.1% | 19 | `1` (872); `2` (126); `3` (66); `4` (61); `5` (33); `6` (22); `7` (7); `9` (7) |
    | Topt·V8 | 10.2% | 7 | `22.132` (10); `182.36` (1); `182.38` (1); `136.36` (1); `132` (1); `88.2` (1); `88.99` (1) |
    | eTic·Adım | 14.7% | 70 | `428` (9); `51` (8); `52` (8); `1` (7); `5` (6); `37` (5); `63` (5); `216` (4) |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 18.8% | 1 | `TL` (754) |
    | Topt·V8 | 10.2% | 1 | `TL` (16) |
    | eTic·Adım | 67.3% | 1 | `TL` (652) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (89) |

??? abstract "IS_IRSALIYEDEN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.5% | 1 | `1` (382) |
    | eTic·Adım | 52.6% | 1 | `1` (510) |
    | Ürt·Elitra | 100.0% | 1 | `1` (89) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `ST_Devir` (2625); `ST_MalSayimi` (673); `ST_DepoTransferi` (670); `ST_UretimGiris` (39) |
    | Topt·V8 | 100.0% | 2 | `ST_Devir` (141); `Sair Çıkış` (16) |
    | eTic·Adım | 68.0% | 3 | `ST_UretimCikis` (564); `ST_UretimGiris` (93); `ST_MalSayimi` (2) |
    | Ürt·Elitra | 100.0% | 2 | `ST_UretimCikis` (66); `ST_UretimGiris` (23) |
    | Ürt·Zelmira | 2.5% | 1 | `ST_UretimCikis` (8) |
    | Ürt·Brango | 100.0% | 1 | `ST_Devir` (1) |

??? abstract "ANABIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.8% | 96 | `519.48` (24); `207.79` (22); `1227.272` (16); `166.4467` (10); `684.99` (10); `562.49` (10); `265.6229` (8); `860.0133` (8) |
    | eTic·Adım | 35.9% | 140 | `19` (40); `8.8` (23); `358.9112` (12); `23.383` (10); `35` (9); `125` (7); `203.4` (7); `68.33022` (6) |
    | Ürt·Elitra | 91.0% | 53 | `4059.03` (6); `5944.85` (6); `10003.88` (6); `675` (3); `180` (3); `0.52` (2); `228` (2); `918.19` (2) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 34.5% | 2 | `2` (1281); `1` (101) |
    | Topt·V8 | 10.2% | 1 | `2` (16) |
    | eTic·Adım | 99.7% | 2 | `1` (544); `2` (422) |
    | Ürt·Elitra | 100.0% | 1 | `1` (89) |
    | Ürt·Zelmira | 98.7% | 2 | `2` (297); `1` (18) |

??? abstract "DeleteDateTime"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 40.5% | 745 | min `2026-01-17T17:10:13` · max `2026-11-16T14:25:02` |
    | Topt·V8 | 100.0% | 8 | min `2024-01-15T15:58:14` · max `2026-03-23T15:36:57` |
    | eTic·Adım | 100.0% | 352 | min `2026-01-07T09:55:41` · max `2026-11-14T08:36:42` |
    | Ürt·Elitra | 100.0% | 23 | min `2026-02-23T14:11:18` · max `2026-09-21T11:42:38` |
    | Ürt·Zelmira | 100.0% | 28 | min `2026-01-06T15:06:33` · max `2026-11-13T15:28:03` |
    | Ürt·Brango | 100.0% | 1 | min `2026-01-12T16:02:48` · max `2026-01-12T16:02:48` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 4.007 | 2026-01-17 15:45:15 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:47 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:43 |
| Topt·V8 | toptan | 157 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 969 | 2026-01-05 23:59:31 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 89 | 2026-01-05 08:08:13 |
| Ürt·Zelmira | uretim | 319 | 2026-01-05 11:06:05 |
| Ürt·Brango | uretim | 1 | 2026-01-05 10:45:17 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKFISIDT_DEL.md`</small>
