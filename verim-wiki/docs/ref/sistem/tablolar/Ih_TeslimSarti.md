# Ih_TeslimSarti

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> İhracat e-faturası — teslim şartı (Incoterms — EXW, FOB, CIF…) kodları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Code` | varchar(5) |  |  | **100.0** | **100.0** |
| 2 | `Aciklama` | varchar(50) | ✓ |  | **100.0** | **100.0** |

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
| PK_K1 | CLUSTERED | ✓ | ✓ | Code |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | `Gemide Masrafsız` (1); `Taşıyıcıya Masrafsız` (1); `Gemi Doğrultusunda Masrafsız` (1); `İş Yerinde Teslim` (1); `Gemide Teslim` (1); `Rıhtımda Teslim` (1); `Gümrük Resmi Ödenmiş Olarak Teslim` (1); `Belirlenen noktada teslim` (1) |
    | SQL·test | 100.0% | 13 | `Gemide Masrafsız` (1); `Taşıyıcıya Masrafsız` (1); `Gemi Doğrultusunda Masrafsız` (1); `İş Yerinde Teslim` (1); `Gemide Teslim` (1); `Rıhtımda Teslim` (1); `Gümrük Resmi Ödenmiş Olarak Teslim` (1); `Belirlenen noktada teslim` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 13 | 2020-02-10 15:13:39 |
| SQL·test | sistem | 13 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/Ih_TeslimSarti.md`</small>
