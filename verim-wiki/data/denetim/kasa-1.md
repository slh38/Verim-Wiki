# Bağımsız denetim — Kasa yazma reçeteleri

**Genel hüküm:** Belge, tekil TL tahsil ve ödeme işlemlerinin temel akışını açıklıyor. Ancak genel amaçlı bir yazma API'si, özellikle düzenleme, bağlı kayıt silme, toplu fiş ve döviz işlemleri açısından henüz güvenli biçimde tarif edilmiş değil.

Aşağıdaki 20 bulgu önem sırasındadır. Yalnızca verilen belge ve SQL tanımları değerlendirilmiştir. İncelenen dört trigger da **ERP çekirdeğine** aittir. `__` kökenli yerel bir nesne verilmemiştir.

| Güven | Anlamı |
|---|---|
| **Kesin** | Tanımdan doğrudan görülebilen davranış veya belge eksikliği |
| **Muhtemel** | Kodun güçlü biçimde işaret ettiği, çalıştırılarak doğrulanması gereken sonuç |
| **Şüphe** | Eksik tanım, şema veya izleme nedeniyle doğrulanamayan iddia |

---

## 🔴 Kritik bulgular

### 1. Çok satırlı INSERT ve UPDATE sessiz bakiye bozulmasına yol açabilir

**Güven: Kesin — Trigger hatası / API riski**  
**Kaynak:** K5, K5b, `TGR_KASAISLEM_After_Insert`, `TGR_KASAISLEM_After_Update`

```sql
SELECT @insertedCariKart_FID = CariKart_FID,
       @insertedKasaIslem_ID = KasaIslem_ID,
       @insertedKasaKart_FID = KasaKart_FID,
       ...
FROM inserted
```

Her iki trigger da `inserted` kümesini tek satır kabul ediyor. Çok satırlı işlemde değişkenlere yalnızca bir satırın değerleri kalır. UPDATE tarafında `deleted` ve `inserted` değerlerinin aynı hareketi temsil etmesi dahi garanti edilmez.

Döviz dalında ayrıca şu ifade çok satırlı işlemde hata verebilir.

```sql
(SELECT BORC FROM inserted)
```

**API kararı:** Toplu fişte bile her `KASAISLEM` satırı ayrı SQL komutuyla, aynı transaction içinde yazılmalı. Çok satırlı `INSERT`, toplu `UPDATE` ve doğrudan bulk yazma kullanılmamalı.

Silmede `TGR_KASAISLEM_InsteadOf_Delete` cursor ile satırları tekilleştiriyor. Bu ayrım belgelenmeli.

### 2. Masraf carisi dekontunu oluşturan mekanizma verilen trigger'da yok

**Güven: Kesin — Belge ile kod arasında kanıt boşluğu**  
**Kaynak:** K5b, API için → Masraf, `TGR_KASAISLEM_After_Insert`

Belgedeki iddia:

> Masraf carisi verilirse dekontu trigger açar, API açmaz.

Verilen INSERT trigger'ında `INSERT DEKONTISL` bulunmuyor. `MasrafCariKart_FID` bile bir değişkene alınmıyor.

Silme tarafında ise açıkça mevcut:

```sql
DELETE DEKONTISL Where MasrafKasaIslem_FID = @deletedKasaIslem_ID
```

Dekontun gözlemlenmiş olması, onu hangi nesnenin oluşturduğunu kanıtlamıyor. Başka trigger, `KASAFISI` üzerindeki bir mekanizma veya uygulama kodu olabilir.

**API kararı:** K5b uygulanmadan önce dekontu oluşturan gerçek SQL zinciri ve `MasrafDekontIsl_FID` alanını dolduran nesne bulunmalı. Aksi hâlde eksik veya çift dekont üretilebilir.

### 3. Cari değiştirildiğinde TL toplamları eski ve yeni kart arasında taşınmıyor

