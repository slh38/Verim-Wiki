# TAKSITPLANI_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen taksit planları arşivi (Altın 6).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TaksitPlani_ID` | int |  |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 2 | `HESAPKODU` | varchar(30) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 3 | `ANAPARA` | decimal(18,6) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 4 | `PESINAT` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 5 | `AYLIKFAIZ` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 6 | `TAKSITTUTARI` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 7 | `FAIZTUTARI` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 8 | `TOPLAMTUTAR` | decimal(18,6) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 9 | `TOPLAMODENEN` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 10 | `KALAN` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 11 | `CARIDOVIZI` | varchar(5) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 12 | `ISLEMDOVIZI` | varchar(5) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 13 | `SERINO` | varchar(20) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 14 | `TARIH` | datetime | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 15 | `VADESI` | datetime | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 16 | `ISLEMTIPI` | varchar(25) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 17 | `BELGENO` | varchar(10) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 18 | `OZELKOD` | varchar(20) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 19 | `ACIKLAMA` | varchar(100) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 20 | `BORC` | decimal(18,6) | ✓ |  |  | **50.0** |  |  |  |  |  |  |  |  |  |
| 21 | `ALACAK` | decimal(18,6) | ✓ |  |  | **50.0** |  |  |  |  |  |  |  |  |  |
| 22 | `DOVIZBORC` | decimal(18,6) | ✓ |  |  | **50.0** |  |  |  |  |  |  |  |  |  |
| 23 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |  | **50.0** |  |  |  |  |  |  |  |  |  |
| 24 | `TLBORC` | decimal(18,6) | ✓ |  |  | **50.0** |  |  |  |  |  |  |  |  |  |
| 25 | `TLALACAK` | decimal(18,6) | ✓ |  |  | **50.0** |  |  |  |  |  |  |  |  |  |
| 26 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  | · |  |  |  |  |  |  |  |  |  |
| 27 | `TOPLAMTAHSILAT` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 28 | `KasaIslem_FID` | int | ✓ | → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_ |  | · |  |  |  |  |  |  |  |  |  |
| 29 | `TAKSITSAYISI` | int | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 30 | `ODEMEGUNU` | int | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 31 | `KasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ |  | · |  |  |  |  |  |  |  |  |  |
| 32 | `KASAKODU` | varchar(20) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 33 | `KASAADI` | varchar(50) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 34 | `ILKTAKSITTARIHI` | datetime | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 35 | `CARIKURU` | decimal(18,6) | ✓ |  |  | 33.3 |  |  |  |  |  |  |  |  |  |
| 36 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 37 | `HESAPADI` | varchar(75) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 38 | `ISLEMKODU` | varchar(25) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 39 | `DONEMNO` | varchar(10) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 40 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 41 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  | · |  |  |  |  |  |  |  |  |  |
| 42 | `KALAN_BORC` | decimal(18,6) | ✓ |  |  | **50.0** |  |  |  |  |  |  |  |  |  |
| 43 | `KALAN_ALACAK` | decimal(18,6) | ✓ |  |  | **50.0** |  |  |  |  |  |  |  |  |  |
| 44 | `ONAY` | varchar(1) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 45 | `BakiyeBorc` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 46 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 47 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  | · |  |  |  |  |  |  |  |  |  |
| 48 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ |  | · |  |  |  |  |  |  |  |  |  |
| 49 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ |  | · |  |  |  |  |  |  |  |  |  |
| 50 | `SAAT` | time | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 51 | `Upt_Flg` | smallint | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |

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

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["TAKSITPLANI_DEL"] -->|Fatura_FID| n1["FATURA"]
    n0["TAKSITPLANI_DEL"] -->|KasaIslem_FID| n2["KASAISLEM"]
    n0["TAKSITPLANI_DEL"] -->|KasaKart_FID| n3["KASAKART"]
    n0["TAKSITPLANI_DEL"] -->|CariKart_FID| n4["CARIKART"]
    n0["TAKSITPLANI_DEL"] -->|OzelKod_FID| n5["OZELLIST"]
    n0["TAKSITPLANI_DEL"] -->|Plasiyer_FID| n6["PLASIYER"]
    n0["TAKSITPLANI_DEL"] -->|Sube_FID| n7["SUBE"]
    n0["TAKSITPLANI_DEL"] -->|VFDekontisl_FID| n8["DEKONTISL"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_TaksitPlani_After_Delete](../triggerlar/TGR_TaksitPlani_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__TAKSITPLANI_DEL | CLUSTERED | ✓ | ✓ | TaksitPlani_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TaksitPlani_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 6 | min `1` · max `6` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `00001` (4); `00002` (2) |

??? abstract "ANAPARA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | `1275.79` (2); `10` (2); `11` (1); `115.3` (1) |

??? abstract "TOPLAMTUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | `1275.79` (2); `10` (2); `11` (1); `115.3` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TL` (4); `$` (2) |

??? abstract "ISLEMDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TL` (4); `$` (2) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | min `2021-02-27T00:00:00` · max `2021-03-04T00:00:00` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `Taksitli Alış` (3); `Taksitli Satış` (3) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 3 | `1275.79` (1); `11` (1); `115.3` (1) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 2 | `10` (2); `1275.79` (1) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 3 | `1275.79` (1); `11` (1); `115.3` (1) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 2 | `10` (2); `1275.79` (1) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 3 | `1275.79` (1); `77` (1); `115.3` (1) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 3 | `1275.79` (1); `70` (1); `10` (1) |

??? abstract "TAKSITSAYISI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 3 | `11` (3); `7` (2); `13` (1) |

??? abstract "ILKTAKSITTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | min `2021-03-27T00:00:00` · max `2021-04-04T00:00:00` |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 33.3% | 1 | `7` (2) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TE*** CA*** TL***` (4); `TE*** CA*** DO***` (2) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TK_TaksitliAlis` (3); `TK_TaksitliSatis` (3) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `2021_02` (4); `2021_03` (2) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | min `2` · max `3` |

??? abstract "KALAN_BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 2 | `10` (2); `1275.79` (1) |

??? abstract "KALAN_ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 50.0% | 3 | `1275.79` (1); `11` (1); `115.3` (1) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 6 | min `10:02:01` · max `14:33:17` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `1` (6) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:47:07 |
| Rest·Altın | restoran | 6 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:08:42 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-25 22:04:28 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:57:42 |
| Ürt·Elitra | uretim | 0 | 2026-02-19 09:13:19 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-01-13 10:29:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TAKSITPLANI_DEL.md`</small>
