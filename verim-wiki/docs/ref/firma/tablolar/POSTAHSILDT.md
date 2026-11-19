# POSTAHSILDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> POS tahsilatının taksit satırları — taksit başına tutar, gün ve bankaya yatma (hesaba geçme) tarihi. Başlık POSTAHSIL. V1'de 132.920 satır var ama başlık tablosu boş: başlıkların toplu silinmesinden kalan yetim satırlar.

## Açıklama

## Bilinen sorun: yetim satırlar

`TGR_POSTAHSIL_After_Delete` başlık ID'sini `SELECT @id = PosTahsil_ID FROM deleted` ile **tek değişkene** alıp `DELETE POSTAHSILDT WHERE PosTahsil_FID = @id` yapar. Çok satırlı silmede yalnız bir başlığın satırları silinir; cari bakiye ve taksit geri alma da yalnız o başlık için yapılır.

V1'deki iz bununla tutarlı: 14.412 başlık arşivlenmiş (POSTAHSIL_DEL), satır arşivi yalnız 1.189, kalan 132.920 satır yetim. Aynı toplu silmede **cari bakiyelerin de geri alınmamış olma ihtimali** yüksek; cari bakiyeleri bu müşteride hareketlerden yeniden hesaplanarak doğrulanmalı.

## Açık sorular

