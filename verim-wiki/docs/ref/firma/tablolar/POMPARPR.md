# POMPARPR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

> Pompa raporu çalışma tablosu. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Pomparpr_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `BirimFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `ToplamMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `ToplamTutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [POMPALAR](../tablolar/POMPALAR.md).`Pomparpr_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["POMPARPR"] -->|StokKart_FID| n1["STOKKART"]
    n0["POMPARPR"] -->|Fatura_FID| n2["FATURA"]
    n0["POMPARPR"] -->|CariKart_FID| n3["CARIKART"]
    n4["POMPALAR"] -->|Pomparpr_FID| n0["POMPARPR"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__POMPARPR | CLUSTERED | ✓ | ✓ | Pomparpr_ID |  |
| PK_POMPARPR | CLUSTERED | ✓ | ✓ | Pomparpr_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:33 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:08 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:07 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:46 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:48 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:40 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/POMPARPR.md`</small>
