# __KULLANILIYOR

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kayıt kilidi: hangi kullanıcı hangi ekranda (SevkiyatPlanlama, HAYVANGIRISON) hangi kaydı açtı, giriş/çıkış zamanı, aktif. İki kullanıcının aynı sevkiyatı/hayvan girişini aynı anda düzenlemesini engeller. V3 2.784, V1 92.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Kullaniliyor_ID` 🔑 identity | int |  |  |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** | – |  |
| 2 | `KullananKullanici_FID` | int | ✓ |  |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** | – |  |
| 3 | `KullanilanTablo` | varchar(50) | ✓ |  |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** | – |  |
| 4 | `IslemKart_FID` | int | ✓ |  |  |  | **100.0** |  | **100.0** |  |  |  | **99.9** | – |  |
| 5 | `GirisZamani` | datetime | ✓ |  |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** | – |  |
| 6 | `CikisZamani` | datetime | ✓ |  |  |  | **100.0** |  | **99.7** |  |  |  | **99.9** | – |  |
| 7 | `Aktif` hesaplanan | bit | ✓ |  |  |  | · |  | 0.3 |  |  |  | 0.1 | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `KullananKullanici_FID` → ❓ _hedef bulunamadı_
- `IslemKart_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__KULLANILIYOR](../tablolar/__KULLANILIYOR.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___KULLANILIYOR | CLUSTERED | ✓ | ✓ | Kullaniliyor_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Kullaniliyor_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 92 | min `1` · max `92` |
    | Mezb·V3 | 100.0% | 2784 | min `1` · max `5765` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `10719` |

??? abstract "KullananKullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 4 | min `1` · max `32` |
    | Mezb·V3 | 100.0% | 5 | min `1` · max `6` |
    | Ürt·Elitra | 100.0% | 2 | min `2` · max `11` |

??? abstract "KullanilanTablo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `SevkiyatPlanlama` (92) |
    | Mezb·V3 | 100.0% | 2 | `HAYVANGIRISON` (2745); `SevkiyatPlanlama` (39) |
    | Ürt·Elitra | 100.0% | 2 | `URUNPAKETLEME` (4367); `SevkiyatPlanlama` (633) |

??? abstract "IslemKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 32 | min `17` · max `4778` |
    | Mezb·V3 | 100.0% | 8 | min `-1` · max `231` |
    | Ürt·Elitra | 99.9% | 3256 | min `0` · max `160904` |

??? abstract "GirisZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 92 | min `2025-01-13T17:34:01` · max `2026-06-29T16:24:55` |
    | Mezb·V3 | 100.0% | 2784 | min `2026-01-03T09:51:34` · max `2026-11-13T09:12:01` |
    | Ürt·Elitra | 100.0% | 5000 | min `2026-01-05T11:34:41` · max `2026-11-17T14:40:10` |

??? abstract "CikisZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 87 | min `2025-01-13T17:34:03` · max `2026-06-29T16:24:57` |
    | Mezb·V3 | 99.7% | 2745 | min `2026-01-03T09:51:36` · max `2026-11-13T09:12:17` |
    | Ürt·Elitra | 99.9% | 4987 | min `2026-01-05T11:34:55` · max `2026-11-17T14:50:49` |

??? abstract "Aktif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 0.3% | 1 | `1` (9) |
    | Ürt·Elitra | 0.1% | 1 | `1` (6) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:52 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 92 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 2.784 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:26 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:41 |
| Ürt·Elitra | uretim | 9.720 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:28 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KULLANILIYOR.md`</small>
