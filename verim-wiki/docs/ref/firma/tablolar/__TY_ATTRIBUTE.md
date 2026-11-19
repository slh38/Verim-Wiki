# __TY_ATTRIBUTE

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Stok kartı başına Trendyol kategori özellikleri ve seçilen değerler (Beden, Renk, Yaş Grubu…; zorunlu/varyant/özel değer bayrakları, Verim varyant boyutu eşleşmesi) — V21 142.125.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `Attribute_ID` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `AttributeAdi` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 4 | `Required` | bit | ✓ |  | 30.2 |  |  |  |  |  |  |  |  | – |  |
| 5 | `AllowCustom` | bit | ✓ |  | 19.6 |  |  |  |  |  |  |  |  | – |  |
| 6 | `Varianter` | bit | ✓ |  | 11.7 |  |  |  |  |  |  |  |  | – |  |
| 7 | `Slicer` | bit | ✓ |  | 2.6 |  |  |  |  |  |  |  |  | – |  |
| 8 | `AttributeValueID` | int | ✓ |  | 27.4 |  |  |  |  |  |  |  |  | – |  |
| 9 | `AttributeValueName` | varchar(50) | ✓ |  | 30.1 |  |  |  |  |  |  |  |  | – |  |
| 10 | `Boyut` | int | ✓ |  | 11.5 |  |  |  |  |  |  |  |  | – |  |
| 11 | `AltStokBoyut_FID` | int | ✓ | → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_ | 11.5 |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `AltStokBoyut_FID` → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__TY_ATTRIBUTE"] -->|StokKart_FID| n1["STOKKART"]
    n0["__TY_ATTRIBUTE"] -->|AltStokBoyut_FID| n2["STOKBOYUT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 173 | min `1318` · max `301933` |

??? abstract "Attribute_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 85 | min `1` · max `1356` |

??? abstract "AttributeAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 86 | `Beden` (690); `Renk` (160); `Yaş Grubu` (158); `Materyal` (154); `Desen` (147); `Cinsiyet` (143); `Ortam` (143); `Koleksiyon` (137) |

??? abstract "Required"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.2% | 1 | `1` (1643) |

??? abstract "AllowCustom"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 19.6% | 1 | `1` (472) |

??? abstract "Varianter"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 11.7% | 1 | `1` (690) |

??? abstract "Slicer"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.6% | 1 | `1` (160) |

??? abstract "AttributeValueID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 27.4% | 113 | `4295` (84); `10617344` (78); `4290` (60); `10591478` (57); `5618` (54); `1256921` (48); `6393` (47); `6672` (45) |

??? abstract "AttributeValueName"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.1% | 148 | `Belirtilmemiş` (178); `Kadın / Kız` (84); `TR` (78); `Bebek` (60); `3-6 AY` (54); `6-9 AY` (47); `9 - 12 Ay` (45); `Erkek` (39) |

??? abstract "Boyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 11.5% | 1 | `2` (679) |

??? abstract "AltStokBoyut_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 11.5% | 143 | min `0` · max `30299` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 142.331 | 2026-01-01 09:09:06 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:49 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:21 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:18 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:31 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:44 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TY_ATTRIBUTE.md`</small>
