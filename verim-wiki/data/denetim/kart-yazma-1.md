# Faz 2.1 ve 2.2 — Stok kartı yazma denetimi

**Sonuç: 1 kritik (K), 9 yüksek (Y), 10 orta (O) bulgu.**

`stokyasam-3` ve `stokbirim-1` kanıtları, sınanan işlemlerde ERP ile API'nin aynı sonucu ürettiğini destekliyor. Özellikle silme işleminin mevcut kapsamıyla müşteriye açılmasını önermiyorum. Kartla ilgisiz bir pazar yeri kaydının silinmesi ve bağlı kayıtların yetim kalması mümkün.

**Denetim sınırı:** Yerel dosya okuma ortam politikası tarafından engellendi. GitHub bağlantısından iki özel depoya da erişilemedi. Denetim, gönderilen kaynak kodu, SQL tanımları, reçete ve eşitlik raporları üzerinden yapıldı. Katalogdaki bütün referansları, ortak yazma altyapısını ve gerçek kolon tiplerini bağımsız doğrulayamadım. Bunlara bağlı bulguları ayrıca belirttim. Dosya satırları gönderilen kod metnine göredir.

## K — Kritik

### K1. Kart silme, başka bir markanın WooCommerce aktarım kaydını siliyor

**Kaynak:** `StokYazmaKomutlari.cs:158-178`, 🟧 `__STOKKART_Delete`, 🟧 `__MARKA_Insert`.

Marka ekleme trigger'ı kuyruğa şu iki kaydı yazıyor:

```sql
(@OzelList_ID, 1, 'insert', 'ticimax')
(@OzelList_ID, 1, 'insert', 'woo')
```

Kart silme trigger'ındaki koşul ise şöyle:

```sql
DELETE __AKTARIM
WHERE (Kart_Id = @StokKart_ID AND Tur = 'ticimax' AND Oncelik = 9)
   OR (Kart_Id = @StokKart_ID AND Tur != 'ticimax')
```

İkinci dalda `Oncelik` denetimi yok. `OzelList_ID` ve `StokKart_ID` bağımsız kimlik alanları.

**Senaryo:** `OzelList_ID = 8` olan yeni markanın Woo aktarımı bekliyor. `StokKart_ID = 8` olan ilgisiz, hareketsiz kart siliniyor. Kartın pazar yeri eşlemesi bulunmadığından API silmeye izin veriyor. Trigger markanın Woo aktarımını da siliyor. Ticimax marka kaydı kalıyor.

Bu, ERP'nin de taşıdığı yerel trigger hatasıdır. API'nin mevcut E9 koruması bunu yakalamıyor.

**Öneri:** Silmeden önce aynı `Kart_Id` altındaki kuyruk kayıtlarını kilit altında incele. Stok kaydı olduğu doğrulanamayan ve trigger'ın sileceği kayıt varsa 409 dön. Özellikle `Tur = 'woo' AND Oncelik = 1` durumunu kapsa. Trigger düzeltmesini ayrı ERP bulgusu olarak kaydet.

---

## Y — Yüksek

### Y1. `SatirVerNo` olmadan iyimser kilit atlanabiliyor

**Kaynak:** `StokYazmaUclari.cs:21-30`, `StokYazmaModelleri.cs:16-18`, `StokYazmaKomutlari.cs:120-122,158-160,390-398`.

```csharp
if (satirVerNo is not null &&
    !string.Equals(satirVerNo.Trim(), k.SatirVerNo,
                   StringComparison.OrdinalIgnoreCase))
    throw new CakismaHatasi(...);
```

DELETE parametresi açıkça nullable. PATCH modelindeki `string SatirVerNo` bildirimi de tek başına eksik veya null JSON değerinin reddedileceğini garanti etmiyor. Bu davranış uygulamanın JSON ayarlarına bağlı. [System.Text.Json zorunlu alan davranışı](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/required-properties), [nullable davranışı](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/nullable-annotations).

**Senaryo:** A kartı okuyor, B kartın adını değiştiriyor. A sürüm göndermeden DELETE çağırıyor. Mevcut kod güncel kartı kilitleyip siliyor. PATCH'te `{"ad":"YENİ"}` veya açık `satirVerNo:null` aynı riski taşıyor.

