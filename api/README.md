# VerimApi

Verim ERP veritabanları üzerine yeni rapor ve entegrasyon API'si. Kararlar ve plan: [verim-wiki/docs/api](../verim-wiki/docs/api/index.md).

- **.NET 10 (LTS)**, ASP.NET Core minimal API, Dapper, Microsoft.Data.SqlClient. Sorgular SQL Server 2014 uyumlu.
- İlk sürüm: yalnız **2026 (firma 21)**, yalnız **okuma** (stok modülü).
- Mevcut GeraPOSWeb'e dokunmaz; aynı veritabanlarına ayrı servis olarak bağlanır.

## Çalıştırma (geliştirme)

```bash
cd api/src/VerimApi
dotnet run --launch-profile http
```

- Adres: http://localhost:5080 → **web rapor ekranı**. API belgesi: http://localhost:5080/scalar (OpenAPI: `/openapi/v1.json`).
- Geliştirme ayarı (`appsettings.Development.json`) yerel SQL Server'a Windows kimliğiyle bağlanır (`VerimSQL`, `Verim_21`); parola yok.
- `POST /gelistirme/token?kullaniciId=1`: **yalnız geliştirmede**, yalnız bu bilgisayardan, gerçek parola kullanmadan test token'ı. Üretimde bu uç tanımlanmaz.

## Web rapor ekranı

`src/VerimApi/wwwroot/` (`index.html`, `app.js`, `app.css`): sade HTML/JS, derleme aracı ve dış kütüphane yok; API ile aynı adresten sunulur (CORS gerekmez). Grafikler SVG ile çizilir, internetsiz kurulumda da çalışır.

- **Stok:** liste (arama, durum, grup, marka, kategori, stoklu süzgeci, sayfalama) → kart: miktar (depolar, renk/beden matrisi), aylık satış grafiği, fiyatlar, barkodlar, hareketler.
- **Satış raporu:** tarih aralığı, kırılım (ay, gün, stok, grup, marka, kategori, depo, şube), süzgeçler, en çok satan N; grafik + tablo + pay.
- Yetki: `GenelRaporlar` yoksa satış sekmesi gizlenir; maliyet yalnız yetkiliye görünür; 403 alan bölümde "yetkiniz yok" yazar.
- Hata: mesaj + kayıt numarası gösterilir. Oturum anahtarı `sessionStorage`'da (sekme kapanınca silinir).
- Telefonda tek sütun; ikincil sütunlar gizlenir.
- Statik dosyalar `Cache-Control: no-cache` ile sunulur: güncellemeden sonra eski ekran kalmaz.

Yeni ekran eklemek: `index.html`'e sekme + bölüm, `app.js`'e yükleme fonksiyonu. Bütün metin `textContent`/`el()` ile yazılır (ürün adları HTML olarak yorumlanmaz; CSP satır içi betiğe izin vermez).

## Ayarlar

| Ayar | Açıklama |
|---|---|
| `Verim:SistemBaglanti` | VerimSQL bağlantısı (kullanıcı, yetki) |
| `Verim:Firmalar[]` | `Id`, `Yil`, `Baglanti`. Yeni yıl eklemek = buraya satır eklemek |
| `Verim:KomutZamanAsimiSn`, `YavasSorguMs` | Sorgu zaman aşımı; bu süreyi aşan sorgu uyarı olarak loglanır |
| `Jwt:Anahtar` | En az 32 karakter. **Üretimde zorunlu**, ortam değişkeniyle: `Jwt__Anahtar` |

Parola içeren bağlantı dizeleri dosyaya yazılmaz; ortam değişkeniyle verilir: `Verim__SistemBaglanti`, `Verim__Firmalar__0__Baglanti`.

Üretimde SQL kullanıcısı **yalnız okuma** yetkili olmalı (`db_datareader`); `VerimSQL.FIRMA`'nın parola kolonlarına `DENY SELECT` ([yetki.md](../verim-wiki/docs/api/yetki.md)). SQL 2014 Express TLS 1.2 desteklemiyorsa bağlantı dizesinde `Encrypt=false`.

## Hata takibi

- Her yanıtta `X-Kayit-No` başlığı; hata yanıtında `kayitNo` alanı. Kullanıcı bu numarayı iletir.
- Log: `bin/.../logs/api-YYYYMMDD.json` (günlük, 30 gün, satır başına JSON). Her satırda `KayitNo`, `Kullanici`, `Firma`.
- Bir hatayı bulmak: `grep <kayitNo> logs/*.json` → istek, kullanıcı, uç nokta, SQL hata numarası ve hangi sorgu (`Sorgu` = C# yöntem adı).
- 4xx: uyarı (kullanıcı hatası, yetki yok). 5xx: hata + istisna ayrıntısı. 1 sn'yi (geliştirme) / 2 sn'yi aşan sorgu: "Yavaş sorgu" uyarısı.

## Yapı

```
src/VerimApi/
  Program.cs              servisler, kimlik, log, hız sınırı, uç nokta kayıtları
  Altyapi/                ayarlar, Veritabani (yalnız okuma yöntemleri), hata yakalayıcı, kimlik
  Giris/                  /giris, /ben, geliştirme token'ı
  Yetki/                  Verim yetkileri (VerimSQL, 5 dk önbellek) ve .Yetki("Kod") uç nokta filtresi
  Moduller/Saglik/        /saglik
  Moduller/Stok/          uç noktalar, SQL, modeller
```

## Yeni modül eklemek

1. Wiki'de `docs/api/<modul>.md`: veri kontrolü, ortak yapı, uç noktalar → proje sahibinin onayı.
2. `Moduller/<Modul>/`: `<Modul>Sorgulari.cs` (bütün SQL burada), `<Modul>Uclari.cs`, `<Modul>Modelleri.cs`.
3. Her uca Verim yetki kodu: `.Yetki("CariIzleme")`. Depo/şube süzgeci `Oturum.Yetki.Depolar/Subeler` ile.
4. `Program.cs`'e `<Modul>Uclari.Ekle(app)`.
5. Derle, yerel veritabanında dene, sayıları Verim masaüstüyle karşılaştır.

## Kurallar

- Rapor bölümü **yazmaz**: `Veritabani` sınıfında Execute yöntemi yok. Yazma (entegrasyon) ayrı SQL kullanıcısı ve Verim prosedürleriyle, tek transaction içinde yapılacak (K3).
- Raporlar `READ UNCOMMITTED` okur (canlı ERP'yi kilitlemesin); değişen kayıt ucu (`degisenler`) `READ COMMITTED`.
- SQL 2014: `STRING_AGG`, `STRING_SPLIT`, `OPENJSON`, `JSON_VALUE`, `TRIM`, `CONCAT_WS` yok.
- Metin parametreleri varchar kolonlarla karşılaştırılırken `Veritabani.Ansi(...)`.
