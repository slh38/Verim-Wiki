# SIPARIS_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen sipariş başlıkları arşivi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Siparis_ID` | int |  |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 2 | `SevkAdres_FID` | int | ✓ | → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_ | **100.0** |  |  |  | · | · | **91.9** | **100.0** | · |  | 3.4 |
| 3 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | **100.0** |  |  |  | · | · | **91.9** | **100.0** | 26.1 |  | 10.3 |
| 4 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **98.9** |  | **100.0** |
| 5 | `SIPARISNO` | varchar(20) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 6 | `ISLEMTIPI` | varchar(20) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 7 | `TARIH` | datetime | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 8 | `DONEM` | varchar(10) | ✓ |  | **100.0** |  |  |  | · | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 9 | `HESAPKODU` | varchar(20) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 10 | `HESAPADI` | varchar(75) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 11 | `BELGENO` | varchar(10) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 12 | `OZELKOD` | varchar(20) | ✓ |  | **100.0** |  |  |  | · | · | **91.9** | **100.0** | · |  | · |
| 13 | `ACIKLAMA` | varchar(100) | ✓ |  | **100.0** |  |  |  | · | 16.7 | **92.2** | **100.0** | 21.7 |  | · |
| 14 | `INDIRIM` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | 0.6 | · | 27.2 |  | · |
| 15 | `TOPLAM` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | **50.0** | **94.3** | **100.0** | **60.9** |  | 37.9 |
| 16 | `NETBORC` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | 33.3 | **94.0** | **100.0** | 34.8 |  | 37.9 |
| 17 | `NETALACAK` | decimal(18,6) | ✓ |  | · |  |  |  | · | 16.7 | 0.3 | · | 26.1 |  | · |
| 18 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 19 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · |  |  |  | · | **50.0** | 11.1 | 25.0 | **80.4** |  | **100.0** |
| 20 | `CARIKURU` | decimal(18,6) | ✓ |  | · |  |  |  | · | 33.3 | 11.1 | 25.0 | **75.0** |  | **100.0** |
| 21 | `TLBORC` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | 33.3 | **94.0** | **100.0** | 34.8 |  | 37.9 |
| 22 | `TLALACAK` | decimal(18,6) | ✓ |  | · |  |  |  | · | 16.7 | 0.3 | · | 26.1 |  | · |
| 23 | `DOVIZBORC` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | 33.3 | **94.0** | **100.0** | 34.8 |  | 37.9 |
| 24 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | · |  |  |  | · | 16.7 | 0.3 | · | 26.1 |  | · |
| 25 | `CARIDOVIZI` | varchar(5) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 26 | `KDV` | decimal(18,6) | ✓ |  | **81.2** |  |  |  | · | **50.0** | **90.4** | **100.0** | 22.8 |  | 27.6 |
| 27 | `KDVDAHIL` | varchar(5) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 28 | `TESLIMTARIHI` | datetime | ✓ |  | **92.2** |  |  |  | · | · | **75.4** | **50.0** | 43.5 |  | **69.0** |
| 29 | `DURUMU` | varchar(15) | ✓ |  | **100.0** |  |  |  | **100.0** | 16.7 | **98.2** | **100.0** | **67.4** |  | **100.0** |
| 30 | `ACIKLAMA2` | varchar(100) | ✓ |  | **100.0** |  |  |  | · | · | **86.2** | **100.0** | · |  | · |
| 31 | `ACIKLAMA3` | varchar(100) | ✓ |  | **95.3** |  |  |  | · | · | **79.3** | **100.0** | · |  | · |
| 32 | `SATICIADI` | varchar(30) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 33 | `OTV` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 34 | `MASRAF` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 35 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 36 | `TEVKIFAT` | bit | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 37 | `SAAT` | time | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 38 | `OZELKOD2` | varchar(20) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 39 | `OZELKOD3` | varchar(20) | ✓ |  | 21.9 |  |  |  | · | · | · | · | · |  | · |
| 40 | `VADESI` | datetime | ✓ |  | · |  |  |  | · | 16.7 | · | · | 22.8 |  | · |
| 41 | `ISLEMKODU` | varchar(25) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 42 | `DONEMNO` | varchar(10) | ✓ |  | **100.0** |  |  |  | · | **100.0** | **98.2** | **100.0** | **100.0** |  | **100.0** |
| 43 | `URTGRUBU` | varchar(20) | ✓ |  | **100.0** |  |  |  | · | · | **84.4** | **100.0** | · |  | · |
| 44 | `URTOZELKODU` | varchar(20) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 45 | `ONAY` | varchar(1) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 46 | `DURUMKODU` | varchar(25) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 47 | `KdvDurumKodu` | varchar(20) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 48 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **100.0** |  |  |  | · | · | **99.4** | **100.0** | · |  | · |
| 49 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · |  | · |
| 50 | `OzelKod3_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 21.9 |  |  |  | · | · | · | · | · |  | · |
| 51 | `ToplamMiktar` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | **83.3** | **99.1** | **100.0** | **92.4** |  | **62.1** |
| 52 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | · | **83.3** | **97.9** | **100.0** | **92.4** |  | **62.1** |
| 53 | `WebSiparis_ID` | int | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 54 | `GC_Tipi` | smallint | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** |
| 55 | `FaturaAdres_FID` | int | ✓ | → [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_ | **100.0** |  |  |  | · | · | **92.2** | **100.0** | · |  | · |
| 56 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · |  | · |
| 57 | `Upt_Flg` | smallint | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **98.2** | **100.0** | **100.0** |  | **100.0** |
| 58 | `ASAMADURUMU` | varchar(30) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 59 | `UrtStokGrubu_FID` | int | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 60 | `UrtStokOzelKod_FID` | int | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 61 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · |  | · |
| 62 | `TeklifDurumu` | bit | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 63 | `TeslimGun` | smallint | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |
| 64 | `TedarikNo` | varchar(20) | ✓ |  | · |  |  |  | · | · | · | · | · |  | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `FaturaAdres_FID` → [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `UrtStokGrubu_FID` → ❓ _hedef bulunamadı_
- `UrtStokOzelKod_FID` → ❓ _hedef bulunamadı_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SIPARIS_DEL"] -->|SevkAdres_FID| n1["ADRES"]
    n0["SIPARIS_DEL"] -->|Plasiyer_FID| n2["PLASIYER"]
    n0["SIPARIS_DEL"] -->|CariKart_FID| n3["CARIKART"]
    n0["SIPARIS_DEL"] -->|OzelKod_FID| n4["OZELLIST"]
    n0["SIPARIS_DEL"] -->|OzelKod2_FID| n4["OZELLIST"]
    n0["SIPARIS_DEL"] -->|OzelKod3_FID| n4["OZELLIST"]
    n0["SIPARIS_DEL"] -->|FaturaAdres_FID| n1["ADRES"]
    n0["SIPARIS_DEL"] -->|Fatura_FID| n5["FATURA"]
    n0["SIPARIS_DEL"] -->|Siparis_FID| n6["SIPARIS"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_Siparis_After_Delete](../triggerlar/TGR_Siparis_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SIPARIS_DEL | CLUSTERED | ✓ | ✓ | Siparis_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Siparis_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 64 | min `834907` · max `895133` |
    | Mezb·V3 | 100.0% | 3 | min `6629` · max `6631` |
    | Topt·V8 | 100.0% | 6 | min `1094` · max `4334` |
    | eTic·Adım | 100.0% | 333 | min `5765` · max `31027` |
    | eTic·DBMob | 100.0% | 4 | min `141761` · max `150335` |
    | Ürt·Elitra | 100.0% | 92 | min `45890` · max `52369` |
    | Ürt·Brango | 100.0% | 29 | min `1130` · max `1827` |

??? abstract "SevkAdres_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 64 | min `1099777` · max `1216168` |
    | eTic·Adım | 91.9% | 306 | min `64905` · max `279624` |
    | eTic·DBMob | 100.0% | 4 | min `251348` · max `265495` |
    | Ürt·Brango | 3.4% | 1 | min `83` · max `83` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `2043` · max `2043` |
    | eTic·Adım | 91.9% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 26.1% | 5 | min `1` · max `5` |
    | Ürt·Brango | 10.3% | 2 | min `7` · max `8` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | min `451362` · max `819048` |
    | Mezb·V3 | 100.0% | 3 | min `31` · max `70` |
    | Topt·V8 | 100.0% | 6 | min `50` · max `14822` |
    | eTic·Adım | 100.0% | 37 | min `7` · max `4947` |
    | eTic·DBMob | 100.0% | 3 | min `66452` · max `66497` |
    | Ürt·Elitra | 98.9% | 62 | min `1` · max `13842` |
    | Ürt·Brango | 100.0% | 20 | min `648` · max `3826` |

??? abstract "SIPARISNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 61 | `TRD111228` (2); `TRD108251` (2); `TRD108102` (2); `TRD142012` (1); `TRD141002` (1); `TRD140705` (1); `TRD140507` (1); `TRD140488` (1) |
    | Mezb·V3 | 100.0% | 1 | `00001` (3) |
    | Topt·V8 | 100.0% | 6 | `[16 hane]` (6) |
    | eTic·Adım | 100.0% | 326 | `FİS[7 hane]/00050` (3); `FİS[7 hane]/00010` (3); `TRD14361` (2); `N00138` (2); `FİS[7 hane]/00091` (2); `TRD18660` (1); `H01213` (1); `TRD17762` (1) |
    | eTic·DBMob | 100.0% | 4 | `H56079` (1); `PZRM00565` (1); `TRD54183` (1); `TRD54177` (1) |
    | Ürt·Elitra | 100.0% | 89 | `[10 hane]` (15); `00001` (3); `ELT-013-00/01164` (2); `ELT-013-00/02888` (1); `ELT-013-00/01232` (1); `ELT-013-00/01225` (1); `ELT-013-00/01224` (1); `ELT-013-00/01175` (1) |
    | Ürt·Brango | 100.0% | 28 | `451` (2); `804` (1); `beyo00008` (1); `688` (1); `674` (1); `664` (1); `612` (1); `596` (1) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Alınan Sipariş` (64) |
    | Mezb·V3 | 100.0% | 1 | `Müstahsil Makbuzu` (3) |
    | Topt·V8 | 100.0% | 3 | `Verilen Teklif` (4); `Verilen Sipariş` (1); `Alınan Sipariş` (1) |
    | eTic·Adım | 100.0% | 2 | `Alınan Sipariş` (332); `Verilen Sipariş` (1) |
    | eTic·DBMob | 100.0% | 1 | `Alınan Sipariş` (4) |
    | Ürt·Elitra | 100.0% | 3 | `Alınan Sipariş` (60); `Verilen Sipariş` (30); `Alınan Teklif` (2) |
    | Ürt·Brango | 100.0% | 1 | `Alınan Sipariş` (29) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 47 | min `2025-08-24T00:00:00` · max `2026-11-14T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-11-13T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 100.0% | 6 | min `2023-06-24T00:00:00` · max `2026-03-16T00:00:00` |
    | eTic·Adım | 100.0% | 107 | min `2026-01-05T00:00:00` · max `2026-11-13T00:00:00` |
    | eTic·DBMob | 100.0% | 3 | min `2026-06-25T00:00:00` · max `2026-09-20T00:00:00` |
    | Ürt·Elitra | 100.0% | 72 | min `2025-03-14T00:00:00` · max `2026-11-11T00:00:00` |
    | Ürt·Brango | 100.0% | 26 | min `2025-11-05T00:00:00` · max `2026-10-07T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 10 | `Mart` (19); `Eylül` (7); `Ocak` (7); `Kasım` (6); `Nisan` (6); `Ağustos` (5); `Şubat` (5); `Ekim` (4) |
    | Topt·V8 | 100.0% | 5 | `Mart` (2); `Aralık` (1); `Eylül` (1); `Kasım` (1); `Haziran` (1) |
    | eTic·Adım | 100.0% | 11 | `Mart` (94); `Nisan` (82); `Ocak` (35); `Ekim` (32); `Mayıs` (28); `Şubat` (27); `Haziran` (15); `Eylül` (10) |
    | eTic·DBMob | 100.0% | 3 | `Haziran` (2); `Eylül` (1); `Temmuz` (1) |
    | Ürt·Elitra | 100.0% | 12 | `Ekim` (13); `Eylül` (9); `Haziran` (9); `Mayıs` (9); `Şubat` (9); `Ocak` (9); `Mart` (8); `Nisan` (7) |
    | Ürt·Brango | 100.0% | 11 | `Nisan` (6); `Mayıs` (5); `Ocak` (4); `Ağustos` (3); `Aralık` (3); `Temmuz` (2); `Kasım` (2); `Ekim` (1) |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `TRENDYOL00001` (59); `H01442` (3); `IDEFIX00001` (2) |
    | Mezb·V3 | 100.0% | 3 | `AS00063` (1); `AS00050` (1); `AS00024` (1) |
    | Topt·V8 | 100.0% | 6 | `752` (1); `677` (1); `824` (1); `552` (1); `631` (1); `002` (1) |
    | eTic·Adım | 100.0% | 37 | `120.038.06` (171); `120.120.001` (33); `TRENDYOL00002` (26); `TRENDYOL00001` (20); `120.34.20` (17); `N00002` (17); `120.34.80` (6); `120.38.001` (5) |
    | eTic·DBMob | 100.0% | 3 | `TRENDYOL00001` (2); `120.HB.0001` (1); `PAZARAMA00001` (1) |
    | Ürt·Elitra | 100.0% | 63 | `120.57.002` (5); `320.38.39` (4); `320.16.124` (4); `331.91.01` (3); `120.38.490` (3); `320.16.140` (3); `320.38.246` (3); `120.33.201` (2) |
    | Ürt·Brango | 100.0% | 21 | `FİS[7 hane]/00001` (4); `320.08.110` (3); `320.02.115` (2); `120.001.43` (2); `120.001.41` (2); `120.001.170` (1); `120.001.125` (1); `120.001.173` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `TR***` (59); `HE***` (3); `ID***` (2) |
    | Mezb·V3 | 100.0% | 3 | `İB*** KO***` (1); `AH*** AÇ*** ET***` (1); `AL*** KA***` (1) |
    | Topt·V8 | 100.0% | 6 | `CA*** SA*** TA***` (1); `BA*** ''*** OJ***` (1); `AĞ*** TU*** İN*** TA***` (1); `BC*** SP*** LT***` (1); `38*** NC*** 89***` (1); `CE*** BÜ*** MO*** A.***` (1) |
    | eTic·Adım | 100.0% | 27 | `TR***` (251); `HE***` (20); `N1***` (19); `EP***` (6); `PA***` (6); `ID***` (4); `AD*** SA***` (3); `MS*** HO***` (2) |
    | eTic·DBMob | 100.0% | 3 | `TR***` (2); `HE***` (1); `PA***` (1) |
    | Ürt·Elitra | 100.0% | 63 | `TÜ*** ŞE*** MO*** DA***` (5); `Sa*** Bi*** Bi***` (4); `AM*** -*** İS*** TE***` (4); `MU*** ÇA***` (3); `MA*** HO***` (3); `SE*** ME*** SA*** A.***` (3); `FA*** NA*** HE***` (3); `ER*** MO*** -*** GÖ***` (2) |
    | Ürt·Brango | 100.0% | 20 | `DE*** A.***` (4); `DE*** MA***` (3); `MR*** İT*** İH*** DI***` (3); `2A*** IS*** Sİ*** SA***` (2); `MU*** ÇE*** KA*** YE***` (2); `AD*** SO*** ME*** PR***` (1); `YI*** MO*** /*** AN***` (1); `RE*** 3.*** (D*** OT***` (1) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `TRD` (59); `HB` (3); `IDEFIX` (2) |
    | eTic·Adım | 91.9% | 6 | `TRD` (251); `HB` (20); `N11` (19); `EPTT` (6); `PZRM` (6); `IDEFIX` (4) |
    | eTic·DBMob | 100.0% | 3 | `TRD` (2); `HB` (1); `PZRM` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 62 | `[11 hane]` (59); `[10 haneli numara]` (3); `[kod]` (2) |
    | Topt·V8 | 16.7% | 1 | `    CONT NO:` (1) |
    | eTic·Adım | 92.2% | 290 | `[11 hane]` (251); `[10 hane]` (20); `[12 hane]` (19); `[9 hane]` (6); `[kod]` (2); `PTT-MHDDIQ629-210726` (1); `PTT-759G75811-230526` (1) |
    | eTic·DBMob | 100.0% | 3 | `[11 hane]` (2); `[10 hane]` (1); `[9 hane]` (1) |
    | Ürt·Elitra | 21.7% | 10 | `+` (10); `BEKLEMEDE` (2); `?` (1); `+/beklemede` (1); `KUMAŞI DIŞARDAN FİYAT?` (1); `beklemede` (1); `RENK DEĞİŞİKLİĞİ TALEBİ` (1); `dönüş bekleniyor` (1) |

