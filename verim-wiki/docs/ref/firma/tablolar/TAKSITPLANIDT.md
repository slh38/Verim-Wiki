# TAKSITPLANIDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Taksit satırları (vade, tutar, ödenen FISEAITTOPLAM, KALAN_BORC/KALAN_ALACAK) — kasa/banka/POS taksit tahsilatları trigger'la düşer.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TaksitPlaniDT_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 2 | `TaksitPlani_FID` | int | ✓ | → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 3 | `TARIH` | datetime | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 4 | `TUTARI` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 5 | `ODEMENO` | smallint | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 6 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 7 | `HESAPKODU` | varchar(30) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 8 | `VADE` | datetime | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 9 | `ISLEMTIPI` | varchar(20) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 10 | `TUTAR_B` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 11 | `TUTAR_A` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 12 | `ODENEN` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 13 | `KALAN` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 14 | `CARIDOVIZI` | varchar(5) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 15 | `ISLEMDOVIZI` | varchar(5) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 16 | `PLANNO` | smallint | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 17 | `ACIKLAMA` | varchar(50) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 18 | `SERINO` | varchar(20) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 19 | `DONEMI` | varchar(10) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 20 | `TAHSILAT` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 21 | `ODEME` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 22 | `KALAN_BORC` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 23 | `KALAN_ALACAK` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 24 | `FISEAITTOPLAM` | decimal(18,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 25 | `TOPLAMTAHSIL` hesaplanan | decimal(19,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 26 | `TOPLAMODEME` hesaplanan | decimal(19,6) | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 27 | `HESAPADI` | varchar(75) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 28 | `ANPDENDUSULEN` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 29 | `ISLEMKODU` | varchar(25) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 30 | `TAKSITSIRANO` | smallint | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `TaksitPlani_FID` → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (4):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`TaksitPlaniDT_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`TaksitPlaniDT_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`TaksitPlaniDT_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`TaksitPlaniDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["TAKSITPLANIDT"] -->|TaksitPlani_FID| n1["TAKSITPLANI"]
    n0["TAKSITPLANIDT"] -->|CariKart_FID| n2["CARIKART"]
    n3["BANKAISLEM"] -->|TaksitPlaniDT_FID| n0["TAKSITPLANIDT"]
    n4["KASAISLEM"] -->|TaksitPlaniDT_FID| n0["TAKSITPLANIDT"]
    n5["KASAISLEM_DEL"] -->|TaksitPlaniDT_FID| n0["TAKSITPLANIDT"]
    n6["POSTAHSIL"] -->|TaksitPlaniDT_FID| n0["TAKSITPLANIDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_TaksitPlaniDT_After_Update](../triggerlar/TGR_TaksitPlaniDT_After_Update.md) | UPDATE |  |
| [TGR_TaksitPlaniDT_InsteadOf_Delete](../triggerlar/TGR_TaksitPlaniDT_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (17):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [SP$TaksitOdemeleriniDagit](../prosedurler/SP$TaksitOdemeleriniDagit.md), [SP$TaksitTahsilatlariniDagit](../prosedurler/SP$TaksitTahsilatlariniDagit.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_BANKAISLEM_After_Insert](../triggerlar/TGR_BANKAISLEM_After_Insert.md), [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md), [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md), [TGR_POSTAHSIL_After_Delete](../triggerlar/TGR_POSTAHSIL_After_Delete.md), [TGR_POSTAHSIL_After_Insert](../triggerlar/TGR_POSTAHSIL_After_Insert.md), [TGR_POSTAHSIL_After_Update](../triggerlar/TGR_POSTAHSIL_After_Update.md), [TGR_TaksitPlaniDT_InsteadOf_Delete](../triggerlar/TGR_TaksitPlaniDT_InsteadOf_Delete.md), [TGR_TaksitPlani_InsteadOf_Delete](../triggerlar/TGR_TaksitPlani_InsteadOf_Delete.md)

**Okuyanlar (3):** [FN$CariTaksitDetay](../fonksiyonlar/FN$CariTaksitDetay.md), [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md), [TGR_TaksitPlaniDT_After_Update](../triggerlar/TGR_TaksitPlaniDT_After_Update.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_TAKSITPLANIDT | CLUSTERED | ✓ | ✓ | TaksitPlaniDT_ID |  |
| primary key | NONCLUSTERED |  | ✓ | TaksitPlaniDT_ID |  |
| PK__TKSDTY__8A62CFB33A179ED3 | CLUSTERED | ✓ | ✓ | TaksitPlaniDT_ID |  |
| PK__TAKSITPLANIDT | CLUSTERED | ✓ | ✓ | TaksitPlaniDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TaksitPlaniDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 12 | min `1` · max `12` |

??? abstract "TaksitPlani_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `1` · max `4` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `709219` · max `711702` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `HB22779` (3); `TRD16132` (3); `HB21765` (3); `HB21441` (3) |

??? abstract "VADE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 12 | min `2021-06-05T00:00:00` · max `2021-08-18T00:00:00` |

??? abstract "TUTAR_B"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | `47.9` (3); `31.58` (3); `19.97` (2); `108.2` (2); `19.96` (1); `108.21` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (12) |

??? abstract "ISLEMDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (12) |

??? abstract "DONEMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Ağustos` (4); `Temmuz` (4); `Haziran` (4) |

??? abstract "KALAN_BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | `47.9` (3); `31.58` (3); `19.97` (2); `108.2` (2); `19.96` (1); `108.21` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `Be*** Sü***` (3); `Ay*** On***` (3); `Ca*** BÜ*** ÇE***` (3); `DE*** ÇI***` (3) |

??? abstract "ANPDENDUSULEN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | `47.9` (3); `31.58` (3); `19.97` (2); `108.2` (2); `19.96` (1); `108.21` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TK_TaksitliSatis` (12) |

??? abstract "TAKSITSIRANO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `3` (4); `2` (4); `1` (4) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 12 | 2026-10-20 07:34:54 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:52 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:56 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:28 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TAKSITPLANIDT.md`</small>
