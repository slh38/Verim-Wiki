# Yeni API: kararlar ve yol haritası

> **Kod ayrı repoda (2026-11-20):** API, web arayüzü ve kurulum paketi `Verim-Rapor` reposuna taşındı (yerelde `SQL-API/verim-rapor/`, geçmişiyle). Bu sayfalar planlar, kararlar ve SQL doğrulamalarıdır; müşteri verisine dayandıkları için ürün reposuna girmez.
>
> Başlangıç: 2026-11-18. Bu sayfa proje sahibinin verdiği kararları ve iş sırasını tutar. Her modül için ayrı bir sayfa açılır (`docs/api/<modul>.md`) ve adım adım ilerlenir.

## Öncelikler (proje sahibi)

1. **Stabil, performanslı ve hızlı geliştirilebilir** bir yapı. İşi uzatacak katman ve şablonlardan kaçınılır.
2. **Hataları yakalayıp hemen çözebilmek.** Rapor, entegrasyon ya da başka iş fark etmez: her hata kayıt numarasıyla loglanır, kimin hangi istekte hangi SQL hatasını aldığı tek yerden görülür.
3. **Kapsam: şimdilik yalnız 2026 mali yılı.** Diğer yıllar (`Verim_20` …) sonra eklenecek. Yapı yıl seçimine açık kurulur, ama ilk sürüm yalnız 2026 yılının veritabanına bağlanır. **Güncelleme (2026-11-20):** proje sahibinin isteğiyle firma ve yıl giriş ekranında seçiliyor (K9). Raporlar her yılda çalışır; 2026 dışındaki yıllar henüz SQL ile doğrulanmadı.

## Kararlar

