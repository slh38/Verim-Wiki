# ALTSTOKYATAY

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Eski varyant yatay boyut tanımı. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokYatay_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `AltStokYatay` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Inactive` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__ALTSTOKYATAY | CLUSTERED | ✓ | ✓ | AltStokYatay_ID |  |
| PK_ALTSTOKBASLIKX | CLUSTERED | ✓ | ✓ | AltStokYatay_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:16 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:47 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:51 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:54 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:15 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:35 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:27 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:47 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTSTOKYATAY.md`</small>
