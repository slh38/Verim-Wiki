# MEMTABLE2

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Geçici / Teknik Tablolar](../moduller/gecici.md) · **Belge durumu:** ✏️ taslak

> MEMTABLE'ın ikinci kopyası. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BOYUT_X` | varchar(50) |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Asorti` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Y01` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Y02` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Y03` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Y04` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Y05` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Y06` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Y07` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Y08` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Y09` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Y10` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Y11` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `Y12` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Y13` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `Y14` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `Y15` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Y16` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Y17` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `Y18` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `Y19` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `Y20` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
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
| PK__MEMTABLE2 | CLUSTERED | ✓ | ✓ | BOYUT_X |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:30 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:44 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:05 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:05 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:40 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:46 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:38 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:57 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MEMTABLE2.md`</small>
