# MUHENVDEFTERI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Envanter defteri dökümü için geçici tablo (aktif/pasif tarafı sıra no, hesap kodu/adı, tutar). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `MuhEnvDefteri_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `SiraNoA` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `HesapKoduA` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `HesapAdiA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Borc` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `SiraNoP` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `HesapKoduP` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `TutariP` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Alacak` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK__MUHENVDEFTERI | CLUSTERED | ✓ | ✓ | MuhEnvDefteri_ID |  |
| PK_MUHENVDEFTERI | CLUSTERED | ✓ | ✓ | MuhEnvDefteri_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:31 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:05 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:05 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:41 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:46 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:38 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:58 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MUHENVDEFTERI.md`</small>
