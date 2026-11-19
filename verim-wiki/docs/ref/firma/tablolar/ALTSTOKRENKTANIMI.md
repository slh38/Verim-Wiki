# ALTSTOKRENKTANIMI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant renk tanımları (renk grubuna bağlı). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokRenkTanimi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Tanim` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Secim` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Miktar` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `RenkGrubu_FID` | int | ✓ | → [RENKGRUBU](../tablolar/RENKGRUBU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `RenkGrubu_FID` → [RENKGRUBU](../tablolar/RENKGRUBU.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTSTOKRENKTANIMI"] -->|RenkGrubu_FID| n1["RENKGRUBU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ALTSTOKRENKTANIMI | CLUSTERED | ✓ | ✓ | AltStokRenkTanimi_ID |  |
| PK__ALTSTOKRENKTANIMI | CLUSTERED | ✓ | ✓ | AltStokRenkTanimi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:59 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:28 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:27 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:43 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:59 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:14 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:40 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:17 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:41 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTSTOKRENKTANIMI.md`</small>
