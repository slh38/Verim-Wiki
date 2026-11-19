# FILTREYETKI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı bazında liste filtresi: tablo/view, SQL filtre ifadesi ((OzelKod_FID='…'), (SUBESI='SANAL POS')), tür ('Varsayilan' ya da 'Yetki' — yetki filtresi kullanıcının göreceği kayıtları kısıtlar), kayıt limiti. Yerel 32, test 2.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `FiltreYetki_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **93.8** | **100.0** |
| 3 | `TABLOADI` | varchar(20) | ✓ |  | **90.6** | **100.0** |
| 4 | `FILTRE` | varchar(255) | ✓ |  | 46.9 | **100.0** |
| 5 | `TURU` | varchar(20) | ✓ |  | **93.8** | **100.0** |
| 6 | `KAYITLIMITI` | int | ✓ |  | 18.8 | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FILTREYETKI"] -->|Kullanici_FID| n1["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FILTRYTK__8A62CFB338996AB5 | CLUSTERED | ✓ | ✓ | FiltreYetki_ID |  |
| primary key | NONCLUSTERED |  | ✓ | FiltreYetki_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FiltreYetki_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 32 | min `1` · max `38` |
    | SQL·test | 100.0% | 2 | min `4` · max `5` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 93.8% | 10 | min `1` · max `13` |
    | SQL·test | 100.0% | 1 | min `2` · max `2` |

??? abstract "TABLOADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 90.6% | 11 | `View_FATURA` (7); `View_BANKAKART` (5); `View_SIPARIS` (4); `KASAKART` (3); `View_CARIKART` (2); `View_SIPARISDT` (2); `View_KASAISLEM` (2); `View_STOKFISI` (1) |
    | SQL·test | 100.0% | 2 | `View_BANKAKART` (1); `KASAKART` (1) |

??? abstract "FILTRE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 46.9% | 11 | `(OzelKod_FID='42347')` (3); `(OzelKod_FID='42131')` (2); `(SUBESI='SANAL POS')` (2); `(DURUMU&lt;&gt;'Iptal Edildi' And DURUMU&lt;&gt;'Karşılandı' And DURUMU&lt;…` (1); `(OzelKod_FID='42130')` (1); `(DURUMU='Bekliyor' Or DURUMU='Hazir')` (1); `(Sube_FID='3')` (1); `((SUBESI='' or SUBESI= NULL))` (1) |
    | SQL·test | 100.0% | 2 | `(OzelKod_FID='266')` (1); `(OzelKod_FID='267')` (1) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 93.8% | 2 | `Varsayilan` (21); `Yetki` (9) |
    | SQL·test | 100.0% | 1 | `Yetki` (2) |

??? abstract "KAYITLIMITI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 18.8% | 3 | `10` (2); `1000` (2); `200` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 32 | 2014-12-30 21:44:08 |
| SQL·test | sistem | 2 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/FILTREYETKI.md`</small>
