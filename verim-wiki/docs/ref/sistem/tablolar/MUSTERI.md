# MUSTERI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Lisans müşterisi kaydı (paket, kullanıcı sayısı, destek/yedekleme üyelik tarihi, iletişim, sürüm). Yalnız testte, boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Musteri_ID` 🔑 identity | int |  |  | – |  |
| 2 | `Musteri_UUID` | varchar(36) | ✓ |  | – |  |
| 3 | `MusteriNo` | varchar(10) | ✓ |  | – |  |
| 4 | `PaketAdi` | varchar(30) | ✓ |  | – |  |
| 5 | `KullaniciSayisi` | int | ✓ |  | – |  |
| 6 | `MusteriUnvani` | varchar(200) | ✓ |  | – |  |
| 7 | `SonDestekTarihi` | date | ✓ |  | – |  |
| 8 | `YedeklemeUyelikTarihi` | date | ✓ |  | – |  |
| 9 | `IlgiliAdi_1` | varchar(50) | ✓ |  | – |  |
| 10 | `IlgiliAdi_2` | varchar(50) | ✓ |  | – |  |
| 11 | `Telefon_1` | varchar(20) | ✓ |  | – |  |
| 12 | `Telefon_2` | varchar(20) | ✓ |  | – |  |
| 13 | `Adres` | varchar(200) | ✓ |  | – |  |
| 14 | `Ili` | varchar(20) | ✓ |  | – |  |
| 15 | `Ilce` | varchar(30) | ✓ |  | – |  |
| 16 | `VergiDairesi` | varchar(20) | ✓ |  | – |  |
| 17 | `VergiNo` | varchar(20) | ✓ |  | – |  |
| 18 | `email_1` | varchar(50) | ✓ |  | – |  |
| 19 | `email_2` | varchar(50) | ✓ |  | – |  |
| 20 | `VersiyonNo` | varchar(10) | ✓ |  | – |  |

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
| PK__MUSTERI | CLUSTERED | ✓ | ✓ | Musteri_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | **yok** | |
| SQL·test | sistem | 0 | 2026-08-25 12:10:57 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/MUSTERI.md`</small>
