# ETicaretEntegrasyon

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Firma başına e-ticaret satıcı ID'si ve API anahtar/gizli anahtarı (kimlik bilgisi). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `FirmaID` | int |  |  |  |  |
| 2 | `SaticiID` | int |  |  |  |  |
| 3 | `APIKey` | varchar(100) |  |  |  |  |
| 4 | `APISecret` | varchar(100) |  |  |  |  |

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
| UQ__ETicaret__CD9C5ECEA6E8F359 | NONCLUSTERED |  | ✓ | FirmaID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2024-11-04 11:50:45 |
| SQL·test | sistem | 0 | 2025-02-24 13:09:09 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/ETicaretEntegrasyon.md`</small>
