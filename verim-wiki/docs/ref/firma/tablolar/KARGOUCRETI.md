# KARGOUCRETI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Kargo ücret tarifesi. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KargoUcreti_FID` 🔑 identity | int |  | → [KARGOUCRETI](../tablolar/KARGOUCRETI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Kargo_FID` | int | ✓ | → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `PaketSekli` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Ucreti` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `ParaBirimi` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Ulke` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `MinBoyut` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `MaxBoyut` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `KargoUcreti_FID` → [KARGOUCRETI](../tablolar/KARGOUCRETI.md) _(ad kuralından tahmin)_
- `Kargo_FID` → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KARGOUCRETI"] -->|KargoUcreti_FID| n0["KARGOUCRETI"]
    n0["KARGOUCRETI"] -->|Kargo_FID| n1["KARGO"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_KARGOUCRETI | CLUSTERED | ✓ | ✓ | KargoUcreti_FID |  |
| PK__KARGOUCRETI | CLUSTERED | ✓ | ✓ | KargoUcreti_FID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:07 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:32 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:53 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:10 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:11 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:46 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:23 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:43 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KARGOUCRETI.md`</small>
