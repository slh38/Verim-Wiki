# Modül: Yemek Platformları (Yemeksepeti, Trendyol Yemek, Getir)

!!! info "Modül özeti"
    🟧 Yemeksepeti (v1/v2), Trendyol Yemek ve Getir Yemek için ayar, ürün ve opsiyon eşleştirme tabloları. **İncelenen müşterilerin hiçbirinde veri yok;** veritabanında bu tablolara yazan kod da yok (dış servis). GeraPOSWeb'deki Yemeksepeti sipariş ucu yarım kalmış bir prototip.
    Ayrıntı: **[Yemek platformları](../../../akislar/yemek.md)**.


## Tablolar (9)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟧 | [__GETIROZELLIK](../tablolar/__GETIROZELLIK.md) | Restoran ürün opsiyonu ↔ Getir Yemek option ID eşleştirmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__GETIRSECENEKLER](../tablolar/__GETIRSECENEKLER.md) | Getir Yemek ayarları — aktif, uygulama ve restoran gizli anahtarları (açık metin), yeni müşteri carilerinin hesap kodu öneki. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__GETIRSTOK](../tablolar/__GETIRSTOK.md) | Getir Yemek menü ürünleri ve Verim stok eşleştirmesi (Getir ürün ID, ad, açıklama, onay durumu, fiyat). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TYYEMEKSECENEKLER](../tablolar/__TYYEMEKSECENEKLER.md) | Trendyol Yemek ayarları — satıcı ID, API key, API secret (açık metin), teslim süresi (dk). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TYYEMEKSTOK](../tablolar/__TYYEMEKSTOK.md) | Verim stok kartı ↔ Trendyol Yemek ürünü eşleştirmesi (ürün ID, restoran ID). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YEMEKSEPETIOZELLIK](../tablolar/__YEMEKSEPETIOZELLIK.md) | Restoran ürün opsiyonu (__STOKFATURASABLONU) ↔ Yemeksepeti 'option' ID eşleştirmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YEMEKSEPETISECENEKLER](../tablolar/__YEMEKSEPETISECENEKLER.md) | Yemeksepeti (eski entegrasyon, v1) bağlantı ayarları — kullanıcı adı, şifre, katalog adı, kategori ID. Şifre açık metin. İncelenen DB'lerde  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YEMEKSEPETISTOKKART](../tablolar/__YEMEKSEPETISTOKKART.md) | Verim stok kartı ↔ Yemeksepeti menü ürünü eşleştirmesi (Yemeksepeti ürün ID'si ve adı). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YEMEKSEPETIV2SECENEKLER](../tablolar/__YEMEKSEPETIV2SECENEKLER.md) | Yemeksepeti v2 (Delivery Hero POS entegrasyonu) ayarları — kullanıcı adı, şifre, RemoteId (restoran ID'si), Secret, ChainCode. Kimlik bilgil | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## View'lar (5)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__GETIR](../viewler/__GETIR.md) | Eşleştirme ekranı — tüm stoklar ve varsa Getir Yemek ürünü (ID, ad, açıklama, onay, fiyat). |
| ✏️ | 🟧 | [__GETIRALTOZELLIK](../viewler/__GETIRALTOZELLIK.md) | Eşleştirme ekranı — ürün opsiyonları ve varsa Getir option ID'si. |
| ✏️ | 🟧 | [__TYYEMEK](../viewler/__TYYEMEK.md) | Eşleştirme ekranı — tüm stoklar ve varsa Trendyol Yemek ürün/restoran ID'si. |
| ✏️ | 🟧 | [__View_YEMEKSEPETISTOKKART](../viewler/__View_YEMEKSEPETISTOKKART.md) | Eşleştirme ekranı — tüm stoklar ve varsa Yemeksepeti ürün ID'si. |
| ✏️ | 🟧 | [__YEMEKSEPETIOZELLIKALTOZELLIK](../viewler/__YEMEKSEPETIOZELLIKALTOZELLIK.md) | Eşleştirme ekranı — ürün opsiyonları (__STOKFATURASABLONU + seçenek adı) ve varsa Yemeksepeti option ID'si. |
