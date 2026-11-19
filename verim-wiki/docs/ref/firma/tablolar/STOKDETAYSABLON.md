# STOKDETAYSABLON

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stoğa özel teknik detay konu/açıklama çiftleri (ör. AYAKLIK=METAL).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokDetaySablon_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 3 | `Konu` | varchar(25) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **98.9** |  |  |
| 4 | `Aciklama` | varchar(100) | ✓ |  |  |  | **100.0** |  |  |  |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKDETAYSABLON"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_STOKDETAYSABLON | CLUSTERED | ✓ | ✓ | StokDetaySablon_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokDetaySablon_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 9 | min `1` · max `9` |
    | Ürt·Elitra | 100.0% | 370 | min `2` · max `388` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | min `2861` · max `3098` |
    | Ürt·Elitra | 100.0% | 94 | min `12` · max `4487` |

??? abstract "Konu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 9 | `AYAKLIK` (1); `KOL` (1); `SIRT YASTIK RENGİ` (1); `TABLA` (1); `Ayak` (1); `Renk` (1); `Yükseklik` (1); `Boy` (1) |
    | Ürt·Elitra | 98.9% | 87 | `ayak` (41); `AYAK` (29); `TEKLİ KUMAŞ` (23); `3LÜ KUMAŞ` (21); `kanepe kumaş` (19); `yastıklar` (18); `AYAKLAR` (17); `TEKLİ KIRLENT` (15) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 9 | `METAL` (1); `KISA` (1); `PEMBE` (1); `VAR` (1); `Krom` (1); `Kırmızı` (1); `45` (1); `80` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:21 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:47 |
| Sip·V1 | siparis | 9 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:38 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:52 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:56 |
| Ürt·Elitra | uretim | 370 | 2026-01-05 08:08:26 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:31 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKDETAYSABLON.md`</small>
