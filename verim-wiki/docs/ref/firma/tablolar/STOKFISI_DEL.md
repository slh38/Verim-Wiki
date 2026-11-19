# STOKFISI_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen stok fişlerinin arşivi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokFisi_ID` | int |  |  | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **81.2** |  |  |  |  | · | **64.1** |  | · | **100.0** |  |
| 3 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | · |  |  |  |  | · | · |  | · | · |  |
| 4 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | · |  |  |  |  | · | · |  | · | · |  |
| 5 | `Fason_FID` | int | ✓ | → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_ | · |  |  |  |  | · | 34.9 |  | · | · |  |
| 6 | `SevkAdres_FID` | smallint | ✓ | → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_ | · |  |  |  |  | · | · |  | · | · |  |
| 7 | `IRSALIYENO` | varchar(20) | ✓ |  | **83.3** |  |  |  |  | 7.1 | **97.4** |  | **100.0** | **97.4** |  |
| 8 | `TARIH` | datetime | ✓ |  | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** |  |
| 9 | `DONEM` | varchar(10) | ✓ |  | **99.0** |  |  |  |  | **100.0** | **79.5** |  | **100.0** | · |  |
| 10 | `HESAPKODU` | varchar(20) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 11 | `BELGENO` | varchar(20) | ✓ |  | · |  |  |  |  | · | 29.2 |  | **82.4** | · |  |
| 12 | `OZELKOD` | varchar(20) | ✓ |  | 1.0 |  |  |  |  | 7.1 | · |  | · | · |  |
| 13 | `KDV` | decimal(18,6) | ✓ |  | 1.0 |  |  |  |  | · | · |  | · | · |  |
| 14 | `ACIKLAMA` | varchar(100) | ✓ |  | **97.9** |  |  |  |  | **92.9** | **98.5** |  | **70.6** | **97.4** |  |
| 15 | `MASRAF` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 16 | `INDIRIM` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 17 | `TOPLAM` | decimal(18,6) | ✓ |  | 1.0 |  |  |  |  | 7.1 | 31.8 |  | · | · |  |
| 18 | `NETBORC` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | 14.4 |  | · | · |  |
| 19 | `NETALACAK` | decimal(18,6) | ✓ |  | 1.0 |  |  |  |  | 7.1 | 17.4 |  | · | · |  |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** |  |
| 21 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 22 | `CARIKURU` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 23 | `TLBORC` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | 14.4 |  | · | · |  |
| 24 | `TLALACAK` | decimal(18,6) | ✓ |  | 1.0 |  |  |  |  | 7.1 | 17.4 |  | · | · |  |
| 25 | `DOVIZBORC` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | 14.4 |  | · | · |  |
| 26 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | 1.0 |  |  |  |  | 7.1 | 17.4 |  | · | · |  |
| 27 | `KDVDAHIL` | varchar(5) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 28 | `CARIDOVIZI` | varchar(5) | ✓ |  | · |  |  |  |  | · | 43.6 |  | **100.0** | · |  |
| 29 | `DRM` | varchar(2) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 30 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 31 | `TEVKIFAT` | bit | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 32 | `ISLEMTIPI` | varchar(25) | ✓ |  | **81.2** |  |  |  |  | **92.9** | **78.5** |  | **100.0** | · |  |
| 33 | `HESAPADI` | varchar(75) | ✓ |  | · |  |  |  |  | · | 19.0 |  | · | **97.4** |  |
| 34 | `SAAT` | time | ✓ |  | **99.0** |  |  |  |  | **92.9** | **98.5** |  | **100.0** | **97.4** |  |
| 35 | `SATICI` | varchar(30) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 36 | `ACIKLAMA2` | varchar(50) | ✓ |  | **81.2** |  |  |  |  | · | 43.6 |  | **82.4** | · |  |
| 37 | `ACIKLAMA3` | varchar(50) | ✓ |  | · |  |  |  |  | · | · |  | 35.3 | · |  |
| 38 | `ACIKLAMA4` | varchar(50) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 39 | `OTV` | decimal(18,6) | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 40 | `SEVKTARIHI` | datetime | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 41 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **58.3** |  |  |  |  | **92.9** | **98.5** |  | **100.0** | **97.4** |  |
| 42 | `VADESI` | datetime | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 43 | `HAREKETTURU` | smallint | ✓ |  | · |  |  |  |  | · | · |  | · | · |  |
| 44 | `ISLEMKODU` | varchar(25) | ✓ |  | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** |  |
| 45 | `DONEMNO` | varchar(10) | ✓ |  | **99.0** |  |  |  |  | **100.0** | **79.5** |  | **100.0** | · |  |
| 46 | `ONAY` | varchar(1) | ✓ |  | · |  |  |  |  | · | · |  | **64.7** | · |  |
| 47 | `Depolar_FID2` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | · |  |  |  |  | · | · |  | · | · |  |
| 48 | `KdvDurumKodu` | varchar(20) | ✓ |  | **100.0** |  |  |  |  | 7.1 | **98.5** |  | **100.0** | **97.4** |  |
| 49 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  |  | · | · |  | · | · |  |
| 50 | `ToplamMiktar` | decimal(18,6) | ✓ |  | 41.7 |  |  |  |  | 7.1 | 35.9 |  | · | · |  |
| 51 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  | 41.7 |  |  |  |  | 7.1 | 35.9 |  | · | · |  |
| 52 | `GC_Tipi` | smallint | ✓ |  | **99.0** |  |  |  |  | **92.9** | **79.5** |  | **100.0** | · |  |
| 53 | `DeleteDateTime` | datetime | ✓ |  | **100.0** |  |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** |  |
| 54 | `StokFisi_UUID` | varchar(36) | ✓ |  | · |  |  |  |  | · | · |  | · | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `Fason_FID` → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_
- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Depolar_FID2` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKFISI_DEL"] -->|Fatura_FID| n1["FATURA"]
    n0["STOKFISI_DEL"] -->|CariKart_FID| n2["CARIKART"]
    n0["STOKFISI_DEL"] -->|Plasiyer_FID| n3["PLASIYER"]
    n0["STOKFISI_DEL"] -->|Fason_FID| n4["FASON"]
    n0["STOKFISI_DEL"] -->|SevkAdres_FID| n5["ADRES"]
    n0["STOKFISI_DEL"] -->|Depolar_FID| n6["DEPOLAR"]
    n0["STOKFISI_DEL"] -->|Depolar_FID2| n6["DEPOLAR"]
    n0["STOKFISI_DEL"] -->|OzelKod_FID| n7["OZELLIST"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_StokFisi_After_Delete](../triggerlar/TGR_StokFisi_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__STOKFISI_DEL | CLUSTERED | ✓ | ✓ | StokFisi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokFisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 96 | min `30` · max `489` |
    | Topt·V8 | 100.0% | 14 | min `1` · max `14` |
    | eTic·Adım | 100.0% | 195 | min `2` · max `27207` |
    | Ürt·Elitra | 100.0% | 34 | min `10004` · max `55592` |
    | Ürt·Zelmira | 100.0% | 151 | min `66` · max `5934` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 81.2% | 38 | min `6206` · max `8728` |
    | eTic·Adım | 64.1% | 31 | min `0` · max `16942` |
    | Ürt·Zelmira | 100.0% | 31 | min `10` · max `4751` |

??? abstract "Fason_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 34.9% | 30 | min `1` · max `1384` |

??? abstract "IRSALIYENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 83.3% | 26 | `TS[14 hane]` (48); `YF[14 hane]` (30); `[16 hane]` (1); `00030` (1) |
    | Topt·V8 | 7.1% | 1 | `00001` (1) |
    | eTic·Adım | 97.4% | 114 | `BGF[13 hane]` (19); `FİS[7 hane]/00881` (9); `YY00003` (8); `GB[14 hane]` (7); `FİS[7 hane]/00620` (7); `SHZ[13 hane]` (6); `YY00004` (6); `FİS[7 hane]/01071` (5) |
    | Ürt·Elitra | 100.0% | 20 | `05085` (4); `ELT-013-000/14306` (2); `ELT-013-000/02755` (2); `07176` (2); `07175` (2); `07174` (2); `07173` (2); `07099` (2) |
    | Ürt·Zelmira | 97.4% | 39 | `00397` (19); `00403` (17); `00400` (15); `00399` (10); `00459` (8); `00271` (7); `00398` (6); `00231` (5) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 17 | min `2026-01-01T00:00:00` · max `2026-03-25T00:00:00` |
    | Topt·V8 | 100.0% | 2 | min `2024-01-02T00:00:00` · max `2026-03-23T00:00:00` |
    | eTic·Adım | 100.0% | 36 | min `2026-01-07T00:00:00` · max `2026-11-11T00:00:00` |
    | Ürt·Elitra | 100.0% | 4 | min `2026-02-23T00:00:00` · max `2026-09-16T00:00:00` |
    | Ürt·Zelmira | 100.0% | 28 | min `2026-01-06T00:00:00` · max `2026-11-13T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.0% | 3 | `Şubat` (72); `Ocak` (22); `Mart` (1) |
    | Topt·V8 | 100.0% | 2 | `Mart` (13); `Ocak` (1) |
    | eTic·Adım | 79.5% | 11 | `Ocak` (38); `Şubat` (27); `Haziran` (21); `Ağustos` (18); `Ekim` (10); `Mart` (10); `Eylül` (8); `Temmuz` (8) |
    | Ürt·Elitra | 100.0% | 4 | `Mart` (15); `Şubat` (14); `Haziran` (3); `Eylül` (2) |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 29.2% | 22 | `FİS[7 hane]/00027` (7); `FİS[7 hane]/00097` (6); `FİS[7 hane]/00025` (6); `FİS[7 hane]/00104` (5); `FİS[7 hane]/00107` (4); `FİS[7 hane]/00048` (4); `FİS[7 hane]/00049` (3); `H00139` (3) |
    | Ürt·Elitra | 82.4% | 9 | `[10 hane]` (14); `DEVİR` (10); `9-6` (2); `ELT-013-00/00246` (2) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 1 | `ST_Devir` (1) |
    | Topt·V8 | 7.1% | 1 | `ST_Devir` (1) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 1 | `171.27` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.9% | 20 | `Otri Bebe Nazal Aspiratör Yedek Ucu` (18); `Stok sayım fişidir.` (16); `Sleepy Natural Bebek Bakım Örtüsü Alt Açma 60x90` (6); `Bondigo Ormandaki Çıngıraklı Arkadaşlar Köpek BP1233` (6); `Wee Baby Temassız Ateş Ölçer 131` (6); `Baby Jem Mini Çok Amaçlı Kilit 2'li 059` (4); `Sebamed Bebek Şampuanı 500 ml` (4); `Sleepy Sensitive 90 Yaprak Islak Mendil` (4) |
    | Topt·V8 | 92.9% | 1 | `Mobil Sair Çıkış` (13) |
    | eTic·Adım | 98.5% | 101 | `F:FİS[7 hane]/00640-EVREN DİZAYN TAS. DAN.REK.MOB.SAN.TİC.A.Ş` (9); `F:FİS[7 hane]/00596-İNFİNİTY MOBİLYA DIŞ TİC.LTD.ŞTİ` (9); `00001 numaralı Fason Üretim fişidir.` (8); `F:FİS[7 hane]/00466-ALLONİ MOBİLYA FUAR` (7); `00002 numaralı Fason Üretim fişidir.` (6); `TRENDYOL` (5); `2028 numaralı Fason Üretim fişidir.` (4); `00510 numaralı Fason Üretim fişidir.` (4) |
    | Ürt·Elitra | 70.6% | 15 | `Sipariş ID: 50240 - Sipariş DT ID:88256` (3); `Sipariş ID: 50186 - Sipariş DT ID:88056` (3); `SEHPA AHŞABI OLMUYCAK PUF GİBİ OLACAK` (2); `Sipariş ID: 48665 - Sipariş DT ID:85771` (2); `Sipariş ID: 50216 - Sipariş DT ID:88209` (2); `Sipariş ID: 48689 - Sipariş DT ID:85841` (2); `Sipariş ID: 49102 - Sipariş DT ID:86900` (2); `Sipariş ID: 50913 - Sipariş DT ID:90224` (1) |
    | Ürt·Zelmira | 97.4% | 30 | `F:RAM[13 hane]-AHMET SAKA` (68); `F:RAM[13 hane]-SİS-TEM DTM LTD.ŞTİ ELBİSTAN` (10); `F:RAM[13 hane]-ZAHİR TEKSTİL İNŞAAT TAAHÜT TRUZİM TİC. L…` (8); `F:RAM[13 hane]-ALFİMO MOBİLYA YATAK BAZA İMALATI VE TİCA…` (8); `F:RAM[13 hane]-RAM MOBİLYA ÇOCUK GEREÇLERİ TESKSTİL VE T…` (8); `F:ZMF[13 hane]-CANSIZLAR HALI MOBİLYA SANAYİ TİCARET LTD…` (5); `F:HAS[13 hane]-BEŞİKCİ CELALETTİN` (5); `F:HAS[13 hane]-ELİF BEBE` (4) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 1 | `856.35` (1) |
    | Topt·V8 | 7.1% | 1 | `4300762585.19` (1) |
    | eTic·Adım | 31.8% | 46 | `637.5` (4); `448.8` (4); `758.316` (4); `457.6` (4); `5000` (2); `16341.13416` (2); `9630` (2); `1000` (2) |

