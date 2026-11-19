# STOKURETICIKODU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Tedarikçiye göre üretici/tedarikçi ürün kodları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokUreticiKodu_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokUreticiKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKURETICIKODU"] -->|CariKart_FID| n1["CARIKART"]
    n0["STOKURETICIKODU"] -->|StokKart_FID| n2["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__STOKURETICIKODU | CLUSTERED | ✓ | ✓ | StokUreticiKodu_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:39 |
| Rest·Altın | restoran | 0 | 2026-11-04 15:32:01 |
| Sip·V1 | siparis | 0 | 2026-10-05 18:17:44 |
| Rest·V2 | restoran | 0 | 2026-10-05 18:21:42 |
| Mezb·V3 | mezbaha | 0 | 2026-10-05 18:23:01 |
| Topt·V8 | toptan | 0 | 2026-10-05 18:24:27 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:03 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:57 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:01 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:45 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:36 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKURETICIKODU.md`</small>
