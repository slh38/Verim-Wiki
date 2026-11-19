# RAPORMENU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Hazır rapor menüsü: grup (Stok, Cari, Muhasebe, Fatura…), rapor adı, FastReport dosyası (.fr3). 150 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Rapormenu_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Grubu` | varchar(20) | ✓ |  | **100.0** | **100.0** |
| 3 | `RaporAdi` | varchar(50) | ✓ |  | **96.0** | **99.3** |
| 4 | `DosyaAdi` | varchar(50) | ✓ |  | **100.0** | **100.0** |
| 5 | `AnaGrup` | varchar(50) | ✓ |  | · | · |
| 6 | `DosyaYolu` | varchar(200) | ✓ |  | · | · |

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
| PK_RAPORMENU | CLUSTERED | ✓ | ✓ | Rapormenu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Rapormenu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 150 | min `1` · max `160` |
    | SQL·test | 100.0% | 149 | min `1` · max `153` |

??? abstract "Grubu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 14 | `Stok` (41); `Cari` (40); `Muhasebe` (18); `Diger` (14); `Fatura` (11); `DigerKartlar` (5); `Taksit` (4); `Irsaliye` (4) |
    | SQL·test | 100.0% | 13 | `Stok` (41); `Cari` (40); `Muhasebe` (17); `Diger` (14); `Fatura` (11); `Siparis` (6); `Taksit` (4); `Irsaliye` (4) |

??? abstract "RaporAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 96.0% | 139 | `Özet İşlemler` (2); `Aylara Göre Özet Döküm Farkı` (2); `Zarar Edilen Satışlar` (2); `Plasiyer İşlemleri Cari Plasiyerine Göre` (2); `Plasiyer İşlemleri Hesap Haraketlerine Göre` (2); `Tarih Kar - Zarar` (1); `Silinen Belgeler Detaylı` (1); `Özet Kar Zarar` (1) |
    | SQL·test | 99.3% | 137 | `Özet İşlemler` (2); `Aylık Mizan` (2); `Verilen Sipariş Listesi` (2); `Sipariş Özet` (2); `Alınan Sipariş Listesi` (2); `Zarar Edilen Satışlar` (2); `Plasiyer İşlemleri Cari Plasiyerine Göre` (2); `Plasiyer İşlemleri Hesap Haraketlerine Göre` (2) |

??? abstract "DosyaAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 149 | `ZararEdilenSatislar.fr3` (2); `ÖzetIslemler.fr3` (1); `TarihKarVeZarar.fr3` (1); `Silinen_Belgeler_Detaylı.fr3` (1); `Ozet_Kar.fr3` (1); `OzetISlemler_Ozel.fr3` (1); `OzetISlemler_Ozel (1).fr3` (1); `KullaniciTakip.fr3` (1) |
    | SQL·test | 100.0% | 148 | `ZararEdilenSatislar.fr3` (2); `ÖzetIslemler.fr3` (1); `TarihKarVeZarar.fr3` (1); `Silinen_Belgeler_Detaylı.fr3` (1); `Ozet_Kar.fr3` (1); `OzetISlemler_Ozel.fr3` (1); `OzetISlemler_Ozel (1).fr3` (1); `KullaniciTakip.fr3` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 150 | 2026-04-06 23:28:35 |
| SQL·test | sistem | 149 | 2026-06-02 13:36:59 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/RAPORMENU.md`</small>
