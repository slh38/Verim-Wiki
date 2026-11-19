# TAKSITPLANIDT_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen taksit planı satırları arşivi (Altın 60).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TaksitPlaniDT_ID` | int |  |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 2 | `TaksitPlani_FID` | int | ✓ | → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_ |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 3 | `TARIH` | datetime | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 4 | `TUTARI` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 5 | `ODEMENO` | smallint | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 6 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 7 | `HESAPKODU` | varchar(30) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 8 | `VADE` | datetime | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 9 | `ISLEMTIPI` | varchar(20) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 10 | `TUTAR_B` | decimal(18,6) | ✓ |  |  | **51.7** |  |  |  |  |  |  |  |  |  |
| 11 | `TUTAR_A` | decimal(18,6) | ✓ |  |  | 48.3 |  |  |  |  |  |  |  |  |  |
| 12 | `ODENEN` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 13 | `KALAN` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 14 | `CARIDOVIZI` | varchar(5) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 15 | `ISLEMDOVIZI` | varchar(5) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 16 | `PLANNO` | smallint | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 17 | `ACIKLAMA` | varchar(50) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 18 | `SERINO` | varchar(20) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 19 | `DONEMI` | varchar(10) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 20 | `TAHSILAT` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 21 | `ODEME` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 22 | `KALAN_BORC` | decimal(18,6) | ✓ |  |  | **51.7** |  |  |  |  |  |  |  |  |  |
| 23 | `KALAN_ALACAK` | decimal(18,6) | ✓ |  |  | 48.3 |  |  |  |  |  |  |  |  |  |
| 24 | `FISEAITTOPLAM` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 25 | `TOPLAMTAHSIL` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 26 | `TOPLAMODEME` | decimal(18,6) | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 27 | `HESAPADI` | varchar(75) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 28 | `ANPDENDUSULEN` | decimal(18,6) | ✓ |  |  | **51.7** |  |  |  |  |  |  |  |  |  |
| 29 | `ISLEMKODU` | varchar(25) | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 30 | `TAKSITSIRANO` | smallint | ✓ |  |  | **100.0** |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `TaksitPlani_FID` → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["TAKSITPLANIDT_DEL"] -->|TaksitPlani_FID| n1["TAKSITPLANI"]
    n0["TAKSITPLANIDT_DEL"] -->|CariKart_FID| n2["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_TaksitPlaniDT_InsteadOf_Delete](../triggerlar/TGR_TaksitPlaniDT_InsteadOf_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__TAKSITPLANIDT_DEL | CLUSTERED | ✓ | ✓ | TaksitPlaniDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TaksitPlaniDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 60 | min `1` · max `60` |

??? abstract "TaksitPlani_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 6 | min `1` · max `6` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | min `2` · max `3` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `00001` (38); `00002` (22) |

??? abstract "VADE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 20 | min `2021-03-27T00:00:00` · max `2022-03-27T00:00:00` |

??? abstract "TUTAR_B"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 51.7% | 6 | `0.77` (12); `0.91` (10); `182.26` (6); `182.23` (1); `0.9` (1); `0.76` (1) |

??? abstract "TUTAR_A"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 48.3% | 5 | `1` (11); `10.48` (10); `182.26` (6); `182.23` (1); `10.5` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TL` (38); `$` (22) |

??? abstract "ISLEMDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TL` (38); `$` (22) |

??? abstract "DONEMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 12 | `Nisan` (6); `Mayıs` (6); `Haziran` (6); `Temmuz` (6); `Ağustos` (6); `Eylül` (6); `Ekim` (6); `Mart` (5) |

??? abstract "KALAN_BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 51.7% | 6 | `0.77` (12); `0.91` (10); `182.26` (6); `182.23` (1); `0.9` (1); `0.76` (1) |

??? abstract "KALAN_ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 48.3% | 5 | `1` (11); `10.48` (10); `182.26` (6); `182.23` (1); `10.5` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TE*** CA*** TL***` (38); `TE*** CA*** DO***` (22) |

??? abstract "ANPDENDUSULEN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 51.7% | 6 | `0.77` (12); `0.91` (10); `182.26` (6); `182.23` (1); `0.9` (1); `0.76` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `TK_TaksitliSatis` (31); `TK_TaksitliAlis` (29) |

??? abstract "TAKSITSIRANO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 13 | `1` (6); `2` (6); `3` (6); `4` (6); `5` (6); `6` (6); `7` (6); `8` (4) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:40 |
| Rest·Altın | restoran | 60 | 2020-08-21 14:02:47 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:15 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:13 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:58 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:53 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:45 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TAKSITPLANIDT_DEL.md`</small>
