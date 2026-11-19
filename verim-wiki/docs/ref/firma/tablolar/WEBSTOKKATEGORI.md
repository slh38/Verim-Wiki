# WEBSTOKKATEGORI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Çekirdek web stok-kategori eşleşmesi. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `WebStokKategori_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKategori_FID` | int | ✓ | → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokKategori_FID` → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["WEBSTOKKATEGORI"] -->|StokKart_FID| n1["STOKKART"]
    n0["WEBSTOKKATEGORI"] -->|StokKategori_FID| n2["STOKKATEGORI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__WEBSTOKKATEGORI | CLUSTERED | ✓ | ✓ | WebStokKategori_ID |  |
| PK_WEBSTOKKATEGORI | CLUSTERED | ✓ | ✓ | WebStokKategori_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:45 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:19 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:16 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:06 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:56 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:48 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:08 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/WEBSTOKKATEGORI.md`</small>
