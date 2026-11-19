# BAKIMONARIM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Bakım / Onarım / Servis](../moduller/bakim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek servis/bakım fişi: cari, ürün tanımı, şikayet, giriş tarihi, durum (Beklemede/Tamamlandı), plasiyer. Elitra'da 3 satış sonrası servis kaydı (kanepe/koltuk şikayeti); V1'de deneme kayıtları. 🟧 __BAKIMONARIMFATURALANDIR faturaya çevirir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BakimOnarim_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 3 | `HESAPKODU` | varchar(20) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 4 | `HESAPADI` | varchar(75) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 5 | `URUNTANIMI` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **66.7** |  |  |
| 6 | `URUNSERINO` | varchar(30) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 7 | `SIKAYET1` | varchar(100) | ✓ |  |  |  | 27.3 |  |  |  |  |  | **66.7** |  |  |
| 8 | `SIKAYET2` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | 33.3 |  |  |
| 9 | `SIKAYET3` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 10 | `SIKAYET4` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 11 | `YAPILANISLEM1` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 12 | `YAPILANISLEM2` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 13 | `YAPILANISLEM3` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 14 | `GIRISTARIHI` | datetime | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 15 | `BITISTARIHI` | datetime | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 16 | `TESLIMTARIHI` | datetime | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 17 | `NOTLAR` | text | ✓ |  |  |  | **54.5** |  |  |  |  |  | **66.7** |  |  |
| 18 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 19 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | 18.2 |  |  |  |  |  | **66.7** |  |  |
| 20 | `STOKKODU` | varchar(30) | ✓ |  |  |  | 18.2 |  |  |  |  |  | **66.7** |  |  |
| 21 | `C_TESLIMEDEN` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 22 | `C_TESLIMALAN` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 23 | `FISDURUMU` | varchar(20) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 24 | `MALZEMEDURUMU` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 25 | `ODEMESEKLI` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 26 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  | 18.2 |  |  |  |  |  | 33.3 |  |  |
| 27 | `TOPLAMTUTAR` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 28 | `Dekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ |  |  | · |  |  |  |  |  | · |  |  |
| 29 | `UCRET` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 30 | `G_TESLIMEDEN` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 31 | `G_TESLIMALAN` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 32 | `AKSESUAR` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 33 | `MARKASI` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 34 | `MODELI` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 35 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  | **90.9** |  |  |  |  |  | 33.3 |  |  |
| 36 | `KasaIslem_FID` | int | ✓ | → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  | · |  |  |
| 37 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `Dekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `KasaIslem_FID` → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (5):**

- [BAKIMISLEM](../tablolar/BAKIMISLEM.md).`BakimOnarim_FID`
- [BAKIMMALZEME](../tablolar/BAKIMMALZEME.md).`BakimOnarim_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`BakimOnarim_FID`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md).`BakimOnarim_FID`
- [STOKRESIM](../tablolar/STOKRESIM.md).`BakimOnarim_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BAKIMONARIM"] -->|CariKart_FID| n1["CARIKART"]
    n0["BAKIMONARIM"] -->|StokKart_FID| n2["STOKKART"]
    n0["BAKIMONARIM"] -->|Irsaliye_FID| n3["IRSALIYE"]
    n0["BAKIMONARIM"] -->|Dekontisl_FID| n4["DEKONTISL"]
    n0["BAKIMONARIM"] -->|Plasiyer_FID| n5["PLASIYER"]
    n0["BAKIMONARIM"] -->|KasaIslem_FID| n6["KASAISLEM"]
    n0["BAKIMONARIM"] -->|Fatura_FID| n7["FATURA"]
    n8["BAKIMISLEM"] -->|BakimOnarim_FID| n0["BAKIMONARIM"]
    n9["BAKIMMALZEME"] -->|BakimOnarim_FID| n0["BAKIMONARIM"]
    n4["DEKONTISL"] -->|BakimOnarim_FID| n0["BAKIMONARIM"]
    n10["DEKONTISL_DEL"] -->|BakimOnarim_FID| n0["BAKIMONARIM"]
    n11["STOKRESIM"] -->|BakimOnarim_FID| n0["BAKIMONARIM"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md)

