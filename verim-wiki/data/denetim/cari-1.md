# Bağımsız denetim raporu — Cari yazma API’si

**Sonuç:** Belge mevcut haliyle yazma API’si için eksiksiz bir uygulama reçetesi olarak kullanılamaz. Özellikle C4’teki ünvan değişikliği zinciri ile verilen trigger tanımı doğrudan çelişiyor. C5’te ise veri kaybına yol açabilecek iki silme işlemi belgelenmemiş.

**Kapsam sınırı:** Yalnızca iki `CARIKART` trigger tanımı verilmiş. `DEKONTISL` trigger’ları, ilgili SP’ler, fonksiyonlar ve tablo DDL’leri verilmediğinden bunların iç davranışları bağımsız olarak doğrulanamıyor. İncelenen iki trigger da ERP çekirdeğine ait.

Güven düzeyleri, bulgunun dayandığı kanıtın gücünü ifade eder. Riskin gerçekleşme olasılığını ifade etmez.

---

## Kritik bulgular

### 1. Ünvan değişikliği için belgelenen SP çağrısı trigger’da yok

**Güven: Kesin · Tür: Belge çelişkisi**

**C4, adım 2:**

> Kod ya da ad değiştiyse `SP$CariKoduVeyaAdiDegistir @id` çağrılıyor.

**`TGR_CARIKART_After_Update` — çekirdek:**

```sql
@updatedHesapKodu = HESAPKODU,
@updatedHesapAdi  = HESAPADI,
```

```sql
@deletedHesapKodu = HESAPKODU,
@deletedHesapAdi  = HESAPADI,
```

Bu dört değişken okunuyor ancak hiçbir yerde karşılaştırılmıyor veya kullanılmıyor. Trigger’ın tek SP çağrısı:

```sql
EXEC SP$BakimCariKartToplamlariTEK
    @cariKart_ID = @insertedCariKart_ID;
```

Bu da masraf carisinden çıkış koşuluna bağlı.

Dolayısıyla verilen trigger, C4’te anlatılan ünvan yayılımını gerçekleştirmiyor. İzlemede görülen SP çağrısının kaynağı uygulama, başka bir nesne veya farklı bir trigger sürümü olabilir.

**API etkisi:** Yalnız `UPDATE CARIKART` yapan PATCH işlemi, hareketlerde eski ünvanı bırakabilir. SP’nin gerçek çağıranı belirlenmeden PATCH uygulanmamalı.

### 2. Cari silindiğinde FIYAT ve ADRES kayıtları da siliniyor

**Güven: Kesin · Tür: Eksik yan etki / veri kaybı**

**C5, Kart silme** bölümünde yalnızca `rpr_DELETEDRECORDS`, `SILINEN` ve `SEVKADRES` belirtilmiş.

**`TGR_CARIKART_After_Delete` — çekirdek:**

```sql
DELETE FROM FIYAT
WHERE FIYAT.CariKart_FID = @deletedCariKart_ID;

DELETE FROM ADRES
WHERE ADRES.CariKart_FID = @deletedCariKart_ID;
```

İki tablo da belgede atlanmış. Hareketi olmayan bir cari silindiğinde cariye bağlı fiyat ve adres kayıtları da kaybedilebilir.

**API etkisi:** `FIYAT` ve `ADRES` için silme öncesi açık bir iş kararı gerekli. Bu kayıtların varlığı silmeyi engelleyecek mi, yoksa ERP’nin otomatik temizleme davranışı korunacak mı? Ayrıca iki tablonun kendi DELETE trigger’ları incelenmeli.

### 3. Sıfır satır silen DELETE bile hatalı silme kaydı üretebilir

**Güven: Kesin · Tür: Trigger hatası / iyimser kilit riski**

**`TGR_CARIKART_After_Delete` — çekirdek:**

```sql
DECLARE @deletedCariKart_ID int

SELECT @deletedCariKart_ID = COALESCE(CariKart_ID, 0)
FROM deleted
```

```sql
INSERT INTO rpr_DELETEDRECORDS
    (DeletedRecord_ID, TableNameOfDeletedRecord)
SELECT @deletedCariKart_ID, 'CARIKART';
```

`deleted` boş olduğunda SELECT hiçbir atama yapmaz. Değişken `NULL` kalır. `COALESCE` bu durumu önlemez.

