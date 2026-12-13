## Bağımsız denetim — İkinci değerlendirme

**Karar: Kısmi kanıt.** `stokyasam-2` önceki rapora göre önemli ölçüde güçlenmiş. Özellikle `STOKKART` ekleme, düzenleme ve silme işlemleri artık ayrı ayrı karşılaştırılıyor. Ancak araç hâlâ yanlış «geçti» sonucu üretebilir.

İnceleme sağlanan dosyaların statik analizine dayanıyor. `demo_anlik.py` ve güncel standart belgesi ekte bulunmadığından ilgili değerlendirmeler sınırlıdır.

## 1. Önceki bulguların durumu

| Seviye | Kapandı | Kısmen | Açık | Toplam |
|---|---:|---:|---:|---:|
| Kritik | 3 | 3 | 0 | 6 |
| Yüksek | 1 | 6 | 6 | 13 |
| Orta | 0 | 2 | 2 | 4 |
| **Toplam** | **4** | **11** | **8** | **23** |

### K — Kritik

| Kimlik | Durum | Gerekçe |
|---|---|---|
| K01 | 🟢 Kapandı | `api_calistir` ve `karsilastir` her işlem için ayrı görüntü ve adım farkı kullanıyor. |
| K02 | 🟢 Kapandı | `gunluk_istek` beklenen tabloları zorunlu tutuyor ve ters yönde satır kontrolü yapıyor. Boş `Degisiklik` geçemiyor. |
| K03 | 🟢 Kapandı | `gunluk_istek` bildirilen ara değerleri isteğin bağımsız önce/sonra görüntüleriyle doğruluyor. Alan eksiksizliği Y01 kapsamında. |
| K04 | 🟡 Kısmen | `karsilastir` eksik dosyaları `EKSİK KANIT` sayıyor. Boş veya eksik istek listesi hâlâ geçebiliyor. |
| K05 | 🟡 Kısmen | `veri_karsilastir` yalnız ERP fazlası eklemeleri affediyor. `yalniz_erp` koşulunda kimlik, bayrak ve adet sınırı eksik. |
| K06 | 🟡 Kısmen | `goruntu` bildirilen `atlanan` tabloları reddediyor. Tam envanter ve `atlanan` alanının zorunluluğu doğrulanmıyor. |

### Y — Yüksek

| Kimlik | Durum | Gerekçe |
|---|---|---|
| Y01 | 🟡 Kısmen | `gunluk_istek` ekleme/silmede boş ve uydurma alanları reddediyor. Zorunlu kolon kümeleri ve güncellemede alan eksiksizliği yok. |
| Y02 | 🟢 Kapandı | `TURLER` bilinmeyen türleri, `gorulen` sayacı aynı kayıt için tekrarlanan olayları reddediyor. |
| Y03 | 🟡 Kısmen | `_esit` NULL, boşluk ve büyük sayı sorunlarını iyileştiriyor. SQL tipi bilinmediğinden `"1"` ile `"1.00"` metinleri hâlâ eşit. |
| Y04 | 🔴 Açık | `_kimlik` ve `_satir` ilk kolonu kimlik kabul ediyor. Gerçek PK, birleşik anahtar ve çakışma kontrolü yok. |
| Y05 | 🔴 Açık | `veri_karsilastir.icerik` kimliği kaldırıyor. Kimlik eşlemesi ve ilişkili `_FID` doğrulaması yok. |
| Y06 | 🔴 Açık | `_dislanan` üzerinden `ENVANTEREDERI` farkı iki yönde de affediliyor. API'nin kolona dokunmadığı doğrulanmıyor. |
| Y07 | 🔴 Açık | `her_zaman_dislanan_kolonlar` küresel kalmış. GUID, saat ve rowversion özellikleri ayrıca sınanmıyor. |
| Y08 | 🔴 Açık | `gurultu` ile `KULLANICIZAMANI` tablosu A, C ve D kontrollerinden bütünüyle çıkarılıyor. |
| Y09 | 🔴 Açık | `gunluk_istek` tablo adlarını hâlâ sabit `Verim_1` önekiyle oluşturuyor. |
| Y10 | 🟡 Kısmen | Tekrar görüntüsü ve `n2`/`n3` kontrolleri eklenmiş. Farklı anahtar ve kayıt numarasıyla oluşan ek günlük satırları kaçabilir. |
| Y11 | 🟡 Kısmen | `hazirla` eski dosyaları temizliyor, `api_calistir` saniye çözünürlüklü koşu kimliği üretiyor. Görüntüler ve yapılandırmalar koşuya bağlanmıyor. |
| Y12 | 🟡 Kısmen | `gunluk_istek` kayıt numarası, veri farkı ve günlük adetlerini doğruluyor. `HttpDurum` ve `Sonuc` değerlerini yalnız raporluyor. |
| Y13 | 🟡 Kısmen | `stokyasam.yaml` dört ret senaryosu içeriyor. Yetkisizlik, doğrulama hatası ve uç başına zorunlu ret matrisi eksik. |

