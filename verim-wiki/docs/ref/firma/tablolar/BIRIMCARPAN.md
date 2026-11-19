# BIRIMCARPAN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stoğa özel birim çarpanı istisnaları; değişince FIYAT.AnaBirimCarpani güncellenir. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BirimCarpan_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `BirimTanimDT_FID` | int | ✓ | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Carpan` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Bolen` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `RefCarpan` hesaplanan | decimal(31,19) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Upt_Flg` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `BirimTanimDT_FID` → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BIRIMCARPAN"] -->|StokKart_FID| n1["STOKKART"]
    n0["BIRIMCARPAN"] -->|BirimTanimDT_FID| n2["BIRIMTANIMDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_BIRIMCARPAN_After_Insert](../triggerlar/TGR_BIRIMCARPAN_After_Insert.md) | INSERT |  |
| [TGR_BIRIMCARPAN_After_Update](../triggerlar/TGR_BIRIMCARPAN_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (5):** [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md), [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md), [FN$StokBirimGetir](../fonksiyonlar/FN$StokBirimGetir.md), [View_STOKBIRIMLERI](../viewler/View_STOKBIRIMLERI.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BIRIMCARPAN | CLUSTERED | ✓ | ✓ | BirimCarpan_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:56 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:37 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:16 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:40 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BIRIMCARPAN.md`</small>