**Öneri:** PATCH ve sürüm korumalı DELETE için eksik, null, boş ya da biçimsiz sürüme 400, geçerli biçimdeki eski sürüme 409 dön. Sürüm biçimi `0x` + 16 hexadecimal hane olmalı. Ortak yardımcıdaki isteğe bağlı sürüm davranışını fiyat ve barkod uçları için koruyabilirsin.

### Y2. Kart silmede karta özel birim ve üretim reçetesi bağları eksik

**Kaynak:** `StokYazmaKomutlari.cs:25-50,165-177,201-205`, 🟧 `__J_STOK_UPDATE`, `TGR_STOKKART_InsteadOf_Delete`, `TGR_STOKKART_After_Delete`.

`KartBaglari` listesinde aşağıdaki bağlar bulunmuyor.

| Tablo | Bağ veya kanıt | Risk |
|---|---|---|
| `BIRIMTANIMDT` | `StokKart_FID`, API kendisi yazıyor | Karta özel birim yetim kalabilir |
| 🟧 `__URETIMRCT` | `StokKart_FID`, yerel UPDATE trigger'ında açık | Üretim reçetesi başlığı silinmiş kartı gösterebilir |
| `STOKKARTETIKETDEGER` | `StokKart_FID`, reçete 1 ve 9 | Etiket değerleri kalabilir |
| `BIRIMCARPAN` | Reçete E9 | Eski birim kayıtları kalabilir |
| `STOKRESIM` | Reçete E9 | Kart resimleri kalabilir |

Gönderilen silme trigger'larının hiçbirinde bu tabloların temizliği yok. Gerçek FK ve cascade durumları ayrıca katalogdan doğrulanmalı.

**Senaryo:** Hareketsiz karta `KOLI` ekleniyor. Birim varsayılan yapılmadığından kartın `SatirVerNo` değeri değişmiyor. Önceki sürümle DELETE gönderiliyor. `BIRIMTANIMDT` denetlenmeden silmeye geçiliyor.

**Öneri:** İlk sürümde bağlı kayıt varsa 409 dön. Katalogdan `StokKart_FID`, `StokKart_ID` ve farklı adlarla kurulmuş kart referanslarını çıkarıp kapsamı tamamla. Arşiv ve geçmiş tablolarını ayrıca sınıflandır.

### Y3. Silme denetimi ile DELETE arasında korumasız yarış var

**Kaynak:** `StokYazmaKomutlari.cs:160-177`.

Kod bu riski yorumda açıkça kabul ediyor.

```csharp
SELECT TOP 1 1 FROM [{tablo}] WHERE [{kolon}] = @id
```

Kartın `UPDLOCK, HOLDLOCK` altında olması, FK'siz başka bir tabloya yazan ERP oturumunu kendiliğinden engellemez.

**Senaryo:** API `DEPOSAYDT` tablosunda kayıt bulamıyor. ERP aynı kart için sayım satırı ekliyor. API diğer tabloları denetleyip kartı siliyor. FK bulunmadığı için sayım satırı yetim kalıyor.

Aynı pencere üretim reçetesi ve pazar yeri eşlemesinde de bulunuyor. Pazar yeri eşlemesi araya girerse yerel trigger yeni eşlemeyi doğrudan silebilir.

**Öneri:** FK'siz kritik bağları uygun indekslerle `UPDLOCK, HOLDLOCK` altında denetle. Çok büyük ve FK korumalı hareket tablolarında mevcut yaklaşım korunabilir. İndeks bulunmayan müşterilerde kilit maliyetini ayrıca ölç.

### Y4. Pasif kartın üretim reçetesi aktif kalabiliyor

**Kaynak:** `StokYazmaKomutlari.cs:139-153`, 🟧 `__J_STOK_UPDATE`.

```sql
IF (@oncekiDurum != @DurumKodu)
BEGIN
    UPDATE __URETIMRCT WITH (READPAST)
    SET DurumKodu = @DurumKodu
    WHERE StokKart_FID = @StokKart_ID
      AND ISLEMKODU = 'Orjinal'
END
```

İki ayrı sorun var.

- `READPAST`, başka transaction'ın satır kilidi tuttuğu reçeteyi atlayabilir. [SQL Server READPAST davranışı](https://learn.microsoft.com/en-us/sql/t-sql/queries/hints-transact-sql-table?view=sql-server-ver16).
- Önceki `DurumKodu` NULL ise `!=` karşılaştırması doğru olmaz.

**Senaryo:** Üretim uygulaması reçete satırını güncellerken API kartı pasif yapıyor. Trigger kilitli reçeteyi atlıyor. API 200 dönüyor. Kart pasif, `Orjinal` reçete aktif kalıyor.

