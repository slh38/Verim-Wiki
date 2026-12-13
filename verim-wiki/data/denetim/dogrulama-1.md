# Bağımsız denetim — ERP = API = Günlük

**Karar: Mevcut standart ve araç, iddiayı tam olarak kanıtlamıyor.** Yanlış «geçti» sonucu üretebilecek 6 kritik, 13 yüksek ve 4 orta düzey bulgu tespit ettim.

Özellikle `stokyasam-1` raporunda ana tablo `STOKKART`, ERP–API karşılaştırmasında hiç görünmüyor. Ekleme ve düzenleme işlemlerinin doğruluğu bağımsız olarak kanıtlanmamış.

Denetim, sağlanan dosyaların statik incelemesine dayanıyor. Yerel komut çalıştırma ortam politikası tarafından engellendi ve GitHub üzerinden `demo_anlik.py` dosyasına erişemedim. Bu nedenle görüntü alma aracına ilişkin bulguların doğrulanamayan kısımlarını koşullu belirttim.

## K — Kritik

| Kimlik | Dosya / işlev | Sorun | Somut düzeltme |
|---|---|---|---|
| **K01** | `esitlik.py::karsilastir` | Yalnız başlangıç ve bitiş karşılaştırılıyor. Ekle→düzenle→sil zincirinde yanlış yazılan veya hiç düzenlenmeyen ana kayıt net farktan kayboluyor. | Her ERP adımı ve her API isteği sonrasında ayrı görüntü al. Adım bazında karşılaştır. |
| **K02** | `esitlik.py::gunluk_kontrol` | `for t, st in durum.items()` yalnız günlükte adı geçen tabloları denetliyor. `Degisiklik=[]` dönen üç başarılı işlem, beklenen işlem adları doğruysa B kontrolünü geçebilir. | Beklenen ana tabloları vaka dosyasında zorunlu tanımla. Günlükten bağımsız olarak her birinin değişikliklerini denetle. |
| **K03** | `esitlik.py::gunluk_kontrol` — yeniden oynatma | Sonradan silinen kaydın ara değerleri yalnız günlüğün kendi içinde doğrulanıyor. Gerçekte KDV 10→20 iken günlük 8→18→sil şeklinde tutarlıysa geçebilir. | Her isteğin günlük değişikliklerini o isteğin bağımsız önce/sonra görüntüleriyle doğrula. |
| **K04** | `esitlik.py::gunluk_kontrol`, `main` | `-api.json` bulunmadığında sıfır sorun dönüyor. Vaka bulunmasa da API görüntüsü alınabiliyor. Rapor buna rağmen «günlük = veritabanı» yazabiliyor. | Vaka, istek kaydı veya zorunlu kontrol eksikse başarısız çık. Elle yapılan testleri ayrı `EKSİK KANIT` durumuyla raporla. |
| **K05** | `esitlik_kurallari.yaml`, `karsilastir` — `rpr_DELETEDRECORDS.*` | Kural ERP tarafındaki **her türlü eksik satırı**, ayrıca iki taraftaki eşleşmeyen silme ve güncelleme farklarını da affediyor. Gerçek silme izleri kaybolabilir. | Yalnız `DeletedRecord_ID=NULL`, belirtilen tablo adı, beklenen bayrak ve adım başına beklenen adet kombinasyonunu kabul et. Diğer farkları düşür. |
| **K06** | `demo_anlik.py::SINIR`, `esitlik.py::karsilastir` | Belirtilen 20.000 satır sınırı nedeniyle tablolar atlanıyorsa iki görüntüde de bulunmayan tablo görünmez kalır. Karşılaştırıcı kapsam eksikliğini denetlemiyor. | Görüntüye tüm tablo envanterini, satır sayılarını ve atlama nedenlerini ekle. Kapsam dışı kalan ilgili tablo varsa testi başarısız say. Büyük tabloları anahtar aralıklarıyla karşılaştır. |

## Y — Yüksek

