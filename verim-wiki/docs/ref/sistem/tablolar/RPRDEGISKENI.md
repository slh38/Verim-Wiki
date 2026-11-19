# RPRDEGISKENI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> RAPORLAR'ın parametreleri (tanım, tip Tarih/Metin, hazır değer '=Bugün').

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `RprDegiskeni_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Raporlar_FID` | smallint | ✓ | → [RAPORLAR](../tablolar/RAPORLAR.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 3 | `DEGISKENNO` | smallint | ✓ |  | **100.0** | **100.0** |
| 4 | `DEGISKENTANIMI` | varchar(30) | ✓ |  | **100.0** | **100.0** |
| 5 | `TIPI` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 6 | `HAZIRDEGER` | varchar(30) | ✓ |  | **54.5** | **52.6** |
| 7 | `LISTNO` | int | ✓ |  | · | · |
| 8 | `DEGISKENADI` | varchar(30) | ✓ |  | – | · |
| 9 | `SECIMTIPI` | varchar(20) | ✓ |  | – | · |
| 10 | `SECIMTABLOSU` | varchar(200) | ✓ |  | – | · |
| 11 | `LISTFIELD` | varchar(50) | ✓ |  | – | · |
| 12 | `KEYFIELD` | varchar(30) | ✓ |  | – | · |
| 13 | `Raporlar_UUID` | varchar(36) | ✓ |  | – | · |
| 14 | `RprDegiskeni_UUID` | varchar(36) | ✓ |  | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Raporlar_FID` → [RAPORLAR](../tablolar/RAPORLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["RPRDEGISKENI"] -->|Raporlar_FID| n1["RAPORLAR"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__dysken__8A62CFB330F848ED | CLUSTERED | ✓ | ✓ | RprDegiskeni_ID |  |
| primary key | NONCLUSTERED |  | ✓ | RprDegiskeni_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "RprDegiskeni_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 22 | min `5` · max `36` |
    | SQL·test | 100.0% | 19 | min `5` · max `36` |

??? abstract "Raporlar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 11 | min `4` · max `28` |
    | SQL·test | 100.0% | 10 | min `4` · max `28` |

??? abstract "DEGISKENNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | `1` (11); `2` (10); `3` (1) |
    | SQL·test | 100.0% | 2 | `1` (10); `2` (9) |

??? abstract "DEGISKENTANIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | `İlk Tarih` (5); `Son Tarih` (3); `İkinci Tarih` (3); `Son Tarihi Giriniz` (2); `İlk Tarihi Giriniz` (2); `İlk Tarihi` (1); `Cari Özel Kodunu giriniz ...` (1); `İkinci Tarihi Giriniz...` (1) |
    | SQL·test | 100.0% | 9 | `İlk Tarih` (5); `Son Tarih` (3); `İkinci Tarih` (3); `Son Tarihi Giriniz` (2); `İlk Tarihi Giriniz` (2); `İlk Tarihi` (1); `Cari Özel Kodunu giriniz ...` (1); `Bitiş Tarihi` (1) |

??? abstract "TIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `Tarih` (20); `Metin` (2) |
    | SQL·test | 100.0% | 2 | `Tarih` (18); `Metin` (1) |

??? abstract "HAZIRDEGER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 54.5% | 3 | `=Bugün` (9); `01.01.2006` (2); `01.01.2005` (1) |
    | SQL·test | 52.6% | 2 | `=Bugün` (8); `01.01.2006` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 22 | 2020-01-01 00:10:01 |
| SQL·test | sistem | 19 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/RPRDEGISKENI.md`</small>