**Güven: Kesin — Trigger hatası**  
**Kaynak:** Düzenleme, `TGR_KASAISLEM_After_Update`

Cari değişikliği dalında:

```sql
UPDATE CARIKART SET BORC = coalesce(BORC, 0) - coalesce(@deletedDovizAlacak, 0),
                    ALACAK = coalesce(ALACAK, 0) - coalesce(@deletedDovizBorc, 0)
WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
```

Yeni cari için de yalnız `BORC` ve `ALACAK` güncelleniyor.

Oysa INSERT ve DELETE trigger'ları ayrıca `TLBORC` ve `TLALACAK` alanlarını değiştiriyor.

**Sonuç:** Verilen UPDATE trigger'ı cari değişikliğinde TL toplamlarını aktarmıyor. Başka bir trigger'ın bunu telafi edip etmediği bilinmiyor.

**API kararı:** Cari değişikliği desteklenmeden önce iki kartın dört toplamı da bağımsız SQL hesabıyla doğrulanmalı.

### 4. NULL geçişlerinde cari değişikliği algılanmıyor

**Güven: Kesin — Trigger hatası**  
**Kaynak:** `TGR_KASAISLEM_After_Update`

```sql
IF (@insertedCariKart_FID <> @deletedCariKart_FID)
   or (@insertedKrediCariKart_FID <> @deletedKrediCariKart_FID)
```

SQL'de `NULL <> 4` ve `4 <> NULL` sonucu `UNKNOWN` olur. Diğer karşılaştırma da doğru değilse değişiklik dalına girilmez.

Aynı sorun eski carinin son işlem tarihinde bulunuyor.

```sql
if (@deletedCariKart_FID is not null)
   and (@insertedCariKart_FID <> @deletedCariKart_FID)
```

**Etkilenen senaryolar:** Carisiz harekete cari ekleme, cariyi kaldırma, normal cari ile kredili cari arasında geçiş.

**API kararı:** Bu geçişler doğrulanmadan PATCH kapsamında açılmamalı.

### 5. Yalnız TL tutarı veya kur değiştiğinde cari TL toplamı güncellenmeyebilir

**Güven: Kesin — Trigger hatası**  
**Kaynak:** Düzenleme, K6, `TGR_KASAISLEM_After_Update`

Cari toplamlarındaki fark hesabına giriş koşulu:

```sql
IF (@insertedDovizAlacak <> @deletedDovizAlacak)
   or (@insertedDovizBorc <> @deletedDovizBorc)
```

Bu koşulun içinde TL toplamları da güncelleniyor.

```sql
TLBORC = coalesce(TLBORC, 0) + coalesce(@insertedTLAlacak, 0)
         - coalesce(@deletedTLAlacak, 0)
```

Döviz tutarı değişmeden TL karşılığı değişirse bu dal çalışmaz.

Ayrıca açık bir değişken atama hatası var.

```sql
@insertedCariKuru = CARIKURU
FROM deleted
```

Burada `@deletedCariKuru` beklenirken yeni kur değişkeni eziliyor. `@deletedCariKuru` hiç atanmıyor. Mevcut tanımda bu değişkenlerin sonraki hesaplarda kullanılmaması doğrudan etkisini sınırlıyor.

**İzlenecek:** Döviz tutarı sabitken yalnız `CARIKURU`, `ISLEMKURU` veya TL karşılığının değiştirilmesi.

### 6. `TMP_Virman` yalnız döngü engelleme bayrağı değil, karşı kaydı güncelleme şartı

**Güven: Kesin — Eksik API reçetesi**  
**Kaynak:** K7, K8, K6, `TGR_KASAISLEM_After_Update`

```sql
IF ((@insertedIslemKodu = 'KS_VirmanBorc')
    or (@insertedIslemKodu = 'KS_VirmanAlacak'))
    and @insertedTMP_Virman IS NOT NULL
```

