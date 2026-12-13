# Yazma API'si: işlem ve hata günlüğü (log) tasarımı

Amaç: müşteri sunucusunda çalışan API'de **kim, ne zaman, neyi, nasıl değiştirdi / sildi** ve **hangi işlemde, hangi tabloda, hangi adımda, neden hata aldı** sorularına kalıcı ve hızlı cevap. ERP güncellemesi bir tabloyu ya da trigger'ı değiştirdiğinde bunun **işlemden önce** fark edilmesi, fark edilemezse hatanın yerinin kesin görülmesi.

Sürüm 2 (2026-12-12): ilk tasarım Codex'e denetletildi (`data/denetim/gunluk-1.md`, 15 bulgu); kararlar aşağıya işlendi.

## Temel kurallar

1. Günlük **Verim veritabanına yazılmaz**; aynı SQL Server'da ayrı veritabanı `VerimApi` (ERP güncellemesi silmez, Verim yedeğini şişirmez, Express 10 GB sınırı ayrı).
2. **Günlüksüz yazma yok:** başarı kaydı ERP değişikliğiyle **aynı bağlantı ve aynı transaction'da** yazılır (`[VerimApi].[dbo].[IslemGunlugu]`, üç parçalı ad; aynı sunucuda dağıtık işlem/DTC gerekmez). Günlük yazılamazsa (veritabanı yok, dolu, yetki yok) **ERP değişikliği de geri alınır, 503**.
3. **Sonuç dört türlüdür:** `Basarili`, `Reddedildi` (iş kuralı: 400/403/404/409), `GeriAlindi` (hata, değişiklik yok), **`SonucBelirsiz`** (commit sırasında bağlantı koptu: kaydedilmiş olabilir). Belirsizde API "geri alındı" demez; istemci aynı **tekrar anahtarıyla** sorar.
4. **Tekrar anahtarı** (`Idempotency-Key` başlığı): belge oluşturan her uçta zorunlu. Anahtar başarı kaydıyla aynı transaction'da, firma + işlem kapsamında benzersiz saklanır. Aynı anahtar aynı içerikle tekrar gelirse **ilk sonucu döner** (ikinci fatura/tahsilat açılmaz); farklı içerikle gelirse 409.
5. **Kişisel veri ve parola günlüğe girmez:** kolonlar tablo bazında **izin listesiyle** kaydedilir (listede olmayan kolon yazılmaz); ham istek gövdesi değil güvenli özet; SQL hata mesajındaki tırnaklı değerler maskelenir. Aynı kural Serilog dosyasına da uygulanır.
6. Saatler **UTC** (`SYSUTCDATETIME()`, `datetime2(3)`); ekranda yerel saate çevrilir.

## Katmanlar