| Kimlik | Dosya / işlev | Sorun | Somut düzeltme |
|---|---|---|---|
| **Y01** | `esitlik.py::gunluk_kontrol` — `alanlar` | İzinli kolon politikası okunmuyor. Eklenen kayıtta eksik alanlar, silinen kayıtta boş alan listesi ve veritabanında bulunmayan uydurma alanlar geçebilir. | Tablo ve işlem türüne göre izinli/zorunlu kolon kümelerini tanımla. Eksik, fazladan ve yasak alanları ayrı ayrı reddet. |
| **Y02** | `esitlik.py::gunluk_kontrol` — `dokunulan` | Aynı istekte aynı kayıt birden fazla kez geçebilir. `set` tekrarları gizliyor. Sahte A→B→A değişiklikleri geçebilir. Bilinmeyen `tur` da hata üretmiyor. | İstek bazında olay sırası ve çokluğunu denetle. İzin verilen geçişleri açıkça tanımla. Bilinmeyen türleri reddet. |
| **Y03** | `esitlik.py::_esit` | `float` dönüşümü `"0004"` ile `"4"` değerlerini, hatta `9007199254740992` ile `9007199254740993` sayılarını eşit sayabilir. `strip()` anlamlı boşlukları gizler. `None` ile `"None"` de eşleşebilir. | SQL kolon tipine göre karşılaştır. Sayılarda `Decimal` veya tam sayı, metinde birebir eşitlik ve NULL için ayrı kontrol kullan. |
| **Y04** | `esitlik.py::satirlar_`, `karsilastir` | `r[0]` ve `next(iter(r.values()))` ilk kolonu kimlik kabul ediyor. İlk kolon benzersiz değilse sözlük oluşturulurken satırlar sessizce eziliyor. Birleşik anahtarlar desteklenmiyor. | Sistem kataloglarından gerçek PK/benzersiz anahtarı al. Birleşik anahtarları destekle. Anahtar tekrarı veya belirsizliğinde testi durdur. |
| **Y05** | `esitlik.py::karsilastir` — `icerik`, `Counter` | İçerik eşleme kimliği kaldırıyor ancak kimliklerin diğer tablolardaki referanslarını doğrulamıyor. Aynı içerikli kayıtların yanlış ilişkilendirilmesi gözden kaçabilir. | ERP–API kimlik eşleme tablosu oluştur. Bağlı `_FID` değerlerini bu eşlemeyle doğrula. Belirsiz eşlemeyi kabul etme. |
| **Y06** | `esitlik_kurallari.yaml` — `STOKKART.ENVANTEREDERI` | Gerekçe API'nin kolona dokunmaması. Kural ise API'nin bu kolona yanlış değer yazmasını da affediyor. `stokyasam` bütün kuralları miras alıyor. | İşlem türü ve yön belirten kural kullan. API değerinin önceki değere eşit kaldığını ayrıca doğrula. |
| **Y07** | `esitlik_kurallari.yaml` — `her_zaman_dislanan_kolonlar` | `*_UUID`, `SAAT`, `Saat` bütün tablolarda dışlanıyor. NULL GUID, sabit GUID, yanlış belge saati veya değişmemiş rowversion fark edilmeyebilir. | Dışlamaları tablo/kolon bazında sınırla. GUID benzersizliği, zaman aralığı ve rowversion değişimi gibi özellikleri ayrıca sına. |
| **Y08** | `esitlik_kurallari.yaml` — `gurultu_tablolar` | `VerimSQL.KULLANICIZAMANI` bütünüyle karşılaştırmadan çıkarılıyor. API'nin ilgisiz kullanıcıya kayıt eklemesi veya satır silmesi de gizlenebilir. | Sadece beklenen kullanıcının izinli zaman kolonundaki değişikliğini dışla. Ekleme, silme ve diğer kolon farklarını denetle. |
| **Y09** | `esitlik.py::gunluk_kontrol` — `t = f"Verim_1.…"` | Günlük her zaman `Verim_1` tablosuna uygulanıyor. `firma` parametresi, başka firma veritabanları ve `VerimSQL` değişiklikleri doğru adreslenemiyor. | Günlük olayına veritabanı, firma ve şema bilgisi ekle. Vaka kapsamındaki bütün veritabanlarını doğrula. |
| **Y10** | `esitlik.py::api_calistir`, `gunluk_kontrol` — tekrar | Tekrar öncesi ve sonrası görüntü yok. Farklı bir `KayitNo` ile veya anahtarsız oluşan fazladan günlük satırı, yalnız `TekrarAnahtari` sayımıyla kaçabilir. Kaydedilen `tk["kayitNo"]` kullanılmıyor. | Tekrar etrafında ayrı veri ve günlük farkı al. Yeni işlem oluşmadığını, yanıtın ve kayıt ilişkisinin sözleşmeye uyduğunu denetle. |
| **Y11** | `esitlik.py::hazirla`, `api_calistir`, `karsilastir` | Aynı vaka adı tekrar kullanıldığında anahtarlar değişmiyor. Eski JSON, görüntü veya günlük kayıtlarının yeni çalıştırmayla karışmasını önleyen doğrulama yok. | Her çalıştırmaya benzersiz `RunId` ver. Görüntüleri, anahtarları, vaka/kural özetlerini ve günlük sorgularını bu kimliğe bağla. |
| **Y12** | `esitlik.py::gunluk_kontrol` — başarısız istek | Hata durumunda yalnız `IslemGunlugu` satır sayısı kontrol ediliyor. Eksik `X-Kayit-No` ile sorgu boş dönebilir. Kısmi veri yazımı ve hata kaydının doğruluğu denetlenmiyor. | Başarısız istek için bağımsız veri farkının sıfır olduğunu kanıtla. Kayıt numarasını ve beklenen hata günlüğü politikasını doğrula. |
| **Y13** | `yazma-dogrulama.md` adım 1, `stokyasam.yaml` | Yalnız başarılı yaşam döngüsü var. Yetkisiz 403, eski `satirVerNo` ile 409, doğrulama hatası, mükerrer kod ve bulunamayan kayıt sınanmıyor. | Her uç için zorunlu olumsuz vaka matrisi oluştur. Beklenen HTTP, sıfır veri değişikliği ve günlük davranışını birlikte doğrula. |