**Öneri:** Durum değişince ilgili yerel reçetelerin son durumunu transaction içinde doğrula. Uyumsuzlukta geri al ve 409 dön. NULL başlangıç durumunu da vakala. Trigger hatasını ayrıca belgele.

### Y5. Trigger'ın değiştirdiği bağlı satırlar için günlük eşitliği kanıtlanmamış

**Kaynak:** `StokYazmaKomutlari.cs:148-153,175-178,200-212,228-230`; `stokyasam-3.md:9-21`, `stokbirim-1.md:9-28`.

Görünen komut kodunda kart silerken yalnız `b.Izle("STOKKART", id)` çağrılıyor. Trigger'ın silebildiği `FIYAT` ve `BARKOD` satırları ayrıca izlenmiyor. Bunlar 2.3'te doğrudan yazıldığında ise `b.Izle` ile takip ediliyor.

Benzer durumlar:

- Marka eklemede `__AKTARIM` +2.
- Durum değişiminde `__URETIMRCT` güncellemesi.
- Takım ilişkisi ve TY/HB seçenekleri varsa başka `STOKKART` satırlarının `Aktarim` değişikliği.
- Alternatif stok silmede başka kartın `miAlternatifiVar` değişikliği.

**Senaryo:** İki fiyat ve bir barkodu bulunan hareketsiz kart siliniyor. Veritabanından dört iş satırı silinirken komut yalnız kartı açıkça günlüğe bildiriyor.

Ortak günlük altyapısında otomatik yakalama veya gerekçeli kapsam dışı bırakma mevcut olabilir. Gönderilen kanıtlar bu ihtimali doğrulamıyor.

**Öneri:** Fiyatlı ve barkodlu kart silme vakası ekle. Günlük politikasına giren her bağlı satırın eski değerleriyle kaydedildiğini doğrula. Yerel trigger yan etkilerine uygulanacak günlük politikasını açıkça yaz.

### Y6. ANSI dönüşümünde sessiz veri kaybı riski

**Kaynak:** `StokYazmaKomutlari.cs:73-76,92-110,126-128,186-204,222-231,420-426`.

`Metin` yalnız kırpma ve `.Length` denetimi yapıyor. Tekillik sorgularında `Veritabani.Ansi(...)` kullanılırken INSERT ve UPDATE parametreleri çoğunlukla doğrudan C# `string` olarak gönderiliyor.

SQL Server'da `varchar` saklama kapasitesi bayt ve kod sayfasına bağlıdır. Desteklenmeyen Unicode karakterler dönüşümde kaybolabilir. [SQL Server char ve varchar](https://learn.microsoft.com/en-us/sql/t-sql/data-types/char-and-varchar-transact-sql?view=sql-server-ver16).

**Senaryo:** Türkçe ANSI kod sayfasındaki bir müşteride `ABC😀` stok kodu veya desteklenmeyen alfabe içeren marka adı gönderiliyor. Uygulama uzunluğu kabul ediyor. Veritabanındaki değer dönüşüm nedeniyle gönderilen değerden farklılaşabiliyor. Yanıt ise özgün değeri döndürüyor.

**Öneri:** Gerçek kolon tiplerini katalogdan doğrula. ANSI kolonlarda hedef kod sayfasına kayıpsız dönüşümü ve bayt sınırını doğrula. Tekillik sorgusu ve yazmada aynı doğrulanmış değeri kullan. Kayıplı girişe 400 dön.

### Y7. Eksik KDV alanı sıfır kabul edilebilir

**Kaynak:** `StokYazmaModelleri.cs:10-12`, `StokYazmaKomutlari.cs:73-76,413-417`.

`KartEkleIstek.Kdv` nullable olmayan `decimal`. JSON yapılandırması eksik constructor parametrelerini zorunlu tutmuyorsa gönderilmeyen KDV `0` olur. `Kdv(0)` geçerli kabul ediliyor.

**Senaryo:** Entegrasyon `kdv` alanını yanlışlıkla göndermiyor. Kart %0 KDV ile açılıyor. Kartın oranını varsayılan olarak kullanan sonraki belge işlemleri yanlış oranla devam edebiliyor.

Bu risk ortak JSON seçeneklerine bağlıdır. [Zorunlu constructor parametreleri](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/required-properties).

