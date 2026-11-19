# SPRLOTHAREKET

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırına ayrılan lot (rezerv). KarsilananMiktar, LOTHAREKET trigger'ı tarafından faturanın tüm lot hareketlerinin toplamıyla yazılır (sipariş satırı ayrımı yok — muhtemelen hatalı). Tüm veritabanlarında boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SprLotHareket_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Lot_FID` | int | ✓ | → [LOT](../tablolar/LOT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Lot` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Adedi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Olcusu` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `GirenAdet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `CikanAdet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `KarsilananMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `KalanMiktar` hesaplanan | decimal(19,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `IslemTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Lot_FID` → [LOT](../tablolar/LOT.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [LOTHAREKET](../tablolar/LOTHAREKET.md).`SprLotHareket_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SPRLOTHAREKET"] -->|Lot_FID| n1["LOT"]
    n0["SPRLOTHAREKET"] -->|StokKart_FID| n2["STOKKART"]
    n0["SPRLOTHAREKET"] -->|Siparis_FID| n3["SIPARIS"]
    n0["SPRLOTHAREKET"] -->|SiparisDT_FID| n4["SIPARISDT"]
    n5["LOTHAREKET"] -->|SprLotHareket_FID| n0["SPRLOTHAREKET"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SPRLOTHAREKET_After_Delete](../triggerlar/TGR_SPRLOTHAREKET_After_Delete.md) | DELETE |  |
| [TGR_SPRLOTHAREKET_After_Insert](../triggerlar/TGR_SPRLOTHAREKET_After_Insert.md) | INSERT |  |
| [TGR_SPRLOTHAREKET_After_Update](../triggerlar/TGR_SPRLOTHAREKET_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (6):** [TGR_LOTHAREKET_After_Delete](../triggerlar/TGR_LOTHAREKET_After_Delete.md), [TGR_LOTHAREKET_After_Insert](../triggerlar/TGR_LOTHAREKET_After_Insert.md), [TGR_LOTHAREKET_After_Update](../triggerlar/TGR_LOTHAREKET_After_Update.md), [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md), [TGR_SPRLOTHAREKET_After_Insert](../triggerlar/TGR_SPRLOTHAREKET_After_Insert.md), [TGR_SPRLOTHAREKET_After_Update](../triggerlar/TGR_SPRLOTHAREKET_After_Update.md)

**Okuyanlar (1):** [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SPRLOTHAREKET | CLUSTERED | ✓ | ✓ | SprLotHareket_ID |  |
| PK_SPRLOTHAREKET | CLUSTERED | ✓ | ✓ | SprLotHareket_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:24 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SPRLOTHAREKET.md`</small>
