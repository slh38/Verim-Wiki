# OTVISTISNAKODU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> GİB ÖTV istisna kodları (9 kayıt).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `OTVIstisnaKodu_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Kodu` | varchar(10) | ✓ |  | **100.0** | **100.0** |
| 3 | `Adi` | varchar(200) | ✓ |  | **100.0** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_ISTISNAKODLARI](../viewler/View_ISTISNAKODLARI.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_OTVISTISNAKODU | CLUSTERED | ✓ | ✓ | OTVIstisnaKodu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "OTVIstisnaKodu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 9 | min `1` · max `9` |
    | SQL·test | 100.0% | 9 | min `1` · max `9` |

??? abstract "Kodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 9 | `151` (1); `108` (1); `107` (1); `106` (1); `105` (1); `104` (1); `103` (1); `102` (1) |
    | SQL·test | 100.0% | 9 | `151` (1); `108` (1); `107` (1); `106` (1); `105` (1); `104` (1); `103` (1); `102` (1) |

??? abstract "Adi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 9 | `Di*** İs***` (2); `ÖT*** İs*** Ol*** Di***` (1); `Ge*** 5.*** Ma*** Ka***` (1); `7/*** Ma*** Ka*** Ya***` (1); `Ul*** An*** Do*** İs***` (1); `Pe*** Ar*** Fa*** Bu***` (1); `As*** Am*** İs***` (1); `İh*** İs***` (1) |
    | SQL·test | 100.0% | 9 | `Di*** İs***` (2); `ÖT*** İs*** Ol*** Di***` (1); `Ge*** 5.*** Ma*** Ka***` (1); `7/*** Ma*** Ka*** Ya***` (1); `Ul*** An*** Do*** İs***` (1); `Pe*** Ar*** Fa*** Bu***` (1); `As*** Am*** İs***` (1); `İh*** İs***` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 9 | 2016-01-01 07:34:05 |
| SQL·test | sistem | 9 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/OTVISTISNAKODU.md`</small>
