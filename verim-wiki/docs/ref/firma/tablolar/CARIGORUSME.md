# CARIGORUSME

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Bakım / Onarım / Servis](../moduller/bakim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: cari görüşme/ziyaret kaydı (tarih, görüşen, görüşülen kişi, açıklama, özel kodlar). Yalnız V1'de 19 kayıt (çoğu deneme).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CariGorusme_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `Adres_FID` | int | ✓ | → [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_ |  |  | · |  |  |  |  |  |  |  |  |
| 4 | `Tarih` | datetime | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 5 | `Saat` | time | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 6 | `GorusenKisi` | varchar(30) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 7 | `GorusulenKisi` | varchar(30) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 8 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  | 15.8 |  |  |  |  |  |  |  |  |
| 9 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  | 15.8 |  |  |  |  |  |  |  |  |
| 10 | `Aciklama` | varchar(100) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 11 | `Notlar` | text | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 12 | `Turu` | varchar(5) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Adres_FID` → [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CARIGORUSME"] -->|CariKart_FID| n1["CARIKART"]
    n0["CARIGORUSME"] -->|Adres_FID| n2["ADRES"]
    n0["CARIGORUSME"] -->|OzelKod_FID| n3["OZELLIST"]
    n0["CARIGORUSME"] -->|OzelKod2_FID| n3["OZELLIST"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_CARIGORUSME](../viewler/View_CARIGORUSME.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__CARIGORUSME | CLUSTERED | ✓ | ✓ | CariGorusme_ID |  |
| PK_CARIGORUSME | CLUSTERED | ✓ | ✓ | CariGorusme_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CariGorusme_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 19 | min `1` · max `19` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `2` · max `4816` |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 9 | min `2026-02-26T00:00:00` · max `2026-03-05T15:01:13` |

??? abstract "Saat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 13 | min `11:34:16` · max `17:52:40` |

??? abstract "GorusenKisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 12 | `sa***` (6); `gö***` (3); `SA***` (2); `tt***` (1); `sq***` (1); `hh***` (1); `al***` (1) |

??? abstract "GorusulenKisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 12 | `mu***` (5); `go***` (3); `SA***` (2); `me***` (1); `tt***` (1); `ma***` (1); `hh***` (1); `ve***` (1) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 15.8% | 2 | min `266` · max `268` |

??? abstract "OzelKod2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 15.8% | 1 | min `267` · max `267` |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 12 | `bayi potansiyeli` (5); `aciklamaaa` (3); `ZİYARET` (2); `bayilik` (1); `ttttt` (1); `aciklama` (1); `hh` (1); `potansiyel` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-02-10 17:07:02 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:34 |
| Sip·V1 | siparis | 19 | 2026-02-05 11:51:09 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:51:53 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:08:42 |
| Topt·V8 | toptan | 0 | 2026-02-11 08:24:10 |
| eTic·Adım | eticaret | 0 | 2026-02-05 09:46:27 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:57:42 |
| Ürt·Elitra | uretim | 0 | 2026-02-19 09:13:18 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:38 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CARIGORUSME.md`</small>
