# Bağımsız denetim — Sipariş ve teklif yazma API'si

**Genel kanaat:** Belge, tek satırlı alınan siparişin temel yaşam döngüsünü açıklamak için yeterli. Ancak dört belge türünü, düzenlemeyi, dönüşümü ve faturalandırmayı kapsayan bir yazma API'si için henüz yeterli güvence sağlamıyor. Özellikle rezerv hesaplamalarındaki tutarsızlıklar, tedarik bağlantıları ve yerel silme trigger'ları kritik.

Denetim yalnızca verilen belge ve SQL tanımlarına dayanıyor. Tablo DDL'leri, hesaplanan kolon tanımları, ham SQL izleri ve fatura trigger'ları sunulmadığından bunlara bağlı sonuçları ayrıca sınırladım.

**Güven düzeyleri:** **Kesin** doğrudan koddan veya belge içindeki çelişkiden görülebilen bulguyu, **Muhtemel** belirli koşullarda ortaya çıkabilecek güçlü riski, **Şüphe** ise ek izleme gerektiren ihtimali ifade ediyor.

## Kritik bulgular

### 1. Yerel trigger başka siparişleri de silebiliyor, karşılanma kontrolünü aşabiliyor
**Güven: Kesin — Eksik yan etki / veri kaybı riski**

**Kaynak:** SP3, yerel `__SIPARIS_Delete`

```sql
update SIPARIS with (readpast) set OZELKOD='-1'
```

```sql
delete SIPARISDT with (readpast)
where SIPARISDT.Siparis_FID = @Tedarik_ID2

delete SIPARIS with (readpast)
where SIPARIS.Siparis_ID = @Tedarik_ID2
```

Belge bunu `__TEDARIKPLAN` temizliği olarak özetlemiş. Oysa aynı `Sira` değerine bağlı **diğer tedarik belgelerinin başlık ve satırları da silinmeye çalışılıyor.**

Üstelik önce satırlar silindiğinden, ardından çalışan çekirdek başlık silme kontrolü artık karşılanan miktarı göremeyebilir.

Ayrıca belgede geçmeyen `__SiparisDT_Tedarik` tablosundan hem `SiparisDT_FID` hem `Uretim_FID` üzerinden kayıt siliniyor.

**API:** `SP_Tedarik` silme işlemi, bağlantılı belgeler ve karşılanan miktarlar ayrıca doğrulanmadan desteklenmemeli. Standart alınan sipariş silmesinde bu dal doğrudan çalışmıyor.

### 2. Rezerv hesabı INSERT, UPDATE ve DELETE işlemlerinde aynı kurala dayanmıyor
**Güven: Kesin — Çekirdek trigger hatası / stok tutarsızlığı**

**Kaynak:** Genel yapı, SP1, SP2, SP4; `TGR_SiparisDT_After_Insert`, `TGR_SiparisDT_After_Update`, `TGR_SiparisDT_After_Delete`

INSERT ve DELETE:

```sql
(SIPARIS.DURUMKODU <> 'SP_Karsilandi')
AND (SIPARIS.ISLEMKODU = 'SP_AlinanSiparis')
AND (SIPARISDT.KALAN > 0)
```

UPDATE:

```sql
FROM SIPARISDT
WHERE (StokKart_FID = @insertedStokKart_FID)
AND (ISLEMKODU = 'SP_AlinanSiparis')
AND (KALAN <> 0)
```

| Kontrol | INSERT / DELETE | UPDATE |
|---|---|---|
| Belge türü | Başlıktan | Satırdan |
| Başlık durumu | Kontrol ediliyor | Kontrol edilmiyor |
| Negatif kalan | Hariç | Dahil |
| Verilen siparişte `SP_Karsilandi` satırı | Hariç | Açıkça hariç tutulmuyor |

Aynı verinin rezerv toplamı, en son hangi trigger'ın çalıştığına göre farklılaşabilir.

**API:** Negatif kalan, başlık-satır tür uyuşmazlığı ve kapalı başlık altında açık satır senaryolarında bağımsız rezerv hesabıyla karşılaştırma yapılmalı.

### 3. Stok kartı değiştirildiğinde eski kartın `BEKLENENSIPARIS` değeri düzeltilmiyor
**Güven: Kesin — Çekirdek trigger eksikliği**

**Kaynak:** SP2, `TGR_SiparisDT_After_Update`

