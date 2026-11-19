# __ALTSTOKSBLN_PRODUCTSIZEOPTNS

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Verim varyant şablonu (ALTSTOKSABLONU) ↔ eski web sitesi beden seçeneği ID eşleşmesi (V21 363 satır).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokSbln_ProductSizeOptns_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `AltStokSablonu_Id` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `ProductSizeOptionId` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (4):** [__Products](../viewler/__Products.md), [__ProductSizeOptions](../viewler/__ProductSizeOptions.md), [__ProductSizeOptionsValues](../viewler/__ProductSizeOptionsValues.md), [__ProductSizes](../viewler/__ProductSizes.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___AltStokSbln_ProductSizeOptns | CLUSTERED | ✓ | ✓ | AltStokSbln_ProductSizeOptns_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AltStokSbln_ProductSizeOptns_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 363 | min `18875` · max `19237` |

??? abstract "AltStokSablonu_Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 363 | min `4` · max `26331` |

??? abstract "ProductSizeOptionId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 363 | `363` (1); `362` (1); `361` (1); `360` (1); `359` (1); `358` (1); `357` (1); `356` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 363 | 2026-01-01 09:08:38 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:42 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:15 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:14 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:21 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:38 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:06:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ALTSTOKSBLN_PRODUCTSIZEOPTNS.md`</small>
