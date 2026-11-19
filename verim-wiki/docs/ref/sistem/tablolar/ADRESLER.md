# ADRESLER

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Genel adres defteri (ad, şirket, telefon, e-posta). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Adresler_ID` 🔑 identity | int |  |  |  |  |
| 2 | `GRUBU` | varchar(20) | ✓ |  |  |  |
| 3 | `IL` | varchar(20) | ✓ |  |  |  |
| 4 | `ILCE` | varchar(20) | ✓ |  |  |  |
| 5 | `ADRES` | varchar(50) | ✓ |  |  |  |
| 6 | `EMAIL` | varchar(50) | ✓ |  |  |  |
| 7 | `ACIKLAMA` | varchar(50) | ✓ |  |  |  |
| 8 | `NOTLAR` | text | ✓ |  |  |  |
| 9 | `KODU` | varchar(20) | ✓ |  |  |  |
| 10 | `OZELKOD` | varchar(20) | ✓ |  |  |  |
| 11 | `OZELKOD2` | varchar(20) | ✓ |  |  |  |
| 12 | `OZELKOD3` | varchar(20) | ✓ |  |  |  |
| 13 | `KAYITTARIHI` | datetime | ✓ |  |  |  |
| 14 | `ISTELEFONU1` | varchar(20) | ✓ |  |  |  |
| 15 | `ISTELEFONU2` | varchar(20) | ✓ |  |  |  |
| 16 | `FAXNO` | varchar(20) | ✓ |  |  |  |
| 17 | `CEPNO` | varchar(20) | ✓ |  |  |  |
| 18 | `CEPNO2` | varchar(20) | ✓ |  |  |  |
| 19 | `ADISOYADI` | varchar(75) | ✓ |  |  |  |
| 20 | `SIRKETUNVANI` | varchar(75) | ✓ |  |  |  |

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
| PK__ADRESLER__8A62CFB37F60ED59 | CLUSTERED | ✓ | ✓ | Adresler_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Adresler_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/ADRESLER.md`</small>
