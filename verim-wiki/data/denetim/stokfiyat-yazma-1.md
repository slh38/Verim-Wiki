**Kritik (K) bulgu yok.**

### Y — Yüksek

- **Y1 — Fiyat yetkisi eksik olabilir.** `StokYazmaUclari.cs:39–40` yalnız `StokDegistirme` arıyor. ERP'de ayrı `StokFiyatIsleme` kodu mevcut (reçete §2). Kart değiştirme yetkisi açık, fiyat yetkisi kapalı kullanıcıyla doğrulanmalı. İz, yetkinin zorunlu olduğunu tek başına kanıtlamıyor.
- **Y2 — Barkod tekilliği trigger sonrasında bozulabilir.** `StokYazmaKomutlari.cs:331–344`. Mevcut `ABC<TAB>123` satırı varken `ABC` eklenirse tekrar denetimi geçer. Çekirdek `TRG_BARKOD_After_Insert_Update` eski satırı da `ABC` yapar. İki kart aynı barkodu taşır. ERP'de de mevcut hata.

### O — Orta

- **O1 — Ana birim kimliği yanlış seçilebilir.** `253–255, 296–300`. `Birimi` kartın `BIRIMA` alanından, `BirimTanimDT_FID` ise çarpanı 1 olan ilk satırdan geliyor. Birim adları eşleştirilmiyor. Birden fazla uygun satır varsa metin ve kimlik farklı birimleri gösterebilir.
- **O2 — Güncelleme yanıtında yanlış KDV ve fiyat türü.** `265, 286–292`. Mevcut satırın `KdvDurumKodu` ve `FiyatTurKodu` korunuyor fakat yanıt gruptaki değerleri bildiriyor. Grup sonradan değişmişse yanıt veritabanıyla uyuşmaz.
- **O3 — Şema bağımlılığı eksik.** `65`. Çekirdek `TGR_FIYAT_After_Update`, `TAKIMURUN` tablosunu da güncelliyor. `StokFiyatYaz` bağımlılıklarında bu tablo yok.
- **O4 — Görünür ASCII kuralı tam uygulanmıyor.** `317–320, 416`. `Trim()` doğrulamadan önce çalıştığı için başında veya sonunda sekme, satır sonu ya da boşluk bulunan barkod kırpılarak kabul ediliyor.

### Vakanın kapsamadığı yollar

- **O5 —** `252–300`: Dövizli ve pasif kart, cari özel fiyatın korunması, çoklu genel fiyatın 409 dönmesi, farklı birimli mevcut fiyat, NULL fiyatın güncellenmesi. Son durumda çekirdek trigger'ın `<> NULL` karşılaştırması nedeniyle `FIYAT_UPT` oluşmaz.
- **O6 —** `321–344, 352–374`: Eşzamanlı barkod ekleme, harf büyüklüğü, sondaki boşluk, karta özel birim, kartta görünen barkodun ve son barkodun silinmesi. Mevcut koşu yalnız kart barkodunun değişmediği silmeyi sınamış.

**Ek değerlendirme:** `Turkish_CI_AS` altında SQL eşitlik denetimi sondaki normal boşlukları yok sayar. `ToUpperInvariant()` Türkçe `i/I` için gereksiz ortak kilit oluşturur. Buradan tekillik ihlali veya kesin kilit döngüsü çıkmıyor. `SILINEN` kolonları ve kalan barkod seçimi reçeteyle uyumlu. Dövizli ve pasif kartlarda ERP davranışı kanıtlanmadığından kesin hata sayılmadı.

Denetim sağlanan kod, SQL tanımları ve eşitlik raporu üzerinden yapıldı. Yeni koşu çalıştırılmadı.