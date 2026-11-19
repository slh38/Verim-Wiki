# MEMTABLE

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Geçici / Teknik Tablolar](../moduller/gecici.md) · **Belge durumu:** ✏️ taslak

> Beden/renk (alt stok) asorti ızgarası için geçici tablo (BOYUT_X, Y01-Y20). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BOYUT_X` | varchar(50) |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Asorti` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Y01` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Y02` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Y03` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Y04` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Y05` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Y06` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Y07` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Y08` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Y09` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Y10` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Y11` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `Y12` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Y13` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `Y14` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `Y15` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Y16` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Y17` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `Y18` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `Y19` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `Y20` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `Boyut_X_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Boyut_X_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__MEMTABLE | CLUSTERED | ✓ | ✓ | BOYUT_X |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:30 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:05 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:05 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:40 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:46 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:38 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:57 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MEMTABLE.md`</small>
