# ViewProcGuncel

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Sürüm güncellemesinde çalıştırılacak view/prosedür tanımları (definition, tür, öncelik). Yalnız testte, boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `object_id` | int |  |  | – |  |
| 2 | `definition` | nvarchar(max) | ✓ |  | – |  |
| 3 | `name` | sysname | ✓ |  | – |  |
| 4 | `type` | char(2) | ✓ |  | – |  |
| 5 | `upt_tip` | varchar(6) |  |  | – |  |
| 6 | `oncelik` | varchar(1) |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | **yok** | |
| SQL·test | sistem | 0 | 2025-11-24 12:10:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/ViewProcGuncel.md`</small>
