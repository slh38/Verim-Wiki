# KULLANICI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Program kullanıcıları (tüm firmalar için ortak). Parola açık metin, en çok 10 karakter. GeraPOS/GeraPOSWeb girişi kullanıcı adı olmadan yalnız parolayla da kullanıcı bulabiliyor (PIN gibi). Yetkiler KULLANICIYETKI, firma erişimi FIRMAYETKISI, varsayılan kasa/depo KULLANICIVARSAYILAN'da.

## Açıklama

## Giriş akışı

🟧 `__ParoladanFirmaVeKullaniciIDGetir @PAROLA, …, @HangiBolum`:

| `@HangiBolum` | Ne yapar |
|---|---|
| 0 | Parolası `@PAROLA` olan kullanıcının **ilk** yetkili firmasını (FIRMAYETKISI, `Yetkisi = 1`), temasını ve varsayılanlarını (kasa, depo, yazıcı, plasiyer, şube, perakende cari) döner |
| 1 | Kullanıcının temasını günceller |
| 2 | Varsayılan perakende cariyi döner |
| 3 | Varsayılan perakende cariyi günceller |
| 4 | Ad soyadı döner |

Kullanıcı adı sorulmuyor: parola tek başına kimlik. İki kullanıcının parolası aynıysa ilk bulunan girer.

## Güvenlik (düzeltme önerisi)

