# TAKSITPLANI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Taksitli satış/alış planı başlığı (anapara, taksit sayısı, ilk taksit tarihi, kalan). V21'de 4 kayıt (2021, pazar yeri siparişine bağlı 'Taksitli Satış'; HESAPKODU 'HB…', 'TRD…').

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TaksitPlani_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 2 | `HESAPKODU` | varchar(30) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 3 | `ANAPARA` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 4 | `PESINAT` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 5 | `DEVREDENTAHSIL` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 6 | `DEVREDENODEME` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 7 | `AYLIKFAIZ` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 8 | `TAKSITTUTARI` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 9 | `FAIZTUTARI` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 10 | `TOPLAMTUTAR` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 11 | `TOPLAMODENEN` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 12 | `KALAN` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 13 | `CARIDOVIZI` | varchar(5) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 14 | `ISLEMDOVIZI` | varchar(5) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 15 | `SERINO` | varchar(20) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 16 | `TARIH` | datetime | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 17 | `VADESI` | datetime | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 18 | `ISLEMTIPI` | varchar(25) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 19 | `BELGENO` | varchar(10) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 20 | `OZELKOD` | varchar(20) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 21 | `ACIKLAMA` | varchar(100) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 22 | `BORC` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 23 | `ALACAK` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 24 | `DOVIZBORC` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 25 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 26 | `TLBORC` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 27 | `TLALACAK` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 28 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | · |  |  |  |  |  |  |  |  |  |  |
| 29 | `TOPLAMTAHSILAT` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 30 | `KasaIslem_FID` | int | ✓ | → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_ | · |  |  |  |  |  |  |  |  |  |  |
| 31 | `TAKSITSAYISI` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 32 | `ODEMEGUNU` | int | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 33 | `KasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | · |  |  |  |  |  |  |  |  |  |  |
| 34 | `KASAKODU` | varchar(20) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 35 | `KASAADI` | varchar(50) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 36 | `ILKTAKSITTARIHI` | datetime | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 37 | `CARIKURU` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 38 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 39 | `HESAPADI` | varchar(75) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 40 | `ISLEMKODU` | varchar(25) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 41 | `DONEMNO` | varchar(10) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 42 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 43 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  |  |  |  |  |  |  |  |
| 44 | `KALAN_BORC` hesaplanan | decimal(20,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 45 | `KALAN_ALACAK` hesaplanan | decimal(20,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 46 | `ONAY` | varchar(1) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 47 | `BakiyeBorc` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 48 | `BakiyeAlacak` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 49 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | · |  |  |  |  |  |  |  |  |  |  |
| 50 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | · |  |  |  |  |  |  |  |  |  |  |
| 51 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · |  |  |  |  |  |  |  |  |  |  |
| 52 | `SAAT` | time | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 53 | `Upt_Flg` | smallint | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 54 | `Muhasebe` | varchar(2) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 55 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `KasaIslem_FID` → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_
- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (6):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`TaksitPlani_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`TaksitPlani_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`TaksitPlani_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`TaksitPlani_FID`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md).`TaksitPlani_FID`
- [TAKSITPLANIDT_DEL](../tablolar/TAKSITPLANIDT_DEL.md).`TaksitPlani_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["TAKSITPLANI"] -->|Fatura_FID| n1["FATURA"]
    n0["TAKSITPLANI"] -->|KasaIslem_FID| n2["KASAISLEM"]
    n0["TAKSITPLANI"] -->|KasaKart_FID| n3["KASAKART"]
    n0["TAKSITPLANI"] -->|CariKart_FID| n4["CARIKART"]
    n0["TAKSITPLANI"] -->|OzelKod_FID| n5["OZELLIST"]
    n0["TAKSITPLANI"] -->|Plasiyer_FID| n6["PLASIYER"]
    n0["TAKSITPLANI"] -->|Sube_FID| n7["SUBE"]
    n0["TAKSITPLANI"] -->|VFDekontisl_FID| n8["DEKONTISL"]
    n0["TAKSITPLANI"] -->|Siparis_FID| n9["SIPARIS"]
    n10["BANKAISLEM"] -->|TaksitPlani_FID| n0["TAKSITPLANI"]
    n2["KASAISLEM"] -->|TaksitPlani_FID| n0["TAKSITPLANI"]
    n11["KASAISLEM_DEL"] -->|TaksitPlani_FID| n0["TAKSITPLANI"]
    n12["POSTAHSIL"] -->|TaksitPlani_FID| n0["TAKSITPLANI"]
    n13["TAKSITPLANIDT"] -->|TaksitPlani_FID| n0["TAKSITPLANI"]
    n14["TAKSITPLANIDT_DEL"] -->|TaksitPlani_FID| n0["TAKSITPLANI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_TaksitPlani_After_Delete](../triggerlar/TGR_TaksitPlani_After_Delete.md) | DELETE |  |
| [TGR_TAKSITPLANI_After_Insert](../triggerlar/TGR_TAKSITPLANI_After_Insert.md) | INSERT |  |
| [TGR_TAKSITPLANI_After_Update](../triggerlar/TGR_TAKSITPLANI_After_Update.md) | UPDATE |  |
| [TGR_TaksitPlani_InsteadOf_Delete](../triggerlar/TGR_TaksitPlani_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (7):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [TGR_TaksitPlaniDT_After_Update](../triggerlar/TGR_TaksitPlaniDT_After_Update.md), [TGR_TAKSITPLANI_After_Update](../triggerlar/TGR_TAKSITPLANI_After_Update.md), [TGR_TaksitPlani_InsteadOf_Delete](../triggerlar/TGR_TaksitPlani_InsteadOf_Delete.md)

**Okuyanlar (15):** [CARIEXTR](../viewler/CARIEXTR.md), [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md), [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md), [FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md), [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md), [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md), [FN$CariTaksitDetay](../fonksiyonlar/FN$CariTaksitDetay.md), [SP$BakimCariKartToplamlari](../prosedurler/SP$BakimCariKartToplamlari.md), [SP$BakimCariKartToplamlariTEK](../prosedurler/SP$BakimCariKartToplamlariTEK.md), [SP$BakimTaksitToplamlari](../prosedurler/SP$BakimTaksitToplamlari.md), [TAKSITPLANI](../tablolar/TAKSITPLANI.md), [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md), [View_TumHareketler](../viewler/View_TumHareketler.md), [__CariSil](../prosedurler/__CariSil.md), [__KasaKartSil](../prosedurler/__KasaKartSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_TAKSITPLANI | CLUSTERED | ✓ | ✓ | TaksitPlani_ID |  |
| PK_TAKSITPLANI_CariKart_FID | NONCLUSTERED |  |  | CariKart_FID,TARIH,SAAT |  |
| primary key | NONCLUSTERED |  | ✓ | TaksitPlani_ID |  |
| PK__TAKPLANI__8A62CFB32EA5EC27 | CLUSTERED | ✓ | ✓ | TaksitPlani_ID |  |
| PK__TAKSITPLANI | CLUSTERED | ✓ | ✓ | TaksitPlani_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TaksitPlani_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `1` · max `4` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `HB22779` (1); `TRD16132` (1); `HB21765` (1); `HB21441` (1) |

??? abstract "ANAPARA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `143.69999` (1); `94.74` (1); `59.9` (1); `324.61` (1) |

??? abstract "TOPLAMTUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `143.7` (1); `94.74` (1); `59.9` (1); `324.61` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (4) |

??? abstract "ISLEMDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (4) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `2021-05-05T00:00:00` · max `2021-05-18T00:00:00` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Taksitli Satış` (4) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `143.7` (1); `94.74` (1); `59.9` (1); `324.61` (1) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `143.7` (1); `94.74` (1); `59.9` (1); `324.61` (1) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `143.7` (1); `94.74` (1); `59.9` (1); `324.61` (1) |

??? abstract "TAKSITSAYISI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `3` (4) |

??? abstract "ILKTAKSITTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `2021-06-05T00:00:00` · max `2021-06-18T00:00:00` |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `Be*** Sü***` (1); `Ay*** On***` (1); `Ca*** BÜ*** ÇE***` (1); `DE*** ÇI***` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TK_TaksitliSatis` (4) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `2021_05` (4) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `709219` · max `711702` |

??? abstract "KALAN_BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `143.7` (1); `94.74` (1); `59.9` (1); `324.61` (1) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `13:04:28` · max `19:39:44` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (4) |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `663674` · max `666298` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 4 | 2026-10-20 07:34:54 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:51 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:56 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:28 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TAKSITPLANI.md`</small>
