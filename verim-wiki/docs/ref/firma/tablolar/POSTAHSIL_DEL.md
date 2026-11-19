# POSTAHSIL_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen POS tahsilat başlıkları arşivi. V1 14.412.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `PosTahsil_ID` | int |  |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 2 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 3 | `HESAPNO` | varchar(20) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 4 | `BANKAHESAPADI` | varchar(50) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 5 | `ISLEMTIPI` | varchar(25) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 6 | `TARIH` | datetime | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 7 | `OZELKOD` | varchar(20) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 8 | `BELGENO` | varchar(10) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 9 | `SERINO` | varchar(20) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 10 | `TUTAR` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 11 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  | · |  |  | · |  |  |  |  |  |
| 12 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 13 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 14 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  | **78.0** |  |  | **100.0** |  |  |  |  |  |
| 15 | `CARIKODU` | varchar(30) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 16 | `CARIADI` | varchar(75) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 17 | `CARIKURU` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 18 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 19 | `BORC` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  | · |  |  |  |  |  |
| 20 | `ALACAK` | decimal(18,6) | ✓ |  |  |  | · |  |  | **100.0** |  |  |  |  |  |
| 21 | `TLBORC` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  | · |  |  |  |  |  |
| 22 | `TLALACAK` | decimal(18,6) | ✓ |  |  |  | · |  |  | **100.0** |  |  |  |  |  |
| 23 | `DOVIZBORC` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  | · |  |  |  |  |  |
| 24 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |  |  | · |  |  | **100.0** |  |  |  |  |  |
| 25 | `HESABAGECME` | bit | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 26 | `BankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ |  |  | · |  |  | · |  |  |  |  |  |
| 27 | `TAKSITSAYISI` | smallint | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 28 | `KARTSAHIBI` | varchar(30) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 29 | `BANKAADI` | varchar(30) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 30 | `KENDIBANKASI` | bit | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 31 | `BASKABANKA` | bit | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 32 | `CALISMASEKLI` | varchar(20) | ✓ |  |  |  | **100.0** |  |  | · |  |  |  |  |  |
| 33 | `DONEMNO` | varchar(10) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 34 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 35 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 36 | `BakiyeBorc` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 37 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 38 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  | **99.6** |  |  | · |  |  |  |  |  |
| 39 | `FaizTarihi` | datetime | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 40 | `VadeUygula` | bit | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 41 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ |  |  | · |  |  | · |  |  |  |  |  |
| 42 | `SAAT` | time | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 43 | `Upt_Flg` | smallint | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 44 | `Muhasebe` | varchar(2) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 45 | `Fatura_UUID` | varchar(36) | ✓ |  |  |  | · |  |  | · |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["POSTAHSIL_DEL"] -->|BankaKart_FID| n1["BANKAKART"]
    n0["POSTAHSIL_DEL"] -->|Fatura_FID| n2["FATURA"]
    n0["POSTAHSIL_DEL"] -->|BankaIslem_FID| n3["BANKAISLEM"]
    n0["POSTAHSIL_DEL"] -->|CariKart_FID| n4["CARIKART"]
    n0["POSTAHSIL_DEL"] -->|Plasiyer_FID| n5["PLASIYER"]
    n0["POSTAHSIL_DEL"] -->|VFDekontisl_FID| n6["DEKONTISL"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_POSTAHSIL_After_Delete](../triggerlar/TGR_POSTAHSIL_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__POSTAHSIL_DEL | CLUSTERED | ✓ | ✓ | PosTahsil_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "PosTahsil_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5000 | min `1` · max `15408` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 8 | min `2` · max `10` |
    | Topt·V8 | 100.0% | 1 | min `11` · max `11` |

??? abstract "HESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 8 | `50***` (5000) |
    | Topt·V8 | 100.0% | 1 | `[15 haneli numara]` (1) |

??? abstract "BANKAHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 8 | `GA*** BA*** SÜ*** A.***` (1102); `Zİ*** SÜ*** A.***` (811); `TÜ*** İŞ*** BA*** SÜ***` (782); `AK*** SÜ*** A.***` (742); `YA*** KR*** BA*** SÜ***` (739); `Fİ*** SÜ*** A.***` (559); `Sİ*** ÖD*** Sİ*** A.***` (167); `HA*** SÜ*** A.***` (98) |
    | Topt·V8 | 100.0% | 1 | `KU***` (1) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 66 | min `2024-11-21T00:00:00` · max `2025-05-08T00:00:00` |
    | Topt·V8 | 100.0% | 1 | min `2024-09-04T00:00:00` · max `2024-09-04T00:00:00` |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.0% | 1 | `SANAL ÇEKİ` (1) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 4772 | `FİŞ00001` (2); `FİŞ09123` (2); `FİŞ10383` (2); `FİŞ09987` (2); `FİŞ09986` (2); `FİŞ09985` (2); `FİŞ09984` (2); `FİŞ09983` (2) |
    | Topt·V8 | 100.0% | 1 | `00001` (1) |

??? abstract "TUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 803 | `20000` (180); `10000` (130); `15000` (129); `30000` (114); `18000` (110); `14000` (109); `16000` (109); `13000` (94) |
    | Topt·V8 | 100.0% | 1 | `67000` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (5000) |
    | Topt·V8 | 100.0% | 1 | `TL` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (5000) |
    | Topt·V8 | 100.0% | 1 | `TL` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 78.0% | 53 | `SANAL ÇEKİM` (2229); `SANAL ÇEKİM 7 TAKSİT` (377); `SANAL ÇEKİM 9 TAKSİT` (359); `9 TAKSİT` (187); `7 TAKSİT` (179); `SANAL ÇEKİM HALKBANK` (157); `SANAL ÇEKİM 6 TAKSİT` (69); `SANAL ÇEKİM 3 TAKSİT` (60) |
    | Topt·V8 | 100.0% | 1 | `KUVEYTTURK` (1) |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 655 | `120.21.084` (137); `120.27.741` (133); `120.34.017` (114); `120.06.141` (111); `120.06.234` (99); `120.64.016` (87); `120.46.103` (76); `120.38.065` (75) |
    | Topt·V8 | 100.0% | 1 | `504` (1) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 656 | `GÖ*** DA*** Tİ***` (137); `AL*** ÇA***` (133); `ÖZ*** DT*** SA*** VE***` (114); `PO*** DA*** MA*** Tİ***` (111); `ÇU*** D.*** İT*** Tİ***` (99); `OR*** DT*** TE*** İN***` (87); `ÇI*** AV*** MO*** HE***` (76); `BU*** Tİ*** HE***` (75) |
    | Topt·V8 | 100.0% | 1 | `UN*** GR*** TE*** A.***` (1) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.0% | 1 | `1` (1) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 803 | `20000` (180); `15000` (129); `10000` (129); `30000` (114); `18000` (110); `14000` (109); `16000` (109); `13000` (94) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.0% | 3 | `8500` (1); `10000` (1); `9000` (1) |
    | Topt·V8 | 100.0% | 1 | `67000` (1) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 803 | `20000` (180); `15000` (129); `10000` (129); `30000` (114); `18000` (110); `14000` (109); `16000` (109); `13000` (94) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.0% | 3 | `8500` (1); `10000` (1); `9000` (1) |
    | Topt·V8 | 100.0% | 1 | `67000` (1) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 803 | `20000` (180); `15000` (129); `10000` (129); `30000` (114); `18000` (110); `14000` (109); `16000` (109); `13000` (94) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.0% | 3 | `8500` (1); `10000` (1); `9000` (1) |
    | Topt·V8 | 100.0% | 1 | `67000` (1) |

??? abstract "TAKSITSAYISI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 8 | `7` (2860); `1` (1539); `6` (188); `5` (183); `3` (122); `4` (79); `2` (22); `9` (7) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |

??? abstract "KENDIBANKASI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (5000) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |

??? abstract "CALISMASEKLI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Blokeli` (5000) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 655 | min `2` · max `4830` |
    | Topt·V8 | 100.0% | 1 | min `10493` · max `10493` |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `BN_PosTahsil` (4997); `BN_PosOdeme` (3) |
    | Topt·V8 | 100.0% | 1 | `BN_PosOdeme` (1) |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 99.6% | 25 | min `1` · max `31` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 4265 | min `08:22:14` · max `18:49:24` |
    | Topt·V8 | 100.0% | 1 | min `14:23:13` · max `14:23:13` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (5000) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:44 |
| Rest·Altın | restoran | 0 | 2026-08-07 17:33:20 |
| Sip·V1 | siparis | 14.412 | 2026-07-11 11:58:21 |
| Rest·V2 | restoran | 0 | 2026-08-08 15:35:12 |
| Mezb·V3 | mezbaha | 0 | 2026-08-01 18:52:01 |
| Topt·V8 | toptan | 1 | 2026-08-08 15:37:32 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:25 |
| eTic·DBMob | eticaret | 0 | 2026-06-25 12:05:25 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:15 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:46 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/POSTAHSIL_DEL.md`</small>
