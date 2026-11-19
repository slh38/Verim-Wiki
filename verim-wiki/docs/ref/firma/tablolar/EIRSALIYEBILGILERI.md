# EIRSALIYEBILGILERI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> e-İrsaliye taşıma bilgileri — taşıyıcı türü (FIRMA/SAHIS), taşıyıcı ünvan/VKN, şoför ad-soyad, plaka, dorse plakası, boş/dolu kg, senaryo (TEMELIRSALIYE), tip (SEVK).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EIrsaliyeBilgileri_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 2 | `TasiyiciTuru` | varchar(10) | ✓ |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 3 | `FirmaUnvanı` | varchar(100) | ✓ |  | **100.0** |  | · |  |  |  | **97.4** |  |  |  |  |
| 4 | `VergiNo` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 5 | `SoforAdi` | varchar(50) | ✓ |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 6 | `Plaka` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 7 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 8 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ | · |  | · |  |  |  | · |  |  |  |  |
| 9 | `BosKg` | decimal(18,4) | ✓ |  | · |  | · |  |  |  | · |  |  |  |  |
| 10 | `DoluKg` | decimal(18,4) | ✓ |  | · |  | · |  |  |  | · |  |  |  |  |
| 11 | `SoforSoyAdi` | varchar(50) | ✓ |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 12 | `Tasiyici_FID` | int | ✓ | → [TASIYICI](../tablolar/TASIYICI.md) _(ad kuralından tahmin)_ | **100.0** |  | · |  |  |  | **97.4** |  |  |  |  |
| 13 | `DorsePlakasi` | varchar(20) | ✓ |  | · |  | **100.0** |  |  |  | · |  |  |  |  |
| 14 | `Senaryo` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |
| 15 | `IrsaliyeTipi` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  |  |  | **100.0** |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `Tasiyici_FID` → [TASIYICI](../tablolar/TASIYICI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EIRSALIYEBILGILERI"] -->|Irsaliye_FID| n1["IRSALIYE"]
    n0["EIRSALIYEBILGILERI"] -->|StokFisi_FID| n2["STOKFISI"]
    n0["EIRSALIYEBILGILERI"] -->|Tasiyici_FID| n3["TASIYICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EIRSALIYEBILGILERI | CLUSTERED | ✓ | ✓ | EIrsaliyeBilgileri_ID |  |
| PK_EIRSALIYEBILGILERI | CLUSTERED | ✓ | ✓ | EIrsaliyeBilgileri_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "EIrsaliyeBilgileri_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 87 | min `1` · max `1086` |
    | Sip·V1 | 100.0% | 16 | min `1` · max `17` |
    | eTic·Adım | 100.0% | 38 | min `1` · max `38` |

??? abstract "TasiyiciTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `FIRMA` (87) |
    | Sip·V1 | 100.0% | 1 | `SAHIS` (16) |
    | eTic·Adım | 100.0% | 2 | `FIRMA` (37); `SAHIS` (1) |

??? abstract "FirmaUnvanı"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `MN*** KA*** YU*** VE***` (48); `Ra*** Mo*** Ço*** Ge***` (21); `Yu*** Ka*** Se*** A.***` (15); `Ar*** Ka*** Yu*** Yu***` (3) |
    | eTic·Adım | 97.4% | 2 | `AD*** RE*** SA***` (36); `AD*** RE***` (1) |

??? abstract "VergiNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `[10 haneli numara]` (87) |
    | Sip·V1 | 100.0% | 1 | `[11 haneli numara]` (16) |
    | eTic·Adım | 100.0% | 3 | `[10 haneli numara]` (37); `[11 haneli numara]` (1) |

??? abstract "SoforAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `MN***` (48); `Ra*** Mo*** Ço*** Ge***` (21); `Yu***` (15); `AR***` (3) |
    | Sip·V1 | 100.0% | 1 | `be***` (16) |
    | eTic·Adım | 100.0% | 3 | `BU***` (36); `ÖM***` (1); `Er***` (1) |

??? abstract "Plaka"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `38***` (72); `34***` (15) |
    | Sip·V1 | 100.0% | 1 | `38***` (16) |
    | eTic·Adım | 100.0% | 8 | `38*** AR*** 69***` (22); `38*** R*** 06***` (6); `38*** AH*** 07***` (4); `38*** AO*** 05***` (3); `38***` (2); `33*** EK*** 80***` (1) |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 87 | min `584` · max `78762` |
    | Sip·V1 | 100.0% | 11 | min `18773` · max `18805` |
    | eTic·Adım | 100.0% | 38 | min `1285` · max `17367` |

??? abstract "SoforSoyAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Ka***` (63); `Te*** Ti***` (21); `KA***` (3) |
    | Sip·V1 | 100.0% | 1 | `şa***` (16) |
    | eTic·Adım | 100.0% | 3 | `DE***` (36); `ER***` (1); `ek***` (1) |

??? abstract "Tasiyici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `1` · max `4` |
    | eTic·Adım | 97.4% | 3 | min `1` · max `3` |

??? abstract "DorsePlakasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `38***` (16) |

??? abstract "Senaryo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TEMELIRSALIYE` (87) |
    | Sip·V1 | 100.0% | 1 | `TEMELIRSALIYE` (16) |
    | eTic·Adım | 100.0% | 1 | `TEMELIRSALIYE` (38) |

??? abstract "IrsaliyeTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `SEVK` (87) |
    | Sip·V1 | 100.0% | 1 | `SEVK` (16) |
    | eTic·Adım | 100.0% | 1 | `SEVK` (38) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 87 | 2026-01-01 08:59:23 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:11:14 |
| Sip·V1 | siparis | 16 | 2025-08-16 15:37:44 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:40 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:58 |
| Topt·V8 | toptan | 0 | 2025-09-24 10:00:37 |
| eTic·Adım | eticaret | 38 | 2026-01-05 23:58:59 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:27 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:40 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:32 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:52 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EIRSALIYEBILGILERI.md`</small>
