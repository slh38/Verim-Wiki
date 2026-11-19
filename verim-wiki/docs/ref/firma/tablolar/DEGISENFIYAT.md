# DEGISENFIYAT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Fiyat değişikliği geçmişi: stok, fiyat grubu, yeni fiyat, tarih/saat, birim. V21 26.309, V3 25. Yazan nesne veritabanında yok (masaüstü uygulama ya da pazar yeri fiyat güncellemesi).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DegisenFiyat_ID` 🔑 identity | int |  |  | **100.0** |  |  |  | **100.0** |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  | **100.0** |  |  |  |  |  |  |
| 3 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | **100.0** |  |  |  | **100.0** |  |  |  |  |  |  |
| 4 | `YeniFiyat` | decimal(18,6) | ✓ |  | **100.0** |  |  |  | **100.0** |  |  |  |  |  |  |
| 5 | `Tarih` | datetime | ✓ |  | **100.0** |  |  |  | **100.0** |  |  |  |  |  |  |
| 6 | `Saat` | time | ✓ |  | **100.0** |  |  |  | **100.0** |  |  |  |  |  |  |
| 7 | `Birimi` | varchar(10) | ✓ |  | **100.0** |  |  |  | **100.0** |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEGISENFIYAT"] -->|StokKart_FID| n1["STOKKART"]
    n0["DEGISENFIYAT"] -->|FiyatGrubu_FID| n2["FIYATGRUBU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DEGISENFIYAT | CLUSTERED | ✓ | ✓ | DegisenFiyat_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DegisenFiyat_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `26438` |
    | Mezb·V3 | 100.0% | 25 | min `1` · max `25` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1263 | min `42` · max `301954` |
    | Mezb·V3 | 100.0% | 25 | min `1018` · max `3102` |

??? abstract "FiyatGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 8 | min `-4` · max `20` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |

??? abstract "YeniFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2463 | `1689.99` (24); `1349.99` (21); `1829.99` (21); `1120` (20); `1544.99` (19); `2599.99` (16); `2470` (16); `1425` (16) |
    | Mezb·V3 | 100.0% | 22 | `950` (3); `850` (2); `750` (1); `650` (1); `900` (1); `800` (1); `700` (1); `600` (1) |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 58 | min `2026-01-17T00:00:00` · max `2026-11-18T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-10-07T00:00:00` · max `2026-10-07T00:00:00` |

??? abstract "Saat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 572 | min `09:14:13` · max `22:12:20` |
    | Mezb·V3 | 100.0% | 4 | min `22:20:52` · max `22:21:41` |

??? abstract "Birimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (5000) |
    | Mezb·V3 | 100.0% | 1 | `Kg` (25) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 26.438 | 2026-01-17 15:44:51 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:31 |
| Sip·V1 | siparis | 0 | 2026-02-05 11:52:18 |
| Rest·V2 | restoran | 0 | 2026-06-08 15:36:04 |
| Mezb·V3 | mezbaha | 25 | 2026-02-24 23:07:27 |
| Topt·V8 | toptan | 0 | 2026-01-19 22:46:20 |
| eTic·Adım | eticaret | 0 | 2026-01-25 22:04:28 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:55:17 |
| Ürt·Elitra | uretim | 0 | 2026-02-19 09:13:19 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-01-13 10:29:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEGISENFIYAT.md`</small>
