---
ozet: "Program kullanıcıları (tüm firmalar için ortak). Parola açık metin, en çok 10 karakter. GeraPOS/GeraPOSWeb girişi kullanıcı adı olmadan yalnız parolayla da kullanıcı bulabiliyor (PIN gibi). Yetkiler KULLANICIYETKI, firma erişimi FIRMAYETKISI, varsayılan kasa/depo KULLANICIVARSAYILAN'da."
durum: taslak
kolonlar:
  Kullanici_ID:
    genel: "Birincil anahtar. Firma veritabanlarındaki Kullanici_FID / KULLANICIID kolonları buna bağlanır."
  KULLANICI:
    genel: Giriş adı (maskeli).
  PAROLA:
    genel: "Giriş parolası, açık metin (en çok 10 karakter; GeraPOSWeb ile karşılaştırma düz eşitlik). Yerelde 13 kullanıcının parolaları birbirinden farklı."
  PAROLA2:
    genel: "İkinci parola (muhtemelen onay/yönetici işlemi için). Bilinmiyor."
  Depolar_FID:
    genel: Eski varsayılan depo (yerine KULLANICIVARSAYILAN).
  KASANO:
    genel: Eski varsayılan kasa.
  OZELLESTIR:
    genel: Ekran özelleştirme yetkisi.
  MALIYETGIZLE:
    genel: Maliyet fiyatlarını gizle.
  FIYATDEGISTIRME:
    genel: Fiyat değiştirme yetkisi.
  ADISOYADI:
    genel: "Adı soyadı (maskeli). __ParoladanFirmaVeKullaniciIDGetir boşsa 'Isim Girilmemis' döner."
  RAPORDEGISTIR:
    genel: Rapor tasarımı değiştirme yetkisi.
  ONAYLAMA:
    genel: Belge onaylama yetkisi.
  TEMAADI:
    genel: "Masaüstü arayüz teması (DevExpress: 'Office2010Blue', 'Caramel'…)."
  Dil_FID:
    genel: Arayüz dili (DIL).
kaynaklar:
  - "__ParoladanFirmaVeKullaniciIDGetir; GeraPOSWeb KullaniciRepository (Where KullaniciAdi == username && Sifre == password; ayrıca yalnız Sifre == password)"
  - "VerimSQL'de salt okuma sorgusu: parola sayısı/benzersizlik/uzunluk (değerler okunmadı)"
---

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
