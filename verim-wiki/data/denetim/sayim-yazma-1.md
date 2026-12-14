# Faz 2.6 — Codex denetimi

**Sonuç: 1 K (kritik), 9 Y (yüksek), 8 O (orta).**

`sayim-1` vakasındaki 15/15 başarılı kontrol, izlenen işlemler için güçlü bir kanıt. Ancak özellikle mevcut ERP kayıtlarının API üzerinden aktarılması ve silinmesinde veri bütünlüğü açıkları var. **K1, Y1–Y5 düzeltilmeden üretime açılmasını önermiyorum.**

İnceleme paylaşılan kaynak kod, SQL tanımları, reçete ve eşitlik raporu üzerinden statik olarak yapıldı. Yerel komut çalıştırma engellendi, özel GitHub depolarına erişim 404 döndü. Bu nedenle ek şema sorgusu ve çalışma zamanı testi yapamadım. Satır numaraları gönderilen kaynak metinlere göredir.

## K — Kritik

### K1. Sayım fişi silinirken yetkisiz depodaki sayımın bağı kaldırılabiliyor

**Dosya:** `StokFisKomutlari.cs:203–213, 247, 377–385`

Mal sayımı fişinde normal `DEPOSAY` bağlı kayıt engeli kaldırılmış. Silmeden sonra fişe bağlı bütün sayımlar bulunup `StokFisi_FID = NULL` yapılıyor. Bağlı sayımların deposu, sayısı ve fişle tutarlılığı denetlenmiyor.

**Senaryo:** Fiş 40 depo 1'e ait. Hatalı bir eski kayıt nedeniyle depo 3'teki sayım 8 de aynı fişe bağlı. Yalnız depo 1 yetkisi bulunan kullanıcı fiş 40'ı silince depo 3'teki sayımın da bağı kaldırılıyor. Sayım yeniden aktarılabilir hale geliyor.

Bu işlem hem yetki sınırını aşıyor hem de ikinci bir stok hareketine zemin hazırlıyor.

**Öneri:** Silmeden önce bağlı sayımları `UPDLOCK, HOLDLOCK` altında oku. Başlık deposuyla eşleşmeyen veya birden fazla sayım varsa 409 dön. Depo yetkisini ayrıca denetle. Bağ temizliğinde beklenen fiş kimliğini de `WHERE` koşuluna ekle.

## Y — Yüksek

### Y1. Sayım aktarımında ve silmede detay deposu denetlenmiyor

**Dosya:** `StokSayimKomutlari.cs:147–157, 172–176, 240–244, 265–270`

`SayimiKilitle` yalnız başlığın deposunu denetliyor. `SayimDt` modelinde `Depolar_FID` bulunmuyor. Aktarım bütün detayları başlığın deposuna yazıyor. Silme ise bütün detayları kaldırıyor.

**Senaryo:** Başlık depo 1, bir detay depo 3 ve fark −50. Depo 1 yetkili kullanıcı aktarınca depo 1'den 50 düşülür. Aynı sayımın silinmesi halinde depo 3'e ait detay da silinir.

**Öneri:** Detayları kilit altında oku, bütün satırların deposunun başlıkla aynı olduğunu doğrula. NULL veya farklı depo içeren belgeyi reddet.

### Y2. Aktarımda sayım detayları eşzamanlı değiştirilebilir

**Dosya:** `StokSayimKomutlari.cs:149–153, 172–176, 252–253`

Başlık kilitli, fakat `DEPOSAYDT` sorgusunda kilit ipucu yok. Silme yolunda aynı tablo için kullanılan `UPDLOCK, HOLDLOCK` aktarımda eksik.

**Senaryo:** API mevcut farkı −3 olarak okur. Başka bir ERP oturumu mevcut detay satırını −8 olarak değiştirir. API −3'lük fişi oluşturup sayımı aktarılmış işaretler. Sayım ile fiş farklı miktar gösterir.

`FisKilidi` yalnız aynı uygulama kilidine uyan işlemleri sıralar. ERP bu kilidi kullanmıyor.

**Öneri:** Aktarılan detay kümesini transaction sonuna kadar kilitle. Araya yeni detay eklenmesini de kapsayacak şekilde `DepoSay_FID` üzerinden aralık kilidi alındığını doğrula.

### Y3. Sayım ekleme sırasında kart silinebilir ve yetim detay oluşabilir

