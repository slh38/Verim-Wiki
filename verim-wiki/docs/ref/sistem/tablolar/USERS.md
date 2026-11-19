# USERS

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Eski (DOS dönemi) kullanıcı ve modül yetki tablosu (kullanıcı adı, parola alanları, modül bayrakları). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `SIRA` 🔑 identity | int |  |  |  |  |
| 2 | `FIRMANOSU` | smallint | ✓ |  |  |  |
| 3 | `USERNO` | smallint | ✓ |  |  |  |
| 4 | `USERNAME` | varchar(10) | ✓ |  |  |  |
| 5 | `PASWORD` | varchar(10) | ✓ |  |  |  |
| 6 | `PASWORD2` | varchar(10) | ✓ |  |  |  |
| 7 | `KIMLIK` | bit | ✓ |  |  |  |
| 8 | `KIMLIK2` | bit | ✓ |  |  |  |
| 9 | `CARI` | bit | ✓ |  |  |  |
| 10 | `CARI2` | bit | ✓ |  |  |  |
| 11 | `STOK` | bit | ✓ |  |  |  |
| 12 | `STOK2` | bit | ✓ |  |  |  |
| 13 | `STOKHRKT` | bit | ✓ |  |  |  |
| 14 | `STOKHRKT2` | bit | ✓ |  |  |  |
| 15 | `MUSTAHSIL` | bit | ✓ |  |  |  |
| 16 | `MUSTAHSIL2` | bit | ✓ |  |  |  |
| 17 | `ODEME` | bit | ✓ |  |  |  |
| 18 | `ODEME2` | bit | ✓ |  |  |  |
| 19 | `GIDER` | bit | ✓ |  |  |  |
| 20 | `GIDER2` | bit | ✓ |  |  |  |
| 21 | `RAPOR` | bit | ✓ |  |  |  |
| 22 | `RAPOR2` | bit | ✓ |  |  |  |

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
| PK__USER___8A62CFB304E4BC85 | CLUSTERED | ✓ | ✓ | SIRA |  |
| primary key | NONCLUSTERED |  | ✓ | SIRA |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/USERS.md`</small>