??? abstract "INDIRIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.6% | 2 | `2363.64` (1); `3520.75` (1) |
    | Ürt·Elitra | 27.2% | 25 | `1332` (1); `5649.6` (1); `9480` (1); `2780` (1); `9750` (1); `104.9` (1); `17694.6` (1); `5256` (1) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 54 | `99.99` (4); `531.99` (3); `158.17` (2); `441.66` (2); `499.99` (2); `127.26` (2); `178.71` (2); `318.17` (1) |
    | Topt·V8 | 50.0% | 3 | `14500.2` (1); `51768` (1); `166.61` (1) |
    | eTic·Adım | 94.3% | 206 | `4111.82` (15); `1589.99` (12); `1025.45` (11); `4180` (9); `2179.98999` (7); `793.63` (7); `3873.46` (5); `975.48` (5) |
    | eTic·DBMob | 100.0% | 3 | `78.37` (2); `187233.32` (1); `462.04` (1) |
    | Ürt·Elitra | 60.9% | 53 | `340` (3); `51200` (2); `9793.65` (1); `11100` (1); `47080` (1); `23700` (1); `14217` (1); `128000` (1) |
    | Ürt·Brango | 37.9% | 9 | `1000` (2); `80000` (2); `882500` (1); `5500` (1); `0.13` (1); `180000` (1); `45000` (1); `4860` (1) |

