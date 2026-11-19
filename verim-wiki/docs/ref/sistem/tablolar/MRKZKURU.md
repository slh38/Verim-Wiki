# MRKZKURU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Merkez Bankası kurları (12 döviz, alış/satış metin olarak). Eski ve güncellenmeyen değerler; güncel kurlar firma DB'deki KURTBL'de.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `MrkzKuru_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `SIMGE` | varchar(10) | ✓ |  | 16.7 | 16.7 |
| 3 | `AD` | varchar(30) | ✓ |  | **100.0** | **100.0** |
| 4 | `DOVIZALIS` | varchar(10) | ✓ |  | **100.0** | **100.0** |
| 5 | `DOVIZSATIS` | varchar(10) | ✓ |  | **100.0** | **100.0** |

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
| PK__MRKZKURU__8A62CFB3693CA210 | CLUSTERED | ✓ | ✓ | MrkzKuru_ID |  |
| primary key | NONCLUSTERED |  | ✓ | MrkzKuru_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "MrkzKuru_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | min `1` · max `12` |
    | SQL·test | 100.0% | 12 | min `1` · max `12` |

??? abstract "SIMGE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 16.7% | 2 | `€` (1); `$` (1) |
    | SQL·test | 16.7% | 2 | `€` (1); `$` (1) |

??? abstract "AD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | `JAPON YENİ` (1); `SUUDİ ARABİSTAN RİYALİ` (1); `NORVEÇ KRONU` (1); `KUVEYT DİNARI` (1); `KANADA DOLARI` (1); `İSVEÇ KRONU` (1); `İSVİÇRE FRANGI` (1); `İNGİLİZ STERLİNİ` (1) |
    | SQL·test | 100.0% | 12 | `JAPON YENİ` (1); `SUUDİ ARABİSTAN RİYALİ` (1); `NORVEÇ KRONU` (1); `KUVEYT DİNARI` (1); `KANADA DOLARI` (1); `İSVEÇ KRONU` (1); `İSVİÇRE FRANGI` (1); `İNGİLİZ STERLİNİ` (1) |

??? abstract "DOVIZALIS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | `2.0656` (1); `0.47672` (1); `0.31839` (1); `6.2781` (1); `1.7919` (1); `0.27219` (1); `1.9430` (1); `2.8708` (1) |
    | SQL·test | 100.0% | 12 | `2.0642` (1); `0.60137` (1); `0.35124` (1); `7.7944` (1); `2.0281` (1); `0.31100` (1); `2.3762` (1); `3.6735` (1) |

??? abstract "DOVIZSATIS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 12 | `2.0793` (1); `0.47758` (1); `0.32054` (1); `6.3608` (1); `1.8000` (1); `0.27502` (1); `1.9555` (1); `2.8858` (1) |
    | SQL·test | 100.0% | 12 | `2.0778` (1); `0.60245` (1); `0.35360` (1); `7.8964` (1); `2.0372` (1); `0.31422` (1); `2.3915` (1); `3.6926` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 12 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 12 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/MRKZKURU.md`</small>
