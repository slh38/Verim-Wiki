# FIFODEGERI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> FIFO maliyet hesaplama sonuçları (hareket bazında kalan miktar, FIFO değeri, hareketli ortalama). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FifoDegeri_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Tarih` | date | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Fis_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `FisDT_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `FisTuru` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `IslemKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `GirenMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `CikanMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `DvzBirimMaliyet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `SatisMaliyeti` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `TKalanMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `FifoDegeri` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `HareketliOrtalama` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `SonAlisFiyati` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Fis_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FisDT_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FIFODEGERI"] -->|StokKart_FID| n1["STOKKART"]
    n0["FIFODEGERI"] -->|Fis_FID| n2["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FIFODEGERI | CLUSTERED | ✓ | ✓ | FifoDegeri_ID |  |
| PK_FIFODEGERI | CLUSTERED | ✓ | ✓ | FifoDegeri_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:24 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:00 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:00 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:30 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:42 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:33 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:53 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FIFODEGERI.md`</small>
