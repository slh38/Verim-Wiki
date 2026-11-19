# __DISTRICT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> İlçe sözlüğü (DistrictId, CityId, DistrictName) — pazar yeri adres eşlemesi; 1.008 kayıt.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DistrictId` | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 2 | `CountryId` | int | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 3 | `CityId` | int | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 4 | `DistrictName` | nvarchar(max) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |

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

??? abstract "DistrictId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |
    | Rest·Altın | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |
    | Sip·V1 | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |
    | Rest·V2 | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |
    | Mezb·V3 | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |
    | Topt·V8 | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |
    | eTic·Adım | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |
    | eTic·DBMob | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |
    | Ürt·Elitra | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |
    | Ürt·Brango | 100.0% | 1008 | `1` (1); `2` (1); `3` (1); `4` (1); `5` (1); `6` (1); `7` (1); `8` (1) |

??? abstract "CountryId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `1` (961); `270` (47) |
    | Rest·Altın | 100.0% | 2 | `1` (961); `270` (47) |
    | Sip·V1 | 100.0% | 2 | `1` (961); `270` (47) |
    | Rest·V2 | 100.0% | 2 | `1` (961); `270` (47) |
    | Mezb·V3 | 100.0% | 2 | `1` (961); `270` (47) |
    | Topt·V8 | 100.0% | 2 | `1` (961); `270` (47) |
    | eTic·Adım | 100.0% | 2 | `1` (961); `270` (47) |
    | eTic·DBMob | 100.0% | 2 | `1` (961); `270` (47) |
    | Ürt·Elitra | 100.0% | 2 | `1` (961); `270` (47) |
    | Ürt·Brango | 100.0% | 2 | `1` (961); `270` (47) |

??? abstract "CityId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |
    | Rest·Altın | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |
    | Sip·V1 | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |
    | Rest·V2 | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |
    | Mezb·V3 | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |
    | Topt·V8 | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |
    | eTic·Adım | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |
    | eTic·DBMob | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |
    | Ürt·Elitra | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |
    | Ürt·Brango | 100.0% | 86 | `34` (39); `35` (31); `42` (31); `6` (25); `25` (20); `37` (20); `7` (19); `10` (19) |

??? abstract "DistrictName"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |
    | Rest·Altın | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |
    | Sip·V1 | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |
    | Rest·V2 | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |
    | Mezb·V3 | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |
    | Topt·V8 | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |
    | eTic·Adım | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |
    | eTic·DBMob | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |
    | Ürt·Elitra | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |
    | Ürt·Brango | 100.0% | 917 | `Merkez` (62); `Yeni�ehir` (3); `Ye�ilyurt` (3); `G�lba��` (2); `Bayat` (2); `Kalecik` (2); `Aksu` (2); `Kemer` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1.008 | 2026-01-01 09:08:42 |
| Rest·Altın | restoran | 1.008 | 2023-02-04 17:01:42 |
| Sip·V1 | siparis | 1.008 | 2025-01-04 15:13:16 |
| Rest·V2 | restoran | 1.008 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 1.008 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 1.008 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 1.008 | 2026-01-06 00:01:23 |
| eTic·DBMob | eticaret | 1.008 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 1.008 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 1.008 | 2026-01-05 10:46:26 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__DISTRICT.md`</small>
