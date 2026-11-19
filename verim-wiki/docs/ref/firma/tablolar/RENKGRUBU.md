# RENKGRUBU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Renk grupları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `RenkGrubu_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `RenkKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (2):**

- [ALTSTOKRENKTANIMI](../tablolar/ALTSTOKRENKTANIMI.md).`RenkGrubu_FID`
- [STOKKART](../tablolar/STOKKART.md).`RenkGrubu_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTSTOKRENKTANIMI"] -->|RenkGrubu_FID| n1["RENKGRUBU"]
    n2["STOKKART"] -->|RenkGrubu_FID| n1["RENKGRUBU"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__RENKGRUBU | CLUSTERED | ✓ | ✓ | RenkGrubu_ID |  |
| PK_RENKGRUBU | CLUSTERED | ✓ | ✓ | RenkGrubu_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:35 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:28 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:32 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:09 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:08 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:48 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:49 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:41 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:01 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/RENKGRUBU.md`</small>
