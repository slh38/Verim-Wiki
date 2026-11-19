# KDVMUAFIYETI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Fatura (satır) başına KDV muafiyet/istisna kodu ve sebebi; e-Fatura XML'inde TaxExemptionReasonCode/Reason olarak gönderilir. V21'de 5.064 satır (neredeyse hepsi 301 'Mal ihracatı', 4.098 satış faturası), V8'de 31; diğerlerinde boş. GeraPOSWeb (🟧 UyumSoft fatura oluşturucu) okur.

## Açıklama

## Not

Veritabanında bu tabloya yazan nesne yok; satırları masaüstü uygulama ya da fatura oluşturan entegrasyon yazıyor. GeraPOSWeb e-Fatura hazırlarken satırın muafiyetini kullanıyor. `EFaturaTuru = 'IHRACAT'` ise kodu her durumda 301, `EFaturaTipi = 'IHRACKAYITLI'` ise 701 olarak eziyor. Bkz. [e-Fatura](../../../akislar/efatura.md).

V21'deki 301 kayıtları yurt dışı pazar yeri satışlarına (mikro ihracat) ait görünüyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KdvMuafiyeti_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  |  |  |  | **100.0** | **100.0** | **100.0** |  |  |  |
| 2 | `Fatura_FID` | int | ✓ | Fatura. V21'de 5.063 FT_Satis + 1 FT_AlisIade.<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **100.0** |  |  |  |  | **87.1** | **100.0** | **61.5** |  |  |  |
| 3 | `FaturaDT_FID` | int | ✓ | Fatura satırı. GeraPOSWeb önce satır eşleşmesini, yoksa fatura düzeyindeki kaydı kullanır.<br>→ [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ | **100.0** |  |  |  |  | **87.1** | **100.0** | **61.5** |  |  |  |
| 4 | `KdvMuafiyetKodu` | varchar(10) | ✓ | GİB istisna kodu. V21: 301 (5.046 satır, 11/1-a mal ihracatı), 230 (16, külçe altın), 231 (1); V8: 351 'İstisna olmayan diğer' (%74 dolu).<br>**eticaret:** 301 = mikro ihracat (yurt dışı pazar yeri siparişleri); satırların KDV'si 0 (5.046'nın 5.040'ı). | **100.0** |  |  |  |  | **74.2** | **100.0** | **92.3** |  |  |  |
| 5 | `KdvMuafiyetSebebi` | varchar(250) | ✓ | Kodun metni ('11/1 - a Mal ihracatı'); e-Faturaya olduğu gibi yazılır. | **100.0** |  |  |  |  | **74.2** | **100.0** | **92.3** |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KDVMUAFIYETI"] -->|Fatura_FID| n1["FATURA"]
    n0["KDVMUAFIYETI"] -->|FaturaDT_FID| n2["FATURADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KDVMUAFIYETI | CLUSTERED | ✓ | ✓ | KdvMuafiyeti_ID |  |
| PK_KDVMUAFIYETI | CLUSTERED | ✓ | ✓ | KdvMuafiyeti_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KdvMuafiyeti_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `8289` |
    | Topt·V8 | 100.0% | 31 | min `1` · max `31` |
    | eTic·Adım | 100.0% | 2 | min `1` · max `2` |
    | eTic·DBMob | 100.0% | 13 | min `1` · max `13` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4033 | min `87` · max `80099` |
    | Topt·V8 | 87.1% | 24 | min `1654` · max `8612` |
    | eTic·Adım | 100.0% | 2 | min `390` · max `2699` |
    | eTic·DBMob | 61.5% | 8 | min `3624` · max `33502` |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `8363211` · max `8478883` |
    | Topt·V8 | 87.1% | 27 | min `2026` · max `10515` |
    | eTic·Adım | 100.0% | 2 | min `622` · max `4302` |
    | eTic·DBMob | 61.5% | 8 | min `6308` · max `43568` |

??? abstract "KdvMuafiyetKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `301` (4993); `230` (5); `231` (1); `351` (1) |
    | Topt·V8 | 74.2% | 1 | `351` (23) |
    | eTic·Adım | 100.0% | 1 | `351` (2) |
    | eTic·DBMob | 92.3% | 1 | `351` (12) |

??? abstract "KdvMuafiyetSebebi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `11/1 - a Mal ihracatı` (4993); `17/4-g Külçe Altın, Külçe Gümüş Ve Kiymetli Taşlarin Teslimi` (5); `17/4-g Metal Plastik, Lastik, Kauçuk, Kağit, Cam Hurda Ve At…` (1); `İstisna Olmayan Diğer` (1) |
    | Topt·V8 | 74.2% | 1 | `İstisna Olmayan Diğer` (23) |
    | eTic·Adım | 100.0% | 1 | `İstisna Olmayan Diğer` (2) |
    | eTic·DBMob | 92.3% | 1 | `İstisna Olmayan Diğer` (12) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 5.315 | 2026-01-01 08:59:29 |
| Rest·Altın | restoran | 0 | 2023-01-07 17:17:07 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:03 |
| Topt·V8 | toptan | 31 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 2 | 2026-01-05 23:59:04 |
| eTic·DBMob | eticaret | 13 | 2026-01-01 10:52:38 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:45 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:37 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:56 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KDVMUAFIYETI.md`</small>
