# CHARSERI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> CHARLIST grafiklerinin seri SQL'leri ve tarih alanı (yalnız testte, 6).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `CharSeri_ID` 🔑 identity | int |  |  |  | **100.0** |
| 2 | `CharList_FID` | int |  | → [CHARLIST](../tablolar/CHARLIST.md) _(ad kuralından tahmin)_ |  | **100.0** |
| 3 | `SeriAdi` | varchar(20) | ✓ |  |  | **100.0** |
| 4 | `Sorgu` | text | ✓ |  |  | **100.0** |
| 5 | `TarihAlanAdi` | varchar(25) | ✓ |  |  | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CharList_FID` → [CHARLIST](../tablolar/CHARLIST.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CHARSERI"] -->|CharList_FID| n1["CHARLIST"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_CHARSORGU | CLUSTERED | ✓ | ✓ | CharSeri_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CharSeri_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 6 | min `1` · max `6` |

??? abstract "CharList_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 6 | min `1` · max `6` |

??? abstract "SeriAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 4 | `Seri1` (3); `Toplamlar` (1); `Seri 1` (1); `seri` (1) |

??? abstract "TarihAlanAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 2 | `ISLEMTARIHI` (4); `TARIH` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2023-12-31 17:35:22 |
| SQL·test | sistem | 6 | 2025-02-24 13:09:09 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/CHARSERI.md`</small>
