# ViewProcGuncel

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Geçici / Teknik Tablolar](../moduller/gecici.md) · **Belge durumu:** ✏️ taslak

> Sürüm güncellemesinde çalıştırılacak view/prosedür tanımları (VerimSQL'deki ile aynı yapı). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `object_id` | int |  |  | – | – |  | – | – |  | – | – | – | – | – |
| 2 | `definition` | nvarchar(max) | ✓ |  | – | – |  | – | – |  | – | – | – | – | – |
| 3 | `name` | sysname | ✓ |  | – | – |  | – | – |  | – | – | – | – | – |
| 4 | `type` | char(2) | ✓ |  | – | – |  | – | – |  | – | – | – | – | – |
| 5 | `upt_tip` | varchar(6) |  |  | – | – |  | – | – |  | – | – | – | – | – |
| 6 | `oncelik` | varchar(1) |  |  | – | – |  | – | – |  | – | – | – | – | – |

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
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | **yok** | |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | 0 | 2025-01-02 13:36:44 |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ViewProcGuncel.md`</small>
