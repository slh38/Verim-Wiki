# EFatura_Ayarlari

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> e-Fatura modülü ayar anahtarları (alan adı / açıklama). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `AlanAdi` | nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Aciklama` | nvarchar(250) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK_EFatura_Ayarlari | CLUSTERED | ✓ | ✓ | ID |  |
| PK__EFatura_Ayarlari | CLUSTERED | ✓ | ✓ | ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:07 |
| Rest·Altın | restoran | 0 | 2023-01-07 17:17:07 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:29 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:53 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:13 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:15 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:47 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:23 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EFatura_Ayarlari.md`</small>
