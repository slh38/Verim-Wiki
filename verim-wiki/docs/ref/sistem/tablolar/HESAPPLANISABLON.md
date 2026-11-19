# HESAPPLANISABLON

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Yeni firmaya kopyalanan standart Tekdüzen hesap planı (308 ana hesap, TABLODURUMU A/B dolu). Firma DB'deki HESAPPLANI bundan oluşturulur.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `HesapPlani_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `HESAPKODU` | varchar(30) |  |  | **100.0** | **100.0** |
| 3 | `HESAPADI` | varchar(100) | ✓ |  | **100.0** | **100.0** |
| 4 | `ACIKLAMA` | varchar(100) | ✓ |  | · | · |
| 5 | `OZELKOD` | varchar(30) | ✓ |  | · | · |
| 6 | `BORC` | decimal(18,6) | ✓ |  | · | · |
| 7 | `ALACAK` | decimal(18,6) | ✓ |  | · | · |
| 8 | `BAKIYE` | decimal(18,6) | ✓ |  | · | · |
| 9 | `BORCBAKIYE` hesaplanan | decimal(19,6) | ✓ |  | · | · |
| 10 | `ALACAKBAKIYE` hesaplanan | decimal(19,6) | ✓ |  | · | · |
| 11 | `SEVIYE` | smallint | ✓ |  | · | · |
| 12 | `TABLODURUMU` | varchar(2) | ✓ |  | **100.0** | **100.0** |
| 13 | `TABLOTUTARI` | decimal(18,6) | ✓ |  | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [HESAPPLANISABLON](../tablolar/HESAPPLANISABLON.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__HSPPLANI__8A62CFB310566F31 | CLUSTERED | ✓ | ✓ | HesapPlani_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "HesapPlani_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 308 | min `1` · max `308` |
    | SQL·test | 100.0% | 308 | min `1` · max `308` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 308 | `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1); `911` (1); `910` (1) |
    | SQL·test | 100.0% | 308 | `931` (1); `930` (1); `921` (1); `920` (1); `913` (1); `912` (1); `911` (1); `910` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 262 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |
    | SQL·test | 100.0% | 262 | `YI*** YA*** İN*** VE***` (9); `(Y*** YA*** İN*** VE***` (9); `AR*** VE*** GE*** Gİ***` (5); `PA*** SA*** VE*** DA***` (4); `Dİ*** İL*** MA*** VE***` (4); `Bİ*** AM*** (-***` (3); `VE*** AV***` (3); `Dİ*** MA*** DU*** VA***` (3) |

??? abstract "TABLODURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 2 | `A` (251); `B` (57) |
    | SQL·test | 100.0% | 2 | `B` (257); `A` (51) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 308 | 2018-03-18 23:01:53 |
| SQL·test | sistem | 308 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/HESAPPLANISABLON.md`</small>
