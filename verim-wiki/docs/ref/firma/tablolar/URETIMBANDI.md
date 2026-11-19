# URETIMBANDI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretim bandı/hattı. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimBandi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `UretimBandiAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `UretimAsamaAdi_FID` | int | ✓ | → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `UretimAsamaAdi_FID` → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (5):**

- [URETIM](../tablolar/URETIM.md).`UretimBandi_FID`
- [URETIMGOREVSIRA](../tablolar/URETIMGOREVSIRA.md).`UretimBandi_FID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md).`UretimBandi_FID`
- [URETIMSIRASI](../tablolar/URETIMSIRASI.md).`UretimBandi_FID`
- [__URETIM](../tablolar/__URETIM.md).`UretimBandi_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMBANDI"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n2["__URETIM"] -->|UretimBandi_FID| n0["URETIMBANDI"]
    n3["URETIM"] -->|UretimBandi_FID| n0["URETIMBANDI"]
    n4["URETIMGOREVSIRA"] -->|UretimBandi_FID| n0["URETIMBANDI"]
    n5["URETIMPLAN"] -->|UretimBandi_FID| n0["URETIMBANDI"]
    n6["URETIMSIRASI"] -->|UretimBandi_FID| n0["URETIMBANDI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_UretimAsamaAdi_After_Delete](../triggerlar/TGR_UretimAsamaAdi_After_Delete.md)

**Okuyanlar (2):** [View_URETIM](../viewler/View_URETIM.md), [View_URETIMPLAN](../viewler/View_URETIMPLAN.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMBANDI | CLUSTERED | ✓ | ✓ | UretimBandi_ID |  |
| PK_URETIMBANDI | CLUSTERED | ✓ | ✓ | UretimBandi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:42 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:16 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:14 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:00 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:54 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:46 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMBANDI.md`</small>