**Dosya:** `StokSayimKomutlari.cs:62–80, 102–119`

`STOKKART` normal `SELECT` ile okunuyor. Fiş eklemedeki kart kilidi burada yok. Reçetenin 3. bölümüne göre `DEPOSAYDT → STOKKART` yabancı anahtarı da yok.

**Senaryo:** Hareketsiz kart 9 okunur. Sayım detayı henüz eklenmeden başka oturum kartı siler. API eski kart bilgileriyle `DEPOSAYDT` ekler. Sayım başarılı döner, ancak sonradan aktarılamaz.

Normal `READ COMMITTED` altında bu yarış mümkündür. Ortak transaction altyapısının daha güçlü izolasyon uygulayıp uygulamadığı gönderilen koddan doğrulanamıyor.

**Öneri:** Kartları kimlik sırasıyla `UPDLOCK, HOLDLOCK` altında oku. Sayım satırlarının özgün sırasını ayrıca koru.

### Y4. Transfer silmede karşı satırın gerçekten doğru eş olduğu doğrulanmıyor

**Dosya:** `StokFisKomutlari.cs:216–238, 263–266`

Giriş satırının `StokFisiDT_FID` değerinin aynı fişteki herhangi bir satırı göstermesi yeterli. Aşağıdakiler denetlenmiyor:

- Her çıkışın tam bir giriş karşılığı olması.
- Bağın gerçekten çıkış satırına gitmesi.
- İki satırın aynı stok kartına ait olması.
- Çıkış ve giriş ana miktarlarının eşitliği.

**Senaryo:** Fişte stok 4 için 10 adet çıkış, stok 5 için 7 adet giriş bulunuyor. Giriş çıkışa bağlıysa mevcut koşullar iki satırı da kabul edebilir. Tek başına kalmış bir çıkış satırı da kabul edilebilir.

Çekirdek `TGR_STOKFISIDT_After_Delete`, transferlerde kart toplamlarını düzeltmiyor. Hatalı transferin silinmesi stok ve depo mutabakatını ayrıca etkileyebilir.

**Öneri:** Çıkış ve giriş satırlarını bire bir eşleştir. Kart, miktar, yön, depo ve bağlantı tutarsızlığında 409 dön.

### Y5. Transferin karşı satırı eksik doğrulanıyor, fazladan satır günlük dışında kalabilir

**Dosya:** `StokSayimKomutlari.cs:362–370`

`SELECT TOP 1` doğru fiş, bağlantı, depo ve giriş miktarını arıyor. Kart kimliği, işlem kodu, çıkış miktarı ve eşleşme sayısı denetlenmiyor.

**Senaryo:** Müşteride değiştirilmiş trigger aynı çıkış için iki giriş satırı üretiyor. API ilkini bulup başarılı döner. İkinci satır da kalıcı olur, ancak açıkça `b.Eklendi` ile kaydedilmez. Depo 10 yerine 20 artabilir.

Gönderilen baskın trigger doğru karşı satırı üretiyor. Bu bulgu değişmiş trigger'a karşı konulan korumanın eksikliğiyle ilgili.

**Öneri:** Her çıkış için tam bir doğru karşılık ve işlem sonunda toplam `2 × istek satırı` koşulunu doğrula.

### Y6. Depo mevcudu hesaplamasının eşzamanlılık güvencesi eksik

**Dosya:** `StokSayimKomutlari.cs:30–35, 62–80, 306–320`

`DepoMevcut`, `FATURADT` ve `STOKFISIDT` hareketlerini transaction sonuna kadar koruyan açık bir kilit almıyor.

**Senaryo:** Sayım iki kart içeriyor. İlk kart okunduktan sonra ERP iki kartı da etkileyen bir hareket kaydediyor. İkinci kart yeni bakiyeyle okunuyor. Aynı sayım farklı anlardaki bakiyelerden oluşuyor.

Transferde `SatirlariHazirla` kartları kilitlediği için koruma daha güçlü. Bununla birlikte kart toplamlarını güncellemeyen dış transferler ortak uygulama kilidine tabi değil.

**Öneri:** Sayımın tutarlı görüntü gereksinimini ve eksi stok engelinin eşzamanlılık garantisini ayrı doğrula. Engelli depolarda hareket aralığını koruyan SQL 2014 uyumlu kilit stratejisini uygun indekslerle sınamak gerekli.