```sql
IF (@deletedStokKart_FID <> @insertedStokKart_FID)
BEGIN
    UPDATE STOKKART SET REZERVMIKAR = ...
    WHERE StokKart_ID = @deletedStokKart_FID;
END;
```

Eski stok kartı için yalnız `REZERVMIKAR` hesaplanıyor. `BEKLENENSIPARIS` güncellenmiyor.

Ayrıca eski kartın rezerv sorgusunda `SP_Tamamlandi` ve `KALAN > 0` filtreleri de bulunmuyor. Eski veya yeni stok kimliği NULL olduğunda `<>` karşılaştırması da koşulu sağlamaz.

**API:** Verilen siparişte stok A → stok B değişimi izlenmeli. Doğrulanana kadar mevcut satırın stok kartını değiştirme işlemi sınırlandırılmalı.

### 4. Sipariş silme kontrolü satır bazında değil, toplam üzerinden yapılıyor
**Güven: Kesin — Veri kaybı / eşzamanlılık riski**

**Kaynak:** SP3, API için → Silme, `TGR_Siparis_InsteadOf_Delete`

```sql
IF ((SELECT COALESCE(SUM(KARSILANAN), 0)
     FROM dbo.SIPARISDT
     WHERE Siparis_FID = @deletedSiparis_ID) = 0)
```

Belgedeki `KARSILANAN > 0` kontrolüyle SQL'in uyguladığı kural birebir aynı değil.

- Pozitif ve negatif karşılanan miktarlar birbirini götürebilir.
- `DevirKarsilanan` kontrol edilmiyor.
- `FATURADT` bağlantıları doğrudan kontrol edilmiyor.
- Silme reddedildiğinde trigger hata üretmiyor.

API ön kontrolü ile silme arasında başka bir işlem fatura oluşturabilir. Ayrıca başarısız silme sonrasında yanlışlıkla `SILINEN` kaydı üretilebilir.

**API:** Aynı transaction içinde uygun kilitlemeyle bağlantılar kontrol edilmeli, silme sonrasında başlığın gerçekten kalktığı doğrulanmalı ve ardından `SILINEN` yazılmalı. Yalnız Dapper'ın etkilenen satır sayısına güvenilmemeli.

### 5. Doğrudan sipariş satırı silme, başlıktaki karşılanma korumasını içermiyor
**Güven: Kesin — Eksik senaryo / veri bütünlüğü riski**

**Kaynak:** Henüz izlenmeyenler → Satır silme, `TGR_SiparisDT_InsteadOf_Delete`

```sql
DELETE FROM SPSEVKIYATDT WHERE SiparisDT_FID = @xID;
DELETE FROM SIPARISDT WHERE SiparisDT_ID = @xID;
```

Bu trigger'da `KARSILANAN`, `DevirKarsilanan`, `FATURADT` veya irsaliye bağlantısı kontrolü yok.

Karşılanmış bir satırın doğrudan silinmesinin başka bir FK ya da trigger tarafından engellenip engellenmediği verilen metinden bilinmiyor.

**API:** Düzenlemede istemcinin gönderdiği satır listesinden eksik kalan kayıtları otomatik silmek tehlikeli. Özellikle kısmen faturalanmış satır silme izlenmeli.

### 6. Teklif dönüşümünde rezervin oluşma nedeni belgede yanlış genellenmiş
**Güven: Kesin — Belge çelişkisi / transaction riski**

**Kaynak:** SP4, SP5, `TGR_SiparisDT_After_Update`

SP4:

> trigger'ın rezerv toplamı başlıkta yalnız `SP_AlinanSiparis`/`SP_VerilenSiparis` alır.

UPDATE trigger'ı ise:

```sql
FROM SIPARISDT
WHERE (StokKart_FID = @insertedStokKart_FID)
AND (ISLEMKODU = 'SP_AlinanSiparis')
```

SP5'te henüz başlık teklif durumundayken rezervin oluşması bu kodla açıklanıyor. UPDATE trigger'ı satır türünü kullanıyor.

Ayrıca SP5'in izlenen satır komutu yalnız şu alanı değiştiriyor:

```sql
UPDATE SIPARISDT SET ISLEMKODU = 'SP_AlinanSiparis'
```

API bölümündeki satırlarda `ISLEMTIPI` değiştirileceği ifadesi bu izle desteklenmiyor.

