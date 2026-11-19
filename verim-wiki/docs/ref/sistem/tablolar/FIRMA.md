# FIRMA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Firma kartı: şirket × mali yıl. Her satır bir firma veritabanıdır (Verim_<Firma_ID>). Her yeni yıl yeni bir ID ile açılıyor; aynı yıl için birden çok firma da olabiliyor (ayrı şirketler ya da e-Faturalı/e-Faturasız ayrımı: elitra 2026'da 4, brango 2026'da 10 firma). BASLAMATARIHI/BITISTARIHI dönemi sınırlar. e-Fatura entegratör ayarları, vergi bilgileri ve bağlantı/kimlik bilgileri (açık metin) de burada.

## Açıklama

## Firma = şirket × mali yıl

Verim her mali yıl için yeni bir firma veritabanı açıyor. Yerel VerimSQL'de 2020'den bu yana her yıl için bir satır var; o yılın veritabanı `Verim_<Firma_ID>`. Yıl başında cari, kasa ve banka bakiyeleri açılış kayıtlarıyla yeni veritabanına devrediliyor (bkz. [Finans](../../../akislar/finans.md) → açılış). API, bir müşterinin geçmiş yıllarını okumak için birden çok veritabanına bağlanmak zorunda.

Aynı yıl için birden çok firma da bulunabiliyor. Elitra\'da 2026 için 24–27 numaralı dört firma var: biri e-Faturasız (`EFaturaKullan = 0`, entegratör hizlibilisim), biri uyumsoft ile e-Faturalı. Brango\'da 2026 için on firma var. Bu firmaların ayrı şirketler mi, yoksa aynı şirketin farklı defterleri mi olduğu bilinmiyor (`sorular`). `LISTNO = 1` listedeki ilk (ana) firmayı gösteriyor.

## Güvenlik

Bu tabloda **açık metin** olarak tutulanlar:

- firma veritabanı bağlantı parolası (`Password`);
- e-Fatura entegratör parolası;
- SMTP parolası;
- ÜTS anahtarı.

VerimSQL'i okuyabilen herkes bunlara erişir. API bu kolonları hiçbir uç noktada döndürmemeli. Profil ve wiki bu kolonların değerlerini tutmaz.

## Açık sorular