### Y7. Mevcut ERP sayımlarında kayıtlı FARK doğrulanmadan doğrudan fişe geçiriliyor

**Dosya:** `StokSayimKomutlari.cs:145, 172–196, 241–244`

Aktarım yalnız kayıtlı `FARK`, `ANABIRIM`, fiyat ve KDV alanlarını kullanıyor. `MEVCUT`, `SAYILAN`, `SAYIMMEVCUDU`, `REFCARP` okunmuyor. Kartın güncel ana birimiyle karşılaştırma da yok.

**Senaryo:** ERP'den kalmış bir satırda mevcut 28, sayılan 25, çarpan 1, kayıtlı `FARK = 25`. API stoktan 3 düşmesi gereken belgeyle 25 giriş yapar.

Ayrıca `FARK = NULL` olan satır, başka bir geçerli satır varsa sessizce atılıyor ve bütün belge aktarılmış sayılıyor.

**Öneri:** Kayıtlı sayım değerlerinden farkın tutarlılığını doğrula. Eksik ve tutarsız satırları reddet. Sayımdan sonra gerçekleşmiş meşru hareketleri korumak için bu denetimde sayım anındaki kayıtlı mevcudu kullan.

### Y8. H4 nedeniyle sıfırlanan alış fiyatı artık sayım değerini ve stok maliyetini etkiliyor

**Dosya:** `StokSayimKomutlari.cs:69–72, 94–100, 114, 190–194, 225–247`  
**İlgili açıklama:** `StokFisKomutlari.cs:363–364`

2.5 uygulamasındaki “API `ALISFIYATI` okumaz” kararı 2.6 ile geçerliliğini kaybetmiş.

Çekirdek `TGR_STOKFISIDT_After_Delete`, H4 nedeniyle geçerli maliyetli giriş dururken `ALISFIYATI` alanını NULL yapabiliyor. Sayım ekleme bu alanı okuyor ve boş fiyatı hesaplarda sıfıra çeviriyor.

**Senaryo:** Kartın geçerli alış maliyeti 19 TL. Başka bir fiş silinince H4 nedeniyle `ALISFIYATI` NULL oluyor. Ardından +10 adetlik sayım farkı aktarılıyor. 190 TL yerine maliyet 0 yazılıyor. Trigger `AlisMiktari` değerini artırırken `DovizToplamMaliyet` artmıyor.

**Öneri:** Proje sahibinin ERP eşitliği ile maliyet güvenilirliği arasındaki kararını açıklaştır. H4 sonrasında yeni sayım ve pozitif aktarım vakası ekle. Mevcut 2.5 açıklamasını güncelle.

### Y9. Sayılan miktarın JSON'da eksik olması sıfır sayımına dönüşebilir

**Dosya:** `StokYazmaModelleri.cs:62–63`, `StokSayimKomutlari.cs:49–55, 94–96`

`Sayilan` nullable olmayan `decimal`. Doğrulama sıfırı kabul ediyor, alanın gerçekten gönderildiğini denetlemiyor.

**Senaryo:**

```json
{
  "depoId": 1,
  "satirlar": [
    { "stokId": 4, "birim": "Adet" }
  ]
}
```

JSON bağlayıcı eksik constructor parametresini varsayılan değerle dolduruyorsa mevcut 302 olan kart için −302 fark oluşur. Aktarım sonucunda depo bakiyesi sıfırlanır.

Bu bulgu JSON yapılandırmasına bağlıdır. Ortak serileştirme ayarları gönderilmediği için çalışma zamanındaki kabul durumu kesinleştirilemedi.

**Öneri:** `decimal?` ve açık zorunluluk denetimi veya zorunlu JSON alanı kullan. Eksik alan 400, açıkça gönderilen `0` başarılı olmalı.

## O — Orta