SQL Server’da sıfır satır etkileyen DELETE de trigger’ı çalıştırabilir. Böylece trigger `NULL` kimlikle silme kaydı eklemeyi dener. Sonucun hata mı yoksa bozuk kayıt mı olacağı kolon kısıtlarına bağlıdır.

**API etkisi:** C5’te önerilen `SatirVerNo` koşullu DELETE, sürüm uyuşmazlığında beklenen 409 yerine SQL hatasına veya hatalı kayda yol açabilir.

Transaction içinde kart önce kilitlenerek okunmalı, varlık ve sürüm doğrulanmalı. Başarısız silmede transaction geri alınmalı.

### 4. Açılış kartı ekleme, masraf carisinde belgelenen bakiyeyi bozabilir

**Güven: Muhtemel · Tür: Eksik trigger zinciri / finansal risk**

**C3, adım 3:**

> Kart toplamlarını günceller: `BORC/ALACAK`, `TLBORC/TLALACAK`, `BAKIYEBORC/BAKIYEALACAK`...

**`TGR_CARIKART_After_Update` — çekirdek:**

```sql
SELECT @miMasrafCarisiBakiyeIslensin = MASRAFCARILERI
FROM SECENEK WHERE SECENEK.Secenek_ID = 1;
```

```sql
IF @miMasrafCarisiBakiyeIslensin = 0
    IF (@old_islemKodu = 'CRK_Masraf')
       OR (@inserted_IslemKodu = 'CRK_Masraf')
        IF (@BAKIYEBORC + @BAKIYEALACAK) <> 0
            UPDATE CARIKART SET BORC = NULL, ALACAK = NULL
            WHERE CariKart_ID = @insertedCariKart_ID;
```

`DEKONTISL` trigger’ının yaptığı kart güncellemesi, iç içe trigger çalışması etkinse bu ikinci trigger’ı da çalıştırabilir.

Bu durumda açılış hareketi yazıldıktan sonra `BORC` ve `ALACAK` tekrar `NULL` yapılabilir.

**API etkisi:** C3’teki toplam davranışı bütün hesap tiplerine genellenmemeli. `CRK_Masraf` için `MASRAFCARILERI` ayarının iki değeri de izlenmeli.

### 5. Her iki CARIKART trigger’ı da çok satırlı işlemlerde hatalı

**Güven: Kesin · Tür: Trigger hatası**

**`TGR_CARIKART_After_Delete`:**

```sql
SELECT @deletedCariKart_ID = COALESCE(CariKart_ID, 0)
FROM deleted
```

**`TGR_CARIKART_After_Update`:**

```sql
SELECT @insertedCariKart_ID = CariKart_ID,
       ...
FROM INSERTED;
```

```sql
SELECT @old_islemKodu = IslemKodu,
       ...
FROM DELETED;
```

Her iki trigger da satır kümelerini skaler değişkenlere indiriyor.

- Çoklu DELETE işleminde yalnızca bir kartın `FIYAT` ve `ADRES` kayıtları temizlenir.
- Yalnızca bir kart için `rpr_DELETEDRECORDS` kaydı oluşturulur.
- Çoklu UPDATE işleminde yalnızca bir kartın iş kuralları uygulanır.
- `INSERTED` ve `DELETED` üzerinden seçilen eski ve yeni değerlerin aynı karta ait olduğu garanti edilmez.

**API etkisi:** Tek transaction kullanılması bu kusuru çözmez. Her `CARIKART` UPDATE ve DELETE komutu en fazla bir kartı hedeflemeli. Toplu işlemlerde de bu sınır korunmalı.

### 6. Cari silme denetimi tüm bağımlılıkları kapsamıyor

**Güven: Kesin · Tür: Eksik bağımlılık / yetim kayıt riski**

**C5, FK’ler:**

> `CariKart_FID` kolonu olan 82 tablo var.

**C5, API için:**

> FK'li tablolar + `CEKKART`, `TAKSITPLANI`, `STOKFISIDT`, `PERFATURA`, `CEKBORDRODT.DevirCariKart_FID`...

**C4, adım 2** ayrıca şu tabloları ilişkilendiriyor:

```text
CEKBORDRO
TAKSITPLANIDT
```

Bunlar C5’in açık listesindeki kontroller arasında görünmüyor. Gerçek FK durumları verilen metinden doğrulanamıyor.

Ayrıca `DevirCariKart_FID`, `KrediCariKart_FID` ve `MasrafCariKart_FID` örnekleri, yalnızca `CariKart_FID` isimli kolonları taramanın yetersiz olduğunu gösteriyor.

