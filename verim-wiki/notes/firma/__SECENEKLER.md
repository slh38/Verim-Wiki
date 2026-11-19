---
ozet: "🟧 Kullanıcı (kasa/terminal) başına GeraPOS ve cihaz ayarları: ÖKC/POS cihazı (Pavo, Hugin, Inpos IP/seri no/port), terazi ve yazıcılar, buton boyutları, vardiya biçimi, sevkiyat türü, mezbaha aşaması. Kullanici_FID başına bir satır. Altın 20, V1 30, V2 14, V3 8, V21 6, V8 2."
durum: taslak
kolonlar:
  Id:
    genel: Birincil anahtar.
  Kullanici_FID:
    genel: "Ayarın ait olduğu kullanıcı (VerimSQL.KULLANICI). Her POS terminali ayrı kullanıcıyla çalışıyor."
  PAVOIp:
    genel: "Pavo ÖKC/POS cihazının yerel ağ IP'si."
  PAVOSN:
    genel: "Pavo cihaz seri no ('PAV…')."
  PAVOTS:
    genel: "Pavo işlem sıra numarası (cihaza gönderilen son istek sırası). Zaman karşılaştırmasıyla doğrulandı: Altın'da 12→13 Kasım arasında 20 kullanıcı satırının hepsinde aynı miktar arttı (+207, 87.846→88.053). Sayaç ortak; her istekten sonra bütün satırlara yazılıyor."
  YazarKasaKullan:
    genel: Satışta yazar kasa/ÖKC kullanılsın mı.
  YazarKasaId:
    genel: "Yazar kasa tipi (6 çoğunlukta; -1 yok)."
  YazarKasaBankaId:
    genel: ÖKC kart ödemelerinin yazılacağı BANKAKART.
  ParcalidaYazarKasaKullan:
    genel: Parçalı ödemede de ÖKC kullan.
  YazarKasaGondermeOnayi:
    genel: ÖKC'ye göndermeden önce onay sor.
  HuginIp:
    genel: Hugin ÖKC IP'si (Altın, V2).
  HuginTcpPort:
    genel: Hugin port (4444).
  HuginFiscalID:
    genel: Hugin mali sicil no.
  HuginTaksitSayisi:
    genel: Hugin taksit sayısı.
  InposIp:
    genel: Inpos cihaz IP'si (V1, V2).
  InposPort:
    genel: Inpos port (59000).
  InposAppNo:
    genel: Inpos uygulama no.
  InposSicilNo:
    genel: Inpos mali sicil no.
  GeraPosCalismaSekli:
    genel: "GeraPOS çalışma biçimi (restoranlarda 1; muhtemelen masa/restoran modu)."
  KullaniciBazliVardiya:
    genel: "1 = her kullanıcının kendi vardiyası, 0 = ortak vardiya (__FaturaIslemleri FATURA.Rota'yı buna göre seçer)."
  NegatifStokSatis:
    genel: Eksi stokla satışa izin.
  IslemSonuAdisyonDagit:
    genel: İşlem sonunda adisyonu mutfak/bar yazıcılarına dağıt.
  YazicidanTekCiktiAl:
    genel: Yazıcıdan tek kopya al.
  CallerIDMarkasi:
    genel: "Arayan numara cihazı ('gCallerID'), paket servis için."
  SevkiyatTuru:
    genel: "'Normal Sevkiyat' / 'Tartılı Sevkiyat' (mezbaha, toptan)."
  SevkiyatYazici:
    genel: Sevkiyat etiket yazıcısı.
  SevkiyatYazdirmaSablon:
    genel: Sevkiyat döküm şablonu (DOKUMTSR yolu).
  SevkiyatTeraziComPort:
    genel: Sevkiyat terazisi COM portu.
  HayvanKesimTeraziMarkasi:
    genel: "Mezbaha kesim terazisi (Baykon BX-25, Baster…)."
  FaturaTeraziMarkasi:
    genel: Fatura ekranı terazisi.
  HizliSatisTeraziMarkasi:
    genel: "Hızlı satış terazisi (Digi-Ds700)."
  VarsayilanAsama:
    genel: "Mezbaha üretim aşaması varsayılanı (-3, -4)."
  UretimGirisSevkBarkod:
    genel: Üretim girişinde sevk barkodu bas.
  VarsayilanMailAdresi:
    genel: Kullanıcının gönderici e-posta adresi (__MailAdresleriniGetir).
  AvansliCalis:
    genel: Avanslı çalışma (V21).
kaynaklar:
  - "zaman karşılaştırması: data/compare/altin-20261112-20261113.json (PAVOTS)"
  - "__FaturaIslemleri (KullaniciBazliVardiya), __MailAdresleriniGetir; GeraPOSWeb"
  - "profil: 6 DB (yerel IP'ler maskelenmedi; yerel ağ adresleri)"
---

## Not

Kolonların yaklaşık yarısı GeraPOS ekranındaki buton genişlik/yükseklik/yazı boyutu ayarları (`GeraPOS*ButonEn/Boy/Font`, `MusteriEkrani*`, `Parcali*Boyut`); tablo burada yalnız ayar anlamı taşıyan kolonları listeler.

**POS API için:** ÖKC entegrasyonunun cihaz bilgisi kullanıcı bazında buradan okunur. Pavo için IP, seri no ve sıra no gerekiyor.