??? abstract "NETBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 54 | `119.99` (4); `531.99` (3); `173.99` (2); `529.99` (2); `139.99` (2); `549.99` (2); `178.71` (2); `349.99` (1) |
    | Topt·V8 | 33.3% | 2 | `17400.24` (1); `196.6` (1) |
    | eTic·Adım | 94.0% | 202 | `4523` (15); `1748.99` (12); `1127.99` (11); `4598` (9); `2397.98999` (7); `872.99` (7); `4260.81` (5); `1073.03` (5) |
    | eTic·DBMob | 100.0% | 3 | `94.05` (2); `224680` (1); `499` (1) |
    | Ürt·Elitra | 34.8% | 32 | `9768` (1); `41430.4` (1); `128000` (1); `57200` (1); `6300` (1); `56000` (1); `53720` (1); `52820` (1) |
    | Ürt·Brango | 37.9% | 9 | `1200` (2); `80000` (2); `1059000` (1); `6600` (1); `0.15` (1); `215999.98` (1); `54000` (1); `4860` (1) |

??? abstract "NETALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 16.7% | 1 | `62121.6` (1) |
    | eTic·Adım | 0.3% | 1 | `186000` (1) |
    | Ürt·Elitra | 26.1% | 22 | `374` (3); `10773.02` (1); `28440` (1); `17060.4` (1); `108128.15` (1); `0.37` (1); `13153.4` (1); `12386.34` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (64) |
    | Mezb·V3 | 100.0% | 1 | `TL` (3) |
    | Topt·V8 | 100.0% | 3 | `TL` (4); `$` (1); `£` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (333) |
    | eTic·DBMob | 100.0% | 1 | `TL` (4) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (66); `$` (20); `€` (6) |
    | Ürt·Brango | 100.0% | 3 | `TL` (24); `€` (3); `$` (2) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 50.0% | 3 | `32.0251` (1); `43.6587` (1); `1` (1) |
    | eTic·Adım | 11.1% | 1 | `1` (37) |
    | eTic·DBMob | 25.0% | 1 | `1` (1) |
    | Ürt·Elitra | 80.4% | 26 | `1` (48); `49.6015` (2); `49.3358` (1); `49.0348` (1); `56.4128` (1); `48.3195` (1); `47.7118` (1); `46.6706` (1) |
    | Ürt·Brango | 100.0% | 6 | `1` (24); `55.2847` (1); `55.731` (1); `55.2385` (1); `44.7795` (1); `42.6109` (1) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 33.3% | 2 | `43.6587` (1); `1` (1) |
    | eTic·Adım | 11.1% | 1 | `1` (37) |
    | eTic·DBMob | 25.0% | 1 | `1` (1) |
    | Ürt·Elitra | 75.0% | 21 | `1` (48); `49.6015` (2); `49.3358` (1); `49.0348` (1); `56.4128` (1); `48.3195` (1); `55.1414` (1); `46.6706` (1) |
    | Ürt·Brango | 100.0% | 5 | `1` (25); `55.2847` (1); `55.731` (1); `55.2385` (1); `44.7795` (1) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 54 | `119.99` (4); `531.99` (3); `173.99` (2); `529.99` (2); `139.99` (2); `549.99` (2); `178.71` (2); `349.99` (1) |
    | Topt·V8 | 33.3% | 2 | `557244.43` (1); `196.6` (1) |
    | eTic·Adım | 94.0% | 202 | `4523` (15); `1748.99` (12); `1127.99` (11); `4598` (9); `2397.98999` (7); `872.99` (7); `4260.81` (5); `1073.03` (5) |
    | eTic·DBMob | 100.0% | 3 | `94.05` (2); `224680` (1); `499` (1) |
    | Ürt·Elitra | 34.8% | 32 | `9768` (1); `41430.4` (1); `128000` (1); `57200` (1); `308919.24` (1); `56000` (1); `53720` (1); `52820` (1) |
    | Ürt·Brango | 37.9% | 9 | `1200` (2); `80000` (2); `1059000` (1); `6600` (1); `6.716925` (1); `215999.98` (1); `54000` (1); `207088.974` (1) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 16.7% | 1 | `62121.6` (1) |
    | eTic·Adım | 0.3% | 1 | `186000` (1) |
    | Ürt·Elitra | 26.1% | 24 | `10773.02` (1); `28440` (1); `17060.4` (1); `18071.49` (1); `108128.15` (1); `0.37` (1); `13153.4` (1); `12386.34` (1) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 54 | `119.99` (4); `531.99` (3); `173.99` (2); `529.99` (2); `139.99` (2); `549.99` (2); `178.71` (2); `349.99` (1) |
    | Topt·V8 | 33.3% | 2 | `557244.43` (1); `196.6` (1) |
    | eTic·Adım | 94.0% | 202 | `4523` (15); `1748.99` (12); `1127.99` (11); `4598` (9); `2397.98999` (7); `872.99` (7); `4260.81` (5); `1073.03` (5) |
    | eTic·DBMob | 100.0% | 3 | `94.05` (2); `224680` (1); `499` (1) |
    | Ürt·Elitra | 34.8% | 32 | `9768` (1); `41430.4` (1); `128000` (1); `57200` (1); `6300` (1); `56000` (1); `53720` (1); `52820` (1) |
    | Ürt·Brango | 37.9% | 9 | `1200` (2); `80000` (2); `1059000` (1); `6600` (1); `0.15` (1); `215999.98` (1); `54000` (1); `4860` (1) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 16.7% | 1 | `62121.6` (1) |
    | eTic·Adım | 0.3% | 1 | `186000` (1) |
    | Ürt·Elitra | 26.1% | 22 | `374` (3); `10773.02` (1); `28440` (1); `17060.4` (1); `108128.15` (1); `0.37` (1); `13153.4` (1); `12386.34` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (64) |
    | Mezb·V3 | 100.0% | 1 | `TL` (3) |
    | Topt·V8 | 100.0% | 2 | `TL` (5); `£` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (333) |
    | eTic·DBMob | 100.0% | 1 | `TL` (4) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (71); `$` (14); `€` (7) |
    | Ürt·Brango | 100.0% | 3 | `TL` (25); `€` (3); `$` (1) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 81.2% | 46 | `20` (4); `15.82` (2); `88.33` (2); `12.73` (2); `31.82` (1); `23.7` (1); `100` (1); `18.08` (1) |
    | Topt·V8 | 50.0% | 3 | `2900.04` (1); `10353.6` (1); `29.99` (1) |
    | eTic·Adım | 90.4% | 191 | `411.18` (15); `159` (12); `102.54` (11); `418` (9); `218` (7); `79.36` (7); `387.35` (5); `97.55` (5) |
    | eTic·DBMob | 100.0% | 3 | `15.68` (2); `37446.68` (1); `36.96` (1) |
    | Ürt·Elitra | 22.8% | 19 | `34` (3); `979.37` (1); `4740` (1); `2843.4` (1); `9829.83` (1); `0.06` (1); `1195.76` (1); `1126.03` (1) |
    | Ürt·Brango | 27.6% | 7 | `200` (2); `176500` (1); `1100` (1); `0.02` (1); `35999.98` (1); `9000` (1); `130000` (1) |

