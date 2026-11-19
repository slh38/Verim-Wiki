# STRBRLT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Barkod/terazi okuma ara tablosu. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `SIRA` 🔑 identity | int |  |  |  |  |
| 2 | `TURU` | varchar(10) | ✓ |  |  |  |
| 3 | `BARKODU` | varchar(30) | ✓ |  |  |  |
| 4 | `KODU` | varchar(30) | ✓ |  |  |  |
| 5 | `MIKTAR` | float | ✓ |  |  |  |
| 6 | `ISLEMNO` | int | ✓ |  |  |  |
| 7 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |
| 8 | `BIRIMFIYAT` | float | ✓ |  |  |  |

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
| PK__STRBRLT__8A62CFB374AE54BC | CLUSTERED | ✓ | ✓ | SIRA |  |
| primary key | NONCLUSTERED |  | ✓ | SIRA |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/STRBRLT.md`</small>
