# __TRUrunBilgisi

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Trendyol fiyat takibi yapılan ürünler (ürün adresi, min/max hedef fiyat, değişim miktarı) — V21 9.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `UrunAdresi` | nvarchar(500) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 4 | `MaxFiyat` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 5 | `MinFiyat` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 6 | `DegisimMiktari` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 7 | `SepetDahil` | bit | ✓ |  | · |  |  |  |  |  |  |  |  | – |  |
| 8 | `YeniSaticiyiHaricTut` | bit | ✓ |  | · |  |  |  |  |  |  |  |  | – |  |
| 9 | `MagazaIndirimi` | int | ✓ |  | · |  |  |  |  |  |  |  |  | – |  |
| 10 | `BARKODU` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__TRUrunBilgisi"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__PiyasaDurumAnalizi](../prosedurler/__PiyasaDurumAnalizi.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___TRUrunBilgisi | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 9 | min `3` · max `11` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `35007` · max `279135` |

??? abstract "UrunAdresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 8 | `ht***` (9) |

??? abstract "MaxFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `129.99` (4); `999.99` (3); `169.99` (1); `109.99` (1) |

??? abstract "MinFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `79.99` (4); `829.99` (2); `168.99` (1); `94.99` (1); `899.99` (1) |

??? abstract "DegisimMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `0.01` (5); `5` (2); `0.05` (1); `37` (1) |

??? abstract "BARKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 9 | `[13 hane]` (4); `TYB[9 hane]D[12 hane]` (2); `[15 hane]` (1); `[13 hane]sf` (1); `[13 hane].` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 9 | 2026-01-01 09:09:05 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:49 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:21 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:30 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:44 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TRUrunBilgisi.md`</small>
