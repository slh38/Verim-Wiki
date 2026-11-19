# BNKMUHKD

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka işlem türü ↔ muhasebe hesap kodu eşlemesi. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SIRA` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `BANKANO` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `HESAPDURUMU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `INDEKSI` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `MUHASEBEKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK_BNKMUHKD | CLUSTERED | ✓ | ✓ | SIRA |  |
| primary key | NONCLUSTERED |  | ✓ | SIRA |  |
| PK__BNKMUHKD__8A62CFB329572725 | CLUSTERED | ✓ | ✓ | SIRA |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:17 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:48 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:31 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:53 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:26 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BNKMUHKD.md`</small>
