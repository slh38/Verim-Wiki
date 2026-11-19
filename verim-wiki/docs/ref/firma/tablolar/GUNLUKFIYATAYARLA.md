# GUNLUKFIYATAYARLA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun fiyatını başka stoğun günlük fiyatından formülle türetme tanımı. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `GunlukFiyatAyarla_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart2_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Formul` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokKart2_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["GUNLUKFIYATAYARLA"] -->|StokKart_FID| n1["STOKKART"]
    n0["GUNLUKFIYATAYARLA"] -->|StokKart2_FID| n1["STOKKART"]
    n0["GUNLUKFIYATAYARLA"] -->|FiyatGrubu_FID| n2["FIYATGRUBU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__GUNLUKFIYATAYARLA | CLUSTERED | ✓ | ✓ | GunlukFiyatAyarla_ID |  |
| PK_GUNLUKFIYATAYARLA | CLUSTERED | ✓ | ✓ | GunlukFiyatAyarla_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:26 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:01 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:02 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:34 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:43 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:35 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:55 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/GUNLUKFIYATAYARLA.md`</small>
