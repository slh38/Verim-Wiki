# __N11_ATTRIBUTES

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 N11 kategori özellik seçenekleri (AttrId, AttrOption) — V21 976.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 2 | `AttrId` | bigint | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 3 | `AttrOption` | varchar(100) | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 4 | `LastAddedDate` | date | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___N11_ATTRIBUTES | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 976 | min `1` · max `976` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `8372` |

??? abstract "AttrId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `1` (778); `624` (114); `6770` (84) |
    | eTic·DBMob | 100.0% | 26 | `425` (2720); `844` (626); `239` (386); `2443` (278); `1279` (244); `11` (216); `2445` (134); `1642` (70) |

??? abstract "AttrOption"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 483 | `Sevi` (4); `Hipp` (4); `Fresh’n Soft` (4); `Diğer` (4); `Bübchen` (4); `İpek` (2); `İnci` (2); `Özlem Toys` (2) |
    | eTic·DBMob | 100.0% | 2553 | `Diğer` (31); `Yok` (24); `Var` (22); `5 MP` (8); `2 MP` (8); `13 MP` (8); `12 MP` (8); `8 MP` (6) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 976 | 2026-01-01 09:08:54 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:27 |
| eTic·DBMob | eticaret | 8.372 | 2026-01-01 10:58:41 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:32 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:28 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__N11_ATTRIBUTES.md`</small>
