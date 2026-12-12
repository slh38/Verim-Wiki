# Bağımsız mimari denetim — Yazma API'si ve günlük tasarımı

**Genel kararım: Mimari doğru yönde, ancak mevcut haliyle müşteri ortamına kurulmasını önermiyorum.** Ayrı `VerimApi` veritabanı ve başarılı işlemlerin aynı transaction içinde kaydedilmesi korunmalı. En önemli sorunlar transaction sonucunun belirsizliği, günlük veritabanının bağımlılık haline gelmesi, kişisel veri güvenliği ve şema bekçisinin yanlış güven vermesi.

Denetim yalnızca paylaşılan belgeler ve kaynak kod üzerinden yapılmıştır. Çalıştırılmış SQL veya performans testi bulunmuyor.

## Önem sırasına göre 15 bulgu

### 1. Commit hatası, işlemin geri alındığı anlamına gelmez

**Kritik · Güven düzeyi kesin**

Mevcut `YazmaVeritabani.Islem<T>` içinde `CommitAsync()` dahil bütün işlem aynı `try/catch` kapsamındadır.

Şu senaryo mümkündür:

1. SQL Server transaction'ı başarıyla commit eder.
2. Sonuç API'ye ulaşmadan bağlantı kopar.
3. `CommitAsync()` exception üretir.
4. Rollback gerçekleştirilemez.
5. API, `"Yazma geri alındı"` şeklinde yanlış kayıt oluşturur.
6. İstemci tekrar deneyerek ikinci bir fatura veya tahsilat oluşturabilir.

Ayrıca başarılı commit sonrasındaki uygulama hataları da aynı `catch` kapsamına girebilir.

**Önerim**

- `IslemAsamasi` ve `IslemSonucu` alanları oluşturun.
- Sonuçları `Basarili`, `GeriAlindi`, `Reddedildi`, `SonucBelirsiz` olarak ayırın.
- Commit başladıktan sonra oluşan bağlantı hatalarında kesin geri alma beyanında bulunmayın.
- Yazma işlemlerinde istemci tarafından sağlanan `Idempotency-Key` kullanın.
- Anahtarı başarılı işlemle aynı transaction içinde, firma ve işlem kapsamındaki benzersiz indeksle saklayın.
- Aynı anahtar farklı içerikle gelirse 409 döndürün.

`KayitNo` izleme kimliğidir. Tekrar gönderilen isteğin aynı işleme ait olduğunu tek başına kanıtlamaz.

Özellikle **kasa, tahsilat, ödeme, fatura ve stok hareketleri** için bu konuyu Faz 0'da çözün.

---

### 2. Günlük veritabanının dolması ERP yazma işlemlerini durduracaktır

**Kritik · Güven düzeyi kesin**

Başarılı işlem günlüğü zorunlu ve aynı transaction içindeyse aşağıdaki durumların tamamı iş işlemini başarısız kılabilir:

- `VerimApi` bulunamıyor veya çevrimdışı.
- Express veri dosyası sınırına ulaşıldı.
- Transaction log doldu.
- Disk doldu.
- INSERT yetkisi kaldırıldı.
- Günlük tablosunun şeması uyumsuz.
- Günlük tablosu bakım nedeniyle kilitli.

Belgedeki Serilog yedeği bu durumda başarılı işlemin devam etmesini sağlayamaz. Özellikle `XACT_ABORT ON` altında transaction geri alınmış veya commit edilemez duruma gelmiş olabilir.

**Önerim:** Başarı günlüğü için kayıt zorunluluğunu koruyun. Günlük yazılamıyorsa ERP değişikliği de gerçekleşmesin.

| Durum | Beklenen davranış |
|---|---|
| Başarı günlüğü yazılamıyor | Rollback, 503 |
| Hata günlüğü yazılamıyor | Yerel kalıcı hata kaydı |
| Şema geçmişi yazılamıyor | Alarm, mevcut doğrulanmış duruma göre karar |
| Rapor sorguları | Çalışmaya devam |

`GunlukSaglikDenetimi` adında bir servis ekleyin. Kapasite, erişilebilirlik, şema sürümü ve transaction log durumunu izlesin.

Kapasite için önerdiğim başlangıç eşikleri %70 uyarı, %85 kritik seviyedir. Dosya büyüme hızı ve kalan tahmini gün de izlenmeli.

