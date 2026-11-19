# ALTERNATIFSTOK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stokların alternatifleri (muadil ürünler); ekleme/silmede rpr_STOKALTERNATIFLERI ve STOKKART.miAlternatifiVar trigger'la güncellenir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AlternatifStok_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int |  | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 3 | `AlternatifStokKart_FID` | int |  | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 4 | `miUretildi` | bit |  |  | · |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `AlternatifStokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTERNATIFSTOK"] -->|StokKart_FID| n1["STOKKART"]
    n0["ALTERNATIFSTOK"] -->|AlternatifStokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_ALTERNATIFSTOK_After_Delete](../triggerlar/TGR_ALTERNATIFSTOK_After_Delete.md) | DELETE |  |
| [TGR_ALTERNATIFSTOK_After_Insert](../triggerlar/TGR_ALTERNATIFSTOK_After_Insert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_STOKKART_After_Delete](../triggerlar/TGR_STOKKART_After_Delete.md)

**Okuyanlar (3):** [FN$AlternatifStoklar](../fonksiyonlar/FN$AlternatifStoklar.md), [TGR_ALTERNATIFSTOK_After_Delete](../triggerlar/TGR_ALTERNATIFSTOK_After_Delete.md), [__ProductAlternatives](../viewler/__ProductAlternatives.md)

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AlternatifStok_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 804 | min `1272` · max `45084` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 298 | min `42` · max `242795` |

??? abstract "AlternatifStokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 298 | min `42` · max `242795` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 804 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:24 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTERNATIFSTOK.md`</small>
