# TRENDYOLKATEGORI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Çekirdek Trendyol kategori listesi. Boş — yerine 🟧 __TY_KATEGORI kullanılıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TrendyolKategori_ID` | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `ParentID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `KategoriAdi` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK__TRENDYOLKATEGORI | CLUSTERED | ✓ | ✓ | TrendyolKategori_ID |  |
| PK_TRENDYOLKATEGORI | CLUSTERED | ✓ | ✓ | TrendyolKategori_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:41 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:35 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:15 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:13 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:59 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:53 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:46 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TRENDYOLKATEGORI.md`</small>
