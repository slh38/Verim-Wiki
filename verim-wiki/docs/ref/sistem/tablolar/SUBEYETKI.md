# SUBEYETKI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı × firma × şube erişim yetkisi. Yerel 849, test 5.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `SubeYetki_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Firma_FID` | int | ✓ | → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 3 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 4 | `Sube_FID` | int | ✓ |  | **100.0** | **100.0** |
| 5 | `Yetkisi` | bit | ✓ |  | **84.8** | 40.0 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_
- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_
- `Sube_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SUBEYETKI"] -->|Firma_FID| n1["FIRMA"]
    n0["SUBEYETKI"] -->|Kullanici_FID| n2["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SUBEYETKI | CLUSTERED | ✓ | ✓ | SubeYetki_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SubeYetki_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 849 | min `1` · max `849` |
    | SQL·test | 100.0% | 5 | min `1` · max `5` |

??? abstract "Firma_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | min `5` · max `21` |
    | SQL·test | 100.0% | 2 | min `1` · max `3` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | min `1` · max `13` |
    | SQL·test | 100.0% | 2 | min `1` · max `3` |

??? abstract "Sube_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 17 | min `1` · max `17` |
    | SQL·test | 100.0% | 3 | min `1` · max `3` |

??? abstract "Yetkisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 84.8% | 1 | `1` (720) |
    | SQL·test | 40.0% | 1 | `1` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 849 | 2014-12-30 21:44:07 |
| SQL·test | sistem | 5 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/SUBEYETKI.md`</small>