**Okuyanlar (2):** [View_BAKIMONARIM](../viewler/View_BAKIMONARIM.md), [__CariSil](../prosedurler/__CariSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BAKIMONARIM | CLUSTERED | ✓ | ✓ | BakimOnarim_ID |  |
| PK__BAKIMONR__8A62CFB3164452B1 | CLUSTERED | ✓ | ✓ | BakimOnarim_ID |  |
| PK__BAKIMONARIM | CLUSTERED | ✓ | ✓ | BakimOnarim_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BakimOnarim_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 11 | min `1` · max `12` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `3` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 11 | min `3` · max `1597` |
    | Ürt·Elitra | 100.0% | 2 | min `12` · max `383` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 11 | `120.08.001` (1); `100.27.005` (1); `120.05.024` (1); `120.37.002` (1); `120.05.029` (1); `120.37.009` (1); `120.37.006` (1); `120.05.027` (1) |
    | Ürt·Elitra | 100.0% | 2 | `C-00012` (2); `C-00371` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 11 | `AY*** MO*** İÇ*** VE***` (1); `AH*** MI***` (1); `MA*** HA*** MO*** DA***` (1); `KÜ*** GI*** MO*** DA***` (1); `GA*** KÖ*** VE*** İN***` (1); `TA*** Tİ*** HA*** MO***` (1); `BA*** MO*** VE*** BE***` (1); `PO*** İN*** EL*** Tİ***` (1) |
    | Ürt·Elitra | 100.0% | 2 | `Ar*** Mo***` (2); `Öz*** Mo*** Da***` (1) |

??? abstract "URUNTANIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 11 | `bilgisatar` (1); `nitebook` (1); `pc` (1); `kapak` (1); `yorgan` (1); `beyaz esya` (1); `başlık` (1); `baza` (1) |
    | Ürt·Elitra | 66.7% | 2 | `Madrid Kanepe` (1); `Alonzo 2'li Koltuk` (1) |

??? abstract "SIKAYET1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 27.3% | 3 | `bak` (1); `açıklammma 1` (1); `jhgjjgh` (1) |
    | Ürt·Elitra | 66.7% | 2 | `Fontun ön tarafındaki fitilin dikişinde açılma olmuş` (1); `köşe koltukta ses geliyor` (1) |

??? abstract "SIKAYET2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 33.3% | 1 | `kilim köşe` (1) |

??? abstract "GIRISTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 10 | min `2026-06-10T00:00:00` · max `2026-06-17T18:28:42` |
    | Ürt·Elitra | 100.0% | 3 | min `2017-10-12T00:00:00` · max `2019-02-23T00:00:00` |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (11) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (3) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 18.2% | 2 | min `3381` · max `3650` |
    | Ürt·Elitra | 66.7% | 2 | min `12` · max `717` |

??? abstract "STOKKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 18.2% | 2 | `SYC259` (1); `SYB263` (1) |
    | Ürt·Elitra | 66.7% | 2 | `S-000710` (1); `S-000012` (1) |

??? abstract "FISDURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `Beklemede` (10); `Tamamlandı` (1) |
    | Ürt·Elitra | 100.0% | 2 | `Beklemede` (2); `Tamamlandı` (1) |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 18.2% | 2 | min `1440` · max `1441` |
    | Ürt·Elitra | 33.3% | 1 | min `1654` · max `1654` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 90.9% | 4 | min `1` · max `17` |
    | Ürt·Elitra | 33.3% | 1 | min `1` · max `1` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:35:25 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:37 |
| Sip·V1 | siparis | 11 | 2026-10-13 12:29:11 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:11 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:13 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:41 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:12 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:57 |
| Ürt·Elitra | uretim | 3 | 2026-09-22 10:05:46 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:37 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:21 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BAKIMONARIM.md`</small>