---

### 3. Kişisel veri ve parola sızıntısı riski mevcut kodda da bulunuyor

**Kritik · Güven düzeyi kesin**

Aşağıdaki alanlar kontrolsüz veri taşıyabilir:

- `Degisiklik` içerisinde silinen satırların tamamı
- `Istek`
- `SqlMesaj`
- `Yigin`
- `Ozet`
- `Adimlar`
- `KullaniciAdi`, IP ve kayıt kodları

Mevcut kodda özellikle şu kullanımlar riskli:

```csharp
ex.Message
```

```csharp
ctx.Request.Path.Value + ctx.Request.QueryString.Value
```

```csharp
log.LogError(ex, ...)
```

SQL Server hata mesajları mükerrer anahtar değerlerini, dönüşüm sırasında sorun çıkaran gerçek değerleri veya trigger tarafından oluşturulan müşteri bilgilerini içerebilir.

**Önerim**

`GunlukVeriPolitikasi` ve `GunlukMaskeleyici` sınıfları oluşturun.

- Her tablo ve işlem için kaydedilebilir kolonların **izin listesini** tutun.
- Tanınmayan yeni kolonları varsayılan olarak kaydetmeyin.
- Parola, token, bağlantı bilgisi, e-Fatura ve SMTP kimlik bilgilerini tamamen dışlayın.
- Ham HTTP gövdesi yerine güvenli DTO özeti oluşturun.
- SQL hata numarası ve nesne bilgisini saklayın, mesajı temizleyin.
- Maskelemeyi boyut sınırlamasından önce uygulayın.
- Serilog dahil bütün kayıt kanallarında aynı politikayı kullanın.

Özellikle silinen cari kartın tamamının iki yıl boyunca günlükte tutulmasını uygun bulmuyorum.

---

### 4. Aynı SQL Server instance'ında iki veritabanı tek transaction ile kullanılabilir

**Kritik mimari karar · Güven düzeyi kesin**

Belgedeki temel yaklaşım doğrudur.

Aynı SQL Server instance'ında, mevcut tek `SqlConnection` ve `SqlTransaction` üzerinden üç parçalı nesne adı kullanılması yeterlidir.

```sql
INSERT INTO [VerimApi].[dbo].[IslemGunlugu]
(
    KayitNo,
    Islem,
    FirmaId,
    ZamanUtc
)
VALUES
(
    @kayitNo,
    @islem,
    @firmaId,
    SYSUTCDATETIME()
);
```

Bu yapı uygulama açısından yerel `SqlTransaction` olarak kalır. SQL Server veritabanları arasındaki commit koordinasyonunu kendi içinde gerçekleştirir. Harici MSDTC gerektirmez.

| Uygulama biçimi | Değerlendirme |
|---|---|
| Tek bağlantı, tek transaction, üç parçalı tablo adı | Önerilen |
| İkinci bağımsız bağlantı | Atomiklik kaybolur |
| `TransactionScope` ve birden fazla bağlantı | DTC'ye yükselme riski |
| Linked Server veya uzak sunucu | Dağıtık işlem riski |

ERP trigger'larının uzak sunucuya erişmesi gibi durumlar ayrıca incelenmelidir.

**Somut ekleme**

```csharp
var sonuc = await is_(b);

await islemGunlugu.YazAsync(
    c, tx, b, sonuc);

await tx.CommitAsync();

return sonuc;
```

`IslemGunluguYazici` kendi bağlantısını açmamalı.

Ayrıca `Verim:Gunluk:Veritabani` bir SQL nesne adıdır. Parametreyle geçirilemeyeceği için yapılandırmadan doğrulanmalı ve güvenli biçimde köşeli parantezle sınırlandırılmalıdır.

**Ek risk:** Verim ve VerimApi ayrı zamanlara geri yüklenirse günlük ile ERP kayıtları arasındaki tarihsel tutarlılık bozulabilir. Yedekleme ve geri yükleme prosedürleri birlikte planlanmalıdır.

---

### 5. Arka plan kuyruğu hata kayıtlarının kaybolmasını engellemez

**Kritik · Güven düzeyi kesin**

Belgedeki “hata kaybolmaz” garantisi mevcut tasarımla sağlanamaz.

