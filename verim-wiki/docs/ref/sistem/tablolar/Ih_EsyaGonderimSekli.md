# Ih_EsyaGonderimSekli

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> İhracat e-faturası — eşya gönderim şekli (taşıma modu) kodları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Ih_EsyaGonderimSekli_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Code` | int | ✓ |  | **90.0** | **90.0** |
| 3 | `Acikalama` | varchar(30) | ✓ |  | **100.0** | **100.0** |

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
| PK_Ih_EsyaGonderimSekli | CLUSTERED | ✓ | ✓ | Ih_EsyaGonderimSekli_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Ih_EsyaGonderimSekli_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 10 | min `1` · max `10` |
    | SQL·test | 100.0% | 10 | min `1` · max `10` |

??? abstract "Code"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 90.0% | 9 | `9` (1); `8` (1); `7` (1); `6` (1); `5` (1); `4` (1); `3` (1); `2` (1) |
    | SQL·test | 90.0% | 9 | `9` (1); `8` (1); `7` (1); `6` (1); `5` (1); `4` (1); `3` (1); `2` (1) |

??? abstract "Acikalama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 10 | `Taşıma Modu Uygun Değil` (1); `İç Su Taşımacılığı` (1); `Sabit Nakliye` (1); `Birden Çok Taşımacılık` (1); `E-Posta` (1); `Hava Taşımacılığı` (1); `Karayolu Taşımacılığı` (1); `Demiryolu Taşımacılığı` (1) |
    | SQL·test | 100.0% | 10 | `Taşıma Modu Uygun Değil` (1); `İç Su Taşımacılığı` (1); `Sabit Nakliye` (1); `Birden Çok Taşımacılık` (1); `E-Posta` (1); `Hava Taşımacılığı` (1); `Karayolu Taşımacılığı` (1); `Demiryolu Taşımacılığı` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 10 | 2020-02-10 15:13:39 |
| SQL·test | sistem | 10 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/Ih_EsyaGonderimSekli.md`</small>
