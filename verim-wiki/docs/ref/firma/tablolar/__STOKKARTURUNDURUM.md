# __STOKKARTURUNDURUM

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Stok kartının e-ticaret ek bilgileri — rozetler (hızlı kargo, aynı gün teslim, indirimli, yeni ürün…), desi/kg, stokta yoksa sat, site özel kategorileri. Tüm pazar yeri görünümleri desiyi buradan okur.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 2 | `HizliKargo` | bit | ✓ | Hızlı kargo rozeti (V21 %34). __TICIMAX'ta 'UcretsizKargo' olarak gönderiliyor. | 34.1 |  | · |  | · |  | · | 0.7 | · | – | · |
| 3 | `AyniGunTeslim` | bit | ✓ | Aynı gün teslim rozeti (%32). | 32.2 |  | · |  | · |  | · | 0.7 | · | – | · |
| 4 | `IndirimliUrun` | bit | ✓ | İndirimli ürün rozeti. | 22.2 |  | · |  | · |  | · | · | · | – | · |
| 5 | `FirsatUrunu` | bit | ✓ | Fırsat ürünü. | 0.1 |  | · |  | · |  | · | · | · | – | · |
| 6 | `SokFiyatliUrun` | bit | ✓ | Şok fiyatlı ürün. | · |  | · |  | · |  | · | · | · | – | · |
| 7 | `EnUcuzUrun` | bit | ✓ | En ucuz ürün. | 0.2 |  | · |  | · |  | · | · | · | – | · |
| 8 | `OzelUrun` | bit | ✓ | Özel ürün. | 0.4 |  | · |  | · |  | · | · | · | – | · |
| 9 | `SinirliSayidaUrun` | bit | ✓ | Sınırlı sayıda. | 0.3 |  | · |  | · |  | · | · | · | – | · |
| 10 | `YeniUrun` | bit | ✓ | Yeni ürün (%8). | 7.9 |  | · |  | · |  | · | · | 0.1 | – | · |
| 11 | `HediyeliUrun` | bit | ✓ | Hediyeli ürün. | 0.1 |  | · |  | · |  | · | · | · | – | · |
| 12 | `StoktaYoksaSat` | bit | ✓ | Stok yokken de satışa açık (ön sipariş). | 0.1 |  | · |  | · |  | · | · | · | – | · |
| 13 | `Desi` | decimal(5,1) | ✓ | Desi (hacimsel ağırlık) — __TY dimensionalWeight, __HB, __TICIMAX (yoksa 1), __HbExcelYapisiOlustur. V21 %45. | 45.1 |  | · |  | · |  | **98.8** | 0.7 | · | – | · |
| 14 | `OzelKategori_FID` | int | ✓ | Site özel kategorisi 1–4 (OzelKategori2..4_FID ile). | · |  | · |  | · |  | · | 0.7 | · | – | · |
| 15 | `OzelKategori2_FID` | int | ✓ |  | · |  | · |  | · |  | · | · | · | – | · |
| 16 | `OzelKategori3_FID` | int | ✓ |  | · |  | · |  | · |  | · | · | · | – | · |
| 17 | `OzelKategori4_FID` | int | ✓ |  | · |  | · |  | · |  | · | · | · | – | · |
| 18 | `StokKart_FID` | int | ✓ | Stok kartı (kart başına bir satır).<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 19 | `EskiOzelKategori_FID` | int | ✓ | Önceki özel kategori (değişiklik takibi). | · |  | · |  | · |  | · | 0.7 | · | – | · |
| 20 | `EskiOzelKategori2_FID` | int | ✓ |  | · |  | · |  | · |  | · | · | · | – | · |
| 21 | `EskiOzelKategori3_FID` | int | ✓ |  | · |  | · |  | · |  | · | · | · | – | · |
| 22 | `EskiOzelKategori4_FID` | int | ✓ |  | · |  | · |  | · |  | · | · | · | – | · |
| 23 | `UrunKg` | decimal(5,1) | ✓ | Ürün ağırlığı (kg). | · |  | · |  | · |  | · | · | · | – | · |
| 24 | `BirlestirmeAdedi` | decimal(5,1) | ✓ | Kargoda birleştirilebilecek adet. | · |  | · |  | · |  | · | · | · | – | · |
| 25 | `BirlestirilmisDesi` | decimal(5,1) | ✓ | Birleştirilmiş paketin desisi. | · |  | · |  | · |  | · | · | · | – | · |
| 26 | `BirlestirilmisKg` | decimal(5,1) | ✓ | Birleştirilmiş paketin ağırlığı. | · |  | · |  | · |  | · | · | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `OzelKategori_FID` → ❓ _hedef bulunamadı_
- `OzelKategori2_FID` → ❓ _hedef bulunamadı_
- `OzelKategori3_FID` → ❓ _hedef bulunamadı_
- `OzelKategori4_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `EskiOzelKategori_FID` → ❓ _hedef bulunamadı_
- `EskiOzelKategori2_FID` → ❓ _hedef bulunamadı_
- `EskiOzelKategori3_FID` → ❓ _hedef bulunamadı_
- `EskiOzelKategori4_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__STOKKARTURUNDURUM"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (10):** [__GG](../viewler/__GG.md), [__HB](../viewler/__HB.md), [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md), [__N11](../viewler/__N11.md), [__Products](../viewler/__Products.md), [__ProductUnits](../viewler/__ProductUnits.md), [__PZRM](../viewler/__PZRM.md), [__TICIMAX](../viewler/__TICIMAX.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md), [__TY](../viewler/__TY.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___STOKKARTURUNDURUM | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `804892` |
    | Sip·V1 | 100.0% | 181 | min `1` · max `181` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 425 | min `1` · max `425` |
    | eTic·DBMob | 100.0% | 135 | min `1` · max `135` |
    | Ürt·Elitra | 100.0% | 687 | min `1` · max `687` |
    | Ürt·Brango | 100.0% | 1529 | min `1` · max `2527` |

