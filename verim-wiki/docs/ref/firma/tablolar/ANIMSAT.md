# ANIMSAT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Hatırlatma/görev (tarih-saat, hatırlatıcı, görev sahibi, tamamlandı, cari, tutar, durum). Altın 1, V1 10, V3 2 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Animsat_ID` 🔑 identity | int |  |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 2 | `BELGENO` | varchar(20) | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 3 | `GOREVNO` | varchar(20) | ✓ |  |  | **100.0** | 30.0 |  | · |  | · |  | **100.0** |  |  |
| 4 | `TARIH` | datetime | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 5 | `SAAT` | time | ✓ |  |  | · | · |  | · |  | **100.0** |  | **100.0** |  |  |
| 6 | `ANIMSATARIH` | datetime | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 7 | `ANIMSASAAT` | time | ✓ |  |  | · | · |  | · |  | **100.0** |  | **100.0** |  |  |
| 8 | `ANIMSATICI` | datetime | ✓ |  |  | · | · |  | · |  | **100.0** |  | **100.0** |  |  |
| 9 | `GRUBU` | varchar(20) | ✓ |  |  | · | · |  | · |  | **100.0** |  | · |  |  |
| 10 | `ANIMSAT` | bit | ✓ |  |  | · | 20.0 |  | · |  | · |  | · |  |  |
| 11 | `GOREVSAHIBI` | varchar(30) | ✓ |  |  | · | **70.0** |  | **100.0** |  | **100.0** |  | · |  |  |
| 12 | `GOREVZAMANI` | datetime | ✓ |  |  | · | · |  | · |  | **100.0** |  | **100.0** |  |  |
| 13 | `GOREVTAMAM` | bit | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 14 | `NOTLAR` | text | ✓ |  |  | · | 40.0 |  | **50.0** |  | **100.0** |  | **100.0** |  |  |
| 15 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  | **100.0** | **70.0** |  | **100.0** |  | **100.0** |  | · |  |  |
| 16 | `CARIDOVIZI` | varchar(5) | ✓ |  |  | **100.0** | **70.0** |  | **100.0** |  | **100.0** |  | · |  |  |
| 17 | `TUTARI` | decimal(18,6) | ✓ |  |  | · | 10.0 |  | · |  | · |  | · |  |  |
| 18 | `PARABIRIMI` | varchar(5) | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 19 | `TURU` | varchar(20) | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 20 | `ACIKLAMA2` | varchar(51) | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 21 | `ACIKLAMA3` | varchar(51) | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 22 | `OZELKOD` | varchar(25) | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 23 | `ACIKLAMA` | varchar(100) | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 24 | `ISLEMTURU` | varchar(25) | ✓ |  |  | **100.0** | 10.0 |  | · |  | · |  | · |  |  |
| 25 | `DURUMU` | varchar(20) | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 26 | `DURUMTARIHI` | datetime | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 27 | `KAYITTARIHI` | datetime | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 28 | `Kullanici_FID` | int | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 29 | `EkleyenKullanici_FID` | int | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 30 | `HESAPADI` | varchar(75) | ✓ |  |  | **100.0** | **70.0** |  | **100.0** |  | **100.0** |  | · |  |  |
| 31 | `TAMAMTARIHI` | datetime | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 32 | `ISLEMKODU` | varchar(25) | ✓ |  |  | · | **90.0** |  | **100.0** |  | · |  | **100.0** |  |  |
| 33 | `HESAPKODU` | varchar(30) | ✓ |  |  | **100.0** | **60.0** |  | **100.0** |  | **100.0** |  | · |  |  |
| 34 | `ONAY` | varchar(1) | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 35 | `DURUMKODU` | varchar(25) | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 36 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  | · | · |  | · |  | · |  | · |  |  |
| 37 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  | · | · |  | · |  | · |  | · |  |  |
| 38 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  | · | · |  | · |  | · |  | · |  |  |
| 39 | `OzelKod3_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  | · | · |  | · |  | · |  | · |  |  |
| 40 | `Grubu_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  | · | · |  | · |  | · |  | **100.0** |  |  |
| 41 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  | · | · |  | · |  | · |  | · |  |  |
| 42 | `SahibiKullanici_FID` | int | ✓ |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** |  |  |
| 43 | `Okundu` | bit | ✓ |  |  | · | · |  | · |  | · |  | · |  |  |
| 44 | `Belge_UUID` | varchar(36) | ✓ |  |  | · | · |  | · |  | · | – | · | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Kullanici_FID` → ❓ _hedef bulunamadı_
- `EkleyenKullanici_FID` → ❓ _hedef bulunamadı_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Grubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `SahibiKullanici_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ANIMSAT"] -->|CariKart_FID| n1["CARIKART"]
    n0["ANIMSAT"] -->|SiparisDT_FID| n2["SIPARISDT"]
    n0["ANIMSAT"] -->|OzelKod_FID| n3["OZELLIST"]
    n0["ANIMSAT"] -->|OzelKod2_FID| n3["OZELLIST"]
    n0["ANIMSAT"] -->|OzelKod3_FID| n3["OZELLIST"]
    n0["ANIMSAT"] -->|Grubu_FID| n3["OZELLIST"]
    n0["ANIMSAT"] -->|Fatura_FID| n4["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_ANIMSAT](../viewler/View_ANIMSAT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__ANIMSAT | CLUSTERED | ✓ | ✓ | Animsat_ID |  |
| PK__ANIMSAT__8A62CFB30AD2A005 | CLUSTERED | ✓ | ✓ | Animsat_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Animsat_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 10 | min `114` · max `126` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |

??? abstract "GOREVNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `00001` (1) |
    | Sip·V1 | 30.0% | 3 | `00003` (1); `00002` (1); `00001` (1) |
    | Ürt·Elitra | 100.0% | 1 | `00001` (1) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `2021-02-11T00:00:00` · max `2021-02-11T00:00:00` |
    | Sip·V1 | 100.0% | 7 | min `2026-04-27T00:00:00` · max `2026-08-15T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-08-06T00:00:00` · max `2026-08-06T00:00:00` |
    | eTic·Adım | 100.0% | 1 | min `2026-03-25T00:00:00` · max `2026-03-25T00:00:00` |
    | Ürt·Elitra | 100.0% | 1 | min `2026-07-21T00:00:00` · max `2026-07-21T00:00:00` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | min `16:11:08` · max `16:11:08` |
    | Ürt·Elitra | 100.0% | 1 | min `10:00:00` · max `10:00:00` |

??? abstract "ANIMSATARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `2021-02-11T00:00:00` · max `2021-02-11T00:00:00` |
    | Sip·V1 | 100.0% | 7 | min `2026-04-27T00:00:00` · max `2026-08-15T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-08-06T00:00:00` · max `2026-08-06T00:00:00` |
    | eTic·Adım | 100.0% | 1 | min `2026-03-25T16:28:16` · max `2026-03-25T16:28:16` |
    | Ürt·Elitra | 100.0% | 1 | min `2026-07-21T10:00:53` · max `2026-07-21T10:00:53` |

??? abstract "ANIMSASAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | min `16:28:16` · max `16:28:16` |
    | Ürt·Elitra | 100.0% | 1 | min `10:00:00` · max `10:00:00` |

??? abstract "ANIMSATICI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | min `2026-03-25T16:28:16` · max `2026-03-25T16:28:16` |
    | Ürt·Elitra | 100.0% | 1 | min `2026-07-21T10:00:53` · max `2026-07-21T10:00:53` |

??? abstract "GRUBU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `FATURA VADESİ` (1) |

??? abstract "ANIMSAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 20.0% | 1 | `1` (2) |

??? abstract "GOREVSAHIBI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 70.0% | 5 | `Er*** Çe***` (3); `GA***` (2); `Mu*** Ka***` (1); `SA*** AR***` (1) |
    | Mezb·V3 | 100.0% | 1 | `Er*** Çe***` (2) |
    | eTic·Adım | 100.0% | 1 | `Me*** De***` (1) |

??? abstract "GOREVZAMANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | min `2026-03-25T16:11:08` · max `2026-03-25T16:11:08` |
    | Ürt·Elitra | 100.0% | 1 | min `2026-07-21T10:00:00` · max `2026-07-21T10:00:00` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `2` · max `2` |
    | Sip·V1 | 70.0% | 5 | min `2` · max `1641` |
    | Mezb·V3 | 100.0% | 1 | min `117` · max `117` |
    | eTic·Adım | 100.0% | 1 | min `4425` · max `4425` |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `TL` (1) |
    | Sip·V1 | 70.0% | 1 | `TL` (7) |
    | Mezb·V3 | 100.0% | 1 | `TL` (2) |
    | eTic·Adım | 100.0% | 1 | `TL` (1) |

??? abstract "TUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 10.0% | 1 | `22` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `TL` (1) |
    | Sip·V1 | 100.0% | 2 | `TL` (9); `YTL` (1) |
    | Mezb·V3 | 100.0% | 1 | `TL` (2) |
    | eTic·Adım | 100.0% | 1 | `TL` (1) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (1) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `Ödeme-Tahsil` (1) |
    | Sip·V1 | 100.0% | 3 | `Kullanıcı Görevi` (6); `Görev` (3); `Ödeme-Tahsil` (1) |
    | Mezb·V3 | 100.0% | 1 | `Kullanıcı Görevi` (2) |
    | eTic·Adım | 100.0% | 1 | `Görev` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Görev` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `111` (1) |
    | Sip·V1 | 100.0% | 9 | `Hayatta bazen en doğru kararlar, en zor zamanlarda alınan ce…` (2); `safa test` (1); `tttt` (1); `safa hdja ak sjdj mkdbebi jkdbebdbddjsvjhdvvbdbbbd  f  d d d…` (1); `Hayat, bazen hiç beklemediğimiz bir anda tüm renklerini önüm…` (1); `                                                            …` (1); `ğghhhgjhhhuhhhfjvjhjj hfkh.    ydi. gj g ugfu h g GM. h f jc…` (1); `fff` (1) |
    | Mezb·V3 | 100.0% | 1 | `Hayat bazen insanı zorlasa bile, umudunu kaybetmeden her yen…` (2) |
    | eTic·Adım | 100.0% | 1 | `Fatura Vade Tarihi Takip Edilecek TUTAR : 2740TL` (1) |
    | Ürt·Elitra | 100.0% | 1 | `uzlaşma` (1) |

??? abstract "ISLEMTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `Nakit Ödeme` (1) |
    | Sip·V1 | 10.0% | 1 | `Nakit Tahsilat` (1) |

??? abstract "KAYITTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `2021-02-27T00:00:00` · max `2021-02-27T00:00:00` |
    | Sip·V1 | 100.0% | 5 | min `2026-04-27T00:00:00` · max `2026-08-15T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-08-06T00:00:00` · max `2026-08-06T00:00:00` |
    | eTic·Adım | 100.0% | 1 | min `2026-03-25T00:00:00` · max `2026-03-25T00:00:00` |
    | Ürt·Elitra | 100.0% | 1 | min `2026-03-11T00:00:00` · max `2026-03-11T00:00:00` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `3` · max `3` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `8` · max `8` |

??? abstract "EkleyenKullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `3` · max `3` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `8` · max `8` |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `TE*** CA*** TL***` (1) |
    | Sip·V1 | 70.0% | 5 | `DE*** CA*** -*** Fİ***` (2); `AH*** MI***` (2); `YI*** Tİ*** YI***` (1); `Zİ*** EV*** GE***` (1); `AB*** DT*** MO*** İN***` (1) |
    | Mezb·V3 | 100.0% | 1 | `AB*** KA***` (2) |
    | eTic·Adım | 100.0% | 1 | `FR*** HA*** SE***` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 90.0% | 2 | `GR` (5); `GR_Od` (4) |
    | Mezb·V3 | 100.0% | 1 | `GR` (2) |
    | Ürt·Elitra | 100.0% | 1 | `GR_Od` (1) |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `00001` (1) |
    | Sip·V1 | 60.0% | 4 | `00006` (2); `100.27.005` (2); `120.01.002` (1); `120.01.008` (1) |
    | Mezb·V3 | 100.0% | 1 | `AS00109` (2) |
    | eTic·Adım | 100.0% | 1 | `120.09.020` (1) |

??? abstract "DURUMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `Bekliyor` (1) |
    | Sip·V1 | 100.0% | 1 | `Bekliyor` (10) |
    | Mezb·V3 | 100.0% | 1 | `Bekliyor` (2) |
    | eTic·Adım | 100.0% | 1 | `DevamEdiyor` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Bekliyor` (1) |

??? abstract "Grubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `1492` · max `1492` |

??? abstract "SahibiKullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 7 | min `1` · max `13` |
    | Mezb·V3 | 100.0% | 1 | min `7` · max `7` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `7` · max `7` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:40 |
| Rest·Altın | restoran | 1 | 2026-11-04 15:32:29 |
| Sip·V1 | siparis | 10 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 2 | 2026-10-05 18:23:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 1 | 2026-10-17 12:37:05 |
| eTic·DBMob | eticaret | 0 | 2026-04-07 09:03:38 |
| Ürt·Elitra | uretim | 1 | 2026-09-22 10:07:07 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:33:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ANIMSAT.md`</small>