**Öneri:** KDV'nin gönderilmesini açıkça zorunlu tut. Eksik KDV ve açık `kdv:0` ayrı testler olsun. Aynı denetimi diğer zorunlu değer tipi alanlarına uygula.

### Y8. Seçim listesi tekilliği ERP ile eşzamanlı yazmada korunmuyor

**Kaynak:** `StokYazmaKomutlari.cs:218-231`.

```csharp
await b.Kilit("OZELLIST:" + tur);
```

Uygulama kilidi aynı kilidi alan API çağrılarını sıralar. ERP'nin reçetedeki `SELECT COUNT(*)` sorgusu bu kilide katılmıyor. Liste sorgusunda `UPDLOCK, HOLDLOCK` bulunmuyor.

**Senaryo:** API ve ERP aynı marka kodunu aynı anda arıyor. İkisi de bulamıyor. Benzersizlik kısıtı olmayan kurulumda iki marka açılıyor. 🟧 `__MARKA_Insert` toplam dört kuyruk satırı üretiyor.

**Öneri:** `TURU, OZELKOD` aramasını uygun indeks üzerinde aralık kilidiyle yap. ERP'nin kilitsiz ön denetiminden kaynaklanan kalan riski ayrıca doğrula. Tam tekillik için mevcut benzersizlik kısıtının varlığını katalogdan kontrol et.

### Y9. `BOSOLAMAZ` müşteri ve kullanıcı kuralları uygulanmıyor

**Kaynak:** `StokYazmaKomutlari.cs:71-116,120-154,184-214`; `yazma-stok.md` bölüm 1 adım 4, bölüm 9 adım 1 ve 9c.

ERP kart kaydında firma ve kullanıcı bazlı `VerimSQL.BOSOLAMAZ` kurallarını okuyor. Gönderilen komutlarda karşılığı yok.

**Senaryo:** Bir müşteride stok grubu zorunlu. API grup göndermeden kart açıyor veya PATCH ile `grupId:0` gönderip mevcut grubu kaldırıyor. ERP ekranının kabul etmeyeceği kart oluşuyor.

Demoda tablonun boş olması bu davranışı sınamıyor. Ortak altyapıda ayrıca uygulanıp uygulanmadığı doğrulanmalı.

**Öneri:** Ekleme ve düzenlemede işlem sonrası oluşacak kart değerlerini etkin zorunlu alan kurallarıyla karşılaştır. API'nin desteklemediği zorunlu alan varsa anlaşılır ret ver.

---

## O — Orta