**API etkisi:** Her bağımlılık için engelleme, otomatik temizleme veya bilinçli olarak koruma kararı verilmeden DELETE kapsamı tamamlanmış sayılmamalı.

---

## Yüksek önem dereceli bulgular

### 7. Kilit altında EXISTS kontrolü eşzamanlı yetim kayıt oluşmasını tek başına önlemez

**Güven: Muhtemel · Tür: Eşzamanlılık**

**C5, API için:**

> Kilit altında `EXISTS` denetimi ... bağ varsa 409.

**C5, FK’ler:**

> FK'siz olanlar (ör. `CEKKART`, `TAKSITPLANI`, `STOKFISIDT`) yetim kalabilir.

Yalnızca `CARIKART` satırını kilitlemek, FK’siz tablolara başka bir oturumdan kayıt eklenmesini zorunlu olarak engellemez.

Olası sıra:

1. API bağımlılık kontrolünde kayıt bulamaz.
2. ERP aynı cariye FK’siz bir hareket ekler.
3. API cariyi siler.
4. Yeni hareket yetim kalır.

**API etkisi:** İlgili tablolarda uygun izolasyon, anahtar aralığı kilitleri ve indeksler incelenmeli. ERP’nin eşzamanlı yazdığı senaryo ayrıca sınanmalı. Bütün yazıcılar aynı koordinasyon kuralına uymuyorsa kalan risk açıkça belgelenmeli.

### 8. CONTEXT_INFO değerine bağlı olarak trigger tamamen devre dışı kalabiliyor

**Güven: Kesin · Tür: Eksik çalışma koşulu**

**`TGR_CARIKART_After_Update` — çekirdek:**

```sql
SELECT @Cinfo = Context_Info()

IF (@Cinfo <> 0x55555) or (@Cinfo is null)
BEGIN
```

`CONTEXT_INFO()` değeri `0x55555` olduğunda trigger’ın bütün iş mantığı atlanıyor.

Buna aşağıdakiler dahil:

- Masraf carisinin borç/alacak temizliği.
- Masraf carisinden çıkışta toplamların yeniden hesaplanması.
- `WEBAKTIFPASIF` kaydı.

Belgede bu koşul bulunmuyor.

**API etkisi:** ERP oturumunun bağlam değeri izlenmeli. Dapper bağlantılarında oturum bağlamı ve bağlantı havuzu davranışı doğrulanmalı. Trigger’ı atlayan değer gerekçesi bilinmeden kullanılmamalı.

### 9. Hesap tipi değişikliği ek bir bakım SP’si çalıştırıyor

**Güven: Kesin · Tür: Eksik adım / hesaplama zinciri**

**Açık sorular:**

> Hesap tipi değişikliği ... API'de serbest mi?

**`TGR_CARIKART_After_Update` — çekirdek:**

```sql
IF (@old_islemKodu = 'CRK_Masraf')
   AND (@inserted_IslemKodu <> 'CRK_Masraf')
    EXEC SP$BakimCariKartToplamlariTEK
        @cariKart_ID = @insertedCariKart_ID;
```

Masraf carisinden başka bir hesap tipine geçiş, bakım SP’si çalıştırıyor. Bu çağrı `MASRAFCARILERI = 0` koşulunun dışında.

SP’nin hangi tabloları ve toplamları değiştirdiği bilinmiyor.

**API etkisi:** Hesap tipi değişikliği sıradan bir PATCH alanı olarak açılmamalı. SP tanımı ve hareketi bulunan masraf carisinin dönüşümü incelenmeli.

### 10. Masraf carisi temizliğinde bazı toplamlar eski değerleriyle kalabilir

**Güven: Şüphe · Tür: Olası trigger hesaplama hatası**

**`TGR_CARIKART_After_Update` — çekirdek:**

```sql
IF (@BAKIYEBORC + @BAKIYEALACAK) <> 0
    UPDATE CARIKART SET BORC = NULL, ALACAK = NULL
    WHERE CariKart_ID = @insertedCariKart_ID;
```

Kontrol edilen alanlar `BAKIYEBORC` ve `BAKIYEALACAK`, temizlenen alanlar ise `BORC` ve `ALACAK`.

C3’te adı geçen şu alanlar doğrudan temizlenmiyor:

