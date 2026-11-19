# KARGO

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Kargo firması tanımları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Kargo_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `KargoAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `PaketMaxAgirlik` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `PaketUcreti` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Telefon` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Telefon2` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `İlgili` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Adres` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `CalismaSekli_FID` | int / nchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `CalismaSekli_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (7):**

- [CARIKART](../tablolar/CARIKART.md).`Kargo_FID`
- [KARGOBILGISI](../tablolar/KARGOBILGISI.md).`Kargo_FID`
- [KARGOPAKET](../tablolar/KARGOPAKET.md).`Kargo_FID`
- [KARGOUCRETI](../tablolar/KARGOUCRETI.md).`Kargo_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`Kargo_FID`
- [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md).`Kargo_FID`
- [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md).`Kargo_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KARGO"] -->|CariKart_FID| n1["CARIKART"]
    n1["CARIKART"] -->|Kargo_FID| n0["KARGO"]
    n2["KARGOBILGISI"] -->|Kargo_FID| n0["KARGO"]
    n3["KARGOPAKET"] -->|Kargo_FID| n0["KARGO"]
    n4["KARGOUCRETI"] -->|Kargo_FID| n0["KARGO"]
    n5["SIPARIS"] -->|Kargo_FID| n0["KARGO"]
    n6["SPSEVKIYATPLANI"] -->|Kargo_FID| n0["KARGO"]
    n7["SPSEVKIYATPLANIDT"] -->|Kargo_FID| n0["KARGO"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_KARGO | CLUSTERED | ✓ | ✓ | Kargo_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:06 |
| Rest·Altın | restoran | 0 | 2023-01-07 17:17:07 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:43 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:49 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:09 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:00 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:45 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:22 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:36:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KARGO.md`</small>