| # | Kaynak | Bulgu ve somut senaryo | Öneri |
|---|---|---|---|
| O1 | `StokYazmaKomutlari.cs:184-210`, `StokYazmaModelleri.cs:22` | **Varsayılan birim değişiminde sürüm yok.** A ve B aynı kartı açıyor. A KOLI, B KUTU ekleyip varsayılan yapıyor. İşlemler sıralansa da B, A'nın seçimini fark etmeden eziyor. | `varsayilan:true` için `SatirVerNo` iste. Eski sürümde 409. |
| O2 | `StokYazmaKomutlari.cs:193-198` | **Ana birim metni doğrudan denetlenmiyor.** Eski bir kartta `BIRIMA='Adet'` fakat set bağı boş veya eksikse `Adet` adıyla çarpanı 10 olan ek birim açılabilir. | Kilitli kart okumasına `BIRIMA` ekle ve doğrudan karşılaştır. |
| O3 | `StokYazmaKomutlari.cs:78-86,98-110` | **Ana birim seçimi yalnız `CARPAN=1` ile yapılıyor.** Aynı sette çarpanı 1 olan iki farklı birim varsa küçük kimlikli olan sessizce seçiliyor. `BOLEN` ve hesaplanan `RefCarpan` denetlenmiyor. | Gerçek ana birim kuralını SQL tanımıyla doğrula. Belirsiz sette 409 dön. |
| O4 | `StokYazmaKomutlari.cs:186-191,429-430` | **e-Fatura birimi yalnız biçim olarak doğrulanıyor.** Örneğin `00` iki alfanümerik karakter olduğu için kabul edilir. Kodun geçerli bir birim tanımı olduğu araştırılmıyor. | Desteklenen birim kodu listesinden üyelik denetimi yap. Biçim denetimini koru. |
| O5 | `StokYazmaKomutlari.cs:78-94,131-137,406-410` | **Referans okuması kilitsiz.** Grup doğrulandıktan sonra kart kodu kilidi beklenirken ERP grubu silebilir. Kart geçersiz grup kimliğiyle yazılabilir veya FK hatası alabilir. | Grup, marka ve birim setini transaction sonuna kadar uygun kilitle koru. Kilit sırasını ortaklaştır. |
| O6 | `StokYazmaKomutlari.cs:126-153` | **Değişmeyen alan tekrar yazılıyor.** Aktif karta tekrar `durum:"Aktif"` gönderildiğinde `SatirVerNo` ilerler, `TABLODEGKISI` değişir, pazar yeri ve takım trigger'ları çalışabilir. [SQL Server rowversion davranışı](https://learn.microsoft.com/en-us/sql/t-sql/data-types/rowversion-transact-sql?view=sql-server-ver17). | Mevcut değerlerle karşılaştır. Değişiklik yoksa güncel sürümü yazmadan dön. |
| O7 | `StokYazmaKomutlari.cs:225-227` | **Var olan liste değerinin kayıtlı yazımı dönmüyor.** Büyük/küçük harf duyarsız karşılaştırmada kayıt `OKUL`, istek `okul` ise aynı kimlikle kullanıcının gönderdiği `okul` döner. | Sorgudan `OzelList_ID` ile birlikte gerçek `OZELKOD` değerini oku. |
| O8 | `StokYazmaKomutlari.cs:56-62` | **Şema bağımlılıkları eksik.** Silmede `__` tablolarının tamamı bağımlılık listesinden çıkarılıyor. Örneğin `__HB_STOK.StokKart_ID` değişirse çalışma sırasında sorgu hatası oluşabilir. Güncelleme trigger'larının okuduğu TY/HB seçenekleri de listede yok. | Kurulumda mevcut yerel nesneleri koşullu bağımlılık olarak kaydet. |
| O9 | `StokYazmaKomutlari.cs:175-178` | **Silmenin sonucu ayrıca doğrulanmıyor.** Değiştirilmiş bir `INSTEAD OF DELETE` trigger'ı kartı silmeden dönerse yalnız dış komutun satır sayısına güvenmek yanıltıcı olabilir. | Fiş silmedeki yaklaşımı kullan. Kartın ve temizlenmesi beklenen bağlı kayıtların kalmadığını doğrula. |
| O10 | `stokbirim.yaml:10,33-40`, `stokbirim-1.md:11-14,118-122` | **e-Fatura kodu eşitlik kanıtında açıklanmamış.** ERP adımı boş kod tarif ediyor, API `CT` gönderiyor. Raporda `BIRIMTANIMDT` eşit ve `EFaturaBirimi` için dışlanan fark görünmüyor. | İki görüntüdeki gerçek alan değerini ve karşılaştırma kurallarını incele. ERP'de `CT` girildiyse vaka tarifini düzelt. |

## Yetki kodları

| Uç | Kod | Değerlendirme |
|---|---|---|
| `POST /kart` | `StokEkleme` | Uyumlu |
| `PATCH /kart/{id}` | `StokDegistirme` | Uyumlu |
| `DELETE /kart/{id}` | `StokSilme` | Uyumlu |
| `POST /kart/{id}/birim` | `StokDegistirme` | Kart düzenleme kapsamında tutarlı |
| `POST /liste` | `StokEkleme` | Ayrı karar ve test gerekli |

**Kaynak:** `StokYazmaUclari.cs:14-37,93-98`.

Beş uçta da yetkisiz isteklerin 403 döndüğü kanıtlanmış. Ancak yetkilerin ayrı ayrı kapatıldığı bir matris bulunmuyor.

Özellikle yalnız `StokDegistirme` yetkisi olan kullanıcı mevcut karta grup atayabilirken yeni grup açamıyor. Yalnız `StokEkleme` yetkisi olan kullanıcı ise marka açıp pazar yeri aktarımını tetikleyebiliyor. Bunun ERP'deki yetki davranışıyla eşleştiği henüz kanıtlanmış değil. Mevcut bilgilerle kesin yetki hatası saymıyorum.

## Programdan bilinçli farklar

