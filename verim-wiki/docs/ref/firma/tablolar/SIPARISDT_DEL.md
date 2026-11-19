# SIPARISDT_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen sipariş satırları arşivi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SiparisDT_ID` | int |  |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 2 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 3 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **99.8** |  | **100.0** |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  | **100.0** | **100.0** | **91.5** | **100.0** | **100.0** |  | **100.0** |
| 5 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · |  | · |
| 6 | `IrsaliyeDT_FID` | int | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 7 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **100.0** |  |  |  | **100.0** | **100.0** | **90.7** | **100.0** | **100.0** |  | **100.0** |
| 8 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · |  | · |
| 9 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · |  | · |
| 10 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · |  | · |
| 11 | `ISLEMTIPI` | varchar(20) | ✓ |  | **100.0** |  |  |  | · | · | **58.0** | **100.0** | · |  | · |
| 12 | `ISLEMTARIHI` | datetime | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 13 | `DONEM` | varchar(20) | ✓ |  | **100.0** |  |  |  | · | **100.0** | **88.0** | **100.0** | **90.1** |  | **67.1** |
| 14 | `CARIKODU` | varchar(20) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 15 | `ACIKLAMA` | varchar(100) | ✓ |  | **100.0** |  |  |  | **100.0** | **99.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 16 | `MIKTARI` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | **100.0** | **95.1** | **91.8** | **100.0** | **99.8** |  | **100.0** |
| 17 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  | · |  |  |  | **100.0** | 2.9 | 0.6 | · | **63.0** |  | · |
| 18 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | **92.2** | **91.0** | **100.0** | 36.8 |  | **100.0** |
| 19 | `BIRIMI` | varchar(10) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 20 | `TESLIMTARIHI` | datetime | ✓ |  | · |  |  |  | **57.1** | · | · | · | 17.6 |  | · |
| 21 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | **93.2** | **77.3** | **100.0** | **58.0** |  | 45.7 |
| 22 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 23 | `TOPLAM` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | **93.2** | **84.5** | **100.0** | **57.8** |  | 45.7 |
| 24 | `OZELKOD` | varchar(20) | ✓ |  | **100.0** |  |  |  | **100.0** | · | **58.0** | **100.0** | · |  | · |
| 25 | `IND` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | 7.9 | · | 10.7 |  | · |
| 26 | `INDTL` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | 8.7 |  | · |
| 27 | `REFBIRIMI` | varchar(10) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **91.5** | **100.0** | **100.0** |  | **100.0** |
| 28 | `REFCARP` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **91.5** | **100.0** | **100.0** |  | **100.0** |
| 29 | `KARSILANAN` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 30 | `KDV` | decimal(18,6) | ✓ |  | **95.3** |  |  |  | · | **99.0** | **78.1** | **100.0** | 48.1 |  | **91.4** |
| 31 | `KDVTL` | decimal(18,6) | ✓ |  | **95.3** |  |  |  | · | **93.2** | **63.6** | **100.0** | 30.3 |  | 38.6 |
| 32 | `LOKASYON` | varchar(14) | ✓ |  | · |  |  |  | **100.0** | · | · | · | · |  | · |
| 33 | `KODU` | varchar(30) | ✓ |  | 21.8 |  |  |  | **100.0** | **100.0** | **63.0** | **99.9** | **100.0** |  | **100.0** |
| 34 | `DURUMU` | varchar(15) | ✓ |  | 1.7 |  |  |  | **100.0** | 1.0 | 36.2 | **74.4** | 37.8 |  | **100.0** |
| 35 | `SATIR` | varchar(8) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 36 | `HAZIRLANMATARIHI` | datetime | ✓ |  | · |  |  |  | · | · | · | · | 0.4 |  | · |
| 37 | `HAZIRTARIHI` | datetime | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 38 | `BARKOD` | varchar(30) | ✓ |  | 23.9 |  |  |  | · | · | **51.3** | **100.0** | · |  | 40.0 |
| 39 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | **93.2** | **77.0** | **100.0** | **58.0** |  | 45.7 |
| 40 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | **93.2** | **77.0** | **100.0** | **57.8** |  | 45.7 |
| 41 | `TURU` | varchar(10) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 42 | `OTVTUTARI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 43 | `OTV` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 44 | `ALTIND` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | 3.8 | · | · |  | · |
| 45 | `IND2` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 46 | `IND3` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 47 | `IND4` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 48 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  | · |  |  |  | · | 2.9 | 0.6 | · | 43.8 |  | · |
| 49 | `MASRAF` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 50 | `TEVKIFAT` | bit | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 51 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 52 | `SIPARISNO` | varchar(20) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 53 | `KALAN` | decimal(18,0) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 54 | `IPTALTARIHI` | datetime | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 55 | `CARIADI` | varchar(75) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **98.0** | **100.0** | **100.0** |  | **100.0** |
| 56 | `OZELKOD2` | varchar(20) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 57 | `OZELKOD3` | varchar(20) | ✓ |  | · |  |  |  | · | · | · | · | 9.3 |  | 18.6 |
| 58 | `EKACIKLAMA` | varchar(120) | ✓ |  | **80.8** |  |  |  | **100.0** | · | 7.3 | **99.8** | 10.5 |  | · |
| 59 | `HAZIRMIKTAR` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | 1.0 |  | · |
| 60 | `BEKLEYENMIKTAR` | decimal(18,0) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 61 | `BEKLEMENEDENI` | varchar(30) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 62 | `EN` | varchar(10) | ✓ |  | · |  |  |  | · | · | · | · | · |  | **67.1** |
| 63 | `BOY` | varchar(10) | ✓ |  | · |  |  |  | · | · | · | · | · |  | **67.1** |
| 64 | `YUKSEKLIK` | varchar(10) | ✓ |  | · |  |  |  | · | · | · | · | · |  | **67.1** |
| 65 | `AGIRLIK` | varchar(10) | ✓ |  | · |  |  |  | · | 48.5 | · | · | · |  | 17.1 |
| 66 | `EKALAN1` | varchar(50) | ✓ |  | 20.9 |  |  |  | · | · | **52.2** | 0.4 | · |  | · |
| 67 | `EKALAN2` | varchar(50) | ✓ |  | **80.3** |  |  |  | · | · | 5.2 | **99.6** | · |  | · |
| 68 | `EKFIYAT1` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | 6.4 | · | · |  | · |
| 69 | `ISLEMKODU` | varchar(25) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 70 | `DURUMKODU` | varchar(25) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** |  | **100.0** |
| 71 | `TMP_Serino` | int | ✓ |  | **100.0** |  |  |  | · | · | **58.0** | **100.0** | · |  | · |
| 72 | `STOKDOVIZI` | varchar(5) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **91.5** | **100.0** | **100.0** |  | **100.0** |
| 73 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · |  | · |
| 74 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · |  | · |
| 75 | `OzelKod3_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · |  | · |
| 76 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | **93.2** | **77.0** | **100.0** | **58.0** |  | 45.7 |
| 77 | `WebSiparisDT_ID` | int | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 78 | `GC_Tipi` | smallint | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **91.5** | **100.0** | **100.0** |  | **100.0** |
| 79 | `Upt_Flg` | smallint | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **91.5** | **100.0** | **100.0** |  | **100.0** |
| 80 | `ASAMADURUMU` | varchar(30) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 81 | `SECIM` | bit | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 82 | `URETIMMIKTARI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | 0.8 |  | · |
| 83 | `DevirKarsilanan` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 84 | `URETICIKODU` | varchar(20) | ✓ |  | · |  |  |  | · | · | 6.4 | · | · |  | · |
| 85 | `WebSiparis_ID` | int | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 86 | `TakimiBozma` | bit | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 87 | `Miktar2` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 88 | `Miktar3` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 89 | `KalanMiktar2` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 90 | `KalanMiktar3` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 91 | `KarsiSiparisMiktari` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 92 | `KarsilananTedarikMiktari` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 93 | `SiparislenenTedarikMiktari` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 94 | `KalanTedarikMiktari` | decimal(18,0) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `IrsaliyeDT_FID` → ❓ _hedef bulunamadı_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SIPARISDT_DEL"] -->|Siparis_FID| n1["SIPARIS"]
    n0["SIPARISDT_DEL"] -->|CariKart_FID| n2["CARIKART"]
    n0["SIPARISDT_DEL"] -->|StokKart_FID| n3["STOKKART"]
    n0["SIPARISDT_DEL"] -->|FaturaDT_FID| n4["FATURADT"]
    n0["SIPARISDT_DEL"] -->|Depolar_FID| n5["DEPOLAR"]
    n0["SIPARISDT_DEL"] -->|Uretim_FID| n6["URETIM"]
    n0["SIPARISDT_DEL"] -->|IndMasHiz_FID| n7["INDMASHIZ"]
    n0["SIPARISDT_DEL"] -->|SiparisDT_FID| n8["SIPARISDT"]
    n0["SIPARISDT_DEL"] -->|OzelKod_FID| n9["OZELLIST"]
    n0["SIPARISDT_DEL"] -->|OzelKod2_FID| n9["OZELLIST"]
    n0["SIPARISDT_DEL"] -->|OzelKod3_FID| n9["OZELLIST"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_SiparisDT_After_Delete](../triggerlar/TGR_SiparisDT_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SIPARISDT_DEL | CLUSTERED | ✓ | ✓ | SiparisDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SiparisDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 234 | min `848311` · max `911767` |
    | Mezb·V3 | 100.0% | 7 | min `19289` · max `19295` |
    | Topt·V8 | 100.0% | 103 | min `1270` · max `5165` |
    | eTic·Adım | 100.0% | 343 | min `11291` · max `42601` |
    | eTic·DBMob | 100.0% | 828 | min `148921` · max `162545` |
    | Ürt·Elitra | 100.0% | 505 | min `79580` · max `94679` |
    | Ürt·Brango | 100.0% | 70 | min `3777` · max `5852` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 226 | min `834907` · max `894138` |
    | Mezb·V3 | 100.0% | 3 | min `6629` · max `6631` |
    | Topt·V8 | 100.0% | 20 | min `1094` · max `4334` |
    | eTic·Adım | 99.7% | 264 | min `5765` · max `31027` |
    | eTic·DBMob | 100.0% | 7 | min `141761` · max `154038` |
    | Ürt·Elitra | 100.0% | 224 | min `45890` · max `52409` |
    | Ürt·Brango | 100.0% | 38 | min `1130` · max `1827` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `451362` · max `819048` |
    | Mezb·V3 | 100.0% | 3 | min `31` · max `70` |
    | Topt·V8 | 100.0% | 18 | min `50` · max `14825` |
    | eTic·Adım | 99.7% | 58 | min `-1` · max `5067` |
    | eTic·DBMob | 100.0% | 3 | min `66452` · max `66497` |
    | Ürt·Elitra | 99.8% | 85 | min `0` · max `13889` |
    | Ürt·Brango | 100.0% | 25 | min `648` · max `3826` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 39 | min `1335` · max `301699` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 78 | min `11` · max `12833` |
    | eTic·Adım | 91.5% | 119 | min `3` · max `1320` |
    | eTic·DBMob | 100.0% | 5 | min `63` · max `6889` |
    | Ürt·Elitra | 100.0% | 339 | min `254` · max `17062` |
    | Ürt·Brango | 100.0% | 15 | min `6614` · max `13715` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 90.7% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 2 | min `1` · max `2` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Alınan Sipariş` (234) |
    | eTic·Adım | 58.0% | 1 | `Alınan Sipariş` (199) |
    | eTic·DBMob | 100.0% | 1 | `Alınan Sipariş` (828) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 45 | min `2025-08-24T00:00:00` · max `2026-11-11T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-11-13T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 100.0% | 20 | min `2023-06-24T00:00:00` · max `2026-03-16T00:00:00` |
    | eTic·Adım | 99.7% | 128 | min `2026-01-05T00:00:00` · max `2026-11-13T00:00:00` |
    | eTic·DBMob | 100.0% | 7 | min `2026-06-25T00:00:00` · max `2026-10-25T00:00:00` |
    | Ürt·Elitra | 100.0% | 127 | min `2025-03-14T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 35 | min `2025-11-18T00:00:00` · max `2026-10-16T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `Ocak` (175); `Mart` (21); `Eylül` (9); `Şubat` (6); `Kasım` (5); `Haziran` (4); `Mayıs` (4); `Nisan` (4) |
    | Topt·V8 | 100.0% | 10 | `Haziran` (51); `Eylül` (28); `Kasım` (9); `Temmuz` (4); `Şubat` (3); `Mart` (3); `Ocak` (2); `Aralık` (1) |
    | eTic·Adım | 88.0% | 11 | `Mayıs` (50); `Nisan` (45); `Şubat` (44); `Ocak` (40); `Mart` (39); `Ekim` (32); `Haziran` (25); `Eylül` (11) |
    | eTic·DBMob | 100.0% | 5 | `Ekim` (450); `Eylül` (374); `Haziran` (2); `Ağustos` (1); `Temmuz` (1) |
    | Ürt·Elitra | 90.1% | 12 | `Ekim` (83); `Ocak` (67); `Haziran` (48); `Şubat` (48); `Eylül` (44); `Nisan` (41); `Mart` (34); `Temmuz` (31) |
    | Ürt·Brango | 67.1% | 9 | `Nisan` (20); `Mayıs` (12); `Kasım` (3); `Ocak` (3); `Aralık` (3); `Eylül` (2); `Temmuz` (2); `Mart` (1) |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `H01442` (188); `TRENDYOL00001` (43); `IDEFIX00001` (2); `TICIMAX00001` (1) |
    | Mezb·V3 | 100.0% | 3 | `AS00024` (3); `AS00063` (2); `AS00050` (2) |
    | Topt·V8 | 100.0% | 18 | `002` (50); `146` (19); `552` (6); `656` (5); `795` (4); `824` (3); `823` (3); `709` (2) |
    | eTic·Adım | 99.7% | 56 | `120.038.06` (58); `TRENDYOL00002` (45); `120.120.001` (32); `N00002` (20); `TRENDYOL00001` (20); `120.34.20` (16); `120.34.053` (13); `120.45.02` (12) |
    | eTic·DBMob | 100.0% | 3 | `120.HB.0001` (825); `TRENDYOL00001` (2); `PAZARAMA00001` (1) |
    | Ürt·Elitra | 100.0% | 86 | `320.38.193` (101); `320.38.399` (43); `320.38.07` (26); `320.16.149` (24); `120.38.483` (19); `ELT-013-00` (17); `C-00731` (13); `120.38.471` (11) |
    | Ürt·Brango | 100.0% | 27 | `120.001.169` (9); `120.001.94` (9); `FİS[7 hane]/00001` (8); `120.001.41` (6); `320.08.110` (5); `120.001.159` (3); `120.01.001` (3); `120.001.173` (2) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 40 | `Manuel_Stok - ALTSTOKLU` (176); `Manuel_Stok` (7); `Wee Baby Göğüs Pedi 40'lı 132` (6); `Chicco Natural Feeling Desenli Cam Biberon 250 ml 0 Ay +` (3); `Wee Baby Güvenlikli Yumuşak Kulak Çubuğu 60 Adet 894` (3); `Kanz HTC-1 Dijital Termometre` (3); `Rebul Ice Kolonya 270ml` (2); `Wee Baby Çatal Kaşık Saklama Kabı Yeşil 887` (2) |
    | Mezb·V3 | 100.0% | 1 | `DANA` (7) |
    | Topt·V8 | 99.0% | 101 | ` Premium Paper Board Round (2R) 94.4cm*136.6cm 2.20mm` (2); `GRİ MUKAVVA 700X1000X1,7 (20000piece)` (1); `KAĞIT ROLİK Ø55x2400x5 mm (500ADET)` (1); `70LIK KASA KANAT` (1); `KAĞIT ROLİK Ø155X6X2250` (1); `KAĞIT KÖŞEBENT KRAFT 100X100X2400X8,5 MM` (1); `KAĞIT KÖŞEBENT  100*100*5  1500mm` (1); `KAĞIT KÖŞEBENT  100*100*5  1200mm` (1) |
    | eTic·Adım | 99.7% | 134 | `Manuel_Stok` (99); `#Iskonto` (28); `Manuel_Stok - ALTSTOKLU` (14); `BÜYÜK EKMEKLİK BEYAZ` (12); `SAFİR 2+1+1  SİYAH TAKIM ANTRASİT` (7); `ELMAS  3+1+1+MASA+2PUF  TAKIM CAPPUCCİNO` (6); `OPAL 3+1+1 CAPPUCİNO` (5); `KÜÇÜK ORTA SEHPA 50X90 CEVİZ` (4) |
    | eTic·DBMob | 100.0% | 5 | `DUNSPIN BLUETOOTH KULAKLIK DS-F100` (823); `FEEBY İ4 KABLO` (2); `DUNSPIN BLUETOOTH KULAKLIK DS-F220` (1); `CONCORD C-514 HDMI 3 METRE` (1); `Manuel_Stok` (1) |
    | Ürt·Elitra | 100.0% | 352 | `PRADA BERJER` (6); `30 DNS HAPPY 111*240 BLOK` (5); `SPLİT KOLTUK (33TT)` (5); `BİGA KOLTUK (33TT)` (5); `LİVA KOLSUZ TEKLİ-J(90)` (4); `28 DNS WESTA 140*240 BLOK` (4); `BİGA KANEPE ÖN AYAK 11 CM AÇIK CEVİZ` (4); `ZENİT BERJER DÖNER AYAKLI` (4) |
    | Ürt·Brango | 100.0% | 33 | `ÇELİK KAPI TEK KANAT*` (11); `ÇELİK KAPI TEK KANAT EKONOMİK*` (8); `ÇELİK KAPI TEK KANAT TOKİ*` (6); `YANGIN KAPISI TEK KANAT BELGELİ* PANİKBAR+AÇMA KOL` (5); `ŞAFT KAPAĞI TEK KANAT*` (5); `YANGIN KAPISI ÇİFT KANAT BELGELİ* PANİKBAR+AÇMA KOL` (4); `YANGIN KAPISI TEK KANAT BELGELİ* PANİKBAR` (3); `YANGIN KAPISI TEK KANAT BELGELİ*` (2) |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `1` (140); `2` (93); `4` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (7) |
    | Topt·V8 | 95.1% | 16 | `1` (77); `10000` (3); `2000` (3); `25000` (2); `1006` (2); `785` (1); `125` (1); `550` (1) |
    | eTic·Adım | 91.8% | 10 | `1` (277); `2` (27); `6` (3); `100` (2); `3` (1); `5` (1); `600` (1); `4` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (828) |
    | Ürt·Elitra | 99.8% | 48 | `1` (274); `2` (43); `50` (30); `4` (18); `10` (15); `8` (14); `100` (11); `30` (10) |
    | Ürt·Brango | 100.0% | 20 | `1` (34); `5` (5); `2` (5); `10` (4); `20` (4); `7` (2); `6` (2); `100` (2) |

