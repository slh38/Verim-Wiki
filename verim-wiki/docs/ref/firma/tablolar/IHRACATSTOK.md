# IHRACATSTOK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> İhracat faturası satır ek bilgisi (GTİP no, kap cinsi/markası/no, teslim adresi, ülke, brüt/net kg, navlun, sigorta). Yalnız V8'de 1 satır. Fatura/satır silinince trigger siler.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `IhracatStok_ID` 🔑 identity | int |  |  |  |  |  |  |  | **100.0** |  |  |  |  |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  |  |  |  |
| 3 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  |  |  |  |
| 4 | `GTIPNo` | varchar(25) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 5 | `UrunKabinCinsi` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 6 | `UrunKabinMarkasi` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 7 | `KapIDNo` | int | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 8 | `KapMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 9 | `UrunTakipNo` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 10 | `GonderimSekli` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 11 | `TeslimAdresi` | varchar(150) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 12 | `UlkeAdi` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 13 | `Ili` | varchar(25) | ✓ |  |  |  |  |  |  | **100.0** |  |  |  |  |  |
| 14 | `Ilcesi` | varchar(50) | ✓ |  |  |  |  |  |  | **100.0** |  |  |  |  |  |
| 15 | `TeslimSarti` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 16 | `TasimaBelgeNo` | varchar(25) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 17 | `BrutKg` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 18 | `NetKg` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 19 | `NavlunBedeli` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 20 | `SigortaBedeli` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 21 | `FaturaDT_UUID` | varchar(36) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["IHRACATSTOK"] -->|Fatura_FID| n1["FATURA"]
    n0["IHRACATSTOK"] -->|FaturaDT_FID| n2["FATURADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md), [TGR_Fatura_InsteadOf_Delete](../triggerlar/TGR_Fatura_InsteadOf_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__IHRACATSTOK | CLUSTERED | ✓ | ✓ | IhracatStok_ID |  |
| PK_IHRACATSTOK | CLUSTERED | ✓ | ✓ | IhracatStok_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "IhracatStok_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `7159` · max `7159` |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `8797` · max `8797` |

??? abstract "Ili"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `KAYSERİ` (1) |

??? abstract "Ilcesi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `MELİKGAZİ` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:12:14 |
| Sip·V1 | siparis | 0 | 2026-02-03 09:32:11 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:52:06 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:43 |
| Topt·V8 | toptan | 1 | 2026-01-19 22:46:28 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:31 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:13 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:05 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:17 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/IHRACATSTOK.md`</small>
