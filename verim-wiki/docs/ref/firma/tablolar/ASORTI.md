# ASORTI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Asorti (beden seti/seri) başlığı — bir varyant şablonunda birlikte satılan beden dağılımı. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Asorti_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `AltStokSablonu_FID` | int | ✓ | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `AsortiAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `TMP_Serino` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BedenGrubu_FID` | int | ✓ | → [BEDENGRUBU](../tablolar/BEDENGRUBU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_
- `BedenGrubu_FID` → [BEDENGRUBU](../tablolar/BEDENGRUBU.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (2):**

- [ASORTIDT](../tablolar/ASORTIDT.md).`Asorti_FID`
- [STOKKART](../tablolar/STOKKART.md).`Asorti_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ASORTI"] -->|AltStokSablonu_FID| n1["ALTSTOKSABLONU"]
    n0["ASORTI"] -->|BedenGrubu_FID| n2["BEDENGRUBU"]
    n3["ASORTIDT"] -->|Asorti_FID| n0["ASORTI"]
    n4["STOKKART"] -->|Asorti_FID| n0["ASORTI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_ASORTI_After_Delete](../triggerlar/TGR_ASORTI_After_Delete.md) | DELETE |  |
| [TGR_ASORTI_After_Insert](../triggerlar/TGR_ASORTI_After_Insert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_ASORTI_After_Insert](../triggerlar/TGR_ASORTI_After_Insert.md)

**Okuyanlar (1):** [TGR_ASORTIDT_After_Insert](../triggerlar/TGR_ASORTIDT_After_Insert.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ASORTI | CLUSTERED | ✓ | ✓ | Asorti_ID |  |
| PK_ASORTI_1 | CLUSTERED | ✓ | ✓ | Asorti_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:01 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:04 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:18 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:41 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:18 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:41 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ASORTI.md`</small>