## O — Orta

| Kimlik | Dosya / işlev | Sorun | Somut düzeltme |
|---|---|---|---|
| **O01** | `yazma-dogrulama.md` D, `api_calistir` | Tekrar istekleri ardışık. Eşzamanlı aynı anahtar, aynı anahtarla farklı gövde ve aynı rowversion ile yarışan iki düzenleme sınanmıyor. | Paralel istek vakaları ekle. Tek geçerli yazım, beklenen çakışma ve doğru günlük sayısını doğrula. |
| **O02** | `yazma-dogrulama.md` — vaka biçimi | Çok satırlı belgeler için başlık–detay ilişkisi, satır adetleri, toplamlar ve ara satır hatasında işlemin bütünüyle geri alınması zorunlu değil. | Çok satırlı belge, yinelenen ürün, satır ekleme/silme ve ortadaki satırın reddedildiği atomiklik vakalarını zorunlu kıl. |
| **O03** | `esitlik.py::gunluk_kontrol` — `SemaGunlugu` | `ZamanUtc >= başlangıç` sorgusunda bitiş, firma ve istek sınırı yok. Şema doğrulaması hiç çalışmasa bile `Durdur` sayısı sıfır olabilir. | İsteklerle ilişkili şema doğrulama sonucunu ve imza sürümünü pozitif olarak doğrula. Zaman aralığını sınırla. |
| **O04** | `yazma-dogrulama.md`, `esitlik.py` üst açıklaması, `stokyasam-1.md` | Standart kimlikle eşleme diyor, araç bazı tablolarda içerikle eşliyor. Araç açıklaması şema günlüğünde kayıt olmamalı diyor, kod yalnız `Durdur` arıyor. Kanıt tablosunda `stokyasam-1` bulunmuyor. | Belgeleri gerçek kontrol davranışıyla uyumlu hale getir. Kanıt tablosuna kapsam, araç sürümü ve eksik kontrolleri ekle. |

## `stokyasam-1` raporunun kanıt değeri

| İddia | Denetim sonucu |
|---|---|
| ERP ve API aynı stok kartını oluşturdu | ❌ Kanıtlanmamış |
| ERP ve API aynı alanları düzenledi | ❌ Kanıtlanmamış |
| Son görüntüde karşılaştırılan iz tabloları uyumlu | ✅ Tanımlı istisnalar kapsamında |
| Günlükteki ara değerler gerçek veritabanı değerleriyle aynı | ❌ Kanıtlanmamış |
| Tekrar isteklerinin HTTP yanıtları aynı | ✅ Rapora göre |
| Tekrar istekleri hiçbir ek veri yazmadı | ⚠️ Kısmen doğrulanmış |
| Başarısızlık ve eşzamanlılık davranışı doğru | ❌ Sınanmamış |

## Önerilen kabul kararı

`stokyasam-1` için **⚠️ Kısmi kanıt — yeniden test gerekli** durumunu öneriyorum.

Öncelikle K01–K06 kapatılmalı. Ardından her işlem için aşağıdaki üç eşitlik bağımsız doğrulanmalı.

```text
ERP adım farkı   = API adım farkı
API adım farkı   = Günlükte beklenen değişiklikler
API tekrar farkı = ∅
```

**En önemli ilke, günlüğün doğruluğunu günlüğün kendi anlattığı geçmişle değil, her isteğin bağımsız veritabanı görüntüsüyle kanıtlamaktır.**