??? abstract "GIRENMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 1 | `1` (7) |
    | Topt·V8 | 2.9% | 2 | `1` (2); `2500` (1) |
    | eTic·Adım | 0.6% | 2 | `600` (1); `100` (1) |
    | Ürt·Elitra | 63.0% | 48 | `1` (140); `50` (30); `10` (13); `100` (11); `8` (11); `30` (10); `40` (9); `2` (9) |

??? abstract "CIKANMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `1` (140); `2` (93); `4` (1) |
    | Topt·V8 | 92.2% | 15 | `1` (75); `10000` (3); `2000` (3); `25000` (2); `1006` (2); `785` (1); `125` (1); `550` (1) |
    | eTic·Adım | 91.0% | 9 | `1` (274); `2` (27); `6` (5); `3` (1); `5` (1); `4` (1); `12` (1); `100` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (828) |
    | Ürt·Elitra | 36.8% | 6 | `1` (139); `2` (29); `4` (10); `8` (3); `5` (3); `10` (2) |
    | Ürt·Brango | 100.0% | 20 | `1` (34); `5` (5); `2` (5); `10` (4); `20` (4); `7` (2); `6` (2); `100` (2) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (234) |
    | Mezb·V3 | 100.0% | 1 | `KG` (7) |
    | Topt·V8 | 100.0% | 2 | `Adet` (94); `Kg` (9) |
    | eTic·Adım | 99.7% | 5 | `Adet` (235); `Takım` (75); `Net` (28); `Metre` (3); `M2` (1) |
    | eTic·DBMob | 100.0% | 1 | `ADET` (828) |
    | Ürt·Elitra | 100.0% | 5 | `ADET` (308); `MT` (88); `TAKIM` (77); `BLOK` (26); `KG` (6) |
    | Ürt·Brango | 100.0% | 1 | `Adet` (70) |

