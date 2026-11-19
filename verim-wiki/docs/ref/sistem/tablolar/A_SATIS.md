# A_SATIS

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> El terminali/hızlı satış ara tablosu (barkod, miktar, fiyat, plasiyer, fiş no). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  |  |  |
| 2 | `ISLEMTARIHI` | datetime | ✓ |  |  |  |
| 3 | `BARKOD` | varchar(14) | ✓ |  |  |  |
| 4 | `STOKADI` | varchar(19) | ✓ |  |  |  |
| 5 | `MIKTAR` | float | ✓ |  |  |  |
| 6 | `I_MIKTAR` | float | ✓ |  |  |  |
| 7 | `FIYAT` | float | ✓ |  |  |  |
| 8 | `TUTARI` | float | ✓ |  |  |  |
| 9 | `BIRIMI` | varchar(10) | ✓ |  |  |  |
| 10 | `ONAY` | bit | ✓ |  |  |  |
| 11 | `SAAT` | time | ✓ |  |  |  |
| 12 | `PLASIYER` | varchar(20) | ✓ |  |  |  |
| 13 | `FISNO` | varchar(10) | ✓ |  |  |  |
| 14 | `ACIKLAMA` | varchar(20) | ✓ |  |  |  |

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
| PK__A_SATIS__3214EC271A14E395 | CLUSTERED | ✓ | ✓ | ID |  |
| primary key | NONCLUSTERED |  | ✓ | ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2014-12-30 21:44:08 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/A_SATIS.md`</small>
