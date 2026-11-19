# RTLGRUP

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

> Perakende (retail) POS ekranı buton grupları — grup adı ve ızgara boyutu (satır × sütun). Sadece V21'de.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `RtlGrup_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 2 | `GrupAdi` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 3 | `SatirSayisi` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 4 | `SutunSayisi` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |
| 5 | `Yukseklik` | smallint | ✓ |  | · |  |  |  |  |  |  |  |  |  |  |
| 6 | `Kullan` | bit | ✓ |  | **100.0** |  |  |  |  |  |  |  |  |  |  |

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
| PK_RTLGRUP | CLUSTERED | ✓ | ✓ | RtlGrup_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "RtlGrup_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | min `1` · max `5` |

??? abstract "GrupAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `Grup5` (1); `Grup4` (1); `Grup3` (1); `Grup2` (1); `Grup1` (1) |

??? abstract "SatirSayisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `3` (5) |

??? abstract "SutunSayisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `3` (5) |

??? abstract "Kullan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 5 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:43 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:49 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:35 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:16 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:39 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/RTLGRUP.md`</small>