| # | Karar | Gerekçe |
|---|---|---|
| K1 | Mevcut GeraPOSWeb API'sine dokunulmaz; yeni API ayrı bir servis olarak yanına kurulur ve aynı veritabanlarına bağlanır. | Eski API'yi değiştirmek çok iş çıkarır. Bugün zaten masaüstü Verim, GeraPOSWeb ve pazar yeri servisi aynı veritabanına yazıyor ([inceleme 01](../inceleme/01-mevcut-api-inceleme.md)). |
| K2 | Rapor ve entegrasyon için tek API, iki bölüm (`/rapor` salt-okur SQL kullanıcısı, `/entegrasyon` yazma yetkili ayrı kullanıcı). | Tek kod tabanı daha hızlı geliştirilir; yük artarsa rapor bölümü ayrı sunucuya alınır. |
| K3 | Yazma tablo bazlı CRUD ile değil, belge bazlı komutlarla yapılır; yazma Verim'in kendi prosedürleri üzerinden ve tek transaction içinde. **Düzeltme (2026-12-12):** izleme, programın stok işlemlerinde SP değil doğrudan `INSERT`/`UPDATE`/`DELETE` gönderdiğini gösterdi (SP yalnız seri no okumada); API aynı komutları aynı sırayla, tek transaction içinde gönderir. Süreç ve kurallar: [Yazma süreci](yazma-sureci.md). | Trigger'lar atlanmaz, yarım belge kalmaz. |
| K4 | Değişenleri çekme `SatirVerNo` (rowversion) ile; silinenler `*_DEL` tablolarından ya da `rpr_DELETEDRECORDS` günlüğünden. | `STOKKART`, `CARIKART`, `FATURA`, `FIYAT`, `BARKOD`'da var; şemaya dokunmadan eşitleme. **Düzeltme (2026-11-19):** `STOKKART_DEL`/`BARKOD_DEL` yok; stok kartı silmesi `rpr_DELETEDRECORDS`'ta, tek barkod silmesi hiçbir yerde → barkodlar periyodik tam liste ([Stok](stok.md)). |
| K5 | Dil ve yapı: C# / **.NET 10 LTS** (2026-11-19: .NET 8'in desteği 10 Kasım 2026'da bitti; proje sahibi onayıyla 10'a geçildi, destek Kasım 2028'e kadar), ASP.NET Core minimal API, Dapper, SQL 2014 uyumlu sorgular; modüler tek uygulama. | Ekip C# biliyor; Dapper trigger'lı ve şeması değiştirilemeyen ERP'ye uygun. |
| K6 | Yetki ilk günden: kullanıcı Verim kullanıcısıyla girer; firma/yıl ve şube/depo yetkisi her istekte uygulanır. Rapor/ekran bazlı ayrıntılı yetki sonra. | Sonradan eklemek bütün raporları yeniden dolaşmayı gerektirir. Ayrıntı: [Giriş ve yetki](yetki.md). |
| K8 | Web arayüzü: React + TypeScript + Vite (Node yalnız geliştirmede); ECharts (grafik), AG Grid Community (tablo), TanStack Query, lucide simgeleri. Derlenen arayüz API ile aynı adresten sunulur. Açık/koyu tema. (2026-11-19) | Proje sahibinin örnek ekranı ve isteği: modern, görsel, ileride React Native'e taşınabilir; API istemcisi ve veri hook'ları React'ten ayrı. |
| K7 | Mükerrer kaydı önlemek için müşteri veritabanına tek bir `__API_ESLEME` tablosu (dış belge no → Verim kaydı). | **Proje sahibinin onayı bekleniyor.** Not (2026-12-12): aynı isteğin tekrarı artık `Idempotency-Key` ile ayrı `VerimApi` veritabanında önleniyor (K15); dış belge no eşlemesi hâlâ açık soru. |
| K9 | Firma ve mali yıl giriş ekranında seçilir; oturum içinde menüden değiştirilir (yeni token). Firma listesi `VerimSQL.FIRMA`'dan otomatik (arşivlenmemiş + veritabanı sunucuda), 10 dakikada bir yenilenir; kullanıcı yalnız `FIRMAYETKISI`'nde açık firmaya girer. (2026-11-20) | Proje sahibi: "login olmadan bir yıl seçmem gerekebilir". Yeni yıl açılınca ayar değiştirmeye gerek kalmaz. |
| K10 | İlk dağıtım müşteride yerel: tek paket, Windows hizmeti, HTTPS (kuruluma özel sertifika), sunucu düzeyinde salt okunur SQL kullanıcısı + `FIRMA` parola kolonlarına `DENY`. Multi-tenant ve mobil sonra. (2026-11-20) | Proje sahibi: "şimdilik localde yani müşteride kuracaz, ileride multi tenant". Ayrıntı: Verim-Rapor reposu `kurulum/KURULUM.md`. |
| K11 | Yazma uçları firmanın **Seçenekler** ayarlarına (`SECENEK` tablosu) uyar: KDV durumu varsayılanları, stok mevcudu denetimi, fiyat getirme vb. her istekte o firma/yılın `SECENEK` satırından okunur; ayar programdan değişince API davranışı da değişir. API `SECENEK`'e yazmaz. (2026-12-12) | Proje sahibi: "programdan değişince bizde ona göre işlem yapmalıyız". Trigger'lar bu ayarları okumuyor, yalnız program uyguluyor. Ayrıntı: [Firma seçenekleri](yazma-secenekler.md). |
| K12 | Programdaki "devam edilsin mi?" türü uyarılar (stok mevcudu "Uyar", maliyet altı satış, risk limiti…) API'de **409 + onayla tekrar** ile karşılanır: ilk istek kaydetmez, yanıtta uyarı kodları ve metinleri döner; istemci kullanıcıya sorup aynı isteği `uyarilariKabulEt: [kod…]` ile tekrar gönderir, API yalnız kabul edilen uyarıları atlar. "İşlemi Durdur" türü ayarlar onayla da geçilemez (409, kabul edilemez). (2026-12-12) | Proje sahibi seçti. Programdaki Evet/Hayır'ın birebir karşılığı; sessiz kayıt yok. |
| K13 | Yazma API'si **ERP programı gibi** çalışır: aynı tablolara aynı sırayla yazar, programın yaptığı yan işleri (dekont, SP çağrısı, ilişkili silmeler) kendisi de yapar, programın izin verdiğine izin verir. Trigger hatası toplamları bozsa bile **şimdilik sapma yok** (2026-12-12): hatalar [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md)'da kayıtlı; gerekirse ileride izlenip karar değişir. (2026-12-12) | Proje sahibi: "API tamamen olmasa da çoğunlukla ERP programı gibi çalışsın"; "şimdilik program gibi yap, ama kayıtlı kalsın". |
| K15 | Yazma günlüğü ayrı `VerimApi` veritabanında (aynı SQL Server): işlem günlüğü ERP değişikliğiyle **aynı transaction'da** (yazılamazsa işlem geri alınır, 503); hata günlüğü önce yerel dosya sonra SQL; şema bekçisi doğrulanmış imzayla farkı yakalar, yalnız etkilenen işlemi durdurur; `Idempotency-Key` ile tekrar cevabı. API hesabı günlüğü silemez/değiştiremez. Günlüğü yalnız yönetici (`Verim:Gunluk:YoneticiKullanicilar`, varsayılan kullanıcı 1 = master) `/yonetim/gunluk` uçlarından okur. (2026-12-12; yönetici kararı 2026-12-13) | Proje sahibi yöntemi Claude'a bıraktı ("ayrı DB, tablo ya da TXT, sen nasıl uygun görürsen"); Codex iki kez denetledi. Ayrıntı: [Yazma günlüğü](yazma-gunluk.md). |
| K16 | Her yazma işlemi tek standartla kanıtlanır: aynı yedekten iki kopya, işlem ERP'de ve API'de, kolon kolon fark + günlük yeniden oynatma + tekrar denemesi; açıklanmamış fark varsa işlem tamamlanmış sayılmaz. (2026-12-12) | Proje sahibi: "karşılaştırmayı bir standart haline getirip … adım adım kalıcı bir yapı". Ayrıntı: [Yazma doğrulama standardı](yazma-dogrulama.md). |
| K14 | Yazma uçlarında yetki **program gibi** (2026-12-12): kullanıcının `KULLANICIYETKI`'de satırı olmayan kod **izinli** sayılır (program bu kodları ağaçta göstermiyor, kapatılamıyor; ör. `FT_SatisIptal`, `KS_*`). Satır varsa `Yetki=0` → 403 + kapalı kod. Çift satırdan biri kapalıysa kapalı. Rapor uçlarındaki "satır yoksa kapalı" kuralı değişmez. Ayrıntı: [Giriş ve yetki](yetki.md) |

