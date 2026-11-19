# FORMBOYUTU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı başına form genişlik/yüksekliği (arayüz tercihi).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `FormBoyutu_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 3 | `FormAdi` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 4 | `Tipi` | varchar(50) | ✓ |  | 27.0 | 15.4 |
| 5 | `Genislik` | int | ✓ |  | **100.0** | **100.0** |
| 6 | `Yukseklik` | int | ✓ |  | **73.0** | **84.6** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FORMBOYUTU"] -->|Kullanici_FID| n1["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_FORMBOYUTU | CLUSTERED | ✓ | ✓ | FormBoyutu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FormBoyutu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 37 | min `1` · max `37` |
    | SQL·test | 100.0% | 13 | min `1` · max `1010` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 7 | min `1` · max `11` |
    | SQL·test | 100.0% | 2 | min `1` · max `2` |

??? abstract "FormAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 6 | `Listeler` (16); `Frmfatura` (6); `FrmStokFisi` (5); `Deposayimfrm` (5); `Frmsiparis` (4); `FrmIrsaliye` (1) |
    | SQL·test | 100.0% | 6 | `Listeler` (4); `FrmStokFisi` (2); `FrmIrsaliye` (2); `Frmsiparis` (2); `Frmfatura` (2); `DepoTalepFrm` (1) |

??? abstract "Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 27.0% | 3 | `Stok_Kartlari` (6); `Cari_Kartlar` (2); `Cek_ve_Senetler` (2) |
    | SQL·test | 15.4% | 2 | `Cek_ve_Senetler` (1); `Cari_Kartlar` (1) |

??? abstract "Genislik"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 21 | `1296` (7); `1376` (4); `672` (4); `874` (2); `1563` (2); `980` (2); `1394` (2); `1017` (1) |
    | SQL·test | 100.0% | 7 | `1382` (5); `809` (2); `815` (2); `949` (1); `998` (1); `1386` (1); `1168` (1) |

??? abstract "Yukseklik"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 73.0% | 22 | `784` (4); `744` (2); `1000` (2); `652` (1); `671` (1); `832` (1); `858` (1); `572` (1) |
    | SQL·test | 84.6% | 7 | `744` (5); `461` (1); `599` (1); `662` (1); `788` (1); `676` (1); `782` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 37 | 2016-03-08 09:25:01 |
| SQL·test | sistem | 13 | 2020-08-21 13:56:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/FORMBOYUTU.md`</small>