- Aynı yıl içindeki birden çok firma (elitra 24-27, brango 26-35) ayrı şirketler mi, aynı şirketin e-Faturalı/e-Faturasız ya da şube defterleri mi?
- HostName ve MensupKey ne tutuyor?
- Yeni yıl firması nasıl açılıyor (devir prosedürü masaüstü uygulamada mı)? [veri karşılaştırması]

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Firma_ID` 🔑 identity | int |  | Birincil anahtar = firma veritabanı adı Verim_&lt;Firma_ID&gt; (Verim_21 → Firma_ID 21). Firma veritabanlarındaki Firma_FID kolonları buna bağlanır. | **100.0** | **100.0** |
| 2 | `LISTNO` | smallint | ✓ | Listedeki sıra. Yerelde en yeni yıl 1, eski yıllar 87-100; test sunucusunda 1. | **100.0** | 37.5 |
| 3 | `VERGIDAIRESI` | varchar(20) | ✓ | Vergi dairesi. | **52.9** | 37.5 |
| 4 | `VERGINO` | varchar(20) | ✓ | VKN (maskeli). | **52.9** | 37.5 |
| 5 | `ADRESI` | varchar(100) | ✓ | Adres (maskeli). | **52.9** | 12.5 |
| 6 | `TELEFON1` | varchar(16) | ✓ |  | **52.9** | 12.5 |
| 7 | `TELEFON2` | varchar(16) | ✓ |  | · | · |
| 8 | `ARSIVDE` | bit | ✓ | Arşivlenmiş (kapanmış) firma işareti. | 5.9 | · |
| 9 | `FIRMINDEXI` | smallint | ✓ | Bilinmiyor (boş). | · | · |
| 10 | `BASLAMATARIHI` | datetime | ✓ | Mali dönem başlangıcı (yerelde 1 Ocak). Yıl bazlı firmalarda dolu. | **52.9** | 37.5 |
| 11 | `BITISTARIHI` | datetime | ✓ | Mali dönem sonu (31 Aralık). | **52.9** | 37.5 |
| 12 | `YEDEKZMN` | datetime | ✓ | Son yedek zamanı. | **94.1** | 37.5 |
| 13 | `FIRMAUNVANI` | varchar(75) | ✓ | Firma listesinde görünen ad (yıl soneki içerir, maskeli). | **94.1** | **100.0** |
| 14 | `ISFTPUPLOAD` | bit | ✓ |  | **100.0** | **100.0** |
| 15 | `TICARETUNVANI` | varchar(75) | ✓ | Resmî ticaret unvanı (e-Faturada kullanılır). | **88.2** | 37.5 |
| 16 | `IL` | varchar(25) | ✓ |  | **52.9** | 12.5 |
| 17 | `ILCE` | varchar(25) | ✓ |  | 23.5 | 12.5 |
| 18 | `MAIL` | varchar(50) | ✓ |  | · | 12.5 |
| 19 | `WEB` | varchar(50) | ✓ |  | · | 12.5 |
| 20 | `POSTAKODU` | varchar(10) | ✓ |  | · | 37.5 |
| 21 | `FAXNO` | varchar(16) | ✓ |  | · | · |
| 22 | `ISEKSTREUPLOAD` | bit | ✓ |  | · | **100.0** |
| 23 | `ISSIPARISUPLOAD` | bit | ✓ |  | · | · |
| 24 | `eTicaretSitesi` | varchar(50) | ✓ | E-ticaret sitesi adresi (yerelde boş). | · | · |
| 25 | `HostName` | varchar(100) | ✓ | Bilinmiyor; sayısal değerler var (sunucu/şube kimliği olabilir). Profilde maskeli. | 5.9 | 37.5 |
| 26 | `UserName` | varchar(25) | ✓ | Firma veritabanı bağlantısı için kullanıcı adı (kimlik bilgisi; profilde maskeli). | **100.0** | 37.5 |
| 27 | `Password` | varchar(25) | ✓ | Bağlantı parolası, açık metin. Tüm satırlarda dolu. |  |  |
| 28 | `DatabaseName` | varchar(25) | ✓ | Adına rağmen veritabanı adı değil SQL Server makine adı tutuyor (profilde maskeli). | **100.0** | **100.0** |
| 29 | `BelgeKlasoru` | varchar(30) | ✓ |  | · | · |
| 30 | `MERSISNO` | varchar(30) | ✓ |  | · | · |
| 31 | `TICARETSICILNO` | varchar(50) | ✓ |  | · | · |
| 32 | `EFaturaUsername` | varchar(30) | ✓ | e-Fatura entegratör kullanıcı adı. | **52.9** | 25.0 |
| 33 | `EFaturaPassword` | varchar(30) | ✓ | e-Fatura entegratör parolası (açık metin). |  |  |
| 34 | `EFaturaKullan` | bit | ✓ | e-Fatura kullanılıyor mu. Yerelde 2020'den sonraki yıl firmalarında 1. | **52.9** | 37.5 |
| 35 | `GonderimTuru` | varchar(12) | ✓ | 'EFaturaCanli' / 'EFaturaTest' (entegratör ortamı). | **52.9** | 37.5 |
| 36 | `EArsivGonderimEmailAdresi` | varchar(70) | ✓ |  | **52.9** | · |
| 37 | `EArsivSMTP` | varchar(70) | ✓ | e-Arşiv e-posta gönderim ayarı; veride parola benzeri değer de içeriyor (profilde maskeli). | 35.3 | · |
| 38 | `EArsivSMTPParola` | varchar(70) | ✓ | SMTP parolası (açık metin). |  |  |
| 39 | `SahisFirmaAd` | varchar(30) | ✓ |  | · | · |
| 40 | `SahisFirmaSoyad` | varchar(30) | ✓ |  | · | · |
| 41 | `eFaturaCariBakiyesiGonder` | bit | ✓ |  | · | · |
| 42 | `eDefterMukellefi` | bit | ✓ | e-Defter mükellefi işareti (boş). | · | · |
| 43 | `EFaturaSerisi` | varchar(10) | ✓ | e-Fatura seri öneki (3 harf; GİB numarasının ilk 3 karakteri). | **52.9** | 12.5 |
| 44 | `EArsivSerisi` | varchar(10) | ✓ | e-Arşiv seri öneki. | **52.9** | 12.5 |
| 45 | `SunucuYedek` | bit | ✓ |  | · | · |
| 46 | `SunucuYedekZamani` | datetime | ✓ |  | · | · |
| 47 | `EFaturaMailGP` | varchar(70) | ✓ | e-Fatura gönderici posta kutusu etiketi ('urn:mail:…'). | 35.3 | · |
| 48 | `EIrsaliyeMailGP` | varchar(70) | ✓ | e-İrsaliye gönderici posta kutusu etiketi. | 35.3 | · |
| 49 | `EIrsaliyeSerisi` | varchar(10) | ✓ | e-İrsaliye seri öneki. | **52.9** | 12.5 |
| 50 | `EntegratorAdi` | varchar(25) | ✓ | e-Fatura entegratörü: 'uyumsoft' (yerelde 2023'ten beri), 'hizlibilisim' (2022). | 29.4 | 25.0 |
| 51 | `FirmaLogosu` | image | ✓ |  |  |  |
| 52 | `FirmaKasesi` | image | ✓ |  |  |  |
| 53 | `BelgeAktarmaYetkisi` | varchar(20) | ✓ |  | · | · |
| 54 | `UtsToken` | varchar(50) | ✓ | ÜTS (Ürün Takip Sistemi) erişim anahtarı (kimlik bilgisi). |  |  |
| 55 | `SonIslemTarihi` | datetime | ✓ |  | · | · |
| 56 | `AktifFirma` | varchar(10) | ✓ | Aktif firma işareti (yerelde boş). | · | · |
| 57 | `MensupKey` | varchar(50) | ✓ | Bilinmiyor; anahtar (kimlik bilgisi). |  |  |
| 58 | `Secim` | bit | ✓ |  | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (10):**

- [BELGESERISI](../tablolar/BELGESERISI.md).`Firma_FID`
- [BOSOLAMAZ](../tablolar/BOSOLAMAZ.md).`Firma_FID`
- [DEPOYETKISI](../tablolar/DEPOYETKISI.md).`Firma_FID`
- [FIRMAYETKISI](../tablolar/FIRMAYETKISI.md).`Firma_FID`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md).`Firma_FID`
- [KULLANICIYETKI](../tablolar/KULLANICIYETKI.md).`Firma_FID`
- [RAPORYETKI](../tablolar/RAPORYETKI.md).`Firma_FID`
- [SUBEYETKI](../tablolar/SUBEYETKI.md).`Firma_FID`
- [YETKI](../tablolar/YETKI.md).`Firma_FID`
- [__SUBELER](../tablolar/__SUBELER.md).`Firma_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SUBELER"] -->|Firma_FID| n1["FIRMA"]
    n2["BELGESERISI"] -->|Firma_FID| n1["FIRMA"]
    n3["BOSOLAMAZ"] -->|Firma_FID| n1["FIRMA"]
    n4["DEPOYETKISI"] -->|Firma_FID| n1["FIRMA"]
    n5["FIRMAYETKISI"] -->|Firma_FID| n1["FIRMA"]
    n6["KULLANICIVARSAYILAN"] -->|Firma_FID| n1["FIRMA"]
    n7["KULLANICIYETKI"] -->|Firma_FID| n1["FIRMA"]
    n8["RAPORYETKI"] -->|Firma_FID| n1["FIRMA"]
    n9["SUBEYETKI"] -->|Firma_FID| n1["FIRMA"]
    n10["YETKI"] -->|Firma_FID| n1["FIRMA"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [SP$YetkiGuncelle](../prosedurler/SP$YetkiGuncelle.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_FIRMA | CLUSTERED | ✓ | ✓ | Firma_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Firma_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Firma_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 17 | min `1` · max `21` |
    | SQL·test | 100.0% | 8 | min `1` · max `8` |

??? abstract "LISTNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 16 | `99` (2); `1` (1); `87` (1); `88` (1); `89` (1); `90` (1); `16` (1); `92` (1) |
    | SQL·test | 37.5% | 1 | `1` (3) |

??? abstract "VERGIDAIRESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 1 | `ERCİYES` (9) |
    | SQL·test | 37.5% | 1 | `Erciyes` (3) |

??? abstract "VERGINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 1 | `[10 haneli numara]` (9) |
    | SQL·test | 37.5% | 2 | `[10 haneli numara]` (3) |

??? abstract "ADRESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 1 | `KÖ*** MA*** MU*** Şİ***` (9) |
    | SQL·test | 12.5% | 1 | `OS*** MO*** Sİ*** YA***` (1) |

??? abstract "TELEFON1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 1 | `[10 haneli numara]` (9) |
    | SQL·test | 12.5% | 1 | `[11 haneli numara]` (1) |

??? abstract "ARSIVDE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 5.9% | 1 | `1` (1) |

??? abstract "BASLAMATARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 7 | min `2020-01-01T00:00:00` · max `2026-01-01T00:00:00` |
    | SQL·test | 37.5% | 2 | min `2025-01-01T00:00:00` · max `2026-01-01T00:00:00` |

??? abstract "BITISTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 7 | min `2020-12-31T00:00:00` · max `2026-12-31T00:00:00` |
    | SQL·test | 37.5% | 2 | min `2026-12-31T00:00:00` · max `2028-12-31T00:00:00` |

??? abstract "YEDEKZMN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 94.1% | 16 | min `2012-07-21T00:00:00` · max `2026-04-21T00:00:00` |
    | SQL·test | 37.5% | 2 | min `2025-07-22T00:00:00` · max `2026-08-12T00:00:00` |

??? abstract "FIRMAUNVANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 94.1% | 16 | `Tİ*** Tİ*** 20***` (8); `TI*** TI*** 20***` (3); `Tİ*** Tİ*** --*** 20***` (1); `te***` (1); `BO*** Fİ***` (1); `Fİ*** 2***` (1); `TI*** TI*** BE*** MA***` (1) |
    | SQL·test | 100.0% | 8 | `TU***` (1); `7***` (1); `6***` (1); `5***` (1); `4***` (1); `ME***` (1); `Te*** Fi*** 2***` (1); `SÜ*** TE***` (1) |

??? abstract "TICARETUNVANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 88.2% | 3 | `RA*** MO*** ÇO*** GE***` (9); `TI*** TI*** BE*** MA***` (5); `Fİ*** 2***` (1) |
    | SQL·test | 37.5% | 2 | `Te*** Fi***` (2); `SÜ*** TE*** MO*** BE***` (1) |

??? abstract "IL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 1 | `KAYSERİ` (9) |
    | SQL·test | 12.5% | 1 | `KAYERİ` (1) |

??? abstract "ILCE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 23.5% | 1 | `MELİKGAZİ` (4) |
    | SQL·test | 12.5% | 1 | `KOCASİNAN` (1) |

??? abstract "MAIL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 12.5% | 1 | `***@***` (1) |

??? abstract "WEB"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 12.5% | 1 | `ww***` (1) |

??? abstract "POSTAKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 37.5% | 1 | `38***` (3) |

??? abstract "ISEKSTREUPLOAD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·test | 100.0% | 1 | `1` (8) |

??? abstract "EFaturaKullan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 1 | `1` (9) |
    | SQL·test | 37.5% | 1 | `1` (3) |

??? abstract "GonderimTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 1 | `EFaturaCanli` (9) |
    | SQL·test | 37.5% | 2 | `EFaturaCanli` (2); `EFaturaTest` (1) |

??? abstract "EArsivGonderimEmailAdresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 2 | `ur***` (5); `[10 haneli numara]` (4) |

??? abstract "EFaturaSerisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 2 | `TTF` (5); `ISF` (4) |
    | SQL·test | 12.5% | 1 | `BUS` (1) |

??? abstract "EArsivSerisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 2 | `TTE` (5); `ISE` (4) |
    | SQL·test | 12.5% | 1 | `CGD` (1) |

??? abstract "EFaturaMailGP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 35.3% | 1 | `ur***` (6) |

??? abstract "EIrsaliyeMailGP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 35.3% | 1 | `ur***` (6) |

??? abstract "EIrsaliyeSerisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 52.9% | 2 | `TTI` (5); `ISI` (4) |
    | SQL·test | 12.5% | 1 | `7AS` (1) |

??? abstract "EntegratorAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 29.4% | 2 | `uyumsoft` (4); `hizlibilisim` (1) |
    | SQL·test | 25.0% | 1 | `uyumsoft` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 17 | 2025-09-05 16:09:49 |
| SQL·test | sistem | 8 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/FIRMA.md`</small>
