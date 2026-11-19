# KARGOPAKET

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Kargo paket tanımları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KargoPaket_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Kargo_FID` | int | ✓ | → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Adedi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `ToplamDesi` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `ToplamKg` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kargo_FID` → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [KARGOBILGISI](../tablolar/KARGOBILGISI.md).`KargoPaket_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KARGOPAKET"] -->|Kargo_FID| n1["KARGO"]
    n0["KARGOPAKET"] -->|Siparis_FID| n2["SIPARIS"]
    n0["KARGOPAKET"] -->|Fatura_FID| n3["FATURA"]
    n4["KARGOBILGISI"] -->|KargoPaket_FID| n0["KARGOPAKET"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_KARGOPAKET | CLUSTERED | ✓ | ✓ | KargoPaket_ID |  |
| PK__KARGOPAKET | CLUSTERED | ✓ | ✓ | KargoPaket_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:43 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:39 |
| Sip·V1 | siparis | 0 | 2026-07-11 11:58:19 |
| Rest·V2 | restoran | 0 | 2026-06-08 15:35:07 |
| Mezb·V3 | mezbaha | 0 | 2026-06-15 12:58:03 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:37:30 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:22 |
| eTic·DBMob | eticaret | 0 | 2026-06-25 12:05:22 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:12 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:23 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KARGOPAKET.md`</small>