- Parolalar açık metin ve kısa. Yeni API'de parola özeti (hash) ve kullanıcı adı + parola zorunlu olmalı.
- Yalnız parolayla giriş (POS PIN'i gibi) gerekiyorsa ayrı, kısıtlı bir PIN alanı kullanılmalı ve aynı PIN'in iki kullanıcıya verilmesi engellenmeli.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Kullanici_ID` 🔑 identity | int |  | Birincil anahtar. Firma veritabanlarındaki Kullanici_FID / KULLANICIID kolonları buna bağlanır. | **100.0** | **100.0** |
| 2 | `KULLANICI` | varchar(20) | ✓ | Giriş adı (maskeli). | **100.0** | **100.0** |
| 3 | `PAROLA` | varchar(10) | ✓ | Giriş parolası, açık metin (en çok 10 karakter; GeraPOSWeb ile karşılaştırma düz eşitlik). Yerelde 13 kullanıcının parolaları birbirinden farklı. |  |  |
| 4 | `PAROLA2` | varchar(10) | ✓ | İkinci parola (muhtemelen onay/yönetici işlemi için). Bilinmiyor. |  |  |
| 5 | `Depolar_FID` | smallint | ✓ | Eski varsayılan depo (yerine KULLANICIVARSAYILAN). | · | · |
| 6 | `KASANO` | smallint | ✓ | Eski varsayılan kasa. | · | · |
| 7 | `OZELLESTIR` | bit | ✓ | Ekran özelleştirme yetkisi. | 15.4 | 12.5 |
| 8 | `MALIYETGIZLE` | bit | ✓ | Maliyet fiyatlarını gizle. | · | · |
| 9 | `FIYATDEGISTIRME` | bit | ✓ | Fiyat değiştirme yetkisi. | · | · |
| 10 | `SMSGONDER` | bit | ✓ |  | · | · |
| 11 | `DEMO` | smallint | ✓ |  | · | · |
| 12 | `OZELKARTLAR` | bit | ✓ |  | · | · |
| 13 | `ESKIKAYIT` | bit | ✓ |  | · | · |
| 14 | `ADISOYADI` | varchar(30) | ✓ | Adı soyadı (maskeli). __ParoladanFirmaVeKullaniciIDGetir boşsa 'Isim Girilmemis' döner. | **69.2** | **100.0** |
| 15 | `RAPORLAR` | bit | ✓ |  | · | · |
| 16 | `RAPORDEGISTIR` | bit | ✓ | Rapor tasarımı değiştirme yetkisi. | · | · |
| 17 | `CARIKODU` | varchar(20) | ✓ |  | · | · |
| 18 | `ONAYLAMA` | bit | ✓ | Belge onaylama yetkisi. | 15.4 | 12.5 |
| 19 | `OZELKODEKLER` | bit | ✓ |  | · | · |
| 20 | `OZELKOD` | bit | ✓ |  | · | · |
| 21 | `TEMAADI` | varchar(30) | ✓ | Masaüstü arayüz teması (DevExpress: 'Office2010Blue', 'Caramel'…). | **61.5** | 12.5 |
| 22 | `DilNo` | int | ✓ |  | · | · |
| 23 | `Dil_FID` | int | ✓ | Arayüz dili (DIL).<br>→ [DIL](../tablolar/DIL.md) _(ad kuralından tahmin)_ | 46.2 | 6.2 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Depolar_FID` → ❓ _hedef bulunamadı_
- `Dil_FID` → [DIL](../tablolar/DIL.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (15):**

- [BELGESERISI](../tablolar/BELGESERISI.md).`Kullanici_FID`
- [BOSOLAMAZ](../tablolar/BOSOLAMAZ.md).`Kullanici_FID`
- [DEPOYETKISI](../tablolar/DEPOYETKISI.md).`Kullanici_FID`
- [DOKUMTSR](../tablolar/DOKUMTSR.md).`Kullanici_FID`
- [FILTREYETKI](../tablolar/FILTREYETKI.md).`Kullanici_FID`
- [FIRMAYETKISI](../tablolar/FIRMAYETKISI.md).`Kullanici_FID`
- [FORMBOYUTU](../tablolar/FORMBOYUTU.md).`Kullanici_FID`
- [GRIDBOY](../tablolar/GRIDBOY.md).`Kullanici_FID`
- [KULLANICIGRUBU](../tablolar/KULLANICIGRUBU.md).`Kullanici_FID`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md).`Kullanici_FID`
- [KULLANICIYETKI](../tablolar/KULLANICIYETKI.md).`Kullanici_FID`
- [RAPORYETKI](../tablolar/RAPORYETKI.md).`Kullanici_FID`
- [SUBEYETKI](../tablolar/SUBEYETKI.md).`Kullanici_FID`
- [TERCIHLER](../tablolar/TERCIHLER.md).`Kullanici_FID`
- [YETKI](../tablolar/YETKI.md).`Kullanici_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KULLANICI"] -->|Dil_FID| n1["DIL"]
    n2["BELGESERISI"] -->|Kullanici_FID| n0["KULLANICI"]
    n3["BOSOLAMAZ"] -->|Kullanici_FID| n0["KULLANICI"]
    n4["DEPOYETKISI"] -->|Kullanici_FID| n0["KULLANICI"]
    n5["DOKUMTSR"] -->|Kullanici_FID| n0["KULLANICI"]
    n6["FILTREYETKI"] -->|Kullanici_FID| n0["KULLANICI"]
    n7["FIRMAYETKISI"] -->|Kullanici_FID| n0["KULLANICI"]
    n8["FORMBOYUTU"] -->|Kullanici_FID| n0["KULLANICI"]
    n9["GRIDBOY"] -->|Kullanici_FID| n0["KULLANICI"]
    n10["KULLANICIGRUBU"] -->|Kullanici_FID| n0["KULLANICI"]
    n11["KULLANICIVARSAYILAN"] -->|Kullanici_FID| n0["KULLANICI"]
    n12["KULLANICIYETKI"] -->|Kullanici_FID| n0["KULLANICI"]
    n13["RAPORYETKI"] -->|Kullanici_FID| n0["KULLANICI"]
    n14["SUBEYETKI"] -->|Kullanici_FID| n0["KULLANICI"]
    n15["TERCIHLER"] -->|Kullanici_FID| n0["KULLANICI"]
    n16["YETKI"] -->|Kullanici_FID| n0["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__ParoladanFirmaVeKullaniciIDGetir](../prosedurler/__ParoladanFirmaVeKullaniciIDGetir.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__ParoladanFirmaVeKullaniciIDGetir](../prosedurler/__ParoladanFirmaVeKullaniciIDGetir.md)

**Okuyanlar (2):** [SP$YetkiGuncelle](../prosedurler/SP$YetkiGuncelle.md), [__COKLAMISYETKITEMIZLE](../prosedurler/__COKLAMISYETKITEMIZLE.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KULLAN__8A62CFB35DCAEF64 | CLUSTERED | ✓ | ✓ | Kullanici_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Kullanici_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Kullanici_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | min `1` · max `13` |
    | SQL·test | 100.0% | 16 | min `1` · max `19` |

??? abstract "KULLANICI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 13 | `Sa***` (2); `YA***` (1); `fi***` (1); `ya***` (1); `3***` (1); `KA***` (1); `ti***` (1) |
    | SQL·test | 100.0% | 16 | `BA***` (2); `İs***` (1); `Al***` (1); `FE*** K.***` (1); `Mu*** Ka***` (1); `Ad*** Şa***` (1); `Ke*** Şe***` (1) |

??? abstract "OZELLESTIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 15.4% | 1 | `1` (2) |
    | SQL·test | 12.5% | 1 | `1` (2) |

??? abstract "ADISOYADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 69.2% | 9 | `Me***` (2); `YA***` (1); `fi***` (1); `Ya***` (1); `3***` (1); `2***` (1); `ve***` (1); `VE***` (1) |
    | SQL·test | 100.0% | 16 | `BA***` (2); `GA***` (2); `İs*** Şi***` (1); `Al***` (1); `FE*** KE***` (1); `Mu*** Ka***` (1); `Ad*** Şa***` (1); `Ke*** Şe***` (1) |

??? abstract "ONAYLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 15.4% | 1 | `1` (2) |
    | SQL·test | 12.5% | 1 | `1` (2) |

??? abstract "TEMAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 61.5% | 4 | `Caramel` (4); `Office2010Blue` (2); `MoneyTwins` (1); `Office2007Green` (1) |
    | SQL·test | 12.5% | 2 | `Office2010Silver` (1); `DevExpressStyle` (1) |

??? abstract "Dil_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 46.2% | 1 | min `1` · max `1` |
    | SQL·test | 6.2% | 1 | min `1` · max `1` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 13 | 2016-11-26 10:30:14 |
| SQL·test | sistem | 16 | 2026-10-13 12:28:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KULLANICI.md`</small>
