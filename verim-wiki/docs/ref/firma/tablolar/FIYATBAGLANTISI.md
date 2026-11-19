# FIYATBAGLANTISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fatura satırlarının hangi fiyat bağlantısından karşılandığı. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FiyatBaglantisi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `FiyatBagla_FID` | int | ✓ | → [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `FiyatBaglaDT_FID` | int | ✓ | → [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `FiyatBagla_FID` → [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_
- `FiyatBaglaDT_FID` → [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FIYATBAGLANTISI"] -->|Fatura_FID| n1["FATURA"]
    n0["FIYATBAGLANTISI"] -->|FaturaDT_FID| n2["FATURADT"]
    n0["FIYATBAGLANTISI"] -->|FiyatBagla_FID| n3["FIYATBAGLA"]
    n0["FIYATBAGLANTISI"] -->|FiyatBaglaDT_FID| n4["FIYATBAGLADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FIYATBAGLANTISI | CLUSTERED | ✓ | ✓ | FiyatBaglantisi_ID |  |
| PK_FiyatBaglantiHareketi | CLUSTERED | ✓ | ✓ | FiyatBaglantisi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:25 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:45 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:00 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:01 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:32 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:42 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:34 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:54 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FIYATBAGLANTISI.md`</small>
