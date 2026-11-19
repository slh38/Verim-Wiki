# ADRES

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Carilerin sevk ve fatura adresleri (bir cariye birden çok adres); FATURA/SIPARIS'teki SevkAdres_FID ve FaturaAdres_FID buraya bakar.

## Açıklama

**Not:** `SevkAdres_FID` adındaki kolonlar `SEVKADRES` tablosuna değil bu tabloya bakar (SQL kodlarındaki JOIN'lerden doğrulandı).

E-ticarette 592.000 kayıt — her pazar yeri siparişi için teslimat ve fatura adresi ayrı satır olarak açılıyor. Kişisel veri yoğun tablo.

Yan etkiler: `TGR_ADRES_After_Update` sadece Upt_Flg geçişini yönetir. Cari silinince `TGR_CARIKART_After_Delete` adresleri siler.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Adres_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `CariKart_FID` | int | ✓ | Cari → CARIKART.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **94.7** | **100.0** | **96.3** |  | **100.0** | **100.0** | **100.0** | **91.2** | **95.9** | **100.0** | **100.0** |
| 3 | `WebAdres_ID` | int | ✓ |  | · | · | · |  | · | · | · | · | · | · | · |
| 4 | `Web_CariKart_FID` | bigint | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ | · | · | · |  | · | · | · | · | · | · | · |
| 5 | `ADRESTURU` | varchar(32) |  | 'Sevk_Adresi' (varsayılan) / 'Fatura_Adresi'. | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 6 | `ILGILIA` | varchar(75) | ✓ | İlgili kişi. | **100.0** | 40.7 | 18.5 |  | 7.1 | 15.4 | **100.0** | **100.0** | 2.1 | · | · |
| 7 | `ILGILIB` | varchar(75) | ✓ | İkinci ilgili kişi. | · | · | · |  | 7.1 | · | · | · | · | · | · |
| 8 | `ADRESADI` | varchar(75) | ✓ | Adres başlığı.<br>**restoran:** Telefon numarası (paket servis müşterisi) — adres adı olarak telefon yazılıyor. | **100.0** | **96.5** | 46.3 |  | 42.9 | 23.1 | **100.0** | **100.0** | 2.1 | · | **89.0** |
| 9 | `ADRES` | varchar(200) | ✓ | Açık adres (200). | **100.0** | **55.8** | 20.4 |  | 7.1 | 7.7 | **100.0** | **100.0** | 0.7 | · | · |
| 10 | `ADRES2` | varchar(200) | ✓ | Adres devamı. | 6.9 | · | 1.9 |  | 7.1 | · | 0.3 | 10.2 | · | · | · |
| 11 | `ULKESI` | varchar(64) | ✓ | Ülke. | **57.9** | · | · |  | 14.3 | · | **78.0** | 29.9 | 0.7 | · | 0.9 |
| 12 | `ILI` | varchar(32) | ✓ | İl. | **100.0** | **55.8** | 16.7 |  | 14.3 | · | **100.0** | **100.0** | 0.7 | · | · |
| 13 | `ILCESI` | varchar(32) | ✓ | İlçe. | **100.0** | **55.8** | 14.8 |  | 14.3 | · | **100.0** | **100.0** | 0.7 | · | · |
| 14 | `TELEFONU` | varchar(64) | ✓ | Telefon. | 6.4 | · | 1.9 |  | 7.1 | · | **64.9** | 22.0 | 0.7 | · | · |
| 15 | `POSTAKODU` | varchar(32) | ✓ | Posta kodu. | · | · | · |  | 7.1 | · | · | · | · | · | · |
| 16 | `UNVAN` | varchar(150) | ✓ | Adresteki ünvan / alıcı adı. | **100.0** | 46.5 | 22.2 |  | **64.3** | · | **100.0** | **100.0** | 3.4 | · | **89.9** |
| 17 | `VERGIDAIRESI` | varchar(128) | ✓ | Vergi dairesi (fatura adresi için). | **81.9** | **97.7** | 1.9 |  | 7.1 | 23.1 | **82.5** | **67.0** | 0.7 | · | · |
| 18 | `VERGINUMARASI` | varchar(64) | ✓ | Vergi / TC no. | **82.7** | **100.0** | 1.9 |  | 7.1 | 23.1 | **99.6** | **67.1** | 0.7 | · | · |
| 19 | `VARSAYILAN` | int | ✓ | Varsayılan adres ('0'/'1'). | · | · | · |  | · | · | · | · | · | · | · |
| 20 | `Upt_Flg` | smallint | ✓ | Aktarım bayrağı (TGR_ADRES_After_Update yönetir). | **100.0** | **100.0** | **83.3** |  | **92.9** | **100.0** | **100.0** | **100.0** | **98.6** | **100.0** | **98.2** |
| 21 | `WebSiparis_ID` | int | ✓ |  | · | · | · |  | · | · | · | · | · | · | · |
| 22 | `KapasiteBilgisi` | decimal(18,6) | ✓ |  | · | · | · |  | · | · | · | · | · | · | · |
| 23 | `KapiNo` | varchar(10) | ✓ | Kapı no. | · | 1.2 | · |  | 7.1 | · | · | · | · | · | · |
| 24 | `BinaNo` | varchar(10) | ✓ | Bina no. | · | · | · |  | 7.1 | · | · | · | · | · | · |
| 25 | `EFaturaPK` | varchar(64) | ✓ | e-Fatura posta kutusu. | **80.5** | · | · |  | · | · | **100.0** | **52.9** | · | · | · |
| 26 | `NakliyeUcreti` | decimal(18,6) | ✓ |  | · | · | · |  | · | · | · | – | – | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Web_CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (18):**

- [CARIGORUSME](../tablolar/CARIGORUSME.md).`Adres_FID`
- [FATURA](../tablolar/FATURA.md).`FaturaAdres_FID`
- [FATURA](../tablolar/FATURA.md).`SevkAdres_FID`
- [FATURA_DEL](../tablolar/FATURA_DEL.md).`FaturaAdres_FID`
- [FATURA_DEL](../tablolar/FATURA_DEL.md).`SevkAdres_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md).`FaturaAdres_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md).`SevkAdres_FID`
- [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md).`SevkAdres_FID`
- [PERFATURA](../tablolar/PERFATURA.md).`SevkAdres_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`FaturaAdres_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`SevkAdres_FID`
- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md).`FaturaAdres_FID`
- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md).`SevkAdres_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`SevkAdres_FID`
- [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md).`SevkAdres_FID`
- [URETIM](../tablolar/URETIM.md).`SevkAdres_FID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md).`SevkAdres_FID`
- [__URETIM](../tablolar/__URETIM.md).`SevkAdres_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ADRES"] -->|CariKart_FID| n1["CARIKART"]
    n0["ADRES"] -->|Web_CariKart_FID| n1["CARIKART"]
    n2["__URETIM"] -->|SevkAdres_FID| n0["ADRES"]
    n3["CARIGORUSME"] -->|Adres_FID| n0["ADRES"]
    n4["FATURA"] -->|SevkAdres_FID| n0["ADRES"]
    n4["FATURA"] -->|FaturaAdres_FID| n0["ADRES"]
    n5["FATURA_DEL"] -->|SevkAdres_FID| n0["ADRES"]
    n5["FATURA_DEL"] -->|FaturaAdres_FID| n0["ADRES"]
    n6["IRSALIYE"] -->|SevkAdres_FID| n0["ADRES"]
    n6["IRSALIYE"] -->|FaturaAdres_FID| n0["ADRES"]
    n7["IRSALIYE_DEL"] -->|SevkAdres_FID| n0["ADRES"]
    n8["PERFATURA"] -->|SevkAdres_FID| n0["ADRES"]
    n9["SIPARIS"] -->|SevkAdres_FID| n0["ADRES"]
    n9["SIPARIS"] -->|FaturaAdres_FID| n0["ADRES"]
    n10["SIPARIS_DEL"] -->|SevkAdres_FID| n0["ADRES"]
    n10["SIPARIS_DEL"] -->|FaturaAdres_FID| n0["ADRES"]
    n11["STOKFISI"] -->|SevkAdres_FID| n0["ADRES"]
    n12["STOKFISI_DEL"] -->|SevkAdres_FID| n0["ADRES"]
    n13["URETIM"] -->|SevkAdres_FID| n0["ADRES"]
    n14["URETIMPLAN"] -->|SevkAdres_FID| n0["ADRES"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_ADRES_After_Update](../triggerlar/TGR_ADRES_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [TGR_ADRES_After_Update](../triggerlar/TGR_ADRES_After_Update.md), [TGR_CARIKART_After_Delete](../triggerlar/TGR_CARIKART_After_Delete.md)

**Okuyanlar (6):** [FN$SiparisDetayi](../fonksiyonlar/FN$SiparisDetayi.md), [View_CARIGORUSME](../viewler/View_CARIGORUSME.md), [View_SIPARIS](../viewler/View_SIPARIS.md), [View_SIPARISDT](../viewler/View_SIPARISDT.md), [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| pk_Adres_Id | CLUSTERED | ✓ | ✓ | Adres_ID |  |
| PK_ADRES_CariKart_FID | NONCLUSTERED |  |  | CariKart_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Adres_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `897299` · max `1218262` |
    | Rest·Altın | 100.0% | 86 | min `2` · max `2084` |
    | Sip·V1 | 100.0% | 54 | min `1` · max `58` |
    | Mezb·V3 | 100.0% | 14 | min `1` · max `2016` |
    | Topt·V8 | 100.0% | 13 | min `1` · max `13` |
    | eTic·Adım | 100.0% | 5000 | min `868` · max `308254` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `274382` |
    | Ürt·Elitra | 100.0% | 146 | min `1` · max `1157` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 109 | min `1` · max `116` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 94.7% | 6 | min `0` · max `833193` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 96.3% | 34 | min `2` · max `4847` |
    | Mezb·V3 | 100.0% | 11 | min `12` · max `6220` |
    | Topt·V8 | 100.0% | 12 | min `1` · max `14856` |
    | eTic·Adım | 100.0% | 3 | min `-1` · max `5090` |
    | eTic·DBMob | 91.2% | 4 | min `0` · max `66513` |
    | Ürt·Elitra | 95.9% | 140 | min `13` · max `13888` |
    | Ürt·Zelmira | 100.0% | 1 | min `500` · max `500` |
    | Ürt·Brango | 100.0% | 16 | min `591` · max `3753` |

??? abstract "ADRESTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Se***` (2500); `Fa***` (2500) |
    | Rest·Altın | 100.0% | 2 | `Fa***` (57); `Se***` (29) |
    | Sip·V1 | 100.0% | 2 | `Fa***` (30); `Se***` (24) |
    | Mezb·V3 | 100.0% | 2 | `Se***` (9); `Fa***` (5) |
    | Topt·V8 | 100.0% | 2 | `Fa***` (12); `Se***` (1) |
    | eTic·Adım | 100.0% | 2 | `Se***` (2500); `Fa***` (2500) |
    | eTic·DBMob | 100.0% | 2 | `Se***` (2500); `Fa***` (2500) |
    | Ürt·Elitra | 100.0% | 2 | `Fa***` (144); `Se***` (2) |
    | Ürt·Zelmira | 100.0% | 1 | `Fa***` (1) |
    | Ürt·Brango | 100.0% | 2 | `Se***` (98); `Fa***` (11) |

