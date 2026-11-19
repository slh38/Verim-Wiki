# WEBMARKAKATEGORI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Çekirdek web marka-kategori eşleşmesi. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `WebMarkaKategori_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `MagazaAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Marka_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Kategori_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Marka_FID` → ❓ _hedef bulunamadı_
- `Kategori_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["WEBMARKAKATEGORI"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__WEBMARKAKATEGORI | CLUSTERED | ✓ | ✓ | WebMarkaKategori_ID |  |
| PK_WEBMARKA | CLUSTERED | ✓ | ✓ | WebMarkaKategori_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:44 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:19 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:16 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:05 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:56 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:48 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:07 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/WEBMARKAKATEGORI.md`</small>
