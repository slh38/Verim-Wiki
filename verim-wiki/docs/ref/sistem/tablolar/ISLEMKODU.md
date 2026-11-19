# ISLEMKODU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> İşlem kodu sözlüğü (200 kod): her belge türünün kodu (FT_Satis, KS_Tahsil, CK_CekGiris, MH_MahsupFisi…), Türkçe açıklaması ve grubu. Firma veritabanlarındaki ISLEMKODU kolonlarının anlamı buradan okunur; V21'de 38 nesne VerimSQL.dbo.ISLEMKODU'na çapraz başvuru yapıyor (ekstreler, View_* listeleri).

## Açıklama

## Not

İşlem kodları firma veritabanlarına kopyalanmıyor, her sorgu VerimSQL'den okuyor. API ve raporlar için:

- Tür filtrelerinde `ReferansAdi`'nı kullanın, metin açıklamayı değil (bkz. finanstaki 'Odeme' / 'Ödeme' tutarsızlığı).
- Firma veritabanı başka bir sunucuya taşınırsa çapraz veritabanı başvuruları (`VerimSQL.dbo.ISLEMKODU`) kırılır; aynı sunucuda VerimSQL bulunmalı.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `IslemKodu` | varchar(5) |  | Sayısal/kısa kod (kullanılmıyor gibi; firma tabloları ReferansAdi değerini tutar). | **100.0** | **100.0** |
| 2 | `ReferansAdi` | varchar(25) | ✓ | Asıl kod: firma tablolarındaki ISLEMKODU değeri ('FT_Satis', 'KS_BankayaYatan'). Ayrıca durum kodları ('IptalEdildi', 'Tamamlandi', 'Kdv_Dahil'). | **100.0** | **100.0** |
| 3 | `Aciklama` | varchar(30) | ✓ | Türkçe ad ('Satış Faturası', 'Çek Ödeme'); view'lar bunu ISLEMTIPI olarak döner. | **100.0** | **100.0** |
| 4 | `GorunenAciklama_1` | varchar(30) | ✓ | Ekranda görünen ad (veride Aciklama ile aynı). | **100.0** | **100.0** |
| 5 | `GorunenAciklama_2` | varchar(30) | ✓ |  | · | · |
| 6 | `Grubu` | varchar(20) | ✓ | Belge grubu: Fatura, KasaIslemi, BankaIslemi, CekSenet, CariFisleri, SiparisDurumu… | **94.0** | **94.0** |
| 7 | `BelgeSerisi` | bit | ✓ | Bu tür için belge serisi tutulur mu (BELGESERISI). | **61.5** | **61.5** |
| 8 | `Secim` | bit | ✓ | Seçim listelerinde göster. | **81.5** | **81.5** |
| 9 | `Muhasebe` | bit | ✓ | Muhasebeleştirilebilir tür. | 37.5 | 37.5 |
| 11 | `Ingilizce` | varchar(50) | ✓ |  | · | · |
| 12 | `Kurtce` | varchar(50) | ✓ |  | · | · |
| 13 | `Hollandaca` | varchar(50) | ✓ |  | · | · |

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
| PK_Sayfa2$ | CLUSTERED | ✓ | ✓ | IslemKodu |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ReferansAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 198 | `IptalEdildi` (2); `Tamamlandi` (2); `Kdv_Dahil` (1); `Kdv_Haric` (1); `Suruyor` (1); `Duraklatildi` (1); `OnayBekliyor` (1); `Planlaniyor` (1) |
    | SQL·test | 100.0% | 198 | `IptalEdildi` (2); `Tamamlandi` (2); `Kdv_Dahil` (1); `Kdv_Haric` (1); `Suruyor` (1); `Duraklatildi` (1); `OnayBekliyor` (1); `Planlaniyor` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 181 | `Tamamlandı` (3); `Senet Ödeme` (3); `Çek Ödeme` (3); `Açılış Kartı` (3); `Onay Bekliyor` (2); `Iptal Edildi` (2); `Bekliyor` (2); `Tahsil Fişi` (2) |
    | SQL·test | 100.0% | 181 | `Tamamlandı` (3); `Senet Ödeme` (3); `Çek Ödeme` (3); `Açılış Kartı` (3); `Onay Bekliyor` (2); `Iptal Edildi` (2); `Bekliyor` (2); `Tahsil Fişi` (2) |

??? abstract "GorunenAciklama_1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 183 | `Tamamlandı` (3); `Senet Ödeme` (3); `Çek Ödeme` (3); `Açılış Kartı` (3); `Onay Bekliyor` (2); `Iptal Edildi` (2); `Bekliyor` (2); `Tahsil Fişi` (2) |
    | SQL·test | 100.0% | 183 | `Tamamlandı` (3); `Senet Ödeme` (3); `Çek Ödeme` (3); `Açılış Kartı` (3); `Onay Bekliyor` (2); `Iptal Edildi` (2); `Bekliyor` (2); `Tahsil Fişi` (2) |

??? abstract "Grubu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 94.0% | 20 | `CekSenet` (45); `KasaIslemi` (26); `BankaIslemi` (18); `SiparisDurumu` (13); `Fatura` (10); `Banka` (9); `CariFisleri` (8); `Irsaliye` (7) |
    | SQL·test | 94.0% | 20 | `CekSenet` (45); `KasaIslemi` (26); `BankaIslemi` (18); `SiparisDurumu` (13); `Fatura` (10); `Banka` (9); `CariFisleri` (8); `Irsaliye` (7) |

??? abstract "BelgeSerisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 61.5% | 1 | `1` (123) |
    | SQL·test | 61.5% | 1 | `1` (123) |

??? abstract "Secim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 81.5% | 1 | `1` (163) |
    | SQL·test | 81.5% | 1 | `1` (163) |

??? abstract "Muhasebe"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 37.5% | 1 | `1` (75) |
    | SQL·test | 37.5% | 1 | `1` (75) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 200 | 2016-08-30 12:58:09 |
| SQL·test | sistem | 200 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/ISLEMKODU.md`</small>
