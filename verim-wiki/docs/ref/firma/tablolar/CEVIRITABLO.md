# CEVIRITABLO

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Tablo alanı başlık çevirileri. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CeviriTablo_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `TabloAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `AlanAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Turkce` | nvarchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Ingilizce` | nvarchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Almanca` | nvarchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Flemenkce` | nvarchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Kurtce` | nvarchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK__CEVIRITABLO | CLUSTERED | ✓ | ✓ | CeviriTablo_ID |  |
| PK_CEVIRITABLO | CLUSTERED | ✓ | ✓ | CeviriTablo_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:19 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:55 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:56 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:21 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:38 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:30 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:49 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CEVIRITABLO.md`</small>