**API:** Dönüşümde bütün satırların beklenen eski türde olduğu doğrulanmalı. Başlıktaki iyimser kilit başarısız olursa satır değişiklikleri ve rezerv etkileri birlikte geri alınmalı.

### 7. Seri numarasının güvenli üretildiği ve ortak sayaç kullanıldığı kanıtlanmamış
**Güven: Muhtemel — Eşzamanlılık / mükerrer belge riski**

**Kaynak:** Genel yapı → Numara

> `SP$GetLastSeriNo` ile, form açılırken.

> sipariş 1025 silindikten sonra açılan teklif yine `FİS0000000/00001` aldı

`SP$GetLastSeriNo` tanımı verilmemiş. Tek bir silme ve yeniden numara alma gözlemi, ortak sayaç kullanıldığını kesinleştirmiyor. Ayrı iki serinin ilk numarası da aynı olabilir.

Numaranın form açılışında alınması ayrıca iki eşzamanlı istemcinin aynı numarayı alma ihtimalini doğuruyor.

**API:** Seri üretim kodu, benzersizlik kısıtları ve kilitleme davranışı incelenmeli. İki eşzamanlı sipariş, sipariş + teklif, silme sonrası yeniden üretim ve transaction geri alma senaryoları izlenmeli.

## Yüksek öncelikli bulgular

### 8. Çok satırlı SQL komutlarında trigger'lar bütün kayıtları işlemiyor
**Güven: Kesin — Çekirdek ve yerel trigger hatası**

**Kaynak:** API için → Sipariş/teklif ekleme, ilgili INSERT/UPDATE/DELETE trigger'ları

```sql
SELECT @insertedSiparisDT_ID = SiparisDT_ID,
       @insertedStokKart_FID = StokKart_FID
FROM INSERTED
```

Başlık silmede de:

```sql
SELECT @deletedSiparis_ID = Siparis_ID
FROM DELETED
```

Yerel `__SIPARIS_Delete`:

```sql
IF((SELECT deleted.ISLEMKODU from deleted with(nolock))
    = 'SP_Tedarik')
```

Skaler değişkenler çok satırlı işlemlerde yalnız bir kaydın değerlerini tutar. Yerel trigger'daki skaler alt sorgu birden fazla satır döndürürse hata verebilir.

Başlık UPDATE trigger'ındaki `@rowCount` hesabı da tek belge varsayımına dayanıyor.

**API:** Tek tek çalıştırma kuralı INSERT ile sınırlı kalmamalı. Toplu UPDATE, dönüşüm, başlık silme ve satır silme davranışları ayrıca değerlendirilmelidir. `TGR_SiparisDT_InsteadOf_Delete` içindeki imleç, detay silmeyi zaten satır satır gerçekleştiriyor.

### 9. `KALAN` ve `BEKLEYENMIKTAR` kolonlarının nasıl hesaplandığı kanıtlanmamış
**Güven: Kesin — Belge eksikliği / hesaplanan kolon riski**

**Kaynak:** Genel yapı, SP1, API için → Satırda `CIKANMIKTAR`/`GIRENMIKTAR`, `SP$SiparisDurumuAyarla_SiparisSatirinaGore`

```sql
UPDATE SIPARISDT SET
    SIPARISDT.KARSILANAN = @toplamKarsilananMiktar / COALESCE(REFCARP,1),
    SIPARISDT.KalanMiktar2 = ...,
    SIPARISDT.KalanMiktar3 = ...
```

SP doğrudan `KALAN` veya `BEKLEYENMIKTAR` yazmıyor.

Üstelik SP'nin topladığı giriş/çıkış kolonları:

```sql
FROM FATURADT WHERE SiparisDT_FID = @siparisDT_ID;
```

Dolayısıyla sipariş satırındaki `CIKANMIKTAR` değerinin kalan hesabında kullanıldığı iddiası bu SP ile kanıtlanamaz.

**API:** `SIPARISDT` hesaplanan kolon tanımları, varsayılanlar ve yazılabilir kolonlar çıkarılmalı. `KALAN`, `BEKLEYENMIKTAR`, `KalanTedarikMiktari`, `SiparisBekleyenTedarikMiktari` ve `TOTALSTOK` özellikle doğrulanmalı.

