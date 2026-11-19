# ANIMSAT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Hatırlatma/görev tablosunun sistem kopyası (firma DB'deki ANIMSAT ile aynı yapı). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Animsat_ID` 🔑 identity | int |  |  |  |  |
| 2 | `TARIH` | datetime | ✓ |  |  |  |
| 3 | `SAAT` | datetime | ✓ |  |  |  |
| 4 | `ANIMSATARIH` | datetime | ✓ |  |  |  |
| 5 | `ANIMSASAAT` | datetime | ✓ |  |  |  |
| 6 | `ANIMSATICI` | datetime | ✓ |  |  |  |
| 7 | `GRUBU` | varchar(20) | ✓ |  |  |  |
| 8 | `ANIMSAT` | bit | ✓ |  |  |  |
| 9 | `GOREVSAHIBI` | varchar(30) | ✓ |  |  |  |
| 10 | `GOREVZAMANI` | datetime | ✓ |  |  |  |
| 11 | `GOREVTAMAM` | bit | ✓ |  |  |  |
| 12 | `NOTLAR` | text | ✓ |  |  |  |
| 13 | `CARINO` | int | ✓ |  |  |  |
| 14 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  |
| 15 | `TUTARI` | float | ✓ |  |  |  |
| 16 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |
| 17 | `TURU` | varchar(20) | ✓ |  |  |  |
| 18 | `ACIKLAMA2` | varchar(51) | ✓ |  |  |  |
| 19 | `ACIKLAMA3` | varchar(51) | ✓ |  |  |  |
| 20 | `OZELKOD` | varchar(25) | ✓ |  |  |  |
| 21 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |
| 22 | `ISLEMTURU` | varchar(25) | ✓ |  |  |  |
| 23 | `DURUMU` | varchar(20) | ✓ |  |  |  |
| 24 | `DURUMTARIHI` | datetime | ✓ |  |  |  |
| 25 | `KAYITTARIHI` | datetime | ✓ |  |  |  |
| 26 | `KULLANICIID` | int | ✓ |  |  |  |
| 27 | `EKLEYENID` | int | ✓ |  |  |  |
| 28 | `HESAPADI` | varchar(75) | ✓ |  |  |  |
| 29 | `TAMAMTARIHI` | datetime | ✓ |  |  |  |
| 30 | `ISLEMKODU` | varchar(5) | ✓ |  |  |  |
| 31 | `ONAY` | varchar(1) | ✓ |  |  |  |
| 32 | `HESAPKODU` | varchar(30) | ✓ |  |  |  |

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
| PK__ANIMSAT__8A62CFB31273C1CD | CLUSTERED | ✓ | ✓ | Animsat_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Animsat_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/ANIMSAT.md`</small>
