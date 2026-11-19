# 01 — Mevcut API İncelemesi: GeraPOSWeb

> Tarih: 2026-11-16 · Kaynak: `github.com/sahinbektass/GeraPOSWeb` (private repo, son commit 2026-10-20, 64 commit)
> Yerel kopya: `_ref/GeraPOSWeb` (salt okunur referans, **hassas bilgi içerir**)
> Durum: Sadece inceleme — kodda değişiklik yapılmadı, derlenmedi/çalıştırılmadı.

## 1. Özet

GeraPOSWeb, Verim ERP veritabanlarının üzerine yazılmış **restoran/POS odaklı** bir Web API + Blazor ön yüzü. Çok firmalı (multi-tenant) çalışıyor: JWT'deki kullanıcı adı → `DbConnection.json`'daki bağlantı. 78 controller, **413 endpoint** (262 GET, 91 POST, 59 PUT, 1 DELETE).

Yeni projede **iş kurallarını öğrenmek için çok değerli bir kaynak**. Ancak mimari, sürüm ve güvenlik tarafında doğrudan temel olarak alınmamalı (bkz. §7).

## 2. Solution Yapısı

| Katman (sln klasörü) | Proje | Hedef | Görev |
|---|---|---|---|
| 1-Presentation | `GeraPOSWeb.API` | net6.0 | Web API, JWT, Swagger, Serilog, Hugin |
| 1-Presentation | `GeraPOSWeb.Blazor` | net6.0 | Blazor Server UI (Radzen): Masa, POS, Stok listesi, Login |
| 1-Presentation | `GeraPOSWeb.Web` | netcoreapp3.1 | Eski MVC ön yüz (muhtemelen terk edilmiş) |
| — | `JokerWeb.Blazor` | netcoreapp3.1 | 4 dosyalık iskelet (sln'de yok) |
| 2-Service | `GeraPOSWeb.Service` | net6.0 | Servis implementasyonları |
| 3-Data | `GeraPOSWeb.Data` | net6.0 | EF Core DbContext'ler, repository'ler, UyumSoft WCF client |
| 4-Core | `GeraPOSWeb.Core` | net6.0 | Repository/Service arayüzleri, UnitOfWork |
| 5-Entity | `GeraPOSWeb.Entity` | net6.0 | Tablo/SP/View entity'leri |
| 6-Shared | `GeraPOSWeb.Dto`, `GeraPOSWeb.Language` | net6.0 | DTO'lar, dil kaynakları |

Klasik N-katman: Controller → Service → Repository → DbContext. Her tablo için Entity + Configuration + IRepository + Repository + IService + Service + Dto + Controller açılmış. Generic `IRepositoryVerim<T>`, `IRepositoryVerimSql<T>` var.

**Paketler:** EF Core **3.1.15** (net6 projede!), AutoMapper 10, `JwtBearer` 3.1.20, Identity 2.2/3.1, Swashbuckle 6.1.5, Serilog → MSSQL sink, RestSharp, System.ServiceModel 6 (WCF), FastMember. ⚠️ Sürümler karışık ve hepsi destek dışı (net6 EOL Kasım 2024, EF Core 3.1 EOL Aralık 2022).

## 3. Çok Firmalı Bağlantı Modeli

```
Login (Identity user)  ──►  JWT { Name = "<firma alias>" }
                                   │
Her istek: AppVerimContext ctor ── HttpContext.User.Identity.Name
                                   │
DbConnectionManager.GetConnectionString(alias)
   └─ DbConnection.json  [{ name, vkn, huginEnabled, dbconnection, dbconnectionsql }]
                                   │
               ┌───────────────────┴───────────────────┐
         AppVerimContext (Verim_N)            AppVerimSqlContext (VerimSQL)
         116 DbSet                              7 DbSet
```

- Identity tabloları (`__AspNetUsers`…) **ayrı bir veritabanında** (`LoginConStr` → uzak bir sunucu). Restoran DB'sinde gördüğümüz `__AspNet*` tabloları bunun eski/test kalıntısı.
- **Kullanıcı = firma.** Kullanıcı adı doğrudan firma alias'ı; Verim'in kendi `KULLANICI`/yetki sistemi ile JWT arasında bağ yok. Kullanıcı ve firma ID'leri istek gövdesinde (`KullaniciId`, `FirmaId`) client'tan geliyor.
- `DbConnection.json` dosya değişince yeniden okunuyor (dosya izleme ile cache).
- Firma başına tek DB → yıl bazlı dönem DB'leri (Verim_87…94 gibi) desteklenmiyor.

## 4. SQL Erişim Kalıpları

| Kalıp | Nerede | Not |
|---|---|---|
| EF Core LINQ + `SaveChanges` | Çoğu tablo CRUD | Trigger'lar yine çalışır; doğrudan tabloya yazıyor |
| **TVP + SP** | `FaturaRepository` → `__FaturaWebIslemleri` (`dbo.__FaturaWebType`, `dbo.__FaturaDetayWebType`) | ✅ Doğru yaklaşım. SP ve iki TVP tipi hem `Verim_21` hem `Verim_1-altın`'da mevcut (doğrulandı) |
| `FromSqlRaw` + SP | `__MasaGetir`, `__GeraPOSStokGetir`, `__StokListesiFiltreli`, `SP$GetLastSeriNo`, `SP$BakimCariKartToplamlariTEK` | Parametreli ✅ |
| `FromSqlRaw` + **string birleştirme** | `FN$CariHesapExtresi`, `FN$CariValor`, `FN$DepolarinStokMevcudu`, `CARIEXTR`, `PavoSeyyarRepository` (FATURADT sorgusu) | Değerler `int` olduğu için şu an enjeksiyon riski düşük, ama kötü bir alışkanlık |
| ADO.NET `SqlCommand` | `IrsaliyesController` (12 yer), `KullanicisController`, `FirmasController` | İş mantığı controller'a sızmış |

**Kullanılan Verim nesneleri (yeni API için "kanıtlanmış giriş noktaları"):**
- SP: `__FaturaWebIslemleri`, `__MasaGetir`, `__GeraPOSStokGetir`, `__StokListesiFiltreli`, `SP$GetLastSeriNo`, `SP$BakimCariKartToplamlariTEK`, `__SiparisKoliAdetBul`, `__Hayvan_*` (mezbaha)
- Fonksiyon: `FN$CariHesapExtresi`, `FN$CariValor`, `FN$DepolarinStokMevcudu`, `__DepolarinStokMevcuduRezervli`, `FN$StokBirimGetir`, üretim giren/çıkan miktar fonksiyonları
- View: `CARIEXTR`, `View_CariRiskToplamlari`, `View_STOKHAREKETLERI`

## 5. Fonksiyonel Kapsam (controller grupları)

| Alan | Controller'lar |
|---|---|
| Restoran/POS | `Masas`, `Sepets`, `SepetDetays`, `Vardiyas`, `Departmans`, `DepartmanYetkisis`, `KullaniciKategori`, `YazdirmaAyarlari` |
| Cari | `CariKarts`, `CariKartKisas`, `CariGorusme`, `CariHesapExtresi`, `CariValor`, `VCariRiskToplamlari`, `Adress` |
| Stok | `StokKarts`, `StokKategoris`, `StokResim`, `TakimUrun`, `BarkodYazdir`, `StokKartSablonus`, `StokDetaySablons`, `Fiyats`, `FiyatGrubu`, `OzelList`, `VStokHareketleri` |
| Belgeler | `Faturas`, `FaturaDetays`, `FaturaStokSablonus`, `Irsaliyes`, `Siparis*`, `StokFisi*`, `BagliBelges`, `GetLastSeriNo` |
| Depo/Sevkiyat | `Depolar`, `DepoSay*`, `DepoTalep*`, `DepolarinStokMevcudu`, `SpSevkiyat*`, `SevkiyatBarkod` |
| Finans | `KasaKart`, `KasaIslem`, `BankaKart`, `BankaIslems` |
| Üretim / Bakım | `Uretims`, `UretimDts`, `UretimRcts`, `BakimOnarim`, `BakimMalzeme`, `BakimIslem` |
| Mezbaha | `HayvanController` |
| e-Belge | `EIrsaliyeBilgileri`; UyumSoft WCF client (`Connected Services/UyumSoftIslem`, `UyumsoftDespatch`), `EfaturaHazirlik`/`EirsaliyeHazirlik` |
| Sistem (VerimSQL) | `Firmas`, `Kullanicis`, `KullaniciYetkisis`, `FirmaYetkisis`, `FiltreYetkis`, `KullaniciVarsayilans` |
| Entegrasyon | **Yemeksepeti** (`OrderController`: sipariş alma, durum, menü import; 19 model), **Hugin** yazarkasa (`hugin/v1/orders`, API-key auth, `HuginDevices.json`), **Pavo** (`PavoSeyyar`) |
| Genel | `Seceneks`, `Seceneklers`, `EticaretSecenekler`, `Uyari`, `TabloDegistirenKisis` |

Pazar yeri entegrasyonları (Trendyol, HB vb.) bu API'de **yok**; DB'deki `__TY_*`, `__HB_*` tabloları başka bir uygulama (masaüstü Verim/GeraPOS) tarafından besleniyor.

## 6. Güvenlik Bulguları

| # | Önem | Bulgu |
|---|---|---|
| G1 | 🔴 Kritik | `DbConnection.json`, `appsettings*.json` ve `HuginDevices.json` repoda: **müşteri SQL sunucularının `sa` parolaları**, dışarıya açık IP:port, Identity/log DB parolası, JWT imza anahtarı, Hugin aktivasyon anahtarı. Repo private, ama tüm erişimi olanlar ve git geçmişi bu bilgileri görüyor. **Parolalar ve anahtarlar değiştirilmeli**, sonra secret'lar repodan ve git geçmişinden temizlenmeli. |
| G2 | 🔴 Kritik | `POST api/Authenticate/register` ve `register - admin` **kimlik doğrulama olmadan** çağrılabiliyor → herkes Admin kullanıcı açabilir. Kullanıcı adı = firma alias'ı olduğu için hiçbir firmaya karşılık gelmeyen kullanıcılar oluşur, ama Admin rolü serbestçe dağıtılıyor. |
| G3 | 🟠 Yüksek | Müşteri DB'lerine `sa` hesabıyla bağlanılıyor (en az yetki ilkesi yok). |
| G4 | 🟠 Yüksek | Swagger ve `UseDeveloperExceptionPage` **Production'da açık** (stack trace sızıntısı). CORS `AllowAnyOrigin`. `RequireHttpsMetadata = false`. |
| G5 | 🟡 Orta | `KullaniciId`/`FirmaId` istek gövdesinden alınıyor; token'daki kimlikle doğrulanmıyor. |
| G6 | 🟡 Orta | Yemeksepeti `OrderController`'da `[Authorize]` yok, imza doğrulaması da görünmüyor. Tenant `User.Identity.Name`'den çözüldüğü için bu uç muhtemelen hata veriyor (çalışan hali doğrulanmalı). |
| G7 | 🟡 Orta | JWT issuer/audience `codepedia.info` (örnek koddan kalma); token 1 gün geçerli, refresh token yok. |
| G8 | 🟢 Düşük | String birleştirmeyle `FromSqlRaw` (şu an int değerler, ama riskli kalıp). |

## 7. Yeni API İçin Çıkarımlar

**Alınacaklar:**
- Firma alias → Verim_N + VerimSQL bağlantı modeli (tenant çözümleyici fikri).
- Yazma işlemlerini **SP + TVP** ile yapmak (`__FaturaWebIslemleri` örneği). Trigger'lı ERP için doğru yol bu.
- Kullanılan SP ve fonksiyon listesi (§4): ilk sürümde güvenle kullanılabilecek giriş noktaları.
- Yemeksepeti, Hugin, Pavo ve UyumSoft entegrasyon kodları → adaptör olarak taşınabilir iş bilgisi.
- Mezbaha `Hayvan` akışları.

**Değişmesi gerekenler:**
- .NET 8/10 LTS; EF Core yerine (ya da yanında) okuma ve raporlama için **Dapper**; şema değiştiremediğimiz ve trigger'lı bir ERP'de daha uygun.
- Tablo başına 8 dosya üreten şablon yerine **modül bazlı** yapı (Cari, Stok, Belge, Finans, Pazar yeri, e-Belge, POS).
- Tenant çözümleme: token claim'i (`tenant`, `firmaNo`, `donem`) + sunucuda doğrulama. Bağlantı bilgileri secret store'da (en az şifreli config), firma başına **ayrı ve kısıtlı SQL kullanıcısı**.
- Verim kullanıcı/yetki sistemi (`VerimSQL.KULLANICI`, `KULLANICIYETKI`, `SUBEYETKI`, `DEPOYETKISI`) ile JWT entegrasyonu.
- Kanal entegrasyonları için ortak arayüz: `IMarketplaceAdapter` (Trendyol, HB, …), `IEInvoiceProvider` (UyumSoft, Hızlı Bilişim, …), `IPosDevice` (Hugin, Pavo, …).
- Arka plan işler (sipariş çekme, stok/fiyat gönderme) için kuyruk/worker.
- Production'da Swagger kapalı, ProblemDetails, rate limit, audit log.

## 8. Açık Sorular

1. Mevcut API şu an hangi müşterilerde, hangi sunucuda canlı? Yeni API onunla bir süre paralel mi çalışacak?
2. `__FaturaWebIslemleri` ve diğer `__*` SP'leri Verim standart kurulumunun parçası mı, yoksa GeraPOS için sonradan mı ekleniyor? (İki yedekte de var.) Sürüm/güncelleme scriptleri nerede tutuluyor?
3. Pazar yeri tablolarını hangi uygulama dolduruyor (masaüstü Verim mi, ayrı bir servis mi)? Kaynak kodu var mı?
4. "Panopos" = Pavo POS mu?
5. Blazor POS ön yüzü yeni API'ye taşınacak mı, yoksa sadece backend mi yenilenecek?