### 10. Faturalandırmada fazla karşılama, iade ve iptal filtreleri görünmüyor
**Güven: Muhtemel — Miktar ve rezerv riski**

**Kaynak:** SP6, SP7, `SP$SiparisDurumuAyarla_SiparisSatirinaGore`

```sql
SELECT @toplamKarsilananMiktar =
    SUM(COALESCE(GIRENMIKTAR,0) + COALESCE(CIKANMIKTAR,0))
FROM FATURADT
WHERE SiparisDT_FID = @siparisDT_ID;
```

Bu sorguda fatura türü, iptal durumu, iade yönü veya sipariş miktarı üst sınırı kontrol edilmiyor. Giriş ve çıkış miktarları toplanıyor.

Fatura tarafındaki başka kontroller verilmediği için fiilen fazla veya yanlış karşılama oluşacağı kesin değil.

**API:** Aynı satıra iki eşzamanlı fatura, kısmi fatura, fazla fatura, iade, fatura iptali, miktar düzenleme ve birden fazla faturadan yalnız birinin silinmesi izlenmeli.

### 11. `REFCARP` için sıfıra bölme ve NULL durumunda farklı hesaplama kuralları var
**Güven: Kesin — Çekirdek hesap hatası**

**Kaynak:** Her iki SP ve stok rezerv trigger'ları

```sql
@toplamKarsilananMiktar / COALESCE(REFCARP,1)
```

```sql
SUM(COALESCE(KALAN, 0) * COALESCE(REFCARP, 0))
```

- `REFCARP = 0` için SP'nin bölme işlemi korunmuyor.
- `REFCARP IS NULL` olduğunda karşılanan miktar hesabı 1, rezerv hesabı 0 kullanıyor.
- Demodaki bütün gözlemlerde `REFCARP = 1`.

Belgedeki `CIKANMIKTAR = MIKTARI × REFCARP` genellemesi de yalnız çarpan 1 olan örnekle doğrulanmış.

**API:** Birim dönüşümü bulunan stoklar, kesirli miktar, koli/adet dönüşümü ve farklı fatura birimleri izlenmeli. Geçersiz çarpanlar yazma öncesinde reddedilmeli.

### 12. Tedarik işlemleri bağlı başka bir sipariş satırını ve başlığını değiştirebiliyor
**Güven: Kesin — Eksik tablo/kolon yan etkisi**

**Kaynak:** Genel yapı, SP1–SP3, her iki SP

```sql
SELECT @siparisDT_ID2 = SiparisDT_FID
FROM SIPARISDT WHERE SiparisDT_ID = @siparisDT_ID
```

```sql
WHERE SiparisDT_ID = @siparisDT_ID2
AND ISLEMKODU = 'SP_Tedarik';
```

İkinci SP:

```sql
UPDATE SIPARISDT SET
    SIPARISDT.SiparislenenTedarikMiktari = ...,
    SIPARISDT.KarsilananTedarikMiktari = ...
WHERE (SiparisDT_ID = @siparisDT_FID);
```

Bu iki kolonun doğrudan yazıldığı belgede açıkça belirtilmemiş. Bağlı satırdaki UPDATE ayrıca kendi trigger'ını çalıştırarak başka bir başlığın durumunu değiştirebilir.

```sql
set @sonDurumKodu = 'SP_KismiSiparis'
set @sonDurumKodu = 'SP_SiparisEdildi'
```

İkinci SP'nin `@siparisDT_ID` parametresi kullanılmıyor. Hedef satır için tür filtresi de yorum satırında bırakılmış.

**API:** `SiparisDT_FID` serbest bir istemci parametresi olmamalı. Bağlı satırın belge türü ve ilişki geçerliliği doğrulanmalı.

### 13. Tedarik bağlantısı değiştirildiğinde eski bağlantı yeniden hesaplanmayabilir
**Güven: Kesin — Çekirdek trigger eksikliği**

**Kaynak:** `TGR_SiparisDT_After_Update`

```sql
@insertedSiparisDT_FID = SiparisDT_FID
```

```sql
IF (@insertedMiktar <> @deletedMiktar) OR
   (@deletedSiparislenenTedarikMiktari <> @insertedSiparislenenTedarikMiktari) OR
   (@deletedKarsilananTedarikMiktari <> @insertedKarsilananTedarikMiktari) OR
   (@insertedIslemKodu <> @deletedIslemKodu)
```

