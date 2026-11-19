# KULLANICIVARSAYILAN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı × firma varsayılanları: kasa, depo, plasiyer, şube, perakende cari, yazıcı, fatura yazdırma. Girişte (__ParoladanFirmaVeKullaniciIDGetir) ve firma DB'de __BAKIMONARIMFATURALANDIR okunur. Yerel 99, test 26.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **93.9** | **92.3** |
| 2 | `Kasa_FID` | int | ✓ |  | **65.7** | **92.3** |
| 3 | `Depolar_FID` | int | ✓ |  | **65.7** | **100.0** |
| 4 | `KullaniciYazicisi` | varchar(50) | ✓ |  | · | · |
| 5 | `Plasiyer_FID` | int | ✓ |  | 36.4 | **84.6** |
| 6 | `Firma_FID` | int | ✓ | → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 7 | `Sube_FID` | int | ✓ |  | 35.4 | · |
| 8 | `PerakendeCariKart_FID` | int | ✓ |  | **55.6** | **88.5** |
| 9 | `FaturaYazdirma` | bit | ✓ |  | 10.1 | **73.1** |
| 10 | `YazarKasaAdi` | varchar(20) | ✓ |  | · | · |
| 11 | `KasaFisiYazdirma` | bit | ✓ |  | · | · |
| 12 | `YazarKasaBagli` | bit | ✓ |  | · | · |
| 13 | `TeraziPortNo` | smallint | ✓ |  | · | · |
| 14 | `MaxIndirimOrani` | decimal(18,6) | ✓ |  | · | · |
| 15 | `MaxIndirimTutari` | decimal(18,6) | ✓ |  | · | · |
| 16 | `FirmayaTema` | bit | ✓ |  | · | 7.7 |
| 17 | `FirmaTemaRengi` | varchar(20) | ✓ |  | · | · |
| 18 | `eFaturaSerisi` | varchar(3) | ✓ |  | · | · |
| 19 | `eArsivSerisi` | varchar(3) | ✓ |  | · | · |
| 20 | `eIrsaliyeSerisi` | varchar(3) | ✓ |  | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_
- `Kasa_FID` → ❓ _hedef bulunamadı_
- `Depolar_FID` → ❓ _hedef bulunamadı_
- `Plasiyer_FID` → ❓ _hedef bulunamadı_
- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_
- `Sube_FID` → ❓ _hedef bulunamadı_
- `PerakendeCariKart_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KULLANICIVARSAYILAN"] -->|Kullanici_FID| n1["KULLANICI"]
    n0["KULLANICIVARSAYILAN"] -->|Firma_FID| n2["FIRMA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__ParoladanFirmaVeKullaniciIDGetir](../prosedurler/__ParoladanFirmaVeKullaniciIDGetir.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__ParoladanFirmaVeKullaniciIDGetir](../prosedurler/__ParoladanFirmaVeKullaniciIDGetir.md)

**Okuyanlar (0):** —

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 93.9% | 13 | min `0` · max `13` |
    | SQL·test | 92.3% | 18 | min `0` · max `18` |

??? abstract "Kasa_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 65.7% | 5 | min `-1` · max `4` |
    | SQL·test | 92.3% | 2 | min `1` · max `2` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 65.7% | 3 | min `-1` · max `2` |
    | SQL·test | 100.0% | 2 | min `1` · max `4` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 36.4% | 3 | min `-1` · max `15` |
    | SQL·test | 84.6% | 15 | min `-1` · max `16` |

??? abstract "Firma_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 14 | min `1` · max `21` |
    | SQL·test | 100.0% | 3 | min `1` · max `3` |

??? abstract "Sube_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 35.4% | 4 | min `1` · max `12` |

??? abstract "PerakendeCariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 55.6% | 3 | min `-1` · max `749926` |
    | SQL·test | 88.5% | 7 | min `1` · max `4822` |

??? abstract "FaturaYazdirma"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 10.1% | 1 | `1` (10) |
    | SQL·test | 73.1% | 1 | `1` (19) |

??? abstract "FirmayaTema"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 7.7% | 1 | `1` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 99 | 2026-01-17 15:44:20 |
| SQL·test | sistem | 26 | 2026-06-02 13:36:59 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KULLANICIVARSAYILAN.md`</small>
