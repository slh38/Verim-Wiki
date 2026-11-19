# Ih_OdemeKanali

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> İhracat e-faturası — ödeme kanalı kodları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Ih_OdemeKanali_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `OdemeKanaliKodu` | varchar(5) |  |  | **100.0** | **100.0** |
| 3 | `Aciklama` | varchar(50) | ✓ |  | **100.0** | **100.0** |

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
| PK_Ih_OdemeKanali | CLUSTERED | ✓ | ✓ | Ih_OdemeKanali_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Ih_OdemeKanali_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 16 | min `1` · max `16` |
    | SQL·test | 100.0% | 16 | min `1` · max `16` |

??? abstract "OdemeKanaliKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 16 | `ZZZ` (1); `15` (1); `14` (1); `13` (1); `12` (1); `11` (1); `10` (1); `9` (1) |
    | SQL·test | 100.0% | 16 | `ZZZ` (1); `15` (1); `14` (1); `13` (1); `12` (1); `11` (1); `10` (1); `9` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 16 | `Karşılıklı Olarak Beli` (1); `Ulusal Para Transferi` (1); `Uluslararası Para Transferi` (1); `Özel Kurye` (1); `Kurye` (1); `Taahhütlü Posta` (1); `Taahhütlü Hava Yolu ile Posta` (1); `Bankada Elle` (1) |
    | SQL·test | 100.0% | 16 | `Karşılıklı Olarak Beli` (1); `Ulusal Para Transferi` (1); `Uluslararası Para Transferi` (1); `Özel Kurye` (1); `Kurye` (1); `Taahhütlü Posta` (1); `Taahhütlü Hava Yolu ile Posta` (1); `Bankada Elle` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 16 | 2020-02-10 15:13:39 |
| SQL·test | sistem | 16 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/Ih_OdemeKanali.md`</small>
