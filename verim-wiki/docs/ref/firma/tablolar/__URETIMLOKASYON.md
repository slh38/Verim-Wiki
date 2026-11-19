# __URETIMLOKASYON

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Üretim lokasyonları (yalnız mezbaha V3, 4).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ULokasyon_ID` 🔑 identity | int |  |  |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 2 | `Uretim_FID` | int |  | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 3 | `UretimPartiNo` | varchar(50) |  |  |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 4 | `Lokasyon` | varchar(50) |  |  |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 5 | `Miktar` | decimal(18,6) |  |  |  |  |  |  | **100.0** |  |  |  |  | – |  |
| 6 | `SonMiktar` | decimal(18,6) |  |  |  |  |  |  | **100.0** |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIMLOKASYON"] -->|Uretim_FID| n1["URETIM"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___URETIMLOKASYON | CLUSTERED | ✓ | ✓ | ULokasyon_ID,Uretim_FID,UretimPartiNo,Lokasyon |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ULokasyon_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 4 | min `1` · max `1003` |

??? abstract "Uretim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 4 | min `2014` · max `3035` |

??? abstract "UretimPartiNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 4 | `091126-4` (1); `091126-3` (1); `151026-2` (1); `151026-1` (1) |

??? abstract "Lokasyon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 4 | `OBBKK[8 hane]` (2); `WBKN[8 hane]` (2) |

??? abstract "Miktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 4 | `325` (1); `245` (1); `248` (1); `238` (1) |

??? abstract "SonMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 4 | `325` (1); `245` (1); `248` (1); `238` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:10 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:49 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:22 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:18 |
| Mezb·V3 | mezbaha | 4 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:33 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:32 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:45 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMLOKASYON.md`</small>