### O — Orta

| Kimlik | Durum | Gerekçe |
|---|---|---|
| O01 | 🔴 Açık | `api_calistir` tekrarları ardışık çalıştırıyor. Eşzamanlılık ve farklı gövdeyle anahtar tekrarı sınanmıyor. |
| O02 | 🔴 Açık | Vaka yapısında başlık–detay ilişkisi, toplamlar ve çok satırlı atomiklik kontrolleri zorunlu değil. |
| O03 | 🟡 Kısmen | `SemaSurum` doluluğu ve zaman aralığı eklenmiş. Beklenen imza, firma ve istekle ilişkili pozitif şema doğrulaması yok. |
| O04 | 🟡 Kısmen | Araç açıklaması ve yeni rapor gerçek davranışa yaklaşmış. Güncel standart belgesi doğrulanamadı, raporda araç sürümü ve kapsam özeti yok. |

## 2. Yeni bulgular

| Kimlik | Seviye | İşlev | Hata / yanlış «geçti» yolu |
|---|---|---|---|
| **N01** | 🔴 Kritik | `karsilastir` | `istekler: []` ve sıfır `Durdur` olayıyla hiçbir veri veya günlük kontrolü yapılmadan çıkış kodu **0** olabilir. |
| **N02** | 🔴 Kritik | `karsilastir` | Vaka içeriğiyle gerçekleşen istekler karşılaştırılmıyor. Yedi isteğin yalnız ilkini içeren geçerli JSON, ERP adımı 1 ile geçebilir. |
| **N03** | 🔴 Kritik | `gunluk_istek` | `degisti` olayında `alanlar: {}` kabul ediliyor. Gerçek değişiklik varsa satır görülmüş sayılıyor ve hiçbir değer doğrulanmadan B geçiyor. |
| **N04** | 🔴 Kritik | `gunluk_istek` | Uydurma `eklendi-sonra-silindi` olayı, başlangıçta ve sonda bulunmayan herhangi bir kimlikle doğrulanabiliyor. Beklenen tablo şartını da karşılıyor. |
| **N05** | 🔴 Kritik | `hazirla`, `karsilastir` | Başlangıç eşitliği yalnız `hazirla` sırasında sınanıyor. Başarısız hazırlıktan sonra karşılaştırmaya devam edilirse farklı başlangıçlar geçebilir. |
| **N06** | 🟠 Yüksek | `karsilastir` | `sorted(set(...))` ERP adımlarının tekrarını ve yanlış sırasını gizliyor. `[2,1,1,3]` sıralama kontrolünü geçiyor. |
| **N07** | 🟠 Yüksek | `karsilastir` | D kontrolü yalnız JSON'da `tekrar` varsa çalışıyor. Beklenen tekrar kaydı eksikse test yine geçebiliyor. |
| **N08** | 🟠 Yüksek | `gunluk_istek` | Ters kontrol yalnız `beklenen ∪ gorulen` tablolarını kapsıyor. Her iki tarafta aynı şekilde değişen, günlükte unutulmuş yan tablo kaçabiliyor. |
| **N09** | 🟠 Yüksek | `gunluk_istek` | Eklemede eski değer, silmede yeni değer denetlenmiyor. Günlükte bu alanlara uydurma değer yazılması geçebiliyor. |
| **N10** | 🟠 Yüksek | `gunluk_istek`, `karsilastir` | Asıl `KayitNo` ile `TekrarAnahtari` aynı günlük satırında doğrulanmıyor. İki farklı satır bağımsız kontrolleri sağlayabilir. |
| **N11** | 🟠 Yüksek | `karsilastir` | Tekrarın `X-Kayit-No` başlığı eksikse boş dizeyle sorgu yapılıyor. Sıfır satır sonucu başarı kabul edilebiliyor. |
| **N12** | 🟠 Yüksek | `api_calistir` | Tekrar yanıtı `g2 == g` ile karşılaştırılıyor. Python'da `True == 1` olduğundan JSON türü değişmiş yanıt aynı sayılabilir. |
| **N13** | 🟠 Yüksek | `veri_karsilastir` | Değişmeyen kolon için gerçek metin olarak `"(değişmedi)"` kullanılıyor. Aynı metne yapılan tek taraflı güncelleme gizlenebilir. |
| **N14** | 🟠 Yüksek | `_esit` | Tarihte `rstrip("0")` saniyenin anlamlı sıfırını da siliyor. `12:00:10` ile `12:00:10.000` yanlış biçimde farklı çıkabilir. |
| **N15** | 🟠 Yüksek | `api_calistir`, `karsilastir` | Son ret görüntüsünden sonra 35 saniye bekleniyor ancak yeniden görüntü alınmıyor. Gecikmeli veri yazımı son kontrolden kaçabilir. |
| **N16** | 🟡 Orta | `_istek` | HTTP başlıkları normal `dict` nesnesine dönüştürülüyor. Büyük/küçük harf farklılığı geçerli başlıkların eksik sayılmasına yol açabilir. |

