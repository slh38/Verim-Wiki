# ARACLAR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Araç tanımları (sevkiyat/rota).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Araclar_ID` 🔑 identity | int |  |  |  | **100.0** |  |  |  |  |  |  |  |  |  |
| 2 | `FaturaListesi` | int | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 3 | `SiparisListesi` | int | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |
| 4 | `KasaIslemiListesi` | int | ✓ |  |  | · |  |  |  |  |  |  |  |  |  |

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
| PK__ARACLAR | CLUSTERED | ✓ | ✓ | Araclar_ID |  |
| PK_ARACLAR | CLUSTERED | ✓ | ✓ | Araclar_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Araclar_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:16 |
| Rest·Altın | restoran | 1 | 2020-08-21 14:02:47 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:51 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:54 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:15 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:35 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:27 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:47 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ARACLAR.md`</small>