| No | Dosya:satır | Bulgu ve somut senaryo |
|---|---|---|
| O1 | `StokSayimKomutlari.cs:151–153, 171, 253` | **Yetim fiş bağı otomatik kabul ediliyor.** `StokFisi_FID = 36`, ancak fiş silinmişse `FisVar = 0` olur ve yeniden aktarım eski bağı koşulsuz değiştirir. E5 kaynaklı eski kayıtlar için makul bir tercih olabilir. Reçetedeki `IS NULL` kuralından bu sapma açıkça karara bağlanmalı ve sınanmalı. |
| O2 | `StokSayimKomutlari.cs:69–76, 180–185` | **Pasif kart kabul ediliyor.** Pasif kartla sayım açılıp farkı stoğa aktarılabilir. Transfer aynı kartı `StokFisKomutlari.cs:404` üzerinden reddediyor. Sayımda pasif kart desteği bilinçli bir karar mı, belirlenmeli. |
| O3 | `StokSayimKomutlari.cs:30–35, 56–57, 197–198, 299–320` | **Belge tarihi mevcut hesabını değiştirmiyor.** 10 Aralık'ta bakiye 5, 14 Aralık'ta +100 giriş varsa 10 Aralık tarihli 20 adet transfer engelli depoda kabul edilebilir. Sayımda da ileri tarihli hareketler dahil olur. Programın tarihli davranışı ayrıca izlenmeli. |
| O4 | `StokSayimKomutlari.cs:96–115, 190–196` | **Değerlerde büyüklük denetimi yetersiz.** 900 milyon adet × 10.000 TL = 9 trilyon TL. Miktar denetimi geçer. `DECIMAL(18,6)` kapasiteli bir hedefte taşma oluşur. Sayım değerleri ve başlık toplamları gerçek kolon hassasiyetine göre INSERT öncesinde sınırlandırılmalı. |
| O5 | `StokSayimKomutlari.cs:134–141`, `StokFisKomutlari.cs:416–423` | **Birim seçiminde belirsizlik.** Aynı kartta `KUTU` adına sahip 10 ve 12 çarpanlı iki eski satır varsa `TOP 1` küçük kimlikliyi seçer. Ayrıca `CARPAN` kullanılıyor, `BOLEN` etkisi doğrulanmıyor. 5 kutu 50 veya 60 adet olabilir. Belirsiz tanımı reddet. |
| O6 | `StokFisKomutlari.cs:226–227, 265–266` | **Mal sayımı fişinin miktar yönü denetlenmiyor.** `MIKTARI = −3`, `GIRENMIKTAR = 10`, `CIKANMIKTAR = 3` olan bozuk satır mevcut koşulları geçebilir. Silme trigger'ı her iki kart toplamından da düşer. İşaret, tek yön ve ana miktar eşitliği aranmalı. |
| O7 | `StokFisKomutlari.cs:259–260` | **Başlıksız dış bağlantı denetimden kaçabilir.** `x.StokFisi_FID <> @id` koşulu NULL'da doğru olmaz. Şema NULL'a izin veriyorsa başka bir başlıksız satır transfer çıkışını gösterdiğinde çekirdek silme trigger'ı o satırı da silebilir. NULL kabulü katalogdan doğrulanmalı ve koşul kapsayıcı yapılmalı. |
| O8 | `StokSayimKomutlari.cs:165–166, 192–194, 250–255`, `StokFisKomutlari.cs:387–391` | **Maliyet görünürlüğü ayrıca değerlendirilmemiş.** `ST_MalSayimiEkleme` yetkisi bulunan, `MaliyetIzleme` bulunmayan kullanıcı aktarım yanıtından alış fiyatını ve maliyet tutarını öğrenebilir. Silme yanıtında da fiyat dönüyor. Yazma yetkisinin maliyet görüntülemeyi kapsayıp kapsamadığı belirlenmeli. |

## Hesaplama ve ERP karşılaştırması

İzlenen örneklerde miktar ve işaret hesapları doğru görünüyor.

| Kontrol | Beklenen | Kod | Sonuç |
|---|---|---|---|
| Mevcut | Depo bazında giriş − çıkış | `StokSayimKomutlari.cs:30–35` | ✅ İzlenen örnek |
| Sayım ana miktarı | Sayılan × çarpan | `:94` | ✅ |
| Fark | Sayım ana miktarı − mevcut | `:95` | ✅ |
| Negatif fark | −2 → `CIKANMIKTAR = 2`, `MIKTARI = −2` | `:225–244` | ✅ |
| Pozitif fark | +2 → `GIRENMIKTAR = 2` | `:225–244` | ✅ |
| Sayım `GC_Tipi` | Her iki yönde 1 | `:213, 238` | ✅ |
| `ToplamMiktar` | −2 + 2 = 0 | `:218` | ✅ |
| `ToplamReferansMiktar` | 2 + 2 = 4 | `:218` | ✅ |
| Transfer | 1 KUTU × 10 = 10 ana birim | `:337, 351, 357` | ✅ |
| Transfer girişi | Trigger üretir | `:363–369` | ✅ Temel davranış |
| Transfer kart toplamı | Değişmez | Çekirdek `After_Insert` / `After_Delete` | ✅ |
| Transfer silme | İki detay, iki arşiv satırı | `sayim-1`, adım 14 | ✅ |

