# Rpr_STOKALTERNATIFLERI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Alternatif stok ilişkilerinin seviyeli düzleştirilmiş rapor tablosu (ALTERNATIFSTOK trigger'ları doldurur). V1'deki adı rpr_STOKALTERNATIFLERI.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `rpr_STOKALTERNATIFLERI_ID` 🔑 identity | bigint |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int |  | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `AlternatifStokKart_FID` | int |  | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Seviye` | smallint |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `isTransfered` | bit |  |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `AlternatifStokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["Rpr_STOKALTERNATIFLERI"] -->|StokKart_FID| n1["STOKKART"]
    n0["Rpr_STOKALTERNATIFLERI"] -->|AlternatifStokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [SP$StokAlternatifleriniYenidenYaz](../prosedurler/SP$StokAlternatifleriniYenidenYaz.md), [TGR_ALTERNATIFSTOK_After_Delete](../triggerlar/TGR_ALTERNATIFSTOK_After_Delete.md), [TGR_ALTERNATIFSTOK_After_Insert](../triggerlar/TGR_ALTERNATIFSTOK_After_Insert.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_Rpr_STOKALTERNATIFLERI | CLUSTERED | ✓ | ✓ | rpr_STOKALTERNATIFLERI_ID |  |
| PK_rpr_STOKALTERNATIFLERI | CLUSTERED | ✓ | ✓ | rpr_STOKALTERNATIFLERI_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:43 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:06 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:44 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:22 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/Rpr_STOKALTERNATIFLERI.md`</small>
