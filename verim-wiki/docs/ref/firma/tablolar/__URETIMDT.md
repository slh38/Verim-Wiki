# __URETIMDT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 İş emrinin hammadde satırları (emir açılınca reçeteden kopyalanır): stok/hizmet/alt reçete, miktar, birim, fiyat, ölçü değerleri. __UretimGirisCikisYap her bildirimde bu satırlardan orantılı çıkış yazar. Elitra 465.395, Brango 13.678, adım 882.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimDT_ID` 🔑 identity | int |  | Birincil anahtar. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `Uretim_FID` | int | ✓ | İş emri.<br>→ [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `StokKart_FID` | int | ✓ | Hammadde.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** | **100.0** |  | **95.1** | – | **92.6** |
| 4 | `UretimRct_FID` | int | ✓ | Alt reçete satırıysa reçete.<br>→ [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  | · | · |  | 5.9 | – | 7.3 |
| 5 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ |  |  |  |  |  | · | · |  | · | – | · |
| 6 | `Depolar_FID` | smallint | ✓ | Çıkış deposu.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **99.2** |
| 7 | `SATIRTURU` | varchar(20) | ✓ | 'Stok', 'Recete', 'Açıklama' (çıkışa girmez). |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **99.4** |
| 8 | `HAMMDADI` | varchar(100) | ✓ | Hammadde adı (kopya). |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **99.6** |
| 9 | `BIRIMMIKTARI` | decimal(18,6) | ✓ | Birim başına tüketim. |  |  |  |  |  | **100.0** | **100.0** |  | **99.9** | – | **93.5** |
| 10 | `MIKTARI` | decimal(18,6) | ✓ | Emir için toplam tüketim (reçete × emir miktarı). |  |  |  |  |  | **100.0** | **100.0** |  | **99.9** | – | **93.5** |
| 11 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **92.7** |
| 12 | `BIRIMFIYATI` | decimal(18,6) | ✓ | Birim fiyat. |  |  |  |  |  | **100.0** | 18.6 |  | **98.6** | – | 21.3 |
| 13 | `KDV` | decimal(18,6) | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **80.5** | – | 41.0 |
| 14 | `TOPLAMFIYATI` | decimal(18,6) | ✓ | Toplam. |  |  |  |  |  | **100.0** | 18.1 |  | **98.4** | – | 21.2 |
| 15 | `KDVTL` | decimal(18,6) | ✓ |  |  |  |  |  |  | **100.0** | 18.1 |  | **84.9** | – | 14.2 |
| 16 | `HAMMDKODU` | varchar(30) | ✓ | Hammadde kodu (kopya). |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **92.6** |
| 17 | `BIRIMFIREMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 18 | `TOPLAMFIRE` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 19 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  | **100.0** | **98.3** |  | **100.0** | – | **92.7** |
| 20 | `REFBIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 21 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 22 | `STOKDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **94.1** | – | **85.3** |
| 23 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 24 | `TMP_Serino` | int | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 25 | `URETIMCARPANI` | decimal(18,6) | ✓ | Emir miktarı; çıkış = MIKTARI ÷ URETIMCARPANI × bildirilen. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 26 | `MIKTARTIPI` | varchar(20) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 27 | `RECETEMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 28 | `ACIKLAMA` | varchar(100) | ✓ | Parça açıklaması. |  |  |  |  |  | · | · |  | **58.4** | – | 26.9 |
| 29 | `ORAN` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 30 | `URETICIKODU` | varchar(20) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 31 | `Inisiyatif` | bit | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 32 | `PLANLANANMIKTAR` | decimal(18,6) | ✓ | Planlanan tüketim. |  |  |  |  |  | **100.0** | · |  | **99.9** | – | **93.5** |
| 33 | `RECETESATIRI` | varchar(1) | ✓ | '+' = reçeteden gelen satır. |  |  |  |  |  | **100.0** | · |  | **100.0** | – | **100.0** |
| 34 | `TOLERANS` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 35 | `RECETEREFCARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  | **100.0** | · |  | **100.0** | – | **100.0** |
| 36 | `ISLEMTARIHI` | datetime | ✓ |  |  |  |  |  |  | · | **100.0** |  | · | – | · |
| 37 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 38 | `LOKASYON` | varchar(20) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 39 | `SATIR` | varchar(8) | ✓ | Satır no. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **95.5** |
| 40 | `CikisOnayi` | varchar(1) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 41 | `BARKOD` | varchar(30) | ✓ |  |  |  |  |  |  | · | · |  | · | – | 14.8 |
| 42 | `Seviye` | int | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 43 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 44 | `HarcananMiktar` | decimal(18,6) | ✓ |  |  |  |  | – |  | · | · |  | · | – | · |
| 44 | `GRUP` | varchar(100) | ✓ |  |  |  |  |  |  | · | **97.4** |  | **94.1** | – | **75.6** |
| 45 | `Uretim_UUID` | varchar(36) | ✓ |  |  | – |  | – |  | · | · |  | · | – | · |
| 45 | `GOSTERIM` | bit | ✓ | Ekranda göster. |  |  |  |  |  | · | 0.2 |  | 8.9 | – | **78.7** |
| 46 | `YariMamulUretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(ad kuralından tahmin)_ |  | – |  | – |  | · | · |  | · | – | · |
| 46 | `Deger1` | decimal(18,6) | ✓ | Satırın ölçü değerleri (Deger1-4). |  |  |  |  |  | · | · |  | **50.8** | – | 7.0 |
| 47 | `ReceteVar` | bit | ✓ |  |  | – |  | – |  | · | · |  | · | – | · |
| 47 | `Deger2` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | **53.7** | – | 7.0 |
| 48 | `Deger3` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | 48.6 | – | · |
| 48 | `MaliyetDurum` | int | ✓ |  | – | – | – | – | – | · | – | – | – | – | – |
| 49 | `Deger4` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | 49.8 | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `YariMamulUretim_FID` → [URETIM](../tablolar/URETIM.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIMDT"] -->|Uretim_FID| n1["URETIM"]
    n0["__URETIMDT"] -->|StokKart_FID| n2["STOKKART"]
    n0["__URETIMDT"] -->|UretimRct_FID| n3["URETIMRCT"]
    n0["__URETIMDT"] -->|IndMasHiz_FID| n4["INDMASHIZ"]
    n0["__URETIMDT"] -->|Depolar_FID| n5["DEPOLAR"]
    n0["__URETIMDT"] -->|YariMamulUretim_FID| n1["URETIM"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__TGR_URETIMDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMDT_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (6):** [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__TGR_URETIMDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMDT_InsteadOf_Delete.md), [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md), [__UretimDTDelete](../prosedurler/__UretimDTDelete.md), [__UretimDTInsert](../prosedurler/__UretimDTInsert.md), [__UretimDTUpdate](../prosedurler/__UretimDTUpdate.md)

**Okuyanlar (4):** [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__StokSil](../prosedurler/__StokSil.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMDT__ID__ | CLUSTERED | ✓ | ✓ | UretimDT_ID |  |
| IX___URETIMDT_Uretim_FID3 | NONCLUSTERED |  |  | Uretim_FID,SATIRTURU |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 882 | min `239` · max `1885` |
    | Ürt·Elitra | 100.0% | 5000 | min `1784929` · max `2092308` |
    | Ürt·Brango | 100.0% | 5000 | min `1` · max `13993` |

??? abstract "Uretim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 160 | min `62` · max `375` |
    | Ürt·Elitra | 100.0% | 363 | min `139784` · max `162202` |
    | Ürt·Brango | 100.0% | 529 | min `1` · max `1513` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1207` · max `1207` |
    | eTic·Adım | 100.0% | 148 | min `452` · max `1071` |
    | Ürt·Elitra | 95.1% | 112 | min `22` · max `17082` |
    | Ürt·Brango | 92.6% | 235 | min `30` · max `15742` |

??? abstract "UretimRct_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 5.9% | 81 | min `9051` · max `127078` |
    | Ürt·Brango | 7.3% | 359 | min `21199` · max `27221` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 2 | min `0` · max `2` |
    | Ürt·Brango | 99.2% | 3 | min `0` · max `3` |

??? abstract "SATIRTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `Stok` (1) |
    | eTic·Adım | 100.0% | 1 | `Stok` (882) |
    | Ürt·Elitra | 100.0% | 2 | `Stok` (4703); `Recete` (297) |
    | Ürt·Brango | 99.4% | 3 | `Stok` (4270); `Recete` (359); `Açıklama` (348) |

??? abstract "HAMMDADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `BASKI` (1) |
    | eTic·Adım | 100.0% | 149 | `ASPİRİN NAYLON 105CM.` (77); `4*35 SUNTA VİDASI` (34); `ŞERİT.` (28); `19X32 CEVİZ RAF` (26); `ŞERİT KANCASI` (25); `KALPLİ-VAZO ÇİÇEKLİK KUTUSU` (22); `20*20 TAPA` (20); `19X17CM CEVİZ RAF` (19) |
    | Ürt·Elitra | 100.0% | 152 | `22 DNS STD 240*140*2,5` (490); `KAVAK` (478); `PROFİL 25*25*0.80 (6 metre:1 ad/boy)` (325); `MAKSPAN 15 MM 122*220 (CM)` (188); `MDF 08 MM HAM (210*280)` (180); `DURALİT 2MM (130*250) (CM)` (169); `OSB 15 MM 122*244 (CM)` (127); `14 DNS STD RULO 140*1(1 RULO: 70 MT)` (98) |
    | Ürt·Brango | 99.6% | 233 | `SAC*` (374); `3,9*25 YHB MATKAP UÇLU VIDA` (172); `ŞERİT TOKASI` (170); `ŞERİT` (170); `BASKISIZ EKO KARTON*` (170); `3,9*25 YHB MATKAP UÇLU VİDA` (154); `DÜZ PERVAZ BOMBE ÇATIM` (140); `TURBO PERVAZ` (139) |

??? abstract "BIRIMMIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 37 | `1` (393); `2` (127); `4` (56); `6` (56); `0.2` (26); `3` (24); `5` (21); `0.3` (20) |
    | Ürt·Elitra | 99.9% | 388 | `1` (660); `0.1` (195); `2` (192); `0.5` (178); `0.2` (166); `10` (98); `0.05` (94); `4` (90) |
    | Ürt·Brango | 93.5% | 455 | `1` (2141); `2` (363); `15` (238); `10` (183); `3` (176); `0.2` (170); `6` (108); `4` (69) |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | eTic·Adım | 100.0% | 125 | `1` (104); `2` (76); `600` (50); `3` (50); `1200` (41); `1800` (32); `4` (32); `8` (26) |
    | Ürt·Elitra | 99.9% | 788 | `2` (364); `1` (350); `0.2` (193); `4` (166); `0.4` (111); `0.1` (105); `8` (95); `20` (86) |
    | Ürt·Brango | 93.5% | 1000 | `4` (267); `1` (235); `6` (211); `10` (198); `3` (181); `2` (150); `20` (140); `12` (126) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `Kg` (1) |
    | eTic·Adım | 100.0% | 5 | `Adet` (706); `KG` (85); `Metre` (43); `M2` (43); `Kg` (5) |
    | Ürt·Elitra | 100.0% | 6 | `ADET` (3132); `KG` (645); `MT` (590); `M3` (478); `TOP` (152); `TAKIM` (3) |
    | Ürt·Brango | 92.7% | 7 | `Adet` (2591); `Kg` (984); `ADET(UNIT)` (326); `Metre` (321); `Takım` (199); `M2` (123); `CM3` (85) |

??? abstract "BIRIMFIYATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `35` (1) |
    | eTic·Adım | 18.6% | 18 | `0.33` (30); `8.8` (25); `1` (24); `186.45` (21); `44` (14); `1.92` (11); `0.3` (10); `0.94` (8) |
    | Ürt·Elitra | 98.6% | 118 | `265` (490); `13000` (478); `135` (325); `791` (188); `86.4` (188); `422` (185); `1116` (180); `200` (169) |
    | Ürt·Brango | 21.3% | 128 | `0.3273` (172); `27.5` (130); `8` (87); `12` (84); `145` (63); `3.12` (52); `72.5` (48); `4.32` (47) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `20` (1) |
    | eTic·Adım | 100.0% | 2 | `10` (513); `20` (369) |
    | Ürt·Elitra | 80.5% | 3 | `20` (3241); `10` (815); `18` (50) |
    | Ürt·Brango | 41.0% | 1 | `20` (2072) |

??? abstract "TOPLAMFIYATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `175000` (1) |
    | eTic·Adım | 18.1% | 76 | `396` (14); `223740` (10); `167805` (8); `1188` (5); `2` (5); `495` (4); `1692` (4); `61.6` (4) |
    | Ürt·Elitra | 98.4% | 1178 | `19.14` (60); `28.825482` (35); `43.2` (30); `9.57` (28); `40` (27); `13.5` (25); `276` (25); `14.4` (25) |
    | Ürt·Brango | 21.2% | 559 | `435` (17); `85.0176` (16); `19.638` (14); `9.819` (14); `1.9638` (13); `212.544` (13); `13.092` (12); `48` (12) |

??? abstract "KDVTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `35000` (1) |
    | eTic·Adım | 18.1% | 76 | `79.2` (14); `44748` (10); `33561` (8); `237.6` (5); `0.2` (5); `99` (4); `338.4` (4); `6.16` (4) |
    | Ürt·Elitra | 84.9% | 1004 | `1.74` (60); `3.4` (47); `2.4` (45); `1.7` (44); `2.620498` (35); `1.2` (33); `7.2` (30); `2.7` (28) |
    | Ürt·Brango | 14.2% | 389 | `17.00352` (16); `3.9276` (14); `1.9638` (14); `0.39276` (13); `42.5088` (13); `2.6184` (12); `22` (12); `0.6546` (9) |

??? abstract "HAMMDKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `70` (1) |
    | eTic·Adım | 100.0% | 148 | `150.10.007` (77); `150.03.007` (34); `150.03.028` (28); `151.12.14` (26); `150.03.027` (25); `150.10.010` (22); `150.03.019` (20); `151.12.11` (19) |
    | Ürt·Elitra | 100.0% | 146 | `S-001388` (490); `S-000108` (478); `S-000380` (325); `S-006750` (188); `S-001455` (180); `S-000073` (169); `S-005826` (127); `S-001273` (98) |
    | Ürt·Brango | 92.6% | 235 | `150.01.289` (383); `153.15.0509` (172); `150.17.010` (170); `150.17.009` (170); `150.17.013` (170); `152.27.029` (154); `153.01.032` (133); `150.17.006` (107) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 98.3% | 3 | `1` (862); `0.029736` (3); `6` (2) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Brango | 92.7% | 1 | `1` (4629) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `TL` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (882) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (5000) |
    | Ürt·Brango | 100.0% | 1 | `TL` (5000) |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `TL` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (882) |
    | Ürt·Elitra | 94.1% | 2 | `TL` (4702); `$` (1) |
    | Ürt·Brango | 85.3% | 2 | `TL` (4186); `$` (84) |

??? abstract "URETIMCARPANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | eTic·Adım | 100.0% | 28 | `300` (230); `1` (159); `2` (95); `3` (64); `100` (34); `5` (30); `4` (25); `8` (25) |
    | Ürt·Elitra | 100.0% | 8 | `1` (2036); `2` (1787); `4` (603); `3` (300); `10` (90); `8` (74); `16` (55); `20` (55) |
    | Ürt·Brango | 100.0% | 53 | `1` (592); `4` (498); `3` (418); `10` (357); `6` (355); `2` (227); `20` (224); `16` (171) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 58.4% | 148 | `FONT ÖN` (116); `FONT ARKA` (106); `SIRT ÖN ALT` (105); `FONT ÖN DESTEK` (101); `SIRT YAN ALT` (99); `SIRT YAN KLAPA` (94); `SIRT ÖN DESTEK` (77); `SIRT ÜST` (69) |
    | Ürt·Brango | 26.9% | 15 | `BOYA` (347); `KANAT SACI` (191); `KARTON` (170); `KASA SACI` (170); `FİTİL` (148); `DIŞ AHŞAP` (89); `PROFİL` (84); `İÇ AHŞAP` (82) |

??? abstract "PLANLANANMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | Ürt·Elitra | 99.9% | 788 | `2` (364); `1` (350); `0.2` (193); `4` (166); `0.4` (111); `0.1` (105); `8` (95); `20` (86) |
    | Ürt·Brango | 93.5% | 1000 | `4` (267); `1` (235); `6` (211); `10` (198); `3` (181); `2` (150); `20` (140); `12` (126) |

??? abstract "RECETESATIRI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `+` (1) |
    | Ürt·Elitra | 100.0% | 1 | `+` (5000) |
    | Ürt·Brango | 100.0% | 1 | `+` (5000) |

??? abstract "RECETEREFCARPAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Brango | 100.0% | 1 | `1` (5000) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 251 | min `2025-11-06T11:18:34` · max `2026-08-22T12:38:10` |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `0-0001` (1) |
    | eTic·Adım | 100.0% | 13 | `0-0001` (160); `0-0002` (135); `0-0003` (121); `0-0004` (116); `0-0005` (97); `0-0006` (73); `0-0007` (71); `0-0008` (59) |
    | Ürt·Elitra | 100.0% | 32 | `0-0001` (362); `0-0003` (329); `0-0002` (329); `0-0004` (322); `0-0005` (320); `0-0007` (275); `0-0006` (275); `0-0008` (265) |
    | Ürt·Brango | 95.5% | 20 | `0-0002` (518); `0-0001` (518); `0-0004` (355); `0-0003` (346); `0-0005` (319); `0-0009` (290); `0-0007` (284); `0-0008` (280) |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 14.8% | 127 | `SAC DKP 0,9` (166); `SAC DKP 1,2` (131); `86,5x195` (30); `90,5x197` (28); `179x214` (26); `SAC DKP 1,5` (24); `SAC DKP 1,0` (24); `90,5x199` (16) |

??? abstract "GRUP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 97.4% | 25 | `HIRDAVAT - 03` (218); `SUNTA RAF` (148); `KARTON - 11` (104); `ÇİÇEKLİK ALT RAF - 1` (100); `NAYLON - 10` (86); `HIRDAVAT PAKETİ - 11` (68); `EKMEKLİK MDF - 19` (28); `MDF - HAM - 20` (18) |
    | Ürt·Elitra | 94.1% | 12 | `HIRDAVAT` (1392); `SUNTA-KAVAK-DURALİT` (1215); `SÜNGER` (950); `PROFİL` (325); `KUMAŞ` (296); `NAYLON` (130); `KARTON` (102); `AHŞAP GRUBU` (74) |
    | Ürt·Brango | 75.6% | 32 | `17-ANB` (613); `01-SAC DKP` (384); `27-HIRDAVAT` (310); `13-AÇMA KOL` (288); `15-BOYA` (230); `32-MALZEME` (207); `16-YALITIM` (191); `08-MENTEŞE` (169) |

??? abstract "GOSTERIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.2% | 1 | `1` (2) |
    | Ürt·Elitra | 8.9% | 1 | `1` (469) |
    | Ürt·Brango | 78.7% | 1 | `1` (3932) |

??? abstract "Deger1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 50.8% | 63 | `2.5` (550); `3.5` (264); `25` (208); `5` (119); `10` (108); `110` (100); `7` (96); `22` (69) |
    | Ürt·Brango | 7.0% | 71 | `90.5` (49); `86.5` (32); `179` (26); `180` (19); `91.5` (19); `185` (16); `90` (13); `86` (13) |

??? abstract "Deger2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 53.7% | 143 | `100` (180); `95` (118); `101` (115); `35` (96); `98` (82); `61` (76); `58` (71); `98.3` (69) |
    | Ürt·Brango | 7.0% | 43 | `195` (59); `197` (54); `214` (42); `220` (21); `215` (21); `199` (19); `225` (18); `206` (18) |

??? abstract "Deger3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 48.6% | 8 | `2.5` (1356); `4` (273); `1.5` (236); `0.8` (180); `0.2` (169); `1` (98); `1.4` (73); `11` (66) |

??? abstract "Deger4"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 49.8% | 13 | `1` (1263); `2` (938); `4` (143); `3` (28); `6` (28); `8` (22); `10` (14); `5` (8) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:27 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 1 | 2026-03-13 14:43:38 |
| eTic·Adım | eticaret | 882 | 2026-01-06 00:01:45 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:53 |
| Ürt·Elitra | uretim | 465.395 | 2026-09-22 12:28:46 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 13.678 | 2026-01-05 10:46:37 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMDT.md`</small>