## 3. `stokyasam-2` kanıt değeri

| İddia | Denetim sonucu |
|---|---|
| ERP ve API stok kartını aynı şekilde ekledi | ✅ Tanımlı istisnalar kapsamında |
| ERP ve API stok kartını aynı şekilde düzenledi | ✅ Tanımlı istisnalar kapsamında |
| ERP ve API stok kartını aynı şekilde sildi | ✅ Tanımlı istisnalar kapsamında |
| Günlükte bildirilen normal alan değerleri veritabanıyla uyumlu | ✅ Rapor kapsamında |
| Günlük bütün gerekli değişiklikleri eksiksiz içeriyor | ⚠️ Kanıtlanamadı |
| Tekrarlar ek veri yazmadı | ✅ Görüntü kapsamındaki tablolarda |
| Tekrarlar hiçbir ek günlük kaydı oluşturmadı | ⚠️ Kısmi kanıt |
| Dört ret senaryosu beklenen HTTP sonucunu verdi | ✅ Doğrulandı |
| Tüm ret ve eşzamanlılık yolları doğru | ⚠️ Kapsam eksik |

**Önerilen kabul kararı: ⚠️ KISMİ KANIT — standart henüz tam kabul için hazır değil.**

Öncelikle **N01–N05, K05, K06 ve Y01** kapatılmalı. `stokyasam-2` raporunda somut bir veri uyuşmazlığı görünmüyor. Ancak karşılaştırıcının eksik kanıtla başarı üretebilmesi, koşulsuz **ERP = API = Günlük** sonucunu henüz güvenilir kılmıyor.