Banka ve döviz dallarında da aynı şart var. İşlem sonunda:

```sql
UPDATE KASAISLEM SET KASAISLEM.TMP_Virman = NULL
WHERE KASAISLEM.KasaIslem_ID = @insertedKasaIslem_ID
```

Normal bir tutar UPDATE'i sırasında bayrak NULL kalırsa ayna hareket güncellenmez. Ayrıca `0` değeri de `IS NOT NULL` şartını sağlar.

**API kararı:** Virman, banka ve döviz düzenlemeleri için ERP'nin gönderdiği bayrak değeri ve güncelleme sırası ayrıca izlenmeli. Tekil tahsil PATCH reçetesi bu işlemlere uygulanmamalı.

### 7. Bağlı kasa hareketinin silinmesi faturanın kapatma durumunu kaldırıyor

**Güven: Kesin — Belgelenmemiş yan etki**  
**Kaynak:** Silme, API için → Silme, `TGR_KASAISLEM_After_Delete`

```sql
IF COALESCE(@deletedFatura_FID, 0) <> 0
BEGIN
    UPDATE FATURA SET KAPATMA = NULL
    WHERE Fatura_ID = @deletedFatura_FID
END
```

Belge yalnız bakım-onarım, dekont ve proje bağlarını ele alıyor.

Trigger, bağlı faturanın başka ödeme veya kapatma hareketi olup olmadığını bu dalda kontrol etmiyor.

**API kararı:** `Fatura_FID` bulunan hareketlerin genel kasa DELETE ucundan silinmesi, fatura kapatma zinciri doğrulanana kadar engellenmeli. Kısmi ödeme ve birden fazla ödeme özellikle izlenmeli.

### 8. Tahsilin ödemeye dönüştürülmesi kasa toplamlarından birini hatalı bırakabilir

**Güven: Kesin — Trigger hatası**  
**Kaynak:** Düzenleme, `TGR_KASAISLEM_After_Update`

```sql
IF (coalesce(@insertedBorc, 0) <> coalesce(@deletedBorc, 0))
BEGIN
    UPDATE KASAKART SET GIREN = ...
END
ELSE IF (coalesce(@insertedAlacak, 0) <> coalesce(@deletedAlacak, 0))
BEGIN
    UPDATE KASAKART SET CIKAN = ...
END
```

Aynı kasa ve para biriminde iki tutar birlikte değişirse yalnız ilk dal çalışır.

Örneğin `BORC = 1000, ALACAK = 0` hareketi `BORC = 0, ALACAK = 1000` yapılırsa `GIREN` düzeltilir, `CIKAN` artırılmaz.

**API kararı:** PATCH ile işlem yönü veya `IslemKodu` değiştirilmemeli. Belgedeki başarılı `1000 → 1500` testi yalnız aynı yönlü tutar değişikliğini kanıtlıyor.

---

## 🟠 Yüksek önem

### 9. Seri numarası üretiminin kapsamı ve eşzamanlılık güvenliği kanıtlanmamış

**Güven: Muhtemel — Eşzamanlılık riski**  
**Kaynak:** Tarih ve seri notları, K5, K5b, `TGR_KASAISLEM_After_Insert`

```sql
EXEC DBO.SP$FindnonNumericPartOfSeriNo @insertedSeriNo, @unNumericPart_ch OUT
EXEC DBO.SP$GetLastSeriNo 'KASAISLEM', 'SERINO', @unNumericPart_ch, @islemKodu, @sonSeriNo OUT
EXEC DBO.SP$SeriNoArttir @sonSeriNo, @artmisSeriNo OUT
```

Üç SP'nin tanımı verilmemiş. Dolayısıyla belgede belirtilen `MAX + 1` algoritması, kilitleme davranışı ve sayaç kapsamı kesinleşmiş değil.

