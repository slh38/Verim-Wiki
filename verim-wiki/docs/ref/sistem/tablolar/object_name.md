# object_name

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> ViewProcGuncel ile aynı yapı (nesne tanımı, güncelleme tipi, öncelik). Yalnız testte, boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `object_id` | int |  |  | – |  |
| 2 | `definition` | text | ✓ |  | – |  |
| 3 | `name` | varchar(50) | ✓ |  | – |  |
| 4 | `type` | varchar(5) | ✓ |  | – |  |
| 5 | `upt_tip` | varchar(20) | ✓ |  | – |  |
| 6 | `oncelik` | varchar(20) | ✓ |  | – |  |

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
| PK__object_name | CLUSTERED | ✓ | ✓ | object_id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | **yok** | |
| SQL·test | sistem | 0 | 2026-06-02 13:36:58 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/object_name.md`</small>