```text
TLBORC, TLALACAK
BAKIYEBORC, BAKIYEALACAK
TLBAKIYEBORC, TLBAKIYEALACAK
```

Bunların hesaplanan kolon olup olmadığı bilinmiyor. Ayrıca borç ve alacak birbirini tamamen kapatmışsa net bakiye sıfır olduğu için temizleme koşulu sağlanmayabilir.

**API etkisi:** Kolonların `is_computed` bilgileri ve hesaplama tanımları görülmeli. Net bakiyesi sıfır fakat hareket toplamları dolu olan masraf carisi özellikle sınanmalı.

### 11. WebCarisi değişikliği WEBAKTIFPASIF tablosuna kayıt ekliyor

**Güven: Kesin · Tür: Eksik yan etki**

**`TGR_CARIKART_After_Update` — çekirdek:**

```sql
IF (@old_WebCarisi = 1) and (@inserted_WebCarisi = 0)
    INSERT INTO [dbo].[WEBAKTIFPASIF] ([CariKart_FID])
    VALUES (@insertedCariKart_ID)
```

C1’de `WebCarisi = 0` varsayılanı belirtilmiş ancak C4’te bu değişikliğin yan etkisi açıklanmamış.

Kod yalnızca `1 → 0` geçişinde kayıt ekliyor. Ters yönde aynı işlem görünmüyor.

**API etkisi:** Genel amaçlı PATCH modeli `WebCarisi` alanını kontrolsüz biçimde kabul etmemeli. Web entegrasyonundaki anlamı doğrulanmalı.

### 12. Seri numaralarının ortak sayaç olduğu kanıtlanmamış

**Güven: Kesin · Tür: Kanıtsız genelleme / eşzamanlılık**

**C1, adım 1:**

```sql
SP$GetLastSeriNo 'CARIKART', 'HESAPKODU', <son kod>
```

**C3, Bulgular:**

> Seri no (`FİS0000000/0000n`) açılış kartları arasında ortak sayaç.

Ardışık iki numara görülmesi, sayaç kapsamını belirlemek için yeterli değil. C3’te seri numarasını üreten sorgu veya SP de gösterilmemiş.

Şunlar belirsiz:

- Diğer dekont türleriyle aynı seri kullanılıyor mu?
- Şube, dönem, kullanıcı veya tarih ayrımı var mı?
- Silinen son numara tekrar kullanılıyor mu?
- Benzersizlik veritabanında zorlanıyor mu?
- ERP ve API eşzamanlı numara üretirse ne oluyor?

**API etkisi:** API’ye özel bir kilit ERP’yi otomatik olarak kapsamaz. Üretim algoritması, gerçek benzersizlik kapsamı ve çakışma davranışı doğrulanmalı.

### 13. TABLODEGKISI ve SILINEN işlemlerinin transaction sınırı doğrulanmamış

**Güven: Kesin · Tür: Transaction / denetim kaydı**

**C1, adım 4 ve C3, adım 4:**

> Ayrı oturumdan `INSERT TABLODEGKISI`...

**C4, adım 3:**

> Ayrı oturumdan `UPDATE TABLODEGKISI`...

**C5:**

> Ayrı `INSERT SILINEN`...

Ayrı oturum gözlemi, ana işlemle denetim kaydının aynı atomik transaction’a dahil olduğunu kanıtlamaz.

Ayrıca C4’te güncellenecek `TabloDegKisi_ID` değerinin nasıl bulunduğu açıklanmamış. Ekleme kaydı olmayan eski bir kartın davranışı bilinmiyor.

**API etkisi:** API’de ana işlem, trigger etkileri ve uygulamanın yazdığı denetim kayıtları aynı `SqlConnection` ve `SqlTransaction` kapsamında yürütülmeli. Denetim kaydı başarısızlığında geri alma davranışı sınanmalı. ERP ile olası davranış farkı belgelenmeli.

### 14. Dapper’ın etkilenen satır sayısı iyimser kilit sonucu olarak güvenilir olmayabilir

**Güven: Muhtemel · Tür: API uygulama hatası**

**C4, API için:**

> `SatirVerNo` ile iyimser kilit.

**`TGR_CARIKART_After_Delete` — çekirdek:**

```sql
DELETE FROM FIYAT WHERE ...
DELETE FROM ADRES WHERE ...
INSERT INTO rpr_DELETEDRECORDS ...
```

Verilen iki trigger’da da `SET NOCOUNT ON` bulunmuyor.

