# BAGLIBELGE

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Bir karta (cari, stok, belge) bağlanan dış belge/dosya kaydı — belge adı, açıklama ve barkod.

## Açıklama

Kolonlar: `KartTuru` (bağlı kartın türü), `BagliKart_FID` (o karttaki ID), `BelgeAdi`, `Aciklama`, `Barkodu`. Polimorfik bağlantı (KartTuru + ID). GeraPOSWeb'de `BagliBelgesController` var. Neredeyse kullanılmıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BagliBelge_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  | **100.0** |
| 2 | `KartTuru` | varchar(25) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  | **100.0** |
| 3 | `BelgeAdi` | varchar(255) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  | **100.0** |
| 4 | `BagliKart_FID` | int | ✓ |  |  |  | **100.0** |  |  |  |  |  | **80.0** |  | **100.0** |
| 5 | `Aciklama` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  | · |  | · |
| 6 | `Barkodu` | varchar(30) | ✓ |  |  |  | · |  |  |  |  |  | · |  | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BagliKart_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BAGLIBELGE | CLUSTERED | ✓ | ✓ | BagliBelge_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BagliBelge_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 5 | min `3` · max `9` |
    | Ürt·Brango | 100.0% | 2 | min `4` · max `5` |

??? abstract "KartTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Fatura` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Cari` (5) |
    | Ürt·Brango | 100.0% | 1 | `Cari` (2) |

??? abstract "BelgeAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `logggoo.jpg` (1) |
    | Ürt·Elitra | 100.0% | 5 | `1-6 Masraf_Ozet_Gruba_Gore_Borc_Alacak_Liste.xlsx` (1); `Yakar Mobilya.jpeg` (1); `Mustafa Yakar- Yakar Mobilya.jpeg` (1); `BANKA BİLGİLERİ.pdf` (1); `cec18f67-3f08-4b50-bbf8-489c8533da7d.jpg` (1) |
    | Ürt·Brango | 100.0% | 2 | `WhatsApp Görsel 2024-10-21 saat 15.56.42_4bfd6bfa.` (1); `WhatsApp Görsel 2024-10-21 saat 15.56.43_a7c0e0d3.` (1) |

??? abstract "BagliKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `15364` · max `15364` |
    | Ürt·Elitra | 80.0% | 3 | min `0` · max `735` |
    | Ürt·Brango | 100.0% | 1 | min `3022` · max `3022` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 1 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:43 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:05 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 5 | 2026-01-05 08:08:44 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:21 |
| Ürt·Brango | uretim | 2 | 2026-01-05 10:45:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BAGLIBELGE.md`</small>
