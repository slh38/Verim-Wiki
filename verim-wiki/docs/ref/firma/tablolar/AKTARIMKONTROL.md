# AKTARIMKONTROL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Aktarım (senkron) için tablo başına son değişiklik damgası (Tablo, SonDegisen). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AktarimKontrol_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Tablo` | nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `SonDegisen` | binary(1) / varbinary(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK__AKTARIMKONTROL | CLUSTERED | ✓ | ✓ | AktarimKontrol_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-04-06 23:28:47 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:31 |
| Sip·V1 | siparis | 0 | 2026-02-24 11:09:53 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:51:48 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:27 |
| Topt·V8 | toptan | 0 | 2026-03-12 14:45:15 |
| eTic·Adım | eticaret | 0 | 2026-03-23 15:24:14 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:55:16 |
| Ürt·Elitra | uretim | 0 | 2026-02-21 14:16:17 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:29:53 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/AKTARIMKONTROL.md`</small>
