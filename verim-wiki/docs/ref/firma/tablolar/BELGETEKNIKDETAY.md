# BELGETEKNIKDETAY

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> Sipariş/irsaliye/fatura satırına ait teknik detay metni (e-belgede satır açıklaması olarak); UUID ile satıra bağlanır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BelgeTeknikDetay_ID` 🔑 identity | int |  |  |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 2 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 3 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  | · |  |  |  |  | – |  |
| 4 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  | · |  |  |  |  | – |  |
| 5 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  | · |  |  |  |  | – |  |
| 6 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 7 | `TeknikDetay` | text | ✓ |  |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 8 | `SiparisDT_UUID` | varchar(36) | ✓ |  |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 9 | `FaturaDT_UUID` | varchar(36) | ✓ |  |  |  |  |  | · |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BELGETEKNIKDETAY"] -->|Siparis_FID| n1["SIPARIS"]
    n0["BELGETEKNIKDETAY"] -->|Irsaliye_FID| n2["IRSALIYE"]
    n0["BELGETEKNIKDETAY"] -->|Fatura_FID| n3["FATURA"]
    n0["BELGETEKNIKDETAY"] -->|FaturaDT_FID| n4["FATURADT"]
    n0["BELGETEKNIKDETAY"] -->|SiparisDT_FID| n5["SIPARISDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_BELGETEKNIKDETAY_After_Insert](../triggerlar/TGR_BELGETEKNIKDETAY_After_Insert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_BELGETEKNIKDETAY_After_Insert](../triggerlar/TGR_BELGETEKNIKDETAY_After_Insert.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__BELGETEKNIKDETAY | CLUSTERED | ✓ | ✓ | BelgeTeknikDetay_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BelgeTeknikDetay_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 1 | min `3538` · max `3538` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 1 | min `15503` · max `15503` |

??? abstract "SiparisDT_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 1 | `4E9AC619-8DBD-4A08-A500-546A17A4AA08` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | 0 | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | 1 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:37:51 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:43 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:33:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BELGETEKNIKDETAY.md`</small>