- V1'de POSTAHSIL başlıklarının tamamı (14.412) silinmiş ama 132.920 taksit satırı duruyor. Toplu silme hangi işlemle yapıldı (dönem sonu temizlik mi)? Satırlar raporlarda hâlâ kullanılıyor mu?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `PosTahsilDT_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 2 | `PosTahsil_FID` | int | ✓ | Başlık → POSTAHSIL. V1'de yalnız %51 dolu ve başlıkların hiçbiri artık yok.<br>→ [POSTAHSIL](../tablolar/POSTAHSIL.md) _(ad kuralından tahmin)_ | · |  | **50.6** |  |  |  |  |  | · |  |  |
| 3 | `BankaKart_FID` | int | ✓ | POS hesabı.<br>→ [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ | **100.0** |  | **98.9** |  |  |  |  |  | **100.0** |  |  |
| 4 | `TARIH` | datetime | ✓ | Tahsilat tarihi. | · |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 5 | `TUTAR` | decimal(18,6) | ✓ | Taksit tutarı. | · |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 6 | `ISKONTO` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 7 | `GUN` | smallint | ✓ | Hesaba geçme gün sayısı (POSPLAN'dan). | · |  | **98.8** |  |  |  |  |  | · |  |  |
| 8 | `HIZMETKOMS` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 9 | `PUAN` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 10 | `YATMATARIHI` | datetime | ✓ | Bankaya yatma / hesaba geçme tarihi. | · |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 11 | `KESINTITOPLAMI` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 12 | `NETBORC` | decimal(18,6) | ✓ | Net tutar (yuvarlanmış). | · |  | **100.0** |  |  |  |  |  | · |  |  |
| 13 | `NETALACAK` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | **100.0** |  |  |
| 14 | `FATURAID` | int | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 15 | `PARABIRIMI` | varchar(5) | ✓ | Döviz. | **100.0** |  | **98.6** |  |  |  |  |  | **100.0** |  |  |
| 16 | `ACIKLAMA` | varchar(50) | ✓ |  | · |  | 1.2 |  |  |  |  |  | · |  |  |
| 17 | `CariKart_FID` | int | ✓ | Cari.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  | **98.8** |  |  |  |  |  | **100.0** |  |  |
| 18 | `CARIKODU` | varchar(30) | ✓ | Cari kodu. | **100.0** |  | **98.9** |  |  |  |  |  | **100.0** |  |  |
| 19 | `CARIADI` | varchar(75) | ✓ | Cari adı (maskeli). | **100.0** |  | **99.9** |  |  |  |  |  | **100.0** |  |  |
| 20 | `TLBORC` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 21 | `TLALACAK` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 22 | `DOVIZBORC` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 23 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 24 | `HESABAGECME` | bit | ✓ | Hesaba geçti bayrağı (V1 %45). | · |  | 45.3 |  |  |  |  |  | · |  |  |
| 25 | `BankaIslem_FID` | int | ✓ | Hesaba geçince açılan banka kaydı (V1 %45).<br>→ [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ | · |  | 45.2 |  |  |  |  |  | · |  |  |
| 26 | `HESAPNO` | varchar(20) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 27 | `BANKAHESAPADI` | varchar(50) | ✓ | POS hesap adı (maskeli). | **100.0** |  | **97.4** |  |  |  |  |  | **100.0** |  |  |
| 28 | `ISLEMTIPI` | varchar(20) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 29 | `BORC` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 30 | `ALACAK` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 31 | `TAKSITSAYISI` | smallint | ✓ | Taksit sayısı. | · |  | **98.8** |  |  |  |  |  | **100.0** |  |  |
| 32 | `KARTSAHIBI` | varchar(30) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 33 | `BANKAADI` | varchar(30) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 34 | `BASKABANKA` | bit | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 35 | `VERGILER` | decimal(18,6) | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 36 | `SECIM` | bit | ✓ |  | · |  | · |  |  |  |  |  | · |  |  |
| 37 | `ISLEMKODU` | varchar(25) | ✓ | 'BN_PosTahsil'. | **100.0** |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 38 | `PosTahsil_UUID` | varchar(36) | ✓ |  | · |  | **97.3** |  |  |  |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `PosTahsil_FID` → [POSTAHSIL](../tablolar/POSTAHSIL.md) _(ad kuralından tahmin)_
- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (1):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`PosTahsilDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["POSTAHSILDT"] -->|PosTahsil_FID| n1["POSTAHSIL"]
    n0["POSTAHSILDT"] -->|BankaKart_FID| n2["BANKAKART"]
    n0["POSTAHSILDT"] -->|CariKart_FID| n3["CARIKART"]
    n0["POSTAHSILDT"] -->|BankaIslem_FID| n4["BANKAISLEM"]
    n4["BANKAISLEM"] -->|PosTahsilDT_FID| n0["POSTAHSILDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_POSTAHSILDT_After_Delete](../triggerlar/TGR_POSTAHSILDT_After_Delete.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_POSTAHSIL_After_Delete](../triggerlar/TGR_POSTAHSIL_After_Delete.md)

**Okuyanlar (1):** [View_POSTAHSIL](../viewler/View_POSTAHSIL.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_POSTAHSILDT | CLUSTERED | ✓ | ✓ | PosTahsilDT_ID |  |
| primary key | NONCLUSTERED |  | ✓ | PosTahsilDT_ID |  |
| PK__POSDETAY__8A62CFB365370702 | CLUSTERED | ✓ | ✓ | PosTahsilDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "PosTahsilDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 5000 | min `843` · max `285811` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |

??? abstract "PosTahsil_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 50.6% | 988 | min `0` · max `15408` |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 98.9% | 8 | min `2` · max `36` |
    | Ürt·Elitra | 100.0% | 1 | min `44` · max `44` |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 8 | min `2004-05-30T00:00:00` · max `2025-05-08T00:00:00` |
    | Ürt·Elitra | 100.0% | 1 | min `2023-08-07T00:00:00` · max `2023-08-07T00:00:00` |

??? abstract "TUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 385 | `2285.70996` (189); `2857.139892` (147); `2142.860107` (126); `3571.429931` (119); `1857.140014` (112); `4285.70996` (105); `1571.430053` (98); `2000` (91) |
    | Ürt·Elitra | 100.0% | 1 | `1032` (1) |

??? abstract "GUN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 98.8% | 40 | `80` (386); `40` (349); `1` (253); `159` (221); `199` (214); `120` (196); `61` (186); `119` (186) |

??? abstract "YATMATARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 130 | min `2005-05-15T00:00:00` · max `2026-06-25T00:00:00` |
    | Ürt·Elitra | 100.0% | 1 | min `2023-09-07T00:00:00` · max `2023-09-07T00:00:00` |

??? abstract "NETBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 385 | `2285.71` (189); `2857.14` (147); `2142.86` (126); `3571.43` (119); `1857.14` (112); `4285.71` (105); `1571.43` (98); `2000` (91) |

??? abstract "NETALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.0% | 0 | min `325` · max `13500` |
    | Ürt·Elitra | 100.0% | 1 | `1032` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (1) |
    | Sip·V1 | 98.6% | 1 | `TL` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (1) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `733459` · max `733459` |
    | Sip·V1 | 98.8% | 311 | min `0` · max `4830` |
    | Ürt·Elitra | 100.0% | 1 | min `106` · max `106` |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `AS[14 hane]` (1) |
    | Sip·V1 | 98.9% | 311 | `120.06.234` (452); `120.38.065` (167); `120.34.017` (157); `120.64.016` (140); `120.01.138` (119); `120.46.103` (109); `120.21.084` (96); `120.64.017` (86) |
    | Ürt·Elitra | 100.0% | 1 | `C-00106` (1) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `NE*** KA***` (1) |
    | Sip·V1 | 99.9% | 311 | `ÇU*** D.*** İT*** Tİ***` (452); `BU*** Tİ*** HE***` (167); `ÖZ*** DT*** SA*** VE***` (157); `OR*** DT*** TE*** İN***` (140); `AM*** Tİ*** GÜ***` (119); `ÇI*** AV*** MO*** HE***` (109); `GÖ*** DA*** Tİ***` (96); `Dİ*** KA*** DT*** PA***` (86) |
    | Ürt·Elitra | 100.0% | 1 | `Ma*** Di***` (1) |

??? abstract "HESABAGECME"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 45.3% | 1 | `1` (238) |

??? abstract "BankaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 45.2% | 238 | min `25` · max `64905` |

??? abstract "BANKAHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Ga*** PO***` (1) |
    | Sip·V1 | 97.4% | 8 | `GA*** BA*** SÜ*** A.***` (1499); `TÜ*** İŞ*** BA*** SÜ***` (1032); `Zİ*** SÜ*** A.***` (961); `Fİ*** SÜ*** A.***` (722); `AK*** SÜ*** A.***` (267); `Sİ*** ÖD*** Sİ*** A.***` (245); `YA*** KR*** BA*** SÜ***` (138); `HA*** SÜ*** A.***` (136) |
    | Ürt·Elitra | 100.0% | 1 | `GA*** BO*** 20***` (1) |

??? abstract "TAKSITSAYISI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 98.8% | 9 | `1` (987); `2` (720); `3` (714); `4` (685); `5` (666); `6` (630); `7` (584); `9` (7) |
    | Ürt·Elitra | 100.0% | 1 | `1` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `BN_PosTahsil` (1) |
    | Sip·V1 | 100.0% | 1 | `BN_PosTahsil` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `BN_PosOdeme` (1) |

??? abstract "PosTahsil_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 97.3% | 988 | `2C[10 haneli numara]-4CA0-A126-44645FE55780` (9); `4B4EF2C9-0903-4F36-A696-280FDC193F1C` (9); `[8 hane]-8753-4D91-8D43-30CD[7 hane]A` (9); `915914D6-EA2D-40EB-88D4-B8E[7 hane]C3` (9); `49AAE9EF-BB12-4601-935E-2A7E6228BE09` (9); `E2D89ECA-53E8-4747-B37C-90C61DB79547` (9); `97EF892E-C5DC-42DF-AC5F-9F2D7B2894F0` (9); `AA6FB2A2-1F52-4430-A3DF-177A0C5BC065` (7) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 132.920 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:17 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:48 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 1 | 2026-01-05 08:08:53 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:26 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/POSTAHSILDT.md`</small>