??? abstract "ILGILIA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2658 | `TY*** SU*** DE***` (160); `ST*** GL*** -*** TR***` (68); `Te*** In***` (35); `DS*** IG***` (33); `DS*** CC***` (23); `Se*** Yı***` (19); `Me*** Ka***` (18); `Se*** Öz***` (16) |
    | Rest·Altın | 40.7% | 35 | `RE*** ER***` (1); `KE*** DE***` (1); `BA*** AR***` (1); `ÖZ*** AN***` (1); `Sİ*** BA***` (1); `ÖZ*** YA*** ŞA***` (1); `BA*** ÇA***` (1); `MU*** KU***` (1) |
    | Sip·V1 | 18.5% | 9 | `Ah*** Çe*** 14*** 19***` (2); `FA*** 2***` (1); `AB*** KA***` (1); `Mu*** Ze*** 58*** 28***` (1); `Öz*** Se*** 32*** 61***` (1); `Se*** Da*** 57*** 13***` (1); `Üm*** Ün*** 23*** 81***` (1); `Ha*** Ba*** 91*** 60***` (1) |
    | Mezb·V3 | 7.1% | 1 | `.***` (1) |
    | Topt·V8 | 15.4% | 2 | `MA*** Şİ***` (1); `İB*** Şİ***` (1) |
    | eTic·Adım | 100.0% | 15 | `Gö*** Kö***` (2488); `Rü*** Su***` (2488); `Em*** Yı***` (2); `Sa*** Ka***` (2); `Se*** Ko*** Er***` (2); `Al*** Sü***` (2); `Re*** Ak***` (2); `Se*** Ko*** Ağ***` (2) |
    | eTic·DBMob | 100.0% | 2606 | `Se*** Ak***` (16); `Se*** Öz***` (16); `Se*** Sa***` (14); `Ra*** Ka***` (14); `Me*** Ka***` (13); `Me*** Gü***` (13); `Ha*** Ka***` (13); `Me*** Yı***` (12) |
    | Ürt·Elitra | 2.1% | 3 | `TO*** BE***` (1); `ER***` (1); `FA*** GE***` (1) |

