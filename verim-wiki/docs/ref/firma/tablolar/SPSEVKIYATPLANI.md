# SPSEVKIYATPLANI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat planı başlığı (planlanan sevk). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SPSevkiyatPlani_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `PlanNo` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `SevkiyatTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Kargo_FID` | int | ✓ | → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `SPSevkiyatPlani_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Depolar1_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Depolar2_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `DurumKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kargo_FID` → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_
- `Depolar1_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Depolar2_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (3):**

- [SIPARISDT](../tablolar/SIPARISDT.md).`SPSevkiyatPlani_FID`
- [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md).`SPSevkiyatPlani_FID`
- [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md).`TransferSPSevkiyatPlani_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SPSEVKIYATPLANI"] -->|Kargo_FID| n1["KARGO"]
    n0["SPSEVKIYATPLANI"] -->|Depolar1_FID| n2["DEPOLAR"]
    n0["SPSEVKIYATPLANI"] -->|Depolar2_FID| n2["DEPOLAR"]
    n3["SIPARISDT"] -->|SPSevkiyatPlani_FID| n0["SPSEVKIYATPLANI"]
    n4["SPSEVKIYATPLANIDT"] -->|SPSevkiyatPlani_FID| n0["SPSEVKIYATPLANI"]
    n4["SPSEVKIYATPLANIDT"] -->|TransferSPSevkiyatPlani_FID| n0["SPSEVKIYATPLANI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SPSEVKIYATPLANI_After_Delete](../triggerlar/TGR_SPSEVKIYATPLANI_After_Delete.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_SPSEVKIYATPLANI](../viewler/View_SPSEVKIYATPLANI.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SPSEVKIYATPLANI | CLUSTERED | ✓ | ✓ | SPSevkiyatPlani_ID |  |
| PK_SPSEVKIYATPLAN | CLUSTERED | ✓ | ✓ | SPSevkiyatPlani_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:24 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SPSEVKIYATPLANI.md`</small>