??? abstract "TESLIMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 92.2% | 41 | min `2026-01-12T20:59:00` · max `2026-11-16T20:59:00` |
    | eTic·Adım | 75.4% | 239 | min `2026-01-07T18:20:26` · max `2026-11-23T09:34:58` |
    | eTic·DBMob | 50.0% | 1 | min `2026-06-25T20:59:00` · max `2026-06-25T20:59:00` |
    | Ürt·Elitra | 43.5% | 38 | min `2025-04-13T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Brango | 69.0% | 17 | min `2025-12-18T00:00:00` · max `2026-09-20T00:00:00` |

??? abstract "DURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Bekliyor` (64) |
    | Mezb·V3 | 100.0% | 1 | `Bekliyor` (3) |
    | Topt·V8 | 16.7% | 1 | `Bekliyor` (1) |
    | eTic·Adım | 98.2% | 2 | `Bekliyor` (320); `Hazır` (7) |
    | eTic·DBMob | 100.0% | 2 | `Bekliyor` (3); `Hazir` (1) |
    | Ürt·Elitra | 67.4% | 2 | `Bekliyor` (56); `Tamamlandı` (6) |
    | Ürt·Brango | 100.0% | 3 | `Bekliyor` (26); `Iptal Edildi` (2); `Karşılandı` (1) |

