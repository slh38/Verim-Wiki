# __BOYUT2_PRODUCTSIZEOPTIONVALUE

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Verim varyant boyut 2 değeri ↔ eski web sitesi seçenek değeri ID eşleşmesi (V21 2.014).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `AltStokBoyut2_ID` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `ProductSizeOptionsValueId` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__ProductSizes](../viewler/__ProductSizes.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___BOYUT2_PRODUCTSIZEOPTIONVALUE | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2014 | min `7554` · max `9567` |

??? abstract "AltStokBoyut2_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1509 | min `5` · max `29358` |

??? abstract "ProductSizeOptionsValueId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2014 | `1606` (1); `1605` (1); `1604` (1); `1603` (1); `1602` (1); `1601` (1); `1600` (1); `1599` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 2.014 | 2026-01-01 09:08:40 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:42 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:16 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:22 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:38 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:29 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__BOYUT2_PRODUCTSIZEOPTIONVALUE.md`</small>
