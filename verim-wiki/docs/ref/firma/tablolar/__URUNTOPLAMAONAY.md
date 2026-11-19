# __URUNTOPLAMAONAY

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Ürün toplama (picking) onayı başlığı — tarih, araç plakası, konteyner no, cari. V1'de 2.583.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UrunToplamaOnay_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 2 | `UrunToplamaOnayTarihi` | datetime | ✓ |  |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 3 | `SevkiyatAracPlaka` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 4 | `SevkiyatKonteynerNo` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 5 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URUNTOPLAMAONAY"] -->|CariKart_FID| n1["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__URUNTOPLAMAONAYDTDELETE](../triggerlar/__URUNTOPLAMAONAYDTDELETE.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___URUNTOPLAMAONAY | CLUSTERED | ✓ | ✓ | UrunToplamaOnay_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UrunToplamaOnay_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2583 | min `1` · max `4688` |

??? abstract "UrunToplamaOnayTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 103 | min `2025-01-05T00:00:00` · max `2025-05-08T00:00:00` |

??? abstract "SevkiyatAracPlaka"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 255 | `6\***` (178); `7\***` (150); `5\***` (134); `17***` (119); `8\***` (114); `10***` (111); `11***` (108); `24***` (104) |

??? abstract "SevkiyatKonteynerNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `-` (2583) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 982 | min `3` · max `4830` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:18 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:50 |
| Sip·V1 | siparis | 2.583 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 0 | 2023-05-01 14:42:32 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:35 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:47 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:36 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URUNTOPLAMAONAY.md`</small>