Trigger içindeki ek DML komutları, istemciye dönen etkilenen satır sayılarına dahil olabilir. Oturum ayarları da sonucu etkileyebilir.

**API etkisi:** Aşağıdaki türde bir kontrol tek başına kullanılmamalı.

```csharp
if (affectedRows != 1)
    throw new ConcurrencyException();
```

Hedef kartın gerçekten değiştiği ayrı ve güvenilir bir sonuçla doğrulanmalı. Trigger bulunan tablolarda `OUTPUT` kullanım biçimi ve trigger sonrasındaki nihai `SatirVerNo` ayrıca dikkate alınmalı.

### 15. SatirVerNo ve diğer otomatik kolonların gerçek üretim yöntemi bilinmiyor

**Güven: Kesin · Tür: Eksik şema kanıtı**

**C1, adım 3:**

> Varsayılanlardan gelen: `Upt_Flg = 1`, `WebCarisi = 0`, `SatirVerNo`.

**C3, adım 1:**

> Değer değişmese de ... `SatirVerNo` artıyor.

Bu gözlem `SatirVerNo` alanının SQL Server `rowversion` türünde olmasıyla uyumlu. Ancak tablo tanımı verilmediği için kesin türü ve üretim mekanizması bilinmiyor.

Benzer biçimde kimlik kolonlarının `IDENTITY` özellikleri ile bakiye kolonlarının hesaplanan kolon olup olmadığı gösterilmemiş.

**API etkisi:** Dapper modellemesinden önce veri türleri, `is_identity`, `is_computed`, varsayılanlar, NULL kabulü ve hassasiyetler doğrulanmalı. `rowversion` ise `byte[]` olarak ele alınmalı ve trigger zinciri tamamlandıktan sonra nihai değer okunmalı.

---

## Orta önem dereceli bulgular ve eksik izlemeler

### 16. NULL geçişleri bazı iş kurallarını sessizce atlayabilir

**Güven: Muhtemel · Tür: NULL karşılaştırması**

**`TGR_CARIKART_After_Update` — çekirdek:**

```sql
IF (@old_islemKodu = 'CRK_Masraf')
   AND (@inserted_IslemKodu <> 'CRK_Masraf')
```

```sql
IF (@old_WebCarisi = 1) and (@inserted_WebCarisi = 0)
```

```sql
IF @miMasrafCarisiBakiyeIslensin = 0
```

SQL’in NULL karşılaştırma davranışı nedeniyle:

- `CRK_Masraf → NULL` geçişinde bakım SP’si çağrılmaz.
- `WebCarisi 1 → NULL` geçişinde kayıt eklenmez.
- `SECENEK` tablosunda `Secenek_ID = 1` bulunamazsa ayar değişkeni `NULL` kalır ve temizleme çalışmaz.

Bu durumların gerçekleşebilirliği kolon kısıtlarına ve mevcut verilere bağlı.

**API etkisi:** PATCH modelinde gönderilmeyen alanla açıkça `NULL` gönderilen alan ayrılmalı. İlgili kolonların NULL kabulü ve eksik `SECENEK` kaydı davranışı incelenmeli.

### 17. Açılış penceresinin pasif cariyi yeniden aktifleştirme etkisi değerlendirilmemiş

**Güven: Kesin · Tür: Eksik iş kuralı / izlenmemiş senaryo**

**C3, adım 1:**

```sql
UPDATE CARIKART SET DurumKodu = 'Aktif'
WHERE CariKart_ID = @id
```

Belge bu sorgunun etkisini ağırlıklı olarak `SatirVerNo` üzerinden değerlendiriyor. Sorguda önceki durum kontrolü yok.

Pasif bir kart için aynı sorgu çalıştırılırsa kartın durumu da değişir. ERP’nin pasif kartta bu pencereyi açmaya izin verip vermediği bilinmiyor.

**İzlenmeli:**

- Pasif kartta açılış penceresinin açılması.
- Kaydetmeden pencerenin kapatılması.
- Pasif karta açılış kaydedilmesi.
- Durum değişikliğinin denetim kaydı oluşturup oluşturmadığı.

API’nin pasif cariye hareket kabul etme kararı ayrıca belirlenmeli.

### 18. VKN çakışmasının yalnızca uyarı olduğu kanıtlanmamış

**Güven: Kesin · Tür: Kanıtsız iddia**

**C1, adım 2:**

