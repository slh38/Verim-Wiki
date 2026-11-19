# DEPOYETKISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı × firma × depo erişim yetkisi. Yerel 319, test 81.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `DepoYetkisi_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Firma_FID` | int | ✓ | → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 3 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 4 | `Depolar_FID` | int | ✓ |  | **100.0** | **100.0** |
| 5 | `Yetkisi` | bit | ✓ |  | **95.9** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_
- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_
- `Depolar_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEPOYETKISI"] -->|Firma_FID| n1["FIRMA"]
    n0["DEPOYETKISI"] -->|Kullanici_FID| n2["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_DEPOYETKISI | CLUSTERED | ✓ | ✓ | DepoYetkisi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DepoYetkisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 319 | min `1` · max `1316` |
    | SQL·test | 100.0% | 81 | min `1` · max `81` |

??? abstract "Firma_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 14 | min `1` · max `21` |
    | SQL·test | 100.0% | 3 | min `1` · max `3` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | min `1` · max `13` |
    | SQL·test | 100.0% | 5 | min `1` · max `19` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 3 | min `1` · max `3` |
    | SQL·test | 100.0% | 14 | min `1` · max `14` |

??? abstract "Yetkisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 95.9% | 1 | `1` (306) |
    | SQL·test | 100.0% | 1 | `1` (81) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 319 | 2016-12-31 21:17:20 |
| SQL·test | sistem | 81 | 2020-08-21 13:56:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/DEPOYETKISI.md`</small>