Bellek kuyruğundaki kayıtlar şu durumlarda kaybolabilir:

- Windows hizmetinin zorla sonlandırılması
- Elektrik kesintisi
- Uygulama çökmesi
- Kuyruğun dolması
- Hizmet kapanırken bekleme süresinin aşılması
- SQL ve dosya yazımının aynı anda başarısız olması

**Önerdiğim yapı**

```text
Hata oluştu
    ↓
Maskeleme
    ↓
Yerel kalıcı hata dosyası
    ↓
Arka plan aktarıcısı
    ↓
VerimApi.HataGunlugu
    ↓
Aktarıldı işareti
```

Sınıflar:

- `HataGunluguKuyrugu`
- `KaliciHataDeposu`
- `HataGunluguAktarici : BackgroundService`

Her hataya benzersiz `OlayId` verin. SQL tarafında benzersiz indeks kullanarak tekrar aktarımı güvenli hale getirin.

Bellekte `Channel<T>` kullanılacaksa:

- Kapasitesi sınırlı olsun.
- Sessiz kayıt düşürme kullanılmasın.
- Kuyruk dolduğunda kalıcı dosyaya geçilsin.
- Kuyruk uzunluğu ve en eski kaydın yaşı izlensin.
- `StopAsync` sırasında yeni kayıt kabulü kapatılıp kalanlar belirli süre içinde işlensin.
- Tamamlanamayan kayıtlar sonraki açılışta aktarılsın.

Kalıcı dosyaya yazma maliyeti nedeniyle “isteğe sıfır ek süre” ve “kayıpsızlık” aynı anda garanti edilemez.

---

### 6. İşlem günlüğündeki önce/sonra değerleri gerçek veritabanı durumunu göstermeyebilir

**Kritik · Güven düzeyi muhtemel**

Verim'in trigger ağı nedeniyle istemcinin gönderdiği değer ile veritabanında kalan değer farklı olabilir.

Örnek olarak API fiyatı 35 yapmayı isteyebilir. Trigger başka bir değere dönüştürebilir veya başka tabloları güncelleyebilir.

Ayrıca mevcut `READ COMMITTED` seviyesinde basit bir önceki değer sorgusu ile `UPDATE` arasında başka bir oturum aynı kaydı değiştirebilir.

**Önerim**

- Güncelleme öncesinde gerekli alanları uygun kilitle okuyun.
- DML işlemini gerçekleştirin.
- Trigger zinciri tamamlandıktan sonra gerekli alanları yeniden okuyun.
- Gerçek önce/sonra farkını oluşturun.
- Silme öncesinde gerekli alanları transaction içinde alın.

SQL Server `OUTPUT INSERTED` değerleri AFTER trigger'ın sonradan yaptığı değişiklikleri göstermeyebilir. Etkin trigger bulunan tablolarda `OUTPUT` kullanımının ek kısıtları da vardır.

`IslemGunlugu` kapsamı açıkça tanımlanmalı:

| Kapsam | Kaydedilecek bilgi |
|---|---|
| Ana kayıt | Gerçek önce/sonra |
| Belge detayları | Eklenen, değiştirilen, silinen satırlar |
| Kritik trigger etkileri | Doğrulanmış ve seçilmiş alanlar |
| Diğer dolaylı etkiler | Gerekiyorsa özet |

API dışından ERP programıyla yapılan değişikliklerin bu günlükte bulunmayacağı da açıkça belirtilmeli.

---

### 7. Şema bekçisinin mevcut imzası yetersiz, tek hash politikası fazla katı

**Yüksek · Güven düzeyi kesin**

Kolon adı, tip, boyut, null ve trigger hash'i önemli olmakla birlikte yazma uyumluluğunun tamamını açıklamaz.

Önerdiğim imza kapsamı:

| Nesne | İzlenecek bilgiler |
|---|---|
| Kolon | Ad, tip, uzunluk, precision, scale, nullable, collation |
| Identity | Identity özelliği, seed, increment |
| Computed kolon | Tanım ve persisted durumu |
| Default | Bağlı kolon ve tanım |
| PK / UNIQUE | Kolonlar, sıralama, benzersizlik |
| FK | Hedef, kolonlar, cascade davranışı, etkinlik |
| CHECK | Tanım ve etkinlik |
| Trigger | Tanım, bağlı tablo, olay, AFTER/INSTEAD OF, etkinlik, çalışma sırası |
| SP / fonksiyon / view | Tanım, parametreler ve ilgili SQL seçenekleri |
| Veritabanı | Uyumluluk seviyesi ve davranışı etkileyen ayarlar |

