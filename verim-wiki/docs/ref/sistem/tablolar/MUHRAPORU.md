# MUHRAPORU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Muhasebe raporu ara tablosu (belge adı, seri no, tarih). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `BelgeAdi` | varchar(25) | ✓ |  |  |  |
| 2 | `Belge_FID` | int | ✓ |  |  |  |
| 3 | `SeriNo` | varchar(20) | ✓ |  |  |  |
| 4 | `BelgeTarihi` | datetime | ✓ |  |  |  |
| 5 | `Aciklama` | varchar(100) | ✓ |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Belge_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2014-12-30 21:44:07 |
| SQL·test | sistem | 0 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/MUHRAPORU.md`</small>
