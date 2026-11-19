# ALTSTOKRECETE

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: reçete satırının alt stok (beden/renk) kırılımı. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokRecete_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `BOYUT1_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `BOYUT2_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `UretimRctDT_FID` | int | ✓ | → [URETIMRCTDT](../tablolar/URETIMRCTDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `StokKart2_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `MIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `AltStokSablonu_FID` | int | ✓ | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `BoyutAdresi` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `ReferansMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_
- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `UretimRctDT_FID` → [URETIMRCTDT](../tablolar/URETIMRCTDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokKart2_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_
- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTSTOKRECETE"] -->|UretimRct_FID| n1["URETIMRCT"]
    n0["ALTSTOKRECETE"] -->|UretimRctDT_FID| n2["URETIMRCTDT"]
    n0["ALTSTOKRECETE"] -->|StokKart_FID| n3["STOKKART"]
    n0["ALTSTOKRECETE"] -->|StokKart2_FID| n3["STOKKART"]
    n0["ALTSTOKRECETE"] -->|AltStokSablonu_FID| n4["ALTSTOKSABLONU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_ALTSTOKRECETE_After_Insert](../triggerlar/TGR_ALTSTOKRECETE_After_Insert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [TGR_ALTSTOKRECETE_After_Insert](../triggerlar/TGR_ALTSTOKRECETE_After_Insert.md), [TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/TGR_URETIMRCTDT_InsteadOf_Delete.md), [__TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMRCTDT_InsteadOf_Delete.md)

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ALTSTOKRECETE | CLUSTERED | ✓ | ✓ | AltStokRecete_ID |  |
| PK__ALTSTOKRECETE | CLUSTERED | ✓ | ✓ | AltStokRecete_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:32 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:59 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:04 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:31 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:34 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:35 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTSTOKRECETE.md`</small>