`SiparisDT_FID` değişikliği koşullarda yer almıyor. Eski `SiparisDT_FID` değeri de `deleted` tablosundan alınmıyor.

Yalnız bağlantı değiştirilirse bu kod tedarik SP'sini çağırmaz. Miktar da değiştirilirse yalnız yeni bağlantı gönderilir.

**API:** Bağlı tedarik satırını değiştirme, bağlantıyı kaldırma ve başka belgeye taşıma ayrı senaryolar olarak ele alınmalı.

### 14. Başlık trigger'ı belgede anlatılandan daha fazla işlem yapıyor
**Güven: Kesin — Eksik yan etki / durum yönetimi**

**Kaynak:** SP1 adım 2, `TGR_Siparis_After_Update`

Belge:

> yalnız `Upt_Flg`'yi oynatır (1 → 2 → 1).

Kod:

```sql
if @insertedDurumKodu = 'SP_IptalEdildi' AND @rowCount = 2
```

```sql
UPDATE SIPARIS SET Upt_Flg = 2,
    DURUMKODU = @deletedDurumKodu
```

Aynı geri alma davranışı `SP_Karsilandi` için de bulunuyor.

- `KALAN <= 0` olan stok satırı varsa iptal geri çevrilebilir.
- Açık stok satırı varsa karşılandı durumu geri çevrilebilir.
- Trigger `AFTER UPDATE` olduğundan SP1'de INSERT ile ikinci UPDATE arasındaki konumu ayrıca açıklama gerektiriyor.

**API:** Durum değişikliği sonrasında başlık tekrar okunmalı. SQL komutunun başarıyla çalışması, talep edilen duruma geçildiğini tek başına kanıtlamıyor.

### 15. Satır yeniden açılırken eski başlık durumu kullanılabiliyor
**Güven: Muhtemel — Çekirdek trigger durum hatası**

**Kaynak:** SP7, `TGR_SiparisDT_After_Update`

Önce başlık durumu okunuyor:

```sql
SELECT @siparisDurumKodu = DURUMKODU
FROM SIPARIS WHERE Siparis_ID = @insertedSiparis_FID;
```

Sonra başlık açılıyor:

```sql
UPDATE SIPARIS SET DURUMKODU = 'SP_Bekliyor'
```

Ardından satıra önceden alınmış değer yazılıyor:

```sql
IF (@insertedKalanMiktar > 0 )
AND (@insertedDurumKodu = 'SP_Karsilandi')
AND (@insertedIslemKodu <> 'SP_Tedarik')
    UPDATE SIPARISDT SET DURUMKODU = @siparisDurumKodu
```

Değişken başlık güncellemesinden sonra yenilenmiyor. Önceki durum `SP_Karsilandi` ise satır tekrar bu değeri alabilir.

SP7'de gözlenen başarılı geri açılmayı başka bir iç içe trigger veya fatura tarafındaki kod sağlamış olabilir.

**API:** Tam karşılanmış siparişin miktarını artırma, fatura miktarını azaltma ve fatura silme ayrı ayrı doğrulanmalı.

## Diğer önemli bulgular

### 16. İki SP'de de atanmamış değişkenler karşılaştırılıyor
**Güven: Kesin — NULL kontrol hatası**

**Kaynak:** `SP$SiparisDurumuAyarla_SiparisSatirinaGore`

```sql
if @toplamKarsilananMiktar >= 0
    SET @toplamKarsilananMiktar = 0;

if @miktar2 <= 0
    SET @miktar2 = 0;
```

`SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore`:

```sql
if @toplamSiparislenenTedarikMiktari >= 0
    SET @toplamSiparislenenTedarikMiktari = 0;
```

Bu değişkenler karşılaştırma anında NULL. Koşullar TRUE olmayacağından başlangıç atamaları çalışmıyor.

Ayrıca eşleşen kayıt bulunmadığında `SUM(COALESCE(...))` yine NULL döndürür. SP7'deki `KARSILANAN` değerinin NULL olması bununla uyumludur.

**API:** Dapper modellerinde ilgili miktarlar nullable karşılanmalı. NULL ile sıfırın hangi iş kurallarında eşdeğer olduğu ayrıca belirlenmeli.

### 17. Belgede eksik olan stok, alt stok, arşiv ve yerel rezerv yazımları var
**Güven: Kesin — Eksik yan etkiler**

