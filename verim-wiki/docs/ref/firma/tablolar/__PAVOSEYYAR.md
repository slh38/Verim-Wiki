# __PAVOSEYYAR

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Eşleştirilmiş Pavo cihazları — seri no, pairing ID/kodu, cihaz parmak izi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  | **100.0** | **100.0** |  |  |  |  |  |  | – |  |
| 2 | `SerialNo` | varchar(50) | ✓ |  |  | **100.0** | **100.0** |  |  |  |  |  |  | – |  |
| 3 | `PairingId` | int | ✓ |  |  | **100.0** | **100.0** |  |  |  |  |  |  | – |  |
| 4 | `PairingCode` | varchar(50) | ✓ |  |  | **100.0** | **100.0** |  |  |  |  |  |  | – |  |
| 5 | `TargetFingerPrint` | varchar(250) | ✓ |  |  | **100.0** | **100.0** |  |  |  |  |  |  | – |  |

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
| PK___PAVOSEYYAR | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | min `25` · max `26` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |

??? abstract "SerialNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `PAV[9 hane]` (2) |
    | Sip·V1 | 100.0% | 1 | `PAV[9 hane]` (1) |

??? abstract "PairingId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `311` (1); `310` (1) |
    | Sip·V1 | 100.0% | 1 | `423558` (1) |

??? abstract "PairingCode"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | `318714` (1); `453639` (1) |
    | Sip·V1 | 100.0% | 1 | `945824` (1) |

??? abstract "TargetFingerPrint"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `SPRD/sl8541e_1h10_oversea/sl8541e_1h10:9/PPR1.180610.011/245…` (2) |
    | Sip·V1 | 100.0% | 1 | `alps/full_aiv8175p2_bsp/aiv8175p2_bsp:11/RP1A.200720.011/24:…` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:55 |
| Rest·Altın | restoran | 2 | 2025-02-24 13:11:30 |
| Sip·V1 | siparis | 1 | 2025-01-04 15:13:19 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:44 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:27 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:42 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:32 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:28 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__PAVOSEYYAR.md`</small>
