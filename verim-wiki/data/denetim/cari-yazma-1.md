## Bağımsız denetim sonucu

**K: 0 kritik · Y: 6 yüksek · O: 8 orta**

`cariyasam-2` başarılı. Ancak hareketli kart düzenleme, bağlı kayıtları olan kart silme ve eşzamanlı işlemler açısından eşitlik henüz kanıtlanmamış.

Satır numaraları ekli dosyalara göredir. `Komutlar` = `CariYazmaKomutlari.cs`, `Politika` = `GunlukVeriPolitikasi.cs`.

| No | Kod / satır | Bulgu ve öneri |
|---|---|---|
| **Y1** | Komutlar 149–174 | **FK'siz hareket ekleme yarışı.** Engel sorgularından sonra `CEKKART`, `TAKSITPLANI` vb. kayıt eklenebilir. Kart silinir, hareket yetim kalabilir. Bağ denetimlerinde uygun indekslerle `HOLDLOCK` uygulanmalı, diğer yazıcılarla eşzamanlılık sınanmalı. |
| **Y2** | Komutlar 33–51, 150–161 | **Silme engel listesinin tamlığı kanıtlanmamış.** Reçetedeki 82 tablonun 14'ü engel listesinde. Kalanlar hareket, bağımlı kayıt, arşiv ve ilgisiz kullanım olarak sınıflandırılmalı. Ayrıca `COL_LENGTH` sonucu NULL olduğunda kontrol sessizce atlanıyor. |
| **Y3** | Komutlar 110–136, `TGR_CARIKART_After_Update` 43–48 | **Masraf carisinde mali veri değişebilir.** `MASRAFCARILERI=0` ve bakiye toplamı sıfırdan farklıysa yalnız telefon düzenlemek bile `BORC/ALACAK` alanlarını NULL yapabilir. Çekirdek trigger davranışı ve K13 kapsamında kabul edilmiş risk. Ayrı eşitlik vakası gerekli. |
| **Y4** | Komutlar 85–89, 117–121, 201–208 | **VNO denetimi eşzamanlılığa açık.** Kod kilidi POST'ları sıralıyor ancak PATCH aynı kilidi almıyor. İki kart aynı VNO'ya uyarısız geçebilir. POST/PATCH ortak VNO kilidi ve kilit sırası belirlenmeli. |
| **Y5** | `esitlik.py` 110–118, 352–374 | **Gizli alanın açık yazılması testi düşürmüyor.** `_gesit` özet biçimi görmezse normal eşitliğe dönüyor. Günlüğe açık VNO veya telefon yazılsa bile test geçebilir. Gizli kolonlarda NULL dışındaki değerler için özet biçimi zorunlu olmalı. |
| **Y6** | `esitlik.py` 340–395, Komutlar 134–140 | **Günlük tamlığı eksik doğrulanıyor.** Ters kontrol satır kimliğini denetliyor, değişen izinli kolonların tamamını aramıyor. Beklenen ve görülen tablolar dışındaki SP/trigger etkileri de B kontrolünden kaçıyor. Kolon bazlı karşılaştırma ve açık yan etki politikası gerekli. |
| **O1** | Komutlar 29–32, 35–50 | `FN$CariHesapExtresi` için yorumdaki “ek süzgeçler” ekli tanımda yok. Yedi dalın tamamı yalnız `CariKart_FID=@cariid` koşulunu kullanıyor. Yorum düzeltilmeli. |
| **O2** | Komutlar 166–176 | `FIYAT`, `ADRES`, `SEVKADRES` sayımları ile silme arasında kayıtlar değişebilir. Yanıttaki silinen adetleri yanlış olabilir. Sayımlar işlem sonuna kadar korunmalı. |
| **O3** | Komutlar 105, 184–193, `CariYazmaModelleri.cs` 18–22 | PATCH sürümü zorunlu ilan edilmiş ancak ortak yardımcı NULL sürümde karşılaştırmayı atlıyor. JSON bağlama ayarlarına bağlı olarak atlatılabilir. PATCH'te açık zorunluluk kontrolü ve eksik/NULL sürüm testi eklenmeli. |
| **O4** | Komutlar 110–136 | Değeri değişmeyen alanlar da UPDATE'e giriyor. Gereksiz `SatirVerNo` artışı, trigger çalışması ve özellikle masraf carisinde yan etki doğabilir. Gerçek değişiklikler ayrıştırılmalı. |
| **O5** | `Hatalar.cs` 33–39, Komutlar 201–208 | `uyarilariKabulEt` yalnız kodu doğruluyor. İlk istekte peşinen kabul mümkün. Kabul belirli VNO veya çakışan karta bağlı değil. K12 gerçek kullanıcı teyidi gerektiriyorsa onay bağlamı güçlendirilmeli. |
| **O6** | Politika 20–21, 32–35 | Anahtarsız, 48 bitlik SHA-256 özeti düşük çeşitlilikteki VNO/telefon değerleri için tahmine açık. `HESAPKODU` ayrıca açık tutuluyor. Anahtarlı HMAC ve hesap kodu veri sınıflandırması değerlendirilmeli. |
| **O7** | `esitlik.py` 195–212, 352–374, 508–513 | Eşitsizlik halinde rapora ham veritabanı değerleri basılıyor. Gizli alanlar başarısız test raporunda açığa çıkabilir. Rapor üretiminde de maskeleme uygulanmalı. |
| **O8** | `cariyasam.yaml` 52–56, 75–78, `esitlik.py` 320–326, 446 | Ret testleri HTTP durumuyla yetiniyor. Yanlış nedenle dönen 409 da geçer. `uyarilar[].kod`, hareket engelinin nedeni ve hata günlüğündeki gerçek durum doğrulanmalı. |

