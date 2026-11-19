# PERFATURADT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Periyodik fatura şablonunun satırları (stok/hizmet, miktar, birim fiyat, KDV, iskonto).

## Açıklama

`PerFatura_FID` → PERFATURA. `TURU` Stok/Hizmet; `StokKart_FID` veya `IndMasHiz_FID` doludur. Şablon silinince `TGR_PerFatura_InsteadOf_Delete` bu satırları siler.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `PerFaturaDT_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `PerFatura_FID` | int | ✓ | → [PERFATURA](../tablolar/PERFATURA.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `TURU` | varchar(10) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 5 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ |  |  | · |  |  |  |  |  |  |  |  |
| 6 | `KODU` | varchar(30) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 7 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 8 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 9 | `BIRIMI` | varchar(10) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 10 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  | **50.0** |  |  |  |  |  |  |  |  |
| 11 | `TOPLAM` | decimal(18,6) | ✓ |  |  |  | **50.0** |  |  |  |  |  |  |  |  |
| 12 | `KDV` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 13 | `IND` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 14 | `IND2` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 15 | `SATICIPRIMORANI` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 16 | `OZELKOD` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `PerFatura_FID` → [PERFATURA](../tablolar/PERFATURA.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["PERFATURADT"] -->|PerFatura_FID| n1["PERFATURA"]
    n0["PERFATURADT"] -->|StokKart_FID| n2["STOKKART"]
    n0["PERFATURADT"] -->|IndMasHiz_FID| n3["INDMASHIZ"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md), [TGR_PerFatura_InsteadOf_Delete](../triggerlar/TGR_PerFatura_InsteadOf_Delete.md)

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__PERFATURADT | CLUSTERED | ✓ | ✓ | PerFaturaDT_ID |  |
| primary key | NONCLUSTERED |  | ✓ | PerFaturaDT_ID |  |
| PK__PRFTRDT__8A62CFB37849DB76 | CLUSTERED | ✓ | ✓ | PerFaturaDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "PerFaturaDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | min `1` · max `2` |

??? abstract "PerFatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Stok` (2) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | min `1983` · max `1984` |

??? abstract "KODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `ALT017` (1); `ALT016` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `ALTUS AL-380 EXI 560 lt NO FROST, LCD EKRAN, A+ EN` (1); `ALTUS AL-380 E 560 lt NO FROST, A+ ENERJİ BUZDOLAB` (1) |

??? abstract "MIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (2) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ADET` (2) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 50.0% | 1 | `500.004` (1) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 50.0% | 1 | `500` (1) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `20` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:54 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 2 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:49 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:45 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:48 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:40 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/PERFATURADT.md`</small>