??? abstract "NETBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 14.4% | 21 | `637.5` (4); `758.316` (4); `16341.13416` (2); `4821.1` (1); `8208.9` (1); `22488.67` (1); `789243.747624` (1); `133.956968` (1) |

??? abstract "NETALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 1 | `1027.62` (1) |
    | Topt·V8 | 7.1% | 1 | `4300762585.19` (1) |
    | eTic·Adım | 17.4% | 25 | `448.8` (4); `457.6` (4); `5000` (2); `9630` (2); `1000` (2); `2331` (1); `3969` (1); `150` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (96) |
    | Topt·V8 | 100.0% | 1 | `TL` (14) |
    | eTic·Adım | 100.0% | 1 | `TL` (195) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (34) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (151) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 14.4% | 21 | `637.5` (4); `758.316` (4); `16341.13416` (2); `4821.1` (1); `8208.9` (1); `22488.67` (1); `789243.747624` (1); `133.956968` (1) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 1 | `1027.62` (1) |
    | Topt·V8 | 7.1% | 1 | `4300762585.19` (1) |
    | eTic·Adım | 17.4% | 25 | `448.8` (4); `457.6` (4); `5000` (2); `9630` (2); `1000` (2); `2331` (1); `3969` (1); `150` (1) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 14.4% | 21 | `637.5` (4); `758.316` (4); `16341.13416` (2); `4821.1` (1); `8208.9` (1); `22488.67` (1); `789243.747624` (1); `133.956968` (1) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 1 | `1027.62` (1) |
    | Topt·V8 | 7.1% | 1 | `4300762585.19` (1) |
    | eTic·Adım | 17.4% | 25 | `448.8` (4); `457.6` (4); `5000` (2); `9630` (2); `1000` (2); `2331` (1); `3969` (1); `150` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 43.6% | 1 | `TL` (85) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (34) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 81.2% | 2 | `Üretim Giriş` (39); `Üretim Çıkış` (39) |
    | Topt·V8 | 92.9% | 1 | `Sair Çıkış` (13) |
    | eTic·Adım | 78.5% | 2 | `Üretim Giriş` (93); `Üretim Çıkış` (60) |
    | Ürt·Elitra | 100.0% | 2 | `Üretim Giriş` (22); `Üretim Çıkış` (12) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 19.0% | 7 | `EV*** Dİ*** TA*** DA***` (9); `İN*** MO*** DI*** Tİ***` (9); `AL*** MO*** FU***` (7); `PR*** DI*** Tİ*** MO***` (6); `NE*** HO*** MO***` (3); `Nİ*** HO***` (2); `TO*** GR*** PE*** TA***` (1) |
    | Ürt·Zelmira | 97.4% | 18 | `AH*** SA***` (68); `Sİ*** DT*** LT*** EL***` (10); `CA*** HA*** MO*** SA***` (9); `ZA*** TE*** İN*** TA***` (8); `AL*** MO*** YA*** BA***` (8); `RA*** MO*** ÇO*** GE***` (8); `UK*** HO*** CO*** /***` (7); `BE*** CE***` (6) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.0% | 90 | min `09:47:00` · max `19:30:07` |
    | Topt·V8 | 92.9% | 13 | min `14:59:26` · max `15:34:36` |
    | eTic·Adım | 98.5% | 101 | min `08:00:23` · max `18:00:51` |
    | Ürt·Elitra | 100.0% | 12 | min `12:13:46` · max `16:28:02` |
    | Ürt·Zelmira | 97.4% | 30 | min `08:51:37` · max `16:32:25` |