??? abstract "ILGILIB"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 7.1% | 1 | `.***` (1) |

??? abstract "ADRESADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2658 | `TY*** SU*** DE***` (160); `ST*** GL*** -*** TR***` (68); `Te*** In***` (35); `DS*** IG***` (33); `DS*** CC***` (23); `Se*** Yı***` (19); `Me*** Ka***` (18); `Se*** Öz***` (16) |
    | Rest·Altın | 96.5% | 82 | `[10 haneli numara]` (34); `[11 haneli numara]` (22); `RE*** ER***` (2); `EY*** EN*** EN*** YA***` (1); `MA*** MÜ*** Hİ*** Lİ***` (1); `TE*** PL*** AM*** İN***` (1); `KE*** DE***` (1); `MO*** EL*** SA*** VE***` (1) |
    | Sip·V1 | 46.3% | 24 | `ME***` (2); `AN***` (2); `Os*** Ma***` (2); `SE*** 2***` (1); `SE*** 1***` (1); `FA*** 2***` (1); `MA*** Şİ***` (1); `FA*** 1***` (1) |
    | Mezb·V3 | 42.9% | 4 | `AN*** ŞU***` (2); `ME*** ŞU***` (2); `.***` (1); `EW***` (1) |
    | Topt·V8 | 23.1% | 3 | `DU*** OB*** ŞA***` (1); `MA*** Şİ***` (1); `İB*** Şİ***` (1) |
    | eTic·Adım | 100.0% | 15 | `Gö*** Kö***` (2488); `Rü*** Su***` (2488); `Em*** Yı***` (2); `Sa*** Ka***` (2); `Se*** Ko*** Er***` (2); `Al*** Sü***` (2); `Re*** Ak***` (2); `Se*** Ko*** Ağ***` (2) |
    | eTic·DBMob | 100.0% | 2606 | `Se*** Ak***` (16); `Se*** Öz***` (16); `Se*** Sa***` (14); `Ra*** Ka***` (14); `Me*** Ka***` (13); `Me*** Gü***` (13); `Ha*** Ka***` (13); `Me*** Yı***` (12) |
    | Ürt·Elitra | 2.1% | 3 | `D***` (1); `FU*** GE*** ÇA***` (1); `OS*** MA*** NO***` (1) |
    | Ürt·Brango | 89.0% | 96 | `IR*** MA***` (2); `Ni*** LL***` (1); `CO*** KR***` (1); `UN*** TO***` (1); `Pe*** Şa***` (1); `LL*** AN***` (1); `Fr*** Te*** Fo*** pr***` (1); `TU*** CO*** Ir***` (1) |