??? abstract "TESLIMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 57.1% | 1 | min `2026-11-13T00:00:00` · max `2026-11-13T00:00:00` |
    | Ürt·Elitra | 17.6% | 51 | min `2025-04-13T00:00:00` · max `2026-11-18T00:00:00` |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 67 | `610` (65); `635` (41); `508.31` (21); `555.2` (20); `119.99` (5); `499.1` (5); `149.99` (4); `299.99` (3) |
    | Topt·V8 | 93.2% | 91 | `1.044` (2); `18` (2); `1.68` (2); `0.45` (2); `2.5755` (2); `11.5` (1); `34.96` (1); `15` (1) |
    | eTic·Adım | 77.3% | 191 | `4523` (15); `4598` (8); `2397.98999` (7); `4260.81` (5); `1097.99` (5); `10` (4); `1127.99` (4); `1448.99` (4) |
    | eTic·DBMob | 100.0% | 4 | `685` (824); `94.05` (2); `93.87` (1); `499` (1) |
    | Ürt·Elitra | 58.0% | 143 | `110` (18); `155` (16); `1600` (14); `125` (10); `120` (9); `200` (7); `875` (7); `135` (6) |
    | Ürt·Brango | 45.7% | 14 | `6500` (7); `5100` (4); `7500` (3); `0.0223` (3); `8000` (3); `1000` (2); `7200` (2); `80000` (2) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (234) |
    | Mezb·V3 | 100.0% | 1 | `TL` (7) |
    | Topt·V8 | 100.0% | 3 | `TL` (95); `£` (6); `$` (2) |
    | eTic·Adım | 99.7% | 3 | `TL` (339); `$` (2); `0` (1) |
    | eTic·DBMob | 100.0% | 1 | `TL` (828) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (383); `$` (103); `€` (19) |
    | Ürt·Brango | 100.0% | 3 | `TL` (60); `€` (5); `$` (5) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 68 | `1220` (65); `635` (41); `508.31` (21); `1110.4` (20); `119.99` (5); `499.1` (5); `149.99` (4); `299.99` (3) |
    | Topt·V8 | 93.2% | 91 | `1.04` (2); `2.83` (2); `1.68` (2); `452.7` (2); `2.58` (2); `9027.5` (1); `4370` (1); `8250` (1) |
    | eTic·Adım | 84.5% | 218 | `4523` (15); `4598` (8); `2397.98999` (7); `4260.81` (5); `1097.99` (5); `1127.99` (4); `1448.99` (4); `12888.99` (3) |
    | eTic·DBMob | 100.0% | 4 | `685` (824); `94.05` (2); `93.87` (1); `499` (1) |
    | Ürt·Elitra | 57.8% | 205 | `155` (10); `110` (10); `1600` (5); `625` (5); `6000` (4); `340` (4); `1240` (4); `400` (3) |
    | Ürt·Brango | 45.7% | 23 | `102000` (3); `0.0446` (3); `6500` (3); `1000` (2); `80000` (2); `8000` (2); `77000` (1); `51000` (1) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `HB` (188); `TRD` (43); `PZRM` (2); `TCMX` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (7) |
    | eTic·Adım | 58.0% | 6 | `TRD` (145); `N11` (22); `HB` (18); `PZRM` (7); `EPTT` (4); `IDEFIX` (3) |
    | eTic·DBMob | 100.0% | 3 | `HB` (825); `TRD` (2); `PZRM` (1) |

