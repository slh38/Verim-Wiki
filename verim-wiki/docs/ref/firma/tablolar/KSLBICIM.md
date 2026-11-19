# KSLBICIM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Listelerde koşullu biçimlendirme (en çok 5 koşul ve renk). Boş; VerimSQL.KOSULLUBICIM kullanılıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SIRA` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `LISTEADI` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `AKTIF` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `ALAN1` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `ALAN2` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `ALAN3` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `ESIT1` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `ESIT2` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `ESIT3` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `EDER1` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `EDER2` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `EDER3` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `RENK1` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `RENK2` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `RENK3` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `ALAN4` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `ALAN5` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `ESIT4` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `ESIT5` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `EDER4` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `EDER5` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `RENK4` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `RENK5` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK__KSLBICIM | CLUSTERED | ✓ | ✓ | SIRA |  |
| primary key | NONCLUSTERED |  | ✓ | SIRA |  |
| PK__KSLBICIM__8A62CFB32EDAF651 | CLUSTERED | ✓ | ✓ | SIRA |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:38 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:45 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:37 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KSLBICIM.md`</small>
