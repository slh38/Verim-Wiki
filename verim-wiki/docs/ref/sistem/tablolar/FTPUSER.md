# FTPUSER

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> FTP yükleme kullanıcısı (kullanıcı adı, parola, ekstre/sipariş/yedek yükleme aralığı). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Ftpuser_id` 🔑 identity | int |  |  |  |  |
| 2 | `Username` | varchar(20) | ✓ |  |  |  |
| 3 | `Pass` | varchar(20) | ✓ |  |  |  |
| 4 | `EkstreUpdateInterval` | int | ✓ |  |  |  |
| 5 | `OrderUpdateInterval` | int | ✓ |  |  |  |
| 6 | `BackupInterval` | int | ✓ |  |  |  |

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
| PK__FTPUSER__5F6EFC03440B1D61 | CLUSTERED | ✓ | ✓ | Ftpuser_id |  |
| primary key | NONCLUSTERED |  | ✓ | Ftpuser_id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/FTPUSER.md`</small>
