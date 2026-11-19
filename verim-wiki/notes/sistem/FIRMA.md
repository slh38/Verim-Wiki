---
ozet: "Firma kartı: şirket × mali yıl. Her satır bir firma veritabanıdır (Verim_<Firma_ID>). Her yeni yıl yeni bir ID ile açılıyor; aynı yıl için birden çok firma da olabiliyor (ayrı şirketler ya da e-Faturalı/e-Faturasız ayrımı: elitra 2026'da 4, brango 2026'da 10 firma). BASLAMATARIHI/BITISTARIHI dönemi sınırlar. e-Fatura entegratör ayarları, vergi bilgileri ve bağlantı/kimlik bilgileri (açık metin) de burada."
durum: taslak
kolonlar:
  Firma_ID:
    genel: "Birincil anahtar = firma veritabanı adı Verim_<Firma_ID> (Verim_21 → Firma_ID 21). Firma veritabanlarındaki Firma_FID kolonları buna bağlanır."
  LISTNO:
    genel: "Listedeki sıra. Yerelde en yeni yıl 1, eski yıllar 87-100; test sunucusunda 1."
  VERGIDAIRESI:
    genel: Vergi dairesi.
  VERGINO:
    genel: VKN (maskeli).
  ADRESI:
    genel: Adres (maskeli).
  ARSIVDE:
    genel: "Arşivlenmiş (kapanmış) firma işareti."
  FIRMINDEXI:
    genel: Bilinmiyor (boş).
  BASLAMATARIHI:
    genel: "Mali dönem başlangıcı (yerelde 1 Ocak). Yıl bazlı firmalarda dolu."
  BITISTARIHI:
    genel: Mali dönem sonu (31 Aralık).
  YEDEKZMN:
    genel: Son yedek zamanı.
  FIRMAUNVANI:
    genel: "Firma listesinde görünen ad (yıl soneki içerir, maskeli)."
  TICARETUNVANI:
    genel: Resmî ticaret unvanı (e-Faturada kullanılır).
  eTicaretSitesi:
    genel: E-ticaret sitesi adresi (yerelde boş).
  HostName:
    genel: "Bilinmiyor; sayısal değerler var (sunucu/şube kimliği olabilir). Profilde maskeli."
  UserName:
    genel: "Firma veritabanı bağlantısı için kullanıcı adı (kimlik bilgisi; profilde maskeli)."
  Password:
    genel: "Bağlantı parolası, açık metin. Tüm satırlarda dolu."
  DatabaseName:
    genel: "Adına rağmen veritabanı adı değil SQL Server makine adı tutuyor (profilde maskeli)."
  EFaturaUsername:
    genel: e-Fatura entegratör kullanıcı adı.
  EFaturaPassword:
    genel: e-Fatura entegratör parolası (açık metin).
  EFaturaKullan:
    genel: "e-Fatura kullanılıyor mu. Yerelde 2020'den sonraki yıl firmalarında 1."
  GonderimTuru:
    genel: "'EFaturaCanli' / 'EFaturaTest' (entegratör ortamı)."
  EArsivSMTP:
    genel: "e-Arşiv e-posta gönderim ayarı; veride parola benzeri değer de içeriyor (profilde maskeli)."
  EArsivSMTPParola:
    genel: SMTP parolası (açık metin).
  EFaturaSerisi:
    genel: "e-Fatura seri öneki (3 harf; GİB numarasının ilk 3 karakteri)."
  EArsivSerisi:
    genel: e-Arşiv seri öneki.
  EIrsaliyeSerisi:
    genel: e-İrsaliye seri öneki.
  EFaturaMailGP:
    genel: "e-Fatura gönderici posta kutusu etiketi ('urn:mail:…')."
  EIrsaliyeMailGP:
    genel: e-İrsaliye gönderici posta kutusu etiketi.
  EntegratorAdi:
    genel: "e-Fatura entegratörü: 'uyumsoft' (yerelde 2023'ten beri), 'hizlibilisim' (2022)."
  eDefterMukellefi:
    genel: e-Defter mükellefi işareti (boş).
  UtsToken:
    genel: "ÜTS (Ürün Takip Sistemi) erişim anahtarı (kimlik bilgisi)."
  MensupKey:
    genel: Bilinmiyor; anahtar (kimlik bilgisi).
  AktifFirma:
    genel: Aktif firma işareti (yerelde boş).
kaynaklar:
  - "VerimSQL'de salt okuma sorgusu (kimlik bilgisi kolonlarının yalnız dolu/boş durumu okundu); sys.databases (Verim_21 ↔ Firma_ID 21)"
  - "profil: yerel 17, test 8 satır"
  - "GeraPOSWeb: FirmasController (VerimSql tabloları)"
sorular:
  - "Aynı yıl içindeki birden çok firma (elitra 24-27, brango 26-35) ayrı şirketler mi, aynı şirketin e-Faturalı/e-Faturasız ya da şube defterleri mi?"
  - "HostName ve MensupKey ne tutuyor?"
  - "Yeni yıl firması nasıl açılıyor (devir prosedürü masaüstü uygulamada mı)? [veri karşılaştırması]"
---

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
