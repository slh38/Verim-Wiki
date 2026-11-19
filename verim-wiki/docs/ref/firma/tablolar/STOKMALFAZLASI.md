# STOKMALFAZLASI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Mal fazlası kuralları (X alana Y bedava). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokMalFazlasi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `MFMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `MFMiktar` | decimal(18,6) | ✓ |  | – | – |  | – | – | – | – |  | – | – | – |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKMALFAZLASI"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__STOKMALFAZLASI | CLUSTERED | ✓ | ✓ | StokMalFazlasi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:39 |
| Rest·Altın | restoran | 0 | 2026-08-07 17:33:12 |
| Sip·V1 | siparis | 0 | 2026-08-01 18:52:10 |
| Rest·V2 | restoran | 0 | 2026-08-08 15:34:59 |
| Mezb·V3 | mezbaha | 0 | 2026-08-01 18:51:51 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:37:25 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:09 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:23 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:01 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:36 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKMALFAZLASI.md`</small>
