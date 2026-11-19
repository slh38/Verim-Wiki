# TAKSITSABLON

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Taksit şablonu (taksit sayısı/aralığı). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TaksitSablon_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `KODU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `ACIKLAMA` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `PESINAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `AYLIKFAIZ` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `ODEMEGUNU` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `TAKSITSAYISI` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `TAKSITTUTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `VARSAYILAN` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK__TAKSITSABLON | CLUSTERED | ✓ | ✓ | TaksitSablon_ID |  |
| primary key | NONCLUSTERED |  | ✓ | TaksitSablon_ID |  |
| PK__TAKSABL__8A62CFB332767D0B | CLUSTERED | ✓ | ✓ | TaksitSablon_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:58 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:53 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:45 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TAKSITSABLON.md`</small>