??? abstract "IND"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 7.9% | 19 | `10` (5); `5` (4); `9.9997` (2); `5.0015` (1); `3.9752` (1); `5.5797` (1); `5.0245` (1); `5.001` (1) |
    | Ürt·Elitra | 10.7% | 8 | `12` (14); `10` (12); `5` (8); `15` (7); `14` (5); `35` (4); `16` (2); `13` (2) |

??? abstract "INDTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 8.7% | 39 | `1447.6` (2); `7399.7` (2); `1716` (2); `6240` (2); `48` (2); `1332` (1); `2006.4` (1); `1544.4` (1) |

??? abstract "REFBIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (234) |
    | Mezb·V3 | 100.0% | 1 | `ADET` (7) |
    | Topt·V8 | 100.0% | 2 | `Adet` (94); `Kg` (9) |
    | eTic·Adım | 91.5% | 4 | `Adet` (231); `Takım` (75); `M2` (5); `Metre` (3) |
    | eTic·DBMob | 100.0% | 1 | `ADET` (828) |
    | Ürt·Elitra | 100.0% | 5 | `ADET` (315); `MT` (88); `TAKIM` (70); `BLOK` (26); `KG` (6) |
    | Ürt·Brango | 100.0% | 1 | `Adet` (70) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (234) |
    | Mezb·V3 | 100.0% | 1 | `1` (7) |
    | Topt·V8 | 100.0% | 1 | `1` (103) |
    | eTic·Adım | 91.5% | 2 | `1` (312); `6` (2) |
    | eTic·DBMob | 100.0% | 1 | `1` (828) |
    | Ürt·Elitra | 100.0% | 1 | `1` (505) |
    | Ürt·Brango | 100.0% | 1 | `1` (70) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.3% | 3 | `20` (208); `10` (12); `1` (3) |
    | Topt·V8 | 99.0% | 2 | `20` (52); `18` (50) |
    | eTic·Adım | 78.1% | 3 | `10` (218); `8` (44); `20` (6) |
    | eTic·DBMob | 100.0% | 2 | `20` (827); `8` (1) |
    | Ürt·Elitra | 48.1% | 3 | `20` (155); `10` (87); `15` (1) |
    | Ürt·Brango | 91.4% | 1 | `20` (64) |

