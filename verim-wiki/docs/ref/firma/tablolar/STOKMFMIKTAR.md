# STOKMFMIKTAR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok bazında mal fazlası miktarları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokMFMiktar_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  | – |  | – |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | – |  | – |
| 3 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | – |  | – |
| 4 | `MFMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | – |  | – |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKMFMIKTAR"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__STOKMFMIKTAR | CLUSTERED | ✓ | ✓ | StokMFMiktar_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-04-06 23:28:48 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:32 |
| Sip·V1 | siparis | 0 | 2026-04-27 10:38:29 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:51:49 |
| Mezb·V3 | mezbaha | 0 | 2026-06-15 12:57:55 |
| Topt·V8 | toptan | 0 | 2026-03-24 13:34:07 |
| eTic·Adım | eticaret | 0 | 2026-03-25 09:11:27 |
| eTic·DBMob | eticaret | 0 | 2026-04-07 09:02:15 |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:29:54 |
| Ürt·Brango | uretim | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKMFMIKTAR.md`</small>