Üstelik trigger, karşı banka ve kasa hareketleri için ayrıca seri üretiyor. Ana seri üzerinde alınan API kilidi bunları kendiliğinden korumaz.

**İzlenecek:** Eşzamanlı iki API isteği, ERP ile API'nin aynı anda yazması, tekil ve toplu fişin yarışması, son numaranın silinmesi ve rollback sonrası seri davranışı.

### 10. Ayna hareketin üretilen seri numarası sonradan ezilebilir

**Güven: Muhtemel — Trigger zinciri / seri bütünlüğü**  
**Kaynak:** K7, K8, K6, `After_Insert`, `After_Update`

INSERT sırasında karşı hareket için ayrı seri oluşturuluyor.

```sql
@artmisSeriNo, KasaFisi_FID, @insertedKasaAdi
```

Virman ana satırı ardından güncelleniyor.

```sql
UPDATE KASAISLEM SET KarsiKasaIslem_FID = @newKasaIslem_ID,
                     TMP_Virman = 1
```

UPDATE trigger'ı karşı satırda şu atamayı yapıyor.

```sql
SERINO = inserted.SERINO
```

Banka ve döviz UPDATE dallarında da aynı atama var.

**Risk:** Karşı işlem türünün sayacından üretilen seri, ana hareketin serisiyle değiştirilebilir. İç içe trigger çalışma ayarları ve işlem sırası nihai sonucu etkiler.

**İzlenecek:** Ana ve karşı satırın INSERT sonrasındaki ve düzenleme sonrasındaki nihai `SERINO` değerleri.

### 11. Toplu fiş başlığının düzenleme ve silme davranışı eksik

**Güven: Kesin — Belge eksikliği**  
**Kaynak:** K5, K5b, `TGR_KASAISLEM_After_Update`, `TGR_KASAISLEM_After_Delete`

```sql
KasaFisi_FID = inserted.KasaFisi_FID
```

Verilen trigger'larda `KASAFISI` başlığının `BORC` veya `ALACAK` toplamını güncelleyen ya da son satır silindiğinde başlığı kaldıran bir işlem görünmüyor.

**İzlenecek:**

- Fişin bir satırının tutarını değiştirme.
- Fişe yeni satır ekleme.
- Tek satırı ve son satırı silme.
- Fişi başlığından silme.
- Masraf carili fişi düzenleme.

Başlık toplamlarının başka bir trigger veya uygulama tarafından yönetilip yönetilmediği bilinmiyor.

### 12. API'nin tek transaction sınırı ERP'nin gözlenen oturum sınırından farklı

**Güven: Kesin — Mimari fark / API riski**  
**Kaynak:** K1, K3, Silme, API için

Belge:

> Ayrı oturumdan `TABLODEGKISI`.

```sql
UPDATE CARIKART SET DurumKodu = 'Aktif' WHERE CariKart_ID = 4
```

```sql
UPDATE BAKIMONARIM SET ODEMESEKLI = 'Açık Hesap'
WHERE KasaIslem_FID = 126
```

API reçetesinde `TABLODEGKISI` aynı transaction'a alınıyor. Ancak cari aktifleştirme adımı POST reçetesinde bulunmuyor. Silme tarafında da uygulama kaynaklı yan yazmalar var.

**API kararı:** Her Dapper komutuna aynı bağlantı ve transaction açıkça aktarılmalı. Cari aktifleştirmenin iş kuralı olup olmadığı belirlenmeli. Son adımda hata oluşturularak ana hareket, toplamlar, ayna kayıtları ve denetim kayıtlarının birlikte geri alındığı doğrulanmalı.

### 13. `Upt_Flg` ve bağlantı düzeyindeki `CONTEXT_INFO` davranışı belgelenmemiş

**Güven: Kesin — Gizli trigger davranışı**  
**Kaynak:** K1, K3, Düzenleme, `TGR_KASAISLEM_After_Update`

