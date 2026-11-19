# __SEVKIYATONAY

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sevkiyat onayı başlığı (tarih, araç plakası, konteyner no, cari).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SevkiyatOnay_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  | **100.0** | – |  |
| 2 | `SevkiyatOnayTarihi` | datetime | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** | – |  |
| 3 | `SevkiyatAracPlaka` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** | – |  |
| 4 | `SevkiyatKonteynerNo` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** | – |  |
| 5 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  | **100.0** | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SEVKIYATONAY"] -->|CariKart_FID| n1["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__SEVKIYATONAYDTDELETE](../triggerlar/__SEVKIYATONAYDTDELETE.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SEVKIYATONAY | CLUSTERED | ✓ | ✓ | SevkiyatOnay_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SevkiyatOnay_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 19 | min `1` · max `19` |
    | Ürt·Elitra | 100.0% | 1054 | min `1` · max `2137` |

??? abstract "SevkiyatOnayTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 9 | min `2025-02-10T00:00:00` · max `2026-06-29T00:00:00` |
    | Ürt·Elitra | 100.0% | 214 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "SevkiyatAracPlaka"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 13 | `10***` (7); `29***` (3); `30***` (2); `21***` (2); `12***` (2); `22***` (1); `16***` (1); `15***` (1) |
    | Ürt·Elitra | 100.0% | 452 | `12***` (54); `22***` (54); `16***` (50); `9\***` (48); `5\***` (48); `13***` (45); `20***` (45); `30***` (44) |

??? abstract "SevkiyatKonteynerNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `-` (19) |
    | Ürt·Elitra | 100.0% | 6 | `-` (1049); `38ADZ515` (1); `24acp750` (1); `66ae343` (1); `38` (1); `38gt129` (1) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 10 | min `17` · max `4770` |
    | Ürt·Elitra | 100.0% | 193 | min `114` · max `13862` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:00 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 19 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 0 | 2023-05-01 14:42:30 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:29 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 1.054 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEVKIYATONAY.md`</small>
