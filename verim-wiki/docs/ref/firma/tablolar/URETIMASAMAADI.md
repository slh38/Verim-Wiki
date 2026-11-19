# URETIMASAMAADI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: aşama adları. Boş; yerine 🟧 __URETIMASAMAADI.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimAsamaAdi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `AsamaKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `AsamaAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (14):**

- [ASAMARCT](../tablolar/ASAMARCT.md).`UretimAsamaAdi_FID`
- [ASAMAURT](../tablolar/ASAMAURT.md).`UretimAsamaAdi_FID`
- [URETIMASAMA](../tablolar/URETIMASAMA.md).`UretimAsamaAdi_FID`
- [URETIMBANDI](../tablolar/URETIMBANDI.md).`UretimAsamaAdi_FID`
- [URETIMGOREVSIRA](../tablolar/URETIMGOREVSIRA.md).`UretimAsamaAdi_FID`
- [URETIMSIRASI](../tablolar/URETIMSIRASI.md).`UretimAsamaAdi_FID`
- [URETIMSURECIDT](../tablolar/URETIMSURECIDT.md).`UretimAsamaAdi_FID`
- [URTASAMAHAREKETI](../tablolar/URTASAMAHAREKETI.md).`UretimAsamaAdi_FID`
- [__ASAMAURT](../tablolar/__ASAMAURT.md).`UretimAsamaAdi_FID`
- [__ASAMAURTRCT](../tablolar/__ASAMAURTRCT.md).`UretimAsamaAdi_FID`
- [__URETIMASAMA](../tablolar/__URETIMASAMA.md).`UretimAsamaAdi_FID`
- [__URETIMBANDI](../tablolar/__URETIMBANDI.md).`UretimAsamaAdi_FID`
- [__URETIMSURECIDT](../tablolar/__URETIMSURECIDT.md).`UretimAsamaAdi_FID`
- [__URTASAMAHAREKETI](../tablolar/__URTASAMAHAREKETI.md).`UretimAsamaAdi_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__ASAMAURT"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n2["__ASAMAURTRCT"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n3["__URETIMASAMA"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n4["__URETIMBANDI"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n5["__URETIMSURECIDT"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n6["__URTASAMAHAREKETI"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n7["ASAMARCT"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n8["ASAMAURT"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n9["URETIMASAMA"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n10["URETIMBANDI"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n11["URETIMGOREVSIRA"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n12["URETIMSIRASI"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n13["URETIMSURECIDT"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    n14["URTASAMAHAREKETI"] -->|UretimAsamaAdi_FID| n1["URETIMASAMAADI"]
    style n1 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_UretimAsamaAdi_After_Delete](../triggerlar/TGR_UretimAsamaAdi_After_Delete.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_URETIMSURECIDT](../viewler/View_URETIMSURECIDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMASAMAADI | CLUSTERED | ✓ | ✓ | UretimAsamaAdi_ID |  |
| PK_URETIMASAMAADI | CLUSTERED | ✓ | ✓ | UretimAsamaAdi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:24 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMASAMAADI.md`</small>