??? abstract "ADRES"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2849 | `Ba*** Ma*** 32*** Sk***` (160); `Öm*** Ma*** Ak*** So***` (68); `Ak*** ma*** 15*** so***` (35); `İs*** Ha*** Nu*** De***` (33); `Ak*** Ma*** 55*** So***` (23); `Cu*** ma*** pl*** ca***` (7); `Or*** ma*** Ku*** Cd***` (6); `De*** cu*** ma*** 3.***` (5) |
    | Rest·Altın | 55.8% | 48 | `SO*** YE*** MA*** NE***` (1); `ER*** MA*** SK*** /1***` (1); `Mİ*** OS*** MA*** CA***` (1); `AK*** MA*** SK***` (1); `SA*** MA*** CA***` (1); `ME*** MA*** CA*** PA***` (1); `SE*** MA*** SK*** OR***` (1); `Am*** ma*** 85*** sk***` (1) |
    | Sip·V1 | 20.4% | 10 | `İs*** Ma*** At*** Ca***` (2); `1***` (1); `23*** Ni*** Ma*** Kö***` (1); `Ye*** Pa*** Ma*** Ye***` (1); `Ka*** Ma*** 11*** So***` (1); `Ye*** Ma*** Es*** Sa***` (1); `Mi*** Si*** Ma*** So***` (1); `Te*** Ma*** Ha*** Al***` (1) |
    | Mezb·V3 | 7.1% | 1 | `.***` (1) |
    | Topt·V8 | 7.7% | 1 | `1***` (1) |
    | eTic·Adım | 100.0% | 17 | `Ye*** Mh*** Uğ*** Mu***` (2488); `Ba*** Mh*** ba*** ma***` (2488); `bu*** yı*** ak*** ma***` (2); `Ba*** ma*** 33*** so***` (2); `Gü*** Ma*** Şe*** Po***` (2); `Ko*** il*** em*** mü***` (2); `Mi*** ca*** no*** FA***` (2); `Ob*** ma*** Be*** so***` (2) |
    | eTic·DBMob | 100.0% | 2948 | `se*** ma*** 7.*** 3.***` (12); `Me*** Ak*** Er*** ma***` (8); `cu*** ca*** no*** 46***` (8); `se*** so*** uy*** ap***` (8); `Ea*** Po*** Es*** -***` (7); `Ka*** ma*** 19*** so***` (7); `İS*** MA*** AD*** ÇE***` (6); `Ba*** Ma*** So*** No***` (6) |
    | Ürt·Elitra | 0.7% | 1 | `GE*** FA*** MA*** 32***` (1) |

