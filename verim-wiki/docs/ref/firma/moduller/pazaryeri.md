# Modül: Pazar Yeri / E-Ticaret Entegrasyonları

!!! info "Modül özeti"
    🟧 Neredeyse tamamı yerel geliştirme. Her kanal için aynı kalıp: **ayar** (`__XXSECENEKLER`, API kimlikleri açık metin), **ürün eşleştirme** (`__XX_STOK`), eşleştirme değişince **`__AKTARIM` kuyruğuna iş yazan trigger**, gönderilecek veriyi hazırlayan **görünüm** (`__TY`, `__HB`, `__TICIMAX`…). Kuyruğu veritabanı dışındaki entegrasyon servisi tüketir. Veri yalnız e-ticaret müşterisinde (V21). Çekirdek `GELEN*` / `WEB*` tabloları kullanılmıyor.
    Ayrıntı: **[Pazar yeri ve e-ticaret entegrasyonu](../../../akislar/pazaryeri.md)**.


## Tablolar (86)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [GELENRESIM](../tablolar/GELENRESIM.md) | Verim çekirdek web siparişi aktarımı — gelen ürün görseli. Hiçbir veritabanında kullanılmıyor (pazar yeri entegrasyonu 🟧 __ tablolarla ve do | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GELENSIPARIS](../tablolar/GELENSIPARIS.md) | Verim çekirdek web siparişi aktarım başlığı (cari bilgisi, tutar, Siparis_FID'e dönüşüm, SiparisKaynagi; WebPass kolonu açık metin şifre). H | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GELENSIPARISDT](../tablolar/GELENSIPARISDT.md) | Çekirdek web siparişi aktarım satırları. Kullanılmıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GELENSTOK](../tablolar/GELENSTOK.md) | Çekirdek web'den gelen stok kartı aktarımı. Kullanılmıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GELENTAHSIL](../tablolar/GELENTAHSIL.md) | Çekirdek web siparişi tahsilat aktarımı. Kullanılmıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TRENDYOLKATEGORI](../tablolar/TRENDYOLKATEGORI.md) | Çekirdek Trendyol kategori listesi. Boş — yerine 🟧 __TY_KATEGORI kullanılıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TRENDYOLMARKA](../tablolar/TRENDYOLMARKA.md) | Çekirdek Trendyol marka listesi. Boş — yerine 🟧 __TY_BRAND kullanılıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBAKTIFPASIF](../tablolar/WEBAKTIFPASIF.md) | Cari başına web (B2B portal) erişimi aktif/pasif bayrağı (CariKart_FID, WebAktifPasif). V1 ve V3'te birer-üçer kayıt. | 0 | 0 | 1 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBMARKAKATEGORI](../tablolar/WEBMARKAKATEGORI.md) | Çekirdek web marka-kategori eşleşmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBSECENEK](../tablolar/WEBSECENEK.md) | Çekirdek web mağaza ayarı (mağaza adı, fiyat grupları, depo). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBSTOKACIKLAMA](../tablolar/WEBSTOKACIKLAMA.md) | Çekirdek web stok açıklaması. Boş (yerine STOKNOT ve 🟧 __STOKKARTSEO). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBSTOKDETAY](../tablolar/WEBSTOKDETAY.md) | Çekirdek web stok detayı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBSTOKKATEGORI](../tablolar/WEBSTOKKATEGORI.md) | Çekirdek web stok-kategori eşleşmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__AKAKCESECENEKLER](../tablolar/__AKAKCESECENEKLER.md) | 🟧 Akakçe (fiyat karşılaştırma) bağlantı ayarları — kullanıcı, şifre (açık metin), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__ALTERNATIFSTOK_PRODUCTALTERNATIVES](../tablolar/__ALTERNATIFSTOK_PRODUCTALTERNATIVES.md) | 🟧 Verim alternatif stok ↔ eski web sitesi ürün alternatifi ID eşleşmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__ALTSTOKSBLN_PRODUCTSIZEOPTNS](../tablolar/__ALTSTOKSBLN_PRODUCTSIZEOPTNS.md) | 🟧 Verim varyant şablonu (ALTSTOKSABLONU) ↔ eski web sitesi beden seçeneği ID eşleşmesi (V21 363 satır). | 363 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__AMAZONSECENEKLER](../tablolar/__AMAZONSECENEKLER.md) | 🟧 Amazon SP-API bağlantı ayarları (refresh token, client id/secret, seller id — açık metin), cari hesap kodu öneki, mağaza adı. | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__AMAZONSTOK](../tablolar/__AMAZONSTOK.md) | 🟧 Amazon'a gönderilecek stok kartları (StokKart_FID, Aktif). V21'de 98 ürün. | 98 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__BOYUT1_PRODUCTSIZEOPTIONVALUE](../tablolar/__BOYUT1_PRODUCTSIZEOPTIONVALUE.md) | 🟧 Verim varyant boyut 1 değeri ↔ eski web sitesi beden değeri ID eşleşmesi (V21 797). | 797 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__BOYUT2_PRODUCTSIZEOPTIONVALUE](../tablolar/__BOYUT2_PRODUCTSIZEOPTIONVALUE.md) | 🟧 Verim varyant boyut 2 değeri ↔ eski web sitesi seçenek değeri ID eşleşmesi (V21 2.014). | 2.014 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__CICEKSEPETIATTRIBUTES](../tablolar/__CICEKSEPETIATTRIBUTES.md) | 🟧 Çiçeksepeti ürün özellikleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__CICEKSEPETISECENEKLER](../tablolar/__CICEKSEPETISECENEKLER.md) | 🟧 Çiçeksepeti bağlantı ayarları (API key açık metin, tedarikçi ID, hesap kodu öneki). | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__CICEKSEPETISTOK](../tablolar/__CICEKSEPETISTOK.md) | 🟧 Çiçeksepeti ürün eşleştirmesi (kategori, teslimat tipi/aralığı, Çiçeksepeti kodu, onay durumu, deneme sayısı). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__EPTTSECENEKLER](../tablolar/__EPTTSECENEKLER.md) | 🟧 PTT AVM bağlantı ayarları (mağaza ID, kullanıcı, şifre açık metin, hesap kodu öneki). | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__EPTT_KATEGORI](../tablolar/__EPTT_KATEGORI.md) | 🟧 PTT AVM kategori ağacı (üst/alt kategori ID, ad) — V21 3.735 kayıt. | 3.735 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__EPTT_STOK](../tablolar/__EPTT_STOK.md) | 🟧 PTT AVM ürün bilgisi (kategori, ölçüler, desi, garanti, KDV'li/KDV'siz fiyat, mevcut, açıklamalar). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__ETICARETSECENEKLER](../tablolar/__ETICARETSECENEKLER.md) | 🟧 E-ticaret sitesi genel ayarları: site adresi/IP, FTP kullanıcı/şifre, e-posta sunucusu ve şifresi, site veritabanı bağlantısı (DataSource, | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | – | 1 |
| ✏️ | 🟧 | [__GETIRCARSISECENEKLER](../tablolar/__GETIRCARSISECENEKLER.md) | Getir Çarşı (market/pazar yeri) bağlantı ayarları — kullanıcı adı, şifre (açık metin), tekil işletme ID. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__GETIRCARSISTOK](../tablolar/__GETIRCARSISTOK.md) | Verim stok kartı ↔ Getir Çarşı ürün ID eşleştirmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__GGSECENEKLER](../tablolar/__GGSECENEKLER.md) | 🟧 GittiGidiyor bağlantı ayarları (rol, API key/secret açık metin), varsayılan kargo ayarları. GittiGidiyor 2022'de kapandı — kullanılmıyor. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_AYAR](../tablolar/__GG_AYAR.md) | 🟧 GittiGidiyor ek ayarları. Boş (platform kapalı). | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_KARGO](../tablolar/__GG_KARGO.md) | 🟧 GittiGidiyor kargo listesi. Boş. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_KATEGORI](../tablolar/__GG_KATEGORI.md) | 🟧 GittiGidiyor kategori listesi. Boş. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_STOK](../tablolar/__GG_STOK.md) | 🟧 GittiGidiyor ürün eşleştirmesi (ürün ID, kategori, listeleme gün sayısı, ücretsiz kargo, yayında). Boş. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_VARIANTS](../tablolar/__GG_VARIANTS.md) | 🟧 GittiGidiyor varyantları. Boş. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__HBRakipFiyat](../tablolar/__HBRakipFiyat.md) | 🟧 Hepsiburada'da izlenen rakiplerin fiyat geçmişi (piyasa, satış, sepet fiyatı, indirim oranı, tarih). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBRakipler](../tablolar/__HBRakipler.md) | 🟧 Hepsiburada'da izlenen rakip mağazalar (V21 63). | 63 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBSECENEKLER](../tablolar/__HBSECENEKLER.md) | 🟧 Hepsiburada bağlantı ayarları (kullanıcı, şifre açık metin, merchant ID; ayrıca test ortamı kimlikleri), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBUrunBilgisi](../tablolar/__HBUrunBilgisi.md) | 🟧 Hepsiburada fiyat takibi yapılan ürünler (ürün adresi, min/max hedef fiyat, değişim miktarı, sepet/mağaza indirimi ayarları). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBUrunFiyat](../tablolar/__HBUrunFiyat.md) | 🟧 Hepsiburada otomatik fiyat değişikliği kaydı: ürün, rakip, rakip fiyatı ve kendi fiyatı (Fiyat/OncekiFiyat). V21 75.826 satır — fiyat taki | 75.826 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBUrunRakipDurumu](../tablolar/__HBUrunRakipDurumu.md) | 🟧 Ürün başına izlenen HB rakibi ve aktiflik (V21 81). | 81 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | – | 0 |
| ✏️ | 🟧 | [__HB_ALTSTOK](../tablolar/__HB_ALTSTOK.md) | 🟧 Varyant (boyut1 × boyut2) ↔ Hepsiburada SKU ve barkod eşleştirmesi (V21 27.159, SKU %100). | 27.174 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__HB_STOK](../tablolar/__HB_STOK.md) | 🟧 Hepsiburada ürün eşleştirmesi — stok kartı ↔ HB SKU, aktiflik, en fazla alınabilir adet, kargoya veriliş süresi. Varyant SKU'ları __HB_ALT | 45.227 | 0 | 0 | 0 | 0 | 0 | 0 | 1.316 | 0 | – | 0 |
| ✏️ | 🟧 | [__IDEFIXSECENEKLER](../tablolar/__IDEFIXSECENEKLER.md) | 🟧 idefix bağlantı ayarları (vendor ID, API key/secret açık metin), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__IDEFIX_STOK](../tablolar/__IDEFIX_STOK.md) | 🟧 idefix'e gönderilecek stok kartları (StokKart_FID, Aktif). V21 241. | 241 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KATEGORI](../tablolar/__KATEGORI.md) | 🟧 Verim stok kategorisinin (STOKKATEGORI) web/POS karşılığı: başlık, SEO, gösterim sırası, Ticimax/Woo kategori ID'si, yazar kasa departman  | 209 | 10 | 16 | 22 | 9 | 1 | 1 | 20 | 0 | – | 0 |
| ✏️ | 🟧 | [__KOCTASSECENEKLER](../tablolar/__KOCTASSECENEKLER.md) | 🟧 Koçtaş pazar yeri bağlantı ayarları (API key açık metin). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__MARKA](../tablolar/__MARKA.md) | 🟧 Marka kartı (web/pazar yeri için) — Verim'deki marka özel kodunun (OZELLIST, STOKKART.Markasi_FID) web karşılığı: açıklama, SEO, görsel, T | 454 | 0 | 15 | 0 | 2 | 0 | 2 | 84 | 1 | – | 0 |
| ✏️ | 🟧 | [__MODANISASECENEKLER](../tablolar/__MODANISASECENEKLER.md) | 🟧 Modanisa bağlantı ayarları (kullanıcı, şifre açık metin, firma adı). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__MODANISA_STOK](../tablolar/__MODANISA_STOK.md) | 🟧 Modanisa ürün eşleştirmesi (marka, kategori, menşe ülke, sezon). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11SECENEKLER](../tablolar/__N11SECENEKLER.md) | 🟧 N11 bağlantı ayarları (app key/secret açık metin, kargo), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_ATTRIBUTES](../tablolar/__N11_ATTRIBUTES.md) | 🟧 N11 kategori özellik seçenekleri (AttrId, AttrOption) — V21 976. | 976 | 0 | 0 | 0 | 0 | 0 | 0 | 8.372 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_AYAR](../tablolar/__N11_AYAR.md) | 🟧 N11 ek ayarları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 377 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_BARKOD](../tablolar/__N11_BARKOD.md) | 🟧 N11'e gönderilen barkodlar (V21 19). | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 218 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_KATEGORI](../tablolar/__N11_KATEGORI.md) | 🟧 N11 kategori listesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_STOK](../tablolar/__N11_STOK.md) | 🟧 N11 ürün eşleştirmesi — iki mağaza için ayrı kolonlar (N11_Aktif/N11_Aktif_2, N11_ID/N11_ID_2, Kargo/Kargo_2, indirim değeri/tipi/tarihler | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 233 | 0 | – | 0 |
| ✏️ | 🟧 | [__ODUYOSECENEKLER](../tablolar/__ODUYOSECENEKLER.md) | 🟧 Oduyo (kargo entegratörü, muhtemelen) bağlantı ayarları (URL, kullanıcı, API key/şifre). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__PAZARAMASECENEKLER](../tablolar/__PAZARAMASECENEKLER.md) | 🟧 Pazarama bağlantı ayarları (client id/secret açık metin), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__PAZARAMA_STOK](../tablolar/__PAZARAMA_STOK.md) | 🟧 Pazarama'ya gönderilecek stok kartları (Aktif, StokKart_FID). V21 250. | 250 | 0 | 0 | 0 | 0 | 0 | 0 | 1.181 | 0 | – | 0 |
| ✏️ | 🟧 | [__PRODUCT_PRODUCTSIZE](../tablolar/__PRODUCT_PRODUCTSIZE.md) | 🟧 Eski web sitesi ürün ↔ beden (ProductId, ProductSizeId) eşleşmesi — V21 17.386. | 17.386 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEFAMERVESECENEKLER](../tablolar/__SEFAMERVESECENEKLER.md) | 🟧 Sefamerve bağlantı ayarları (merchant ID, token açık metin). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEFAMERVE_STOK](../tablolar/__SEFAMERVE_STOK.md) | 🟧 Sefamerve ürün eşleştirmesi (marka, kategori). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SENKRON](../tablolar/__SENKRON.md) | 🟧 Dosya senkron tanımları (XML, Görsel, AltStok, marka görselleri): yerel ağ klasörü → site FTP klasörü. V21 6 kayıt. | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKARTSEO](../tablolar/__STOKKARTSEO.md) | 🟧 Stok kartı SEO bilgisi (başlık, açıklama, anahtar kelimeler, meta etiketler) — __TICIMAX ve __Products okur. V21 1.721, V1 11. | 1.736 | 0 | 11 | 0 | 1 | 0 | 4 | 1 | 16 | – | 258 |
| ✏️ | 🟧 | [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) | 🟧 Stok kartının e-ticaret ek bilgileri — rozetler (hızlı kargo, aynı gün teslim, indirimli, yeni ürün…), desi/kg, stokta yoksa sat, site öze | 39.735 | 0 | 181 | 0 | 2 | 0 | 425 | 135 | 687 | – | 1.529 |
| ✏️ | 🟧 | [__STOKRESIM_PRODUCTIMAGES](../tablolar/__STOKRESIM_PRODUCTIMAGES.md) | 🟧 Verim stok resmi ↔ eski web sitesi görsel ID eşleşmesi (V21 27.438). | 27.438 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TICIMAXSECENEKLER](../tablolar/__TICIMAXSECENEKLER.md) | 🟧 Ticimax bağlantı ayarları (site, üye kodu = API anahtarı), hesap kodu öneki, 'SadeceSiparis' (yalnız sipariş çek, ürün gönderme). | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TICIMAXSTOK](../tablolar/__TICIMAXSTOK.md) | 🟧 Verim stok kartı / varyantı ↔ Ticimax (e-ticaret sitesi) ürün ve varyant ID'si eşleştirmesi. Siteye gönderilen veri __TICIMAX görünümünden | 30.759 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRRakipFiyat](../tablolar/__TRRakipFiyat.md) | 🟧 Trendyol rakip fiyat geçmişi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRRakipler](../tablolar/__TRRakipler.md) | 🟧 Trendyol'da izlenen rakip mağazalar (Platform_Id, RakipAdi) — V21 281. | 281 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRUrunBilgisi](../tablolar/__TRUrunBilgisi.md) | 🟧 Trendyol fiyat takibi yapılan ürünler (ürün adresi, min/max hedef fiyat, değişim miktarı) — V21 9. | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRUrunFiyat](../tablolar/__TRUrunFiyat.md) | 🟧 Trendyol otomatik fiyat değişikliği kaydı (ürün, rakip, fiyat, önceki fiyat). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRUrunRakipDurumu](../tablolar/__TRUrunRakipDurumu.md) | 🟧 Ürün başına izlenen Trendyol rakibi, aktiflik ve barkod (V21 320). | 320 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TYSECENEKLER](../tablolar/__TYSECENEKLER.md) | 🟧 Trendyol mağaza bağlantı ayarları (satıcı ID, API kullanıcı/şifre, varsayılan kargo, iade/sevk adresi, cari hesap kodu öneki). Diğer pazar | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__TY_ATTRIBUTE](../tablolar/__TY_ATTRIBUTE.md) | 🟧 Stok kartı başına Trendyol kategori özellikleri ve seçilen değerler (Beden, Renk, Yaş Grubu…; zorunlu/varyant/özel değer bayrakları, Verim | 142.331 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TY_BRAND](../tablolar/__TY_BRAND.md) | 🟧 Trendyol marka listesinin yerel kopyası (TYBrand_ID, ad) — V21 595.498 satır. | 595.498 | 0 | 0 | 0 | 0 | 0 | 0 | 717.726 | 0 | – | 0 |
| ✏️ | 🟧 | [__TY_KATEGORI](../tablolar/__TY_KATEGORI.md) | 🟧 Trendyol kategori ağacının yerel kopyası (ID, üst ID, ad) — V21 3.878. | 3.878 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TY_STOK](../tablolar/__TY_STOK.md) | 🟧 Trendyol'a gönderilecek ürün listesi ve eşleştirmesi — stok kartı başına başlık, Trendyol marka/kategori ID'si, kargo, aktif bayrağı. Satı | 11.550 | 0 | 0 | 0 | 0 | 0 | 2 | 2.853 | 0 | – | 0 |
| ✏️ | 🟧 | [__WOOSECENEKLER](../tablolar/__WOOSECENEKLER.md) | 🟧 WooCommerce bağlantı ayarları (site, consumer key/secret açık metin). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__WOO_STOK](../tablolar/__WOO_STOK.md) | 🟧 WooCommerce'e gönderilecek stok kartları (WooAktif, WooProductId). V21 15, V1 39. | 15 | 0 | 39 | 0 | 0 | 0 | 3 | 34 | 47 | – | 1 |
| ✏️ | 🟧 | [__WPSECENEKLER](../tablolar/__WPSECENEKLER.md) | 🟧 WhatsApp mesaj şablonu (Mesaj) — V1'de 1 kayıt. | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XML](../tablolar/__XML.md) | 🟧 XML entegrasyon tanımları: tedarikçi XML'i alma ('Al', ör. ürün çekme URL'si, süre) ya da ürün XML'i verme ('Ver', filtre ör. 'OzelKod5_FI | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XMLAlan](../tablolar/__XMLAlan.md) | 🟧 XML alanı ↔ Verim tablo.alan eşleşmesi (ör. 'UrunAdi-0' → STOKKART.ACIKLAMA, fiyat → FIYAT.BirimFiyati, resim → STOKRESIM.DosyaAdi) ve ala | 43 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XMLDisBaglanti](../tablolar/__XMLDisBaglanti.md) | 🟧 XML alanının Verim'de başka tabloya (OZELLIST, BIRIMTANIMDT) kod ile bağlanma kuralı (marka/birim çözümleme). | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XMLTablo](../tablolar/__XMLTablo.md) | 🟧 XML tanımında kullanılan Verim tabloları, anahtarları ve ana tablo eşleşme alanı (STOKKART.STOKKODU). | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XMLZorunluAlan](../tablolar/__XMLZorunluAlan.md) | 🟧 XML tanımı için zorunlu alan listesi (V21 28). | 28 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## View'lar (31)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_Fiyat_4Web](../viewler/View_Fiyat_4Web.md) | Web için fiyat listesi: FIYAT'ın tamamı UNION cariye özel fiyatlar — ikinci parça birincinin alt kümesi olduğundan UNION onu tekilleştirir;  |
| ✏️ | 🟦 | [View_STOKKART_4Web](../viewler/View_STOKKART_4Web.md) | Web için stok kartı — STOKKART alanları, CEVIRIALAN'dan İngilizce/Almanca ad ve açıklama (yoksa Türkçe), özel kod adları, stok türü (VerimSQ |
| ✏️ | 🟦 | [View_STOKRESIM_4Web](../viewler/View_STOKRESIM_4Web.md) | Web için stok resim listesi (STOKRESIM). |
| ✏️ | 🟧 | [__AKAKCE](../viewler/__AKAKCE.md) | 🟧 Akakçe ürün XML'i: kategori yolu ('A&gt;B&gt;C'), resim URL'si, HTML'i temizlenmiş açıklama, 5 fiyat seviyesi, teslim süresi; stok OZELKOD |
| ✏️ | 🟧 | [__Categories](../viewler/__Categories.md) | 🟧 Eski web sitesi kategori biçiminde STOKKATEGORI + __KATEGORI. |
| ✏️ | 🟧 | [__GETIRCARSI](../viewler/__GETIRCARSI.md) | Getir Çarşı'ya gönderilecek stok/fiyat listesi — Getir ID, NetMiktar (stok), fiyat ve piyasa fiyatı. Fiyat grubu adlarına sabit bağlı ('Geti |
| ✏️ | 🟧 | [__GG](../viewler/__GG.md) | 🟧 GittiGidiyor ürün listesi (fiyat grupları 'GGAliciOder' / 'GGUcretsizKargo'). Platform kapalı. |
| ✏️ | 🟧 | [__HB](../viewler/__HB.md) | 🟧 Hepsiburada ürün listesi: HB fiyat grubu (INNER JOIN — fiyatı olmayan ürün çıkmaz), kategori 1–3, desi, garanti, Mevcut = NetMiktar − MINS |
| ✏️ | 🟧 | [__IDEFIX](../viewler/__IDEFIX.md) | 🟧 idefix ürün listesi (fiyat grubu 'IdefixFiyati', stok NetMiktar). |
| ✏️ | 🟧 | [__MODANISA](../viewler/__MODANISA.md) | 🟧 Modanisa ürün listesi (fiyat grubu 'ModanisaFiyati', STOKNOT açıklaması). |
| ✏️ | 🟧 | [__N11](../viewler/__N11.md) | 🟧 N11 ürün listesi — iki fiyat grubu ('N11AliciOder' alıcı öder kargo, 'N11UcretsizKargo'), stok NetMiktar. |
| ✏️ | 🟧 | [__ProductAlternatives](../viewler/__ProductAlternatives.md) | 🟧 Eski web sitesi biçiminde alternatif ürünler (ALTERNATIFSTOK). |
| ✏️ | 🟧 | [__ProductCategories](../viewler/__ProductCategories.md) | 🟧 Eski web sitesi biçiminde ürün-kategori ilişkisi. |
| ✏️ | 🟧 | [__ProductImages](../viewler/__ProductImages.md) | 🟧 Eski web sitesi biçiminde ürün görselleri (STOKRESIM). |
| ✏️ | 🟧 | [__ProductMarks](../viewler/__ProductMarks.md) | 🟧 Eski web sitesi biçiminde markalar (__MARKA). |
| ✏️ | 🟧 | [__Products](../viewler/__Products.md) | 🟧 Eski web sitesi (Products şeması) biçiminde ürün listesi: WebStokKart_ID, SEO, rozetler, stok (MEVCUT − REZERVMIKAR). KDV kimliği 18→1, 8→ |
| ✏️ | 🟧 | [__ProductSizeOptions](../viewler/__ProductSizeOptions.md) | 🟧 Eski web sitesi biçiminde beden seçenekleri (varyant şablonları). |
| ✏️ | 🟧 | [__ProductSizeOptionsValues](../viewler/__ProductSizeOptionsValues.md) | 🟧 Eski web sitesi biçiminde beden seçenek değerleri. |
| ✏️ | 🟧 | [__ProductSizes](../viewler/__ProductSizes.md) | 🟧 Eski web sitesi biçiminde ürün bedenleri (__BOYUT). |
| ✏️ | 🟧 | [__ProductUnits](../viewler/__ProductUnits.md) | 🟧 Eski web sitesi biçiminde satış birimleri. |
| ✏️ | 🟧 | [__ProductUnits_FytBrmLst](../viewler/__ProductUnits_FytBrmLst.md) | 🟧 Eski web sitesi biçiminde birim listesi (BIRIMTANIM). |
| ✏️ | 🟧 | [__ProductWizardGroups](../viewler/__ProductWizardGroups.md) | 🟧 Eski web sitesi ürün sihirbazı grupları (STOKETIKETSABLON). |
| ✏️ | 🟧 | [__ProductWizardItems](../viewler/__ProductWizardItems.md) | 🟧 Eski web sitesi ürün sihirbazı öğeleri. |
| ✏️ | 🟧 | [__ProductWizardLookups](../viewler/__ProductWizardLookups.md) | 🟧 Eski web sitesi ürün sihirbazı seçenek listeleri. |
| ✏️ | 🟧 | [__ProductWizardValues](../viewler/__ProductWizardValues.md) | 🟧 Eski web sitesi ürün sihirbazı değerleri. |
| ✏️ | 🟧 | [__PZRM](../viewler/__PZRM.md) | 🟧 Pazarama ürün listesi (fiyat grubu 'PazaramaFiyati'; takım ürün stoğu bileşenlerden). |
| ✏️ | 🟧 | [__SEFAMERVE](../viewler/__SEFAMERVE.md) | 🟧 Sefamerve ürün listesi (fiyat grubu 'SefamerveFiyati'). |
| ✏️ | 🟧 | [__TICIMAX](../viewler/__TICIMAX.md) | 🟧 Ticimax'a gönderilecek ürünler (WebteYayinla=1): fiyat 'SatisFiyati1', piyasa fiyatı (yoksa satış+10), Akakçe fiyatı, SEO, rozetler. OZELK |
| ✏️ | 🟧 | [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md) | 🟧 Ticimax varyant listesi (boyut1 × boyut2, varyant barkodu, Ticimax varyant ID'si, stok, piyasa fiyatı). |
| ✏️ | 🟧 | [__TY](../viewler/__TY.md) | 🟧 Trendyol'a gönderilecek ürünler: barcode/productMainId/stockCode = stok ID'si, quantity = NetMiktar − MINSTOK, salePrice = 'TrendyolFiyati |
| ✏️ | 🟧 | [__WOO](../viewler/__WOO.md) | 🟧 WooCommerce ürün listesi (fiyat grubu 'WooFiyati', stok NetMiktar, Woo marka ID'si). |

## Stored Procedure'ler (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md) | 🟧 Bir stok kartı için Hepsiburada toplu ürün yükleme Excel satırlarını üretir (varyant başına satır, barkod, marka, desi, KDV, garanti, 5 re |
| ✏️ | 🟧 | [__PiyasaDurumAnalizi](../prosedurler/__PiyasaDurumAnalizi.md) | 🟧 Rakip fiyat analizi: HB ve Trendyol'da izlenen ürünler için en düşük/en yüksek hedef fiyat, kendi güncel fiyatı ('Hepsiburada Fiyatı' / 'T |
| ✏️ | 🟧 | [__TrendyolBarkodUret](../prosedurler/__TrendyolBarkodUret.md) | 🟧 Varyantlı stok için tüm boyut1 × boyut2 kombinasyonlarının BARKOD tablosundaki barkodlarını listeler. Şablonda yalnız boyut1 varsa (boyut2 |

## Trigger'lar (23)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__AMAZON_STOKKART_INSERT](../triggerlar/__AMAZON_STOKKART_INSERT.md) | 🟧 __AMAZONSTOK eklenince aktifse __AKTARIM'a (0, 'insert', 'AMAZON') yazar. |
| ✏️ | 🟧 | [__AMAZON_STOKKART_UPDATE](../triggerlar/__AMAZON_STOKKART_UPDATE.md) | 🟧 __AMAZONSTOK değişince __AKTARIM'a 'AMAZON' insert/update işi düşürür. |
| ✏️ | 🟧 | [__EPTT_STOK_INSERT](../triggerlar/__EPTT_STOK_INSERT.md) | 🟧 __EPTT_STOK eklenince aktifse (aktiflik UrunDurumu kolonundan okunur) __AKTARIM'a (0, 'insert', 'EPTT') yazar. |
| ✏️ | 🟧 | [__EPTT_STOK_UPDATE](../triggerlar/__EPTT_STOK_UPDATE.md) | 🟧 __EPTT_STOK değişince __AKTARIM'a 'EPTT' insert/update işi düşürür (Trendyol trigger'ı ile aynı kalıp). |
| ✏️ | 🟧 | [__GG_STOKKART_INSERT](../triggerlar/__GG_STOKKART_INSERT.md) | 🟧 __GG_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'GG') yazar (platform kapalı; ölü yol). |
| ✏️ | 🟧 | [__GG_STOKKART_UPDATE](../triggerlar/__GG_STOKKART_UPDATE.md) | 🟧 __GG_STOK değişince __AKTARIM'a GittiGidiyor işi düşürür (ölü yol). |
| ✏️ | 🟧 | [__HB_STOK_INSERT](../triggerlar/__HB_STOK_INSERT.md) | 🟧 __HB_STOK eklenince hbAktif=1 ise __AKTARIM'a (0, 'insert', 'HB') yazar. |
| ✏️ | 🟧 | [__HB_STOK_UPDATE](../triggerlar/__HB_STOK_UPDATE.md) | 🟧 Ölü trigger: yeni aktiflik değerini yanlış değişkene okuduğu için (@HB_Aktif hep NULL) hiçbir zaman kuyruğa iş düşürmez. HB'de aktif/pasif |
| ✏️ | 🟧 | [__IDEFIX_STOKKART_INSERT](../triggerlar/__IDEFIX_STOKKART_INSERT.md) | 🟧 __IDEFIX_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'IDEFIX') yazar. |
| ✏️ | 🟧 | [__IDEFIX_STOKKART_UPDATE](../triggerlar/__IDEFIX_STOKKART_UPDATE.md) | 🟧 __IDEFIX_STOK değişince __AKTARIM'a 'IDEFIX' insert/update işi düşürür. |
| ✏️ | 🟧 | [__MARKA_Delete2](../triggerlar/__MARKA_Delete2.md) | 🟧 __MARKA satırı silinince aynı OzelList_Id'li tüm satırları siler (yinelenen temizliği; tek satır varsayar). |
| ✏️ | 🟧 | [__MN_STOKKART_UPDATE](../triggerlar/__MN_STOKKART_UPDATE.md) | 🟧 __MODANISA_STOK değişince __AKTARIM'a 'MODANISA' insert/update işi düşürür. |
| ✏️ | 🟧 | [__N11_STOKKART_INSERT](../triggerlar/__N11_STOKKART_INSERT.md) | 🟧 __N11_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'n11') yazar. |
| ✏️ | 🟧 | [__N11_STOKKART_UPDATE](../triggerlar/__N11_STOKKART_UPDATE.md) | 🟧 __N11_STOK değişince __AKTARIM'a 'n11' insert/update işi düşürür. Yalnız 1. mağazanın aktifliğine (N11_Aktif) bakar; N11_Aktif_2 değişikli |
| ✏️ | 🟧 | [__NN_STOKKART_INSERT](../triggerlar/__NN_STOKKART_INSERT.md) | 🟧 __MODANISA_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'MODANISA') yazar (adı 'NN' — yazım hatası, Modanisa trigger'ı). |
| ✏️ | 🟧 | [__PZRM_STOKKART_INSERT](../triggerlar/__PZRM_STOKKART_INSERT.md) | 🟧 __PAZARAMA_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'PAZARAMA') yazar. |
| ✏️ | 🟧 | [__PZRM_STOKKART_UPDATE](../triggerlar/__PZRM_STOKKART_UPDATE.md) | 🟧 __PAZARAMA_STOK değişince __AKTARIM'a 'PAZARAMA' insert/update işi düşürür. |
| ✏️ | 🟧 | [__SM_STOKKART_INSERT](../triggerlar/__SM_STOKKART_INSERT.md) | 🟧 __SEFAMERVE_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'SFMRV') yazar. |
| ✏️ | 🟧 | [__SM_STOKKART_UPDATE](../triggerlar/__SM_STOKKART_UPDATE.md) | 🟧 __SEFAMERVE_STOK değişince __AKTARIM'a 'SFMRV' insert/update işi düşürür. |
| ✏️ | 🟧 | [__TY_STOKKART_INSERT](../triggerlar/__TY_STOKKART_INSERT.md) | 🟧 __TY_STOK eklenince Aktif=1 ise __AKTARIM'a (0, 'insert', 'TRENDYOL') yazar. |
| ✏️ | 🟧 | [__TY_STOKKART_UPDATE](../triggerlar/__TY_STOKKART_UPDATE.md) | 🟧 __TY_STOK değişince (Aktif=1 ya da 1→0): insert gönderildiyse 'update' işi ekler, hiç insert yoksa insert ekler, ikisi de gönderildiyse up |
| ✏️ | 🟧 | [__WOO_STOKKART_INSERT](../triggerlar/__WOO_STOKKART_INSERT.md) | 🟧 __WOO_STOK eklenince aktifse __AKTARIM'a 'woo' işi yazar. |
| ✏️ | 🟧 | [__WOO_STOKKART_UPDATE](../triggerlar/__WOO_STOKKART_UPDATE.md) | 🟧 __WOO_STOK değişince __AKTARIM'a 'woo' işi düşürür. Pasife alma koşulu `@WOO_Aktif = 9` yazılmış (bit 9 olamaz) → WooCommerce'te ürünü pas |