**Kaynak:** SP1–SP4, `TGR_SiparisDT_After_Update`, `TGR_SiparisDT_After_Delete`, yerel `__SIPARISDT_DEL`

```sql
UPDATE ALTSTOKSIPARIS SET BIRIMI = @insertedBIRIMI,
    REFCARP = @insertedREFCARP
WHERE SiparisDT_FID = @insertedSiparisDT_ID;
```

```sql
UPDATE SIPARIS SET DURUMKODU = 'SP_Karsilandi'
WHERE SIPARIS.Siparis_ID = @deletedSiparis_FID
```

```sql
update __REZERVSTOK set
    BekleyenMiktar = ISNULL(BekleyenMiktar, 0) + @Miktar,
    VerilenSiparis = ISNULL(VerilenSiparis, 0) - @Miktar
```

Belgeye eklenmesi gerekenler:

- `ALTSTOKSIPARIS.BIRIMI`, `REFCARP` güncelleniyor.
- `STOKKART.Upt_Flg = 2` yazılıyor. Teklif rezerv tutarını değiştirmese bile stok kartına UPDATE yapılabiliyor.
- Satır silme başlığın durumunu değiştirebiliyor. Bu, başlık arşivine taşınan son durumu da etkileyebilir.
- Yerel `__REZERVSTOK` üzerinde miktar düzeltmesi yapılıyor. Burada kullanılan `@Miktar`, doğrudan `MIKTARI` değerinden geliyor.
- Arşiv INSERT listelerinde `Siparis_UUID`, `SiparisDT_UUID` gibi bazı alanlar bulunmuyor. Tam belge geri yükleme kapasitesi varsayılmamalı.

### 18. Tek transaction önerisi ERP'nin izlenen bütün yazımlarını kapsamıyor
**Güven: Kesin — API reçetesi eksikliği**

**Kaynak:** Genel yapı, SP1, SP2, API için

Belgedeki program davranışları:

```sql
Update CARIKART Set DurumKodu = 'Aktif'
Where CariKart_ID = @id
```

```sql
UPDATE URETIM SET HESAPADI = @cari, SIPARISNO = @no
WHERE Siparis_FID = @id AND ...
```

Ayrıca `SPSEVKIYATPLANIDT` ve `TABLODEGKISI` ayrı oturumlarda yazılıyor.

API reçetesinde cari aktivasyonu ve sevkiyat planı yazımı açıkça ele alınmamış. Ekleme izinde `'SIPARIS'`, API reçetesinde ise `'SIPARIS '` kullanılmış.

Başlığın ikinci UPDATE'ini kaldırmak da `Upt_Flg`, olası `SatirVerNo` değişimi ve UPDATE trigger davranışı açısından henüz doğrulanmamış bir optimizasyon.

**API:** Hangi ERP yan etkilerinin korunacağı açıkça kararlaştırılmalı. Dapper komutları aynı açık bağlantı ve transaction üzerinden yürütülmeli. `URETIM` bağlantılı, sevkiyat planlı ve pasif carili kayıtlar izlenmeli.

### 19. Fiyat, KDV ve yuvarlama açıklaması aritmetik olarak tutarsız
**Güven: Kesin — Belge çelişkisi / finansal hesap riski**

**Kaynak:** Genel yapı → Fiyat, SP1, SP4, SP6

> 30 KDV dahil → `BIRIMFIYAT 9,090909` KDV hariç, %10

%10 KDV için:

| Hesap | Sonuç |
|---|---:|
| 30 / 1,10 | 27,272727 |
| 9,090909 × 1,10 | 10,00 |
| 3 × 9,090909 × 1,10 | 30,00 |

İzlenen sipariş toplamı 30 TL ile uyumlu. Ancak başlangıçtaki 30 TL'nin birim satış fiyatı olduğu açıklamasıyla uyumlu değil.

Ayrıca SP4'te 2 × 12 ve %10 KDV varken SP6 toplamı 24 TL. Burada 12 TL'nin KDV dahil mi hariç mi olduğu açıkça belirtilmemiş.

**API:** `FN$FiyatGetir` sonucu, fiyat birimi, KDV dahil/hariç seçimi, satır yuvarlama ve başlık toplamları ayrı ayrı doğrulanmalı. Teklif fiyatının hiçbir koşulda otomatik gelmediği de tek örnekten genellenmemeli.

