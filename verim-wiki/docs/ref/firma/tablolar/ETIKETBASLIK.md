# ETIKETBASLIK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Ekran etiketlerinin (form/nesne başlıkları) kullanıcı tarafından yeniden adlandırılması. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EtiketBaslik_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `FormAdi` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `NesneAdi` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `OrjinalBaslik` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `YeniBaslik` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK__ETIKETBASLIK | CLUSTERED | ✓ | ✓ | EtiketBaslik_ID |  |
| PK_ETIKETBASLIK | CLUSTERED | ✓ | ✓ | EtiketBaslik_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:23 |
| Rest·Altın | restoran | 0 | 2023-01-07 17:17:07 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:29 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:58 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:59 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:27 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:40 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:32 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:52 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ETIKETBASLIK.md`</small>
