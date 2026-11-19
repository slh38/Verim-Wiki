# KARGOBILGISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Belgenin kargo gönderi bilgisi. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KargoBilgisi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Kargo_FID` | int | ✓ | → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `PaketlemeAdedi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `CalismaSekli_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `FaturaTipi_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 9 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 10 | `Desi` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 11 | `Kg` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 12 | `PaketToplamDesi` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 13 | `PaketToplamKg` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 14 | `KargoPaket_FID` | int | ✓ | → [KARGOPAKET](../tablolar/KARGOPAKET.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kargo_FID` → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `CalismaSekli_FID` → ❓ _hedef bulunamadı_
- `FaturaTipi_FID` → ❓ _hedef bulunamadı_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `KargoPaket_FID` → [KARGOPAKET](../tablolar/KARGOPAKET.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KARGOBILGISI"] -->|Kargo_FID| n1["KARGO"]
    n0["KARGOBILGISI"] -->|Fatura_FID| n2["FATURA"]
    n0["KARGOBILGISI"] -->|Siparis_FID| n3["SIPARIS"]
    n0["KARGOBILGISI"] -->|FaturaDT_FID| n4["FATURADT"]
    n0["KARGOBILGISI"] -->|SiparisDT_FID| n5["SIPARISDT"]
    n0["KARGOBILGISI"] -->|KargoPaket_FID| n6["KARGOPAKET"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KARGOBILGISI | CLUSTERED | ✓ | ✓ | KargoBilgisi_ID |  |
| PK_KARGOBILGISI | CLUSTERED | ✓ | ✓ | KargoBilgisi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:43 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:38 |
| Sip·V1 | siparis | 0 | 2026-07-11 11:58:19 |
| Rest·V2 | restoran | 0 | 2026-06-08 15:35:07 |
| Mezb·V3 | mezbaha | 0 | 2026-06-15 12:58:03 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:37:30 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:22 |
| eTic·DBMob | eticaret | 0 | 2026-06-25 12:05:22 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:12 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:36 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KARGOBILGISI.md`</small>
