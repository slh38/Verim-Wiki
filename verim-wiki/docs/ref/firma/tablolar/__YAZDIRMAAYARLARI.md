# __YAZDIRMAAYARLARI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> POS yazdırma yönlendirmesi — hangi kullanıcı/firma için hangi belge türünün (adisyon, hesap, mutfak fişi, Z raporu, etiket) hangi yazıcıya hangi FastReport şablonuyla basılacağı; mutfak fişleri kategoriye göre yazıcıya dağıtılır.

## Açıklama

Altıntabak'ta 1.162 satır — kullanıcı × kategori × yazıcı kombinasyonları. Köken: 🟧.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `RAPOR_ID` 🔑 identity | int |  | Kayıt ID'si. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |  | – |  |
| 2 | `YAZICIADI` | varchar(max) | ✓ | Windows yazıcı adı.<br>**restoran:** Mutfak istasyonları: 'SALATA', 'IZGARA', 'CORBA', 'KASA'.<br>**eticaret:** Fiş yazıcıları ('FİŞ', 'YAKUT_FIS…'). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |  | – |  |
| 3 | `SABLONADI` | varchar(max) | ✓ | FastReport şablon dosyası (.frx): 'HesapGonder.frx', 'Adis_Hesap_Yazdır2', 'Hizli_Satis_1.frx', 'Z-Rapor.frx', '30x40.frx' (etiket). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |  | – |  |
| 4 | `KATEGORI_FID` | int | ✓ | 'Kategoriye Özel' yazdırmada hangi kategorinin ürünleri bu yazıcıya gider → STOKKATEGORI. | · | 6.2 | · | **87.6** | · |  |  |  |  | – |  |
| 5 | `KATEGORI2_FID` | int | ✓ |  | · | · | · | · | · |  |  |  |  | – |  |
| 6 | `KATEGORI3_FID` | int | ✓ | Aynı amaçla 3. kategori (Altıntabak'ta %88 bununla eşleştirilmiş). | · | **88.4** | · | · | · |  |  |  |  | – |  |
| 7 | `ISLEMTIPI` | varchar(max) | ✓ | Belge türü: 'Kategoriye Özel' (mutfak fişi), 'Hesap Yazdır', 'Satış', 'Borç', 'Raporlar', 'Fiyat Etiketi', 'Raf Etiketi'. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |  | – |  |
| 8 | `Kullanici_FID` | int | ✓ | Kullanıcı (her POS kullanıcısı/terminali için ayrı ayar). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |  | – |  |
| 9 | `Firma_FID` | int | ✓ | Firma. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `KATEGORI_FID` → ❓ _hedef bulunamadı_
- `KATEGORI2_FID` → ❓ _hedef bulunamadı_
- `KATEGORI3_FID` → ❓ _hedef bulunamadı_
- `Kullanici_FID` → ❓ _hedef bulunamadı_
- `Firma_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___YAZDIRMAAYARLARI | CLUSTERED | ✓ | ✓ | RAPOR_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "RAPOR_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 8 | min `1` · max `10` |
    | Rest·Altın | 100.0% | 1162 | min `15172` · max `19799` |
    | Sip·V1 | 100.0% | 6 | min `1` · max `6` |
    | Rest·V2 | 100.0% | 226 | min `2` · max `2478` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |

??? abstract "YAZICIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `FİŞ` (4); `YAKUT_FIS (4 yönlendirildi)` (2); `FIS YAZICI (9 yönlendirildi)` (1); `FIS YAKUT (11 yönlendirildi)` (1) |
    | Rest·Altın | 100.0% | 9 | `SALATA` (450); `IZGARA` (378); `CORBA` (108); `ISKENDER` (91); `YENİFIRIN` (72); `KAT1KASA` (18); `KAT3BANKO` (15); `KAT2BANKO` (15) |
    | Sip·V1 | 100.0% | 3 | `Microsoft Print to PDF` (4); `XP-80C` (1); `Fax` (1) |
    | Rest·V2 | 100.0% | 4 | `IZGARA` (168); `CORBA` (28); `KASA` (28); `XP-80C` (2) |
    | Mezb·V3 | 100.0% | 1 | `Microsoft Print to PDF` (1) |

??? abstract "SABLONADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Hizli_Satis_1.frx` (6); `Z-Rapor.frx` (1); `HesapYazdir.frx` (1) |
    | Rest·Altın | 100.0% | 2 | `HesapGonder.frx` (1099); `Adis_Hesap_Yazdır2.frx` (63) |
    | Sip·V1 | 100.0% | 4 | `30x40.frx` (2); `30x40-2.frx` (2); `HizliSatis_OdemeDetaylı.frx` (1); `Adis_Hesap_Gonder_1.frx` (1) |
    | Rest·V2 | 100.0% | 3 | `HesapGonder.frx` (198); `Adis_Hesap_Yazdır.frx` (14); `Z-Rapor.frx` (14) |
    | Mezb·V3 | 100.0% | 1 | `TESTBARKOD.frx` (1) |

??? abstract "KATEGORI_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 6.2% | 4 | min `1` · max `9` |
    | Rest·V2 | 87.6% | 14 | min `2` · max `23` |

??? abstract "KATEGORI3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 88.4% | 58 | min `4` · max `228` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `Hesap Yazdır` (2); `Borç` (2); `Satış` (2); `Kategoriye Özel` (1); `Raporlar` (1) |
    | Rest·Altın | 100.0% | 2 | `Kategoriye Özel` (1099); `Hesap Yazdır` (63) |
    | Sip·V1 | 100.0% | 4 | `Fiyat Etiketi` (2); `Raf Etiketi` (2); `Satış` (1); `Satış Bekletme` (1) |
    | Rest·V2 | 100.0% | 3 | `Kategoriye Özel` (198); `Hesap Yazdır` (14); `Raporlar` (14) |
    | Mezb·V3 | 100.0% | 1 | `HızliUretim` (1) |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | min `9` · max `13` |
    | Rest·Altın | 100.0% | 18 | min `1` · max `18` |
    | Sip·V1 | 100.0% | 2 | min `1` · max `2` |
    | Rest·V2 | 100.0% | 14 | min `1` · max `14` |
    | Mezb·V3 | 100.0% | 1 | min `3` · max `3` |

??? abstract "Firma_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `21` · max `21` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 2 | min `2` · max `3` |
    | Mezb·V3 | 100.0% | 1 | min `3` · max `3` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 8 | 2026-01-01 09:09:19 |
| Rest·Altın | restoran | 1.162 | 2023-02-04 17:01:50 |
| Sip·V1 | siparis | 6 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 226 | 2022-05-09 09:40:19 |
| Mezb·V3 | mezbaha | 1 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:36 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:48 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__YAZDIRMAAYARLARI.md`</small>