| # | Katman | Nerede | Ne zaman | Arıza olursa |
|---|---|---|---|---|
| 1 | **İşlem günlüğü** | `VerimApi.IslemGunlugu` | ERP değişikliğiyle aynı transaction | yazma 503, ERP'ye hiçbir şey yazılmaz |
| 2 | **Hata günlüğü** | önce **yerel kalıcı dosya** (`<Log:Klasor>\hata\hata-*.jsonl`, müşteride `C:\ProgramData\VerimRapor\logs\hata\`; `Verim:Gunluk:HataKlasoru` ile değişir; okunamayan satırlar `karantina.jsonl`), arka planda `VerimApi.HataGunlugu`'na aktarılır | geri almadan sonra | dosya kalır, aktarım sonra (açılışta da) tekrar denenir |
| 3 | **Şema bekçisi** | `VerimApi.SemaGunlugu` | açılışta (yazma bundan sonra açılır), 10 dk'da bir ve kritik işlemden önce (imza yaşı) | imza okunamazsa kritik işlem durur |
| 4 | **Teknik log** (Serilog) | `api-*.json`, 30 gün | her istek | maskeli |

Hepsi **`KayitNo`** (istek, `X-Kayit-No` başlığı) ve **`OlayId`** (kalıcı GUID) ile bağlanır.

## 1. `IslemGunlugu`

| Kolon | Not |
|---|---|
| `Id` bigint PK, `OlayId` uniqueidentifier | |
| `ZamanUtc` | |
| `KayitNo`, `TekrarAnahtari`, `IcerikOzeti` (SHA-256) | tekrar anahtarı: (`FirmaId`, `Islem`, `TekrarAnahtari`) benzersiz |
| `KurulumId`, `ApiSurum`, `SemaSurum` | hangi kurulum, sürüm, hangi doğrulanmış imzayla |
| `KullaniciId`, `KullaniciAdi`, `IstemciIp`, `Istemci` | |
| `FirmaId`, `Veritabani` | kayıt geçmişi sorguları firma kapsamlı |
| `Islem` | `StokKart.Ekle`, `Fatura.Satis.Ekle` |
| `Tablo`, `KayitId`, `KayitKodu` | ana kayıt |
| `Ozet` | insan okur, maskeli |
| `Degisiklik` | JSON: ana kayıtta **trigger'lardan sonra yeniden okunan** gerçek önce/sonra (yalnız izinli ve değişen kolonlar); belge satırlarında eklenen/silinen/değişen; silmede izinli kolonlar |
| `Sonuc` | yanıt gövdesi (tekrar anahtarıyla aynı istek gelirse aynısı döner) |
| `Adimlar`, `KomutSayisi`, `SureMs` | |

- İndeksler: (`FirmaId`, `Tablo`, `KayitId`, `ZamanUtc`), (`FirmaId`, `KullaniciId`, `ZamanUtc`), `KayitNo`, `ZamanUtc`; JSON kolonlar indekse girmez.
- API dışında ERP programıyla yapılan değişiklikler bu günlükte **yoktur** (Verim'in kendi `TABLODEGKISI`/`SILINEN` kayıtları programla uyum için yazılmaya devam eder).

## 2. `HataGunlugu`

| Kolon | Not |
|---|---|
| `OlayId` (benzersiz), `ZamanUtc`, `KayitNo`, kullanıcı, firma, `Islem` | |
| `Sonuc`, `Durum` | `Reddedildi` / `GeriAlindi` / `SonucBelirsiz`, HTTP kodu |
| `HataSinifi`, `Mesaj` | kullanıcıya dönen kısa mesaj |
| `Adim`, `AdimIzi` | **adım adı komut çalışmadan önce verilir** (`FATURADT.Ekle [2]`); hata hangi adımda olduğuyla kaydedilir |
| `SqlHatalari` | JSON dizi: her `SqlError` için `Number`, `State`, `Class`, `Procedure` (trigger/SP adı), `LineNumber`, maskeli mesaj; `ClientConnectionId` |
| `IstekOzeti` | güvenli DTO özeti (ham gövde değil) |
| `SemaDurumu`, `ApiSurum` | |
| `Yigin` | yalnız 500, kısaltılmış |

- Akış: hata → maskele → **yerel dosyaya ekle** (kalıcı) → arka plan aktarıcısı SQL'e yazar → dosyada "aktarıldı" işareti. `OlayId` benzersiz olduğu için tekrar aktarım çift kayıt üretmez. Hizmet kapanırken yeni kayıt alınmaz, kalanlar aktarılır; aktarılamayan bir sonraki açılışta.
- Exception üretmeyen retler (kimlik, yetki, model hatası, 429) **ara katmanda** (`YazmaGunluguMiddleware`) yakalanır; tek sonuçlandırma noktası çift kaydı önler.

## 3. Şema bekçisi

İmza (C# tarafında SHA-256; `object_id`/`modify_date` girmez, sıra sabit): kolon (ad, tip, uzunluk, hassasiyet, null, collation, identity, computed tanımı, default), PK/UNIQUE/FK/CHECK, trigger (tanım, olay, AFTER/INSTEAD OF), SP/fonksiyon/view tanımı. `__` yerel nesneler ayrı sınıf.

| Değişiklik | Politika |
|---|---|
| Kullanılan kolon silinmiş; tip/null uyumsuz; yeni zorunlu defaultsuz kolon | **İşlemi durdur** |
| Zincirdeki trigger/SP tanımı değişmiş ya da eksik | **Doğrulanana kadar durdur** |
| Kullanılmayan null'a açık kolon, yeni indeks | Uyar / bilgi |
| Programın açıp kapattığı trigger'ların (`StokFisiDTAfterUpdate` vb.) açık/kapalı durumu | imzaya girmez; reçeteye göre değerlendirilir |
| İmza okunamıyor | Kritik işlem durur |

- Durum **firma × işlem** bazında; yalnız etkilenen işlemler durur. Bir işlem için birden çok doğrulanmış imza tutulabilir (ERP'nin iki sürümü). Fark oluşması ve kalkması ayrı olay.
- Genel "durdurma" kapatma ayarı yok; istisna nesne + işlem bazında, süreli ve kayıtlı.

## `VerimApi` veritabanı ve yetkiler

- **Kurulum ve güncelleme betikleri** (`kurulum/Gunluk-Kur.ps1`; kurulum ve güncelleme aynı betik, henüz `Kur.ps1`'e bağlı değil) veritabanını ve sürüm betiklerini uygular (`SurumGecmisi`: sürüm, dosya, checksum, zaman, durum). **API migration yapmaz**, açılışta yalnız sürümü denetler; uyumsuzsa yazma kapanır, raporlar çalışır.
- Hesaplar: kurulum (DDL, izin), API yazma (ERP nesneleri + günlük **yalnız INSERT/SELECT**), günlük görüntüleme (SELECT), temizlik (sınırlı DELETE). Çalışma zamanında `db_owner` yok. Yazma bağlantısı ayrı ve zorunlu.
- **Saklama** ayarlanabilir (varsayılan: işlem 2 yıl, hata 1 yıl), hizmet içindeki arka plan görevi küçük parçalarla siler (500–1.000 satır); Agent gerekmez. **Sağlık denetimi:** veri/log dosyası doluluğu (%70 uyarı, %85 kritik), büyüme hızı, erişim, sürüm.
- Kapasite örneği (ham veri, 2 yıl): günde 1.000 işlem × 5 KB ≈ 3,7 GB. Büyük müşteride süre kısaltılır.
- Verim ile `VerimApi` yedekleri birlikte alınmalı (ayrı zamana dönülürse günlük ile ERP uyuşmaz); kurulum rehberine yazılır.

## Görüntüleme (yönetim uçları, 2026-12-13)

Yalnız **yönetici** görür: `Verim:Gunluk:YoneticiKullanicilar` (varsayılan `[1]` = `master`; Verim'de ayrı "yönetici" bayrağı
yok, proje sahibi kararı). Yönetici bütün firmaları görür; başka kullanıcıya 403. Uçlar yalnız `SELECT` yapar (günlük
bağlantısı, `VerimApiYazar` rolünün SELECT izni). Listeler en yeni kayıttan geriye `ust` (varsayılan 100, en çok 500) ve
`oncesi=<son görülen Id>` ile sayfalanır.

| Uç | Ne gösterir | Süzgeçler |
|---|---|---|
| `GET /yonetim/gunluk/islemler` | Kim, ne zaman, hangi kayda hangi işlemi yaptı (özet) | `baslangic`, `bitis` (UTC), `kullaniciId`, `firmaId`, `islem`, `tablo`, `kayitId`, `kayitNo` |
| `GET /yonetim/gunluk/islemler/{id}` | Alan alan eski/yeni değerler (`degisiklik`), sonuç, adımlar | |
| `GET /yonetim/gunluk/hatalar` | Reddedilen / geri alınan / sonucu belirsiz istekler | `baslangic`, `bitis`, `kullaniciId`, `firmaId`, `islem`, `sonuc`, `httpDurum`, `kayitNo` |
| `GET /yonetim/gunluk/hatalar/{id}` | Hatanın adımı, SQL hata numaraları, trigger/prosedür, adım izi, yığın | |
| `GET /yonetim/gunluk/sema` | ERP güncellemesiyle değişen tablo/trigger/prosedür olayları (`Durdur`/`Uyar`/`Bilgi`) | `baslangic`, `bitis`, `veritabani`, `nesne`, `seviye` |
| `GET /yonetim/gunluk/sema/durum` | Şema bekçisinin şu anki durumu: nesne başına `Tamam`/`Uyar`/`Durdur` | |

Bir kaydın geçmişi: `islemler?tablo=STOKKART&kayitId=7` (ekle → düzenle → sil sırasıyla). Bir hata bildiriminden kayda:
yanıttaki `X-Kayit-No` → `hatalar?kayitNo=…` ya da `islemler?kayitNo=…`. Web'de "Günlük" ekranı sonra.

Sınama (2026-12-13, `yazma-test`): kullanıcı 1 → 200; kullanıcı 2 → 403; tokensiz → 401; olmayan Id → 404; `ust=9999` → 500
satırla sınırlı; `STOKKART 7` geçmişi `stokyasam-2` koşusunun üç işlemini verdi.

## Kabul testleri (Faz 0.13; yalnız test kopyalarında)

Başarılı işlem → 1 başarı kaydı · trigger hatası → ERP değişikliği yok, başarı kaydı yok, hata kaydı var · günlük INSERT yetkisi yok / veritabanı dolu → ERP değişikliği yok, 503 · commit'te bağlantı kopması → `SonucBelirsiz`, tekrar anahtarıyla doğru sonuç · aynı anahtarla tekrar → ikinci belge yok · hizmet kapanışı / zorla sonlandırma → hata kayıtları korunur · kritik trigger değişikliği → yalnız ilgili işlem durur · zararsız kolon → engel yok · iki firmada aynı kayıt ID'si → karışmaz · parola/kişisel veri içeren hata → hiçbir kanala sızmaz · eşzamanlı 100+ satırlı belgeler → tutarlı, gecikme ölçülür.

## Uygulama durumu (2026-12-12)

Kod: Verim-Rapor `src/VerimApi/Altyapi/YazmaVeritabani.cs`, `Altyapi/Gunluk/` (`YazmaIzi`, `GunlukVeriPolitikasi` + `GunlukMaskeleyici`, `HataGunlugu` (kalıcı depo, aktarıcı, ara katman, temizleyici), `SemaBekcisi`, `GelistirmeUclari`); kurulum `kurulum/Gunluk-Kur.ps1` + `kurulum/gunluk/001-gunluk.sql`. Test veritabanı: demo sunucusunda `test_VerimApi`.

- **Doğrulanmış imzalar** (`sema-imzalari.json`, ürünle dağıtılır): yalnız ERP = API eşitliği kanıtlanmış veritabanından, geliştirmede `POST /gelistirme/sema-imza?veritabani=…` ile üretilir. İlk sürüm `test_Verim_1`'den (demo, Fornext Master), 24 nesne. Müşterinin ERP sürümü farklıysa ilgili işlemler o sürüm doğrulanana kadar durur.
- Bir yazma işlemi bağımlılıklarını bildirmeden çalışmaz (`SemaBekcisi.Kaydet`); stok için `StokYazmaKomutlari.SemaBagimliliklariniBildir` (tablolar + trigger'larının yazdığı tablolar, `sys.sql_expression_dependencies`).
- Kayıt değişikliği için komutlar `b.Izle(tablo, id)` (güncelleme/silme öncesi) ve `b.Eklendi(tablo, id)` çağırır; son hal transaction sonunda trigger'lardan sonra yeniden okunur.

| Test (yerel, `test_Verim_1` + `test_VerimApi`) | Sonuç |
|---|---|
| Ekleme → günlükte 1 satır, ana kayıt, izinli kolonlar, adımlar, şema sürümü | ✅ |
| Aynı anahtar + aynı içerik → ilk sonuç, `Tekrar-Cevabi: evet`, yeni satır yok | ✅ |
| Aynı anahtar + farklı içerik → 409 | ✅ |
| Aynı kod (anahtarsız) → 409, hata günlüğünde `Reddedildi`, hatalı adım `STOKKART.SELECT` | ✅ |
| Kimliksiz 401, geçersiz anahtar 400 → hata günlüğünde (exception olmadan da) | ✅ |
| Düzenleme → yalnız değişen alanlar (önce/sonra); silme → silinen satırın izinli kolonları | ✅ |
| Hata günlüğünde istek değeri yok (yalnız alan adı/türü) | ✅ |
| Günlük veritabanı kapalı → 503, ERP'de değişiklik yok, hata önce dosyada, veritabanı açılınca SQL'e aktarıldı (`GeriAlindi`, adım `Gunluk.IslemGunlugu`, SQL 942) | ✅ |
| İmza dosyası yok → yazma 503 | ✅ |
| STOKKART trigger imzası farklı → kart ekleme 503 ("trigger değişmiş"), STOKKART'a bağlı olmayan liste değeri ekleme çalışıyor, `SemaGunlugu`'nda `Fark/Durdur` | ✅ |
| Kurulum betiği iki kez → ikincide değişiklik yok | ✅ |
| Commit sırasında bağlantı kopması (`SonucBelirsiz`) | ⬜ yapay olarak üretilemedi; kod yolu Codex denetiminde |
| Hizmet zorla kapatma, kuyruk/dosya dolu, eşzamanlı 100+ satır | ⬜ Faz 8 |

### Kod denetimi (Codex, `data/denetim/gunluk-2.md`, 26 bulgu)

Her bulgu koda karşı doğrulandı. Düzeltilenler:

| Bulgu | Düzeltme |
|---|---|
| K1 commit sonrası hata "belirsiz"/"geri alındı" görünüyordu | Commit ayrı `try`; yalnız `CommitAsync` hatası `SonucBelirsiz`. Commit'ten sonraki hata günlükte `Basarili` kalır |
| K2 okunamayan tanım (`"?"`) doğrulanmış sayılabiliyordu | `"?"` eşitlikten önce `Durdur`; imza üretimi okunamayan/eksik nesnede reddedilir; böyle imzalı dosya yüklenmez |
| K3 maskeleme | Çok hatalı `SqlException`'da her hata kendi numarasıyla maskelenir; tekrar anahtarı loga yazılmaz. **Kalan:** serbest metin kolonlar (`STOKADI`, `ACIKLAMA`) ve trigger'ın `RAISERROR` metni müşterinin kendi sunucusundaki günlüğe girer (kabul edilen risk: veri zaten o sunucuda); cari gibi kişisel veri tablolarına politika eklenirken ayrıca karar verilecek |
| Y1 anahtar zorunluluğu | `Islem(..., tekrarAnahtariZorunlu: true)`: belge açan işlemler anahtarsız çalışmaz (fatura/tahsilat/stok hareketi uçlarında kullanılacak). Anahtarsız belirsiz sonuçta mesaj "önce sorgula" der |
| Y2 tekrar kontrolünde günlük hatası 500 | Günlük SELECT/INSERT ortak sarmalayıcı → 503 |
| Y3 gövde sınırı | 1 MB (fazlası 413), 32 KB'tan sonra disk tamponu |
| Y4 gövde özeti hataları kayıtsız kalıyordu | Özet `try` içinde; yinelenen JSON alanı çökertmez (deneme: 201) |
| Y5 bozuk satır aktarımı durduruyordu | Satır satır aktarım, okunamayan/veri hatalı satır `karantina.jsonl`'e; yazarken önceki yarım satır kapatılır |
| Y6 1001 karakterlik mesaj | `Kisalt` sınırı aşmaz; bütün alanlar SQL uzunluklarına indirilir |
| Y7 imza kapsamı | Kolon harmanlaması, FK kolonları + güncelleme davranışı + güvenilirlik, UNIQUE filtresi, trigger açık/kapalı (programın açıp kapattığı 4 trigger hariç), modülün gerçek türü |
| Y8 şema adı | Yalnız `dbo` nesneleri |
| Y9 kurulumda `EXEC(... + QUOTENAME())` sözdizimi | Değişkene hazırlanır; `ALTER ROLE ADD MEMBER`; login yok / sysadmin ise durur (deneme: "giriş yok" hatası) |
| Y10 ayrı yazma hesabı | Üretimde `Verim:Yazma:Baglanti` boşsa yazma açılmaz (raporlar çalışır) |
| O1 tekrar cevabı okunamazsa | Okunamazsa 409, işlem yeniden çalıştırılmaz; başarı durumu dönüşümden sonra |
| O2 anahtar karşılaştırması | Kolon `Latin1_General_BIN2`; parametreler ANSI `DbString` |
| O3 başka kullanıcı aynı anahtar | 409 |
| O4 rollback hatası yutuluyordu | Ayrı loglanır, hata kaydına eklenir |
| O5 günlük INSERT satır sayısı | 1 değilse 503 |
| O6 aktarıcı belleği / konum dosyası | Turda en çok 500 satır, konum geçici dosya + yer değiştirme, şüpheli konumda baştan |
| O7 hata klasörü açılışı durduruyordu | Klasör ilk yazmada açılır |
| O8 eşzamanlı yeniden tarama | İstek yolunda yalnız ilgili veritabanı, kilitten sonra güncellik yeniden denetlenir, 20 sn sınır |
| O9 kısıt değişikliği yalnız uyarıydı | PK/UNIQUE/FK/CHECK ve varsayılan değişikliği `Durdur` |
| D1 yarım kalmış sürüm | `Durum ≠ Tamam` ise kurulum durur |
| D2 doluluk | Kullanılan alan (`FILEPROPERTY SpaceUsed`); `SemaGunlugu(ZamanUtc)` indeksi |
| D3 izlenebilirlik | `KurulumId` işlem kaydında, `BaglantiNo` (ClientConnectionId) hata kaydında, imza dosyası değişince yeniden yüklenir, adım listesi kesilirse yazılır |

Açık kalanlar: gövde özeti kimlik doğrulamasından önce (1 MB sınırıyla bırakıldı); 100+ satırlı belgede kayıt başına okuma (O10: fatura modülünde toplu okuma); birden çok doğrulanmış ERP sürümünün nesne nesne karışması (O9 ikinci kısım); trigger'ların yalnız kendi tablosundaki bağımlılıkları (SP'lerin çağırdığı SP'ler fatura modülünde eklenecek).

Düzeltmelerden sonra testler: ana 18/18 (yeni: 1 MB üstü 413, yinelenen JSON alanı), arıza 5/5, şema 3/3 + "trigger açılmış" senaryosu.

Bu sırada bulunan ve düzeltilen eski hata: `CONVERT(varchar(18), SatirVerNo, 1)` rowversion'da stili yok sayıyor, ham bayt dönüyordu → `CAST(SatirVerNo AS binary(8))` ile `0x…`.

Henüz yok: `/yonetim/gunluk` uçları ve ekranı (yönetici yetki kodu belirlenecek), müşteri kurulumuna (`Kur.ps1`) bağlama, SQL hesap ayrımının müşteri kurulumunda denenmesi.

## Neden bu seçim

| Seçenek | Karar |
|---|---|
| Yalnız TXT/JSON dosya | "Bu kartı kim değiştirdi" sorgusu zor, transaction'a bağlanamaz → hata için **kalıcı ara kayıt** olarak kullanılıyor |
| Verim veritabanında tablo | ERP güncellemesini ve yedeği etkiler → hayır |
| Ayrı sunucu/servis (Seq, ELK) | Müşteride ek kurulum → hayır |
| **Aynı SQL Server'da ayrı veritabanı** | tek kurulum adımı, SQL ile sorgulanır, işlemle atomik → **seçildi** |
| SQL Server Audit / CDC / ERP tablosuna trigger | Express'te yok ya da ERP'ye dokunur → hayır |
