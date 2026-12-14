# Faz 1 — Giriş ve yazma yetkisi denetimi

**Sonuç: Faz 1 henüz tamamlanmış sayılmamalı.** K14’ün temel izin hesabı doğru uygulanmış. Ancak depo kapsamını genişleten bir hata, belge satırlarında eksik yetki kontrolleri ve işlem yetkisinden önce yapılan okumalar var.

| Önem | Sayı |
|---|---:|
| K — Kritik | 3 |
| Y — Yüksek | 7 |
| O — Orta | 6 |

Denetim paylaşılan kaynak kodu, karar belgeleri ve eşitlik raporu üzerinden yapıldı. Yerel komutlar ortam ilkesiyle engellendi, GitHub bağlantısı özel depolara erişemedi. Satır numaraları gönderilen metin üzerinden hesaplandı. Veritabanında işlem yapılmadı.

## K — Kritik bulgular

### K1. Yalnız izinli satırları bulunan kullanıcı bütün depolara erişebiliyor

**Dosya:** `Yetki/YetkiServisi.cs:80–86`

```csharp
if (satirlar.Count == 0) return null;
var gruplar = satirlar.GroupBy(s => s.Id).ToList();
if (gruplar.All(g => g.All(s => s.Yetkisi == 1))) return null;
```

İkinci `return null`, tanımlı satırların bütün depoları kapsadığını varsayıyor. Bu varsayım geçersiz.

| DEPOYETKISI kayıtları | Beklenen | Mevcut |
|---|---|---|
| Satır yok | Bütün depolar | Bütün depolar |
| 1 açık, 2 kapalı | Yalnız 1 | Yalnız 1 |
| Yalnız 1 açık | Yalnız 1 | **Bütün depolar** |
| 1 ve 3 açık, 2 kayıtsız | 1 ve 3 | **Bütün depolar** |
| Hepsi kapalı | Hiçbiri | Hiçbiri |

**Senaryo:** Firmada üç depo bulunuyor. Kullanıcının yalnız depo 1 için izin satırı var. `Sec()` sınırsız erişim anlamına gelen `null` döndürüyor. Fatura, sipariş, transfer ve sayım dahil bütün `Depolar is int[]` kontrolleri devre dışı kalıyor.

Aynı yardımcı `SUBEYETKI` için de kullanılıyor. Raporların depo ve şube kapsamını da etkiliyor.

**Düzeltme:** Yalnız gerçekten hiç satır bulunmadığında `null` dönülmeli. Diğer durumlarda izinli kimliklerin dizisi dönülmeli. Bütün mevcut satırların açık olması sınırsız erişim için yeterli değil.

### K2. Fatura düzenleme ve silmede satır deposu denetlenmiyor

**Dosya:** `Moduller/FaturaYazma/FaturaYazmaKomutlari.cs:444–446, 491–502, 526, 633–639, 674–685`

`Kilitle()` fatura başlığının `Depolar_FID` değerini denetliyor. `DtSatir` modelinde ve `FATURADT` sorgusunda depo bilgisi bulunmuyor.

**Senaryo:** Başlığı depo 1, stok satırı depo 2 olan bir ERP faturası var. Kullanıcı depo 1’e yetkili, depo 2’ye yetkisiz. Başlık kontrolünden geçen kullanıcı, diğer koşullar uygunsa depo 2 hareketini değiştirebiliyor veya faturayla birlikte silebiliyor.

Sipariş ve stok fişi kodunda benzer ayrışmalar için kontroller mevcut.

**Düzeltme:** `FATURADT.Depolar_FID` kilitli sorguya alınmalı. Etkilenen bütün stok satırlarının depo kapsamı doğrulanmalı. Deposu belirsiz eski kayıtların davranışı ayrıca kararlaştırılmalı.

### K3. Nakit kapatmalı satış faturası kasa yetkisini denetlemiyor

**Dosya:** `FaturaYazmaKomutlari.cs:86–90, 111–119, 128–137, 282–300`  
**Karşılaştırma:** `KasaYazmaUclari.cs:14–19`