SQL Server 2014'te uzun nesne tanımları için `HASHBYTES` giriş sınırına dikkat edilmelidir. Tanımları C# tarafında okuyup SHA-256 hesaplamak daha basit olur.

Ek olarak:

- Katalog sonuçları belirli sırada üretilmeli.
- `object_id` ve `modify_date` kalıcı imzaya dahil edilmemeli.
- Şifreli veya yetki nedeniyle görünmeyen tanım `Bilinmiyor` sayılmalı.
- `__` yerel nesneler ve çekirdek nesneler ayrı sınıflandırılmalı.
- Dinamik SQL bağımlılıklarının katalogdan tamamen çıkarılamayacağı kabul edilmeli.

---

### 8. Şema değişince işlemi durdurmak doğru, fakat her fark aynı derecede tehlikeli değildir

**Yüksek · Güven düzeyi kesin**

Mevcut kodda ERP'nin açıp kapattığı dört trigger zaten belirtilmiş:

```csharp
StokFisiDTAfterUpdate
StokFisiDTAfterDelete
FaturaDTAfterUpdate
FaturaDTAfterDelete
```

Bunların durumunu sabit bir imzaya dahil etmek normal ERP kullanımı sırasında sürekli yanlış alarm üretebilir.

Önerdiğim sınıflandırma:

| Değişiklik | Politika |
|---|---|
| Kullanılan kolon silinmiş | Durdur |
| Tip, hassasiyet veya zorunluluk uyumsuz | Durdur |
| Yeni zorunlu ve defaultsuz kolon | Durdur |
| Kritik trigger tanımı değişmiş | Doğrulanana kadar durdur |
| Beklenen kritik trigger eksik | Durdur |
| Kullanılmayan nullable kolon eklenmiş | Uyar |
| Normal indeks eklenmiş | Bilgi |
| Bilinen değişken trigger durumu | İşlem reçetesine göre değerlendir |
| İmza okunamıyor | Kritik işlem için doğrulama sağlanana kadar durdur |

On dakikalık kontrol, değişikliklerin işlemden önce mutlaka yakalanmasını sağlamaz. ERP güncellemesinin hemen ardından riskli bir zaman aralığı vardır.

`SemaBekcisi` ve `SemaUyumlulukServisi` ekleyin:

```csharp
semaUyumluluk.Dogrula(
    veritabani,
    islem);
```

- Açılış kontrolü tamamlanmadan yazma açılmasın.
- Firma ve işlem bazında durum tutulsun.
- Kritik işlemlerde imzanın yaşı denetlensin.
- Bir işlem için birden fazla doğrulanmış imza desteklensin.
- Farkın oluşması ve ortadan kalkması ayrı olaylar olarak kaydedilsin.

Global `SemaDegisinceDurdur = false` ayarı çok geniş yetki veriyor. İstisnalar nesne ve işlem bazında, süreli ve kayıtlı olmalı.

---

### 9. `Adim` bilgisi SQL exception oluştuktan sonra güvenilir şekilde üretilemez

**Yüksek · Güven düzeyi kesin**

Mevcut `YazmaBaglami` yalnız komut sayısını tutuyor. Sonradan SQL metnini inceleyerek hangi iş adımında hata oluştuğunu güvenilir şekilde çıkarmak mümkün değildir.

Her komut çalışmadan önce açıkça adlandırılmalıdır.

Önerilen kullanım:

```csharp
await b.TekSatir(
    "STOKKART.Guncelle",
    sql,
    parametreler,
    "Stok kartı");
```

```csharp
await b.Ekle(
    "FATURADT.Ekle",
    sql,
    parametreler,
    satirNo: 2);
```

`YazmaBaglami` içerisinde ortak bir çalıştırıcı oluşturun.

```csharp
private async Task<T> Calistir<T>(
    string adim,
    Func<Task<T>> komut)
{
    Iz.AdimBaslat(adim);
    KomutSayisi++;

    try
    {
        var sonuc = await komut();
        Iz.AdimTamamla();
        return sonuc;
    }
    catch
    {
        Iz.HataliAdimiKaydet();
        throw;
    }
}
```

