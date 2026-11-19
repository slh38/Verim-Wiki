# URETIMSURECI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretim süreci şablonu. Boş; yerine 🟧 __URETIMSURECI.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimSureci_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `UretimSureciKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `UretimSureciAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (9):**

- [URETIM](../tablolar/URETIM.md).`UretimSureci_FID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md).`UretimSureci_FID`
- [URETIMRCT](../tablolar/URETIMRCT.md).`UretimSureci_FID`
- [URETIMRCTSURECLER](../tablolar/URETIMRCTSURECLER.md).`UretimSureci_FID`
- [URETIMSURECIDT](../tablolar/URETIMSURECIDT.md).`UretimSureci_FID`
- [__URETIM](../tablolar/__URETIM.md).`UretimSureci_FID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md).`UretimSureci_FID`
- [__URETIMRCTSURECLER](../tablolar/__URETIMRCTSURECLER.md).`UretimSureci_FID`
- [__URETIMSURECIDT](../tablolar/__URETIMSURECIDT.md).`UretimSureci_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIM"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    n2["__URETIMRCT"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    n3["__URETIMRCTSURECLER"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    n4["__URETIMSURECIDT"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    n5["URETIM"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    n6["URETIMPLAN"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    n7["URETIMRCT"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    n8["URETIMRCTSURECLER"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    n9["URETIMSURECIDT"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMSURECI | CLUSTERED | ✓ | ✓ | UretimSureci_ID |  |
| PK_URETIMSURECI | CLUSTERED | ✓ | ✓ | UretimSureci_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:44 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:18 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:16 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:55 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:47 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:07 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMSURECI.md`</small>