```sql
SELECT @Cinfo = Context_Info()
IF (@Cinfo <> 0x55555) or (@Cinfo is null)
```

```sql
SET Context_Info 0x55555;
UPDATE KASAISLEM SET Upt_Flg = 1 ...
SET Context_Info 0x44444;
```

Başka bir dal `Upt_Flg = 2` yazıyor.

Trigger önceki bağlantı bağlamını saklayıp geri yüklemiyor. Özel bağlam değeri ana güncelleme mantığını atlatabiliyor. `Upt_Flg` karşılaştırmalarında NULL için de özel bir yönetim görünmüyor.

**API riski:** Bağlantı havuzu, hata sonrası bağlantı durumu ve senkronizasyon davranışı test edilmeli. `Upt_Flg` alanının yalnız eklemede verilen sabit bir değer olduğu varsayılmamalı.

### 14. Döviz ayna hareketinde INSERT ve UPDATE farklı hesap yöntemleri kullanıyor

**Güven: Kesin — Hesaplama tutarsızlığı**  
**Kaynak:** K6, `TGR_KASAISLEM_After_Insert`, `TGR_KASAISLEM_After_Update`

INSERT:

```sql
@islemKodu, ALACAK*ISLEMKURU, BORC*ISLEMKURU
```

UPDATE:

```sql
BORC   = inserted.TLALACAK,
ALACAK = inserted.TLBORC
```

Ayrıca ayna para birimi doğrudan TL olarak sabitlenmemiş.

```sql
SELECT @sistemDovizi = SISTEMDOVIZI FROM SECENEK
```

Ayna INSERT kolon listesinde `TLBORC`, `TLALACAK`, `DOVIZBORC`, `DOVIZALACAK` da bulunmuyor.

**Risk:** Yuvarlama farklılıkları, elle değiştirilmiş TL karşılığı veya farklı sistem dövizi durumunda aynı hareketin ekleme ve düzenleme sonuçları ayrışabilir.

Belgedeki döviz satışının simetrik olduğu iddiası da izleme ile doğrulanmamış. Satış yönü, farklı kasa para birimleri ve küsuratlı kurlar izlenmeli.

### 15. Ayna kayıt oluşturma için NULL ile sıfır arasında kritik fark var

**Güven: Kesin — Eksik kolon sözleşmesi**  
**Kaynak:** K7, K8, K6, `TGR_KASAISLEM_After_Insert`

```sql
and (@insertedKarsiKasaIslem_FID is null)
```

```sql
and (@insertedBankaIslem_FID is null)
```

Normal cari toplamlarında da benzer bir şart bulunuyor.

```sql
IF (@insertedCariKart_FID IS NOT NULL)
   and (@insertedTaksitPlani_FID IS NULL)
```

Dapper parametreleri veya DTO varsayılanları bu alanlara `0` gönderirse karşı hareket oluşturulmayabilir. `TaksitPlani_FID = 0` da normal cari toplamı dalını engeller.

`KasaFisi_FID = 0` gözlemi diğer bütün `_FID` alanlarına genellenemez.

**API kararı:** Her yabancı anahtar için NULL, sıfır, varsayılan değer ve zorunluluk ayrı ayrı belirlenmeli.

### 16. Çek ve senet silme dalında yinelenmiş işlem kodu ve başlık silme riski var

**Güven: Kesin — Kod kusuru ve yan etki**  
**Kaynak:** Silme, `TGR_KASAISLEM_After_Delete`

```sql
ELSE IF (@deletedIslemKodu = 'KS_CekTahsil')
 or (@deletedIslemKodu = 'KS_SenetTahsil')
 OR (@deletedIslemKodu = 'KS_SenetOdeme')
 or (@deletedIslemKodu = 'KS_SenetOdeme')
```

`KS_SenetOdeme` iki kez yazılmış. Eksik kodun `KS_CekOdeme` olması muhtemel, fakat bunu doğrulayacak işlem listesi verilmemiş.

