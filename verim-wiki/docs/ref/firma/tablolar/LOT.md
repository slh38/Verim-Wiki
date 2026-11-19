# LOT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lot (parti) kartı — lot no, stok, son kullanma/üretim tarihi, toplam giren/çıkan (LOTHAREKET trigger'ları artımlı yazar). Tüm veritabanlarında boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Lot_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Lot` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `ToplamGirenAdet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `ToplamCikanAdet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `MevcutAdet` hesaplanan | decimal(19,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `MevcutMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `SonKullanmaTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `UretimTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (3):**

- [LOTHAREKET](../tablolar/LOTHAREKET.md).`Lot_FID`
- [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md).`Lot_FID`
- [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md).`Lot_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["LOT"] -->|StokKart_FID| n1["STOKKART"]
    n2["LOTHAREKET"] -->|Lot_FID| n0["LOT"]
    n3["SPRLOTHAREKET"] -->|Lot_FID| n0["LOT"]
    n4["URETIMLOTHAREKET"] -->|Lot_FID| n0["LOT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [TGR_LOTHAREKET_After_Delete](../triggerlar/TGR_LOTHAREKET_After_Delete.md), [TGR_LOTHAREKET_After_Insert](../triggerlar/TGR_LOTHAREKET_After_Insert.md), [TGR_LOTHAREKET_After_Update](../triggerlar/TGR_LOTHAREKET_After_Update.md), [TGR_URETIMLOTHAREKET_After_Delete](../triggerlar/TGR_URETIMLOTHAREKET_After_Delete.md)

**Okuyanlar (3):** [LOT](../tablolar/LOT.md), [View_LOT](../viewler/View_LOT.md), [View_LotSonKullanma](../viewler/View_LotSonKullanma.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_LOT | CLUSTERED | ✓ | ✓ | Lot_ID |  |
| PK__LOT | CLUSTERED | ✓ | ✓ | Lot_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:33 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:11:19 |
| Sip·V1 | siparis | 0 | 2025-02-05 08:10:45 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:44 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:04 |
| Topt·V8 | toptan | 0 | 2025-09-24 10:00:39 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:00 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:05 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:32 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:35 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:36 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/LOT.md`</small>
