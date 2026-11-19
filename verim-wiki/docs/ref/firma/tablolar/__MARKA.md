# __MARKA

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Marka kartı (web/pazar yeri için) — Verim'deki marka özel kodunun (OZELLIST, STOKKART.Markasi_FID) web karşılığı: açıklama, SEO, görsel, Ticimax/Woo marka ID'leri.

## Açıklama

## Bilinen sorunlar

1. 🟧 `__MARKA_Delete2`: bir marka satırı silinince **aynı `OzelList_Id`'li tüm** satırları siler (yinelenen kayıt temizliği; tek satır varsayar).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – |  |
| 2 | `MarKName` | nvarchar(50) | ✓ | Marka adı. | **99.8** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – |  |
| 3 | `Image` | nvarchar(50) | ✓ | Marka görseli yolu. | 14.1 |  | · |  | · |  | · | 1.2 | · | – |  |
| 4 | `Details` | varchar(4000) | ✓ | Marka açıklaması (uzun metin). | 15.9 |  | · |  | · |  | · | · | · | – |  |
| 5 | `Details2` | varchar(4000) | ✓ | Ek açıklama. | 0.2 |  | · |  | · |  | · | · | · | – |  |
| 6 | `IsActive` | bit | ✓ | Sitede aktif. | **65.4** |  | · |  | · |  | · | 2.4 | · | – |  |
| 7 | `Title` | nvarchar(100) | ✓ | SEO başlığı. | **59.9** |  | · |  | · |  | · | 2.4 | · | – |  |
| 8 | `Desc` | nvarchar(255) | ✓ | SEO açıklaması. | 15.4 |  | · |  | · |  | · | · | · | – |  |
| 9 | `Keywords` | nvarchar(255) | ✓ | SEO anahtar kelimeleri. | 15.6 |  | · |  | · |  | · | · | · | – |  |
| 10 | `SearchKeywords` | varchar(1000) | ✓ | Site içi arama anahtar kelimeleri. | 15.4 |  | · |  | · |  | · | · | · | – |  |
| 11 | `OzelList_Id` | int | ✓ | Verim marka kaydı → OZELLIST (STOKKART.Markasi_FID ile eşleşir). Pazar yeri görünümleri bu kolonla bağlanır. | **98.9** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – |  |
| 12 | `MarkId` | int | ✓ | Eski web sitesindeki marka ID'si (__Products görünümü). | **64.1** |  | · |  | · |  | · | · | · | – |  |
| 13 | `TicimaxMarkaId` | int | ✓ | Ticimax marka ID'si (%99). | **98.9** |  | · |  | · |  | · | · | · | – |  |
| 14 | `WooMarkaId` | int | ✓ | WooCommerce marka ID'si. | · |  | · |  | · |  | · | · | · | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__MARKA_Delete2](../triggerlar/__MARKA_Delete2.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__MARKA_Delete2](../triggerlar/__MARKA_Delete2.md)

