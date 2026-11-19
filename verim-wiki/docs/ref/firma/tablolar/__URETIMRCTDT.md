# __URETIMRCTDT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Reçete satırı: hammadde (stok), masraf/hizmet ya da alt reçete; miktar, birim, fiyat, ölçü formülü. Elitra 460.038, Brango 212.837. İş emri açılınca satırlar __URETIMDT'ye kopyalanır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimRctDT_ID` 🔑 identity | int |  | Birincil anahtar. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `UretimRct_FID` | int | ✓ | Reçete başlığı.<br>→ [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **95.6** | – | **95.8** |
| 3 | `UretimRct_FID2` | int | ✓ | Satır alt reçeteyse (SATIRTURU = 'Recete') o reçete.<br>→ [URETIMRCT](../tablolar/URETIMRCT.md) _(ad kuralından tahmin)_ |  |  | · |  | · | · | · |  | 27.5 | – | 6.3 |
| 4 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **95.6** | – | **95.4** |
| 5 | `StokKart_FID` | int | ✓ | Hammadde.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **72.7** | – | **89.7** |
| 6 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ |  |  | · |  | · | · | · |  | · | – | · |
| 7 | `SATIRTURU` | varchar(10) | ✓ | 'Stok' (hammadde), 'Recete' (alt reçete), 'Açıklama' (yalnız metin; üretimde çıkılmaz). |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **95.6** | – | **95.6** |
| 8 | `MIKTARI` | decimal(18,6) | ✓ | Reçete miktarı başına tüketim. |  |  | **100.0** |  | **100.0** | **66.7** | **99.8** |  | **94.7** | – | **90.1** |
| 9 | `TOPLAMFIYAT` | decimal(18,6) | ✓ |  |  |  | · |  | · | **66.7** | 2.6 |  | **83.3** | – | 21.5 |
| 10 | `HAMSTOKKODU` | varchar(30) | ✓ | Hammadde kodu (kopya). |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **95.6** | – | **89.8** |
| 11 | `HAMSTOKADI` | varchar(100) | ✓ | Hammadde adı (kopya). |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **95.6** | – | **95.6** |
| 12 | `BIRIMI` | varchar(10) | ✓ | Birim. |  |  | **100.0** |  | **100.0** | **66.7** | **97.4** |  | **95.6** | – | **89.8** |
| 13 | `BIRIMFIYAT` | decimal(18,6) | ✓ | Birim fiyat. |  |  | · |  | · | **66.7** | 2.6 |  | **83.9** | – | 21.8 |
| 14 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 15 | `KDV` | decimal(18,6) | ✓ |  |  |  | · |  | **93.9** | **66.7** | **99.9** |  | **64.0** | – | 35.6 |
| 16 | `KDVTL` | decimal(18,6) | ✓ |  |  |  | · |  | · | **66.7** | 2.6 |  | **52.9** | – | 9.4 |
| 17 | `BIRIMFIREMIKTARI` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 18 | `REFCARP` | decimal(18,6) | ✓ | Birim çevrim çarpanı. |  |  | **100.0** |  | **100.0** | **66.7** | **98.6** |  | **95.6** | – | **89.8** |
| 19 | `REFBIRIMI` | varchar(10) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **95.3** | – | **89.8** |
| 21 | `STOKDOVIZI` | varchar(5) | ✓ | Hammadde dövizi ('TL', '$'). |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **68.0** | – | **83.5** |
| 22 | `TMP_Serino` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 23 | `DetaySatir` | varchar(1) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 24 | `URETIMCARPANI` | decimal(18,6) | ✓ | Bölücü: tüketim = MIKTARI ÷ URETIMCARPANI × üretilen. |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **95.5** | – | **89.2** |
| 25 | `MIKTARTIPI` | varchar(20) | ✓ | 'Formül' = miktar HESAPSABLONU'ndan hesaplanır. |  |  | · |  | 21.2 | · | · |  | 1.8 | – | 20.9 |
| 26 | `ACIKLAMA` | varchar(100) | ✓ | Parça açıklaması ('AYAK', 'ANA KUMAŞ', 'KASA SACI'). |  |  | · |  | · | · | · |  | 31.9 | – | 26.0 |
| 27 | `ORAN` | decimal(18,6) | ✓ | Oran.<br>**mezbaha:** Karkastan çıkan parçanın yüzdesi (randıman). |  |  | · |  | 36.4 | · | · |  | · | – | · |
| 28 | `Inisiyatif` | bit | ✓ |  |  |  | · |  | 6.1 | · | · |  | · | – | · |
| 29 | `TOLERANS` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 30 | `SATIR` | varchar(8) | ✓ | Satır no ('0-0001'). |  |  | **100.0** |  | **100.0** | **66.7** | **99.9** |  | **95.5** | – | **93.0** |
| 31 | `BARKOD` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | 14.1 |
| 32 | `OZELKOD` | varchar(20) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 33 | `FireYansit` | bit | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 33 | `GRUP` | varchar(100) | ✓ | Hammadde grubu. |  |  | **100.0** |  | 18.2 | · | **98.4** |  | **68.0** | – | **72.7** |
| 34 | `DVZBIRIMFIYAT1` | decimal(18,6) | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 34 | `GOSTERIM` | bit | ✓ |  |  |  | · |  | · | · | 0.1 |  | 40.3 | – | **74.3** |
| 35 | `HarcananMiktar` | decimal(18,6) | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 35 | `HESAPSABLONU` | varchar(500) | ✓ | Miktar formülü, ölçü adlarıyla: '([BOY]*[EN]*[Y…])', '(([Kasa_En]+…' (Brango %20, Elitra %1). |  |  | · |  | · | · | · |  | 1.7 | – | 20.9 |
| 36 | `ReferansMiktar` | decimal(18,6) | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 36 | `Deger1` | decimal(18,6) | ✓ | Hesaplanan ölçü değeri (Deger1-4). |  |  | · |  | · | · | · |  | 1.8 | – | 7.3 |
| 37 | `Deger2` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | 1.9 | – | 7.3 |
| 37 | `MaliyetDurum` | int | ✓ |  | – | – | – | – | – | · | – | – | – | – | – |
| 38 | `Deger3` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | 1.7 | – | · |
| 39 | `Deger4` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | 1.8 | – | · |
| 40 | `Deger1HS` | varchar(200) | ✓ | Satırın kendi ölçü formülleri (Deger1-4HS): '[Kanat_En]-1', '[Kasa_En]+…'. |  |  | · |  | · | · | · |  | 1.8 | – | 7.2 |
| 41 | `Deger2HS` | varchar(200) | ✓ |  |  |  | · |  | · | · | · |  | 1.9 | – | 7.2 |
| 42 | `Deger3HS` | varchar(200) | ✓ |  |  |  | · |  | · | · | · |  | 1.7 | – | · |
| 43 | `Deger4HS` | varchar(200) | ✓ |  |  |  | · |  | · | · | · |  | 1.8 | – | · |
| 44 | `Yazdir` | bit | ✓ |  |  |  | · |  | · | · | · |  | 40.4 | – | 49.7 |
| 45 | `STOKDOVIZBIRIMFIYAT` | decimal(18,6) | ✓ | Döviz birim fiyatı. |  |  | · |  | · | · | 0.4 |  | **64.1** | – | 5.9 |
| 46 | `ACIKLAMA2` | varchar(100) | ✓ |  |  |  | · |  | · | · | · |  | 0.4 | – | · |
| 47 | `GosterilecekAsama` | int | ✓ | Satırın hangi aşamada gösterileceği. |  |  | · |  | · | · | · |  | · | – | 2.7 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `UretimRct_FID2` → [URETIMRCT](../tablolar/URETIMRCT.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIMRCTDT"] -->|UretimRct_FID| n1["URETIMRCT"]
    n0["__URETIMRCTDT"] -->|UretimRct_FID2| n1["URETIMRCT"]
    n0["__URETIMRCTDT"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["__URETIMRCTDT"] -->|StokKart_FID| n3["STOKKART"]
    n0["__URETIMRCTDT"] -->|IndMasHiz_FID| n4["INDMASHIZ"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMRCTDT_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (6):** [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md), [__TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMRCTDT_InsteadOf_Delete.md), [__TGR_UretimRct_InsteadOf_Delete](../triggerlar/__TGR_UretimRct_InsteadOf_Delete.md), [__UretimRCTDTDelete](../prosedurler/__UretimRCTDTDelete.md), [__UretimRCTDTInsert](../prosedurler/__UretimRCTDTInsert.md), [__UretimRCTDTUpdate](../prosedurler/__UretimRCTDTUpdate.md)

**Okuyanlar (10):** [__AsamaSureTekil](../fonksiyonlar/__AsamaSureTekil.md), [__AsamaSureToplu](../fonksiyonlar/__AsamaSureToplu.md), [__AsamaSureTopluIcFiltre](../fonksiyonlar/__AsamaSureTopluIcFiltre.md), [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__Hayvan_BuyukBasStokFisiGirisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__StokSil](../prosedurler/__StokSil.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimlereAitAsamaFiltreleri](../fonksiyonlar/__UretimlereAitAsamaFiltreleri.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETRCTDT__ID__ | CLUSTERED | ✓ | ✓ | UretimRctDT_ID |  |
| IX___URETIMRCTDT_UretimRct_FIDINC5 | NONCLUSTERED |  |  | UretimRct_FID | UretimRctDT_ID,UretimRct_FID2,Depolar_FID,StokKart_FID,IndMasHiz_FID,SATIRTURU,MIKTARI,TOPLAMFIYAT,HAMSTOKKODU,HAMSTOKADI,BIRIMI,BIRIMFIYAT,KDV,KDVTL,BIRIMFIREMIKTARI,REFCARP,REFBIRIMI,PARABIRIMI,STOKDOVIZI,TMP_Serino,DetaySatir,URETIMCARPANI,MIKTARTIPI,ACIKLAMA,ORAN,Inisiyatif,TOLERANS,SATIR,BARKOD,OZELKOD,GRUP,GOSTERIM,HESAPSABLONU,Deger1,Deger2,Deger3,Deger4,Deger1HS,Deger2HS,Deger3HS,Deger4HS,Yazdir,STOKDOVIZBIRIMFIYAT,ACIKLAMA2,GosterilecekAsama |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimRctDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 33 | min `1` · max `1038` |
    | Topt·V8 | 100.0% | 3 | min `1` · max `3` |
    | eTic·Adım | 100.0% | 1246 | min `2` · max `1366` |
    | Ürt·Elitra | 100.0% | 5000 | min `466367` · max `881866` |
    | Ürt·Brango | 100.0% | 5000 | min `2044` · max `305816` |

??? abstract "UretimRct_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 11 | min `1` · max `1012` |
    | Topt·V8 | 66.7% | 2 | min `1` · max `2` |
    | eTic·Adım | 99.9% | 392 | min `2` · max `397` |
    | Ürt·Elitra | 95.6% | 492 | min `325` · max `127486` |
    | Ürt·Brango | 95.8% | 429 | min `1108` · max `28058` |

??? abstract "UretimRct_FID2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 27.5% | 445 | `107368` (13); `107487` (13); `107235` (13); `107234` (13); `61802` (13); `96527` (12); `107428` (12); `96477` (11) |
    | Ürt·Brango | 6.3% | 288 | `28057` (1); `28056` (1); `28054` (1); `28053` (1); `28051` (1); `28050` (1); `28048` (1); `28047` (1) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `3` |
    | Topt·V8 | 66.7% | 1 | min `1` · max `1` |
    | eTic·Adım | 99.9% | 2 | min `1` · max `12` |
    | Ürt·Elitra | 95.6% | 2 | min `1` · max `2` |
    | Ürt·Brango | 95.4% | 3 | min `1` · max `4` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `2475` · max `2475` |
    | Mezb·V3 | 100.0% | 15 | min `7` · max `4102` |
    | Topt·V8 | 66.7% | 1 | min `1207` · max `1207` |
    | eTic·Adım | 99.9% | 240 | min `452` · max `1216` |
    | Ürt·Elitra | 72.7% | 280 | min `22` · max `17132` |
    | Ürt·Brango | 89.7% | 221 | min `4` · max `15874` |

??? abstract "SATIRTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Stok` (3) |
    | Mezb·V3 | 100.0% | 1 | `Stok` (33) |
    | Topt·V8 | 66.7% | 1 | `Stok` (2) |
    | eTic·Adım | 99.9% | 1 | `Stok` (1245) |
    | Ürt·Elitra | 95.6% | 2 | `Stok` (3290); `Recete` (1220) |
    | Ürt·Brango | 95.6% | 3 | `Stok` (3859); `Recete` (288); `Açıklama` (281) |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (3) |
    | Mezb·V3 | 100.0% | 4 | `1` (29); `3` (2); `160` (1); `140` (1) |
    | Topt·V8 | 66.7% | 1 | `1` (2) |
    | eTic·Adım | 99.8% | 122 | `1` (458); `2` (104); `4` (56); `0.1` (52); `6` (47); `0.6` (26); `0.25` (23); `8` (23) |
    | Ürt·Elitra | 94.7% | 209 | `1` (2124); `2` (315); `4` (271); `0.5` (220); `0.35` (194); `3` (117); `1.2` (91); `0.55` (90) |
    | Ürt·Brango | 90.1% | 210 | `1` (2030); `2` (323); `15` (230); `3` (194); `10` (190); `0.2` (142); `4` (85); `6` (67) |

??? abstract "TOPLAMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 66.7% | 1 | `35` (2) |
    | eTic·Adım | 2.6% | 19 | `1` (9); `2` (6); `15` (2); `125.001` (1); `6.205` (1); `31.25` (1); `483.34` (1); `287.549` (1) |
    | Ürt·Elitra | 83.3% | 763 | `10.08` (204); `12.6` (88); `144` (51); `30.24` (44); `52.8` (40); `400` (37); `38.436` (35); `6.192` (34) |
    | Ürt·Brango | 21.5% | 73 | `90` (92); `216` (92); `12` (88); `22.08` (81); `1351.76` (81); `27.5` (58); `21.2544` (47); `72.5` (36) |

??? abstract "HAMSTOKKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `BYB083` (3) |
    | Mezb·V3 | 100.0% | 15 | `00007` (6); `00008` (5); `00009` (5); `00011` (4); `00010` (3); `SE0005` (1); `00025` (1); `SE0059` (1) |
    | Topt·V8 | 66.7% | 1 | `70` (2) |
    | eTic·Adım | 99.9% | 240 | `150.12.001` (61); `150.10.007` (60); `150.01.005` (51); `150.07.002` (36); `150.19.001` (32); `150.07.003` (32); `150.03.007` (30); `150.09.001` (28) |
    | Ürt·Elitra | 95.6% | 366 | `S-005734` (196); `S-002766` (192); `S-001663` (186); `S-000633` (181); `S-000503` (179); `S-000317` (76); `S-000635` (70); `S-006256` (67) |
    | Ürt·Brango | 89.8% | 221 | `150.01.289` (312); `150.17.010` (142); `150.17.009` (142); `150.17.013` (141); `152.27.029` (138); `153.15.0509` (137); `153.01.032` (115); `150.08.006` (92) |

??? abstract "HAMSTOKADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `120 BOBO ÜÇTEKER` (3) |
    | Mezb·V3 | 100.0% | 15 | `DERİ BÜYÜKBAŞ` (6); `SAKATAT TAKIM BÜYÜKBAŞ` (5); `CİGER BÜYÜKBAŞ` (5); `KARKAS KÜÇÜKBAŞ` (4); `KARKAS DANA` (3); `DANA KARKAS KG` (1); `FİRE` (1); `DANA BUT KEMİKLİ` (1) |
    | Topt·V8 | 66.7% | 1 | `BASKI` (2) |
    | eTic·Adım | 99.9% | 237 | `BOYA SİYAH` (61); `ASPİRİN NAYLON 105CM.` (60); `20*20*0,7 MM PROFİL` (51); `FERMUAR BAŞLIĞI` (36); `SUNTALAM BEYAZ` (32); `MİNDER-KIRLENT-PUF FERMUARI.` (32); `4*35 SUNTA VİDASI` (30); `DÜĞME (KAPSÜL)` (28) |
    | Ürt·Elitra | 95.6% | 548 | `140 CM RULO GRİPİN ELİTRA LOGOLU BEYAZ KARIŞIM (HAVA DELİKLİ…` (196); `AHŞAP MALZEME KUTUSU-ÖLÇÜSÜ:250*330*173 C-TST` (192); `KIRLENT İÇİ 50*50 %50 KARIŞIM 450 GR` (186); `KARTON 250*2500 KENAR LEVHA` (179); `1650 MM*1700 MM DÜZ İNCE 5 MC (HAVA DELİKLİ) ORJİNAL` (128); `SIRTLIK MEKANİZMA ÇİFTLİ 33X26 CM` (76); `3400 MM*1600 MM DÜZ İNCE NAYLON 5 MC (HAVA DELİKLİ) ORJİNAL` (70); `OSCAR 101 KREM` (67) |
    | Ürt·Brango | 95.6% | 214 | `SAC*` (312); `ŞERİT TOKASI` (142); `ŞERİT` (142); `BASKISIZ EKO KARTON*` (141); `3,9*25 YHB MATKAP UÇLU VİDA` (138); `3,9*25 YHB MATKAP UÇLU VIDA` (137); `TURBO PERVAZ` (120); `SDAFYMP05 - VİDA TAPASI` (115) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ADET` (3) |
    | Mezb·V3 | 100.0% | 1 | `Kg` (33) |
    | Topt·V8 | 66.7% | 1 | `Kg` (2) |
    | eTic·Adım | 97.4% | 6 | `Adet` (718); `Metre` (226); `Kg` (100); `M2` (97); `KG` (70); `metre` (3) |
    | Ürt·Elitra | 95.6% | 5 | `ADET` (3023); `MT` (912); `KG` (548); `M3` (22); `TAKIM` (5) |
    | Ürt·Brango | 89.8% | 7 | `Adet` (2483); `Kg` (810); `ADET(UNIT)` (298); `Metre` (234); `Takım` (176); `M2` (96); `CM3` (50) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 66.7% | 1 | `35` (2) |
    | eTic·Adım | 2.6% | 13 | `1` (18); `15` (3); `0.55` (2); `833.34` (1); `16.33` (1); `125` (1); `219.7` (1); `287.5494` (1) |
    | Ürt·Elitra | 83.9% | 539 | `10.08` (250); `12.6` (88); `52.8` (79); `72` (68); `109.817` (62); `102.33` (58); `100.091` (39); `138` (38) |
    | Ürt·Brango | 21.8% | 35 | `27.5` (104); `90` (92); `216` (92); `12` (88); `22.08` (81); `1351.76` (81); `4.32` (60); `43.809523` (50) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 93.9% | 2 | `18` (30); `1` (1) |
    | Topt·V8 | 66.7% | 1 | `20` (2) |
    | eTic·Adım | 99.9% | 2 | `20` (631); `10` (614) |
    | Ürt·Elitra | 64.0% | 2 | `20` (2368); `10` (882) |
    | Ürt·Brango | 35.6% | 1 | `20` (1578) |

??? abstract "KDVTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 66.7% | 1 | `7` (2) |
    | eTic·Adım | 2.6% | 19 | `0.1` (9); `0.2` (6); `3` (2); `12.5` (1); `1.241` (1); `6.25` (1); `96.668` (1); `28.755` (1) |
    | Ürt·Elitra | 52.9% | 389 | `1.68` (205); `2.1` (89); `24` (51); `5.04` (47); `8.8` (40); `6.406` (35); `1.032` (34); `12.6` (32) |
    | Ürt·Brango | 9.4% | 37 | `18` (92); `5.5` (56); `4.2509` (47); `14.5` (36); `2` (28); `3.3392` (21); `5.4534` (20); `7.92` (19) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (3) |
    | Mezb·V3 | 100.0% | 1 | `1` (33) |
    | Topt·V8 | 66.7% | 1 | `1` (2) |
    | eTic·Adım | 98.6% | 4 | `1` (1113); `6` (100); `0.029736` (11); `0.03599` (4) |
    | Ürt·Elitra | 95.6% | 2 | `1` (4504); `1.3` (6) |
    | Ürt·Brango | 89.8% | 1 | `1` (4147) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (3) |
    | Mezb·V3 | 100.0% | 1 | `TL` (33) |
    | Topt·V8 | 66.7% | 1 | `TL` (2) |
    | eTic·Adım | 99.9% | 1 | `TL` (1245) |
    | Ürt·Elitra | 95.3% | 2 | `TL` (4509); `$` (1) |
    | Ürt·Brango | 89.8% | 1 | `TL` (4147) |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (3) |
    | Mezb·V3 | 100.0% | 1 | `TL` (33) |
    | Topt·V8 | 66.7% | 1 | `TL` (2) |
    | eTic·Adım | 99.9% | 1 | `TL` (1245) |
    | Ürt·Elitra | 68.0% | 2 | `TL` (3180); `$` (110) |
    | Ürt·Brango | 83.5% | 2 | `TL` (3778); `$` (81) |

??? abstract "URETIMCARPANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (3) |
    | Mezb·V3 | 100.0% | 1 | `1` (33) |
    | Topt·V8 | 66.7% | 1 | `1` (2) |
    | eTic·Adım | 99.9% | 11 | `1` (1230); `0.2` (3); `0.6` (3); `0.4779` (2); `0.38` (1); `0.25` (1); `2.2` (1); `1.3` (1) |
    | Ürt·Elitra | 95.5% | 194 | `1` (2838); `2` (224); `4` (187); `0.5` (144); `3` (78); `0.35` (70); `2.5` (63); `12` (63) |
    | Ürt·Brango | 89.2% | 36 | `1` (3990); `2` (31); `10` (17); `6` (16); `4` (16); `0.211827` (14); `15` (6); `3` (5) |

??? abstract "MIKTARTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 21.2% | 1 | `1` (7) |
    | Ürt·Elitra | 1.8% | 1 | `Formül` (203) |
    | Ürt·Brango | 20.9% | 1 | `Formül` (893) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 31.9% | 159 | `AYAK` (268); `ANA KUMAŞ` (143); `KUMAŞ` (121); `ÖN-ARKA AYAK` (86); `ORTA AYAK` (66); `FİTİL` (55); `ALT KASA` (53); `47X47 1 AD` (30) |
    | Ürt·Brango | 26.0% | 17 | `BOYA` (273); `KARTON` (141); `KASA SACI` (141); `KANAT SACI` (140); `FİTİL` (126); `İÇ AHŞAP` (91); `DIŞ AHŞAP` (91); `PROFİL` (81) |

??? abstract "ORAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 36.4% | 5 | `100` (8); `1` (1); `99` (1); `60` (1); `40` (1) |

??? abstract "Inisiyatif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 6.1% | 1 | `1` (2) |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `0-0001` (3) |
    | Mezb·V3 | 100.0% | 4 | `0-0001` (11); `0-0002` (9); `0-0003` (7); `0-0004` (6) |
    | Topt·V8 | 66.7% | 1 | `0-0001` (2) |
    | eTic·Adım | 99.9% | 13 | `0-0001` (392); `0-0002` (264); `0-0003` (161); `0-0004` (139); `0-0005` (94); `0-0006` (67); `0-0007` (52); `0-0008` (40) |
    | Ürt·Elitra | 95.5% | 20 | `0-0001` (482); `0-0002` (437); `0-0003` (393); `0-0004` (337); `0-0005` (326); `0-0006` (305); `0-0007` (295); `0-0008` (287) |
    | Ürt·Brango | 93.0% | 20 | `0-0002` (425); `0-0001` (425); `0-0004` (283); `0-0003` (262); `0-0005` (258); `0-0009` (245); `0-0007` (230); `0-0010` (229) |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 14.1% | 70 | `SAC DKP 0,9` (154); `SAC DKP 1,2` (87); `86,5x195` (55); `90,5x197` (48); `179x214` (44); `180x215` (24); `SAC DKP 1,1` (20); `90,5x199` (18) |

??? abstract "GRUP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ÇOCUK GEREÇLERİ` (3) |
    | Mezb·V3 | 18.2% | 4 | `BÜYÜKBAŞ ÜRÜN` (2); `SAKATAT BÜYÜKBAŞ` (2); `KÜÇÜKBAŞ ÜRÜN` (1); `DERİ` (1) |
    | eTic·Adım | 98.4% | 31 | `HIRDAVAT - 03` (192); `PROFİL - 01` (117); `BOYA - 12` (100); `SUNTA RAF` (91); `KARTON - 11` (81); `FERMUAR - 07` (72); `NAYLON - 10` (67); `ÇİÇEKLİK ALT RAF - 1` (64) |
    | Ürt·Elitra | 68.0% | 13 | `KUMAŞ` (907); `NAYLON` (548); `KIRLENT İÇİ` (374); `KARTON` (371); `AHŞAP GRUBU` (332); `HIRDAVAT` (247); `AYAK` (137); `MEKAS-MEKANİZMA` (123) |
    | Ürt·Brango | 72.7% | 27 | `17-ANB` (503); `27-HIRDAVAT` (344); `01-SAC DKP` (316); `13-AÇMA KOL` (270); `32-MALZEME` (227); `11-KİLİT` (181); `15-BOYA` (155); `08-MENTEŞE` (141) |

??? abstract "GOSTERIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 1 | `1` (1) |
    | Ürt·Elitra | 40.3% | 1 | `1` (1805) |
    | Ürt·Brango | 74.3% | 1 | `1` (3485) |

??? abstract "HESAPSABLONU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.7% | 10 | `([BOY]*[EN]*[YÜK.]*[Kul_Mik.])/(240*140*2,5)` (38); `([BOY]*[Kul_Mik.])/600` (35); `([BOY]*[EN]*[YÜK.]*[Kul_Mik.])/(220*122*1,5)` (35); `([BOY]*[EN]*[YÜK.]*[Kul_Mik.])/[7 hane]` (28); `([BOY]*[EN]*[YÜK.]*[Kul_Mik.])/(240*140*4)` (19); `([BOY]*[EN]*[YÜK.]*[Kul_Mik.])/(210*280*0,8)` (17); `([BOY]*[EN]*[YÜK.]*[Kul_Mik.])/(140*100*1)` (13); `([BOY]*[EN]*[YÜK.]*[Kul_Mik.])/(130*250*0,2)` (7) |
    | Ürt·Brango | 20.9% | 15 | `(([Kasa_En]+([Dış Pervaz Sağ]+[Dış Pervaz Sol])+([Duvar Kal]…` (141); `((([Kasa_Boy]+[Dış Pervaz Üst])*(([Duvar Kal]-14,5)+([Dış Pe…` (137); `([Kanat_En]*[Kanat_Boy]/10000)/4,5` (130); `(([Kasa_Boy]*2)+([Kasa_En]+5))/100` (126); `[Kanat_En]*[Kanat_Boy]/10000` (113); `(([Kanat_En]-1)*14*0,60*7,86/10000)*3` (81); `((17,5*([Kanat_Boy]+4)*2)*[Stok_Yükseklik]*7,86/10000)+(17,5…` (78); `((([Kanat_En]+15,5)*([Kanat_Boy]))+(([Kanat_En]+6,4)*([Kanat…` (36) |

??? abstract "Deger1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.8% | 28 | `2.5` (48); `25` (21); `10` (17); `3.5` (14); `5` (11); `12.5` (10); `7` (7); `26` (6) |
    | Ürt·Brango | 7.3% | 42 | `90.5` (79); `86.5` (64); `179` (47); `180` (29); `91.5` (24); `87.5` (13); `185` (10); `175` (7) |

??? abstract "Deger2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.9% | 61 | `95` (16); `98` (13); `35` (10); `101` (9); `88` (8); `40` (7); `61` (7); `15` (6) |
    | Ürt·Brango | 7.3% | 36 | `195` (59); `197` (50); `214` (46); `215` (34); `199` (18); `225` (15); `196` (14); `198` (10) |

??? abstract "Deger3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.7% | 7 | `2.5` (101); `1.5` (35); `4` (24); `0.8` (17); `1` (13); `0.2` (7); `11` (6) |

??? abstract "Deger4"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.8% | 4 | `1` (107); `2` (84); `4` (11); `6` (1) |

??? abstract "Deger1HS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.8% | 28 | `2,5` (48); `25` (21); `10` (17); `3,5` (14); `5` (11); `12,5` (10); `7` (7); `26` (6) |
    | Ürt·Brango | 7.2% | 5 | `[Kasa_En]+[Dış Pervaz Sağ]+[Dış Pervaz Sol]+([Duvar Kal]*2)+…` (141); `[Kanat_En]-1` (102); `[Kanat_En]+3` (80); `[Kanat_En]` (11); `[Modül_En]-1` (6) |

??? abstract "Deger2HS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.9% | 61 | `95` (16); `98` (13); `35` (10); `101` (9); `88` (8); `40` (7); `61` (7); `15` (6) |
    | Ürt·Brango | 7.2% | 5 | `[Kasa_Boy]+[Dış Pervaz Üst]+5` (141); `[Kanat_Boy]-1` (102); `[Kanat_Boy]+1` (80); `[Kanat_Boy]` (11); `[Modül_Boy]-1` (6) |

??? abstract "Deger3HS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.7% | 7 | `2,5` (101); `1,5` (35); `4` (24); `0,8` (17); `1` (13); `0,2` (7); `11` (6) |

??? abstract "Deger4HS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.8% | 4 | `1` (107); `2` (84); `4` (11); `6` (1) |

??? abstract "Yazdir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 40.4% | 1 | `1` (1805) |
    | Ürt·Brango | 49.7% | 1 | `1` (2426) |

??? abstract "STOKDOVIZBIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.4% | 4 | `0.55` (2); `94.74` (1); `112.37` (1); `3321` (1) |
    | Ürt·Elitra | 64.1% | 316 | `265` (38); `135` (35); `791` (35); `10.08` (27); `254.819664` (27); `13000` (22); `422` (18); `251.66427` (17) |
    | Ürt·Brango | 5.9% | 6 | `22.08` (77); `1351.76` (60); `216` (46); `2036.04` (11); `325` (4); `102` (4) |

??? abstract "ACIKLAMA2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.4% | 15 | `KL*** 1***` (9); `KL*** 2***` (4); `KL*** 5***` (3); `KL*** 4***` (3); `KL*** 3***` (3); `KL*** 12***` (1); `KL*** 11***` (1); `KL*** 6***` (1) |

??? abstract "GosterilecekAsama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.0% | 0 | min `1` · max `13` |
    | Ürt·Brango | 2.7% | 1 | `4` (122) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:30 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | 3 | 2026-10-13 12:32:20 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:43 |
| Mezb·V3 | mezbaha | 33 | 2026-11-13 08:52:08 |
| Topt·V8 | toptan | 3 | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | 1.246 | 2026-10-31 10:03:37 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:15 |
| Ürt·Elitra | uretim | 460.038 | 2026-09-22 12:28:49 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 212.837 | 2026-10-06 23:35:40 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMRCTDT.md`</small>
