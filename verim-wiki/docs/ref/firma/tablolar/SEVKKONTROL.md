# SEVKKONTROL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Fatura satırlarının sevk kontrolü (sevk edilen miktar); değişince FATURA.SevkDurumu (tamamı sevk edildi mi) güncellenir. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SevkKontrol_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Barkod` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Miktar` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SEVKKONTROL"] -->|Fatura_FID| n1["FATURA"]
    n0["SEVKKONTROL"] -->|Irsaliye_FID| n2["IRSALIYE"]
    n0["SEVKKONTROL"] -->|StokFisi_FID| n3["STOKFISI"]
    n0["SEVKKONTROL"] -->|StokKart_FID| n4["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SevkKontrol_After_Delete](../triggerlar/TGR_SevkKontrol_After_Delete.md) | DELETE |  |
| [TGR_SevkKontrol_After_Insert](../triggerlar/TGR_SevkKontrol_After_Insert.md) | INSERT |  |
| [TGR_SevkKontrol_After_Update](../triggerlar/TGR_SevkKontrol_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (8):** [FN$CarininIrsaliyeSevkToplami](../fonksiyonlar/FN$CarininIrsaliyeSevkToplami.md), [FN$CarininSevkToplamlari](../fonksiyonlar/FN$CarininSevkToplamlari.md), [FN$SevkIrsaliyeToplamlari](../fonksiyonlar/FN$SevkIrsaliyeToplamlari.md), [FN$SevkToplamlari](../fonksiyonlar/FN$SevkToplamlari.md), [FN$StokFisiStokKontrol](../fonksiyonlar/FN$StokFisiStokKontrol.md), [TGR_SevkKontrol_After_Delete](../triggerlar/TGR_SevkKontrol_After_Delete.md), [TGR_SevkKontrol_After_Insert](../triggerlar/TGR_SevkKontrol_After_Insert.md), [TGR_SevkKontrol_After_Update](../triggerlar/TGR_SevkKontrol_After_Update.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SEVKKONTROL | CLUSTERED | ✓ | ✓ | SevkKontrol_ID |  |
| PK_FATURASEVK | CLUSTERED | ✓ | ✓ | SevkKontrol_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:24 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SEVKKONTROL.md`</small>