`Tek`, `Liste`, `Komut`, `TekSatir`, `Ekle` ve `Kilit` aynı izleme mekanizmasını kullansın. İç içe çağrılarda komutların iki kez sayılmamasına dikkat edin. `TekSatir` satır sayısı kontrolü de ilgili adım kapsamında yapılmalı.

SQL dışındaki aşamalar da kaydedilmeli:

```text
YetkiKontrolu
SemaKontrolu
BaglantiAc
OturumHazirla
TransactionBaslat
KilitAl
FATURA.Ekle
FATURADT.Ekle [2]
TABLODEGKISI.Ekle
IslemGunlugu.Ekle
Commit
Rollback
```

Aktif hata adımı rollback başladığında üzerine yazılmamalıdır.

---

### 10. `SqlException.Number` tek başına yeterli değildir ve mevcut hata çevirisi bilgi kaybediyor

**Yüksek · Güven düzeyi kesin**

Mevcut `Cevir` yöntemi 547, 2601 ve 2627 numaralı hataları dönüştürürken asıl exception'ı kaybediyor.

```csharp
547 => new CakismaHatasi(...)
```

Ayrıca 547 yalnız başka kayıtlarda kullanılan kaydın silinmesi anlamına gelmez. CHECK ihlali veya geçersiz FK ile ekleme gibi durumları da kapsar.

Bir SQL işlemi birden fazla hata döndürebilir. Özellikle trigger zincirlerinde son hata asıl sebebi açıklamayabilir.

**Önerim**

```csharp
var hatalar = sql.Errors
    .Cast<SqlError>()
    .Select(e => new SqlHataBilgisi(
        e.Number,
        e.State,
        e.Class,
        e.Procedure,
        e.LineNumber,
        maskeleyici.SqlMesaji(e.Message)))
    .ToArray();
```

Şu alanları saklayın:

- `Number`
- `State`
- `Class`
- `Procedure`
- `LineNumber`
- Temizlenmiş mesaj
- Hata sırası
- `ClientConnectionId`

`Procedure` her zaman dolu değildir. `LineNumber` ilgili SQL batch'i veya modül içindeki satırdır. Dinamik SQL ve yeniden fırlatılan hatalar nedeniyle kesin kaynak garantisi vermez.

`CakismaHatasi` da `InnerException` desteklemeli.

```csharp
public sealed class CakismaHatasi(
    string mesaj,
    Exception? ic = null)
    : Exception(mesaj, ic);
```

Doğru teşhis için `Adim + SqlError[] + ApiSurum + SemaImzasi` birlikte değerlendirilmelidir.

---

### 11. Mevcut `HataYakalayici` bütün başarısız yazma isteklerini yakalamaz

**Yüksek · Güven düzeyi kesin**

Şu durumlar exception üretmeden sonuçlanabilir:

- JWT doğrulama reddi
- Yetkilendirme middleware'inin 403 dönmesi
- Geçersiz JSON veya model binding hatası
- Endpoint'in doğrudan `Results.BadRequest()` dönmesi
- 404 veya 429
- Bazı istemci iptalleri

Ayrıca `YazmaVeritabani.Islem` içindeki bağlantı açma, oturum hazırlığı, trigger sorgusu ve transaction başlangıcı mevcut `try` bloğunun dışında kalıyor.

`Program.cs` içerisinde istek başına bir `YazmaIzi` oluşturulmasını öneriyorum.

```csharp
builder.Services.AddScoped<YazmaIzi>();

builder.Services.AddSingleton<IslemGunluguYazici>();
builder.Services.AddSingleton<HataGunluguKuyrugu>();

builder.Services.AddHostedService<HataGunluguAktarici>();
builder.Services.AddHostedService<SemaBekcisi>();
builder.Services.AddHostedService<GunlukTemizleyici>();
```

`YazmaVeritabani` singleton olduğu için `YazmaIzi` örneğini sınıf alanında tutmayın. `Islem<T>` çağrısına parametre olarak geçirin veya uygun scoped servis düzenine geçin.

Önerilen görev dağılımı:

