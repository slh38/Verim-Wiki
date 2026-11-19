# __HBUrunFiyat

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Hepsiburada otomatik fiyat değişikliği kaydı: ürün, rakip, rakip fiyatı ve kendi fiyatı (Fiyat/OncekiFiyat). V21 75.826 satır — fiyat takip botu çalışmış.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 3 | `Rakip_FID` | int | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 4 | `RakipFiyat_FID` | int | ✓ | → [FIYAT](../tablolar/FIYAT.md) _(ad kuralından tahmin)_ | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 5 | `Fiyat` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 6 | `OncekiFiyat` | decimal(18,6) | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 7 | `BARKODU` | varchar(50) | ✓ |  | · |  |  |  |  |  |  | **100.0** |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Rakip_FID` → ❓ _hedef bulunamadı_
- `RakipFiyat_FID` → [FIYAT](../tablolar/FIYAT.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__HBUrunFiyat"] -->|StokKart_FID| n1["STOKKART"]
    n0["__HBUrunFiyat"] -->|RakipFiyat_FID| n2["FIYAT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__PiyasaDurumAnalizi](../prosedurler/__PiyasaDurumAnalizi.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___HBUrunFiyat | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `81074` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | min `21856` · max `262361` |
    | eTic·DBMob | 100.0% | 1 | min `3479` · max `3479` |

??? abstract "Rakip_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | min `1` · max `43` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |

??? abstract "RakipFiyat_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `2` · max `739030` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |

??? abstract "Fiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `585.2` (1668); `1394.17` (1128); `630.4` (1123); `616.67` (541); `1365.4` (540) |
    | eTic·DBMob | 100.0% | 1 | `875` (1) |

??? abstract "OncekiFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 7 | `585.2` (1667); `1394.17` (1127); `630.4` (1120); `616.67` (542); `1365.4` (541); `733.32` (2); `548.62` (1) |
    | eTic·DBMob | 100.0% | 1 | `885` (1) |

??? abstract "BARKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 1 | `HBCV000052BQJ9` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 75.826 | 2026-01-01 09:08:49 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:25 |
| eTic·DBMob | eticaret | 1 | 2026-01-01 10:58:41 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HBUrunFiyat.md`</small>
