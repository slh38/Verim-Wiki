# DEPOSAYDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Depo sayım satırları — stok başına sayılan miktar, sayım anındaki mevcut, fark ve değerler. GeraPOSWeb her okutmada satır ekler; aynı stok birden çok satırda olabilir.

## Açıklama

## Not

Aynı stok birden fazla satırda olabilir (her okutma ayrı satır ya da aynı satırın miktarı artırılır). Toplamak için `StokKart_FID` (+ `BOYUT1_FID`, `BOYUT2_FID`) bazında `SUM(SAYIMMEVCUDU)` kullanın; 🟧 `__DepoSayimTekrarlanan` de bunu yapar.

Stok silinirken 🟧 `__STOKSIL` bu tabloyu kontrol eder (sayımda geçen stok silinmez, muhtemelen).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DepoSayDT_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 2 | `DepoSay_FID` | int | ✓ | Başlık → DEPOSAY.<br>→ [DEPOSAY](../tablolar/DEPOSAY.md) _(ad kuralından tahmin)_ | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 3 | `Depolar_FID` | int | ✓ | Depo (başlıktan kopya).<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 4 | `StokKart_FID` | int | ✓ | Sayılan stok.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 5 | `STOKADI` | varchar(100) | ✓ | Stok adı (kopya). | **100.0** |  | · |  |  |  | **100.0** |  |  |  |  |
| 6 | `MEVCUT` | decimal(18,6) | ✓ | Sayım anındaki sistem mevcudu (V21'de yalnız %4 dolu — GeraPOSWeb yazmıyor). | 3.9 |  | · |  |  |  | 40.7 |  |  |  |  |
| 7 | `SAYIMMEVCUDU` | decimal(18,6) | ✓ | Sayılan miktar × birim çarpanı (ana birimde). | 14.2 |  | **100.0** |  |  |  | **67.9** |  |  |  |  |
| 8 | `FARK` | decimal(18,6) | ✓ | Sayılan − mevcut (V21 %18). Stoğa aktarımda kullanılan değer, muhtemelen. | 17.6 |  | · |  |  |  | **69.3** |  |  |  |  |
| 9 | `BIRIMFIYAT` | decimal(18,6) | ✓ | Birim fiyat (V21 %87). | **87.0** |  | · |  |  |  | 0.2 |  |  |  |  |
| 10 | `SONSATISFIYATI` | decimal(18,6) | ✓ | Son satış fiyatı. | 8.9 |  | · |  |  |  | 46.6 |  |  |  |  |
| 11 | `MEVCUTEDERI` | decimal(18,6) | ✓ | Mevcut × fiyat. | 0.3 |  | · |  |  |  | · |  |  |  |  |
| 12 | `SAYIMEDERI` | decimal(18,6) | ✓ | Sayılan × fiyat. | 2.0 |  | · |  |  |  | · |  |  |  |  |
| 13 | `SATISEDERI` | decimal(18,6) | ✓ | Sayılan × satış fiyatı. | 2.6 |  | · |  |  |  | 0.2 |  |  |  |  |
| 14 | `STOKKODU` | varchar(30) | ✓ | Stok kodu (kopya). | **100.0** |  | · |  |  |  | **100.0** |  |  |  |  |
| 15 | `TARIH` | datetime | ✓ | Sayım tarihi (başlıktan). | **100.0** |  | · |  |  |  | **100.0** |  |  |  |  |
| 16 | `BARKOD` | varchar(30) | ✓ | Okutulan barkod (V21 %83). | **82.9** |  | · |  |  |  | · |  |  |  |  |
| 17 | `SATIR` | varchar(8) | ✓ | Satır sırası. GeraPOSWeb biçimi '0-00001' (String.Format '{0,4:00000}'); '0-0001' biçimi masaüstü olabilir. | **97.3** |  | · |  |  |  | **100.0** |  |  |  |  |
| 18 | `LOKASYON` | varchar(20) | ✓ | Lokasyon (boş). | · |  | · |  |  |  | · |  |  |  |  |
| 19 | `SAYILAN` | decimal(18,6) | ✓ | Sayılan miktar (satır biriminde). GeraPOSWeb'de her okutma +1 ya da 'miktar*barkod' biçiminde. | 14.2 |  | · |  |  |  | **80.3** |  |  |  |  |
| 20 | `BIRIMI` | varchar(10) | ✓ | Satır birimi. | **100.0** |  | · |  |  |  | **100.0** |  |  |  |  |
| 21 | `REFCARP` | decimal(18,6) | ✓ | Birim çarpanı. | **100.0** |  | · |  |  |  | **100.0** |  |  |  |  |
| 22 | `BIRIMFARK` | decimal(18,6) | ✓ | Fark (satır biriminde). | 2.7 |  | · |  |  |  | · |  |  |  |  |
| 23 | `ANABIRIM` | varchar(10) | ✓ | Ana birim. | **100.0** |  | · |  |  |  | **100.0** |  |  |  |  |
| 24 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ | Ana birim fiyatı. | 3.4 |  | · |  |  |  | · |  |  |  |  |
| 25 | `BOYUT1_FID` | int | ✓ | Varyant boyut 1 (beden/renk) — V21 %87. | **86.7** |  | · |  |  |  | · |  |  |  |  |
| 26 | `BOYUT2_FID` | int | ✓ | Varyant boyut 2. | **86.7** |  | · |  |  |  | · |  |  |  |  |
| 27 | `BoyutAdresi` | varchar(20) | ✓ | Varyant adresi (boyut kombinasyonu kodu). | **80.1** |  | · |  |  |  | · |  |  |  |  |
| 28 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  | · |  | · |  |  |  | · |  |  |  |  |
| 29 | `PARABIRIMI` | varchar(5) | ✓ | Para birimi. | 11.7 |  | · |  |  |  | · |  |  |  |  |
| 30 | `STOKDOVIZI` | varchar(5) | ✓ | Stok dövizi. | 11.7 |  | · |  |  |  | · |  |  |  |  |
| 31 | `KDV` | decimal(18,6) | ✓ | KDV oranı. | 11.7 |  | · |  |  |  | · |  |  |  |  |
| 32 | `SonKullanmaTarihi` | datetime | ✓ |  | · |  | · |  |  |  | · |  |  |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `DepoSay_FID` → [DEPOSAY](../tablolar/DEPOSAY.md).`DepoSay_ID` (CASCADE)

**Bu tablodan çıkan referanslar (`_FID`):**

- `DepoSay_FID` → [DEPOSAY](../tablolar/DEPOSAY.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEPOSAYDT"] -->|DepoSay_FID| n1["DEPOSAY"]
    n0["DEPOSAYDT"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["DEPOSAYDT"] -->|StokKart_FID| n3["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__DepoSayimTekrarlanan](../prosedurler/__DepoSayimTekrarlanan.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [TGR_DEPOSAY_After_Delete](../triggerlar/TGR_DEPOSAY_After_Delete.md), [__DepoSayimTekrarlanan](../prosedurler/__DepoSayimTekrarlanan.md)

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DEPOSAYDT | CLUSTERED | ✓ | ✓ | DepoSayDT_ID |  |
| PK__SAYDETAY__8A62CFB303BB8E22 | CLUSTERED | ✓ | ✓ | DepoSayDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DepoSayDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `7153` · max `95027` |
    | Sip·V1 | 100.0% | 1 | min `958` · max `958` |
    | eTic·Adım | 100.0% | 1445 | min `1` · max `1446` |

??? abstract "DepoSay_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 75 | min `5` · max `233` |
    | Sip·V1 | 100.0% | 1 | min `100` · max `100` |
    | eTic·Adım | 100.0% | 50 | min `1` · max `50` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `1` · max `2` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2409 | min `4` · max `300389` |
    | Sip·V1 | 100.0% | 1 | min `1969` · max `1969` |
    | eTic·Adım | 100.0% | 744 | min `3` · max `1342` |

??? abstract "STOKADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2376 | `Wee Baby Akıtmaz Kulplu Bardak Mavi 250 CC 754` (9); `Wee Baby Fırça Tarak Seti Mavi 803` (9); `Wee Baby Akıtmaz Kulplu Bardak Turuncu 250 CC 754` (8); `Wee Baby Burun Temizleyici 895` (8); `Wee Baby Doğal Selülozik Banyo Süngeri Pembe 915` (8); `Wee Baby Burun Aspiratörü Seti Saklama Kutusu Hediyeli 945` (8); `Wee Baby Emzik Saklama Kabı Pembe 117` (8); `Wee Baby Güvenlikli Yumuşak Kulak Çubuğu 60 Adet 894` (8) |
    | eTic·Adım | 100.0% | 739 | `SÜNGER 59*56*9 CM.` (8); `ÇOKLU ÇİÇEKLİK - METAL SİYAH RAF BEYAZ` (4); `SAFİR MASA  70X110 CEVİZ` (4); `MİAMİ SAFİR  TEKLİ KREM` (4); `MİAMİ SAFİR  TEKLİ ANTRASİT` (4); `MİAMİ SAFİR  2 Lİ KREM` (4); `MİAMİ SAFİR  2 Lİ GRİ` (4); `MİAMİ SAFİR  3+1+1 TAKIM SARI` (4) |

??? abstract "MEVCUT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.9% | 58 | `1` (174); `2` (121); `3` (73); `-1` (53); `4` (45); `5` (26); `6` (18); `7` (17) |
    | eTic·Adım | 40.7% | 187 | `200` (169); `-1` (52); `199` (29); `1000` (22); `-2` (17); `500` (13); `1` (12); `-3` (12) |

??? abstract "SAYIMMEVCUDU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.2% | 60 | `1` (239); `2` (138); `3` (87); `4` (82); `5` (40); `6` (27); `7` (16); `12` (12) |
    | Sip·V1 | 100.0% | 1 | `10` (1) |
    | eTic·Adım | 67.9% | 48 | `1000` (322); `200` (264); `1001` (209); `500` (72); `100` (55); `50` (6); `200200` (6); `10000` (4) |

??? abstract "FARK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 17.6% | 108 | `1` (274); `-1` (173); `2` (149); `-2` (117); `3` (90); `4` (85); `-3` (74); `-4` (44) |
    | eTic·Adım | 69.3% | 237 | `1000` (171); `200` (169); `801` (142); `500` (47); `201` (40); `800` (38); `1001` (17); `802` (17) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 87.0% | 729 | `149.99` (84); `129.99` (79); `189.99` (54); `159.99` (53); `99.99` (49); `139.99` (42); `3699` (41); `109.99` (40) |
    | eTic·Adım | 0.2% | 2 | `3980` (2); `2934` (1) |

??? abstract "SONSATISFIYATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.9% | 225 | `199.99` (43); `149.99` (40); `249.99` (38); `399.99` (30); `159.99` (22); `299.99` (21); `134.99` (18); `189.99` (16) |
    | eTic·Adım | 46.6% | 372 | `1297.99` (10); `977.99` (8); `997.99` (8); `6397.99` (8); `6697.99` (8); `5575` (8); `6297.99` (7); `2718.99` (7) |

??? abstract "MEVCUTEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.3% | 20 | `-159.99` (6); `1007.2333` (3); `-573.318` (2); `-2499.99` (1); `24980` (1); `16499` (1); `32998` (1); `-2725` (1) |

??? abstract "SAYIMEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.0% | 267 | `319.98` (5); `2900` (3); `550` (3); `99.99` (3); `399.99` (3); `10900` (3); `15490` (3); `14999.99` (3) |

??? abstract "SATISEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.6% | 251 | `319.98` (5); `379.99` (5); `399.99` (4); `899.98` (4); `999.96` (4); `759.98` (4); `499.98` (4); `399.98` (3) |
    | eTic·Adım | 0.2% | 3 | `597000` (1); `398000` (1); `246456` (1) |

??? abstract "STOKKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2409 | `BB[7 hane]` (12); `036547` (9); `031474` (9); `041910` (8); `038660` (8); `033497` (8); `051047` (8); `031661` (8) |
    | eTic·Adım | 100.0% | 744 | `150.05.005` (8); `152.20.041` (4); `152.20.040` (4); `152.20.037` (4); `152.20.036` (4); `152.02.045` (4); `152.02.043` (4); `152.02.042` (4) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 146 | min `2026-01-24T00:00:00` · max `2026-10-12T00:00:00` |
    | eTic·Adım | 100.0% | 33 | min `2026-01-07T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 82.9% | 252 | `[13 hane]` (399) |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.3% | 950 | `0-00001` (210); `0-0002` (34); `0-0001` (34); `0-0005` (32); `0-0004` (32); `0-0003` (32); `0-0006` (31); `0-0007` (29) |
    | eTic·Adım | 100.0% | 519 | `0-0001` (47); `0-0002` (26); `0-0003` (24); `0-0004` (20); `0-0006` (18); `0-0005` (17); `0-0007` (15); `0-0011` (14) |

??? abstract "SAYILAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.2% | 60 | `1` (239); `2` (138); `3` (87); `4` (82); `5` (40); `6` (27); `7` (16); `12` (12) |
    | eTic·Adım | 80.3% | 48 | `1000` (501); `200` (264); `1001` (209); `500` (72); `100` (55); `50` (6); `200200` (6); `10000` (4) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (5000) |
    | eTic·Adım | 100.0% | 12 | `Adet` (1112); `Takım` (286); `Metre` (26); `M2` (7); `M3` (3); `KG` (2); `GRAM` (2); `Kg` (2) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5000) |
    | eTic·Adım | 100.0% | 5 | `1` (1432); `0.029736` (4); `0.01` (4); `6` (4); `0.03599` (1) |

??? abstract "BIRIMFARK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.7% | 11 | `1` (60); `2` (50); `3` (34); `4` (27); `5` (11); `7` (4); `6` (2); `8` (2) |

??? abstract "ANABIRIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (5000) |
    | eTic·Adım | 100.0% | 6 | `Adet` (1112); `Takım` (286); `Metre` (30); `M3` (9); `M2` (6); `Kg` (2) |

??? abstract "ANABIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.4% | 149 | `159.99` (33); `189.99` (21); `149.99` (21); `399.99` (15); `179.99` (15); `129.99` (15); `99.99` (14); `279.99` (11) |

??? abstract "BOYUT1_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 86.7% | 2 | min `0` · max `26554` |

??? abstract "BOYUT2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 86.7% | 3 | min `0` · max `30201` |

??? abstract "BoyutAdresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.1% | 4 | `.***` (198); `22***` (6); `10***` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 11.7% | 1 | `TL` (771) |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 11.7% | 1 | `TL` (771) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 11.7% | 3 | `20` (455); `1` (176); `10` (140) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 87.325 | 2026-10-20 07:36:13 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:37 |
| Sip·V1 | siparis | 1 | 2026-10-13 12:29:11 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:59 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:23 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:30 |
| eTic·Adım | eticaret | 1.445 | 2026-10-17 12:38:30 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:39 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:54 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:30 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:08 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEPOSAYDT.md`</small>
