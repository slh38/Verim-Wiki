# KANTAR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kantar tartım kaydı (plaka, dorse, 1. ve 2. tartım, net ağırlık, randıman, cari, stok, irsaliye). Boş (mezbaha/hububat için tasarlanmış).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Kantar_ID` 🔑 identity | int |  |  |  |  |
| 2 | `PlakaNo` | varchar(20) | ✓ |  |  |  |
| 3 | `DorseNo` | varchar(20) | ✓ |  |  |  |
| 4 | `Tarih_1` | datetime | ✓ |  |  |  |
| 5 | `Saat_1` | time | ✓ |  |  |  |
| 6 | `Tarih_2` | datetime | ✓ |  |  |  |
| 7 | `Saat_2` | time | ✓ |  |  |  |
| 8 | `Agirlik_1` | decimal(18,6) | ✓ |  |  |  |
| 9 | `Agirlik_2` | decimal(18,6) | ✓ |  |  |  |
| 10 | `NetAgirlik` | decimal(18,6) | ✓ |  |  |  |
| 11 | `HesapAdi` | varchar(100) | ✓ |  |  |  |
| 12 | `Randiman` | decimal(18,6) | ✓ |  |  |  |
| 13 | `AmbarNo` | smallint | ✓ |  |  |  |
| 14 | `MalCinsi` | varchar(50) | ✓ |  |  |  |
| 15 | `MusteriAdi` | varchar(50) | ✓ |  |  |  |
| 16 | `Aciklama` | varchar(100) | ✓ |  |  |  |
| 17 | `MakbuzNo` | varchar(20) | ✓ |  |  |  |
| 18 | `CariKart_FID` | int | ✓ |  |  |  |
| 19 | `Durumu` | varchar(20) | ✓ |  |  |  |
| 20 | `StokKart_FID` | int | ✓ |  |  |  |
| 21 | `Irsaliye_FID` | int | ✓ |  |  |  |
| 22 | `EskiTartim_1` | decimal(18,6) | ✓ |  |  |  |
| 23 | `EskiTartim_2` | decimal(18,6) | ✓ |  |  |  |
| 24 | `Adedi` | int | ✓ |  |  |  |
| 25 | `BirimFiyat` | decimal(18,6) | ✓ |  |  |  |
| 26 | `IslemTipi` | varchar(10) | ✓ |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → ❓ _hedef bulunamadı_
- `Irsaliye_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_KANTAR | CLUSTERED | ✓ | ✓ | Kantar_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2020-01-01 00:10:01 |
| SQL·test | sistem | 0 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KANTAR.md`</small>
