# __URETIMPLANLAMA

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Üretim planlaması: sipariş satırı, sıra, üretim parti no, satın alma onayı ve tarihi. Elitra 7.364.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimPlanlama_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  | **100.0** | – | **100.0** |
| 2 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** | – | **100.0** |
| 3 | `SATIR` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – | **100.0** |
| 4 | `SatinAlmaOnayi` | bit | ✓ |  |  |  |  |  |  |  |  |  | **97.0** | – | · |
| 5 | `Sira` | int | ✓ |  |  |  |  |  |  |  |  |  | **90.1** | – | 14.3 |
| 6 | `UretimPartiNo` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  | **95.7** | – | **100.0** |
| 7 | `SatinAlmaOnayTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  | **97.0** | – | · |
| 8 | `BaslangicTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  | · | – | · |
| 9 | `UretimNot` | varchar(200) | ✓ |  |  |  |  |  |  |  |  |  | 0.2 | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIMPLANLAMA"] -->|SiparisDT_FID| n1["SIPARISDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___URETIMPLANLAMA | CLUSTERED | ✓ | ✓ | UretimPlanlama_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimPlanlama_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 5000 | min `4403` · max `18949` |
    | Ürt·Brango | 100.0% | 7 | min `1` · max `7` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 2743 | min `76864` · max `94666` |
    | Ürt·Brango | 100.0% | 7 | min `5018` · max `5158` |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 159 | `1-0002` (758); `1-0001` (758); `0-0001` (455); `1-0003` (451); `0-0002` (379); `0-0003` (224); `1-0004` (188); `0-0004` (152) |
    | Ürt·Brango | 100.0% | 4 | `0-0001` (3); `0-0002` (2); `0-0003` (1); `0-0004` (1) |

??? abstract "SatinAlmaOnayi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 97.0% | 1 | `1` (4846) |

??? abstract "Sira"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 90.1% | 14 | `1` (722); `2` (645); `3` (595); `6` (582); `5` (481); `4` (462); `7` (347); `8` (247) |
    | Ürt·Brango | 14.3% | 1 | `1` (1) |

??? abstract "UretimPartiNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 95.7% | 56 | `8-3` (159); `10-5` (139); `6-4` (133); `9-7` (132); `8-4` (131); `10-2` (129); `5-2` (129); `9-5` (125) |
    | Ürt·Brango | 100.0% | 2 | `27 - HAFTA` (6); `27 - HAFTA - 2` (1) |

??? abstract "SatinAlmaOnayTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 97.0% | 39 | min `2025-03-13T00:00:00` · max `2026-11-27T00:00:00` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:10 |
| Rest·Altın | restoran | 0 | 2025-05-29 16:05:01 |
| Sip·V1 | siparis | 0 | 2025-12-27 16:47:54 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:46 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:33 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:32 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:45 |
| Ürt·Elitra | uretim | 7.364 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 7 | 2026-01-05 10:46:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMPLANLAMA.md`</small>