??? abstract "ADRES2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 6.9% | 191 | `İs***` (9); `ta***` (8); `st***` (7); `An***` (6); `nb***` (5); `No*** Fa*** İs*** ZE***` (5); `ka***` (3); `R*** İs***` (3) |
    | Sip·V1 | 1.9% | 1 | `1***` (1) |
    | Mezb·V3 | 7.1% | 1 | `.***` (1) |
    | eTic·DBMob | 10.2% | 253 | `İs***` (17); `an***` (7); `AR*** Ko***` (6); `st***` (6); `nb***` (4); `BE*** Tr***` (4); `YE*** İs***` (3); `al***` (3) |

??? abstract "ULKESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 57.9% | 6 | `Türkiye` (3534); `Azerbaycan` (248); `Suudi Arabistan` (53); `Birleşik Arap Emirlikleri` (17); `Bahreyn` (3); `Umman` (1) |
    | Mezb·V3 | 14.3% | 2 | `.` (1); `TÜRKİYE` (1) |
    | eTic·Adım | 78.0% | 1 | `Türkiye` (4992) |
    | eTic·DBMob | 29.9% | 1 | `Türkiye` (3564) |
    | Ürt·Elitra | 0.7% | 1 | `TÜRKİYE` (1) |
    | Ürt·Brango | 0.9% | 1 | `BULGARİSTAN` (1) |

??? abstract "ILI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 180 | `İstanbul` (1143); `Ankara` (367); `Kocaeli` (321); `İzmir` (253); `Bursa` (177); `Antalya` (151); `Bakı` (138); `Adana` (110) |
    | Rest·Altın | 55.8% | 19 | `KAYSERİ` (14); `İSTANBUL` (12); `İZMİR` (3); `NEVŞEHİR` (2); `KONYA` (2); `ANTALYA` (2); `SAKARYA` (1); `Melikgazi` (1) |
    | Sip·V1 | 16.7% | 7 | `ORDU` (2); `OSMANİYE` (2); `Bursa` (1); `SAMSUN` (1); `İZMİR` (1); `AYDIN` (1); `AKSARAY` (1) |
    | Mezb·V3 | 14.3% | 2 | `.` (1); `G.ANTEP` (1) |
    | eTic·Adım | 100.0% | 12 | `Bingöl` (2488); `Zonguldak` (2488); `Antalya` (4); `İstanbul` (4); `Bursa` (2); `Denizli` (2); `Konya` (2); `Nevşehir` (2) |
    | eTic·DBMob | 100.0% | 81 | `İstanbul` (1192); `Ankara` (479); `İzmir` (292); `Bursa` (221); `Antalya` (178); `Kocaeli` (168); `Konya` (146); `Mersin` (114) |
    | Ürt·Elitra | 0.7% | 1 | `KAYSERİ` (1) |