```sql
SELECT CariKart_ID, HESAPADI
FROM CARIKART WHERE VNO = @vno
```

> Bu denemede kayıt yoktu, uyarı görülmedi.

**C1, API için:**

> VKN çakışması 409 değil uyarı (program yalnız soruyor...)

Sorgunun çalışması, eşleşme bulunduğunda ERP’nin kullanıcıya devam etme izni verdiğini kanıtlamaz.

**İzlenmeli:** Aynı VKN ile ikinci kart ekleme, varsa onay ve iptal seçenekleri, mevcut kartın VKN’sini başka kartla aynı değere değiştirme.

### 19. Açılış hareketinin yaşam döngüsü eksik izlenmiş

**Güven: Kesin · Tür: Eksik senaryo / finansal doğrulama**

**C3, adım 2:**

```text
BORC | ALACAK
TLBORC | TLALACAK
DOVIZBORC | DOVIZALACAK
ISLEMKURU, CARIKURU
DONEMNO = '2026_12'
```

**C5, Açılış kartı silme:**

```sql
DELETE FROM DEKONTISL WHERE DekontIsl_ID = 1025
```

İki TL açılışı ve bunlardan birinin silinmesi, aşağıdaki davranışları doğrulamıyor:

- Aynı cariye ikinci açılış kaydı.
- Mevcut borç veya alacak bakiyesinin ters yönde kapanması.
- Açılış tutarının güncellenmesi ve borç/alacak yönünün değiştirilmesi.
- Dövizli cari, farklı işlem dövizi ve kur yuvarlamaları.
- Geçmiş tarihli hareket ve dönem sınırı.
- Sıfır, negatif veya iki tarafı birden dolu tutar.
- Başka hareketler varken açılışın silinmesi.
- `DEKONTISL_DEL` kopyasının gerçek kolon kapsamı.

**API etkisi:** `TGR_DEKONTISL_After_Insert`, `After_Update` ve `After_Delete` tanımları görülmeden bakiye hesaplama ve geri alma zinciri doğrulanmış kabul edilmemeli.

### 20. Tekrar gönderilen POST işlemleri mükerrer finansal kayıt oluşturabilir

**Güven: Muhtemel · Tür: API güvenilirliği / izlenmemiş senaryo**

**C3, API için:**

> `POST /entegrasyon/cari/kart/{id}/acilis` → tek transaction: `DEKONTISL` ... + `TABLODEGKISI`.

Belgede aynı isteğin tekrar gönderilmesini ayırt edecek bir mekanizma açıklanmamış.

Veritabanı commit gerçekleştirdikten sonra HTTP yanıtı kaybolursa istemci aynı isteği yeniden gönderebilir. Yeni seri numarası üretilmesi halinde iki ayrı hareket oluşabilir ve bakiye iki kez etkilenebilir.

**API etkisi:** İstek tekrarlarını önleyen kalıcı bir idempotency mekanizması tasarlanmalı. Aynı isteğin eşzamanlı gönderilmesi, commit sonrasında bağlantı kopması ve yeniden deneme senaryoları sınanmalı.

---

## API geliştirme öncesi öncelik sırası

| Öncelik | Yapılacak doğrulama | İlgili bulgular |
|---|---|---|
| P0 | Ünvan değişikliğinde SP’nin gerçek çağıranını belirle | 1 |
| P0 | `FIYAT`, `ADRES` ve diğer silme bağımlılıklarını çıkar | 2, 6, 7 |
| P0 | Sıfır satırlı ve çok satırlı trigger davranışını doğrula | 3, 5, 14 |
| P0 | Üç `DEKONTISL` trigger’ı ile bakım SP’sinin tanımını incele | 4, 9, 10, 19 |
| P1 | Seri üretimi ve eşzamanlı ERP/API kaydını doğrula | 12, 20 |
| P1 | Kolon özelliklerini, oturum bağlamını ve transaction sınırlarını kesinleştir | 8, 13, 15, 16 |
| P1 | Web carisi, pasif kart ve mükerrer VKN senaryolarını izle | 11, 17, 18 |

**Denetçi kararı:** C1 sınırlı kapsamda geliştirilmeye en yakın işlem. C3 için finansal trigger zinciri ve seri üretimi doğrulanmalı. C4 için SP çağrısı çelişkisi giderilmeli. C5 ise belgelenmemiş fiziksel silmeler ve bağımlılık riskleri nedeniyle en son kullanıma açılmalı.