??? abstract "ACIKLAMA2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 81.2% | 32 | `TS***` (48); `YF***` (30) |
    | eTic·Adım | 43.6% | 42 | `BE*** MO*** DE***` (8); `AY*** BE*** EŞ*** MO***` (7); `AL*** MO***` (7); `Nİ*** UY*** DÜ***` (5); `TR***` (5); `OR*** KU*** MO***` (4); `HE***` (4); `PR*** DI*** Tİ*** MO***` (3) |
    | Ürt·Elitra | 82.4% | 5 | `ME*** UĞ*** MO*** SA***` (10); `DE*** HA*** GM***` (8); `KE*** AV*** DA*** TÜ***` (6); `MO*** FU***` (2); `GA*** GÖ*** DA*** TÜ***` (2) |

??? abstract "ACIKLAMA3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 35.3% | 6 | `Bİ*** TE*** RO*** CE***` (2); `PR*** SE*** (S***` (2); `PR*** SE*** HI***` (2); `PR*** SE*** SÜ*** RE***` (2); `PR*** SE*** İS*** RE***` (2); `PR*** SE*** K.*** MA***` (2) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 58.3% | 2 | min `1` · max `2` |
    | Topt·V8 | 92.9% | 1 | min `1` · max `1` |
    | eTic·Adım | 98.5% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Zelmira | 97.4% | 1 | min `1` · max `1` |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `ST_UretimGiris` (39); `ST_UretimCikis` (39); `ST_MalSayimi` (17); `ST_Devir` (1) |
    | Topt·V8 | 100.0% | 2 | `ST_SairCikis` (13); `ST_Devir` (1) |
    | eTic·Adım | 100.0% | 3 | `ST_UretimCikis` (100); `ST_UretimGiris` (93); `ST_MalSayimi` (2) |
    | Ürt·Elitra | 100.0% | 2 | `ST_UretimGiris` (22); `ST_UretimCikis` (12) |
    | Ürt·Zelmira | 100.0% | 2 | `ST_UretimCikis` (145); `ST_UretimGiris` (6) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.0% | 3 | `2026_02` (72); `2026_01` (22); `2026_03` (1) |
    | Topt·V8 | 100.0% | 2 | `2026_03` (13); `2024_01` (1) |
    | eTic·Adım | 79.5% | 11 | `2026_01` (38); `2026_02` (27); `2026_06` (21); `2026_08` (18); `2026_10` (10); `2026_03` (10); `2026_09` (8); `2026_07` (8) |
    | Ürt·Elitra | 100.0% | 4 | `2026_03` (15); `2026_02` (14); `2026_06` (3); `2026_09` (2) |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 64.7% | 1 | `+` (22) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Kdv_Dahil` (78); `Kdv_Haric` (18) |
    | Topt·V8 | 7.1% | 1 | `Kdv_Haric` (1) |
    | eTic·Adım | 98.5% | 2 | `Kdv_Haric` (164); `Kdv_Dahil` (28) |
    | Ürt·Elitra | 100.0% | 1 | `Kdv_Haric` (34) |
    | Ürt·Zelmira | 97.4% | 1 | `Kdv_Dahil` (147) |

??? abstract "ToplamMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 41.7% | 6 | `1` (32); `2` (3); `3` (2); `9` (1); `6` (1); `4` (1) |
    | Topt·V8 | 7.1% | 1 | `13713766.9` (1) |
    | eTic·Adım | 35.9% | 46 | `1` (4); `56.1` (4); `51` (4); `57.2` (4); `52` (4); `50` (4); `428` (3); `5` (2) |

??? abstract "ToplamReferansMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 41.7% | 6 | `1` (32); `2` (3); `3` (2); `9` (1); `6` (1); `4` (1) |
    | Topt·V8 | 7.1% | 1 | `13713766.9` (1) |
    | eTic·Adım | 35.9% | 46 | `1` (4); `56.1` (4); `51` (4); `57.2` (4); `52` (4); `50` (4); `428` (3); `5` (2) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.0% | 2 | `1` (56); `2` (39) |
    | Topt·V8 | 92.9% | 1 | `2` (13) |
    | eTic·Adım | 79.5% | 2 | `1` (121); `2` (34) |
    | Ürt·Elitra | 100.0% | 1 | `1` (34) |

??? abstract "DeleteDateTime"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 96 | min `2026-01-28T10:29:52` · max `2026-04-11T14:34:16` |
    | Topt·V8 | 100.0% | 7 | min `2026-03-23T15:36:50` · max `2026-03-23T15:36:57` |
    | eTic·Adım | 100.0% | 125 | min `2026-01-07T09:55:41` · max `2026-11-14T08:36:42` |
    | Ürt·Elitra | 100.0% | 22 | min `2026-02-23T14:11:18` · max `2026-09-21T11:42:38` |
    | Ürt·Zelmira | 100.0% | 33 | min `2026-01-06T15:06:33` · max `2026-11-13T15:28:03` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 96 | 2026-10-20 07:34:45 |
| Rest·Altın | restoran | 0 | 2026-08-07 17:33:23 |
| Sip·V1 | siparis | 0 | 2026-08-01 18:52:09 |
| Rest·V2 | restoran | 0 | 2026-08-08 15:35:17 |
| Mezb·V3 | mezbaha | 0 | 2026-08-01 18:52:05 |
| Topt·V8 | toptan | 14 | 2026-08-08 15:37:35 |
| eTic·Adım | eticaret | 195 | 2026-09-11 16:50:29 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:20 |
| Ürt·Elitra | uretim | 34 | 2026-09-22 10:04:21 |
| Ürt·Zelmira | uretim | 151 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:50 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKFISI_DEL.md`</small>
