# __SEVKIYATURUNTOPLAMADETAY

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Toplanan her koli barkodu — cari, sevk barkodu, parça açıklaması, araç plakası, konteyner, toplama oturumu (UUID).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SevkiyatUrunToplamaDetay_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 3 | `SevkiyatBarkod_FID` | int | ✓ | → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 4 | `SevkBarkod` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 5 | `Aciklama` | varchar(50) | ✓ |  |  |  | 4.3 |  |  |  |  |  |  | – |  |
| 6 | `AracPlaka` | varchar(50) | ✓ |  |  |  | **92.0** |  |  |  |  |  |  | – |  |
| 7 | `Konteyner` | varchar(50) | ✓ |  |  |  | **92.0** |  |  |  |  |  |  | – |  |
| 8 | `UrunToplamaId` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `SevkiyatBarkod_FID` → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SEVKIYATURUNTOPLAMADETAY"] -->|CariKart_FID| n1["CARIKART"]
    n0["__SEVKIYATURUNTOPLAMADETAY"] -->|SevkiyatBarkod_FID| n2["SEVKIYATBARKOD"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SEVKIYATURUNTOPLAMADETAY | CLUSTERED | ✓ | ✓ | SevkiyatUrunToplamaDetay_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SevkiyatUrunToplamaDetay_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1243 | min `7575` · max `293494` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 21 | min `188` · max `4618` |

??? abstract "SevkiyatBarkod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1243 | min `2703` · max `495130` |

??? abstract "SevkBarkod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1243 | `[22 hane]` (159); `3712.[10 hane]` (120); `[13 hane]` (109); `3727.[10 hane]` (100); `4271.[10 hane]` (80); `3877.[10 hane]` (60); `4277.[10 hane]` (52); `4299.[10 hane]` (50) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 4.3% | 4 | `SOL` (17); `SAĞ` (16); `İÇ` (11); `DIŞ` (10) |

??? abstract "AracPlaka"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 92.0% | 15 | `10***` (799); `25***` (100); `13***` (63); `7\***` (53); `8\***` (32); `16***` (28); `24***` (20); `5\***` (13) |

??? abstract "Konteyner"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 92.0% | 1 | `-` (1144) |

??? abstract "UrunToplamaId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 22 | `423b763a-3bab-4ee1-9beb-6747ac7698d4` (799); `6aeb0f92-e728-4a0e-bf85-c7038ba5866a` (100); `b284a382-68d2-44cf-ad92-670d7afae617` (65); `f5ab4645-3e43-4f9f-b9a8-8ab6ec4bc521` (63); `fe0548c6-1c58-4138-b25c-23959d960903` (53); `f3e9d6e3-82e8-4ece-827d-0fb3ce975dc8` (32); `53bd1730-1b3e-468d-a24c-1c7dcd4b43f6` (24); `f77628ab-d072-44c1-a1fe-c70153e1c5fa` (20) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:24 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | 1.243 | 2026-10-13 12:32:17 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:41 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:08 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:01:59 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:34 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:12 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:17 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:39 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEVKIYATURUNTOPLAMADETAY.md`</small>
