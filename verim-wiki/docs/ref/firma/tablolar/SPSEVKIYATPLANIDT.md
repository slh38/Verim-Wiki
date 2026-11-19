# SPSEVKIYATPLANIDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat planı satırları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SPSevkiyatPlaniDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `SPSevkiyatPlani_FID` | int | ✓ | → [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `SevkiyatTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `SevkTipi_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Kargo_FID` | int | ✓ | → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `SPSevkiyatPlani_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `DurumKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `TransferSPSevkiyatPlani_FID` | int | ✓ | → [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SPSevkiyatPlani_FID` → [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md) _(ad kuralından tahmin)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `SevkTipi_FID` → ❓ _hedef bulunamadı_
- `Kargo_FID` → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_
- `TransferSPSevkiyatPlani_FID` → [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SPSEVKIYATPLANIDT"] -->|SPSevkiyatPlani_FID| n1["SPSEVKIYATPLANI"]
    n0["SPSEVKIYATPLANIDT"] -->|Siparis_FID| n2["SIPARIS"]
    n0["SPSEVKIYATPLANIDT"] -->|SiparisDT_FID| n3["SIPARISDT"]
    n0["SPSEVKIYATPLANIDT"] -->|Kargo_FID| n4["KARGO"]
    n0["SPSEVKIYATPLANIDT"] -->|TransferSPSevkiyatPlani_FID| n1["SPSEVKIYATPLANI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SPSEVKIYATPLANIDT_After_Delete](../triggerlar/TGR_SPSEVKIYATPLANIDT_After_Delete.md) | DELETE |  |
| [TGR_SPSEVKIYATPLANIDT_After_Update](../triggerlar/TGR_SPSEVKIYATPLANIDT_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_SPSEVKIYATPLANI_After_Delete](../triggerlar/TGR_SPSEVKIYATPLANI_After_Delete.md)

**Okuyanlar (2):** [FN$SiparisDetayi](../fonksiyonlar/FN$SiparisDetayi.md), [View_SPSEVKIYATPLANIDT](../viewler/View_SPSEVKIYATPLANIDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SPSEVKIYATPLANIDT | CLUSTERED | ✓ | ✓ | SPSevkiyatPlaniDT_ID |  |
| PK_SPSEVKIYATPLANIDT | CLUSTERED | ✓ | ✓ | SPSevkiyatPlaniDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:24 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SPSEVKIYATPLANIDT.md`</small>
