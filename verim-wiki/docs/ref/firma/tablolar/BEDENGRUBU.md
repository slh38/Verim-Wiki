# BEDENGRUBU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Beden grupları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BedenGrubu_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `BedenKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (4):**

- [ALTSTOKBEDENTANIMI](../tablolar/ALTSTOKBEDENTANIMI.md).`BedenGrubu_FID`
- [ASORTI](../tablolar/ASORTI.md).`BedenGrubu_FID`
- [BEDENTANIMI](../tablolar/BEDENTANIMI.md).`BedenGrubu_FID`
- [STOKKART](../tablolar/STOKKART.md).`BedenGrubu_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTSTOKBEDENTANIMI"] -->|BedenGrubu_FID| n1["BEDENGRUBU"]
    n2["ASORTI"] -->|BedenGrubu_FID| n1["BEDENGRUBU"]
    n3["BEDENTANIMI"] -->|BedenGrubu_FID| n1["BEDENGRUBU"]
    n4["STOKKART"] -->|BedenGrubu_FID| n1["BEDENGRUBU"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BEDENGRUBU | CLUSTERED | ✓ | ✓ | BedenGrubu_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:25 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:39 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:54 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:58 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:27 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:32 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:33 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BEDENGRUBU.md`</small>
