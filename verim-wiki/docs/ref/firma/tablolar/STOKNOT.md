# STOKNOT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stoğa ait uzun notlar.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokNot_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  | **100.0** |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  |  |  | **100.0** |  | **100.0** |  |  |
| 3 | `NOTLAR` | varchar(max) | ✓ |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  | **100.0** |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKNOT"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (11):** [__AKAKCE](../viewler/__AKAKCE.md), [__GG](../viewler/__GG.md), [__HB](../viewler/__HB.md), [__MODANISA](../viewler/__MODANISA.md), [__N11](../viewler/__N11.md), [__Products](../viewler/__Products.md), [__SEFAMERVE](../viewler/__SEFAMERVE.md), [__TICIMAX](../viewler/__TICIMAX.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md), [__TY](../viewler/__TY.md), [__WOO](../viewler/__WOO.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__STOKNOT | CLUSTERED | ✓ | ✓ | StokNot_ID |  |
| primary key | NONCLUSTERED |  | ✓ | StokNot_ID |  |
| PK__STOKNOT__8A62CFB32704CA5F | CLUSTERED | ✓ | ✓ | StokNot_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokNot_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 39 | min `1` · max `39` |
    | Sip·V1 | 100.0% | 4 | min `1` · max `4` |
    | eTic·Adım | 100.0% | 7 | min `1` · max `7` |
    | Ürt·Elitra | 100.0% | 8 | min `1` · max `8` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 39 | min `15564` · max `300973` |
    | Sip·V1 | 100.0% | 4 | min `3381` · max `4417` |
    | eTic·Adım | 100.0% | 7 | min `290` · max `1320` |
    | Ürt·Elitra | 100.0% | 8 | min `15281` · max `17088` |

??? abstract "NOTLAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `&lt;!*** ht*** PU*** "-***` (39) |
    | Sip·V1 | 100.0% | 1 | `&lt;!*** ht*** PU*** "-***` (4) |
    | eTic·Adım | 100.0% | 1 | `&lt;!*** ht*** PU*** "-***` (7) |
    | Ürt·Elitra | 100.0% | 1 | `&lt;!*** ht*** PU*** "-***` (8) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 39 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 4 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:17 |
| eTic·Adım | eticaret | 7 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:56 |
| Ürt·Elitra | uretim | 8 | 2026-01-05 08:07:52 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:44 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKNOT.md`</small>
