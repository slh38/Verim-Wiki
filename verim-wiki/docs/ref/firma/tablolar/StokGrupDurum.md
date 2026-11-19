# StokGrupDurum

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok grubu satış durumu rapor tablosu (son satış günü, satış miktarı). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokKart_FID` | int |  | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Son_Satis_Gun` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Satis_Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Toplam_Cikan` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["StokGrupDurum"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__StokGrupDurum | CLUSTERED | ✓ | ✓ | StokKart_FID |  |
| PK_StokGrupDurum | CLUSTERED | ✓ | ✓ | StokKart_FID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:39 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:47 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:14 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:12 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:56 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:52 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:44 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/StokGrupDurum.md`</small>
