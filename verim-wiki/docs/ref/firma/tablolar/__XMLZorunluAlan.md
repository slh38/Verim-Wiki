# __XMLZorunluAlan

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 XML tanımı için zorunlu alan listesi (V21 28).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `XMLZorunluAlan_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `XMLZorunluAlanTablosu` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `XMLZorunluAlanAdi` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 4 | `XMLZorunluAlanDegeri` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 5 | `XMLAlanBagla` | bit | ✓ |  | **78.6** |  |  |  |  |  |  |  |  | – |  |
| 6 | `XMLAlan_FID` | int | ✓ |  | **78.6** |  |  |  |  |  |  |  |  | – |  |
| 7 | `XML_FID` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 8 | `KontrolEt` | bit | ✓ |  | 32.1 |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `XMLAlan_FID` → ❓ _hedef bulunamadı_
- `XML_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___XMLZorunluAlan | CLUSTERED | ✓ | ✓ | XMLZorunluAlan_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "XMLZorunluAlan_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 28 | min `2` · max `29` |

??? abstract "XMLZorunluAlanTablosu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `STOKRESIM` (12); `FIYAT` (9); `STOKKART` (6); `OZELLIST` (1) |

??? abstract "XMLZorunluAlanAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `KlasorAdi` (12); `ParaBirimi` (3); `Birimi` (3); `FiyatGrubu_FID` (3); `VarsayilanBirim_FID` (1); `VarsayilanBirim` (1); `BIRIMA` (1); `BirimTanim_FID` (1) |

??? abstract "XMLZorunluAlanDegeri"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 9 | `Resim_1\` (12); `Adet` (5); `1` (3); `TL` (3); `8` (1); `6` (1); `StokKart_Markasi_FID` (1); `XML` (1) |

??? abstract "XMLAlanBagla"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 78.6% | 1 | `1` (22) |

??? abstract "XMLAlan_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 78.6% | 16 | min `5` · max `39` |

??? abstract "XML_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `3` · max `3` |

??? abstract "KontrolEt"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 32.1% | 1 | `1` (9) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 28 | 2026-01-01 09:09:19 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:50 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:19 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:36 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:47 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__XMLZorunluAlan.md`</small>
