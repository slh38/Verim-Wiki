# FIYATBAGLADT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat bağlantısı satırları (stok / stok grubu ve anlaşma fiyatı). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FiyatBaglaDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `FiyatBagla_FID` | int | ✓ | → [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `StokGrubu_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BirimFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `FiyatBagla_FID` → [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokGrubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (2):**

- [FATURADT](../tablolar/FATURADT.md).`FiyatBaglaDT_FID`
- [FIYATBAGLANTISI](../tablolar/FIYATBAGLANTISI.md).`FiyatBaglaDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FIYATBAGLADT"] -->|FiyatBagla_FID| n1["FIYATBAGLA"]
    n0["FIYATBAGLADT"] -->|StokKart_FID| n2["STOKKART"]
    n0["FIYATBAGLADT"] -->|StokGrubu_FID| n3["OZELLIST"]
    n0["FIYATBAGLADT"] -->|FiyatGrubu_FID| n4["FIYATGRUBU"]
    n5["FATURADT"] -->|FiyatBaglaDT_FID| n0["FIYATBAGLADT"]
    n6["FIYATBAGLANTISI"] -->|FiyatBaglaDT_FID| n0["FIYATBAGLADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [View_FiyatBagla](../viewler/View_FiyatBagla.md), [View_FiyatBaglantisi](../viewler/View_FiyatBaglantisi.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FIYATBAGLADT | CLUSTERED | ✓ | ✓ | FiyatBaglaDT_ID |  |
| PK_FIYATBAGLADT | CLUSTERED | ✓ | ✓ | FiyatBaglaDT_ID |  |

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
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:31 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:42 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:34 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:54 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FIYATBAGLADT.md`</small>
