# URETIMGOREVSIRA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretim görev sırası. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimGorevSira_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `UretimAsamaAdi_FID` | int | ✓ | → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `UretimBandi_FID` | int | ✓ | → [URETIMBANDI](../tablolar/URETIMBANDI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `UretimAsamaAdi_FID` → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_
- `UretimBandi_FID` → [URETIMBANDI](../tablolar/URETIMBANDI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMGOREVSIRA"] -->|Uretim_FID| n1["URETIM"]
    n0["URETIMGOREVSIRA"] -->|UretimAsamaAdi_FID| n2["URETIMASAMAADI"]
    n0["URETIMGOREVSIRA"] -->|UretimBandi_FID| n3["URETIMBANDI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMGOREVSIRA | CLUSTERED | ✓ | ✓ | UretimGorevSira_ID |  |
| PK_URETIMGOREVSIRA | CLUSTERED | ✓ | ✓ | UretimGorevSira_ID |  |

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
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:01 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:54 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:46 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:06 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMGOREVSIRA.md`</small>
