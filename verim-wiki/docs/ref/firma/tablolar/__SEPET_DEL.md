# __SEPET_DEL

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Kapanmış (faturaya dönüşmüş ya da silinmiş) sepet satırlarının arşivi — __FaturaWebIslemleri opsiyonları buradan (Sepet_FID ile) okuyup faturaya taşır. V2'de 65 bin satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Sepet_ID` | int | ✓ |  |  | **100.0** | **100.0** | **100.0** |  |  |  |  |  | – |  |
| 2 | `Kullanici_FID` | int | ✓ |  |  | **100.0** | **100.0** | **100.0** |  |  |  |  |  | – |  |
| 3 | `Masa_FID` | int | ✓ |  |  | **100.0** | **100.0** | **100.0** |  |  |  |  |  | – |  |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  | **100.0** | **100.0** | **100.0** |  |  |  |  |  | – |  |
| 5 | `Miktar` | decimal(18,6) | ✓ |  |  | **100.0** | **100.0** | **100.0** |  |  |  |  |  | – |  |
| 6 | `BirimFiyati` | decimal(18,6) | ✓ |  |  | **100.0** | **100.0** | **100.0** |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → ❓ _hedef bulunamadı_
- `Masa_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SEPET_DEL"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__SEPET_DELETE](../triggerlar/__SEPET_DELETE.md)

**Okuyanlar (0):** —

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Sepet_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 242 | min `1` · max `242` |
    | Sip·V1 | 100.0% | 56 | min `1` · max `4465` |
    | Rest·V2 | 100.0% | 5000 | min `1` · max `70134` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 6 | min `1` · max `18` |
    | Sip·V1 | 100.0% | 4 | min `1` · max `5` |
    | Rest·V2 | 100.0% | 5 | min `1` · max `6` |

??? abstract "Masa_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 19 | min `1` · max `137` |
    | Sip·V1 | 100.0% | 7 | min `1` · max `4224` |
    | Rest·V2 | 100.0% | 38 | min `55` · max `141` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 63 | min `2` · max `219` |
    | Sip·V1 | 100.0% | 4 | min `1969` · max `5421` |
    | Rest·V2 | 100.0% | 90 | min `4` · max `3239` |

??? abstract "Miktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | `1` (228); `2` (12); `3` (1); `4` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (56) |
    | Rest·V2 | 100.0% | 17 | `1` (2680); `2` (1530); `3` (475); `4` (193); `5` (55); `6` (25); `8` (17); `7` (13) |

??? abstract "BirimFiyati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 54 | `70` (30); `0.01` (21); `105` (19); `10` (14); `25` (13); `30` (11); `249` (10); `90` (10) |
    | Sip·V1 | 100.0% | 5 | `100` (47); `50` (5); `2829` (2); `2832` (1); `1` (1) |
    | Rest·V2 | 100.0% | 57 | `25` (1044); `50` (807); `600` (664); `75` (507); `550` (407); `575` (224); `500` (176); `70` (148) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:00 |
| Rest·Altın | restoran | 242 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 56 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 65.455 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:29 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEPET_DEL.md`</small>