??? abstract "ACIKLAMA2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 37 | `[10 haneli numara]` (29); `0***` (26); `[11 haneli numara]` (4); `[8 haneli numara]` (2); `El*** Öz***` (1); `Zu*** An***` (1); `EM*** SE*** Çİ***` (1) |
    | eTic·Adım | 86.2% | 239 | `[1*** ha***` (216); `0***` (35); `E-*** AV***` (6); `[8*** ha***` (6); `Ad*** Yı***` (1); `en*** çı***` (1) |
    | eTic·DBMob | 100.0% | 4 | `[1*** ha***` (3); `6a***` (1) |

??? abstract "ACIKLAMA3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.3% | 32 | `0***` (30); `[16 haneli numara]` (29); `IP***` (2) |
    | eTic·Adım | 79.3% | 218 | `[1*** ha***` (211); `0***` (40); `PZ*** ha***` (6); `PT***` (4); `.***` (1) |
    | eTic·DBMob | 100.0% | 3 | `[1*** ha***` (3); `PZ*** ha***` (1) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 62 | min `00:47:34` · max `23:28:36` |
    | Mezb·V3 | 100.0% | 3 | min `08:54:06` · max `08:57:00` |
    | Topt·V8 | 100.0% | 6 | min `10:44:06` · max `16:56:41` |
    | eTic·Adım | 100.0% | 315 | min `00:03:00` · max `23:57:15` |
    | eTic·DBMob | 100.0% | 3 | min `11:57:51` · max `19:17:00` |
    | Ürt·Elitra | 100.0% | 92 | min `08:18:31` · max `17:41:54` |
    | Ürt·Brango | 100.0% | 29 | min `09:22:22` · max `19:04:55` |

