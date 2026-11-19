# Yemek platformları (Yemeksepeti, Trendyol Yemek, Getir Yemek)

> Durum: ✏️ taslak · Köken: tamamı 🟧 yerel geliştirme (`__`).
> **İncelenen 6 veritabanının hiçbirinde yemek platformu tablolarında veri yok.** Yapı hazırlanmış, incelenen müşterilerde kullanılmıyor (ya da başka bir yerde tutuluyor). Bu sayfa şemadan ve GeraPOSWeb kodundan çıkarıldı.

## Veritabanındaki yapı (her kanal için aynı kalıp)

| Kanal | Ayar tablosu | Ürün eşleştirme | Opsiyon eşleştirme | Eşleştirme ekranı view'ı |
|---|---|---|---|---|
| Yemeksepeti (v1) | `__YEMEKSEPETISECENEKLER` | `__YEMEKSEPETISTOKKART` | `__YEMEKSEPETIOZELLIK` | `__View_YEMEKSEPETISTOKKART`, `__YEMEKSEPETIOZELLIKALTOZELLIK` |
| Yemeksepeti v2 (Delivery Hero) | `__YEMEKSEPETIV2SECENEKLER` | ↑ aynı | ↑ aynı | ↑ aynı |
| Trendyol Yemek | `__TYYEMEKSECENEKLER` | `__TYYEMEKSTOK` | – | `__TYYEMEK` |
| Getir Yemek | `__GETIRSECENEKLER` | `__GETIRSTOK` | `__GETIROZELLIK` | `__GETIR`, `__GETIRALTOZELLIK` |

```mermaid
graph LR
  SK[STOKKART] --- E1["__YEMEKSEPETISTOKKART / __TYYEMEKSTOK / __GETIRSTOK<br/>(Verim stok ↔ platform ürün ID)"]
  OPS["__STOKFATURASABLONU<br/>(restoran ürün opsiyonu)"] --- E2["__YEMEKSEPETIOZELLIK / __GETIROZELLIK<br/>(opsiyon ↔ platform option ID)"]
  AY["__*SECENEKLER<br/>(API kimlik bilgileri)"] -.-> S[Dış entegrasyon servisi]
  S --> E1 & E2
```

- **Ürün opsiyonları** restoran modülündeki opsiyon yapısına (`__STOKFATURASABLONU` / `__FATURASTOKDETAYSABLONDT`) bağlanır. Platformdan gelen "soğansız" gibi seçimler bu eşleştirmeyle restoran opsiyonuna çevrilir.
- **Veritabanı içinde bu tablolara yazan hiçbir SP/trigger yok.** Eşleştirmeleri ve siparişleri dış bir uygulama/servis yönetiyor olmalı (masaüstü GeraPOS ya da ayrı entegrasyon servisi).
- **Otomatik tetik yok:** Pazar yerlerinden farklı olarak yemek kanalları `__STOKKART_Update` / `__AKTARIM` kuyruğunda yer almıyor. Menü/fiyat değişiklikleri platforma otomatik gitmiyor.
- Getir Yemek ayarında `CariHesapKoduBaslangic` var: platform siparişlerinin müşterileri için **cari kart açılıyor** olmalı (kod öneki).

## GeraPOSWeb'deki Yemeksepeti sipariş ucu

`OrderController` (Delivery Hero "POS plugin" API'si biçiminde):

| Uç | Durum |
|---|---|
| `POST order/{remoteId}` | Platformdan gelen siparişi alır. Bearer JWT'yi koda gömülü bir anahtarla doğrular, `service = middleware` claim'i ister. Siparişi **19 tabloya** yazar: `ORDER`, `CUSTOMER`, `COMMENTS`, `DELIVERY`, `DELIVERYADDRESS`, `PAYMENT`, `PRICE`, `PRODUCTS`, `SELECTEDTOPPINGS`, `VARIATION`, `DISCOUNTS`, `DELIVERYFEES`, `CALLBACKURLS`, `PLATFORMRESTAURANT`, `LOCALINFO`, `PICKUP`, `SPONSORSHIPS`, `CUSTOMERFLAG`, `EXTRAPARAMETERS`. `remoteOrderId` olarak yeni bir GUID döner. |
| `PUT remoteId/{id}/remoteOrder/{id}/posOrderStatus` | **Boş** — hiçbir şey yapmadan OK döner |
| `GET menuimport/{remoteId}` | **Boş** — hiçbir şey yapmadan OK döner |

**Sorunlar:**

1. **Hedef tablolar incelenen veritabanlarında yok.** Bu 19 tablo hiçbir Verim_N'de bulunmuyor, yani uç bu müşterilerde çalışmaz (EF hata verir).
2. **Sipariş Verim belgesine dönüşmüyor.** Gelen sipariş FATURA/adisyon/SIPARIS'e çevrilmiyor; mutfağa ve kasaya düşmesi için ayrı bir adım gerekiyor ama kodda yok.
3. **Firma veritabanı belirsiz.** Uçta `[Authorize]` yok, kullanıcı kimliği oluşmuyor. Bu durumda `AppVerimContext` hangi firma veritabanına bağlanacağını bulamaz.
4. **Kimlik bilgileri açıkta.** JWT doğrulama anahtarı koda gömülü. Kanal ayar tablolarındaki şifre ve secret'lar da açık metin.

Sonuç: Yemeksepeti entegrasyonu GeraPOSWeb'de **yarım kalmış bir prototip**.

## Yeni API için öneri

- Yemek platformlarını **pazar yeri adaptörüyle aynı arayüzde** (`IOrderChannel`) ele alın: sipariş alma (webhook), durum bildirme, menü/fiyat/stok gönderme.
- Gelen siparişi doğrudan **restoran adisyonuna** (açık satış faturası, paket servis masası) çevirin. Platform sipariş numarası ve kaynak kanalı açık alanlarda tutulmalı.
- Opsiyon eşleştirmesi için mevcut `__*OZELLIK` tabloları kullanılabilir.
- Kimlik bilgileri secret store'a taşınmalı.

## Açık sorular

- [ ] Hangi müşteriler bu yemek platformlarını kullanıyor? Eşleştirme/sipariş verisi başka bir veritabanında mı tutuluyor?
- [ ] Platform siparişlerini bugün Verim'e kim aktarıyor (masaüstü GeraPOS mu, elle giriş mi)?
- [ ] `ORDER`, `CUSTOMER`… tablolarının oluşturma scripti var mı (bir müşteride kurulu mu)?