Doğrudan kasa tahsilatı `KasaIslemleriEkleme` istiyor. Nakit kapatmalı satış faturası yalnız `FT_SatisEkleme` kontrolünden sonra `KASAISLEM` tablosuna `KS_Tahsil` hareketi yazıyor.

**Senaryo:** Satış faturası ekleme yetkisi açık, kasa işlemi ekleme yetkisi kapalı kullanıcı nakit kapatmalı fatura oluşturduğunda kasa ve cari toplamları değişebiliyor.

Bu durum mevcut iki API yolunun yetki bakımından tutarsız olduğunu gösteriyor. Masaüstünün nakit kapatma için ayrıca kasa yetkisi isteyip istemediği gönderilen izlerden kesinleşmiyor.

**Düzeltme:** Nakit kapatmada kasa işlem yetkisi, seri okunmadan ve kasa kilitlenmeden önce denetlenmeli. ERP’nin birleşik işlem davranışı ayrıca doğrulanmalı.

---

## Y — Yüksek bulgular

### Y1. Belge türüne bağlı yetkiler okumadan ve kilitlemeden sonra denetleniyor

| Dosya ve satır | Yetkiden önce yapılan işlem |
|---|---|
| `StokFisKomutlari.cs:187–207` | Ortak fiş kilidi, başlık kilidi, tür çözümü |
| `SiparisYazmaKomutlari.cs:369–395` | Sipariş satırlarının okunması, stok kartlarının ve başlığın kilitlenmesi |
| `FaturaYazmaKomutlari.cs:449–492` | Cari, stok, gerektiğinde sipariş ve fatura kilitleri |

**Senaryo:** İşlem yetkisi tamamen kapalı kullanıcı için kayıt bulunmazsa 404, desteklenmeyen türdeyse 400, desteklenen türdeyse 403 dönebiliyor.

Stok fişinde hata metni gerçek `ISLEMKODU` değerini de içeriyor. Ayrıca yetkisiz işlem ortak `STOKFISI:YAZMA` kilidini alabiliyor.

**Düzeltme:** Önce işlemin desteklenen türlerinden herhangi birine izin bulunup bulunmadığı kontrol edilmeli. Tür belirlenmesi gerekiyorsa yetki kapsamıyla sınırlandırılmış asgari başlık sorgusu kullanılmalı. Yetkili kayıt doğrulandıktan sonra mevcut kilit sırası korunarak tekrar kontrol yapılmalı.

Tamamen kapalı kullanıcı için belge okunmadan 403 dönülebilir. Kısmi yetkili kullanıcıda gerçek belge türünü öğrenmeden doğru kapalı kodu döndürmek her durumda mümkün olmayacağından hata sözleşmesi de buna göre belirlenmeli.

### Y2. SUBEYETKI yazma yollarında uygulanmıyor

**Dosyalar:**

- `YetkiServisi.cs:58–60, 74`
- `SiparisYazmaKomutlari.cs:91–100, 375–395`
- `FaturaYazmaKomutlari.cs:188–198, 480–492`
- `docs/api/index.md:21` — K6

Şube yetkileri yükleniyor. İncelenen yazma komutlarında `o.Yetki.Subeler` kontrolü bulunmuyor. Yeni sipariş ve faturaların `Sube_FID` alanına açıkça `NULL` yazılıyor.

**Senaryo:** Yalnız A şubesine yetkili kullanıcı, aynı depoyu kullanan B şubesindeki faturayı veya siparişi diğer yetkileri uygunsa değiştirebiliyor ya da silebiliyor.

**Düzeltme:** Şube taşıyan belgelerde başlık şubesi doğrulanmalı. Yeni kayıtların şubesi, kullanıcının varsayılan şubesi ve yetki kapsamıyla birlikte belirlenmeli. Şubesiz eski belgelerin kısıtlı kullanıcılar tarafından işlenip işlenemeyeceği açık karara bağlanmalı.

### Y3. Fatura silmede bağlı siparişin yalnız başlık deposu kontrol ediliyor

**Dosya:** `FaturaYazmaKomutlari.cs:503–512`  
**Karşılaştırma:** Aynı dosya `:335–360`

