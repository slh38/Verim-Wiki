# BIRIMTANIMDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Birim setindeki birimler, ana birime çarpanları ve e-Fatura (UN/ECE) birim kodları.

## Açıklama

e-Fatura/e-Arşiv XML'inde satır birimi bu tablodaki `EFaturaBirimi`'nden gelir (yoksa 'C62'). Stoğa özel çarpan istisnaları `BIRIMCARPAN` tablosunda (değişince FIYAT.AnaBirimCarpani güncellenir).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BirimTanimDT_ID` 🔑 identity | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `BirimTanim_FID` | int | ✓ | Birim seti → BIRIMTANIM.<br>→ [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ | **100.0** | **100.0** | **50.0** | **100.0** | **100.0** | **63.6** | 17.9 | **75.0** | 2.4 | **100.0** | **76.7** |
| 3 | `EFaturaBirimi` | varchar(10) | ✓ | e-Fatura birim kodu (UN/ECE Rec 20): C62 = adet, KGM = kg, MTR = metre, PA = paket, PF = palet, NIU, TNE = ton. | **100.0** | **100.0** | **50.0** | **100.0** | **60.0** | **81.8** | **100.0** | **75.0** | **62.3** | · | **100.0** |
| 4 | `BIRIM` | varchar(10) | ✓ | Birim adı (Adet, Kg, Koli, Palet…). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.8** | **100.0** | **100.0** |
| 5 | `CARPAN` | decimal(18,6) | ✓ | Ana birime çarpan (Koli = 10 Adet → 10). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **79.8** | **100.0** | **100.0** | **100.0** | **93.3** |
| 6 | `BOLEN` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 7 | `EN` | decimal(18,6) | ✓ | Ölçü (en) — ebatlı ürün. | · | · | · | · | · | 9.1 | · | · | · | · | · |
| 8 | `BOY` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 9 | `YUKSEKLIK` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 10 | `AGIRLIK` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 11 | `ALAN` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 12 | `HACIM` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 13 | `Upt_Flg` | smallint | ✓ |  | **90.9** | **100.0** | **50.0** | **100.0** | **100.0** | **63.6** | 13.1 | 25.0 | 2.4 | 8.3 | 33.3 |
| 14 | `Guncel` | varchar(1) | ✓ | '+' = güncel kayıt. | · | · | **50.0** | · | · | 36.4 | **82.1** | 25.0 | **97.6** | · | 23.3 |
| 15 | `StokKart_FID` | int | ✓ | Stoğa özel birim tanımı (doluysa sadece o stok için geçerli).<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | · | · | **50.0** | · | · | 36.4 | **82.1** | 25.0 | **96.7** | · | 23.3 |
| 16 | `RefCarpan` hesaplanan | decimal(31,19) | ✓ | Referans çarpan (hesaplanan/yüksek hassasiyet). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **79.8** | **100.0** | **100.0** | **100.0** | **93.3** |

## İlişkiler

**Tanımlı foreign key'ler:**

- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md).`BirimTanim_ID` (CASCADE)

**Bu tablodan çıkan referanslar (`_FID`):**

- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (12):**

- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Alinan_BirimTanimDT_FID`
- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Verilen_BirimTanimDT_FID`
- [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md).`BirimTanimDT_FID`
- [FIYAT](../tablolar/FIYAT.md).`BirimTanimDT_FID`
- [FIYAT_DEL](../tablolar/FIYAT_DEL.md).`BirimTanimDT_FID`
- [FIYAT_UPT](../tablolar/FIYAT_UPT.md).`BirimTanimDT_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Alinan_BirimTanimDT_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Verilen_BirimTanimDT_FID`
- [rpr_ALTSTOKTOPLAMLARI2](../tablolar/rpr_ALTSTOKTOPLAMLARI2.md).`BirimTanimDT_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md).`BirimTanimDT_FID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md).`BirimTanimDT_FID`
- [YENIFIYAT](../tablolar/YENIFIYAT.md).`BirimTanimDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BIRIMTANIMDT"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n0["BIRIMTANIMDT"] -->|StokKart_FID| n2["STOKKART"]
    n3["AVANTAJLIURUN"] -->|Verilen_BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n3["AVANTAJLIURUN"] -->|Alinan_BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n4["BIRIMCARPAN"] -->|BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n5["FIYAT"] -->|BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n6["FIYAT_DEL"] -->|BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n7["FIYAT_UPT"] -->|BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n8["HEDIYEURUN"] -->|Verilen_BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n8["HEDIYEURUN"] -->|Alinan_BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n9["rpr_ALTSTOKTOPLAMLARI2"] -->|BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n10["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n11["TAKIMURUN"] -->|BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    n12["YENIFIYAT"] -->|BirimTanimDT_FID| n0["BIRIMTANIMDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (27):** [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md), [FN$BirimSeti](../fonksiyonlar/FN$BirimSeti.md), [FN$BirimSetiOzeti](../fonksiyonlar/FN$BirimSetiOzeti.md), [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md), [FN$StokBirimGetir](../fonksiyonlar/FN$StokBirimGetir.md), [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md), [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md), [TGR_TAKIMURUN_After_Insert&Update](../triggerlar/TGR_TAKIMURUN_After_Insert_Update.md), [TGR_TAKIMURUN_After_InsertUpdate](../triggerlar/TGR_TAKIMURUN_After_InsertUpdate.md), [View_BasitFiyatliAltStokluStokListesi](../viewler/View_BasitFiyatliAltStokluStokListesi.md), [View_BasitFiyatliStokListesi](../viewler/View_BasitFiyatliStokListesi.md), [View_BIRIMCARPANLISTESI](../viewler/View_BIRIMCARPANLISTESI.md), [View_STOKBIRIMLERI](../viewler/View_STOKBIRIMLERI.md), [__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md), [__Products](../viewler/__Products.md), [__ProductUnits](../viewler/__ProductUnits.md), [__ProductUnits_FytBrmLst](../viewler/__ProductUnits_FytBrmLst.md), [__SiparisKoliAdetBul](../prosedurler/__SiparisKoliAdetBul.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md), [__TopluFiyatGuncelleme](../prosedurler/__TopluFiyatGuncelleme.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BIRIMTANIMDT | CLUSTERED | ✓ | ✓ | BirimTanimDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BirimTanimDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | min `1` · max `14` |
    | Rest·Altın | 100.0% | 2 | min `1` · max `2` |
    | Sip·V1 | 100.0% | 8 | min `1` · max `8` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 100.0% | 5 | min `1` · max `5` |
    | Topt·V8 | 100.0% | 11 | min `1` · max `11` |
    | eTic·Adım | 100.0% | 84 | min `1` · max `93` |
    | eTic·DBMob | 100.0% | 8 | min `1` · max `9` |
    | Ürt·Elitra | 100.0% | 491 | min `1` · max `510` |
    | Ürt·Zelmira | 100.0% | 12 | min `1` · max `12` |
    | Ürt·Brango | 100.0% | 30 | min `1` · max `1029` |

??? abstract "BirimTanim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 9 | min `1` · max `9` |
    | Rest·Altın | 100.0% | 2 | min `1` · max `2` |
    | Sip·V1 | 50.0% | 4 | min `1` · max `4` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 100.0% | 3 | min `1` · max `3` |
    | Topt·V8 | 63.6% | 7 | min `1` · max `8` |
    | eTic·Adım | 17.9% | 15 | min `1` · max `20` |
    | eTic·DBMob | 75.0% | 6 | min `1` · max `7` |
    | Ürt·Elitra | 2.4% | 11 | min `1` · max `14` |
    | Ürt·Zelmira | 100.0% | 12 | min `1` · max `12` |
    | Ürt·Brango | 76.7% | 23 | min `1` · max `1021` |

??? abstract "EFaturaBirimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `C62` (6); `PA` (2); `KGM` (1); `SET` (1); `PR` (1) |
    | Rest·Altın | 100.0% | 2 | `KGM` (1); `C62` (1) |
    | Sip·V1 | 50.0% | 4 | `KGM` (1); `PF` (1); `PK` (1); `C62` (1) |
    | Rest·V2 | 100.0% | 2 | `KGM` (1); `C62` (1) |
    | Mezb·V3 | 60.0% | 1 | `C62` (3) |
    | Topt·V8 | 81.8% | 5 | `C62` (3); `KGM` (2); `MTR` (2); `MTK` (1); `LTR` (1) |
    | eTic·Adım | 100.0% | 12 | `C62` (27); `MTK` (17); `KGM` (13); `MTQ` (10); `CMT` (5); `MTR` (4); `GRM` (2); `NIU` (2) |
    | eTic·DBMob | 75.0% | 5 | `C62` (2); `PA` (1); `AD` (1); `KWH` (1); `EA` (1) |
    | Ürt·Elitra | 62.3% | 8 | `C62` (204); `SET` (27); `CL` (20); `MTQ` (19); `MTR` (18); `KGM` (12); `KF` (4); `PA` (2) |
    | Ürt·Brango | 100.0% | 19 | `NIU` (7); `MTQ` (2); `MTK` (2); `C62` (2); `SET` (2); `KGM` (2); `28` (1); `LTR` (1) |

??? abstract "BIRIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `KG` (1); `ADET(UNIT)` (1); `2'li` (1); `PAKET` (1); `TAKIM` (1); `Paket` (1); `ÇİFT` (1); `Adet-2` (1) |
    | Rest·Altın | 100.0% | 2 | `Kg` (1); `Adet` (1) |
    | Sip·V1 | 100.0% | 5 | `KOLİ` (3); `PALET` (2); `Teneke` (1); `KG` (1); `ADET` (1) |
    | Rest·V2 | 100.0% | 2 | `Kg` (1); `Adet` (1) |
    | Mezb·V3 | 100.0% | 4 | `Adet` (2); `Koli` (1); `Kutu` (1); `Kg` (1) |
    | Topt·V8 | 100.0% | 9 | `KG` (3); `PCS` (1); `PIECE` (1); `MT` (1); `Mt` (1); `M2` (1); `Lt` (1); `Kg` (1) |
    | eTic·Adım | 100.0% | 24 | `Adet` (26); `M2` (15); `Metre` (9); `Kg` (8); `KG` (3); `santimetre` (2); `ADET` (2); `METRE` (2) |
    | eTic·DBMob | 100.0% | 7 | `Paket` (2); `PAKET` (1); `AD` (1); `KİLOWATT S` (1); `EA` (1); `ADET(UNIT)` (1); `ADET` (1) |
    | Ürt·Elitra | 99.8% | 40 | `ADET` (173); `AD` (61); `TAKIM` (57); `Bobin` (31); `M3` (29); `KĞ` (22); `MT` (16); `Adet` (15) |
    | Ürt·Zelmira | 100.0% | 12 | `PAKET` (1); `TKM` (1); `M` (1); `Metre` (1); `mt` (1); `Takım` (1); `MT` (1); `MTR` (1) |
    | Ürt·Brango | 100.0% | 24 | `ADET` (6); `Adet` (2); `28` (1); `LİTRE` (1); `TK` (1); `KOLİ` (1); `METRE KÜP` (1); `METRE KARE` (1) |

??? abstract "CARPAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `1` (10); `2` (1) |
    | Rest·Altın | 100.0% | 1 | `1` (2) |
    | Sip·V1 | 100.0% | 4 | `10` (3); `1` (2); `100` (2); `20` (1) |
    | Rest·V2 | 100.0% | 1 | `1` (2) |
    | Mezb·V3 | 100.0% | 3 | `1` (3); `100` (1); `10` (1) |
    | Topt·V8 | 100.0% | 1 | `1` (11) |
    | eTic·Adım | 79.8% | 15 | `1` (47); `6` (6); `0.01` (2); `0.1` (1); `1000` (1); `0.03599` (1); `0.02025` (1); `0.01369` (1) |
    | eTic·DBMob | 100.0% | 2 | `1` (7); `6` (1) |
    | Ürt·Elitra | 100.0% | 92 | `1` (396); `0.1344` (2); `0.179914` (2); `2.531256` (2); `0.09072` (2); `0.020703` (1); `0.058` (1); `0.03266` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (12) |
    | Ürt·Brango | 93.3% | 1 | `1` (28) |

??? abstract "EN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 9.1% | 1 | `1` (1) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 90.9% | 2 | `2` (8); `1` (2) |
    | Rest·Altın | 100.0% | 1 | `1` (2) |
    | Sip·V1 | 50.0% | 1 | `1` (4) |
    | Rest·V2 | 100.0% | 1 | `1` (2) |
    | Mezb·V3 | 100.0% | 1 | `1` (5) |
    | Topt·V8 | 63.6% | 1 | `1` (7) |
    | eTic·Adım | 13.1% | 2 | `1` (9); `2` (2) |
    | eTic·DBMob | 25.0% | 1 | `1` (2) |
    | Ürt·Elitra | 2.4% | 2 | `2` (9); `1` (3) |
    | Ürt·Zelmira | 8.3% | 1 | `1` (1) |
    | Ürt·Brango | 33.3% | 1 | `1` (10) |

??? abstract "Guncel"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 50.0% | 1 | `+` (4) |
    | Topt·V8 | 36.4% | 1 | `+` (4) |
    | eTic·Adım | 82.1% | 1 | `+` (69) |
    | eTic·DBMob | 25.0% | 1 | `+` (2) |
    | Ürt·Elitra | 97.6% | 1 | `+` (479) |
    | Ürt·Brango | 23.3% | 1 | `+` (7) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 50.0% | 3 | min `1971` · max `5442` |
    | Topt·V8 | 36.4% | 4 | min `11` · max `148` |
    | eTic·Adım | 82.1% | 55 | min `518` · max `1282` |
    | eTic·DBMob | 25.0% | 2 | min `2901` · max `2926` |
    | Ürt·Elitra | 96.7% | 464 | min `4` · max `17097` |
    | Ürt·Brango | 23.3% | 7 | min `30` · max `6586` |

??? abstract "RefCarpan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `1` (10); `2` (1) |
    | Rest·Altın | 100.0% | 1 | `1` (2) |
    | Sip·V1 | 100.0% | 4 | `10` (3); `1` (2); `100` (2); `20` (1) |
    | Rest·V2 | 100.0% | 1 | `1` (2) |
    | Mezb·V3 | 100.0% | 3 | `1` (3); `100` (1); `10` (1) |
    | Topt·V8 | 100.0% | 1 | `1` (11) |
    | eTic·Adım | 79.8% | 15 | `1` (47); `6` (6); `0.01` (2); `0.1` (1); `1000` (1); `0.03599` (1); `0.02025` (1); `0.01369` (1) |
    | eTic·DBMob | 100.0% | 2 | `1` (7); `6` (1) |
    | Ürt·Elitra | 100.0% | 92 | `1` (396); `0.1344` (2); `0.179914` (2); `2.531256` (2); `0.09072` (2); `0.020703` (1); `0.058` (1); `0.03266` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (12) |
    | Ürt·Brango | 93.3% | 1 | `1` (28) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 11 | 2026-10-20 07:36:02 |
| Rest·Altın | restoran | 2 | 2026-11-04 17:03:37 |
| Sip·V1 | siparis | 8 | 2026-10-13 12:28:50 |
| Rest·V2 | restoran | 2 | 2026-10-13 12:29:56 |
| Mezb·V3 | mezbaha | 5 | 2026-10-13 12:31:08 |
| Topt·V8 | toptan | 11 | 2026-10-13 12:32:24 |
| eTic·Adım | eticaret | 84 | 2026-10-17 12:38:00 |
| eTic·DBMob | eticaret | 8 | 2026-08-24 14:51:45 |
| Ürt·Elitra | uretim | 491 | 2026-09-22 10:05:42 |
| Ürt·Zelmira | uretim | 12 | 2026-03-30 09:30:20 |
| Ürt·Brango | uretim | 30 | 2026-11-11 10:37:22 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BIRIMTANIMDT.md`</small>
