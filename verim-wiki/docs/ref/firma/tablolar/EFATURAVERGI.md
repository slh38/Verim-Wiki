# EFATURAVERGI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> Fatura satırı bazında ek vergi/muafiyet kayıtları (vergi türü, oran, tutar, muafiyet kodu, KDV'ye etkisi). Satır silinince silinir. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EFaturaVergi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 3 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 4 | `VergiTuru` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 5 | `VergiOrani` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 6 | `VeriTutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 7 | `VergiMuafiyetKodu` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 8 | `KdvEtkisi` | bit | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 9 | `ToplamdanDus` | bit | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EFATURAVERGI"] -->|Fatura_FID| n1["FATURA"]
    n0["EFATURAVERGI"] -->|FaturaDT_FID| n2["FATURADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EFATURAVERGI | CLUSTERED | ✓ | ✓ | EFaturaVergi_ID |  |
| PK_EFATURAVERGI | CLUSTERED | ✓ | ✓ | EFaturaVergi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "EFaturaVergi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `1855` · max `1855` |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `4183` · max `4183` |

??? abstract "VergiTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `0059` (1) |

??? abstract "VergiOrani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `1` (1) |

??? abstract "VeriTutari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `31.53` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:22 |
| Rest·Altın | restoran | 0 | 2023-01-07 17:17:07 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:58 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:59 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:27 |
| Ürt·Elitra | uretim | 1 | 2026-01-05 08:07:40 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:32 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:52 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EFATURAVERGI.md`</small>
