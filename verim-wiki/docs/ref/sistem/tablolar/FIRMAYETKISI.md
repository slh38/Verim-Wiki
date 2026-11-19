# FIRMAYETKISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı × firma erişim yetkisi (Yetkisi bit). Girişte kullanıcının ilk yetkili firması buradan seçilir. Yerel 167, test 57.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `FirmaYetkisi_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 3 | `Firma_FID` | int | ✓ | → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 4 | `Yetkisi` | bit | ✓ |  | 43.7 | **57.9** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_
- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FIRMAYETKISI"] -->|Kullanici_FID| n1["KULLANICI"]
    n0["FIRMAYETKISI"] -->|Firma_FID| n2["FIRMA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__ParoladanFirmaVeKullaniciIDGetir](../prosedurler/__ParoladanFirmaVeKullaniciIDGetir.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_FIRMAYETKISI | CLUSTERED | ✓ | ✓ | FirmaYetkisi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FirmaYetkisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 167 | min `1` · max `167` |
    | SQL·test | 100.0% | 57 | min `1` · max `77` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | min `1` · max `13` |
    | SQL·test | 100.0% | 19 | min `1` · max `19` |

??? abstract "Firma_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 17 | min `1` · max `21` |
    | SQL·test | 100.0% | 8 | min `1` · max `8` |

??? abstract "Yetkisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 43.7% | 1 | `1` (73) |
    | SQL·test | 57.9% | 1 | `1` (33) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 167 | 2014-12-30 21:44:08 |
| SQL·test | sistem | 57 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/FIRMAYETKISI.md`</small>
