# Yazma API’si günlük altyapısı — bağımsız kod denetimi

**Karar: Mevcut haliyle müşteri ortamına dağıtılmasını önermiyorum.**

Toplam **26 bulgu** tespit ettim.

| Önem | Sayı |
|---|---:|
| Kritik | 3 |
| Yüksek | 10 |
| Orta | 10 |
| Düşük | 3 |

Denetim, paylaştığınız kaynak kod üzerinden statik olarak yapıldı. Yerel kabuk erişimi ortam politikasıyla engellendi ve GitHub üzerinden ürün dosyalarına erişilemedi. Bu nedenle derleme, SQL Server 2014 üzerinde çalıştırma ve eşzamanlı yük testi yapamadım. Satır numaraları mesajınızdaki dosyaların başlangıcına göredir. Paylaşılmayan uç nokta kodlarına bağlı bulguları ayrıca belirttim.

## 🔴 Kritik

### K1 — Commit edilmiş işlem geri alınmış veya belirsiz gösterilebiliyor

**Dosya:** `YazmaVeritabani.cs:150-181`, `HataGunlugu.cs:213-239`

`commitBasladi` değişkeni commit başarıyla tamamlandıktan sonra da `true` kalıyor.

```csharp
commitBasladi = true;
await tx.CommitAsync();
iz.Sonuc = IslemSonucu.Basarili;
log.LogInformation(...);
return sonuc;
```

İki ayrı hata senaryosu var.

1. Commit başarılı olur, ardından loglama istisna üretirse ikinci `catch` çalışır. Kesin başarılı işlem `SonucBelirsiz` olarak işaretlenir.
2. Commit başarılı olur, `Calistir` döner, HTTP yanıtı oluşturulurken hata oluşur. `Kaydet` içindeki koşul `Basarili` sonucunu dışladığı için hata günlüğüne `GeriAlindi` yazılır.

İkinci senaryoda aynı `OlayId` için işlem günlüğü başarı, hata günlüğü geri alma gösterebilir. İstemci yeniden belge oluşturmaya çalışabilir.

**Düzeltme:** Commit öncesi, commit çağrısı ve commit sonrası kodu ayrı bloklara ayırın. `SonucBelirsiz` yalnız `CommitAsync` çağrısının hata yolunda atanmalı.

```csharp
try
{
    await tx.CommitAsync();
}
catch (Exception ex)
{
    iz.Sonuc = IslemSonucu.SonucBelirsiz;
    iz.HataliAdim = "Commit";
    iz.Hata = ex;
    iz.SqlHatalariniAl(ex);
    throw new SonucBelirsizHatasi(ex);
}

iz.Sonuc = IslemSonucu.Basarili;
```

Commit sonrası HTTP hatasında işlem sonucu `Basarili` korunmalı. HTTP teslim hatası ayrı alan veya olay türüyle kaydedilmeli.

Ayrıca `CommitAsync` tarafından üretilen her istisnanın bağlantı kopması olduğu varsayılmamalı. Kesin başarısız olduğu bilinen durumlar ayrıştırılmalı.

---

### K2 — Okunamayan şema doğrulanmış imza olarak kabul edilebiliyor

**Dosya:** `SemaBekcisi.cs:247-255, 346-359`, `GelistirmeUclari.cs:22-36`

Kontrol sırası hatalı.

```csharp
if (beklenenler.Any(b => b.Imza == g.Imza))
    return new(SemaSeviyesi.Tamam, "", g.Imza);

if (g.Tur == "?")
    return new(SemaSeviyesi.Durdur, ...);
```

Tanımı okunamayan bütün SP ve fonksiyonların imzası `"?"` oluyor.

Geliştirme ucu da okunamayan nesneleri imza dosyasına kaydedebiliyor.

**Senaryo:**

- İmza üretiminde SQL hesabının `VIEW DEFINITION` yetkisi eksik.
- SP tanımı `NULL` geliyor.
- İmza dosyasına `"?"` kaydediliyor.
- Müşteride de tanım okunamıyor.
- `"?" == "?"` karşılaştırması başarılı.
- Bekçi `Tamam` döndürüyor.

Trigger tanımı okunamayan tabloda da aynı mantıksal açık var.