??? abstract "OZELKOD3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 21.9% | 1 | `IHRACAT` (14) |

??? abstract "VADESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 16.7% | 1 | min `2024-12-22T00:00:00` · max `2024-12-22T00:00:00` |
    | Ürt·Elitra | 22.8% | 20 | min `2025-10-18T00:00:00` · max `2026-11-16T00:00:00` |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `SP_AlinanSiparis` (64) |
    | Mezb·V3 | 100.0% | 1 | `FT_Mustahsil` (3) |
    | Topt·V8 | 100.0% | 3 | `SP_VerilenTeklif` (4); `SP_VerilenSiparis` (1); `SP_AlinanSiparis` (1) |
    | eTic·Adım | 100.0% | 2 | `SP_AlinanSiparis` (332); `SP_VerilenSiparis` (1) |
    | eTic·DBMob | 100.0% | 1 | `SP_AlinanSiparis` (4) |
    | Ürt·Elitra | 100.0% | 3 | `SP_AlinanSiparis` (60); `SP_VerilenSiparis` (30); `SP_AlinanTeklif` (2) |
    | Ürt·Brango | 100.0% | 1 | `SP_AlinanSiparis` (29) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 12 | `2026_3` (19); `2026_1` (7); `2026_11` (6); `2026_9` (6); `2026_4` (6); `2026_2` (5); `2026_10` (4); `2026_8` (4) |
    | Topt·V8 | 100.0% | 6 | `2023_12` (1); `2024_03` (1); `2024_09` (1); `2024_11` (1); `2026_03` (1); `2023_06` (1) |
    | eTic·Adım | 98.2% | 18 | `2026_3` (89); `2026_4` (77); `2026_10` (32); `2026_1` (28); `2026_5` (23); `2026_2` (23); `2026_6` (11); `2026_9` (9) |
    | eTic·DBMob | 100.0% | 3 | `2026_6` (2); `2026_9` (1); `2026_7` (1) |
    | Ürt·Elitra | 100.0% | 15 | `2026_10` (11); `2026_09` (9); `2026_06` (9); `2026_05` (9); `2026_02` (9); `2026_01` (9); `2026_04` (7); `2026_03` (7) |
    | Ürt·Brango | 100.0% | 11 | `2026_04` (6); `2026_05` (5); `2026_01` (4); `2026_08` (3); `2025_12` (3); `2026_07` (2); `2025_11` (2); `2026_10` (1) |