| Bileşen | Sorumluluk |
|---|---|
| `YazmaGunluguMiddleware` | İstek başlangıcı, HTTP sonucu, exception üretmeyen retler |
| `YazmaVeritabani` | Transaction sonucu, başarı günlüğü |
| `YazmaBaglami` | Adımlar, SQL komut sayısı, süreler |
| `HataYakalayici` | Exception sınıflandırma ve güvenli hata bilgisi |
| `HataGunluguAktarici` | Kalıcı hata aktarımı |

Aynı hatanın iki kez kaydedilmesini önlemek için tek bir sonuçlandırma noktası oluşturun.

Yazma uçlarını endpoint metadata ile işaretleyin. Kimlik doğrulama başarısız olsa bile hangi yazma işleminin hedeflendiği mümkün olduğunca belirlenebilsin.

`X-Kayit-No` başlığını hata işleme sırasında kaybetmemek için `Response.OnStarting` üzerinden eklemek daha güvenilir olur.

---

### 12. API SQL kullanıcısına `VerimApi` sahipliği verilmesi denetim bütünlüğünü zayıflatır

**Yüksek · Güven düzeyi kesin**

Veritabanı sahibi olan çalışma zamanı hesabı günlük kayıtlarını silebilir, değiştirebilir veya tabloyu kaldırabilir.

Bu durum denetim kayıtlarının güvenilirliğini azaltır.

Önerdiğim yetki ayrımı:

| Hesap / rol | Yetki |
|---|---|
| Kurulum hesabı | Veritabanı oluşturma, migration, izin yönetimi |
| API yazma hesabı | Gerekli ERP nesneleri ve günlük INSERT |
| Günlük görüntüleme hesabı | Yetkili günlük SELECT |
| Temizlik hesabı | Saklama politikasına göre sınırlı silme |
| Şema kontrol hesabı | Gerekli katalog ve tanım okuma yetkileri |

`db_owner`, genel DDL yetkisi ve sunucu yöneticiliği çalışma zamanı için verilmemeli.

`Yazma.Baglanti` boşken `_a.SistemBaglanti` kullanılması da üretimde gözden geçirilmelidir. Yazma hesabını açıkça zorunlu tutmanızı öneriyorum.

Günlük görüntülemede yalnız yönetici kontrolü yeterli olmayabilir. Firma erişim yetkisi ve hassas içerik görüntüleme yetkisi ayrıca denetlenmelidir.

---

### 13. Migration işlemlerinin API açılışında otomatik uygulanması dağıtım riski oluşturuyor

**Yüksek · Güven düzeyi muhtemel**

Mevcut yaklaşımda migration için API'nin yüksek SQL yetkilerine sahip olması gerekir. Başarısız migration bütün Windows hizmetinin, dolayısıyla raporların da açılmasını engelleyebilir.

Önerim:

- `Kur.ps1` ve `Guncelle.ps1` migration işlemlerini uygulasın.
- API açılışta yalnız şema uyumluluğunu kontrol etsin.
- Migration dosyaları sıralı, değiştirilemez ve checksum doğrulamalı olsun.
- Eşzamanlı migration uygulaması kilit mekanizmasıyla engellensin.
- Uygun migration adımları transaction içinde çalışsın.
- Başarısız migration sonrasında yazma kapansın, uyumlu raporlar çalışabilsin.

`SurumGecmisi` için önerilen alanlar:

```text
Surum
DosyaAdi
Checksum
BaslangicUtc
BitisUtc
ApiSurum
Durum
```

ERP şema imzası ile API'nin kendi günlük veritabanı migration sürümü ayrı kavramlar olarak yönetilmeli.

---

### 14. Saklama süresi, indeksler ve performans tahminleri ölçüme dayanmıyor

**Yüksek · Güven düzeyi kesin**

“Bir INSERT”, “~0” ve “küçük parçalar halinde silinir, kilit tutmaz” ifadeleri düzeltilmeli.

Başarı günlüğünün maliyeti şunları kapsar:

- JSON üretimi
- İkinci veritabanının transaction log yazımı
- İndeks güncellemeleri
- Transaction süresinin uzaması
- ERP kilitlerinin daha uzun tutulması
- Büyük silme ve güncelleme kayıtlarının taşınması

Örnek kapasite hesabı, indeks ve diğer giderler hariç:

