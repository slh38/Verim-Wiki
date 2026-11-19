# YETKI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Eski yetki tablosu: modül başına üç bayrak (KASAKART, KASAKART1, KASAKART2… muhtemelen görme/ekleme/silme). Yerelde 2 satır; yerini KULLANICIYETKI almış.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Yetki_ID` 🔑 identity | int |  |  | **100.0** |  |
| 2 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **100.0** |  |
| 3 | `Firma_FID` | int | ✓ | → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ | **100.0** |  |
| 4 | `KULLAN` | bit | ✓ |  | **100.0** |  |
| 5 | `KASAKART` | bit | ✓ |  | **100.0** |  |
| 6 | `KASAKART1` | bit | ✓ |  | **100.0** |  |
| 7 | `KASAKART2` | bit | ✓ |  | **100.0** |  |
| 8 | `CARIKART` | bit | ✓ |  | **100.0** |  |
| 9 | `CARIKART1` | bit | ✓ |  | **100.0** |  |
| 10 | `CARIKART2` | bit | ✓ |  | **100.0** |  |
| 11 | `BANKAKART` | bit | ✓ |  | **100.0** |  |
| 12 | `BANKAKART1` | bit | ✓ |  | **100.0** |  |
| 13 | `BANKAKART2` | bit | ✓ |  | **100.0** |  |
| 14 | `STOKKART` | bit | ✓ |  | **100.0** |  |
| 15 | `STOKKART1` | bit | ✓ |  | **100.0** |  |
| 16 | `STOKKART2` | bit | ✓ |  | **100.0** |  |
| 17 | `BUGUNRAPOR` | bit | ✓ |  | **100.0** |  |
| 18 | `BUGUNRAPOR1` | bit | ✓ |  | **100.0** |  |
| 19 | `BUGUNRAPOR2` | bit | ✓ |  | **100.0** |  |
| 20 | `KASAISLEM` | bit | ✓ |  | **100.0** |  |
| 21 | `KASAISLEM1` | bit | ✓ |  | **100.0** |  |
| 22 | `KASAISLEM2` | bit | ✓ |  | **100.0** |  |
| 23 | `FATURA` | bit | ✓ |  | **100.0** |  |
| 24 | `FATURA1` | bit | ✓ |  | **100.0** |  |
| 25 | `FATURA2` | bit | ✓ |  | **100.0** |  |
| 26 | `STOKHAREKET` | bit | ✓ |  | **100.0** |  |
| 27 | `STOKHAREKET1` | bit | ✓ |  | **100.0** |  |
| 28 | `STOKHAREKET2` | bit | ✓ |  | **100.0** |  |
| 29 | `SIPARIS` | bit | ✓ |  | **100.0** |  |
| 30 | `SIPARIS1` | bit | ✓ |  | **100.0** |  |
| 31 | `SIPARIS2` | bit | ✓ |  | **100.0** |  |
| 32 | `DEKONT` | bit | ✓ |  | **100.0** |  |
| 33 | `DEKONT1` | bit | ✓ |  | **100.0** |  |
| 34 | `DEKONT2` | bit | ✓ |  | **100.0** |  |
| 35 | `CEKSENET` | bit | ✓ |  | **100.0** |  |
| 36 | `CEKSENET1` | bit | ✓ |  | **100.0** |  |
| 37 | `CEKSENET2` | bit | ✓ |  | **100.0** |  |
| 38 | `BANKAISLEM` | bit | ✓ |  | **100.0** |  |
| 39 | `BANKAISLEM1` | bit | ✓ |  | **100.0** |  |
| 40 | `BANKAISLEM2` | bit | ✓ |  | **100.0** |  |
| 41 | `ADRES` | bit | ✓ |  | **100.0** |  |
| 42 | `ADRES1` | bit | ✓ |  | **100.0** |  |
| 43 | `ADRES2` | bit | ✓ |  | **100.0** |  |
| 44 | `GOREV` | bit | ✓ |  | **100.0** |  |
| 45 | `GOREV1` | bit | ✓ |  | **100.0** |  |
| 46 | `GOREV2` | bit | ✓ |  | **100.0** |  |
| 47 | `CARIHAREKET` | bit | ✓ |  | **100.0** |  |
| 48 | `OZELLESTIR` | bit | ✓ |  | **100.0** |  |
| 49 | `TAKSIT` | bit | ✓ |  | **100.0** |  |
| 50 | `TAKSIT1` | bit | ✓ |  | **100.0** |  |
| 51 | `TAKSIT2` | bit | ✓ |  | **100.0** |  |
| 52 | `MUHASEBE` | bit | ✓ |  | **100.0** |  |
| 53 | `MUHASEBE1` | bit | ✓ |  | **100.0** |  |
| 54 | `MUHASEBE2` | bit | ✓ |  | **100.0** |  |
| 55 | `URETIM` | bit | ✓ |  | **100.0** |  |
| 56 | `URETIM1` | bit | ✓ |  | **100.0** |  |
| 57 | `URETIM2` | bit | ✓ |  | **100.0** |  |
| 58 | `RAPORLAR` | bit | ✓ |  | **100.0** |  |
| 59 | `IRSALIYELER` | bit | ✓ |  | **100.0** |  |
| 60 | `IRSALIYELER2` | bit | ✓ |  | **100.0** |  |
| 61 | `IRSALIYELER3` | bit | ✓ |  | **100.0** |  |
| 62 | `GOREVNOTU` | bit | ✓ |  | **100.0** |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_
- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["YETKI"] -->|Kullanici_FID| n1["KULLANICI"]
    n0["YETKI"] -->|Firma_FID| n2["FIRMA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__YETKI__8A62CFB308B54D69 | CLUSTERED | ✓ | ✓ | Yetki_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Yetki_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Yetki_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | min `1` · max `2` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | min `1` · max `2` |

??? abstract "Firma_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | min `1` · max `1` |

??? abstract "KULLAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "KASAKART"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "KASAKART1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "KASAKART2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "CARIKART"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "CARIKART1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "CARIKART2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "BANKAKART"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "BANKAKART1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "BANKAKART2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "STOKKART"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "STOKKART1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "STOKKART2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "BUGUNRAPOR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "BUGUNRAPOR1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "BUGUNRAPOR2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "KASAISLEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "KASAISLEM1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "KASAISLEM2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "FATURA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "FATURA1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "FATURA2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "STOKHAREKET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "STOKHAREKET1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "STOKHAREKET2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "SIPARIS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "SIPARIS1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "SIPARIS2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "DEKONT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "DEKONT1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "DEKONT2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "CEKSENET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "CEKSENET1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "CEKSENET2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "BANKAISLEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "BANKAISLEM1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "BANKAISLEM2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "ADRES"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "ADRES1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "ADRES2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "GOREV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "GOREV1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "GOREV2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "CARIHAREKET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "OZELLESTIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "TAKSIT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "TAKSIT1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "TAKSIT2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "MUHASEBE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "MUHASEBE1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "MUHASEBE2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "URETIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "URETIM1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "URETIM2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "RAPORLAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "IRSALIYELER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "IRSALIYELER2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "IRSALIYELER3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

??? abstract "GOREVNOTU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | `1` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 2 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/YETKI.md`</small>
