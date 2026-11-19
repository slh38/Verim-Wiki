# SUZPLAN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kayıtlı süzgeç (filtre) planları: liste grubu, en çok 4 koşul (alan S1-4, işleç 'eşit/büyük/ile başlar', değer, ve/veya). Ör. 'e-Fatura yollanamamış faturalar'. Yerel 44, test 61.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `SuzPlan_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `GRUBU` | varchar(50) | ✓ |  | 6.8 | · |
| 3 | `ACIKLAMA` | varchar(100) | ✓ |  | **100.0** | **100.0** |
| 4 | `S1` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 5 | `S2` | varchar(50) | ✓ |  | 29.5 | · |
| 6 | `S3` | varchar(50) | ✓ |  | 13.6 | · |
| 7 | `S4` | varchar(50) | ✓ |  | 4.5 | · |
| 8 | `ESIT1` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 9 | `ESIT2` | varchar(20) | ✓ |  | 29.5 | · |
| 10 | `ESIT3` | varchar(20) | ✓ |  | 11.4 | · |
| 11 | `ESIT4` | varchar(20) | ✓ |  | 4.5 | · |
| 12 | `EDIT1` | varchar(50) | ✓ |  | **95.5** | **100.0** |
| 13 | `EDIT2` | varchar(50) | ✓ |  | 29.5 | · |
| 14 | `EDIT3` | varchar(50) | ✓ |  | 11.4 | · |
| 15 | `EDIT4` | varchar(50) | ✓ |  | 4.5 | · |
| 16 | `VE1` | varchar(5) | ✓ |  | 29.5 | · |
| 17 | `VE2` | varchar(5) | ✓ |  | 11.4 | · |
| 18 | `VE3` | varchar(5) | ✓ |  | 4.5 | · |
| 19 | `GRUP` | varchar(50) | ✓ |  | **93.2** | **100.0** |
| 20 | `PLANNO` | smallint | ✓ |  | 4.5 | · |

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
| PK__SUZPLAN__8A62CFB3787EE5A0 | CLUSTERED | ✓ | ✓ | SuzPlan_ID |  |
| primary key | NONCLUSTERED |  | ✓ | SuzPlan_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SuzPlan_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 44 | min `1` · max `66` |
    | SQL·test | 100.0% | 61 | min `1` · max `61` |

??? abstract "GRUBU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 6.8% | 2 | `Müşteri Çekleri` (2); `&Faturalar` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 44 | `EFATURA YOLLANAMAMIŞ FATURALAR` (1); `SATIŞ İPTAL OLMAYAN MAĞAZA` (1); `SATIŞLAR İPTAL OLMAYAN - İNTERNET` (1); `ALIŞ İADE İPTAL OLMAYANLAR` (1); `SATIŞ İADE İPTAL OLMAYANLAR` (1); `ALIŞ FATURASI İPTAL OLMAYANLAR` (1); `SATIŞ FATURALARI İPTAL OLMAYANLAR` (1); `TRD SİPARİŞLER` (1) |
    | SQL·test | 100.0% | 60 | `PORTFÖYDEKİ ÇEKLER` (2); `TAHSİL EDİLEN ÇEKLER` (1); `TAHSİLDEKİ ÇEKLER` (1); `ÖDENEN ÇEKLER` (1); `KENDİ SENEDİMİZ` (1); `KENDİ ÇEKLERİMİZ` (1); `İADE VERİLEN ÇEKLER` (1); `CİRO EDİLEN ÇEKLER` (1) |

??? abstract "S1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 20 | `ISLEMTIPI` (7); `OZELKOD` (6); `CARITURU` (5); `BAKIYEALACAK` (2); `DURUMU` (2); `DRM` (2); `HESAPKODU` (2); `MEVCUT` (2) |
    | SQL·test | 100.0% | 5 | `ISLEMTIPI` (42); `DURUMKODU` (9); `CARITURU` (8); `BAKIYEALACAK` (1); `BAKIYEBORC` (1) |

??? abstract "S2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 29.5% | 7 | `Iptal` (6); `DURUMU` (2); `MEVCUT` (1); `WebteYayinla` (1); `BAKIYEBORC` (1); `NETBORC` (1); `TARIH` (1) |

??? abstract "S3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 13.6% | 3 | `TARIH` (3); `SATICI` (2); `WebteYayinla` (1) |

??? abstract "S4"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 4.5% | 1 | `TARIH` (2) |

??? abstract "ESIT1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 6 | `eşit` (34); `büyük` (3); `eşit değil` (2); `ile başlar` (2); `küçük` (2); `içerir` (1) |
    | SQL·test | 100.0% | 2 | `eşit` (59); `büyük` (2) |

??? abstract "ESIT2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 29.5% | 4 | `eşit değil` (7); `eşit` (3); `büyük` (2); `büyük eşit` (1) |

??? abstract "ESIT3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 11.4% | 4 | `büyük eşit` (2); `eşit değil` (1); `eşit` (1); `küçük eşit` (1) |

??? abstract "ESIT4"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 4.5% | 1 | `küçük eşit` (2) |

??? abstract "EDIT1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 95.5% | 35 | `Satış Faturası` (4); `0` (3); `1` (2); `Masraf` (2); `OTF` (1); `Alış İade Faturası` (1); `Satış İade Faturası` (1); `Alış Faturası` (1) |
    | SQL·test | 100.0% | 59 | `Portfoyde` (2); `0` (2); `TahsilEdildi` (1); `Tahsilde` (1); `Odendi` (1); `KendiSenedimiz` (1); `KendiCekimiz` (1); `IadeVerildi` (1) |

??? abstract "EDIT2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 29.5% | 7 | `+` (6); `0` (2); `True` (1); `100` (1); `01.01.2006` (1); `Portföyde` (1); `eşit` (1) |

??? abstract "EDIT3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 11.4% | 4 | `JOKER` (2); `31.01.2006` (1); `01.02.2006` (1); `büyük eşit` (1) |

??? abstract "EDIT4"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 4.5% | 2 | `28.02.2006` (1); `küçük eşit` (1) |

??? abstract "VE1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 29.5% | 2 | `ve` (11); `veya` (2) |

??? abstract "VE2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 11.4% | 1 | `ve` (5) |

??? abstract "VE3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 4.5% | 1 | `ve` (2) |

??? abstract "GRUP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 93.2% | 11 | `Siparişler` (9); `Cari Kartlar` (9); `Faturalar` (7); `Stok İşlemleri` (5); `&Faturalar` (3); `Irsaliyeler` (2); `Kasalar` (2); `Bankalar` (1) |
    | SQL·test | 100.0% | 6 | `Cek Senet Bordroları` (23); `Bankalar` (12); `Cari Kartlar` (10); `Muşteri Çekleri` (8); `Faturalar` (7); `Kendi Çeklerimiz` (1) |

??? abstract "PLANNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 4.5% | 2 | `3` (1); `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 44 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 61 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/SUZPLAN.md`</small>