??? abstract "HizliKargo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 34.1% | 1 | `1` (1875) |
    | eTic·DBMob | 0.7% | 1 | `1` (1) |

??? abstract "AyniGunTeslim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 32.2% | 1 | `1` (4) |
    | eTic·DBMob | 0.7% | 1 | `1` (1) |

??? abstract "EnUcuzUrun"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.2% | 1 | `1` (2) |

??? abstract "OzelUrun"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.4% | 1 | `1` (2) |

??? abstract "YeniUrun"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.9% | 1 | `1` (2) |
    | Ürt·Elitra | 0.1% | 1 | `1` (1) |

??? abstract "Desi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 45.1% | 17 | `1` (3115); `5` (107); `2` (41); `40` (27); `10` (17); `35` (12); `45` (10); `30` (8) |
    | eTic·Adım | 98.8% | 26 | `80` (99); `110` (83); `30` (65); `60` (45); `90` (29); `15` (20); `25` (17); `6` (8) |
    | eTic·DBMob | 0.7% | 1 | `0.1` (1) |

??? abstract "OzelKategori_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 3 | min `124` · max `3407` |
    | eTic·DBMob | 0.7% | 1 | min `2` · max `2` |

??? abstract "OzelKategori2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 2 | min `4` · max `146` |

??? abstract "OzelKategori3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `209` · max `209` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `301949` |
    | Sip·V1 | 100.0% | 181 | min `2187` · max `4373` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `3070` |
    | eTic·Adım | 100.0% | 425 | min `3` · max `1030` |
    | eTic·DBMob | 100.0% | 135 | min `14` · max `5856` |
    | Ürt·Elitra | 100.0% | 687 | min `108` · max `17098` |
    | Ürt·Brango | 100.0% | 1529 | min `2` · max `15874` |

??? abstract "EskiOzelKategori_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | min `0` · max `3407` |
    | eTic·DBMob | 0.7% | 1 | min `0` · max `2` |

??? abstract "EskiOzelKategori2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | min `0` · max `146` |

??? abstract "UrunKg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | `1` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 39.735 | 2026-10-20 07:38:25 |
| Rest·Altın | restoran | 0 | 2026-09-08 15:20:08 |
| Sip·V1 | siparis | 181 | 2026-08-13 12:11:00 |
| Rest·V2 | restoran | 0 | 2026-08-25 11:59:26 |
| Mezb·V3 | mezbaha | 2 | 2026-08-25 11:59:48 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:00:06 |
| eTic·Adım | eticaret | 425 | 2026-09-11 22:20:59 |
| eTic·DBMob | eticaret | 135 | 2026-08-24 13:41:13 |
| Ürt·Elitra | uretim | 687 | 2026-09-22 10:09:18 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 1.529 | 2026-10-06 23:34:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__STOKKARTURUNDURUM.md`</small>