| Fark | Karar |
|---|---|
| Kodun istemciden zorunlu alınması | Uygun. Müşteriye özel kod üretim düzenini koruyor. |
| Transaction ve stok kodu kilidi | Uygun. API çağrıları arasındaki kod yarışını önlüyor. |
| PATCH iyimser kilidi | Uygun tasarım. Y1 kapatılmalı. |
| `ENVANTEREDERI` yazılmaması | Reçetedeki varsayılan kararla uyumlu. Alan bir sonraki ERP kaydına kadar eski kalabilir. |
| Etiket temizliğinin yapılmaması | Uygun. Koşulsuz silme ve boş silme günlüğü yan etkisini önlüyor. |
| e-Fatura biriminin zorunlu tutulması | Uygun. O4 ve O10 açık. |
| Birim satırının aynı değerlerle yeniden yazılmaması | Uygun. Gönderilen tanımlarda `BIRIMTANIMDT` trigger'ı yok. |
| Takım ve pazar yeri bağlantılı kartın silinmemesi | Uygun. K1 ve Y3 nedeniyle koruma henüz tamamlanmamış. |
| Genel barkod temizliğinin ve yetki dönüşümünün yapılmaması | Uygun. E13 ile uyumlu. |

Ayrıca ERP'nin PATCH ve birim kaydında tekrarladığı stok kodu denetimi API'de yapılmıyor. Kod bu uçlardan değiştirilemediği için bunu bağımsız bir yüksek risk saymıyorum. Önceden mükerrer kod bulunan müşteride ERP ile kabul davranışı farklılaşabilir.

## Eklenmesi gereken eşitlik vakaları

Mevcut iki koşuda toplam **25 istek, 8 başarılı işlem ve 17 ret** doğrulanmış. Aşağıdaki senaryolar bu kanıtların dışında kalıyor.

| Öncelik | Vaka | Beklenen |
|---|---|---|
| K | Marka ve kart kimliği aynı, Woo marka aktarımı bekliyor, kart silme | 409, marka kuyruğu korunur |
| Y | Karta özel birim ekle → kartı sil | 409 veya belgelenmiş eksiksiz temizlik |
| Y | 🟧 `__URETIMRCT` bağlı kartı sil | 409 |
| Y | Fatura, fiş, sipariş, sayım, üretim ve reçete bağlarını ayrı ayrı silmeye çalış | Her biri 409 |
| Y | Takımın iki yönü ve Woo dahil pazar yeri eşlemeleri | 409 |
| Y | İki oturumda kart silme ile FK'siz sayım ekleme | Yetim kayıt oluşmaz |
| Y | PATCH ve DELETE eksik/null/bozuk sürüm | 400 |
| Y | Eksik KDV ve açık sıfır KDV | 400 ve 201 |
| Y | Fiyatlı ve barkodlu hareketsiz kartı sil | Trigger temizliği ve günlük eşitliği |
| Y | Marka açma | `OZELLIST` +1, `__AKTARIM` +2 |
| Y | Kilitli üretim reçetesi olan kartı pasif yapma | Tutarlı sonuç veya geri alma |
| Y | ANSI dışı karakter ve kolon uzunluk sınırları | Kayıpsız kayıt veya 400 |
| O | `varsayilan:true` ile KOLI ekle | Üç varsayılan birim alanı ve yeni sürüm |
| O | Aynı liste değerini farklı tekrar anahtarıyla yeniden iste | 200, `Yeni=false`, yeni satır yok |
| O | Marka atama, grup/marka kaldırma, açıklama temizleme | ERP ile kolon eşitliği |
| O | Renk ve ölçü listesi ekleme | Doğru `TURU`, marka kuyruğu oluşmaz |
| O | Yalnız ekleme, yalnız değiştirme, yalnız silme yetkili kullanıcılar | Uç bazında doğru kabul ve ret |

Başarısız vakalarda mevcut standardın veri değişmemesi, işlem günlüğü oluşmaması ve hata günlüğü doğrulaması korunmalı.

## Son karar

**Öncelik sırası**

1. **K1, Y2, Y3:** Kart silmede veri kaybı ve yetim kayıt riskleri.
2. **Y1, Y4, Y5:** Sürüm koruması, üretim reçetesi tutarlılığı ve günlük kapsamı.
3. **Y6–Y9:** Girdi doğrulama, seçim listesi tekilliği ve müşteri kuralları.
4. **O1–O10:** Birim davranışları, şema bağımlılıkları ve kanıtların tamamlanması.

En önemli sonuç, boş kartın başarıyla silinmesinin bağlı kart silme güvenliğini kanıtlamadığıdır. **DELETE ucu için K1 kapatılmadan müşteri kullanımına geçilmemeli.**

Kodda veya veritabanında değişiklik yapılmadı.