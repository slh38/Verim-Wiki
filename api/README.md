# VerimApi

Verim ERP veritabanları üzerine yeni rapor ve entegrasyon API'si. Kararlar ve plan: [verim-wiki/docs/api](../verim-wiki/docs/api/index.md).

- **.NET 10 (LTS)**, ASP.NET Core minimal API, Dapper, Microsoft.Data.SqlClient. Sorgular SQL Server 2014 uyumlu.
- Yalnız **okuma**. Firma ve mali yıl giriş ekranında seçilir; firma listesi `VerimSQL.FIRMA`'dan otomatik bulunur (K9).
- Müşteriye kurulum: [kurulum/KURULUM.md](kurulum/KURULUM.md) (Windows hizmeti, HTTPS, salt okunur SQL kullanıcısı).
- Mevcut GeraPOSWeb'e dokunmaz; aynı veritabanlarına ayrı servis olarak bağlanır.

## Çalıştırma (geliştirme)

```bash
cd api/src/VerimApi
dotnet run --launch-profile http
```

- Adres: http://localhost:5080 → **web arayüzü** (önce `api/web` içinde `npm run build`). API belgesi: http://localhost:5080/scalar (OpenAPI: `/openapi/v1.json`).
- Geliştirme ayarı (`appsettings.Development.json`) yerel SQL Server'a Windows kimliğiyle bağlanır (`VerimSQL`, firmalar otomatik); parola yok. `brango` (5081) ve `elitra` (5082) profilleri aynı sunucudaki önekli kopyalara bağlanır (`FirmaVeritabaniKalibi`).
- `POST /gelistirme/token?kullaniciId=1`: **yalnız geliştirmede**, yalnız bu bilgisayardan, gerçek parola kullanmadan test token'ı. Üretimde bu uç tanımlanmaz.

## Web arayüzü (api/web)

React 19 + TypeScript + Vite. Derlenince API'nin `wwwroot` klasörüne yazılır ve API ile aynı adresten sunulur; **sunucuya Node gerekmez**.

| Kütüphane | Ne için |
|---|---|
| React Router | Sayfa adresleri (`/`, `/stok`, `/stok/:id`, `/satis`) |
| TanStack Query | Veri çekme, önbellek, yükleniyor/hata durumu |
| Apache ECharts | Grafikler (alan, halka, çubuk); yalnız kullanılan türler yüklenir |
| AG Grid Community | Tablolar: sıralama, süzme, sütun boyutlama, sayfalama |
| lucide-react | Simgeler |

Tasarım çerçevesi yok: bütün görünüm `src/stil.css` içinde, renkler CSS değişkenleri (açık: `:root`, koyu: `[data-tema="koyu"]`).

```bash
cd api/web
npm install          # ilk sefer
npm run dev          # http://localhost:5173 (API isteklerini 5080'e yönlendirir; değişiklik anında görünür)
npm run build        # tip denetimi + derleme → ../src/VerimApi/wwwroot
```

Klasörler:

```
src/
  api/          istemci.ts (fetch + kayıt no'lu hata), tipler.ts, sorgular.ts (hook'lar) → React Native'e taşınabilir
  bilesenler/   Grafik, Tablo, DonemSecici, Ortak (Kart, Gosterge, Yukleniyor, Hata)
  sayfalar/     Giris, Panel, StokListesi, StokKarti, SatisRaporu, CariRaporu, CariKarti, FaturaRaporu, FaturaDetay, SiparisRaporu, SiparisDetay, AlisRaporu, Yakinda
  uygulama/     moduller.ts (menü), oturum, tema, Yerlesim, sonRaporlar
  stil.css      tasarım
```

Yeni modül (ör. Cari): API ucu → `api/tipler.ts` + `api/sorgular.ts`'e hook → `sayfalar/CariRaporu.tsx` → `uygulama/moduller.ts`'te `hazir: true` → `main.tsx`'e yol. Gösterge, grafik ve tablo için hazır bileşenler kullanılır.

Kurallar: grafik renkleri `uygulama/tema.tsx` → `renkler()`; tarih/sayı biçimi `bicim.ts`; ekranda doğrulanmamış rakam gösterilmez (hazır olmayan modül "yakında"). `wwwroot` derleme çıktısıdır, git'te yok.

## Ayarlar

| Ayar | Açıklama |
|---|---|
| `Verim:SistemBaglanti` | VerimSQL bağlantısı (kullanıcı, yetki) |
| `Verim:FirmalariOtomatikBul` | `true` (varsayılan): firmalar `VerimSQL.FIRMA`'dan; arşivlenmemiş ve veritabanı bu sunucuda olanlar. 10 dakikada bir yenilenir |
| `Verim:FirmaVeritabaniKalibi` | Firma veritabanı adı, `{0}` = Firma_ID. Müşteride `Verim_{0}` |
| `Verim:GiristeFirmaListesi` | `true`: giriş ekranı firma/yıl listesini (yalnız ad ve yıl) girişten önce gösterir |
| `Verim:Firmalar[]` | İsteğe bağlı elle tanım (`Id`, `Yil`, `Baglanti`); aynı ID'de otomatik bulunanın yerine geçer. Bağlantı boşsa sistem bağlantısından türetilir |
| `Log:Klasor` | Log klasörü; verilmezse exe'nin yanında `logs` |
| `Verim:KomutZamanAsimiSn`, `YavasSorguMs` | Sorgu zaman aşımı; bu süreyi aşan sorgu uyarı olarak loglanır |
| `Jwt:Anahtar` | En az 32 karakter. **Üretimde zorunlu**, ortam değişkeniyle: `Jwt__Anahtar` |

Parola içeren bağlantı dizeleri depoya yazılmaz. Geliştirmede ortam değişkeni (`Verim__SistemBaglanti`), müşteride `C:\ProgramData\VerimRapor\ayarlar.json` (yalnız yöneticiler ve hizmet okur; `Kur.ps1` yazar).

Üretimde SQL kullanıcısı **yalnız okuma** yetkili: `CONNECT ANY DATABASE` + `SELECT ALL USER SECURABLES` (SQL 2014+, yeni yıl veritabanları da kendiliğinden okunur) ve `VerimSQL.FIRMA`'nın parola kolonlarına kolon düzeyinde `DENY SELECT` (sunucu iznini geçersiz kıldığı 2026-11-20'de denendi). Betik: [kurulum/salt-okur-kullanici.sql](kurulum/salt-okur-kullanici.sql). SQL 2014 Express TLS 1.2 desteklemiyorsa bağlantı dizesinde `Encrypt=false`.

## Hata takibi

- Her yanıtta `X-Kayit-No` başlığı; hata yanıtında `kayitNo` alanı. Kullanıcı bu numarayı iletir.
- Log: geliştirmede `bin/.../logs/`, müşteride `C:\ProgramData\VerimRapor\logs\` → `api-YYYYMMDD.json` (günlük, 30 gün, satır başına JSON). Her satırda `KayitNo`, `Kullanici`, `Firma`.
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
