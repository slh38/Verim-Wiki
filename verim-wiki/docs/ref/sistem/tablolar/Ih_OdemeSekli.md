# Ih_OdemeSekli

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> İhracat e-faturası — ödeme şekli kodları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `OdemeKodu` | varchar(5) |  |  | **100.0** | **100.0** |
| 2 | `Aciklama` | varchar(25) | ✓ |  | **100.0** | **100.0** |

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
| PK_Ih_OdemeSekli | CLUSTERED | ✓ | ✓ | OdemeKodu |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 7 | `Diğer` (1); `Kredi Kartı/Banka Kartı` (1); `Eft/Havale` (1); `Banka Çeki` (1); `Çek` (1); `Nakit` (1); `Ödeme Tipi Muhtelif` (1) |
    | SQL·test | 100.0% | 7 | `Diğer` (1); `Kredi Kartı/Banka Kartı` (1); `Eft/Havale` (1); `Banka Çeki` (1); `Çek` (1); `Nakit` (1); `Ödeme Tipi Muhtelif` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 7 | 2020-02-10 15:13:39 |
| SQL·test | sistem | 7 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/Ih_OdemeSekli.md`</small>
