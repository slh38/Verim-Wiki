# EFATURAIADE

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> İade faturasının referans aldığı orijinal fatura(lar) — GİB iade faturasında 'BillingReference' için (fatura no, tarih). V21'de 74 kayıt.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EFaturaIade_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  |  |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  |  |  |
| 3 | `AlisFatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_ | · |  |  |  |  |  | · | · |  |  |  |
| 4 | `FaturaNo` | varchar(20) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  |  |  |
| 5 | `FaturaTipi` | varchar(20) | ✓ |  | · |  |  |  |  |  | · | · |  |  |  |
| 6 | `FaturaTarihi` | datetime | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `AlisFatura_FID` → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EFATURAIADE"] -->|Fatura_FID| n1["FATURA"]
    n0["EFATURAIADE"] -->|AlisFatura_FID| n1["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EFATURAIADE | CLUSTERED | ✓ | ✓ | EFaturaIade_ID |  |
| PK_EFATURAIADE | CLUSTERED | ✓ | ✓ | EFaturaIade_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "EFaturaIade_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 76 | min `1` · max `76` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 75 | min `715` · max `78446` |
    | eTic·Adım | 100.0% | 1 | min `12673` · max `12673` |
    | eTic·DBMob | 100.0% | 1 | min `19298` · max `19298` |

??? abstract "FaturaNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 69 | `ISF[13 hane]` (21); `ISE[13 hane]` (15); `DMG[13 hane]` (5); `STF[13 hane]` (3); `MYR[13 hane]` (3); `ULS[13 hane]` (3); `OZN[13 hane]` (3); `ACR[13 hane]` (2) |
    | eTic·Adım | 100.0% | 1 | `UHD[13 hane]` (1) |
    | eTic·DBMob | 100.0% | 1 | `SAS[13 hane]` (1) |

??? abstract "FaturaTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 64 | min `2024-05-21T00:00:00` · max `2026-09-30T00:00:00` |
    | eTic·Adım | 100.0% | 1 | min `2020-06-30T00:00:00` · max `2020-06-30T00:00:00` |
    | eTic·DBMob | 100.0% | 1 | min `2026-05-13T00:00:00` · max `2026-05-13T00:00:00` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 76 | 2026-01-01 08:59:22 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:29 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:58 |
| Topt·V8 | toptan | 0 | 2025-01-02 13:36:42 |
| eTic·Adım | eticaret | 1 | 2026-01-05 23:58:58 |
| eTic·DBMob | eticaret | 1 | 2026-01-01 10:52:26 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:40 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:32 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:51 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EFATURAIADE.md`</small>
