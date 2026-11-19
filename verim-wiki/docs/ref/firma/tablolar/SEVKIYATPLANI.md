# SEVKIYATPLANI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Eski sevkiyat planı tablosu. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SevkiyatPlani_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `SevkiyatBarkod_FID` | int | ✓ | → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Kullanici_ID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `SevkBarkod` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SevkiyatBarkod_FID` → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SEVKIYATPLANI"] -->|SevkiyatBarkod_FID| n1["SEVKIYATBARKOD"]
    n0["SEVKIYATPLANI"] -->|SiparisDT_FID| n2["SIPARISDT"]
    n0["SEVKIYATPLANI"] -->|StokKart_FID| n3["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SEVKIYATPLANI | CLUSTERED | ✓ | ✓ | SevkiyatPlani_ID |  |
| PK_SEVKIYATPLANI | CLUSTERED | ✓ | ✓ | SevkiyatPlani_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:36 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:11 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:10 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:51 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:50 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:42 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:02 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SEVKIYATPLANI.md`</small>
