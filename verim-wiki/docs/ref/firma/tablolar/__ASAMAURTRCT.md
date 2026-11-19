# __ASAMAURTRCT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Reçetenin aşamaları (aşama adı, sıra, birim süre). Elitra 86.911, Brango 46.971. Mezbahada aşama adı operatör adı olarak kullanılmış.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AsamaUrtRct_ID` 🔑 identity | int |  |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `ASAMAADI` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 4 | `UretimAsamaAdi_FID` | int | ✓ | → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 5 | `UretimBandi` | varchar(50) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 6 | `Sira` | int | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 7 | `Sure` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | 8.9 |
| 8 | `KKSablon_FID` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 9 | `KKZorunluluk` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `UretimAsamaAdi_FID` → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_
- `KKSablon_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__ASAMAURTRCT"] -->|UretimRct_FID| n1["URETIMRCT"]
    n0["__ASAMAURTRCT"] -->|UretimAsamaAdi_FID| n2["URETIMASAMAADI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (3):** [__AsamaSureTekil](../fonksiyonlar/__AsamaSureTekil.md), [__AsamaSureToplu](../fonksiyonlar/__AsamaSureToplu.md), [__AsamaSureTopluIcFiltre](../fonksiyonlar/__AsamaSureTopluIcFiltre.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__ASAMAURTRCT__ID__ | CLUSTERED | ✓ | ✓ | AsamaUrtRct_ID |  |
| IX___ASAMAURTRCT_UretimRct_FID2 | NONCLUSTERED |  |  | UretimRct_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AsamaUrtRct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | min `1` · max `6` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 197 | min `1` · max `201` |
    | Ürt·Elitra | 100.0% | 5000 | min `4445` · max `175967` |
    | Ürt·Brango | 100.0% | 5000 | min `1359` · max `67900` |

??? abstract "ASAMAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | `BAŞLIK` (1); `PAKET` (1); `DÖŞEME` (1); `TERZİHANE` (1); `YATAK` (1); `BAZA` (1) |
    | Mezb·V3 | 100.0% | 2 | `MEHMET` (1); `SAFA` (1) |
    | Topt·V8 | 100.0% | 1 | `BOBİN` (2) |
    | eTic·Adım | 100.0% | 4 | `BOYA` (74); `METAL` (47); `TERZİHANE` (45); `HIRDAVAT PAKETLEME` (31) |
    | Ürt·Elitra | 100.0% | 3 | `ÜRETİM` (1857); `KUMAŞ KESİM` (1856); `MALZEME KUTUSU` (1287) |
    | Ürt·Brango | 100.0% | 8 | `BOYAHANE` (821); `MENTEŞE` (821); `KAYNAK` (820); `BÜKÜM` (820); `KESİM` (814); `PAKETLEME` (418); `MONTAJ` (418); `KASA KAPLAMA` (68) |

??? abstract "UretimRct_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 1 | min `10` · max `10` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 197 | min `2` · max `385` |
    | Ürt·Elitra | 100.0% | 3144 | min `311` · max `127486` |
    | Ürt·Brango | 100.0% | 1228 | min `1108` · max `28058` |

??? abstract "UretimAsamaAdi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | min `1` · max `6` |
    | Mezb·V3 | 100.0% | 2 | min `1002` · max `1003` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 4 | min `1` · max `5` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `14` |
    | Ürt·Brango | 100.0% | 8 | min `1` · max `8` |

??? abstract "Sira"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 4 | `1` (3); `4` (1); `3` (1); `2` (1) |
    | Mezb·V3 | 100.0% | 2 | `2` (1); `1` (1) |
    | Topt·V8 | 100.0% | 1 | `1` (2) |
    | eTic·Adım | 100.0% | 1 | `1` (197) |
    | Ürt·Elitra | 100.0% | 2 | `1` (3143); `2` (1857) |
    | Ürt·Brango | 100.0% | 6 | `2` (1238); `1` (1238); `4` (821); `3` (820); `5` (815); `6` (68) |

??? abstract "Sure"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 8.9% | 2 | `1.86` (142); `2.7` (100) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:16 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:01 |
| Sip·V1 | siparis | 6 | 2026-10-13 12:32:14 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:37 |
| Mezb·V3 | mezbaha | 2 | 2026-11-13 08:52:06 |
| Topt·V8 | toptan | 2 | 2026-08-25 12:01:56 |
| eTic·Adım | eticaret | 197 | 2026-10-31 10:03:28 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:08 |
| Ürt·Elitra | uretim | 86.911 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 46.971 | 2026-10-06 23:35:36 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ASAMAURTRCT.md`</small>
