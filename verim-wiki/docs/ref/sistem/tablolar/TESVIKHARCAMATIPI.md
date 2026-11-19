# TESVIKHARCAMATIPI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Yatırım teşvik harcama tipi kodları (4 kayıt).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `TesvikHarcamaTipi_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `HarcamaKodu` | varchar(5) | ✓ |  | **100.0** | **100.0** |
| 3 | `HarcamaTipi` | varchar(200) | ✓ |  | **100.0** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__TESVIKHARCAMATIPI | CLUSTERED | ✓ | ✓ | TesvikHarcamaTipi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TesvikHarcamaTipi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 4 | min `1` · max `4` |
    | SQL·test | 100.0% | 4 | min `1` · max `4` |

??? abstract "HarcamaKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 4 | `04` (1); `03` (1); `02` (1); `01` (1) |
    | SQL·test | 100.0% | 4 | `04` (1); `03` (1); `02` (1); `01` (1) |

??? abstract "HarcamaTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 4 | `Diğer harcamalar` (1); `Arsa /Arazi Satışları` (1); `İnşaat işlerine ilişkin mal teslimleri ve hizmet ifaları` (1); `Makine ve teçhizat teslimleri ile yazılım ve gayrimaddi hak …` (1) |
    | SQL·test | 100.0% | 4 | `Diğer harcamalar` (1); `Arsa /Arazi Satışları` (1); `İnşaat işlerine ilişkin mal teslimleri ve hizmet ifaları` (1); `Makine ve teçhizat teslimleri ile yazılım ve gayrimaddi hak …` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 4 | 2026-04-06 23:28:32 |
| SQL·test | sistem | 4 | 2026-06-02 13:36:58 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/TESVIKHARCAMATIPI.md`</small>