Siparişten fatura oluşturulurken sipariş başlığı ve dolu olan sipariş satırı deposu ayrı ayrı denetleniyor. Fatura silmede yalnız `SIPARIS.Depolar_FID` okunuyor.

**Senaryo:** Sipariş başlığı depo 1, bağlı `SIPARISDT` satırı depo 2. Fatura silindiğinde yetkisiz depo 2’deki sipariş satırının karşılanma durumu geri alınabiliyor.

**Düzeltme:** Silmede hem `SiparisDT_FID` hem `SiparisDT_FID2` üzerinden etkilenen sipariş satırlarının depo yetkisi de doğrulanmalı.

### Y4. Stok fiyat yazımı StokFiyatIsleme kodunu kontrol etmiyor

**Dosya:** `StokYazmaUclari.cs:39–40`, `StokYazmaKomutlari.cs:288–350`  
**Belge:** `docs/api/yetki.md:28, 64, 86–87`

Fiyat yazma ucunda yalnız `StokDegistirme` aranıyor.

**Senaryo:** `StokDegistirme=1`, `StokFiyatIsleme=0` olan kullanıcı genel fiyatları değiştirebiliyor. Çift `StokFiyatIsleme` satırından birinin kapalı olması da sonucu değiştirmiyor, çünkü ilgili kod hiç sorgulanmıyor.

Bu kodun geçmişte `StokMaliyetiIzleme` satırlarının yeniden adlandırılmasıyla çoğaldığı biliniyor. ERP’deki kesin işlevi ayrıca doğrulanmalı.

**Düzeltme:** Fiyat sekmesini kapalı yetkiyle ERP’de sınayın. Fiyat yazma yetkisi olduğu doğrulanırsa mevcut kart değiştirme kontrolüne `StokFiyatIsleme` eklenmeli.

### Y5. Sair fişte fiyat yetkisi kapalıyken mevcut fiyat sıfırlanabiliyor

**Dosya:** `StokFisKomutlari.cs:318–322, 359–369`

```csharp
if (yeni.Any(y => FiyatDegisti(y) && y.Hesap.Fiyat != 0)
    && !o.Yetki.YazmaVar(fiyatKodu))
```

**Senaryo:** Kullanıcı miktar düzenleyebiliyor, `ST_SairGirisBirimFiyat` kapalı. Mevcut fiyat 190 iken 0 yapılması fiyat yetkisi gerektirmiyor. Tutar ve giriş maliyeti değişiyor.

Kod yorumunda sıfıra değiştirmenin ERP’de izlenmediği de belirtilmiş.

**Düzeltme:** Düzenlemede sıfır dahil her gerçek fiyat değişikliği yetki gerektirmeli. Sıfır fiyatla yeni fiş oluşturma davranışı ayrı değerlendirilmeli.

### Y6. Fatura fiyatı ve siparişten faturalama alt yetkileri uygulanmıyor

**Dosya:** `FaturaYazmaKomutlari.cs:86–99, 165–166, 324–360, 520–526, 633–639, 701–704`  
**Belge:** `docs/api/yetki.md:50, 61`

| İşlem | Mevcut denetim | Denetlenmeyen ilgili kod |
|---|---|---|
| Satış fiyatı değiştirme | `FT_SatisDegistirme` | `FT_SatisBirimFiyat` |
| Alış fiyatı değiştirme | `FT_AlisDegistirme` | `FT_AlisBirimFiyat` |
| Alınan siparişi faturalama | `FT_SatisEkleme` | `SP_AlinanSiparisFaturala` |
| Verilen siparişi faturalama | `FT_AlisEkleme` | `SP_VerilenSiparisFaturala` |

**Senaryo:** Fatura eklemeye izinli, siparişi faturalama kodu açıkça kapalı kullanıcı bağlı siparişten fatura oluşturabiliyor.

K14 kapsamında bu kodların kullanıcıda bulunmaması işlemi engellemez. Açıkça kapalı satırların etkisiz kalması incelenmeli.