### Doğrulanan uyumlar

| Konu | Sonuç |
|---|---|
| C1 ekleme | Tür izin listesi, TL, Aktif, kod benzersizliği ve `TABLODEGKISI` reçeteyle uyumlu. |
| C4 SP çağrısı | Komutlar 139–140 doğru. Ünvan değişince SP aynı transaction içinde çağrılıyor. SP'nin 12 tablosu eksiksiz listelenmiş. |
| Masraf tipinden çıkış | PATCH `IslemKodu` değiştirmediğinden bakım SP'sinin bu geçişi mevcut uçtan tetiklenmez. |
| `WebCarisi` | PATCH bu kolonu değiştirmiyor. `DurumKodu=Pasif` tek başına `WEBAKTIFPASIF` kaydı oluşturmaz. |
| C5 hareket denetimi | Reçetedeki bütün NO ACTION FK'ler, programın üç doğrudan kontrolü ve ekstre fonksiyonunun yedi kaynağı mevcut. |
| C5 silme | `SILINEN`, trigger kaynaklı `rpr_DELETEDRECORDS`, fiyat/adres silinmesi ve sevk adresi cascade davranışı uyumlu. |
| K12 | 409, `uyarilar` dizisi ve kabul kodu mekanizması yapısal olarak doğru. |
| Özet algoritması | C# ve Python tarafında UTF-8, sondan kırpma, SHA-256 ve ilk 12 küçük onaltılık hane uyumlu. |

### Öncelikli ek eşitlik vakaları

| Vaka | Doğrulanacak davranış |
|---|---|
| `carihareket` | Hareketli kartta ünvan değişikliği, SP'nin güncellediği kopyalar, trigger toplamları ve son sürüm. |
| `carimasraf` | Bakiyeli masraf kartında telefon düzenleme, `MASRAFCARILERI` 0 ve 1. |
| `carisilbag` | Her engelin tek başına 409 üretmesi, fiyat/adres/sevk adresi silinmesi ve doğru adetler. |
| `cariuyari` | Onaysız, doğru onaylı, yanlış onaylı POST/PATCH ve kartın kendi VNO'su. |
| `cariyaris` | Eşzamanlı VNO değişikliği, hareket ekleme–silme ve aynı sürümle iki PATCH. |
| `carigizlilik` | Açık gizli değer, eksik günlük kolonu ve hatalı özet verilince testin mutlaka başarısız olması. |

**Karar:** C1/C4/C5 temel akışı reçeteyle uyumlu. Özellikle Y1–Y6 kapanmadan genel üretim güvenilirliği onayı verilmemeli.

**Denetim sınırı:** Yerel dosya erişimi ortam politikasıyla engellendi, özel GitHub depolarına erişilemedi. İnceleme verilen eklerle statik olarak yapıldı. 82 tablonun tamamı, transaction izolasyon ayarları ve günlük yazıcısının gerçek uygulaması bağımsız doğrulanamadı. Veritabanında işlem yapılmadı.