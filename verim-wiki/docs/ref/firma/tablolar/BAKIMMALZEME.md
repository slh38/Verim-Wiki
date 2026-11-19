# BAKIMMALZEME

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Bakım / Onarım / Servis](../moduller/bakim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek servis/bakım: kullanılan malzeme (stok, miktar, fiyat). V1 19, Elitra 1.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BakimMalzeme_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 2 | `BakimOnarim_FID` | int |  | → [BAKIMONARIM](../tablolar/BAKIMONARIM.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 3 | `TURU` | varchar(10) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 4 | `KODU` | varchar(30) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 5 | `ACIKLAMA` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 6 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  |  |  |  | · |  |  |
| 7 | `BIRIMI` | varchar(10) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 8 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  | 15.8 |  |  |  |  |  | · |  |  |
| 9 | `InsMasHiz_FID` | int | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 10 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 11 | `Irsalidt_FID` | int | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 12 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  | · |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `BakimOnarim_FID` → [BAKIMONARIM](../tablolar/BAKIMONARIM.md).`BakimOnarim_ID` (CASCADE)

**Bu tablodan çıkan referanslar (`_FID`):**

- `BakimOnarim_FID` → [BAKIMONARIM](../tablolar/BAKIMONARIM.md) _(ad kuralından tahmin)_
- `InsMasHiz_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Irsalidt_FID` → ❓ _hedef bulunamadı_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [STOKFISIDT](../tablolar/STOKFISIDT.md).`BakimMalzeme_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BAKIMMALZEME"] -->|BakimOnarim_FID| n1["BAKIMONARIM"]
    n0["BAKIMMALZEME"] -->|StokKart_FID| n2["STOKKART"]
    n0["BAKIMMALZEME"] -->|FaturaDT_FID| n3["FATURADT"]
    n4["STOKFISIDT"] -->|BakimMalzeme_FID| n0["BAKIMMALZEME"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (3):** [View_BAKIMMALZEME](../viewler/View_BAKIMMALZEME.md), [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BAKIMMALZEME | CLUSTERED | ✓ | ✓ | BakimMalzeme_ID |  |
| PK__BKMMALZE__8A62CFB31DE57479 | CLUSTERED | ✓ | ✓ | BakimMalzeme_ID |  |
| PK__BAKIMMALZEME | CLUSTERED | ✓ | ✓ | BakimMalzeme_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BakimMalzeme_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 19 | min `3` · max `22` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |

??? abstract "BakimOnarim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | min `6` · max `12` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Stok` (19) |
    | Ürt·Elitra | 100.0% | 1 | `Stok` (1) |

??? abstract "KODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 14 | `ALT001` (2); `ALT002` (2); `003` (2); `ALT005` (2); `ALT008` (2); `ALT032` (1); `ALT011` (1); `ALT019` (1) |
    | Ürt·Elitra | 100.0% | 1 | `S-000012` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 14 | `ALTUS AL 305 - varyant` (2); `ALTUS AL 306 E MİNİ BUZDOLABI` (2); `ydk aass` (2); `ALTUS AL 345 T 420 lt İKİ KAPILI, A+ ENERJİ  BUZDO` (2); `ALTUS AL 366 T 550 lt İKİ KAPILI, A+ ENERJİ BUZDOL` (2); `ALTUS AL 8100 D 8 KG XL KAPAK  1000 DEVİR   A+++` (1); `ALTUS AL 370 N 465 lt NO FROST, A+ ENERJİ BUZDOLAB` (1); `ALTUS AL-376 ESY 610 lt NO FROST, A+ ENERJİ,  Silv` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Alonzo 2'li Koltuk` (1) |

??? abstract "MIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 4 | `1` (15); `5` (2); `10` (1); `6` (1) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ADET` (19) |
    | Ürt·Elitra | 100.0% | 1 | `ADET` (1) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 15.8% | 3 | `50` (1); `100` (1); `5` (1) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 14 | min `1969` · max `1999` |
    | Ürt·Elitra | 100.0% | 1 | min `12` · max `12` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:35:25 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:37 |
| Sip·V1 | siparis | 19 | 2026-10-13 12:29:11 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:11 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:13 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:41 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:12 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:57 |
| Ürt·Elitra | uretim | 1 | 2026-09-22 10:05:46 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:21 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BAKIMMALZEME.md`</small>