### Değer alanları

`StokSayimKomutlari.cs:96–128` içindeki iz örneği kendi içinde doğru:

- `MEVCUTEDERI = 302 × 19 = 5.738`
- `SAYIMEDERI = 300 × 19 = 5.700`
- Satır `SATISEDERI = 300 × 300 = 90.000`
- Başlık `SATISEDERI = 5.700`

Sonuncusu ekonomik açıdan tutarsız görünse de izde program böyle yazmış. ERP eşitliği kapsamında değişiklik önermiyorum.

Bununla birlikte negatif fiyatlı farkın ve pozitif fiyatsız farkın aynı vakada doğrulanması, **pozitif fiyatlı sayım girişinin maliyet hesabını** kanıtlamıyor. Kesirli fiyatlarda `decimal.Round(..., 6)` varsayılan yuvarlaması ile `R2` fonksiyonunun `AwayFromZero` davranışı da ayrıca sınanmalı.

## Yetki denetimi

| İşlem | Kodda aranan yetki | Değerlendirme |
|---|---|---|
| Sayım ekleme | `ST_MalSayimiEkleme` | Varsayılan karar, ayrı sayım yetkisi doğrulanmamış |
| Sayım aktarma | `ST_MalSayimiEkleme` | Fiş ekleme ile tutarlı |
| Sayım silme | `ST_MalSayimiSilme` | Kod mevcut |
| Sayım fişi silme | `ST_MalSayimiSilme` | Kod mevcut |
| Transfer ekleme | `ST_DepoTransferiEkleme` | Her iki depo denetleniyor |
| Transfer silme | `ST_DepoTransferiSilme` | Her iki depo denetleniyor |
| Sayım detaylarının deposu | — | ❌ Y1 |
| Bağı kaldırılan sayımın deposu | — | ❌ K1 |

Yetki kodlarının oluşturulmasında açık bir yazım hatası görmedim. Gerçek `KULLANICIYETKI` kayıtları ve `Yetki.Var` uygulaması sunulmadığından yetki kodlarının ERP ekranındaki karşılıkları ayrıca doğrulanmalı.

## Eşzamanlılık değerlendirmesi

Olumlu bulgular:

- Sayım ekleme, aktarma, silme ve transfer ortak `STOKFISI:YAZMA` kilidini kullanıyor.
- Sayım aktarımında başlık `UPDLOCK, HOLDLOCK` altında.
- Aynı sayımın iki API isteğiyle eşzamanlı aktarılmasına karşı temel koruma mevcut.
- Transferde kartlar kimlik sırasıyla kilitleniyor.
- Aynı kartın transferde birden fazla satırda bulunması halinde eksi stok kontrolü toplam ana miktar üzerinden yapılıyor.
- Satırlar tek tek ekleniyor. Çekirdek ve yerel trigger'ların tek satır varsayımı korunmuş.

**Kalan sınır:** Masaüstü ERP, fişi oluşturduktan sonra başka oturumda sayım bağını yazıyor. API başlık kilidi almış olsa bile ERP'nin önceden açtığı bağımsız ikinci fişi her durumda önleyemez. E6'nın API içindeki çözümü ERP ile eşzamanlı kullanımın tamamını kapsamaz.

## Programdan farklar

| Konu | Değerlendirme |
|---|---|
| Sayım fişi silinince bağın NULL yapılması | ✅ Proje sahibi kararı, E5 |
| Aktarılmış sayımın ikinci kez aktarılmasının reddi | ✅ E6 |
| Bağlı fişi duran sayımın silinememesi | ✅ |
| Sayımda açık birim zorunluluğu | ✅ |
| Başlık ve detayların tek transaction'da yazılması | ✅ |
| Depo bazlı eksi stok engeli | ✅ Karar uygulanmış, ret vakası eksik |
| Eski yetim fiş bağının üzerine yazılması | ⚠️ O1 |
| Farksız satırların atlanması, tamamen farksız belgenin reddi | ⚠️ ERP davranışı izlenmemiş |
| Karta özel birimde alış fiyatının çarpanla hesaplanması | ⚠️ Kod yorumunda da izlenmediği belirtilmiş |

