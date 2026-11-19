# __CITYS

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Dünya şehirleri sözlüğü (CityId, CityName, CountryId) — pazar yeri adres eşlemesi için; tüm DB'lerde aynı 4.756 kayıt.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CityId` 🔑 identity | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 2 | `CityName` | nvarchar(max) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 3 | `CountryId` | int | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__users](../viewler/__users.md)

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CityId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4756 | min `1` · max `4756` |
    | Rest·Altın | 100.0% | 4756 | min `1` · max `4756` |
    | Sip·V1 | 100.0% | 4756 | min `1` · max `4756` |
    | Rest·V2 | 100.0% | 4756 | min `1` · max `4756` |
    | Mezb·V3 | 100.0% | 4756 | min `1` · max `4756` |
    | Topt·V8 | 100.0% | 4756 | min `1` · max `4756` |
    | eTic·Adım | 100.0% | 4756 | min `1` · max `4756` |
    | eTic·DBMob | 100.0% | 4756 | min `1` · max `4756` |
    | Ürt·Elitra | 100.0% | 4756 | min `1` · max `4756` |
    | Ürt·Brango | 100.0% | 4756 | min `1` · max `4756` |

??? abstract "CityName"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |
    | Rest·Altın | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |
    | Sip·V1 | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |
    | Rest·V2 | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |
    | Mezb·V3 | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |
    | Topt·V8 | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |
    | eTic·Adım | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |
    | eTic·DBMob | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |
    | Ürt·Elitra | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |
    | Ürt·Brango | 100.0% | 4754 | `Man` (2); `Zaria` (2); `Hameln` (1); `Zanzibar�West` (1); `Zanzibar�North` (1); `Zanzibar�South` (1); `Tanga` (1); `Tabora` (1) |

??? abstract "CountryId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |
    | Rest·Altın | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |
    | Sip·V1 | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |
    | Rest·V2 | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |
    | Mezb·V3 | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |
    | Topt·V8 | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |
    | eTic·Adım | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |
    | eTic·DBMob | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |
    | Ürt·Elitra | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |
    | Ürt·Brango | 100.0% | 232 | `16` (134); `4` (129); `55` (114); `56` (111); `34` (109); `250` (87); `1` (81); `258` (76) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 4.756 | 2026-01-01 09:08:40 |
| Rest·Altın | restoran | 4.756 | 2023-02-04 17:01:42 |
| Sip·V1 | siparis | 4.756 | 2025-01-04 15:13:16 |
| Rest·V2 | restoran | 4.756 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 4.756 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 4.756 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 4.756 | 2026-01-06 00:01:22 |
| eTic·DBMob | eticaret | 4.756 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 4.756 | 2026-01-05 08:10:29 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 4.756 | 2026-01-05 10:46:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__CITYS.md`</small>