| Günlük işlem | Ortalama kayıt | 2 yıllık ham veri |
|---:|---:|---:|
| 500 | 2 KB | 0,73 GB |
| 1.000 | 5 KB | 3,65 GB |
| 3.000 | 5 KB | 10,95 GB |
| 5.000 | 10 KB | 36,50 GB |

Dolayısıyla sabit iki yıllık saklama süresi her müşteride uygulanamayabilir.

**Önerilen indeksler**

```text
IslemGunlugu
  PK CLUSTERED (Id)
  (FirmaId, Tablo, KayitId, ZamanUtc DESC, Id DESC)
  (FirmaId, KullaniciId, ZamanUtc DESC, Id DESC)
  (KayitNo)
  (ZamanUtc, Id)

HataGunlugu
  PK CLUSTERED (Id)
  UNIQUE (OlayId)
  (FirmaId, ZamanUtc DESC, Id DESC)
  (KayitNo)
  (ZamanUtc, Id)

SemaGunlugu
  (FirmaId, Nesne, ZamanUtc DESC)
```

Gerçek sorgu planlarına göre gereksiz indeksler kaldırılmalı. Büyük JSON kolonları indekslere dahil edilmemeli.

Temizlik işlemi için:

- SQL Server Agent bağımlılığı oluşturmayın. Express için Windows hizmetindeki `BackgroundService` yeterli.
- Küçük transaction'larla silin.
- Başlangıçta 500–1.000 satırlık parçalar deneyin.
- Kilit beklemelerini ve log büyümesini ölçün.
- Hizmet kapalıyken kaçan temizliği sonraki açılışta tamamlayın.
- Düzenli `SHRINK` uygulamayın.
- Saklama süresine ek kapasite ve arşiv politikası belirleyin.

Silme işlemi kilit alır. Küçük parçalar yalnızca bu etkinin sınırlandırılmasına yardımcı olur.

---

### 15. Saat, firma, kayıt kimliği ve test kapsamı birlikte netleştirilmeli

**Orta · Güven düzeyi kesin**

`SYSDATETIME()` sunucunun yerel saatini kaydeder. Saat dilimi değişiklikleri ve farklı müşteri sunucuları arasında karşılaştırma sorunları oluşabilir.

Önerilen ortak alanlar:

| Alan | Öneri |
|---|---|
| `OlayId` | `uniqueidentifier` |
| `KayitNo` | İstek ilişkilendirme kimliği |
| `IslemId` | Mantıksal yazma kimliği |
| `ZamanUtc` | `datetime2(3)` ve `SYSUTCDATETIME()` |
| `FirmaId` | Verim firma kimliği |
| `Veritabani` | Gerçek hedef veritabanı |
| `MaliYil` | Doğrulanmış firma/yıl bilgisi |
| `KurulumId` | Kuruluma ait kalıcı kimlik |
| `ApiSurum` | Uygulama sürümü |
| `SemaSurum` | İşlem sırasında doğrulanmış imza sürümü |

Aynı `KayitId` farklı firmalarda ve mali yıllarda bulunabilir. Kayıt geçmişi sorgularında firma kapsamı zorunlu olmalı.

Mevcut `TraceIdentifier` korunabilir. Kalıcı olay kimliği olarak ayrıca GUID kullanılmasını öneriyorum.

Faz planındaki T5 testinin “iz bırakmaz” ifadesi de netleştirilmeli. Reddedilen işlem ERP verisinde ve başarı günlüğünde değişiklik bırakmamalı, hata günlüğünde ise doğru sonuçla bulunmalıdır.

---

# Önerdiğim nihai mimari

SQL Server 2014 Express üzerinde mevcut teknoloji yığınıyla uygulanabilecek en dengeli yapı aşağıdaki gibidir.

```text
HTTP İsteği
    │
    ├── YazmaGunluguMiddleware
    │     └── KayitNo + YazmaIzi
    │
    ├── Kimlik / Yetki / Firma kontrolü
    │
    ├── SemaUyumlulukServisi
    │
    └── YazmaVeritabani.Islem
          │
          ├── Tek SqlConnection
          ├── Tek SqlTransaction
          │
          ├── ERP işlemleri
          ├── ERP trigger zinciri
          ├── Gerçek değişiklik özeti
          ├── VerimApi.IslemGunlugu
          │
          └── Commit
                │
                ├── Başarılı → HTTP yanıtı
                │
                └── Hata / belirsiz sonuç
                      │
                      ├── Rollback denemesi
                      ├── Güvenli hata kaydı
                      ├── Yerel kalıcı dosya
                      └── Arka plan aktarımı
                              ↓
                       VerimApi.HataGunlugu
```

