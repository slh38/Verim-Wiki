# SMSAYARLAR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> SMS sağlayıcı ayarları (kullanıcı, parola, bayi kodu, API anahtarı; kimlik bilgisi, açık metin). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SMSAyarlar_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `SMSKULLAN` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `SMSSIFRE` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `SMSBAYIKODU` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `SMSFIRMAADI` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `SMSRedKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Apikey` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Apisecret` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK__SMSAYARLAR | CLUSTERED | ✓ | ✓ | SMSAyarlar_ID |  |
| PK_SMSAYARLAR | CLUSTERED | ✓ | ✓ | SMSAyarlar_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:38 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:28 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:33 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:12 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:11 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:53 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:51 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:43 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SMSAYARLAR.md`</small>
