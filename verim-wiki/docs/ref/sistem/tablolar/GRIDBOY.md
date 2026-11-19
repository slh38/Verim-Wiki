# GRIDBOY

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı başına modül ekranı bölücü yüksekliği (arayüz tercihi).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `GridBoy_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 3 | `SplitterHeight` | int | ✓ |  | **100.0** | **100.0** |
| 4 | `ModulAdi` | varchar(50) | ✓ |  | **100.0** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["GRIDBOY"] -->|Kullanici_FID| n1["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_GRIDBOY | CLUSTERED | ✓ | ✓ | GridBoy_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "GridBoy_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 69 | min `1` · max `69` |
    | SQL·test | 100.0% | 24 | min `1` · max `24` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 10 | min `1` · max `11` |
    | SQL·test | 100.0% | 2 | min `1` · max `2` |

??? abstract "SplitterHeight"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 43 | `385` (6); `350` (5); `489` (4); `285` (3); `433` (3); `524` (3); `490` (3); `349` (2) |
    | SQL·test | 100.0% | 17 | `321` (8); `444` (1); `207` (1); `221` (1); `172` (1); `329` (1); `333` (1); `223` (1) |

??? abstract "ModulAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | `Menu_CariKartlar` (10); `Menu_Faturalar` (10); `Menu_StokIslemleri` (9); `Menu_Kasalar` (8); `Menu_Bankalar` (7); `Menu_Siparisler` (7); `Menu_Bugun` (6); `Menu_CekSenetler` (6) |
    | SQL·test | 100.0% | 12 | `Menu_Muhasebe` (2); `Menu_TaksitPlanlari` (2); `Menu_Bankalar` (2); `Menu_CekSenetler` (2); `Menu_Uretim` (2); `Menu_Siparisler` (2); `Menu_Irsaliyeler` (2); `Menu_StokIslemleri` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 69 | 2016-01-01 07:34:05 |
| SQL·test | sistem | 24 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/GRIDBOY.md`</small>