Aynı dalda:

```sql
DELETE FROM CEKBORDRODT WHERE CekBordroDT_ID = @deletedCekBordroDT_FID
DELETE FROM CEKBORDRO WHERE CekBordro_ID = @deletedCekBordro_FID
```

Başlığın başka detaylarının bulunup bulunmadığı burada kontrol edilmiyor.

**API kararı:** Çek ve senet bağlantılı hareketler genel kasa silme ucunun dışında tutulmalı. Çok detaylı bordro silme zinciri izlenmeli.

### 17. Taksitli işlemlerde kapsam hatası ve belgelenmemiş SP çağrısı var

**Güven: Kesin — Trigger kusuru / eksik bağımlılık**  
**Kaynak:** `TGR_KASAISLEM_After_Delete`

```sql
IF (@deletedIslemKodu = 'KS_TaksitOdeme')
    UPDATE CARIKART SET KREDIBORC = ...

    IF @deletedTaksitPlaniDT_FID IS NOT NULL
        UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = ...
```

`KS_TaksitOdeme` koşulundan sonra `BEGIN/END` bulunmadığı için yalnız ilk UPDATE bu koşula bağlıdır. İkinci IF, dıştaki ELSE kapsamında bağımsız çalışır.

Üstelik şu SP çağrılıyor:

```sql
EXEC DBO.SP$BakimTaksitToplamlariWithID @deletedKrediCariKart_FID
```

INSERT ve UPDATE trigger'larında da bu SP mevcut.

**Eksik yan etkiler:** `CARIKART.KREDIBORC`, `KREDIALACAK`, `TAKSITPLANIDT.FISEAITTOPLAM`, `KALAN_BORC`, `KALAN_ALACAK`.

SP tanımı olmadan taksit zincirinin nihai etkisi belirlenemez.

---

## 🟡 Orta önem

### 18. Bağlı proje ve gider kartı düzenleme etkileri eksik belgelenmiş

**Güven: Kesin — Belgelenmemiş yan etki**  
**Kaynak:** Düzenleme, K10, `TGR_KASAISLEM_After_Update`

```sql
Update BAGLIPROJEDT
Set Tutar = (coalesce(inserted.BORC,0) + coalesce(inserted.ALACAK,0))
            / 100 * Coalesce(Oran,0),
    Borc = ...,
    Alacak = ...,
    TLBorc = ...,
    TLAlacak = ...
```

Bu hesap yalnız TL tutarları değiştiğinde çalışıyor. Ayrıca şu JOIN, gerçek satır kimliğini `inserted` ile eşleştirmiyor.

```sql
left join inserted on @insertedKasaIslem_ID = Belge_FID
```

Gider kartında da düzenleme sırasında yeni değer ekleniyor, eski değer geri çıkarılıyor.

```sql
UPDATE INDMASHIZ SET BORC = coalesce(BORC, 0) + coalesce(@insertedTLAlacak, 0)
```

```sql
UPDATE INDMASHIZ SET BORC = coalesce(BORC, 0) - coalesce(@deletedTLAlacak, 0)
```

**İzlenecek:** Proje oranlı hareket düzenleme, gider kartını değiştirme, gider kartını kaldırma ve giderli hareket silme.

### 19. Silme arşivi tam kopya değil ve boş silme kayıtları hakkındaki genelleme kanıtsız

**Güven: Kesin — Belge eksikliği ve kanıt sınırı**  
**Kaynak:** Silme, K7, `TGR_KASAISLEM_After_Delete`

```sql
INSERT INTO KASAISLEM_DEL (..., Fatura_FID2,Fatura_UUID,KasaIslem_UUID)
SELECT ...
FROM DELETED
```

Arşiv kolon listesinde en azından şu bilinen hareket alanları yok:

- `IndMasHiz_FID`
- `Sube_FID`
- `Upt_Flg`
- `VadeUygula`