## İş sırası

1. ✅ tıpış tıpış 18 Kasım yedekleri: yerel `Verim_21` güncellendi, 12→18 Kasım farkı `data/compare/tipis-20261112-20261118.json`.
2. ✅ `VerimSQL.KULLANICI` ve yetki tabloları → [Giriş ve yetki](yetki.md).
3. ✅ Şu ana kadarki bütün SQL inceleme yapısının gözden geçirilmesi → [Genel kontrol](../inceleme/04-genel-kontrol.md).
4. ✅ GitHub: geçmişsiz tek commit olarak private repoya gönderildi (`slh38/Verim-Wiki`, 2026-11-19). Eski geçmiş yalnız yerelde `yerel-eski-gecmis` dalında; **bu dal asla gönderilmez.**
5. ✅ **Stok kontrolü** ([Stok](stok.md), 2026-11-19): `STOKKART`, `FIYAT`, `BARKOD`, birim, kategori, depo bazlı miktar tabloları ve onları yazan trigger/`__` nesneler bütün kaynaklarda yeniden incelenir. Çıktı: `docs/api/stok.md` → "Veri kontrolü" + toplu sorular.
6. ✅ **Stok planı** (ana taslak, 2026-11-19; sorular varsayılanla) (`docs/api/stok.md`): ilk sürüm yalnız okuma: stok listesi, kart ayrıntısı, depo bazlı miktar, fiyat listesi, hareketler, değişenleri çekme (`SatirVerNo`). Her ucun tablosu, yetki kodu, örnek yanıtı.
7. ✅ **Proje sahibinin onayı** (2026-11-19).
8. ✅ **Kod iskeleti** (`api/`, 2026-11-19): giriş + yetki, kayıt numaralı hata logu, sağlık ucu. Ayrıntı: [Verim-Rapor README](https://github.com/slh38/Verim-Rapor/blob/main/README.md).
9. 🟡 Stok rapor uçları **yazıldı ve yerel Verim_21'de denendi** (2026-11-19). Kalan: **doğrulama**, sayıların Verim masaüstü raporlarıyla karşılaştırılması (proje sahibiyle).
10. ✅ Web arayüzü (2026-11-19): ilk sürüm sade HTML/JS idi; proje sahibinin örnek ekranıyla **React + Vite**'a geçildi (K8). Rapor paneli (satış, alış, stok değeri, satış yapılan cari, aylık trend, stok dağılımı, hızlı raporlar, en çok satanlar), stok listesi, stok kartı, satış raporu (ayrıntıya inen grafik). Açık/koyu tema, telefon görünümü denendi. Ayrıntı: Verim-Rapor reposu `README.md`.
11. 🟨 **Yazma aşaması** (2026-11-23'ten): ERP izleme ile işlem reçeteleri ([süreç](yazma-sureci.md)), fazlı plan ([yazma planı](yazma-plan.md)), günlük altyapısı ([günlük](yazma-gunluk.md)), kanıt standardı ([doğrulama](yazma-dogrulama.md)). Stok kartı ekle/düzenle/sil kodda ve kanıtlı; diğerleri planda. `__API_ESLEME` (K7) hâlâ açık.

12. ✅ **Cari modülü** (2026-11-19): veri turu, rapor planı, API, ekranlar, Verim fonksiyonlarıyla doğrulama → [Cari](cari.md).

13. ✅ **Fatura modülü** (2026-11-19): liste, detay, özet, KDV, e-belge ve tutarlılık kontrolleri → [Fatura](fatura.md).

14. ✅ **Sipariş modülü** (2026-11-19): liste, detay, özet (kanal, iptal, faturalama süresi), açık siparişler → [Sipariş](siparis.md).

15. ✅ **Alış modülü** (2026-11-19): özet, tedarikçi, ürün fiyatı, gider, faturasız irsaliye; stok kartında alış fiyatı geçmişi → [Alış](alis.md).

16. ✅ **Kasa / banka / çek modülü** (2026-11-19): nakit pozisyonu, hesaplar ve ekstre, nakit akışı, cari tahsilat/ödeme, çek vade takvimi → [Kasa / Finans](finans.md).

17. ✅ **Üretim modülü** (2026-11-19): iş emri, durum, aşama yükü, parti, hammadde tüketimi; Brango ve Elitra'da doğrulandı → [Üretim](uretim.md).

18. 🟡 **Üretim v2** (2026-11-20): proje sahibi kendi veritabanı ve kendi API'siyle devam etmek istiyor (`__` nesneleri mümkünse kullanılmadan; mobil, masaüstü, web birlikte). Sıra: rakip araştırması → karar → backend → React → [Üretim v2](uretim-ek-db.md).

19. ✅ **Web ayrıntıları ve kurulum** (2026-11-20): işlem türü renkli rozetler, Excel'e aktarma, dar ekran sütunları, grafik renkleri, A4 yazdırma; firma/yıl seçimli giriş (K9); müşteri kurulum paketi (K10). Müşteride gerçek kurulum denenmedi.

20. ✅ **Stok maliyet ve kâr** (2026-11-20): stok kartında ortalama, FIFO, LIFO, son alış/üretim maliyeti; fiyat listelerine ve gerçekleşen satışa göre birim kâr; dönem brüt kârı. Bağımsız hesapla 3 firmada 40/40 → [Stok](stok.md) "Maliyet ve kâr". **Birim kontrolü**: alış fiyatı sapması ve çarpanı eksik satırlar (`/stok/kontrol`). Tablolar artık yan yana sıkışmıyor (tablolu ızgaralar tek sütun).

21. ✅ **Mezbaha modülü** (2026-11-21): emin helal tam yedekleri (`eminhelal_*`, 2024 + 2026). Özet (hayvan, karkas, randıman, tür, günlük kesim, kesim ürünleri), hayvan listesi/kartı, getiren cari, kontroller. Yetki `FT_MustahsilIzleme`. SQL karşılaştırması 4 dönemde 15/15. Test kurulumu 8445. Kararlar onaylandı → [Mezbaha](mezbaha.md).

Sonraki rapor modülleri aynı döngüyle (istek sırasına göre): henüz belirlenmedi. Yazma işleri: [yazma planı](yazma-plan.md).

## Her modülün döngüsü

| Adım | Ne yapılır | Çıktı |
|---|---|---|
| 1. Kontrol | Modül tabloları bütün yedeklerde: doluluk, sektöre göre anlam, yazan trigger/SP, atlanan yer | `docs/api/<modul>.md` → veri kontrolü + toplu sorular |
| 2. Plan | Uç noktalar, okunacak tablolar, yetki kodu, hata durumları | Aynı dosya → uç noktalar, örnek yanıtlar |
| 3. Onay | Proje sahibi planı ve soru cevaplarını onaylar | Kod buradan sonra başlar |
| 4. Kod | Önce okuma (rapor), yazma (entegrasyon) en son | Çalışan uçlar |
| 5. Doğrulama | Rapor: API sayıları Verim masaüstü raporlarıyla ya da doğrudan SQL ile karşılaştırılır. Yazma: [doğrulama standardı](yazma-dogrulama.md) (ERP = API = Günlük) | Fark varsa kod/not düzeltilir |
| 6. Arayüz | Web rapor ekranı, ayrı ajan | Rapor ekranı |

## API'ye başlama koşulları

| Koşul | Durum |
|---|---|
| Stok kontrolü ve `stok.md` planı | ⬜ |
| Proje sahibinin plan onayı | ⬜ |
| [Yetki](yetki.md) soruları 1 (çift yetki satırı) ve 4 (canlı VerimSQL erişimi) | ⬜ Cevap bekliyor |
| .NET 10 SDK kurulumu | ✅ 2026-11-19 (10.0.404) |

Başlamayı engellemeyenler: `__API_ESLEME` onayı (yalnız yazma uçları), güncel VerimSQL yedeği (canlıya çıkmadan önce şart).

!!! note "Yöntem"
    Atladığımız ya da kaçırdığımız yer varsa onu görerek hatasız ilerlemek için her modülde önce mevcut veriler ve wiki notları yeniden kontrol edilir, sonra API tasarlanır.

## Çalışma düzeni

- Her modül için `docs/api/<modul>.md`: kapsam, uç noktalar, kullanılacak tablo/prosedür, açık sorular, yapılacaklar listesi.
- Kod yazmaya geçildiğinde API ve web arayüzü ayrı ajanlarla paralel geliştirilebilir (karar Claude'da). Arayüz, API'nin sözleşmesi (OpenAPI) belli olduktan sonra başlar.