??? abstract "URTGRUBU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `***` (30); `Trendyol Express Mar` (27); `hepsiJET` (3); `Aras Kargo Marketpla` (2); `Hepsijet` (2) |
    | eTic·Adım | 84.4% | 7 | `PTT Kargo Marketplac` (98); `Sürat Kargo Marketpl` (86); `***` (40); `Horoz Kargo Marketpl` (27); `Sürat Kargo` (21); `Horoz Lojistik` (7); `Sürat` (2) |
    | eTic·DBMob | 100.0% | 3 | `Trendyol Express Mar` (2); `hepsiJET` (1); `Yurtiçi Kargo` (1) |

??? abstract "DURUMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `SP_Karsilandi` (39); `SP_Bekliyor` (25) |
    | Mezb·V3 | 100.0% | 1 | `SP_Karsilandi` (3) |
    | Topt·V8 | 100.0% | 1 | `SP_Karsilandi` (6) |
    | eTic·Adım | 100.0% | 2 | `SP_Karsilandi` (209); `SP_Bekliyor` (124) |
    | eTic·DBMob | 100.0% | 1 | `SP_Karsilandi` (4) |
    | Ürt·Elitra | 100.0% | 3 | `SP_Karsilandi` (83); `SP_Tamamlandi` (6); `SP_Bekliyor` (3) |
    | Ürt·Brango | 100.0% | 1 | `SP_Karsilandi` (29) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Kdv_Dahil` (64) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (3) |
    | Topt·V8 | 100.0% | 1 | `Kdv_Haric` (6) |
    | eTic·Adım | 100.0% | 2 | `Kdv_Dahil` (328); `Kdv_Haric` (5) |
    | eTic·DBMob | 100.0% | 1 | `Kdv_Dahil` (4) |
    | Ürt·Elitra | 100.0% | 2 | `Kdv_Haric` (89); `Kdv_Dahil` (3) |
    | Ürt·Brango | 100.0% | 2 | `Kdv_Haric` (28); `Kdv_Dahil` (1) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | min `41997` · max `42294` |
    | eTic·Adım | 99.4% | 12 | min `146` · max `206` |
    | eTic·DBMob | 100.0% | 3 | min `201` · max `230` |

??? abstract "OzelKod3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 21.9% | 1 | min `42251` · max `42251` |

??? abstract "ToplamMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `1` (49); `2` (8); `4` (4); `5` (2); `3` (1) |
    | Topt·V8 | 83.3% | 4 | `25000` (2); `28000` (1); `2502` (1); `50` (1) |
    | eTic·Adım | 99.1% | 14 | `1` (289); `2` (24); `3` (3); `6` (2); `12` (2); `4` (2); `700` (1); `1124` (1) |
    | eTic·DBMob | 100.0% | 2 | `1` (3); `328` (1) |
    | Ürt·Elitra | 92.4% | 23 | `1` (36); `3` (8); `50` (8); `2` (7); `40` (4); `21` (3); `10` (2); `5` (2) |
    | Ürt·Brango | 62.1% | 8 | `1` (9); `6` (3); `150` (1); `30` (1); `200` (1); `12` (1); `36` (1); `100` (1) |

??? abstract "ToplamReferansMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `1` (49); `2` (8); `4` (4); `5` (2); `3` (1) |
    | Topt·V8 | 83.3% | 4 | `25000` (2); `28000` (1); `2502` (1); `50` (1) |
    | eTic·Adım | 97.9% | 14 | `1` (286); `2` (22); `12` (3); `3` (3); `6` (2); `4` (2); `700` (1); `1124` (1) |
    | eTic·DBMob | 100.0% | 2 | `1` (3); `328` (1) |
    | Ürt·Elitra | 92.4% | 23 | `1` (36); `3` (8); `50` (8); `2` (7); `40` (4); `21` (3); `10` (2); `5` (2) |
    | Ürt·Brango | 62.1% | 8 | `1` (9); `6` (3); `150` (1); `30` (1); `200` (1); `12` (1); `36` (1); `100` (1) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `2` (64) |
    | Mezb·V3 | 100.0% | 1 | `1` (3) |
    | Topt·V8 | 100.0% | 2 | `2` (5); `1` (1) |
    | eTic·Adım | 100.0% | 2 | `2` (332); `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `2` (4) |
    | Ürt·Elitra | 100.0% | 2 | `2` (60); `1` (32) |
    | Ürt·Brango | 100.0% | 1 | `2` (29) |

??? abstract "FaturaAdres_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 64 | min `1099776` · max `1216167` |
    | eTic·Adım | 92.2% | 307 | min `64904` · max `279623` |
    | eTic·DBMob | 100.0% | 4 | min `251347` · max `265495` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (64) |
    | Mezb·V3 | 100.0% | 1 | `1` (3) |
    | Topt·V8 | 100.0% | 1 | `1` (6) |
    | eTic·Adım | 98.2% | 1 | `1` (327) |
    | eTic·DBMob | 100.0% | 1 | `1` (4) |
    | Ürt·Elitra | 100.0% | 1 | `1` (92) |
    | Ürt·Brango | 100.0% | 1 | `1` (29) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 64 | 2026-01-17 15:47:07 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 3 | 2026-02-24 23:08:42 |
| Topt·V8 | toptan | 6 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 333 | 2026-01-25 22:04:28 |
| eTic·DBMob | eticaret | 4 | 2026-03-11 14:57:42 |
| Ürt·Elitra | uretim | 92 | 2026-02-19 09:13:18 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 29 | 2026-01-13 10:29:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SIPARIS_DEL.md`</small>