??? abstract "ILCESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1051 | `Merkez` (332); `Gebze` (180); `Arnavutköy` (121); `Esenyurt` (93); `Yenimahalle` (49); `Çayırova` (40); `Çankaya` (36); `Şahinbey` (36) |
    | Rest·Altın | 55.8% | 32 | `MELİKGAZİ` (7); `KOCASİNAN` (5); `MERKEZ` (3); `KARTAL` (2); `KADIKÖY` (2); `ÜRGÜP` (2); `SELÇUKLU` (2); `ERENLER` (1) |
    | Sip·V1 | 14.8% | 7 | `MERKEZ` (2); `Nilüfer` (1); `FATSA` (1); `ALTINORDU` (1); `CANİK` (1); `ÖDEMİŞ` (1); `EFELER` (1) |
    | Mezb·V3 | 14.3% | 2 | `.` (1); `ŞEHİTKAMİL` (1) |
    | eTic·Adım | 100.0% | 16 | `Kiğı` (2488); `Ereğli` (2488); `Yıldırım` (2); `Merkezefendi` (2); `Konyaaltı` (2); `Merkez` (2); `Konak` (2); `Arifiye` (2) |
    | eTic·DBMob | 100.0% | 979 | `Merkez` (394); `Çankaya` (66); `Yenimahalle` (52); `Yenişehir` (50); `Nilüfer` (47); `Keçiören` (46); `Selçuklu` (45); `Esenyurt` (44) |
    | Ürt·Elitra | 0.7% | 1 | `MELİKGAZİ` (1) |

??? abstract "TELEFONU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 6.4% | 16 | `[12 haneli numara]` (24); `5X***` (6); `[10 haneli numara]` (4); `[11 haneli numara]` (2) |
    | Sip·V1 | 1.9% | 1 | `[10 haneli numara]` (1) |
    | Mezb·V3 | 7.1% | 1 | `.***` (1) |
    | eTic·Adım | 64.9% | 1 | `5X***` (4976) |
    | eTic·DBMob | 22.0% | 120 | `[11 haneli numara]` (248); `5X***` (114) |
    | Ürt·Elitra | 0.7% | 1 | `[11 haneli numara]` (1) |

??? abstract "POSTAKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 7.1% | 1 | `.***` (1) |

??? abstract "UNVAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2658 | `TY*** SU*** DE***` (160); `ST*** GL*** -*** TR***` (68); `Te*** In***` (35); `DS*** IG***` (33); `DS*** CC***` (23); `Se*** Yı***` (19); `Me*** Ka***` (18); `Se*** Öz***` (16) |
    | Rest·Altın | 46.5% | 40 | `EY*** EN*** EN*** YA***` (1); `MA*** MÜ*** Hİ*** Lİ***` (1); `TE*** PL*** AM*** İN***` (1); `MO*** EL*** SA*** VE***` (1); `TA*** Sİ*** HA*** İŞ***` (1); `TR*** GI*** SA*** VE***` (1); `AP*** GR*** TU*** Tİ***` (1); `HA*** NE*** TE*** SA***` (1) |
    | Sip·V1 | 22.2% | 11 | `Os*** Ma***` (2); `SE*** 2***` (1); `SE*** 1***` (1); `FA*** 2***` (1); `FA*** 1***` (1); `Fa*** De***` (1); `Or*** De***` (1); `Sa*** De***` (1) |
    | Mezb·V3 | 64.3% | 6 | `AN*** ŞU***` (2); `ME*** ŞU***` (2); `SA***` (2); `KA*** ME***` (1); `SR*** ha***` (1); `Do*** Ha***` (1) |
    | eTic·Adım | 100.0% | 15 | `Gö*** Kö***` (2488); `Rü*** Su***` (2488); `Em*** Yı***` (2); `Sa*** Ka***` (2); `Se*** Ko*** Er***` (2); `Al*** Sü***` (2); `Re*** Ak***` (2); `Se*** Ko*** Ağ***` (2) |
    | eTic·DBMob | 100.0% | 2605 | `Se*** Ak***` (16); `Se*** Öz***` (16); `Se*** Sa***` (14); `Ra*** Ka***` (14); `Me*** Ka***` (13); `Me*** Gü***` (13); `Ha*** Ka***` (13); `Me*** Yı***` (12) |
    | Ürt·Elitra | 3.4% | 5 | `D***` (1); `FU*** GE*** ÇA***` (1); `ST*** İT*** VE*** İH***` (1); `AT*** HO***` (1); `AK*** CE***` (1) |
    | Ürt·Brango | 89.9% | 97 | `IR*** MA***` (2); `Ni*** LL***` (1); `CO*** KR***` (1); `UN*** TO***` (1); `Pe*** Şa***` (1); `LL*** AN***` (1); `Fr*** Te*** Fo*** pr***` (1); `TU*** CO*** Ir***` (1) |

