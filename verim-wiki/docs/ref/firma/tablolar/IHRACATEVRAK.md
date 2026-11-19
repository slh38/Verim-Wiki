# IHRACATEVRAK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> İhracat faturası başlık ek bilgisi (IBAN/SWIFT, ödeme şekli/kanalı, teslim şartı, gönderim şekli, kap, navlun, sigorta, CIF). GeraPOSWeb UyumSoft e-Fatura oluşturucu ödeme bilgisini buradan alır. Yalnız V8'de 1 satır. Fatura silinince trigger siler.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `IhracatEvrak_ID` 🔑 identity | int |  |  |  |  |  |  |  | **100.0** |  |  |  |  |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  |  |  |  |
| 3 | `IBAN_Swift` | varchar(50) | ✓ |  |  |  |  |  |  | **100.0** |  |  |  |  |  |
| 4 | `OdemeAciklama` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 5 | `OdemeSekli` | varchar(50) | ✓ |  |  |  |  |  |  | **100.0** |  |  |  |  |  |
| 6 | `OdemeKanali` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 7 | `TeslimAdresi` | varchar(150) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 8 | `UlkeAdi` | varchar(25) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 9 | `TeslimSarti` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 10 | `GonderimSekli` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 11 | `TasimaBelgeNo` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 12 | `ToplamKg` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 13 | `ToplamHacim` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 14 | `ToplamMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 15 | `GTIPNo` | varchar(25) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 16 | `KapCinsi` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 17 | `KapMarkasi` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 18 | `KapIDNo` | int | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 19 | `KapMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 20 | `NavlunBedeli` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 21 | `SigortaBedeli` | decimal(18,6) | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |
| 22 | `CIF` | bit | ✓ |  |  |  |  |  |  | · |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["IHRACATEVRAK"] -->|Fatura_FID| n1["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_Fatura_InsteadOf_Delete](../triggerlar/TGR_Fatura_InsteadOf_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__IHRACATEVRAK | CLUSTERED | ✓ | ✓ | IhracatEvrak_ID |  |
| PK_IHRACATEVRAK | CLUSTERED | ✓ | ✓ | IhracatEvrak_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "IhracatEvrak_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `7159` · max `7159` |

??? abstract "IBAN_Swift"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `TR*** 00*** 00*** 51***` (1) |

??? abstract "OdemeSekli"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `42` (1) |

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
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/IHRACATEVRAK.md`</small>
