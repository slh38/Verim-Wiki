# YETKISABLONU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Yetki ağacının şablonu: YetkiSirasi ('96.13.07'), kod, grup, ekrandaki işlem (Silme, Değiştirme, Ekleme, İzleme, OnayKaldir). Yerel 730, test 906 satır (sürüm farkı). KULLANICIYETKI bundan çoğaltılır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `YetkiSirasi` | varchar(50) |  |  | **100.0** | **100.0** |
| 2 | `YetkiKodu` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 3 | `YetkiGrubu` | varchar(25) | ✓ |  | **96.7** | **97.5** |
| 4 | `DisplayKodu` | varchar(50) | ✓ |  | **54.4** | **61.0** |
| 5 | `Yetki` | bit | ✓ |  | 3.6 | 19.9 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [SP$YetkiGuncelle](../prosedurler/SP$YetkiGuncelle.md), [__KullaniciYetkileriniDuzenle](../prosedurler/__KullaniciYetkileriniDuzenle.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_YETKISABLONU | CLUSTERED | ✓ | ✓ | YetkiSirasi |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "YetkiKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 727 | `Siparis Iptal` (2); `KurGirebilir` (2); `KurCekebilir` (2); `Admin Paneli Görebilir` (1); `Vardiya Yapabilir` (1); `Vardiya` (1); `Siparis Silme` (1); `Servis Elemani Degistirme` (1) |
    | SQL·test | 100.0% | 898 | `Siparis Iptal` (2); `CariGorusmelerSilme` (2); `CariGorusmelerDegistirme` (2); `CariGorusmelerEkleme` (2); `CariGorusmelerIzleme` (2); `CariGorusmeler` (2); `KurGirebilir` (2); `KurCekebilir` (2) |

??? abstract "YetkiGrubu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 96.7% | 136 | `08.02.10.01` (22); `99.02.01` (14); `96` (14); `00` (13); `07` (12); `09.02` (11); `09.01` (11); `06` (11) |
    | SQL·test | 97.5% | 161 | `08.02.10.01` (22); `99.02.01` (15); `96` (14); `07` (13); `02.06` (13); `00` (13); `09.02` (11); `09.01` (11) |

??? abstract "DisplayKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 54.4% | 170 | `Silme` (38); `Degistirme` (38); `Ekleme` (38); `Izleme` (38); `OnayKaldir` (30); `Onay` (30); `BirimFiyatDegistirme` (18); `SiparisDurumuYazma` (2) |
    | SQL·test | 61.0% | 326 | `Silme` (38); `Degistirme` (38); `Ekleme` (38); `Izleme` (38); `OnayKaldir` (30); `Onay` (30); `BirimFiyatDegistirme` (18); `SiparisDurumuYazma` (2) |

??? abstract "Yetki"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 3.6% | 1 | `1` (26) |
    | SQL·test | 19.9% | 1 | `1` (180) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 730 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 906 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/YETKISABLONU.md`</small>
