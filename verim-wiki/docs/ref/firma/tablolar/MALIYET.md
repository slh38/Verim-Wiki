# MALIYET

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Maliyet raporu çalışma tablosu (alış-satış eşleştirme). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Maliyet_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 1 | `MIKTAR` | decimal(18,0) / decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `FIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `TOPLAM` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `STOKADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `SIRA` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `SATFATURAID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `ALSFATURAID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `SATISID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `ALISID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `STOKNO` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `ISLEMKODU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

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
| PK__MALIYET | CLUSTERED | ✓ | ✓ | Maliyet_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:38 |
| Rest·Altın | restoran | 0 | 2026-09-08 15:38:09 |
| Sip·V1 | siparis | 0 | 2026-10-05 18:17:44 |
| Rest·V2 | restoran | 0 | 2026-10-05 18:21:41 |
| Mezb·V3 | mezbaha | 0 | 2026-10-05 18:23:01 |
| Topt·V8 | toptan | 0 | 2026-10-05 18:24:26 |
| eTic·Adım | eticaret | 0 | 2026-09-11 21:47:04 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:11 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:00 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:37 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:59:06 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MALIYET.md`</small>