SQL Server, metadata yetkisine göre nesne tanımlarını `NULL` döndürebilir. [Microsoft metadata görünürlüğü](https://learn.microsoft.com/en-us/sql/relational-databases/security/metadata-visibility-configuration?view=sql-server-ver17)

**Düzeltme:**

```csharp
if (g is null)
    return new(SemaSeviyesi.Durdur, "Nesne yok", null);

if (g.Tur == "?" || g.Imza == "?")
    return new(SemaSeviyesi.Durdur,
        "Nesne tanımı okunamıyor", null);
```

Bu kontroller eşitlikten önce yapılmalı.

Ek olarak:

- İmza üretimi eksik veya okunamayan nesne varsa tamamen reddedilmeli.
- Mevcut `sema-imzalari.json` içindeki geçersiz imzalar temizlenmeli.
- ERP hesabının gerekli metadata okuma yetkileri kurulumda doğrulanmalı.

---

### K3 — Kişisel veri ve parola maskelemesi bütün kayıt kanallarını kapsamıyor

**Dosya:** `GunlukVeriPolitikasi.cs:20-26, 41-70, 88-93`, `YazmaVeritabani.cs:114, 135-141, 187-192`, `HataGunlugu.cs:169-175, 231-239`

Birbirinden bağımsız sızıntı yolları bulunuyor.

| Kanal | Sorun |
|---|---|
| `Degisiklik` | `STOKADI`, `ACIKLAMA`, `OZELKOD` serbest metin olarak kaydediliyor. |
| `Sonuc` | Dönen `T` nesnesinin tamamı kontrolsüz JSON'a çevriliyor. |
| `IstekOzeti` | JSON alan adları doğrudan saklanıyor. |
| SQL hatası | Tırnaksız değerler, farklı dildeki hata mesajları ve özel trigger mesajları maskelenmeyebilir. |
| Serilog | Tekrar anahtarı açık biçimde yazılıyor. |
| HTTP bilgileri | `User-Agent` ve gerçek URL yolu doğrudan saklanıyor. |
| Uygulama hataları | Özel exception sınıflarının mesajları güvenli kabul ediliyor. |

Örneğin trigger'ın ürettiği tırnaksız bir hata mesajı mevcut regex'lerden değişmeden geçebilir.

Ayrıca `SqlException.Number` ilk SQL hatasının numarasıdır. `SqlException.Message` birden fazla hata mesajı içerebilir. İlk numaranın güvenli olması bütün mesajın güvenli olduğunu kanıtlamaz.

**Düzeltme:**

- SQL hatalarında varsayılan olarak numara, durum, sınıf, nesne ve satır saklayın.
- Mesaj gerekiyorsa numaraya göre güvenli sabit açıklama üretin.
- Serbest metin kolonlarını ayrıca sınıflandırın.
- Tekrar cevabı için izinli ve sürümlendirilmiş DTO kullanın.
- İstek özetini bilinen DTO alanlarından üretin.
- Tekrar anahtarını teknik loga açık yazmayın.
- Serilog için merkezi maskeleme ve filtreleme uygulayın.
- Gereksiz istemci başlıklarını kaldırın.

Şu anki izin listesi, kayıt altına alınan kolonları sınırlandırıyor. Kolonların içindeki verinin güvenli olmasını garanti etmiyor.

---

## 🟠 Yüksek

### Y1 — Idempotency-Key zorunluluğu altyapıda uygulanmıyor

**Dosya:** `YazmaVeritabani.cs:67-71, 99-119`, `HataGunlugu.cs:178-182`

Sadece gönderilmiş ve geçersiz anahtar reddediliyor. Hiç gönderilmeyen anahtar kabul ediliyor.

**Senaryo:** Belge oluşturan uç ayrıca kontrol yapmıyorsa anahtarsız istek commit edilir. İstemci cevabı alamaz ve tekrar gönderirse ikinci belge oluşturulur.

Paylaşılmayan `StokYazmaUclari` içerisinde ayrıca kontrol bulunup bulunmadığını doğrulayamadım.

**Düzeltme:** İşlem tanımına `TekrarAnahtariZorunlu` özelliği ekleyin. Belge oluşturan işlemlerde kontrolü merkezi olarak `Islem` içerisinde yapın.

Anahtarsız işlemlerde `SonucBelirsizHatasi` mesajı da aynı anahtarla tekrar gönderme talimatı vermemeli.

---

### Y2 — Tekrar kontrolünde günlük erişim hatası 503 yerine 500 dönebiliyor

**Dosya:** `YazmaVeritabani.cs:102-106, 144-148, 158-169, 195-201`

Günlük INSERT işlemi özel `SqlException` bloğuyla korunuyor. Tekrar kontrolünde yapılan SELECT aynı korumaya sahip değil.

**Senaryo:** Bekçi son kontrolde günlük veritabanını erişilebilir buldu. Ardından veritabanı kapandı. Anahtarlı istek geldiğinde SELECT hata verir.

Örneğin 942 numaralı hata `Cevir` üzerinden `SorguHatasi` olur ve HTTP 500 dönebilir.

**Düzeltme:** Günlük SELECT ve INSERT işlemleri için ortak hata dönüşümü kullanın. Günlük bağımlılığının erişim, yetki ve kapasite hataları 503 üretmeli.

ERP değişikliğinin korunması mevcut transaction yapısında devam eder. Sorun hata sınıflandırması ve istemci sözleşmesindedir.

---

### Y3 — Gövde tamponlaması sınırsız büyüyebiliyor ve kimlik doğrulamasından önce çalışıyor

**Dosya:** `HataGunlugu.cs:160, 183-195`, `Program.cs:137-151, 169-171`

```csharp
ctx.Request.EnableBuffering(EnCokGovde);
```

Buradaki `int` parametre maksimum gövde boyutu anlamına gelmiyor. Bellekten diske geçiş eşiğini belirliyor.

[ASP.NET Core EnableBuffering parametreleri](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.http.httprequestrewindextensions.enablebuffering)

Ardından gövde tekrar `MemoryStream`, `ToArray()` ve JSON ayrıştırma üzerinden kopyalanıyor.

Üstelik .NET 10 `FileBufferingReadStream`, 1 MiB eşik verildiğinde havuzdan başlangıçta bu büyüklükte tampon kiralayabiliyor. [Kaynak kod](https://github.com/dotnet/aspnetcore/blob/v10.0.0/src/Http/WebUtilities/src/FileBufferingReadStream.cs)

**Senaryo:** Çok sayıda eşzamanlı istek, kimlik doğrulaması yapılmadan önce yüksek bellek, geçici disk ve CPU tüketir.

**Düzeltme:**

- Kestrel ve uç nokta seviyesinde gövde sınırı belirleyin.
- `Content-Length` ve parçalı aktarımlarda gerçek okunan boyutu denetleyin.
- Örneğin `EnableBuffering(32 * 1024, 1024L * 1024)` kullanın.
- Limit aşımını 413 olarak sonuçlandırın.
- Gövde okuma işini kimlik ve yetki kontrollerinden sonraya taşıyın.
- Hash ve özet üretiminde gereksiz kopyaları kaldırın.

Dıştaki hata günlüğü ara katmanı 401/403 kaydı amacıyla yerinde kalabilir.

---

### Y4 — Gövde özetleme hataları hem hata yakalayıcıyı hem hata günlüğünü atlıyor

**Dosya:** `HataGunlugu.cs:183-206`, `GunlukVeriPolitikasi.cs:74-95`, `Program.cs:137-151`

İstek gövdesi okuma işlemi `try/finally` öncesinde çalışıyor. `UseExceptionHandler` da bu ara katmanın içerisinde kalıyor.

Ayrıca:

```csharp
e.EnumerateObject().Take(100).ToDictionary(...)
```

JSON içinde aynı isimli iki özellik bulunursa `ToDictionary` `ArgumentException` üretir. Kod yalnız `JsonException` yakalıyor.

[ToDictionary istisna davranışı](https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.todictionary?view=net-10.0)

**Senaryo:** Yinelenen JSON alanı, gövde okunurken istemci bağlantısının kesilmesi veya geçici dosya hatası oluşur. İstek merkezi hata kaydı oluşturulmadan sonuçlanabilir.

**Düzeltme:** Ara katmanı ikiye ayırın.

```text
KayitNo
Yazma izi ve finally
Serilog istek günlüğü
UseExceptionHandler
Kimlik / Yetki / Sınırlandırma
Gövde özeti ve tekrar anahtarı
Uç nokta
```

JSON özetleme işlemi de yinelenen alanları kontrollü reddetmeli veya güvenli biçimde işlemeli.

---

### Y5 — Tek bozuk JSONL satırı bütün hata aktarımını durdurabiliyor

**Dosya:** `HataGunlugu.cs:98-149`

Aktarıcı bütün bekleyen satırları tek seferde deserialize ediyor.

```csharp
.Select(s => JsonSerializer.Deserialize<HataKaydi>(s, ...))
.ToList();
```

`catch` bütün dosya döngüsünü kapsıyor.

**Senaryo:**

1. Hizmet satır yazımının ortasında zorla kapatılır.
2. Dosyanın sonunda yarım JSON kalır.
3. Hizmet yeniden açılır.
4. Yeni JSON yarım JSON'un arkasına eklenir.
5. İki kayıt tek bozuk satır haline gelir.
6. Aktarıcı her 30 saniyede aynı satırda hata verir.
7. Sonraki günlerin dosyaları da aktarılamaz.

Mevcut son `\n` kontrolü eşzamanlı devam eden yazmayı karşılıyor. Çökmeden kalmış yarım satırı kurtarmıyor.

**Düzeltme:**

- Başlangıçta dosyanın son satır bütünlüğünü denetleyin.
- Bozuk veya yarım kaydı ayrı karantina dosyasına alın.
- Satır bazlı ayrıştırma ve hata yönetimi uygulayın.
- Problemli dosyanın sonraki dosyaları engellemesini önleyin.
- Karantinaya alınan kayıtlar için sağlık alarmı üretin.

---

### Y6 — Kolon uzunluğu hatası aktarımı kalıcı olarak kilitleyebiliyor

**Dosya:** `GunlukVeriPolitikasi.cs:100`, `HataGunlugu.cs:123-131, 231-239`, `001-gunluk.sql:50-68`

```csharp
s.Length <= n ? s : s[..n] + "…";
```

`n = 1000` olduğunda sonuç **1001 karakter** oluyor.

SQL tarafında:

```sql
Mesaj nvarchar(1000)
```

Benzer şekilde `Yontem varchar(10)`, `HataSinifi varchar(100)` ve `Adim nvarchar(200)` alanları merkezi uzunluk kontrolünden geçmiyor.

**Senaryo:** Uzun bir SQL hata mesajı diske başarıyla kaydedilir. SQL aktarımında truncation hatası oluşur. Konum ilerlemediği için aynı kayıt devamlı denenir.

**Düzeltme:**

```csharp
public static string Kisalt(string s, int n) =>
    s.Length <= n ? s : s[..(n - 1)] + "…";
```

Bütün alanların sınırlarını tek bir yerde SQL şemasıyla uyumlu hale getirin. Geçici SQL hatalarıyla kalıcı veri biçimi hatalarını ayırın.

---

### Y7 — Bekçi bazı kritik ERP değişikliklerini hiç algılamıyor

**Dosya:** `SemaBekcisi.cs:13-21, 302-359, 279-286`

İmza kapsamı tasarımdan eksik.

| Özellik | Mevcut durum |
|---|---|
| Kolon collation | Yok |
| FK kaynak kolonları | Yok |
| FK hedef kolonları | Yok |
| FK güncelleme davranışı | Yok |
| UNIQUE indeks filtresi | Yok |
| CHECK/FK güvenilirlik durumu | Yok |
| Trigger devre dışı durumu | Bütün trigger'larda yok |
| Normal indeksler | Yok |
| Yerel `__` nesne sınıflandırması | Yok |
| Modülün gerçek SQL nesne türü | Tek `Modul` değerine indirgeniyor |

**Senaryo:** Aynı isimli FK, aynı hedef tabloya farklı kolon üzerinden bağlanacak şekilde değiştirilir. Mevcut imza aynı kalabilir.

Daha önemli bir örnek, belge toplamlarını veya stok hareketini üreten kritik trigger'ın kapatılmasıdır. Bekçi `Tamam` döndürmeye devam eder.

**Düzeltme:** `sys.foreign_key_columns`, `collation_name`, `filter_definition`, `is_not_trusted` ve gereken diğer metadata alanlarını imzaya ekleyin.

Açık/kapalı durumu yalnız belgelenmiş değişken trigger listesinde istisna olmalı. Diğer kritik trigger'ların durumu denetlenmeli.

---

### Y8 — Şema bekçisi yanlış nesneyi doğrulayabiliyor

**Dosya:** `SemaBekcisi.cs:302-305, 341-359`, `YazmaVeritabani.cs:326-336`

Metadata sorgusunda şema adı bulunmuyor.

```sql
WHERE o.name IN @liste
```

Sonuç sözlüğü yalnız nesne adıyla oluşturuluyor.

**Senaryo:** `dbo.STOKKART` ve başka bir şemadaki `STOKKART` aynı veritabanında bulunuyor. Son işlenen nesne önceki sonucu eziyor. Sorguda belirli bir sıralama da yok.

ERP sorgularının bir kısmı şema belirtmeden çalıştığı için doğrulanan nesneyle kullanılan nesne farklı olabilir.

**Düzeltme:** Nesne kimliğini `şema + nesne adı + tür` olarak tanımlayın. ERP işlemlerinde gerçek şemayı açıkça kullanın. Birden fazla eşleşme varsa doğrulamayı durdurun.

---

### Y9 — Kurulumun API hesabı oluşturma bölümü T-SQL sözdizimi hatası içeriyor

**Dosya:** `Gunluk-Kur.ps1:97-103`

```sql
EXEC('CREATE USER ' + QUOTENAME(@h)
    + ' FOR LOGIN ' + QUOTENAME(@h));
```

Dinamik `EXEC(...)` içinde bu biçimde fonksiyon çağrısı birleştirilemez. SQL metni önceden değişkende hazırlanmalı. [EXECUTE sözdizimi](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/execute-transact-sql?view=sql-server-ver17)

Ayrıca login bulunamadığında `RAISERROR` sonrasında işlemi açıkça durduran kontrol bulunmuyor.

**Senaryo:** Yönetici `-ApiHesabi` ile kurulumu çalıştırır. Veritabanı ve sürüm kaydı oluşur ancak hizmet kullanıcısının üyelik işlemi başarısız olur.

**Düzeltme:**

- `QUOTENAME` ile hazırlanan komutu önce `nvarchar(max)` değişkene atayın.
- Ardından `EXEC(@sql)` kullanın.
- Giriş yoksa `THROW` veya `RAISERROR` ardından `RETURN` kullanın.
- Kullanıcının SID eşleşmesini doğrulayın.
- Rol üyeliğini kontrol ederek `ALTER ROLE ... ADD MEMBER` kullanın.

`ALTER ROLE ... ADD MEMBER`, SQL Server 2012 ve sonrasında destekleniyor. [Microsoft ALTER ROLE](https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-role-transact-sql?view=sql-server-ver17)

---

### Y10 — Ayrı yazma hesabı zorunluluğu uygulanmıyor

**Dosya:** `YazmaVeritabani.cs:73-79`, `HataGunlugu.cs:22-27`, `SemaBekcisi.cs:220-225`, `Program.cs:191-201`

```csharp
string.IsNullOrWhiteSpace(_a.Yazma.Baglanti)
    ? _a.SistemBaglanti
    : _a.Yazma.Baglanti;
```

Tasarım belgesinde yazma bağlantısı ayrı ve zorunlu.

**Senaryo:** Kurulumda yazma bağlantısı eksik bırakılıyor. Sistem bağlantısı yüksek yetkili bir SQL hesabıysa yazma, günlük ve temizlik işlemleri bu hesap üzerinden çalışıyor.

`sysadmin` ve veritabanı sahibi için normal izin denetimleri atlanabilir. Bu durumda günlük tablosundaki `DENY` beklenen korumayı sağlamaz. [SQL Server izin denetimi](https://learn.microsoft.com/en-us/sql/relational-databases/security/permissions-database-engine?view=sql-server-ver17)

**Düzeltme:** Yazma açıkken ayrı bağlantı zorunlu olmalı. Bağlantı veya yetki doğrulaması başarısızsa raporlama açık kalmalı, yazma kapatılmalı.

Kurulumda API hesabının `sysadmin`, `db_owner` ve gereksiz DDL yetkilerine sahip olmadığı doğrulanmalı.

---

## 🟡 Orta

### O1 — Tekrar cevabının dönüştürülmesi başarı durumunu bozabiliyor

**Dosya:** `YazmaVeritabani.cs:107-115, 140`

```csharp
iz.TekrarCevabi = true;
iz.Sonuc = IslemSonucu.Basarili;
return JsonSerializer.Deserialize<T>(
    onceki.Sonuc ?? "null",
    JsonSerializerOptions.Web)!;
```

**Senaryo:** API güncellemesiyle DTO değişiyor. Eski sonuç yeni `T` tipine dönüştürülemiyor veya bazı alanlar varsayılan değer alıyor.

Başarı durumu dönüşümden önce atanmış oluyor. `!` çalışma zamanında `null` kontrolü sağlamıyor.

Ayrıca yalnız gövde saklanıyor. HTTP durum kodu, `Location` ve diğer gerekli cevap bilgileri korunmuyor.

**Düzeltme:** Sürümlendirilmiş tekrar cevabı sözleşmesi oluşturun. Dönüşüm ve doğrulama tamamlandıktan sonra başarı durumunu atayın. Uygun uçlarda saklanan güvenli JSON doğrudan döndürülebilir.

Eski cevap okunamadığında ERP işlemi yeniden çalıştırılmamalı.

---

### O2 — Tekrar anahtarının SQL karşılaştırma semantiği ve performansı belirsiz

**Dosya:** `YazmaVeritabani.cs:103-106`, `001-gunluk.sql:17, 27, 39`

`TekrarAnahtari varchar(100)` veritabanının varsayılan collation ayarını kullanıyor.

**Senaryo:** Büyük/küçük harf duyarsız veritabanında uygulamanın ayrı kabul ettiği iki anahtar SQL tarafından aynı değerlendirilebilir.

Dapper standart `string` parametrelerini `DbType.String` olarak gönderir. `varchar` kolonlarla karşılaştırmada örtük dönüşüm ve bazı collation/plan kombinasyonlarında indeks taraması oluşabilir. [Dapper tür eşlemesi](https://github.com/DapperLib/Dapper/blob/main/Dapper/SqlMapper.cs)

`UPDLOCK, HOLDLOCK` nedeniyle geniş tarama beklenenden fazla kilit oluşturabilir.

**Düzeltme:**

- Anahtar için açık bir `BIN2` karşılaştırma kuralı belirleyin.
- `Islem` ve `TekrarAnahtari` parametrelerini uygun uzunlukta ANSI `DbString` olarak gönderin.
- Gerçek execution plan üzerinde `Index Seek` ve kilit kapsamını doğrulayın.

---

### O3 — Tekrar anahtarıyla eski sonuca erişim yetki denetimini atlayabilir

**Dosya:** `YazmaVeritabani.cs:99-119`

Tekrar cevabı `is_(b)` çalıştırılmadan dönüyor.

**Senaryo:** Kayda özel bir yetki kontrolü işlem delegesi içinde yapılıyorsa, aynı firma ve işlem kapsamındaki başka bir kullanıcı aynı anahtar ve içerikle eski cevabı alabilir.

Uç noktaların yetki kontrolleri paylaşılmadığı için bu risk koşulludur.

**Düzeltme:** Firma, işlem ve gerekiyorsa kayıt erişim yetkisi tekrar cevabından önce doğrulanmalı. Tekrar kaydında ilk işlemi yapan kullanıcı bilgisi dikkate alınmalı.

Firma kapsamındaki benzersizlik kuralı korunabilir.

---

### O4 — Rollback başarısızlığı sessizce yok sayılıyor

**Dosya:** `YazmaVeritabani.cs:158-169`

```csharp
try
{
    if (tx.Connection is not null)
        await tx.RollbackAsync();
}
catch { }
```

`XACT_ABORT ON` her hata türünde transaction'ın zaten geri alındığını garanti etmez. Örneğin derleme hataları bu ayarın kapsamında değildir. [SET XACT_ABORT](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-xact-abort-transact-sql?view=sql-server-ver17)

**Senaryo:** Komut hata verir. Rollback sırasında bağlantı sorunu oluşur. İkinci hata tamamen kaybolur ve teknik log doğrudan geri alındı yazar.

**Düzeltme:** Asıl istisnayı koruyarak rollback sonucunu ayrıca kaydedin. Bağlantı ve transaction'ın sonlandırılmasını garanti edin.

Commit hiç gönderilmediyse sırf rollback başarısız oldu diye `SonucBelirsiz` atanmasına gerek yok. Geri alma komutunun doğrulanamadığı ayrıca belirtilmeli.

---

### O5 — İşlem günlüğü INSERT sonucunda bir satır şartı denetlenmiyor

**Dosya:** `YazmaVeritabani.cs:126-142, 257-270`

İşlem kaydı için `b.Komut` kullanılıyor ve dönen sayı yok sayılıyor.

**Senaryo:** Günlük tablosunun davranışı ileride değişir veya beklenen INSERT sıfır satır etkiler. Kod SQL istisnası oluşmadığı sürece commit aşamasına geçer.

Mevcut standart tablo tanımında olağan INSERT için bu düşük olasılıklıdır. Ancak temel günlük garantisi kodda açıkça korunmuyor.

**Düzeltme:** Etkilenen satır sayısı kesinlikle bir olmalı. Aksi durumda 503 ve rollback uygulanmalı. Mevcut `TekSatir` doğrudan kullanılırsa 409 ürettiği için günlük kaydına özel kontrol gerekli.

---

### O6 — Aktarıcı büyük dosyalarda aşırı bellek kullanıyor ve konum dosyası dayanıklı değil

**Dosya:** `HataGunlugu.cs:104-137`

Bekleyen dosyanın tamamı belleğe alınıyor.

```csharp
veri = new byte[uzunluk - konum];
```

Ardından UTF-8 dönüşümü, `Split` ve tüm nesnelerin oluşturulması geliyor.

**Senaryo:** SQL birkaç gün kapalı kaldığında büyük bir JSONL dosyası oluşur. Hizmet yeniden açıldığında aktarım yüksek bellek tüketir. Tekrar başlatma aynı sorunu tekrarlayabilir.

`.konum` dosyası doğrudan üzerine yazılarak güncelleniyor. Kesintide geçersiz veya kısmi sayısal değer kalabilir. Konumun dosya uzunluğundan büyük olması da denetlenmiyor.

**Düzeltme:**

- Satır bazlı ve sınırlı büyüklükte aktarım yapın.
- Her başarılı grup sonrası ilerlemeyi kaydedin.
- Konum dosyasını geçici dosya ve atomik değiştirme yoluyla güncelleyin.
- Konumun geçerli satır sınırında olduğunu doğrulayın.
- Şüpheli durumda güvenli biçimde baştan tarayın.

`OlayId` benzersizliği yeniden aktarımlarda çift kaydı önlemek için korunmalı.

---

### O7 — Hata deposu arızası raporlama hizmetinin açılışını engelleyebilir

**Dosya:** `HataGunlugu.cs:50-54, 76-83, 93-95`, `Program.cs:77-79`

`KaliciHataDeposu` oluşturucusunda doğrudan `Directory.CreateDirectory` çağrılıyor.

Aktarıcı her durumda hosted service olarak kayıtlı. `Yazma.Acik` kontrolü nesne oluşturulduktan sonra yapılıyor.

**Senaryo:** Windows hizmeti hesabının günlük klasörüne erişim yetkisi yok. Yazma kapalı olsa bile bağımlılık oluşturulurken hata oluşur ve uygulama açılışı kesilebilir.

Ek olarak yazma sonradan kapatılırsa eski bekleyen hata dosyaları aktarılmıyor.

**Düzeltme:** Hata deposunun hazırlanmasını kontrollü başlatma aşamasına taşıyın. Disk yazma testi başarısızsa yazmayı kapatıp raporlamayı çalışır bırakın. Bekleyen dosya aktarımı için ayrı etkinlik ayarı kullanın.

---

### O8 — Şema kontrolü eşzamanlı isteklerde gereksiz şekilde tekrar çalışıyor

**Dosya:** `SemaBekcisi.cs:69-90, 115-149, 171-217`

```csharp
if (!_durum.TryGetValue(...) || ...)
{
    await Denetle(CancellationToken.None);
}
```

`SemaphoreSlim` aynı anda iki taramayı engelliyor. Kuyrukta bekleyen istekler kilidi aldıktan sonra imza yaşını tekrar denetlemiyor.

**Senaryo:** İmza eskidiğinde aynı anda 30 istek gelir. Otuz istek de kontrol gereğine karar verir. Her biri sırasıyla bütün izinli veritabanlarını yeniden tarayabilir.

İstek tek firmaya ait olsa bile ilgisiz bir firmanın bağlantı zaman aşımını bekleyebilir.

**Düzeltme:**

- Kilit alındıktan sonra güncelliği tekrar kontrol edin.
- Firma bazında devam eden kontrolün `Task` nesnesini paylaşın.
- İstek yolunda yalnız gerekli firmayı denetleyin.
- Sınırlı bekleme ve iptal mekanizması ekleyin.
- Günlük veritabanı durumuyla firma durumunu tutarlı bir görüntü halinde yayımlayın.

`await` nedeniyle iş parçacığı senkron olarak bloke edilmiyor. Ancak HTTP isteğinin tamamlanması tüm kontrolün bitmesine bağlı.

---

### O9 — Şema karşılaştırması bazı tehlikeli değişiklikleri yalnız uyarı kabul ediyor

**Dosya:** `SemaBekcisi.cs:255-290`

```csharp
if (b.Kisitlar != g.Kisitlar)
    notlar.Add((SemaSeviyesi.Uyar,
        "kısıt/indeks değişmiş"));
```

PK, UNIQUE, FK ve CHECK tek hash altında toplanmış. Her değişikliğe aynı önem veriliyor.

**Senaryo:** Benzersizliği sağlayan bir indeks kaldırılıyor veya kullanılan zorunlu kolonun default değeri değiştiriliyor. Bekçi işlemi durdurmayabilir.

Birden fazla doğrulanmış sürümde en düşük önem seviyesinin seçilmesi de farklı sürümlerin nesnelerinden oluşan, birlikte test edilmemiş bir yapı kabul edilmesine neden olabilir.

**Düzeltme:** Kısıtları ayrı yapısal kayıtlar halinde saklayın. Kritik benzersizlik, FK, CHECK ve işlem tarafından kullanılan default değişikliklerinde `Durdur` uygulayın.

Birden fazla ERP sürümü destekleniyorsa birlikte doğrulanmış işlem imzası kümelerini değerlendirin.

---

### O10 — Başarılı işlemde günlük maliyeti kayıt sayısıyla doğrusal artıyor

**Dosya:** `YazmaVeritabani.cs:121-142, 295-337`, `YazmaIzi.cs:21, 57-64`

Her izlenen kayıt için ayrı SELECT çalıştırılıyor.

```csharp
foreach (var (tablo, id, once, yeni) in _izlenen)
{
    var sonra = await Oku(tablo, id);
}
```

**Senaryo:** 100 satırlı bir fatura için başlık ve bütün satırlar izlenirse yalnız son durum okumaları 101 ek SQL komutu gerektirir. Düzenlemede önceki durum okumaları da eklenir.

Ayrıca JSON oluşturma transaction içinde yapıldığı için ERP kilitleri bu sırada tutuluyor.

**Düzeltme:**

- İzlenen kayıtları tabloya göre gruplayın.
- Önceki ve sonraki durumları toplu SELECT ile alın.
- SQL Server 2014 parametre sınırına göre grupları parçalayın.
- Aynı tablo ve kayıt kimliğinin tekrar izlenmesini birleştirin.
- Uzun işlemlerde adım listesinin kesildiğini açıkça kaydedin.

Performans hesabını aşağıda ayrıca verdim.

---

## 🟢 Düşük

### D1 — Kurulum kilidi bütün kurulum sürecini kapsamıyor

**Dosya:** `Gunluk-Kur.ps1:41-64, 67-94, 96-105`

`sp_getapplock` her sürüm dosyası için alınıyor. Veritabanı oluşturma, `SurumGecmisi` oluşturma ve rol üyeliği bu kilidin dışında.

**Senaryo:** İki kurulum aynı anda başlatılırsa ikisi de sürüm tablosunun bulunmadığı sonucuna ulaşabilir. Bir kurulum gereksiz hata alır.

Ayrıca mevcut sürümün `Durum` değeri okunmasına rağmen yalnız checksum kontrol ediliyor.

**Düzeltme:** Kurulumun tamamı için oturum sahipliğinde ortak kilit kullanın. Mevcut sürüm kaydında `Durum = 'Tamam'` koşulunu ve beklenen son sürümü doğrulayın.

`GO` bölme ifadesi mevcut `001-gunluk.sql` için yeterli. Çok satırlı metin, yorum veya `GO 2` içeren ileriki dosyalarda güvenilir bir SQL ayrıştırıcısı gerekli olabilir.

---

### D2 — Günlük sağlık denetimi gerçek doluluğu ölçmüyor

**Dosya:** `SemaBekcisi.cs:128-143`, `001-gunluk.sql:88, 116-120, 134`

`sys.database_files.size` ayrılmış dosya boyutunu gösteriyor. İçeride kullanılan alanı doğrudan göstermiyor.

**Senaryo:** Veritabanı dosyası 9 GB'a büyür. Temizlik sonucunda büyük miktarda alan serbest kalır. Bekçi yine yüzde 90 doluluk alarmı verebilir.

Log dosyası doluluğu, disk alanı ve büyüme hızı izlenmiyor. `SemaGunlugu` temizliğinde yalnız zaman üzerinden kullanılan uygun bir indeks de yok.

**Düzeltme:** Ayrılan alan, kullanılan alan, büyüme kapasitesi ve log kullanımını ayrı izleyin. `SemaGunlugu(ZamanUtc)` indeksini değerlendirin.

Mevcut `sys.database_files` sorgusu için `VIEW DATABASE STATE` yetkisi gerekli değil. Bu görünüm `public` üyeliğiyle okunabilir. [Microsoft sys.database_files](https://learn.microsoft.com/en-us/sql/relational-databases/system-catalog-views/sys-database-files-transact-sql?view=sql-server-ver17)

---

### D3 — Tasarımdaki izlenebilirlik alanlarının bir kısmı uygulanmamış

**Dosya:** `001-gunluk.sql:5-37`, `YazmaIzi.cs:13, 64-79`, `YazmaVeritabani.cs:135-141`, `SemaBekcisi.cs:154-168`, `GelistirmeUclari.cs:34-36`

Eksikler:

- `KurulumId` üretiliyor ancak işlem kaydına bağlanmıyor.
- `ClientConnectionId` SQL hata kaydında bulunmuyor.
- Seri log kayıtlarının tamamında `OlayId` bulunmuyor.
- `SureMs` değeri günlük INSERT ve commit tamamlanmadan hesaplanıyor.
- `Adimlar` 300 kayıt sonrasında sessizce kesiliyor.
- İmza dosyası bir kere yüklendikten sonra yeniden okunmuyor.

**Senaryo:** Geliştirme ucuyla imza dosyası güncellenir. `Denetle` çağrılmasına rağmen `_beklenen` dolu olduğu için eski imza kullanılmaya devam eder. Hizmet yeniden başlatılınca davranış değişir.

**Düzeltme:** İmza dosyasının doğrulanmış yeni sürümünü atomik olarak yükleyin. SQL bağlantı kimliğini, kurulum kimliğini ve işlem sürelerinin kapsamını kaydedin.

---

# Özellikle sorulan mekanizmaların değerlendirmesi

## 1. Transaction ve çapraz veritabanı atomikliği

Aynı SQL Server örneği, aynı `SqlConnection` ve aynı `SqlTransaction` kullanımı doğru.

`YazmaVeritabani.cs:94, 126-142, 227` üzerinden günlük komutu aynı transaction'a katılıyor.

SQL Server aynı örnekteki birden fazla veritabanını kapsayan yerel transaction'larda iç iki aşamalı commit mekanizmasını kullanır. Bu senaryo için ayrıca MSDTC gerekmez. [Microsoft COMMIT TRANSACTION](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/commit-transaction-transact-sql?view=sql-server-ver17)

| Senaryo | Mevcut değerlendirme |
|---|---|
| ERP komutu hata verdi | Rollback yolu mevcut |
| Günlük INSERT SQL hatası verdi | 503 ve rollback |
| Günlük tekrar SELECT hatası verdi | Bazı hatalarda yanlışlıkla 500 |
| Commit sırasında bağlantı koptu | Belirsiz sonuç yaklaşımı doğru |
| Commit sonrası teknik log hata verdi | Yanlış belirsiz sonuç |
| Commit sonrası HTTP hatası | Yanlış geri alındı kaydı |
| Rollback hata verdi | İkinci hata kayboluyor |

## 2. Aynı anahtarla eşzamanlı iki istek

Mevcut kilit yaklaşımında doğrudan bir çift belge oluşturma yarışı tespit etmedim.

`UPDLOCK, HOLDLOCK` ile filtreli benzersiz indeks birlikte kullanılabilir. `HOLDLOCK`, ilgili tablo bakımından `SERIALIZABLE` davranışı sağlar. [SQL Server tablo ipuçları](https://learn.microsoft.com/en-us/sql/t-sql/queries/hints-transact-sql-table?view=sql-server-ver17)

Beklenen akış:

| Aşama | İstek A | İstek B |
|---|---|---|
| 1 | Anahtar kontrolü ve kilit | |
| 2 | ERP işlemi | Aynı anahtarda bekler |
| 3 | Günlük INSERT | Bekler |
| 4 | Commit | Kilidi alır |
| 5 | | Mevcut sonucu okur |
| 6 | | Aynı içerikse ilk sonuç, farklıysa 409 |

A isteği geri alınırsa B işlemi gerçekleştirebilir.

Ancak şu durumlar yük testinde doğrulanmalı:

- Tamamen boş günlük tablosu.
- Aynı firma ve işlem altında farklı anahtarlar.
- Aynı anahtarla 20–50 eşzamanlı istek.
- Birinci isteğin 15 saniyelik kilit süresini aşması.
- Gerçek `varchar` parametreleriyle execution plan.
- Günlük temizliğiyle eşzamanlı istekler.

Farklı anahtarlar bile aynı indeks aralığına düştüğünde birbirlerini bekletebilir. Bu durum özellikle ilk kurulumda önemlidir. [SQL Server anahtar aralığı kilitleri](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide?view=sql-server-ver17)

İçerik özeti açısından SHA-256 kullanımı uygun. Mevcut uygulama bayt bazlı eşitlik sağlıyor. JSON özellik sırası, boşluk veya sorgu parametresi sırası değişirse farklı içerik kabul edilecek. Bu davranış istemci sözleşmesine yazılmalı.

## 3. SQL enjeksiyonu

Paylaşılan günlük kodunda doğrudan kullanıcı girdisinden SQL enjeksiyonu sağlayan bir yol tespit etmedim.

| Kaynak | Değerlendirme |
|---|---|
| Günlük veritabanı adı | Karakter izin listesi mevcut |
| ERP veritabanı adı | İzin listesi ve `SqlConnectionStringBuilder` kullanılıyor |
| Tablo adı | Sabit politika sözlüğünden doğrulanıyor |
| Kolon adı | Sabit izin listesinden geliyor |
| Veri değerleri | Dapper parametreleri kullanılıyor |
| Kurulum hesabı | Parametreli, ancak dinamik SQL sözdizimi düzeltilmeli |

Savunmayı güçlendirmek için veritabanı adı regex'inde `$` yerine `\z` kullanılması ve tablo adının doğrudan politika nesnesinden alınması uygun olur.

## 4. Hata günlüğü ve çift kayıt

`UseYazmaGunlugu` ara katmanının `UseExceptionHandler` dışında bulunması, sonuç HTTP kodunu görmek açısından doğru.

Normal akıştaki 401, 400, 403 ve 409 sonuçları tek `finally` üzerinden kaydediliyor.

Ancak:

- Gövde hazırlığı bu korumanın dışında.
- İşlenmeyen istisnalarda Serilog istisnayı ham biçimde alabilir.
- Kapanıştaki beş saniyelik son aktarım, bütün devam eden isteklerin tamamlandığını tek başına garanti etmiyor.
- `IF NOT EXISTS` eşzamanlı iki aktarıcıda tek başına atomik değil. Benzersiz `OlayId` indeksi çift SQL kaydını engeller, fakat ikinci aktarıcı hata alabilir.

.NET 10, `IExceptionHandler` tarafından başarıyla işlenen istisnalarda varsayılan olarak bazı tanılama kayıtlarını bastırıyor. Bu davranış, yakalanmadan dışarı çıkan istisnalar için genel bir maskeleme garantisi sağlamıyor. [ASP.NET Core 10 kaynak kodu](https://github.com/dotnet/aspnetcore/blob/v10.0.0/src/Middleware/Diagnostics/src/ExceptionHandler/ExceptionHandlerMiddlewareImpl.cs)

## 5. DENY ve temizlik SP'si

`001-gunluk.sql:93-137` içindeki temel sahiplik zinciri yaklaşımı geçerli.

`dbo.GunlukTemizle` ile hedef tablolar aynı sahipteyse ve prosedür statik SQL kullanıyorsa sahiplik zinciri üzerinden silme gerçekleştirilebilir. API hesabının doğrudan DELETE yetkisi reddedilmiş kalabilir.

Dikkat edilmesi gerekenler:

- API hesabı `db_owner` veya `sysadmin` olmamalı.
- Prosedür ve tabloların sahipliği aynı kalmalı.
- Prosedüre ileride dinamik SQL eklenirse izin davranışı yeniden incelenmeli.
- Prosedür parametreleriyle saklama süresinin sunucu tarafındaki alt sınırları korunmalı.

Filtreli indeksler SQL Server 2014 ile uyumlu. Bununla birlikte kurulum ve çalışma bağlantılarında filtreli indekslerin gerektirdiği `SET` seçeneklerinin açık biçimde doğrulanmasını öneriyorum. [Filtreli indeks SET gereksinimleri](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-index-transact-sql?view=sql-server-ver17)

# Başarılı istek başına ek maliyet

Aşağıdaki rakamlar statik koddan hesaplanan ek SQL komut sayılarıdır. Ölçülmüş gecikme değerleri değildir.

`N` izlenen kayıt sayısıdır.

| İşlem | Tekrar kontrolü | Önce okuma | Sonra okuma | Günlük INSERT | Toplam ek komut |
|---|---:|---:|---:|---:|---:|
| Tek kayıt ekleme | 1 | 0 | 1 | 1 | **3** |
| Tek kayıt düzenleme | 1 | 1 | 1 | 1 | **4** |
| Tek kayıt silme | 1 | 1 | 1 | 1 | **4** |
| 100 satır + başlık ekleme | 1 | 0 | 101 | 1 | **103** |
| 100 satır + başlık düzenleme | 1 | 101 | 101 | 1 | **204** |

Bunlara aşağıdaki maliyetler dahil değil:

- Bağlantı açma ve oturum hazırlama.
- Transaction başlangıcı ve commit.
- Gövde tamponlama ve SHA-256.
- JSON oluşturma.
- Altı ek nonclustered işlem günlüğü indeksinin güncellenmesi.
- Gerektiğinde şema denetimi.
- İlk bağlantıdaki trigger durum kontrolü.

Örnek olarak ek bir SQL komutunun ortalama tamamlanma süresi 1 ms olursa 100 satırlı düzenleme işlemine yaklaşık 204 ms eklenebilir. Bu yalnız örnek hesaptır.

Başlık ve satırlar iki ayrı tabloda bulunuyorsa toplu okuma ile 100 satırlı işlemde ek komut sayısı teorik olarak:

| İşlem | Mevcut | Toplu okuma |
|---|---:|---:|
| Ekleme | 103 | 4 |
| Düzenleme | 204 | 6 |

**Performansta ilk düzeltilmesi gereken yer `DegisiklikleriTopla` ve `Izle` yöntemleridir.**

# Dağıtım öncesi ek kabul testleri

Mevcut yerel testlerinize aşağıdaki testleri eklerdim. Veritabanı değişikliği gerektiren testler yalnız onaylanmış ayrı test kopyalarında yapılmalı.

| Öncelik | Test | Beklenen |
|---|---|---|
| P0 | Commit sonrası HTTP cevap üretim hatası | ERP kaydı var, `GeriAlindi` yok |
| P0 | Commit sonrası logger istisnası | `SonucBelirsiz` yok |
| P0 | Okunamayan SP ile imza üretimi | İmza dosyası değişmez |
| P0 | Metadata yetkisi eksik hesap | İlgili işlem durur |
| P0 | Zorunlu anahtar eksik | 400, ERP değişmez |
| P0 | Aynı anahtarla 50 eşzamanlı istek | Tek ERP belgesi |
| P0 | Günlük SELECT yetkisi eksik | 503 |
| P0 | Yarım JSONL satırıyla yeniden başlatma | Sonraki kayıtlar aktarılır |
| P0 | 1.000 karakterden uzun hata | Aktarıcı çalışmaya devam eder |
| P0 | Hassas içerikli özel SQL hatası | Hiçbir kanalda ham değer yok |
| P0 | SQL 2014 Express ve `-ApiHesabi` kurulumu | Kullanıcı ve rol başarıyla oluşur |
| P1 | Bozuk veya eksik `.konum` dosyası | Kayıp ve çift SQL kaydı yok |
| P1 | Yinelenen JSON özellik adı | Kontrollü hata ve günlük |
| P1 | Gövde boyutu sınırı aşımı | 413 |
| P1 | Aynı isimli farklı şemadaki tablo | Yanlış `Tamam` yok |
| P1 | Kritik trigger kapalı | İlgili işlem durur |
| P1 | İmza eskimişken 30 eşzamanlı istek | Firma başına tek yenileme |
| P1 | Yüz satırlı eşzamanlı belgeler | p50, p95, p99 ve kilit beklemeleri ölçülür |
| P1 | Günlük klasörü yazılamıyor | Raporlama çalışır, yazma güvenli kapanır |
| P1 | Kurulumun ikinci kez çalıştırılması | Değişiklik ve hata yok |

## Önerilen düzeltme sırası

1. **Transaction sonuçlandırma ve tekrar anahtarı** — K1, Y1, Y2, O1, O4, O5.
2. **Şema bekçisinin güvenilirliği** — K2, Y7, Y8, O8, O9.
3. **Maskeleme ve istek güvenliği** — K3, Y3, Y4, Y10.
4. **Kalıcı hata aktarımının dayanıklılığı** — Y5, Y6, O6, O7.
5. **Kurulum ve SQL 2014 doğrulaması** — Y9, D1, D2.
6. **Toplu okuma ve performans ölçümü** — O2, O10.

`001-gunluk.sql` daha önce uygulanmış ve checksum kaydı oluşmuşsa değiştirilmemeli. Gerekli şema düzeltmeleri `002-gunluk.sql` üzerinden yapılmalı ve `BeklenenSurum` birlikte güncellenmeli.

**En önemli üç risk:** Commit edilmiş işlemin yanlış sonuçlandırılması, okunamayan şemanın `Tamam` kabul edilmesi ve hassas verinin kalıcı günlük kayıtlarına girebilmesi. Bunlar giderilmeden günlük altyapısı güvenilir bir denetim kaynağı olarak kabul edilmemeli.