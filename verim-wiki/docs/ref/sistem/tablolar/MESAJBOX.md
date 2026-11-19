# MESAJBOX

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Uygulama mesaj metinleri ve çevirileri (822 satır).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `ReferansAdi` | varchar(255) |  |  | **100.0** | **100.0** |
| 2 | `Turkce` | varchar(255) | ✓ |  | **77.6** | **77.4** |
| 3 | `Ingilizce` | varchar(255) | ✓ |  | 2.4 | 1.6 |
| 4 | `Kurtce` | varchar(255) | ✓ |  | 1.6 | 1.6 |
| 5 | `Hollandaca` | varchar(255) | ✓ |  | 0.7 | · |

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
| PK_MESAJBOX | CLUSTERED | ✓ | ✓ | ReferansAdi |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Turkce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 77.6% | 637 | `Cikis ve Giris Deposu Farklı Olmamalıdır.` (2); `Yeni tarih oluşturulamadı.` (1); `Yeni fiyatlar yazıldı.` (1); `Yeni firma için veritabanı güncelleme başlatılacak.` (1); `Yeni Durum Seçilmeli..` (1); `Yeni aşama için üretim emirleri listelenmelidir.` (1); `Yedekleme işlemi tamamlandı.` (1); `Yazdırma yetkiniz yok` (1) |
    | SQL·test | 77.4% | 627 | `Yeni tarih oluşturulamadı.` (1); `Yeni fiyatlar yazıldı.` (1); `Yeni firma için veritabanı güncelleme başlatılacak.` (1); `Yeni Durum Seçilmeli..` (1); `Yeni aşama için üretim emirleri listelenmelidir.` (1); `Yedekleme işlemi tamamlandı.` (1); `Yazdırma yetkiniz yok` (1); `Yazdırılan faturalar olduğundan işlem iptal edildi.` (1) |

??? abstract "Ingilizce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 2.4% | 20 | `Eft card not found` (1); `Selected lot size is not equal to the amount used in product…` (1); `Date not entered` (1); `Card can not be saved without entering team product prices t…` (1); `Serial number not entered` (1); `Not corresponding lines available number and shares no numbe…` (1); `You do not have the authority to approve` (1); `Product code not entered` (1) |
    | SQL·test | 1.6% | 13 | `Eft card not found` (1); `Date not entered` (1); `Serial number not entered` (1); `You do not have the authority to approve` (1); `Product code not entered` (1); `You do not have authority to add cards` (1); `Process rate must be entered` (1); `Waybill not entered` (1) |

??? abstract "Kurtce"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 1.6% | 13 | `Karta Virman'ê nehat dîtin` (1); `Dîrok neketiye` (1); `Rêze no neketiye` (1); `Rayeya we ya pesendkirinê nîne` (1); `Koda çêkiriyê neketiye` (1); `Rayeya we ya kart lêzêdekirinê nîne` (1); `Kura kirariyê divê têkevê` (1); `Hinarname no neketiye` (1) |
    | SQL·test | 1.6% | 13 | `Karta Virman'ê nehat dîtin` (1); `Dîrok neketiye` (1); `Rêze no neketiye` (1); `Rayeya we ya pesendkirinê nîne` (1); `Koda çêkiriyê neketiye` (1); `Rayeya we ya kart lêzêdekirinê nîne` (1); `Kura kirariyê divê têkevê` (1); `Hinarname no neketiye` (1) |

??? abstract "Hollandaca"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 0.7% | 6 | `In de productie gebruikte bedrag en geselecteerde bedrag is …` (1); `Zonder de product groep type in te voeren kan niet opgeslage…` (1); `Gebruikersnaam of wachtwoord is onjuist` (1); `Voorrad input-output moet verschillende zijn` (1); `Bij de eenheidsprijs definities E-facturatie-definitie eenhe…` (1); `Document zal worden opgeslagen vóór de overdracht` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 822 | 2016-01-01 07:34:05 |
| SQL·test | sistem | 810 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/MESAJBOX.md`</small>