Alt kodların masaüstündeki kesin uygulama koşulları henüz kanıtlanmadığı için bunları doğrulanması gereken yetki eşleştirmeleri olarak değerlendiriyorum.

### Y7. Yetki testi doğru ret nedenini kanıtlamıyor

**Dosya:** `config/esitlik_vakalari/yetki.yaml:14–64`, `data/esitlik/yetki-1.md:16–162`

Vaka yalnız HTTP 403 bekliyor. Rapor, hata günlüğünde `Reddedildi` bulunduğunu gösteriyor. Reddedilen yetki kodu veya depo karşılaştırılmıyor.

**Somut yanlış pozitifler:**

- Fiyatlı stok fişi isteği daha `ST_SairCikisEkleme` kontrolünde reddediliyor. `ST_SairCikisBirimFiyat` denetimi sınanmıyor.
- Siparişten fatura isteği `FT_SatisEkleme` kontrolünde reddediliyor. Sipariş bağı ve depo yetkisi sınanmıyor.
- Bir uç yanlışlıkla başka bir kapalı yetki koduna bağlansa kullanıcı 4 yine 403 alıyor.
- Depo vakalarında işlem yetkisinden kaynaklanan 403 de aynı sonucu üretiyor.

**Düzeltme:** Vaka tanımına beklenen kapalı kod veya depo eklenmeli. Dış yanıt ve mümkünse hata günlüğü bu değerle karşılaştırılmalı. Çok aşamalı işlemlerde önceki yetkileri açık, yalnız sınanan yetkisi kapalı kullanıcı kullanılmalı.

---

## O — Orta bulgular

| No | Dosya:satır | Bulgu ve somut senaryo |
|---|---|---|
| **O1** | `YetkiServisi.cs:38–40,76` | **Beş dakika boyunca eski yetki geçerli.** Yetki kapatıldıktan sonra önbellekteki kullanıcı yazmaya devam edebilir. Aynı durum depo ve şube için de geçerli. Yazmada kısa süre veya doğrudan yeniden okuma değerlendirilmeli. |
| **O2** | `YetkiServisi.cs:42–47,62–72` | **Normalleştirme gruplamadan sonra yapılıyor.** Başında boşluk bulunan kapalı kod ile normal yazılmış açık kod SQL’de ayrı gruplanırsa `Trim()` sonrasında kod hem `Izinli` hem `Kapali` kümesine girebilir. Yazma reddedilirken rapor izin verebilir. Tek normalleştirme ve tek gruplama kullanılmalı. |
| **O3** | `SiparisYazmaKomutlari.cs:396–412`, `FaturaYazmaKomutlari.cs:355–360` | **Depo kontrolü geç ve NULL davranışı tutarsız.** Siparişte iptal bilgisi depo kontrolünden önce 409 dönebiliyor. NULL depo kimlikleri atlanıyor. Faturaya bağlanan sipariş satırında stok ve cari uyumsuzluğu depo reddinden önce açıklanıyor. |
| **O4** | `KasaYazmaUclari.cs:14–69` | **Kasa türlerinin tamamı genel yetkiye bağlı.** Genel ekleme açıkken açıkça kapalı bir `KS_*Ekleme` satırının etkisi yok. ERP’de hangi kodların birlikte arandığı doğrulanmalı. `GET /kur` da yazma kuralıyla açılıyor. Bu yardımcı ucun bilinçli sınıflandırıldığı belgelenmeli. |
| **O5** | `SiparisYazmaKomutlari.cs:292–298,385–395` | **Teklif dönüşümünde yalnız hedef sipariş ekleme yetkisi aranıyor.** İşlem mevcut teklifin başlık ve satırlarını değiştiriyor. Teklif değiştirme yetkisi kapalı kullanıcı için ERP davranışı doğrulanmalı. İptalde kullanılan `Degistirme` kodu da şablondaki `Siparis Iptal` ile karşılaştırılmalı. |
| **O6** | `yetki.yaml:5,15–16,31–32,41,49,54–55` | **Bütün isteklerin yetkili kullanıcıyla 2xx döneceği açıklaması kanıtlanmıyor.** Sabit eski sürümler, `99999` kimliği, boş düzenleme satırları ve siparişten faturada eksik `stokId` var. Her negatif vaka için geçerli bir olumlu karşılık hazırlanmalı. |