### 20. Dört belge türü için ortak API sözleşmesi ve yetki varsayımları erken
**Güven: Kesin — Kanıt ve senaryo eksikliği**

**Kaynak:** Genel yapı, API için, Henüz izlenmeyenler, trigger sürüm başlıkları

> `tur: alinanSiparis | verilenSiparis | verilenTeklif | alinanTeklif`

> Verilen siparişte `GIRENMIKTAR` olması bekleniyor (izlenmedi).

> `SP_*Faturala` kullanıcılarda satır olarak yok → K14 gereği izinli.

İki belge türü izlenmemiş. Yetki kodunun bulunmamasının izin anlamına geldiğini doğrulayacak K14 metni veya yetkilendirme kodu da sunulmamış.

Ayrıca aşağıdaki çekirdek trigger'ların farklı sürümleri bulunuyor:

```sql
TGR_Siparis_After_Update
-- Sürüm A hash=84867b7fb0
-- Sürüm B hash=992ba41c4c
```

```sql
TGR_SiparisDT_After_Update
-- Sürüm A hash=119014c22a
-- Sürüm B hash=d3a68472a2
```

Sürüm B kodları verilmediğinden baskın sürümün davranışı bütün kurulumlara genellenemez.

**API:** Verilen sipariş, alınan teklif, yetkisiz kullanıcıyla dönüşüm/faturalandırma ve farklı trigger sürümleri doğrulanmalı. Yetki eşlemesi kesinleşmeden eksik yetki kaydına dayanarak işlem açılmamalı.

---

## API öncesi önerilen izleme sırası

Aşağıdaki tablo yukarıdaki bulguların doğrulama planıdır.

| Öncelik | İzlenecek senaryo | Özellikle doğrulanacak sonuç |
|---|---|---|
| P0 | İki eşzamanlı belge ekleme | Seri numarası, mükerrer kayıt, kilitler |
| P0 | Çok satırlı sipariş, aynı stoktan iki satır | Rezerv, başlık toplamı, satır durumları |
| P0 | Kısmi ve eşzamanlı faturalandırma | Fazla karşılama, `KALAN`, rezerv |
| P0 | Karşılanmış satır ve başlık silme | Sessiz ret, yetim bağlantı, `SILINEN` |
| P0 | Verilen sipariş ekleme, stok değiştirme ve silme | `GIRENMIKTAR`, `BEKLENENSIPARIS`, eski stok kartı |
| P0 | Tedarik bağlantılı sipariş silme | Diğer belgeler, `__REZERVSTOK`, `__TEDARIKPLAN` |
| P0 | Teklif dönüşümünde başlık güncellemesinin başarısız olması | Bütün değişikliklerin geri alınması |
| P1 | `REFCARP ≠ 1`, kesirli miktar, farklı birim | Referans miktar ve fiyat hesabı |
| P1 | Fatura düzenleme, iade, iptal ve silme | Siparişin yeniden açılması |
| P1 | Sipariş iptali, onayı, tamamlanması | Başlık-satır uyumu ve rezerv |
| P1 | Sevkiyat planı, irsaliye, bağlı üretim | Yan tablolar ve transaction sınırı |
| P1 | Alınan teklif, döviz, iskonto, farklı KDV | Belge türü ve finansal kolonlar |

## Denetim sonucu

**Mevcut belgeyi üretim yazma API'si için onaylamazdım.** Kontrollü test geliştirmesine alınan sipariş ekleme ve verilen teklif ekleme ile başlanabilir.

Üretime geçiş için öncelikle şu dört konu kapatılmalı:

1. **Rezerv hesaplamalarının tutarlılığı** ve stok değişimindeki eski kart etkileri.
2. **Seri numarası ve eşzamanlılık** garantileri.
3. **Kısmi faturalandırma, silme ve tedarik zincirinin güvenliği.**
4. **Hesaplanan kolonların gerçek tanımları ile fiyat/KDV hesaplarının doğrulanması.**

Tek transaction kullanmak doğru bir mimari tercih. Bununla birlikte transaction, hatalı trigger hesaplarını veya bağlantılı belgelerin istenmeyen şekilde silinmesini kendiliğinden önlemez. API'nin işlem sonu doğrulamaları da tasarımın parçası olmalı.