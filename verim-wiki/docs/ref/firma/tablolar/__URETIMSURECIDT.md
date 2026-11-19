# __URETIMSURECIDT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Sürecin sıralı aşamaları (SiraNo, aşama).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimSureciDT_ID` 🔑 identity | int |  |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `SiraNo` | smallint | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `UretimSureci_FID` | int | ✓ | → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 4 | `UretimAsamaAdi_FID` | int | ✓ | → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 5 | `Aciklama` | varchar(50) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `UretimSureci_FID` → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_
- `UretimAsamaAdi_FID` → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIMSURECIDT"] -->|UretimSureci_FID| n1["URETIMSURECI"]
    n0["__URETIMSURECIDT"] -->|UretimAsamaAdi_FID| n2["URETIMASAMAADI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__View_URETIMSURECIDT](../viewler/__View_URETIMSURECIDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_URETIMSURECIDT__ID__ | CLUSTERED | ✓ | ✓ | UretimSureciDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimSureciDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | min `1` · max `6` |
    | Mezb·V3 | 100.0% | 7 | min `1` · max `1006` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 5 | min `1` · max `5` |
    | Ürt·Elitra | 100.0% | 20 | min `9` · max `35` |
    | Ürt·Brango | 100.0% | 20 | min `1` · max `21` |

??? abstract "SiraNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 4 | `1` (3); `4` (1); `3` (1); `2` (1) |
    | Mezb·V3 | 100.0% | 2 | `1` (4); `2` (3) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (5) |
    | Ürt·Elitra | 100.0% | 5 | `1` (11); `2` (5); `3` (2); `5` (1); `4` (1) |
    | Ürt·Brango | 100.0% | 6 | `2` (4); `1` (4); `6` (3); `5` (3); `4` (3); `3` (3) |

??? abstract "UretimSureci_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 4 | min `1` · max `4` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 5 | min `1` · max `6` |
    | Ürt·Elitra | 100.0% | 11 | min `6` · max `16` |
    | Ürt·Brango | 100.0% | 4 | min `3` · max `6` |

??? abstract "UretimAsamaAdi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | min `1` · max `6` |
    | Mezb·V3 | 100.0% | 5 | min `1` · max `1004` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 5 | min `1` · max `5` |
    | Ürt·Elitra | 100.0% | 12 | min `1` · max `16` |
    | Ürt·Brango | 100.0% | 8 | min `1` · max `8` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:17 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:50 |
| Sip·V1 | siparis | 6 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:18 |
| Mezb·V3 | mezbaha | 7 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 1 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 5 | 2026-01-06 00:01:35 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:47 |
| Ürt·Elitra | uretim | 20 | 2026-01-05 08:10:36 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 20 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMSURECIDT.md`</small>