O2 için ayrıca SQL karşılaştırma düzeniyle `StringComparer.OrdinalIgnoreCase` farklılıkları, özellikle Türkçe `I/İ/ı/i` içeren kodlarda sınanmalı.

## 1. K14 uygulamasının doğrulaması

| Kontrol | Sonuç | Kanıt |
|---|---|---|
| Yazmada satır yoksa izinli | ✅ | `YetkiServisi.cs:23` |
| Okumada satır yoksa kapalı | ✅ | `YetkiServisi.cs:20` |
| `Yetki=NULL` kapalı | ✅ | `YetkiServisi.cs:44` |
| `Yetki=1` dışındaki değerler kapalı | ✅ | Aynı `CASE` ifadesi |
| Aynı kodun çift satırından biri kapalı | ✅ | `MAX(CASE…)`, normalleştirme istisnası O2 |
| `YetkiKodu=NULL` | ✅ | `YetkiServisi.cs:46`, sorgudan çıkarılıyor |
| Kullanıcı ve firma filtresi | ✅ | `YetkiServisi.cs:38,46,55,59` |
| Yazma filtresi | ✅ | `YetkiFiltresi.cs:26–33` |
| Rapor filtresi | ✅ | `YetkiFiltresi.cs:15–23` |
| Yazmada eski `Var()` kullanımı | ✅ | Paylaşılan yazma kaynaklarında kalmamış |
| `MaliyetGorur` | ✅ | `YetkiServisi.cs:72`, okuma kuralını koruyor |
| Yetki reddinde kapalı kod | 🟡 | `YetkiHatasi(kod)` oluşturuluyor. HTTP hata dönüştürücüsü gönderilmediği için yanıt gövdesi doğrulanamadı. |
| Firma erişimi sonradan kaldırılırsa | 🟡 | `OturumAc()` token’daki firma kimliğini kullanıyor. Güncel `FIRMAYETKISI` kontrolünün başka bir katmanda yapıldığı doğrulanamadı. |

`StokFisKomutlari.cs:417–424` ve `StokSayimKomutlari.cs:287` içindeki `MaliyetGorur` kullanımı doğru. Bu alan maliyet bilgisinin kullanıcıya gösterilmesini belirliyor. K14’e çevrilmemeli.

Alış faturası ve verilen sipariş silme yanıtlarındaki kayıtlı birim fiyatların maliyet gizleme kapsamına girip girmediği ise ayrıca kararlaştırılmalı.

## 2. Depo kontrolü kapsamı

Aşağıdaki değerlendirme K1’deki ortak `Sec()` hatasından bağımsız olarak komutların kendi kontrollerini gösteriyor.

| İşlem | Durum | Dosya:satır |
|---|---|---|
| Sair fiş ekleme | ✅ | `StokFisKomutlari.cs:92` |
| Sair fiş düzenleme/silme | ✅ | `StokFisKomutlari.cs:205–214,224–241` |
| Transfer ekleme, iki depo | ✅ | `StokSayimKomutlari.cs:325–329` |
| Transfer silme, iki depo | ✅ | `StokFisKomutlari.cs:207–214,231–235` |
| Sayım ekleme | ✅ | `StokSayimKomutlari.cs:59` |
| Sayım aktarma/silme | ✅ | `StokSayimKomutlari.cs:163–178,191,297` |
| Sayım fişi silme | ✅ | `StokFisKomutlari.cs:382–391` |
| Sipariş/teklif ekleme | ✅ | `SiparisYazmaKomutlari.cs:67` |
| Sipariş düzenleme/silme/iptal/dönüşüm | 🟡 | `SiparisYazmaKomutlari.cs:410–412`, NULL kapsamı açık |
| Fatura ekleme | ✅ | `FaturaYazmaKomutlari.cs:108` |
| Siparişten fatura | 🟡 | `FaturaYazmaKomutlari.cs:338,360`, O3 |
| Fatura düzenleme/silme | ❌ | K2 |
| Fatura silmede bağlı sipariş | ❌ | Y3 |
| Şube kapsamı | ❌ | Y2 |