??? abstract "KDVTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.3% | 60 | `203.33` (65); `105.83` (41); `84.72` (21); `185.07` (20); `20` (5); `83.18` (5); `25` (4); `50` (4) |
    | Topt·V8 | 93.2% | 94 | `90.54` (2); `0.4644` (2); `1805.5` (1); `874` (1); `1650` (1); `12090` (1); `1188.6` (1); `1711.44` (1) |
    | eTic·Adım | 63.6% | 159 | `411.18` (15); `418` (8); `218` (7); `387.35` (5); `99.82` (5); `102.54` (4); `107.33` (4); `1171.73` (3) |
    | eTic·DBMob | 100.0% | 5 | `114.1667` (492); `114.17` (332); `15.68` (2); `15.64` (1); `36.96` (1) |
    | Ürt·Elitra | 30.3% | 114 | `31` (10); `22` (10); `34` (4); `125` (4); `320` (4); `19.071` (3); `1200` (2); `126.4` (2) |
    | Ürt·Brango | 38.6% | 20 | `20400` (3); `1083.33` (3); `200` (2); `0.01` (2); `1333.33` (2); `15400` (1); `10200` (1); `14400` (1) |

??? abstract "LOKASYON"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 7 | `OBBKK[8 hane]` (4); `WBKN[8 hane]` (3) |

??? abstract "KODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 21.8% | 38 | `023225` (6); `053125` (3); `028220` (3); `050214` (3); `028334` (2); `016420` (2); `069294` (1); `068091` (1) |
    | Mezb·V3 | 100.0% | 1 | `00001` (7) |
    | Topt·V8 | 100.0% | 78 | `1` (16); `A118` (6); `52` (3); `A120` (3); `9` (2); `LKSN 70LIK` (1); `KLT45` (1); `74` (1) |
    | eTic·Adım | 63.0% | 128 | `Manuel_Stok` (13); `152.25.003` (12); `152.02.026` (6); `152.01.009` (6); `152.02.066` (5); `152.02.061` (5); `152.24.004` (4); `152.03.073` (4) |
    | eTic·DBMob | 99.9% | 4 | `000405` (823); `1769` (2); `000403` (1); `2933` (1) |
    | Ürt·Elitra | 100.0% | 339 | `S-006143` (6); `S-006485` (5); `S-006708` (5); `S-007555` (5); `S-006892` (5); `S-006544` (4); `S-006354` (4); `S-006975` (4) |
    | Ürt·Brango | 100.0% | 15 | `152.01.001` (20); `152.36.001` (13); `152.01.004` (11); `152.01.058` (7); `152.37.001` (5); `152.36.003` (4); `151.02.054` (2); `152.01.050` (1) |

??? abstract "DURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.7% | 1 | `Hazır` (4) |
    | Mezb·V3 | 100.0% | 1 | `Bekliyor` (7) |
    | Topt·V8 | 1.0% | 1 | `Bekliyor` (1) |
    | eTic·Adım | 36.2% | 2 | `Bekliyor` (112); `Hazır` (12) |
    | eTic·DBMob | 74.4% | 2 | `Hazır` (615); `İptal Edildi` (1) |
    | Ürt·Elitra | 37.8% | 3 | `Bekliyor` (184); `Tamamlandı` (5); `Karşılandı` (2) |
    | Ürt·Brango | 100.0% | 3 | `Bekliyor` (64); `İptal Edildi` (5); `Karşılandı` (1) |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `0-0001` (213); `0-0002` (17); `0-0003` (3); `0-0004` (1) |
    | Mezb·V3 | 100.0% | 3 | `0-0002` (3); `0-0001` (3); `0-0003` (1) |
    | Topt·V8 | 100.0% | 52 | `0-00001` (11); `0-00000` (7); `0-00003` (5); `0-00008` (4); `0-00002` (4); `0-00009` (3); `0-00010` (3); `0-00011` (3) |
    | eTic·Adım | 100.0% | 20 | `0-0001` (237); `0-0002` (24); `0-0003` (18); `0-0004` (11); `0-0009` (7); `0-0007` (7); `0-0010` (6); `0-00001` (6) |
    | eTic·DBMob | 100.0% | 331 | `0-0016` (41); `0-0017` (39); `0-0014` (37); `0-0015` (36); `0-0013` (36); `0-0018` (36); `0-0019` (33); `0-0012` (32) |
    | Ürt·Elitra | 100.0% | 73 | `0-0001` (79); `0-00001` (41); `0-00002` (38); `0-0002` (34); `0-00004` (26); `0-00003` (24); `0-00005` (23); `0-0003` (20) |
    | Ürt·Brango | 100.0% | 9 | `0-0001` (36); `0-0002` (12); `0-0003` (6); `0-0005` (4); `0-0004` (4); `0-0009` (2); `0-0008` (2); `0-0007` (2) |

??? abstract "HAZIRLANMATARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.4% | 1 | min `2026-09-22T00:00:00` · max `2026-09-22T00:00:00` |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.9% | 43 | `[13 hane]` (40); `[12 hane]` (3); `TYBMLO7XRRV3155P02` (1); `VSK[13 hane]` (1); `TYB1UK25BCF5VLF929` (1); `[13 hane]_2` (1); `TYBA7FR2AW9ZV9U826` (1); `[14 hane]` (1) |
    | eTic·Adım | 51.3% | 105 | `[13 hane]` (62); `[14 hane]` (10); `ceviz50x90yeni` (4); `22miamimelisasecp` (4); `[24 hane]` (3); `yenilazerantrasit` (3); `3lüköşeantrasit` (3); `Damacana3B` (3) |
    | eTic·DBMob | 100.0% | 4 | `HBCV00005DAN9E` (824); `[13 hane]-1` (2); `HBCV[7 hane]L87` (1); `[13 hane]` (1) |
    | Ürt·Brango | 40.0% | 18 | `PANİKBAR+AÇMA KOL` (9); `PANİKBAR` (3); `BRG 1718` (1); `BRG-223` (1); `BRG-3191` (1); `BRG-3192` (1); `BRG-3100` (1); `BRG-2019AG` (1) |