## Daha basit bir alternatif

İlk müşteri sürümünde aşağıdaki üç katman yeterli olabilir.

| Katman | Uygulama |
|---|---|
| Başarı günlüğü | Aynı transaction içinde `VerimApi.IslemGunlugu` |
| Hata günlüğü | Maskelenmiş, yapılandırılmış, ayrı Serilog JSON dosyası |
| Şema bekçisi | API içindeki doğrulanmış imzalar ve periyodik kontrol |

Hata kayıtlarının SQL'e aktarılması ve yönetim ekranı sonraki sürüme bırakılabilir. Böylece ilk sürümde kuyruk, tekrar aktarım, SQL hata tablosu ve ikinci bağlantı yönetimi sadeleşir.

Ancak hata kayıtlarının uzun süreli ve sorgulanabilir olması zorunluysa kalıcı dosya ve SQL aktarıcısı yaklaşımını tercih ederim.

# Faz planına önerilen eklemeler

Günlük altyapısını Faz 8'e bırakmayın. İlk iş modülünden önce doğrulanması gereken bir çekirdek özelliktir.

| Faz | Eklenecek iş | Öncelik |
|---|---|---|
| 0.6 | Transaction sonucu ve idempotency | Kritik |
| 0.7 | Başarı günlüğü ve atomiklik | Kritik |
| 0.8 | Veri maskeleme politikası | Kritik |
| 0.9 | Hata yakalama, adım izi, kalıcı hata kaydı | Kritik |
| 0.10 | Şema bekçisi ve işlem bağımlılıkları | Kritik |
| 0.11 | Migration ve SQL yetki ayrımı | Yüksek |
| 0.12 | Kapasite, temizlik ve sağlık kontrolü | Yüksek |
| 0.13 | Günlük altyapısının dayanıklılık testleri | Kritik |

## Üretime çıkmadan önce zorunlu kabul testleri

Bu testler yalnızca açıkça onaylanmış, izole yazma test kopyalarında yapılmalıdır.

| Test | Beklenen sonuç |
|---|---|
| Başarılı ERP işlemi | Bir başarı kaydı |
| Trigger hatası | ERP değişikliği yok, başarı kaydı yok, hata kaydı var |
| Günlük INSERT yetkisi yok | ERP değişikliği yok, 503 |
| Günlük veritabanı dolu | ERP değişikliği yok, 503 |
| Commit sırasında bağlantı kopması | Sonuç belirsizliği doğru yönetiliyor |
| Aynı idempotency anahtarıyla tekrar | İkinci belge oluşmuyor |
| Kuyruk dolu | Kayıt sessizce kaybolmuyor |
| Windows hizmeti kapanışı | Bekleyen kayıtlar korunuyor |
| Zorla sonlandırma ve yeniden açılış | Kalıcı kayıtlar tekrar aktarılıyor |
| Kritik trigger değişikliği | Yalnız etkilenen işlemler duruyor |
| Zararsız nullable kolon eklenmesi | Gereksiz işlem engeli oluşmuyor |
| Aynı kayıt ID'si, iki firma | Günlükler birbirine karışmıyor |
| Parola ve kişisel veri içeren hata | Hiçbir kayıt kanalına hassas içerik sızmıyor |
| Eşzamanlı 100+ satırlı belgeler | Tutarlılık korunuyor, gecikme ölçülüyor |

---

**Son kararım:** Ayrı `VerimApi` veritabanını ve aynı bağlantı üzerinden atomik başarı günlüğünü kesinlikle korurdum. İlk olarak commit belirsizliği, idempotency, maskeleme ve günlük veritabanı arızasındaki davranışı çözüp ardından stok modülünün eşitlik testlerine geçerdim.

Mevcut tasarımın en tehlikeli varsayımı, exception oluşmasının işlemin kesinlikle geri alındığını gösterdiği varsayımıdır. Finansal ERP yazma API'sinde bu ayrım, günlük tasarımının kendisinden bile daha önemlidir.