## 3. yetki-1 kanıtının kapsamı

İstekleri HTTP yöntemi ve parametreleri ayıklanmış rota üzerinden tekrar saydım.

| Modül | Farklı uç | Kullanıcı 4 isteği |
|---|---:|---:|
| Stok | 15 | 16 |
| Cari | 5 | 5 |
| Kasa | 12 | 12 |
| Sipariş | 5 | 6 |
| Fatura | 3 | 4 |
| **Toplam** | **40** | **43** |

40 farklı ucun 39’u veri değiştiren uç, biri `GET /entegrasyon/kasa/kur`.

Gönderilen rapor **49/49 HTTP reddi**, veri değişmemesi, işlem günlüğünün boş kalması ve hata günlüğünün oluşması açısından başarılı. Paylaşılan uç listelerinde eksik rota görmedim. Tam uygulamanın rota kaydı gönderilmediği için depo genelinde başka uç bulunmadığını bağımsız doğrulayamadım.

### Eklenmesi gereken testler

| Öncelik | Vaka | Beklenen |
|---|---|---|
| P0 | Yalnız depo 1’in açık satırı var, depo 2 kayıtsız | 403 |
| P0 | Fatura başlığı izinli, satırı kapalı depoda | PUT ve DELETE 403 |
| P0 | Satış ekleme açık, kasa ekleme kapalı, nakit kapatma | 403 |
| P0 | Bütün tür yetkileri kapalı, mevcut ve olmayan belge | İkisinde de 403 |
| P0 | Yetkili depo, yetkisiz şube | 403 |
| P1 | Yazma kodunun hiç satırı yok | Geçerli istekte 2xx |
| P1 | Aynı kod 1+0, 0+1, 1+NULL | 403 + doğru kod |
| P1 | Aynı kod 1+1 | 2xx |
| P1 | Aynı kod farklı firmalarda açık/kapalı | Firma kapsamında farklı sonuç |
| P1 | Ekleme açık, fiyat kodu kapalı | Fiyatlı işlem 403 |
| P1 | Fiyat değiştirme kapalı, mevcut fiyat sıfırlanıyor | 403 |
| P1 | Kapalı depodaki sayımı aktarma/silme | 403 |
| P1 | Transfer silmede yalnız karşı depo kapalı | 403 |
| P1 | Fatura silmede bağlı sipariş satırı kapalı depoda | 403 |
| P1 | Yetki önbelleğe alındıktan sonra kapatılıyor | Belirlenen geçerlilik süresine uygun ret |
| P1 | `MaliyetIzleme` satırı yok, sayım aktarımı izinli | Başarılı işlem, maliyetler gizli |

Satır bulunmaması, çift satır, NULL, normalleştirme ve `Sec()` senaryoları veritabanındaki kullanıcı yetkileri değiştirilmeden birim testleriyle de kanıtlanabilir. Gerçek uç eşitlik testi ayrıca korunmalı.

## Kapanış değerlendirmesi

**K14 kararını değiştirmeye gerek yok.** Temel sorunlar depo kapsamının hesaplanması, bazı işlemlerde ilgili yetki koduna hiç bakılmaması ve kontrol sırası.

Önerdiğim düzeltme sırası:

1. **K1–K3:** Depo kapsamı, fatura satırları ve nakit kapatma.
2. **Y1–Y3:** Erken yetki denetimi, şube kapsamı ve bağlı sipariş satırları.
3. **Y4–Y6:** Fiyat ve işlem alt kodlarının ERP davranışıyla doğrulanması.
4. **Y7:** Ret nedenini doğrulayan, kısmi yetkili kullanıcıları da kapsayan `yetki-2` vakası.

`yetki-1` mevcut haliyle değerli bir toplu ret testi. Faz 1’in tamamlanması için izin verilen yolların ve kısmi yetkilerin de kanıtlanması gerekiyor.