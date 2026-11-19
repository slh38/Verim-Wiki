# GRPFIYAT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Eski grup fiyat hesaplama tablosu (cari grubu, çarpan, iskonto, yuvarlama). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `GrpFiyat_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `GRUBU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `ALINACAKFIYAT` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `FIYATCARPANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `ISKONTO` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `YUVARLAMA` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `STOKADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `FIYAT` | float | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `KDVDURUMU` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["GRPFIYAT"] -->|CariKart_FID| n1["CARIKART"]
    n0["GRPFIYAT"] -->|StokKart_FID| n2["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__GRPFIYAT | CLUSTERED | ✓ | ✓ | GrpFiyat_ID |  |
| primary key | NONCLUSTERED |  | ✓ | GrpFiyat_ID |  |
| PK__GRPFIYAT__8A62CFB308B54D69 | CLUSTERED | ✓ | ✓ | GrpFiyat_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:14 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:33 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:43 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:35 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/GRPFIYAT.md`</small>
