# Yeni API: kararlar ve yol haritası

> Başlangıç: 2026-11-18. Bu sayfa proje sahibinin verdiği kararları ve iş sırasını tutar. Her modül için ayrı bir sayfa açılır (`docs/api/<modul>.md`) ve adım adım ilerlenir.

## Öncelikler (proje sahibi)

1. **Stabil, performanslı ve hızlı geliştirilebilir** bir yapı. İşi uzatacak katman ve şablonlardan kaçınılır.
2. **Hataları yakalayıp hemen çözebilmek.** Rapor, entegrasyon ya da başka iş fark etmez: her hata kayıt numarasıyla loglanır, kimin hangi istekte hangi SQL hatasını aldığı tek yerden görülür.
3. **Kapsam: şimdilik yalnız 2026 mali yılı.** Diğer yıllar (`Verim_20` …) sonra eklenecek. Yapı yıl seçimine açık kurulur, ama ilk sürüm yalnız 2026 yılının veritabanına bağlanır.

## Kararlar

| # | Karar | Gerekçe |
|---|---|---|
| K1 | Mevcut GeraPOSWeb API'sine dokunulmaz; yeni API ayrı bir servis olarak yanına kurulur ve aynı veritabanlarına bağlanır. | Eski API'yi değiştirmek çok iş çıkarır. Bugün zaten masaüstü Verim, GeraPOSWeb ve pazar yeri servisi aynı veritabanına yazıyor ([inceleme 01](../inceleme/01-mevcut-api-inceleme.md)). |
| K2 | Rapor ve entegrasyon için tek API, iki bölüm (`/rapor` salt-okur SQL kullanıcısı, `/entegrasyon` yazma yetkili ayrı kullanıcı). | Tek kod tabanı daha hızlı geliştirilir; yük artarsa rapor bölümü ayrı sunucuya alınır. |
| K3 | Yazma tablo bazlı CRUD ile değil, belge bazlı komutlarla yapılır; yazma Verim'in kendi prosedürleri üzerinden ve tek transaction içinde. | Trigger'lar atlanmaz, yarım belge kalmaz. |
| K4 | Değişenleri çekme `SatirVerNo` (rowversion) ile; silinenler `*_DEL` tablolarından. | `STOKKART`, `CARIKART`, `FATURA`, `FIYAT`, `BARKOD`'da var; şemaya dokunmadan eşitleme. |
| K5 | Dil ve yapı: C# / .NET 8 LTS, ASP.NET Core Web API, Dapper, SQL 2014 uyumlu sorgular; modüler tek uygulama. | Ekip C# biliyor; Dapper trigger'lı ve şeması değiştirilemeyen ERP'ye uygun. |
| K6 | Yetki ilk günden: kullanıcı Verim kullanıcısıyla girer; firma/yıl ve şube/depo yetkisi her istekte uygulanır. Rapor/ekran bazlı ayrıntılı yetki sonra. | Sonradan eklemek bütün raporları yeniden dolaşmayı gerektirir. Ayrıntı: [Giriş ve yetki](yetki.md). |
| K7 | Mükerrer kaydı önlemek için müşteri veritabanına tek bir `__API_ESLEME` tablosu (dış belge no → Verim kaydı). | **Proje sahibinin onayı bekleniyor.** |

## İş sırası

1. ✅ tıpış tıpış 18 Kasım yedekleri: yerel `Verim_21` güncellendi, 12→18 Kasım farkı `data/compare/tipis-20261112-20261118.json`.
2. ✅ `VerimSQL.KULLANICI` ve yetki tabloları → [Giriş ve yetki](yetki.md).
3. ✅ Şu ana kadarki bütün SQL inceleme yapısının gözden geçirilmesi → [Genel kontrol](../inceleme/04-genel-kontrol.md).
4. ✅ GitHub: geçmişsiz tek commit olarak private repoya gönderildi (`slh38/Verim-Wiki`, 2026-11-19). Eski geçmiş yalnız yerelde `yerel-eski-gecmis` dalında; **bu dal asla gönderilmez.**
5. ⬜ İlk verilen yedeklerdeki stok tablolarının kontrolü: hem atlanan yer var mı, hem API'de ne yapacağımız.
6. ⬜ Stok modülü planı (`docs/api/stok.md`): API + rapor.
7. ⬜ Kod iskeleti (API), ardından web arayüzü (rapor).

!!! note "Yöntem"
    Atladığımız ya da kaçırdığımız yer varsa onu görerek hatasız ilerlemek için her modülde önce mevcut veriler ve wiki notları yeniden kontrol edilir, sonra API tasarlanır.

## Çalışma düzeni

- Her modül için `docs/api/<modul>.md`: kapsam, uç noktalar, kullanılacak tablo/prosedür, açık sorular, yapılacaklar listesi.
- Kod yazmaya geçildiğinde API ve web arayüzü ayrı ajanlarla paralel geliştirilebilir (karar Claude'da). Arayüz, API'nin sözleşmesi (OpenAPI) belli olduktan sonra başlar.
