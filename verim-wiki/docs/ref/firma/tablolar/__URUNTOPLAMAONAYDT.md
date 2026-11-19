# __URUNTOPLAMAONAYDT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Ürün toplama onayına giren sipariş satırları (V1'de 27.811).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UrunToplamaOnayDT_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 2 | `UrunToplamaOnay_FID` | int | ✓ |  |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 3 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  | – |  |
| 4 | `Miktar` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  | – |  |
| 5 | `Toplanan` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  | – |  |
| 6 | `Kalan` hesaplanan | decimal(19,6) | ✓ |  |  |  | · |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `UrunToplamaOnay_FID` → ❓ _hedef bulunamadı_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URUNTOPLAMAONAYDT"] -->|SiparisDT_FID| n1["SIPARISDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__URUNTOPLAMAONAYDTDELETE](../triggerlar/__URUNTOPLAMAONAYDTDELETE.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [__URUNTOPLAMAONAYDT](../tablolar/__URUNTOPLAMAONAYDT.md), [__URUNTOPLAMAONAYDTDELETE](../triggerlar/__URUNTOPLAMAONAYDTDELETE.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___URUNTOPLAMAONAYDT | CLUSTERED | ✓ | ✓ | UrunToplamaOnayDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UrunToplamaOnayDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5000 | min `1` · max `32241` |

??? abstract "UrunToplamaOnay_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 622 | min `1` · max `4688` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5000 | min `1009` · max `102561` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | 27.811 | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:06 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:25 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URUNTOPLAMAONAYDT.md`</small>