**Okuyanlar (7):** [__HB](../viewler/__HB.md), [__MARKA_Delete](../triggerlar/__MARKA_Delete.md), [__ProductMarks](../viewler/__ProductMarks.md), [__Products](../viewler/__Products.md), [__TICIMAX](../viewler/__TICIMAX.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md), [__WOO](../viewler/__WOO.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___MARKA | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 454 | min `1` · max `454` |
    | Sip·V1 | 100.0% | 15 | min `1` · max `15` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 2 | min `1` · max `2` |
    | eTic·DBMob | 100.0% | 84 | min `1` · max `84` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |

??? abstract "MarKName"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 444 | `Globber` (2); `Abel Lula` (2); `Lakids` (2); `Bondigo` (2); `Miniborn` (2); `Lovetti` (2); `İPEK` (2); `Furkan Toys` (2) |
    | Sip·V1 | 100.0% | 15 | `SUNNY` (1); `TEFAL` (1); `SELİM AVCI` (1); `SABAH` (1); `ONVO` (1); `NORDMENDE` (1); `SABA` (1); `ROWENTA` (1) |
    | Mezb·V3 | 100.0% | 2 | `Metro` (1); `StarEt` (1) |
    | eTic·Adım | 100.0% | 2 | `UZAKDOĞU` (1); `ORACAL` (1) |
    | eTic·DBMob | 100.0% | 84 | `OMIX` (1); `Rampage` (1); `KEY TEKNOLOJİ` (1); `BY MİEL` (1); `HAMA TEKNOLOJİ` (1); `EARLDOM` (1); `EPRO` (1); `SAR` (1) |
    | Ürt·Elitra | 100.0% | 1 | `ELİTRA` (1) |

??? abstract "Image"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.1% | 64 | `277` (1); `\Data_15\productsMarkImages\42021.JPG` (1); `\Data_15\productsMarkImages\42010.png` (1); `\Data_15\productsMarkImages\41989.jpg` (1); `\Data_10\productsMarkImages\41964.jpg` (1); `\Data_10\productsMarkImages\39865.jpg` (1); `\Data_17\productsMarkImages\6654.png` (1); `\Data_1\productsMarkImages\594.jpg` (1) |
    | eTic·DBMob | 1.2% | 1 | `\Data_3\productsMarkImages\234.jpg` (1) |

??? abstract "Details"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 15.9% | 69 | `Bebeklerin temel ihtiyaçlarından birisi temizliktir. Çok has…` (3); `Giyim insanların temel ihtiyaçlarındandır. Mahremiyeti örttü…` (2); `deerma dijital bebek makine` (1); `Bebekler için oyun onların gelişmesi için son derece önemlid…` (1); `Ebeveynlerin doğal içgüdüsü her zaman küçük bebeklerini koru…` (1); `Bebekler için eğlence öncelik taşır. Her hareketlerinde eğle…` (1); `Ebeveyn olarak görevlerimizden birisi de bebeklerimizin mutl…` (1); `Annelerin 2016 yılında en çok tercih ettikleri bebek araç ge…` (1) |

??? abstract "Details2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.2% | 1 | `Aynı gün kargo ve indirim fırsatları ile Bondigo Oyuncakları…` (1) |

??? abstract "IsActive"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 65.4% | 1 | `1` (297) |
    | eTic·DBMob | 2.4% | 1 | `1` (2) |

??? abstract "Title"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 59.9% | 268 | `Abel Lula` (2); `Furkan Toys` (2); `Bebitof` (2); `Exor` (2); `Eslenza` (1); `BabyCosy` (1); `bistyle` (1); `Nanica` (1) |
    | eTic·DBMob | 2.4% | 2 | `OMIX` (1); `Rampage` (1) |

??? abstract "Desc"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 15.4% | 70 | `deerma dijital bebek makine` (1); `Aynı gün kargo ve indirim fırsatlarıyla Play Doh oyuncakları…` (1); `Aynı gün kargo ve indirim fırsatlarıyla Visio Focus Ateş Ölç…` (1); `Aynı gün kargo ve indirim fırsatlarıyla Tomy Oyuncak Ürünler…` (1); `Aynı gün kargo ve indirim fırsatlarıyla Tiny Love Oyuncak Ür…` (1); `Aynı gün kargo ve indirim fırsatlarıyla 4MOMS Koltuk Ürünler…` (1); `Aynı gün kargo ve indirim fırsatlarıyla Prego Bebek Gereçler…` (1); `Aynı gün kargo ve indirim fırsatlarıyla Sunny Baby Bebek Ger…` (1) |

??? abstract "Keywords"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 15.6% | 71 | `wee baby` (1); `deerma, dijital, bebek, makine` (1); `bebek, oyuncak, play doh, oyun hamuru, makyaj masası, pasta …` (1); `bebek, bebek sağlık, ateş ölçer,` (1); `tomy, bebek, oyuncak, güvenlik, dinleme telsizi, sesli oyunc…` (1); `bebek, tiny love, oyuncak, aktivite, jimnastik, aktivite min…` (1); `4moms, bebek, bebek koltuk, puset, oyun alanı,` (1); `bebek, prego, oyuncak, akülü araba, yürüteç, ana kucağı, beb…` (1) |

??? abstract "SearchKeywords"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 15.4% | 70 | `deerma, dijital, bebek, makine` (1); `bebek, oyuncak, play doh, oyun hamuru, makyaj masası, pasta …` (1); `bebek, bebek sağlık, ateş ölçer,` (1); `tomy, bebek, oyuncak, güvenlik, dinleme telsizi, sesli oyunc…` (1); `bebek, tiny love, oyuncak, aktivite, jimnastik, aktivite min…` (1); `4moms, bebek, bebek koltuk, puset, oyun alanı,` (1); `bebek, prego, oyuncak, akülü araba, yürüteç, ana kucağı, beb…` (1); `bebek, sunny baby, bebek arabası, yürüteç, ana kucağı, akülü…` (1) |

??? abstract "OzelList_Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.9% | 449 | min `470` · max `42372` |
    | Sip·V1 | 100.0% | 15 | min `92` · max `2427` |
    | Mezb·V3 | 100.0% | 2 | min `1034` · max `2036` |
    | eTic·Adım | 100.0% | 2 | min `185` · max `187` |
    | eTic·DBMob | 100.0% | 84 | min `3` · max `235` |
    | Ürt·Elitra | 100.0% | 1 | min `3` · max `3` |

??? abstract "MarkId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 64.1% | 291 | `293` (1); `292` (1); `291` (1); `290` (1); `289` (1); `288` (1); `287` (1); `286` (1) |

??? abstract "TicimaxMarkaId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.9% | 449 | `791` (1); `790` (1); `789` (1); `788` (1); `787` (1); `786` (1); `785` (1); `784` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 454 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | 15 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 2 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 2 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 84 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 1 | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__MARKA.md`</small>