??? abstract "DVZBIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 67 | `610` (65); `635` (41); `508.31` (21); `555.2` (20); `119.99` (5); `499.1` (5); `149.99` (4); `299.99` (3) |
    | Topt·V8 | 93.2% | 91 | `1.044` (2); `18` (2); `1.68` (2); `20.3961` (2); `2.5755` (2); `11.5` (1); `34.96` (1); `15` (1) |
    | eTic·Adım | 77.0% | 190 | `4523` (15); `4598` (8); `2397.98999` (7); `4260.81` (5); `1097.99` (5); `10` (4); `1127.99` (4); `1448.99` (4) |
    | eTic·DBMob | 100.0% | 5 | `685` (823); `94.05` (2); `1` (1); `93.87` (1); `499` (1) |
    | Ürt·Elitra | 58.0% | 134 | `110` (18); `155` (16); `1600` (14); `125` (10); `120` (9); `875` (7); `4.1` (7); `135` (6) |
    | Ürt·Brango | 45.7% | 14 | `6500` (7); `5100` (4); `7500` (3); `0.9986` (3); `8000` (3); `1000` (2); `7200` (2); `80000` (2) |

??? abstract "STOKDOVIZEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 68 | `1220` (65); `635` (41); `508.31` (21); `1110.4` (20); `119.99` (5); `499.1` (5); `149.99` (4); `299.99` (3) |
    | Topt·V8 | 93.2% | 91 | `1.04` (2); `2.83` (2); `1.68` (2); `20518.48` (2); `2.58` (2); `9027.5` (1); `4370` (1); `8250` (1) |
    | eTic·Adım | 77.0% | 191 | `4523` (15); `4598` (8); `2397.98999` (7); `4260.81` (5); `1097.99` (5); `1127.99` (4); `1448.99` (4); `5425` (3) |
    | eTic·DBMob | 100.0% | 5 | `685` (823); `94.05` (2); `1` (1); `93.87` (1); `499` (1) |
    | Ürt·Elitra | 57.8% | 195 | `155` (10); `110` (10); `79` (6); `1600` (5); `875` (5); `625` (5); `4.1` (5); `125` (4) |
    | Ürt·Brango | 45.7% | 14 | `6500` (7); `5100` (4); `7500` (3); `0.9986` (3); `8000` (3); `1000` (2); `7200` (2); `80000` (2) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Stok` (234) |
    | Mezb·V3 | 100.0% | 1 | `Stok` (7) |
    | Topt·V8 | 100.0% | 1 | `Stok` (103) |
    | eTic·Adım | 99.7% | 2 | `Stok` (314); `Iskonto` (28) |
    | eTic·DBMob | 100.0% | 1 | `Stok` (828) |
    | Ürt·Elitra | 100.0% | 1 | `Stok` (505) |
    | Ürt·Brango | 100.0% | 1 | `Stok` (70) |

??? abstract "ALTIND"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 3.8% | 12 | `162.5` (2); `2363.6364` (1); `88` (1); `126` (1); `148` (1); `121` (1); `44` (1); `233.5` (1) |

??? abstract "TOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 2.9% | 3 | `45000` (1); `3000` (1); `3768` (1) |
    | eTic·Adım | 0.6% | 2 | `36000` (1); `150000` (1) |
    | Ürt·Elitra | 43.8% | 156 | `155` (10); `110` (10); `1600` (5); `625` (5); `6000` (4); `340` (4); `1240` (4); `4800` (3) |

??? abstract "SIPARISNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 223 | `TRD107735` (4); `HB83427` (3); `HB80696` (2); `TRD120138` (2); `TRD111228` (2); `TRD108251` (2); `TRD108102` (2); `TRD107304` (2) |
    | Mezb·V3 | 100.0% | 1 | `00001` (7) |
    | Topt·V8 | 100.0% | 20 | `[16 hane]` (102); `TRK[13 hane]` (1) |
    | eTic·Adım | 99.7% | 257 | `FİS[7 hane]/00060` (13); `FİS[7 hane]/00029` (9); `FİS[7 hane]/00050` (7); `FİS[7 hane]/00027` (7); `FİS[7 hane]/00010` (7); `FİS[7 hane]/00064` (6); `FİS[7 hane]/00048` (5); `FİS[7 hane]/00182` (3) |
    | eTic·DBMob | 100.0% | 7 | `H56079` (374); `H56433` (241); `H56573` (209); `H55637` (1); `PZRM00565` (1); `TRD54183` (1); `TRD54177` (1) |
    | Ürt·Elitra | 100.0% | 219 | `[10 hane]` (44); `ELT-013-00/02731` (25); `ELT-013-00/01020` (19); `ELT-013-00/02288` (17); `ELT-013-00/02430` (14); `ELT-013-00/00559` (11); `ELT-013-00/00505` (11); `ELT-013-00/01138` (8) |
    | Ürt·Brango | 100.0% | 37 | `507` (9); `430` (9); `451` (5); `445` (5); `253` (5); `beyo00008` (2); `804` (2); `612` (2) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 107 | `*****` (34); `ME*** BA***` (20); `Er*** Da***` (20); `mu*** ay***` (10); `Ha*** Da***` (8); `Ru*** Da***` (7); `ve*** hu***` (5); `HU*** Tİ***` (4) |
    | Mezb·V3 | 100.0% | 3 | `AL*** KA***` (3); `İB*** KO***` (2); `AH*** AÇ*** ET***` (2) |
    | Topt·V8 | 100.0% | 18 | `CE*** BÜ*** MO*** A.***` (50); `YA*** YA*** VE*** YO***` (19); `BC*** SP*** LT***` (6); `ON*** MA*** A.***` (5); `AR***` (4); `AĞ*** TU*** İN*** TA***` (3); `EY*** BA*** MA*** RE***` (3); `LA*** DE*** SA*** VE***` (2) |
    | eTic·Adım | 98.0% | 174 | `*****` (39); `TR***` (14); `İL*** HA*** PE***` (13); `TA*** Tİ*** SA*** BE***` (12); `MS*** HO***` (8); `PA***` (7); `AL*** MO***` (7); `AY*** BE*** EŞ*** MO***` (6) |
    | eTic·DBMob | 100.0% | 6 | `HE***` (510); `Sa*** Öz***` (209); `Er*** Çu***` (105); `en*** er*** tu***` (2); `Or*** Di***` (1); `PA***` (1) |
    | Ürt·Elitra | 100.0% | 86 | `ŞA*** BE*** İS***` (101); `ME*** AH*** VE*** BO***` (43); `FE*** EL*** EN*** MO***` (26); `BY*** TE*** İN*** İT***` (24); `EL*** EX***` (19); `Cİ*** AH*** MO***` (17); `BA*** FU***` (13); `MR*** DA*** DI*** RO***` (11) |
    | Ürt·Brango | 100.0% | 25 | `MR*** İT*** İH*** DI***` (9); `PI*** PV*** MO*** İN***` (9); `ER*** ÇE*** KA*** /E***` (9); `DE*** A.***` (8); `DE*** MA***` (5); `NA*** ÇE*** KA*** SA***` (3); `MY*** ÖZ*** ME*** ÇE***` (3); `AL*** İN*** GA*** OT***` (3) |

??? abstract "OZELKOD3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 9.3% | 29 | `TEŞHİR` (7); `GÜRSEL BEYAZOĞLU` (5); `PERVİN MUTLU` (4); `FRANSA-AMİNA CAKMAK` (3); `MAĞAZA` (2); `MÜŞTERİ` (2); `NİHAT TURAN` (2); `SHAHAD ALİ` (1) |
    | Ürt·Brango | 18.6% | 12 | `YILYAPI` (2); `MİNYATÜR KAPI` (1); `KURAN KURSU 2` (1); `KURAN KURSU` (1); `P6` (1); `P5` (1); `P13` (1); `P9/P10` (1) |

??? abstract "EKACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.8% | 187 | `6af36c5b-532a-143a-7f15-e7ca[8 hane]` (3); `6aa1a85c-fd07-0279-167c-[12 hane]` (2); `6af3edc6-0724-3768-bad1-3ed[9 hane]` (1); `6ae2ee4b-4615-1d75-3f5a-b[11 hane]` (1); `6ab782ae-702b-7dac-1b1a-0f[10 haneli numara]` (1); `6ab3d7d7-5f44-36d5-44c5-a[11 hane]` (1); `6aab464b-594e-2a9f-9e4d-0e3d[8 hane]` (1); `6aa2a20b-7757-2a6c-26d5-800c[8 hane]` (1) |
    | Mezb·V3 | 100.0% | 1 | `B` (7) |
    | eTic·Adım | 7.3% | 25 | `6af4c4f7-ff16-c0b4-cf7b-5f[10 hane]` (1); `6abe3657-6601-16e0-40f1-6be[9 hane]` (1); `6ab8296a-ea2d-a420-be6e-bb0c[8 hane]` (1); `6a119c8b-6009-6de0-73d2-62d[9 hane]` (1); `6a11791a-f336-fc5a-91d0-3ef[9 hane]` (1); `6a0da425-3d45-054e-40a6-35af[8 hane]` (1); `6a0d9e41-9e5e-7201-d88c-1f[10 hane]` (1); `6a0d7ead-9e5e-7201-d807-[12 hane]` (1) |
    | eTic·DBMob | 99.8% | 5 | `6ab005a6-082f-5aa8-77ea-4f1b[8 hane]` (374); `6ad2859c-db64-74fc-2d93-cc[10 hane]` (241); `6add1caf-143d-db2a-935a-b[11 hane]` (209); `6a8a0b27-196b-7af5-c5af-3f[10 hane]` (1); `96fbab9c-6e26-4339-981f-d2ba3138b7cf` (1) |
    | Ürt·Elitra | 10.5% | 24 | `?` (9); `kontrol et` (5); `METRAJ RİCA EDİYORUZ` (4); `kontrol` (4); `KONTROL` (3); `sor` (3); `metraj rica ediyoruz` (3); `msm ahşap` (3) |

??? abstract "HAZIRMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.0% | 2 | `1` (4); `2` (1) |

??? abstract "EN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 67.1% | 22 | `89` (10); `93,00` (5); `90,00` (4); `90` (3); `145` (3); `89,00` (2); `115,00` (2); `40,00` (2) |

??? abstract "BOY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 67.1% | 21 | `199` (10); `203,00` (5); `200` (4); `200,00` (4); `205` (3); `208,00` (3); `199,00` (2); `245` (2) |

??? abstract "YUKSEKLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 67.1% | 15 | `25` (14); `25,00` (8); `10,00` (6); `20` (4); `27,00` (3); `35,00` (2); `28` (2); `30` (1) |

??? abstract "AGIRLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 48.5% | 48 | `190 GR` (2); `202 GR` (2); `1250GR` (1); `2600` (1); `1050 GR` (1); `840 GR` (1); `87 GR` (1); `98 GR` (1) |
    | Ürt·Brango | 17.1% | 2 | `9` (6); `8` (6) |

??? abstract "EKALAN1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 20.9% | 47 | `[10 haneli numara]` (43); `[8 hane]` (2); `BEDEN - 24` (1); `BEDEN - 22` (1); `BEDEN - 31` (1); `1649` (1) |
    | eTic·Adım | 52.2% | 168 | `[10 hane]` (145); `[9 hane]` (25); `[8 hane]` (3); `c2846c82-34b9-43c0-9bc3-50148fd6cc04` (1); `3292b1f6-7c70-440c-b720-1059ec357bf9` (1); `ef77d9e4-002e-4066-ac21-4dc484a28062` (1); `2907a3af-f48c-471e-b6d2-0ee8b57d6248` (1); `c1799b8c-c48b-4613-bd77-[7 hane]ed9fd` (1) |
    | eTic·DBMob | 0.4% | 2 | `[10 hane]` (2); `96fbab9c-6e26-4339-981f-d2ba3138b7cf` (1) |

??? abstract "EKALAN2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.3% | 15 | `HBCV00004OVOF6` (169); `SGBE[13 hane]` (4); `HBCV000047G361` (3); `AILEMINA21224` (2); `HBCV0000PB02NE` (1); `HBCV0000GHNWM8` (1); `HBCV0000CT1OBD` (1); `HBCV00007OVT8V` (1) |
    | eTic·Adım | 5.2% | 13 | `HBCV0000BMZFZS` (5); `HBCV0000C5LOQA` (2); `HBCV0000KCLSHU` (1); `HBCV0000I7KGUT` (1); `HBCV0000HWOBO6` (1); `HBCV00005RYT0F` (1); `HBCV0000BNGPZQ` (1); `HBCV[8 hane]F0` (1) |
    | eTic·DBMob | 99.6% | 2 | `HBCV00005DAN9E` (824); `HBCV[7 hane]L87` (1) |

??? abstract "EKFIYAT1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 6.4% | 16 | `224.94` (3); `165.47` (3); `1891.84` (3); `246.62` (1); `1272.62` (1); `1491.12` (1); `1414.75` (1); `241.69` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `SP_AlinanSiparis` (234) |
    | Mezb·V3 | 100.0% | 1 | `FT_Mustahsil` (7) |
    | Topt·V8 | 100.0% | 3 | `SP_VerilenTeklif` (99); `SP_VerilenSiparis` (3); `SP_AlinanSiparis` (1) |
    | eTic·Adım | 99.7% | 2 | `SP_AlinanSiparis` (340); `SP_VerilenSiparis` (2) |
    | eTic·DBMob | 100.0% | 1 | `SP_AlinanSiparis` (828) |
    | Ürt·Elitra | 100.0% | 3 | `SP_VerilenSiparis` (315); `SP_AlinanSiparis` (186); `SP_AlinanTeklif` (4) |
    | Ürt·Brango | 100.0% | 1 | `SP_AlinanSiparis` (70) |

??? abstract "DURUMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `SP_Bekliyor` (229); `SP_Hazir` (4); `SP_Tamamlandi` (1) |
    | Mezb·V3 | 100.0% | 1 | `SP_Bekliyor` (7) |
    | Topt·V8 | 100.0% | 2 | `SP_Bekliyor` (98); `SP_Karsilandi` (5) |
    | eTic·Adım | 99.7% | 3 | `SP_Bekliyor` (285); `SP_Hazir` (40); `SP_Karsilandi` (17) |
    | eTic·DBMob | 100.0% | 3 | `SP_Hazir` (606); `SP_Bekliyor` (221); `SP_IptalEdildi` (1) |
    | Ürt·Elitra | 100.0% | 4 | `SP_Bekliyor` (495); `SP_Tamamlandi` (6); `SP_Karsilandi` (3); `SP_Planlaniyor` (1) |
    | Ürt·Brango | 100.0% | 2 | `SP_Bekliyor` (65); `SP_IptalEdildi` (5) |

??? abstract "TMP_Serino"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 234 | `-8535462` (1); `-8535431` (1); `-8535423` (1); `-8535301` (1); `-8534462` (1); `-8526557` (1); `-8513862` (1); `-8512090` (1) |
    | eTic·Adım | 58.0% | 199 | `-51009` (1); `-50945` (1); `-48588` (1); `-48587` (1); `-48585` (1); `-48573` (1); `-48572` (1); `-48571` (1) |
    | eTic·DBMob | 100.0% | 828 | `-58080` (1); `-58079` (1); `-58078` (1); `-58073` (1); `-58071` (1); `-58068` (1); `-58067` (1); `-58066` (1) |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (234) |
    | Mezb·V3 | 100.0% | 1 | `TL` (7) |
    | Topt·V8 | 100.0% | 1 | `TL` (103) |
    | eTic·Adım | 91.5% | 1 | `TL` (314) |
    | eTic·DBMob | 100.0% | 2 | `TL` (827); `$` (1) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (444); `$` (61) |
    | Ürt·Brango | 100.0% | 1 | `TL` (70) |

??? abstract "ANABIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 67 | `610` (65); `635` (41); `508.31` (21); `555.2` (20); `119.99` (5); `499.1` (5); `149.99` (4); `299.99` (3) |
    | Topt·V8 | 93.2% | 91 | `1.044` (2); `18` (2); `1.68` (2); `0.45` (2); `2.5755` (2); `11.5` (1); `34.96` (1); `15` (1) |
    | eTic·Adım | 77.0% | 190 | `4523` (15); `4598` (8); `2397.98999` (7); `4260.81` (5); `1097.99` (5); `10` (4); `1127.99` (4); `1448.99` (4) |
    | eTic·DBMob | 100.0% | 4 | `685` (824); `94.05` (2); `93.87` (1); `499` (1) |
    | Ürt·Elitra | 58.0% | 143 | `110` (18); `155` (16); `1600` (14); `125` (10); `120` (9); `200` (7); `875` (7); `135` (6) |
    | Ürt·Brango | 45.7% | 14 | `6500` (7); `5100` (4); `7500` (3); `0.0223` (3); `8000` (3); `1000` (2); `7200` (2); `80000` (2) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `2` (234) |
    | Mezb·V3 | 100.0% | 1 | `1` (7) |
    | Topt·V8 | 100.0% | 2 | `2` (100); `1` (3) |
    | eTic·Adım | 91.5% | 2 | `2` (231); `1` (83) |
    | eTic·DBMob | 100.0% | 1 | `2` (828) |
    | Ürt·Elitra | 100.0% | 2 | `1` (389); `2` (116) |
    | Ürt·Brango | 100.0% | 1 | `2` (70) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (234) |
    | Mezb·V3 | 100.0% | 1 | `1` (7) |
    | Topt·V8 | 100.0% | 1 | `1` (103) |
    | eTic·Adım | 91.5% | 1 | `1` (314) |
    | eTic·DBMob | 100.0% | 1 | `1` (828) |
    | Ürt·Elitra | 100.0% | 1 | `1` (505) |
    | Ürt·Brango | 100.0% | 1 | `1` (70) |

??? abstract "URETIMMIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.8% | 2 | `1` (3); `2` (1) |

??? abstract "URETICIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 6.4% | 20 | `[9 hane]` (22) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 234 | 2026-01-01 08:59:37 |
| Rest·Altın | restoran | 0 | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 7 | 2026-01-02 11:35:12 |
| Topt·V8 | toptan | 103 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 343 | 2026-01-05 23:59:10 |
| eTic·DBMob | eticaret | 828 | 2026-01-01 10:52:53 |
| Ürt·Elitra | uretim | 505 | 2026-01-05 08:07:51 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:43 |
| Ürt·Brango | uretim | 70 | 2026-01-05 10:45:02 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SIPARISDT_DEL.md`</small>
