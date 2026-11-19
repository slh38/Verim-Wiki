# __DEPARTMANLAR

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Restoran bölümleri (salon, kat, bahçe, paket) — masalar bir departmana bağlıdır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Departman_ID` 🔑 identity | int |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |
| 2 | `DepartmanAdi` | varchar(50) | ✓ |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__DEPARTMANSIL](../triggerlar/__DEPARTMANSIL.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___DEPARTMANLAR | CLUSTERED | ✓ | ✓ | Departman_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Departman_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | min `1` · max `4` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `5` · max `5` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "DepartmanAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | `PAKET` (1); `KAT3` (1); `KAT2` (1); `KAT1` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Rest·V2 | 100.0% | 1 | `SALON` (1) |
    | Mezb·V3 | 100.0% | 1 | `test` (1) |
    | Topt·V8 | 100.0% | 1 | `masa` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 4 | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | 1 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 1 | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | 1 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 1 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__DEPARTMANLAR.md`</small>