Transfer silmede görülen dört `DEGISENSATIR` kaydını hata olarak sınıflandırmıyorum. `sayim-1` raporunda ERP ile API aynı sonucu üretmiş.

Yerel `__STOKFISIDT_INSERT` trigger'ının üretim ve sair giriş dalları bu iki işlem kodunda çalışmıyor. Başlık tarihini satır tarihine çekme davranışı, API'nin aynı tarihi vermesiyle uyumlu.

## Test boşlukları

**Kaynak:** `config/esitlik_vakalari/sayim.yaml:16–97`

Mevcut vaka 6 başarılı işlem ve 9 ret isteğini kapsıyor. Başarılı işlemlerde tekrar güvenliği ve günlük eşitliği de doğrulanmış. Aşağıdaki ek vakaları öneriyorum.

| Öncelik | Vaka | Beklenen |
|---|---|---|
| K | Başka depodaki sayımın aynı fişe bağlı olması | 409 veya 403, hiçbir bağ değişmez |
| K | Tek fişe bağlı iki sayım | 409 |
| Y | Başlık ve detay deposu farklı sayım aktarımı/silmesi | Ret |
| Y | İki farklı tekrar anahtarıyla eşzamanlı aktarım | Bir 201, bir 409, tek fiş |
| Y | Aktarım sırasında detay değiştirme | Bekleme veya kontrollü ret |
| Y | Sayım oluşturulurken kart silme | Yetim detay oluşmaz |
| Y | Eksik `sayilan` ve açıkça `sayilan: 0` | Sırasıyla 400 ve 201 |
| Y | Eksik, çift veya yanlış kartlı transfer karşı satırı | 409, tam geri alma |
| Y | Engelli depoda mevcut 10, iki satır 6 + 5 | 409 |
| Y | İzinli depoda aynı transfer | 201 |
| Y | Yalnız çıkan veya yalnız giren depo yetkisi | Ekleme ve silmede 403 |
| Y | Aktarım yetkisi olmayan kullanıcı | 403 |
| Y | Sayım fişi ve transfer fişi silme yetkisi olmayan kullanıcı | 403 |
| Y | H4 sonrası fiyatlı kartın yeniden sayılması | ERP, API ve maliyet etkisi karşılaştırılır |
| O | KUTU ile sayım, fiyatlı pozitif fark | Ana miktar, fiyat ve maliyet eşitliği |
| O | Farksız ve karışık farksız sayım | ERP davranışı belirlenir |
| O | Fiş sil → aynı sayımı yeniden aktar | Yeni tek fiş, doğru bağ |
| O | Önceden silinmiş eski ERP fişine bağlı sayım | O1 kararı doğrulanır |
| O | Çok satırlı transfer ve aynı stoktan iki satır | Her çıkışa tek giriş |
| O | Geçmiş tarih, ileri tarihli hareket, kesirli fiyat | Tarih ve yuvarlama kuralı belirlenir |
| O | 2.5 `fisduzen` regresyonu | Sair fiş davranışı korunur, transfer PUT reddedilir |

Son maddede eski `fisduzen` vakasının transfer **DELETE 400** beklentisi 2.6 ile artık geçerli olmayacaktır. Vaka yeni kapsama göre güncellenmeli.

## Son karar

**Reçeteye uyum:** İzlenen olağan işlemlerde başarılı.

**Üretime hazırlık:** Koşullu. Özellikle K1 ve Y1–Y5, eski veya tutarsız ERP belgelerinin güvenli işlenmesi açısından giderilmeli. Ardından bağlı kayıt retleri, eşzamanlı aktarım ve eksi stok engeli ayrı eşitlik vakalarıyla kanıtlanmalı.

**En önemli yeni bulgu:** 2.5'te raporlama açısından etkisiz kabul edilen H4, 2.6 ile artık yeni stok hareketlerinin maliyetine doğrudan taşınıyor. Bu kararın yeniden değerlendirilmesi gerekiyor.