Dolayısıyla belge içindeki “kopya” ifadesi eksiksiz geri yüklenebilir bir arşiv olarak yorumlanmamalı.

Ayrıca:

```sql
INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord)
SELECT @deletedKasaIslem_ID, 'KASAISLEM'
```

Boş `deleted` kümesine karşı bu trigger'da da koruma bulunmuyor. Ancak `DEKONTISL` trigger tanımı verilmediğinden **her kasa silmesinde** boş dekont kaydı oluşacağı genellenemez.

Silme trigger'ının Zelmira için farklı bir sürümü bulunduğu da ayrıca dikkate alınmalı.

### 20. Tarih, iyimser kilit ve hesaplanan kolonların API sözleşmesi tamamlanmamış

**Güven: Kesin — Eksik doğrulama**  
**Kaynak:** K1, K3, Düzenleme, Tarih ve seri notları, API için

```sql
UPDATE KASAISLEM SET BORC, ALACAK, TLBORC, TLALACAK,
                     DOVIZBORC, DOVIZALACAK, DONEMNO
WHERE KasaIslem_ID = 124
```

```sql
SONISLEMTRH = (SELECT MAX(KASAISLEM.TARIH)
               FROM KASAISLEM
               WHERE CariKart_FID = @insertedCariKart_FID)
```

Üç konu açık kalıyor:

- `SECENEK.KASATARIH` kontrolü verilen trigger'larda bulunmuyor. API'nin geçmiş tarih kontrolünü hangi kuralla yapacağı belirlenmeli.
- `KASAISLEM.SatirVerNo` varlığı kanıtlanmamış. Eşzamanlı iki düzenleme ve düzenleme sırasında silme izlenmeli.
- `KASAKART.BAKIYE`, `CARIKART.BAKIYEALACAK/BORC` alanlarının hesaplanma mekanizması ilgili trigger ve tablo tanımları olmadan doğrulanamıyor. Bunların SQL hesaplanan kolonları olduğu da varsayılmamalı.

Ayrıca `SONISLEMTRH` burada yalnız kasa hareketlerinden hesaplanıyor. Daha yeni fatura veya banka hareketi bulunan caride eski tarihli kasa hareketinin düzenlenmesi ve son kasa hareketinin silinmesi izlenmeli.

---

## API geliştirme için denetim kararı

| İşlem | Önerilen durum | Ön koşul |
|---|---|---|
| TL kasa açılış | 🟡 Koşullu | Kolon varsayılanları, seri ve tarih |
| Tekil TL tahsil/ödeme | 🟡 Koşullu | NULL sözleşmesi, tutar alanları ve transaction testi |
| Aynı yönlü tutar düzenleme | 🟡 Koşullu | İyimser kilit ve dört cari toplamının doğrulanması |
| Bağlantısız tekil silme | 🟡 Koşullu | Bağlı kayıt kontrolleri ve arşiv testi |
| Cari veya işlem yönü değiştirme | 🔴 Beklet | Bulgular 3, 4, 8 |
| Toplu fiş | 🔴 Beklet | Bulgular 1, 11 |
| Masraf carili fiş | 🔴 Beklet | Bulgu 2 |
| Virman ve banka düzenleme | 🔴 Beklet | Bulgular 6, 10, 15 |
| Dövizli işlemler | 🔴 Beklet | Bulgular 5, 14 |
| Fatura, çek, senet ve taksit bağlantılı silme | 🔴 Beklet | Bulgular 7, 16, 17 |

**En önemli sonuç:** Tek transaction kullanılması atomikliği sağlar. Trigger'ın yanlış hesapladığı veya hiç güncellemediği bir bakiyenin doğru olmasını sağlamaz. API'nin kabul testlerinde hareket satırıyla birlikte kasa, cari, gider, proje ve varsa karşı hareket toplamları bağımsız hesapla doğrulanmalıdır.