??? abstract "VERGIDAIRESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 81.9% | 31 | `TC` (4381); `Kurumlar` (2); `Gaziemir` (2); `ŞİŞLİ` (2); `Ortaca` (2); `Silivri` (2); `düziçi` (2); `Şahinbey` (2) |
    | Rest·Altın | 97.7% | 47 | `GEVHER NESİBE VERGİ DAİRESİ MÜD.` (16); `ERCİYES VERGİ DAİRESİ MÜD.` (9); `MİMARSİNAN VERGİ DAİRESİ MÜD.` (7); `ANADOLU KURUMLAR VERGİ DAİRESİ MÜD.` (2); `KÜLTEPE VERGİ DAİRESİ MÜD.` (2); `ÜRGÜP VERGİ DAİRESİ MÜD.` (2); `SELÇUK (KONYA) VERGİ DAİRESİ MÜD.` (2); `ANTALYA KURUMLAR VERGİ DAİRESİ MÜD.` (2) |
    | Sip·V1 | 1.9% | 1 | `GEVHER NESİBE VERGİ DAİRESİ MÜD.` (1) |
    | Mezb·V3 | 7.1% | 1 | `.` (1) |
    | Topt·V8 | 23.1% | 1 | `GEVHER NESİBE VERGİ DAİRESİ MÜD.` (3) |
    | eTic·Adım | 82.5% | 2 | `TC` (18); `Alanya vergı daıresı` (2) |
    | eTic·DBMob | 67.0% | 135 | `TC` (3944); `bartın` (8); `Gökalp` (6); `ULUDAĞ` (4); `SÖKE` (4); `turgutlu` (4); `Yakacık` (4); `Muğla` (3) |
    | Ürt·Elitra | 0.7% | 1 | `MİMARSİNAN` (1) |

??? abstract "VERGINUMARASI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 82.7% | 34 | `[11 hane]` (4403); `[10 haneli numara]` (25) |
    | Rest·Altın | 100.0% | 84 | `[10 hane]` (49); `[11 hane]` (37) |
    | Sip·V1 | 1.9% | 1 | `[11 hane]` (1) |
    | Mezb·V3 | 7.1% | 1 | `.` (1) |
    | Topt·V8 | 23.1% | 3 | `[11 hane]` (3) |
    | eTic·Adım | 99.6% | 2 | `[11 hane]` (4994); `[10 hane]` (2) |
    | eTic·DBMob | 67.1% | 155 | `[11 hane]` (4145); `[10 hane]` (136) |
    | Ürt·Elitra | 0.7% | 1 | `[10 hane]` (1) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5000) |
    | Rest·Altın | 100.0% | 1 | `1` (86) |
    | Sip·V1 | 83.3% | 1 | `1` (45) |
    | Mezb·V3 | 92.9% | 1 | `1` (13) |
    | Topt·V8 | 100.0% | 1 | `1` (13) |
    | eTic·Adım | 100.0% | 1 | `1` (5000) |
    | eTic·DBMob | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 98.6% | 1 | `1` (144) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1) |
    | Ürt·Brango | 98.2% | 1 | `1` (107) |

??? abstract "KapiNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 1.2% | 1 | `51***` (1) |
    | Mezb·V3 | 7.1% | 1 | `..***` (1) |

??? abstract "BinaNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 7.1% | 1 | `.***` (1) |

??? abstract "EFaturaPK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.5% | 2498 | `***@***` (5000) |
    | eTic·Adım | 100.0% | 14 | `***@***` (5000) |
    | eTic·DBMob | 52.9% | 2494 | `***@***` (5000) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 594.823 | 2026-10-20 07:34:54 |
| Rest·Altın | restoran | 86 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 54 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 14 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 13 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 300.866 | 2026-10-17 12:37:49 |
| eTic·DBMob | eticaret | 239.282 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 146 | 2026-01-05 08:10:45 |
| Ürt·Zelmira | uretim | 1 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 109 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ADRES.md`</small>
