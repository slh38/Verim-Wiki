# CEKBORDRODT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Çek bordrosu satırı — bordrodaki her çek için bir satır (çek bilgisi, devir hesabı: cari/banka/kasa, CanDelete). Insert trigger'ı CEKKART'ı açar/günceller ve tahsil/ödeme türlerinde kasa/banka kaydı yazar; silinince çek önceki durumuna döner. V21 468, V8 1.635.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CekBordroDT_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 2 | `CekBordro_FID` | int | ✓ | → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_ | 30.3 |  | **100.0** |  | **100.0** | 33.8 | **98.7** |  | **81.1** | 15.3 | 42.8 |
| 3 | `CEKNO` | varchar(10) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **99.9** | **100.0** |  | **99.7** | **88.3** | **99.4** |
| 4 | `ISLEMTARIHI` | datetime | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 5 | `TARIH` | datetime | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **99.4** |
| 6 | `OZELKOD` | varchar(20) | ✓ |  | · |  | · |  | · | · | · |  | 0.9 | · | · |
| 7 | `DURUMKODU` | varchar(25) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 8 | `DURUMU` | varchar(20) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 9 | `HESAPADI` | varchar(75) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 10 | `ODEMEYERI` | varchar(20) | ✓ |  | · |  | · |  | · | · | 14.1 |  | **82.0** | · | 43.1 |
| 11 | `TUTARI` | decimal(18,6) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **99.4** |
| 12 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **99.4** |
| 13 | `FISNO` | varchar(20) | ✓ |  | 30.3 |  | **100.0** |  | **100.0** | 33.8 | **98.7** |  | **81.1** | 15.3 | 42.8 |
| 14 | `FISTURU` | varchar(30) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 15 | `DVRHESAPKODU` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **98.7** |  | **100.0** | **97.6** | **99.6** |
| 16 | `DVRHESAPADI` | varchar(75) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **98.7** |  | **100.0** | **97.6** | **99.6** |
| 17 | `DEVIRYERI` | varchar(30) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 18 | `CekKart_FID` | int | ✓ | → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_ | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 19 | `CEKHRKNO` | int | ✓ |  | · |  | · |  | · | · | · |  | · | · | 0.6 |
| 20 | `DevirCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · |  | · | · | · |
| 21 | `DevirBankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · |  | · | · | · |
| 22 | `DevirKasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · |  | · | · | · |
| 23 | `CanDelete` | bit | ✓ |  | 30.3 |  | **100.0** |  | **100.0** | 19.6 | **60.3** |  | 41.4 | 9.4 | 23.0 |
| 24 | `DevirKart_FID` | int | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **98.7** |  | **100.0** | 37.5 | **99.6** |
| 25 | `IslemKodu` | varchar(25) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **99.4** |
| 26 | `SERINO` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **99.6** | **99.4** |
| 27 | `TLTUTARI` | decimal(18,6) | ✓ |  | 30.3 |  | **100.0** |  | **100.0** | 33.8 | **100.0** |  | **82.0** | 15.3 | 43.1 |
| 28 | `TURKODU` | varchar(25) | ✓ |  | 30.3 |  | **100.0** |  | **100.0** | 33.8 | **100.0** |  | **82.0** | 15.3 | 43.1 |

## İlişkiler

**Tanımlı foreign key'ler:**

- `CekBordro_FID` → [CEKBORDRO](../tablolar/CEKBORDRO.md).`CekBordro_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `CekBordro_FID` → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_
- `CekKart_FID` → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_
- `DevirCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `DevirBankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_
- `DevirKasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `DevirKart_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (4):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`CekBordroDT_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`CekBordroDT_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`CekBordroDT_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`CekBordroDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CEKBORDRODT"] -->|CekBordro_FID| n1["CEKBORDRO"]
    n0["CEKBORDRODT"] -->|CekKart_FID| n2["CEKKART"]
    n0["CEKBORDRODT"] -->|DevirCariKart_FID| n3["CARIKART"]
    n0["CEKBORDRODT"] -->|DevirBankaKart_FID| n4["BANKAKART"]
    n0["CEKBORDRODT"] -->|DevirKasaKart_FID| n5["KASAKART"]
    n6["BANKAISLEM"] -->|CekBordroDT_FID| n0["CEKBORDRODT"]
    n7["BANKAISLEM_DEL"] -->|CekBordroDT_FID| n0["CEKBORDRODT"]
    n8["KASAISLEM"] -->|CekBordroDT_FID| n0["CEKBORDRODT"]
    n9["KASAISLEM_DEL"] -->|CekBordroDT_FID| n0["CEKBORDRODT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_CEKBORDRODT_After_Delete](../triggerlar/TGR_CEKBORDRODT_After_Delete.md) | DELETE |  |
| [TGR_CEKBORDRODT_After_Insert](../triggerlar/TGR_CEKBORDRODT_After_Insert.md) | INSERT |  |
| [TGR_CEKBORDRODT_After_Update](../triggerlar/TGR_CEKBORDRODT_After_Update.md) | UPDATE |  |
| [TGR_CekBordroDT_InsteadOf_Delete](../triggerlar/TGR_CekBordroDT_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (9):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_CEKBORDRODT_After_Delete](../triggerlar/TGR_CEKBORDRODT_After_Delete.md), [TGR_CEKBORDRODT_After_Insert](../triggerlar/TGR_CEKBORDRODT_After_Insert.md), [TGR_CekBordroDT_InsteadOf_Delete](../triggerlar/TGR_CekBordroDT_InsteadOf_Delete.md), [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md)

**Okuyanlar (5):** [SP$BakimCekDevirDurumlariniYazTOPLU](../prosedurler/SP$BakimCekDevirDurumlariniYazTOPLU.md), [SP$SilmiCekBordro](../prosedurler/SP$SilmiCekBordro.md), [TGR_CEKBORDRODT_After_Update](../triggerlar/TGR_CEKBORDRODT_After_Update.md), [View_CekBordroDT](../viewler/View_CekBordroDT.md), [__KasaKartSil](../prosedurler/__KasaKartSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_CEKBORDRODT | CLUSTERED | ✓ | ✓ | CekBordroDT_ID |  |
| PK_CEKBORDRODT_CekBordro_FID | NONCLUSTERED |  |  | CekBordro_FID |  |
| primary key | NONCLUSTERED |  | ✓ | CekBordroDT_ID |  |
| PK__CKBRDDTY__8A62CFB347DBAE45 | CLUSTERED | ✓ | ✓ | CekBordroDT_ID |  |
| PK__CEKBORDRODT | CLUSTERED | ✓ | ✓ | CekBordroDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CekBordroDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 469 | min `1` · max `469` |
    | Sip·V1 | 100.0% | 1 | min `17319` · max `17319` |
    | Mezb·V3 | 100.0% | 15 | min `1` · max `15` |
    | Topt·V8 | 100.0% | 1635 | min `1` · max `4703` |
    | eTic·Adım | 100.0% | 78 | min `1` · max `81` |
    | Ürt·Elitra | 100.0% | 333 | min `1` · max `356` |
    | Ürt·Zelmira | 100.0% | 805 | min `1` · max `816` |
    | Ürt·Brango | 100.0% | 1047 | min `1` · max `1247` |

??? abstract "CekBordro_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.3% | 79 | min `0` · max `79` |
    | Sip·V1 | 100.0% | 1 | min `2373` · max `2373` |
    | Mezb·V3 | 100.0% | 15 | min `1` · max `15` |
    | Topt·V8 | 33.8% | 278 | min `0` · max `3294` |
    | eTic·Adım | 98.7% | 75 | min `0` · max `78` |
    | Ürt·Elitra | 81.1% | 128 | min `0` · max `139` |
    | Ürt·Zelmira | 15.3% | 52 | min `0` · max `56` |
    | Ürt·Brango | 42.8% | 216 | min `0` · max `238` |

??? abstract "CEKNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 467 | `[7 hane]` (449); `z[7 hane]` (4); `Z[7 hane]` (2); `40766` (1); `40765` (1); `40764` (1); `40763` (1); `40762` (1) |
    | Sip·V1 | 100.0% | 1 | `TT51542` (1) |
    | Mezb·V3 | 100.0% | 15 | `[7 hane]` (14); `66186` (1) |
    | Topt·V8 | 99.9% | 1391 | `[7 hane]` (1511); `[8 hane]` (35); `Z[7 hane]` (8); `48920` (2); `96269` (2); `882727` (2); `30599` (2); `001204` (2) |
    | eTic·Adım | 100.0% | 46 | `[7 hane]` (45); `252834` (3); `334027` (2); `253678` (2); `331296` (2); `356834` (2); `253669` (2); `34755` (2) |
    | Ürt·Elitra | 99.7% | 186 | `[7 hane]` (239); `H3-[7 hane]` (24); `Z[7 hane]` (24); `H1-[7 hane]` (14); `H4-[7 hane]` (4); `1/9` (3); `1/8` (3); `1/7` (3) |
    | Ürt·Zelmira | 88.3% | 638 | `[7 hane]` (620); `MS039` (12); `MS036` (8); `MS033` (7); `MS027` (5); `Z[7 hane]` (4); `MS034` (4); `MS030` (4) |
    | Ürt·Brango | 99.4% | 790 | `[7 hane]` (976); `[8 hane]` (32); `029551` (4); `10` (4); `1` (3); `[7 hane].` (3); `103608` (2); `Z[7 hane]` (2) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 62 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-06-16T00:00:00` · max `2026-06-16T00:00:00` |
    | Mezb·V3 | 100.0% | 11 | min `2026-01-02T00:00:00` · max `2026-02-22T00:00:00` |
    | Topt·V8 | 100.0% | 154 | min `2024-01-02T00:00:00` · max `2024-12-30T00:00:00` |
    | eTic·Adım | 100.0% | 34 | min `2026-01-13T00:00:00` · max `2026-11-04T00:00:00` |
    | Ürt·Elitra | 100.0% | 67 | min `2025-11-19T00:00:00` · max `2026-11-12T00:00:00` |
    | Ürt·Zelmira | 100.0% | 37 | min `2026-01-01T00:00:00` · max `2026-11-12T00:00:00` |
    | Ürt·Brango | 100.0% | 113 | min `2025-12-31T00:00:00` · max `2026-11-10T00:00:00` |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 114 | min `2023-11-30T00:00:00` · max `2027-09-30T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-07-24T00:00:00` · max `2026-07-24T00:00:00` |
    | Mezb·V3 | 100.0% | 12 | min `2026-02-20T00:00:00` · max `2026-07-03T00:00:00` |
    | Topt·V8 | 100.0% | 612 | min `2020-04-10T00:00:00` · max `2025-11-23T00:00:00` |
    | eTic·Adım | 100.0% | 33 | min `2025-06-30T00:00:00` · max `2029-10-30T00:00:00` |
    | Ürt·Elitra | 100.0% | 58 | min `2018-04-27T00:00:00` · max `2027-07-31T00:00:00` |
    | Ürt·Zelmira | 100.0% | 300 | min `2019-05-30T00:00:00` · max `2027-07-05T00:00:00` |
    | Ürt·Brango | 99.4% | 276 | min `2022-07-05T00:00:00` · max `2027-09-30T00:00:00` |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.9% | 1 | `1` (3) |

??? abstract "DURUMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `KendiCekimiz` (469) |
    | Sip·V1 | 100.0% | 1 | `Portfoyde` (1) |
    | Mezb·V3 | 100.0% | 1 | `Portfoyde` (15) |
    | Topt·V8 | 100.0% | 5 | `CiroEdildi` (1199); `Portfoyde` (234); `KendiCekimiz` (185); `Tahsilde` (13); `IadeVerildi` (4) |
    | eTic·Adım | 100.0% | 2 | `Portfoyde` (47); `CiroEdildi` (31) |
    | Ürt·Elitra | 100.0% | 7 | `CiroEdildi` (159); `Portfoyde` (132); `Tahsilde` (18); `TahsilEdildi` (13); `KendiCekimiz` (6); `Odendi` (4); `KendiSenedimiz` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `CiroEdildi` (593); `Portfoyde` (116); `KendiCekimiz` (96) |
    | Ürt·Brango | 100.0% | 10 | `CiroEdildi` (659); `Portfoyde` (173); `KendiCekimiz` (76); `Tahsilde` (46); `Odendi` (42); `TahsilEdildi` (27); `Teminatta` (11); `Bankada` (7) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 62 | `VA*** BA***` (68); `GN*** EL*** DI*** Tİ***` (33); `YA*** KR***` (25); `VE*** DI*** Tİ*** A.***` (24); `Sp*** Ay*** Sa*** ve***` (20); `MA*** TE*** Tİ*** LT***` (20); `SE*** İT*** İH*** VE***` (19); `MA*** KO*** BE*** TE***` (18) |
    | Sip·V1 | 100.0% | 1 | `AB*** DT*** MO*** İN***` (1) |
    | Mezb·V3 | 100.0% | 9 | `NE*** ÖZ***` (4); `SU*** KO***` (2); `MU*** ÖN***` (2); `KA*** ER***` (2); `AH*** AÇ*** ET***` (1); `ER*** KE***` (1); `VE*** TO***` (1); `GÜ*** GR*** LT***` (1) |
    | Topt·V8 | 100.0% | 138 | `EN*** AM*** GI*** İN***` (128); `YA*** YA*** VE*** YO***` (99); `Kİ*** MO*** AN*** Şİ***` (93); `AS*** YA*** EV*** TE***` (62); `ME*** ME*** EN*** A.***` (58); `ÖZ*** EV*** EŞ*** PA***` (52); `SA*** AM*** SA***` (44); `ÖM*** ÇA***` (43) |
    | eTic·Adım | 100.0% | 15 | `ÖZ*** MO*** TE*** HI***` (14); `HS*** MO*** ES***` (9); `İB*** DE*** TL*** HE***` (8); `TA*** MO*** VE*** ÇO***` (8); `CE*** YA*** KO*** KA***` (8); `PA*** GE*** OD*** MO***` (8); `TA*** BO*** VE*** BE***` (6); `KA*** DA*** SA*** ŞT***` (4) |
    | Ürt·Elitra | 100.0% | 55 | `TÜ*** ŞE*** MO*** DA***` (41); `BA*** MO*** İN*** TA***` (26); `PE*** KI*** HO*** MO***` (22); `ÇI*** MO*** İM*** BE***` (19); `ÖZ*** BA*** HA*** MO***` (19); `KA*** MO***` (15); `ÖĞ*** HA*** MO*** PA***` (14); `GA*** GÖ*** DA*** TÜ***` (14) |
    | Ürt·Zelmira | 100.0% | 99 | `KA*** MO*** VE*** ZÜ***` (107); `Sİ*** DT*** LT***` (58); `GÜ*** BE*** /*** ME***` (49); `LA*** OR*** A.***` (39); `ZA*** TE*** İN*** TA***` (36); `RA*** MO*** ÇO*** GE***` (27); `AK*** MO***` (27); `PE*** Tİ***` (23) |
    | Ürt·Brango | 100.0% | 147 | `TA*** AH*** VE*** ÇE***` (136); `MU*** ÇE*** KA*** YE***` (88); `ÖZ*** ÇE*** KA*** SA***` (52); `BR*** ÇE*** KA*** SA***` (48); `MY*** ÖZ*** ME*** ÇE***` (37); `BR*** ÇE*** KA*** LT***` (28); `CA*** ER*** YA***` (24); `BU*** ÇE*** KA*** /***` (23) |

??? abstract "ODEMEYERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 14.1% | 4 | `KAYSERİ` (6); `ELAZIG` (2); `ANKARA` (2); `kayseri` (1) |
    | Ürt·Elitra | 82.0% | 26 | `TÜRKELİ` (39); `KAYSERİ` (35); `YOZGAT` (26); `ADANA` (23); `ANKARA` (18); `OSMANİYE` (17); `ÇANKIRI` (16); `KIRIKKALE` (14) |
    | Ürt·Brango | 43.1% | 35 | `KAYSERİ` (110); `GAZİANTEP` (86); `İSTANBUL` (56); `ANKARA` (41); `İZMİT` (30); `FATSA-ORDU` (16); `YOZGAT` (12); `DİYARBAKIR` (11) |

??? abstract "TUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 89 | `250000` (55); `150000` (44); `200000` (42); `100000` (41); `300000` (40); `175000` (18); `125000` (16); `50000` (13) |
    | Sip·V1 | 100.0% | 1 | `1000` (1) |
    | Mezb·V3 | 100.0% | 10 | `100000` (3); `250000` (2); `125000` (2); `1000000` (2); `90000` (1); `300000` (1); `49600` (1); `500000` (1) |
    | Topt·V8 | 100.0% | 591 | `100000` (79); `50000` (71); `30000` (47); `150000` (46); `200000` (40); `40000` (38); `20000` (37); `250000` (35) |
    | eTic·Adım | 100.0% | 16 | `150000` (19); `100000` (16); `200000` (10); `18000` (8); `160000` (6); `230000` (2); `20000` (2); `127221` (2) |
    | Ürt·Elitra | 100.0% | 48 | `500000` (48); `300000` (47); `200000` (41); `150000` (33); `250000` (27); `100000` (25); `240000` (10); `600000` (10) |
    | Ürt·Zelmira | 100.0% | 164 | `10000` (87); `50000` (59); `100000` (54); `15000` (48); `20000` (46); `25000` (46); `30000` (36); `300000` (33) |
    | Ürt·Brango | 99.4% | 215 | `500000` (53); `100000` (43); `250000` (42); `1500000` (36); `1000000` (35); `200000` (35); `300000` (32); `2000000` (26) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (469) |
    | Sip·V1 | 100.0% | 1 | `TL` (1) |
    | Mezb·V3 | 100.0% | 1 | `TL` (15) |
    | Topt·V8 | 100.0% | 1 | `TL` (1635) |
    | eTic·Adım | 100.0% | 1 | `TL` (78) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (333) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (805) |
    | Ürt·Brango | 99.4% | 1 | `TL` (1041) |

??? abstract "FISNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.3% | 79 | `00068` (6); `00073` (5); `00056` (5); `00069` (4); `00041` (4); `00039` (4); `00036` (4); `00077` (3) |
    | Sip·V1 | 100.0% | 1 | `00001` (1) |
    | Mezb·V3 | 100.0% | 15 | `00015` (1); `00014` (1); `00013` (1); `00012` (1); `00011` (1); `00010` (1); `00009` (1); `00008` (1) |
    | Topt·V8 | 33.8% | 181 | `00062` (17); `00011` (17); `00072` (13); `00025` (13); `00002` (12); `00044` (11); `00067` (10); `00091` (9) |
    | eTic·Adım | 98.7% | 36 | `FİS[7 hane]/00013` (4); `FİS[7 hane]/00010` (3); `FİS[7 hane]/00009` (3); `FİS[7 hane]/00008` (3); `FİS[7 hane]/00007` (3); `FİS[7 hane]/00006` (3); `FİS[7 hane]/00005` (3); `FİS[7 hane]/00004` (3) |
    | Ürt·Elitra | 81.1% | 66 | `ELT-013-00/00027` (12); `ELT-013-00/00002` (12); `ELT-013-00/00001` (12); `ELT-013-00/00041` (9); `ELT-013-00/00029` (8); `ELT-013-00/00038` (7); `ELT-013-00/00005` (7); `ELT-013-000/00014` (7) |
    | Ürt·Zelmira | 15.3% | 23 | `00003` (12); `00001` (12); `00004` (11); `00007` (11); `00005` (11); `00017` (8); `00010` (7); `00016` (6) |
    | Ürt·Brango | 42.8% | 101 | `FİS[7 hane]/00010` (37); `FİS[7 hane]/00014` (32); `FİS[7 hane]/00003` (15); `FİS[7 hane]/00002` (15); `FİS[7 hane]/00013` (14); `FİS[7 hane]/00001` (14); `FİS[7 hane]/00015` (12); `FİS[7 hane]/00017` (11) |

??? abstract "DVRHESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 69 | `320.00019` (44); `240` (32); `320.00007` (31); `320.00002` (25); `320.00045` (24); `320.00135` (19); `320.00072` (18); `320.00091` (16) |
    | Sip·V1 | 100.0% | 1 | `120.38.054` (1) |
    | Mezb·V3 | 100.0% | 9 | `AS00010` (4); `AS00052` (2); `AS00536` (2); `AS00036` (2); `AS00050` (1); `AS00099` (1); `AS00181` (1); `AS00176` (1) |
    | Topt·V8 | 100.0% | 100 | `058` (643); `601` (139); `353` (82); `004` (81); `665` (68); `627` (53); `158` (38); `332` (26) |
    | eTic·Adım | 98.7% | 25 | `320.38.1231` (13); `120.38.41` (9); `120.38.1007` (7); `320.05.38` (5); `120.38.294` (4); `120.38.195` (4); `120.38.104` (4); `320.037.90` (3) |
    | Ürt·Elitra | 100.0% | 59 | `320.38.193` (27); `320.38.122` (25); `1-5004` (21); `320.38.07` (21); `120.57.002` (16); `120.66.213` (13); `320.16.149` (11); `320.38.403` (10) |
    | Ürt·Zelmira | 97.6% | 71 | `320.01.001` (146); `320.01.010` (106); `320.01.017` (51); `120.13.003` (46); `320.01.028` (37); `320.01.003` (36); `320.01.045` (32); `320.01.068` (30) |
    | Ürt·Brango | 99.6% | 127 | `320.04.001` (286); `102.02.01` (48); `102.01.01` (48); `320.01.185` (47); `320.01.219` (38); `320.01.003` (32); `120.01.00059` (31); `320.03.001` (20) |

??? abstract "DVRHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 72 | `GN*** EL*** DI*** Tİ***` (44); `VE*** DI*** Tİ*** A.***` (32); `MA*** KO*** BE*** TE***` (25); `MA*** TE*** Tİ*** LT***` (24); `SE*** İT*** İH*** VE***` (22); `ZE*** MO*** İÇ*** VE***` (19); `EG*** İT*** PA*** GI***` (19); `Sp*** Ay*** Sa*** ve***` (18) |
    | Sip·V1 | 100.0% | 1 | `AB*** DT*** MO*** İN***` (1) |
    | Mezb·V3 | 100.0% | 9 | `NE*** ÖZ***` (4); `SU*** KO***` (2); `MU*** ÖN***` (2); `KA*** ER***` (2); `AH*** AÇ*** ET***` (1); `ER*** KE***` (1); `VE*** TO***` (1); `GÜ*** GR*** LT***` (1) |
    | Topt·V8 | 100.0% | 104 | `KM*** KA*** KA*** SA***` (643); `Zİ*** BA***` (139); `BU*** KA*** SA*** Tİ***` (82); `Sİ*** KA*** SA*** VE***` (81); `YA*** AM*** KA*** BO***` (68); `HA***` (53); `SA*** BO*** AM*** KA***` (38); `EN*** AM*** GI*** İN***` (26) |
    | eTic·Adım | 98.7% | 27 | `FE*** EL*** EN*** MO***` (12); `HS*** MO*** ES***` (9); `ÖZ*** MO*** TE*** HI***` (7); `İB*** DE*** TL*** HE***` (5); `TA*** MO*** VE*** ÇO***` (4); `PA*** GE*** OD*** MO***` (4); `CE*** YA*** KO*** KA***` (4); `YA*** MA*** TE*** SA***` (3) |
    | Ürt·Elitra | 100.0% | 59 | `ŞA*** BE*** İS***` (27); `Çö*** Ma*** Sa*** Ti***` (25); `MU*** ÇA*** TL*** RE***` (21); `FE*** EL*** EN*** MO***` (21); `TÜ*** ŞE*** MO*** DA***` (16); `BA*** MO*** İN*** TA***` (13); `BY*** TE*** İN*** İT***` (11); `Zİ*** G.***` (10) |
    | Ürt·Zelmira | 97.6% | 73 | `LA*** OR*** ÜR***` (79); `TU*** YA*** Sİ*** LT***` (64); `HA*** AM*** ME***` (55); `PE*** AM*** KA*** OL***` (51); `AL*** MO*** MA***` (51); `KA*** MO*** VE*** ZÜ***` (46); `LA*** OR*** A.***` (39); `GÜ*** HI*** GÜ***` (36) |
    | Ürt·Brango | 99.6% | 127 | `TA*** AH*** VE*** ÇE***` (258); `TL*** HE***` (101); `ZI*** ME*** AŞ*** TL***` (79); `ZI*** ME*** AŞ*** SA***` (38); `MU*** ÇE*** KA*** YE***` (32); `TA*** AH*** SA*** VE***` (28); `SM*** ME*** PL*** İN***` (21); `ÖZ*** BO*** HI*** İN***` (20) |

??? abstract "CekKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 469 | min `37921` · max `38506` |
    | Sip·V1 | 100.0% | 1 | min `16866` · max `16866` |
    | Mezb·V3 | 100.0% | 15 | min `1` · max `15` |
    | Topt·V8 | 100.0% | 1397 | min `2` · max `25427` |
    | eTic·Adım | 100.0% | 47 | min `1` · max `49` |
    | Ürt·Elitra | 100.0% | 187 | min `354` · max `4147` |
    | Ürt·Zelmira | 100.0% | 758 | min `1` · max `1782` |
    | Ürt·Brango | 100.0% | 796 | min `1` · max `3446` |

??? abstract "CEKHRKNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 0.6% | 2 | `1` (4); `2` (2) |

??? abstract "CanDelete"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.3% | 1 | `1` (142) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (15) |
    | Topt·V8 | 19.6% | 1 | `1` (321) |
    | eTic·Adım | 60.3% | 1 | `1` (47) |
    | Ürt·Elitra | 41.4% | 1 | `1` (138) |
    | Ürt·Zelmira | 9.4% | 1 | `1` (76) |
    | Ürt·Brango | 23.0% | 1 | `1` (241) |

??? abstract "DevirKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 66 | min `2` · max `832600` |
    | Sip·V1 | 100.0% | 1 | min `1641` · max `1641` |
    | Mezb·V3 | 100.0% | 9 | min `17` · max `2544` |
    | Topt·V8 | 100.0% | 98 | min `1` · max `14843` |
    | eTic·Adım | 98.7% | 25 | min `4348` · max `5034` |
    | Ürt·Elitra | 100.0% | 58 | min `5` · max `13821` |
    | Ürt·Zelmira | 37.5% | 35 | min `13` · max `3660` |
    | Ürt·Brango | 99.6% | 121 | min `1` · max `3890` |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `CK_Devir` (327); `CK_CekCikisCH` (142) |
    | Sip·V1 | 100.0% | 1 | `CK_CekGiris` (1) |
    | Mezb·V3 | 100.0% | 1 | `CK_CekGiris` (15) |
    | Topt·V8 | 100.0% | 6 | `CK_Devir` (1082); `CK_CekCikisCH` (313); `CK_CekGiris` (225); `CK_IadeAlinanCek` (6); `CK_CekCikisBT` (5); `CK_IadeVerilenCek` (4) |
    | eTic·Adım | 100.0% | 4 | `CK_CekGiris` (36); `CK_CekCikisCH` (31); `CK_SenetGiris` (10); `CK_Devir` (1) |
    | Ürt·Elitra | 100.0% | 9 | `CK_CekGiris` (119); `CK_CekCikisCH` (113); `CK_Devir` (63); `CK_CekCikisBT` (11); `CK_CekTahsilBanka` (8); `CK_SenetTahsilBanka` (5); `CK_SenetCikisBT` (5); `CK_SenetGiris` (5) |
    | Ürt·Zelmira | 100.0% | 5 | `CK_Devir` (682); `CK_CekCikisCH` (47); `CK_CekGiris` (37); `CK_SenetGiris` (27); `CK_SenetCikisCH` (12) |
    | Ürt·Brango | 99.4% | 14 | `CK_Devir` (593); `CK_CekCikisCH` (166); `CK_CekGiris` (154); `CK_CekOdemeBanka` (42); `CK_CekCikisBT` (37); `CK_CekTahsilBanka` (27); `CK_IadeAlinanCek` (8); `CK_IadeVerilenCek` (5) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 344 | `1000` (70); `1001` (34); `1002` (16); `1003` (7); `1004` (3); `1005` (1); `999` (1); `998` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 10 | `10` (6); `9` (1); `8` (1); `7` (1); `6` (1); `5` (1); `4` (1); `3` (1) |
    | Topt·V8 | 100.0% | 322 | `10` (700); `Z[7 hane]` (609); `11` (190); `12` (70); `13` (27); `14` (13); `17` (3); `16` (3) |
    | eTic·Adım | 100.0% | 10 | `10` (51); `3` (4); `9` (3); `8` (3); `7` (3); `6` (3); `5` (3); `4` (3) |
    | Ürt·Elitra | 100.0% | 186 | `10` (3); `ELT-013-000/01614` (3); `ELT-013-000/01604` (3); `9` (3); `ELT-013-000/01599` (3); `ELT-013-000/01613` (3); `ELT-013-000/01608` (3); `ELT-013-000/01618` (3) |
    | Ürt·Zelmira | 99.6% | 17 | `10` (639); `11` (72); `12` (30); `13` (17); `14` (10); `15` (10); `16` (3); `9` (3) |
    | Ürt·Brango | 99.4% | 791 | `[7 hane]` (992); `[8 hane]` (25); `009718` (4); `11` (4); `103608` (2); `Z[7 hane]` (2); `[7 hane]Z[7 hane]` (2); `003224` (1) |

??? abstract "TLTUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.3% | 35 | `250000` (24); `300000` (22); `200000` (15); `150000` (12); `100000` (8); `175000` (7); `290000` (5); `500000` (5) |
    | Sip·V1 | 100.0% | 1 | `1000` (1) |
    | Mezb·V3 | 100.0% | 10 | `100000` (3); `250000` (2); `125000` (2); `1000000` (2); `90000` (1); `300000` (1); `49600` (1); `500000` (1) |
    | Topt·V8 | 33.8% | 156 | `200000` (27); `100000` (24); `250000` (23); `150000` (20); `50000` (17); `400000` (14); `300000` (13); `80000` (11) |
    | eTic·Adım | 100.0% | 16 | `150000` (19); `100000` (16); `200000` (10); `18000` (8); `160000` (6); `230000` (2); `20000` (2); `127221` (2) |
    | Ürt·Elitra | 82.0% | 32 | `500000` (45); `300000` (38); `200000` (37); `150000` (31); `250000` (22); `240000` (10); `100000` (10); `600000` (10) |
    | Ürt·Zelmira | 15.3% | 22 | `50000` (28); `300000` (22); `100000` (14); `125000` (13); `250000` (8); `400000` (7); `200000` (4); `80000` (2) |
    | Ürt·Brango | 43.1% | 82 | `1000000` (31); `1500000` (29); `500000` (29); `5000000` (19); `3250000` (17); `337000` (16); `5625990` (15); `4764655` (13) |

??? abstract "TURKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.3% | 1 | `CK_KendiCekimiz` (142) |
    | Sip·V1 | 100.0% | 1 | `CK_MusteriCeki` (1) |
    | Mezb·V3 | 100.0% | 1 | `CK_MusteriCeki` (15) |
    | Topt·V8 | 33.8% | 2 | `CK_MusteriCeki` (463); `CK_KendiCekimiz` (90) |
    | eTic·Adım | 100.0% | 2 | `CK_MusteriCeki` (68); `CK_MusteriSenedi` (10) |
    | Ürt·Elitra | 82.0% | 3 | `CK_MusteriCeki` (251); `CK_MusteriSenedi` (15); `CK_KendiCekimiz` (7) |
    | Ürt·Zelmira | 15.3% | 3 | `CK_MusteriCeki` (72); `CK_MusteriSenedi` (39); `CK_KendiCekimiz` (12) |
    | Ürt·Brango | 43.1% | 3 | `CK_MusteriCeki` (355); `CK_KendiCekimiz` (94); `CK_MusteriSenedi` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 469 | 2026-10-20 07:36:16 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:35 |
| Sip·V1 | siparis | 1 | 2026-10-13 12:29:09 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:00 |
| Mezb·V3 | mezbaha | 15 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 1.635 | 2026-10-13 12:32:39 |
| eTic·Adım | eticaret | 78 | 2026-10-17 12:38:27 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:52:21 |
| Ürt·Elitra | uretim | 333 | 2026-09-22 10:06:53 |
| Ürt·Zelmira | uretim | 805 | 2026-03-30 09:30:36 |
| Ürt·Brango | uretim | 1.047 | 2026-11-11 10:37:18 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CEKBORDRODT.md`</small>
