# Çek/senet bordroları bağımsız denetimi

**Sonuç: 3 kritik, 6 yüksek, 5 orta önem düzeyinde bulgu.**

En önemli açıklar silme işleminde. Mevcut denetimler standart API kayıtlarını büyük ölçüde koruyor. Ancak ERP'den, başka bir modülden veya eski kayıtlardan gelen bağlantılar, denetlenmeden başka kayıtların silinmesine ve evrak durumunun bozulmasına yol açabilir.

Değerlendirme yalnız verilen metne dayanıyor. Koşullu senaryoları gerçekleşmiş veri bozulması olarak değerlendirmedim.

## K — Kritik

### K1. Bağlı banka hareketinin yalnız sayısı kontrol ediliyor

**Kanıt:** `Sil`:

```sql
(SELECT COUNT(*) FROM BANKAISLEM x
 WHERE x.CekBordro_FID = n.CekBordro_ID) AS BankaSatiri
```

```csharp
s.BankaSatiri != (tur.BankaIslemKodu is null ? 0 : 1)
```

`TGR_CEKBORDRO_After_Delete`:

```sql
DELETE FROM BANKAISLEM
WHERE CekBordro_FID = @deletedCekBordro_ID;
```

`TGR_BANKAISLEM_After_Delete`:

```sql
IF EXISTS(SELECT * FROM CEKBORDRODT
          WHERE CekBordroDT_ID = @deleted_CekBordroDT_FID)
    DELETE FROM CEKBORDRODT
    WHERE CekBordroDT_ID = @deleted_CekBordroDT_FID;
```

**Senaryo:** 1000 TL tahsil bordrosuna bağlı tek banka hareketi bulunuyor. Ancak hareket başka banka hesabına, farklı tutara veya başka bir bordronun detayına bağlı. Sayı kontrolü geçer. Silme sonucunda yanlış banka hesabının toplamı değişebilir, başka evrakın hareketi silinebilir.

Aynı şekilde banka satırının kendi `ONAY` ve `Muhasebe` alanları da kontrol edilmiyor.

**Öneri:** Banka satırını kilit altında bütün olarak doğrula.

- `IslemKodu = tur.BankaIslemKodu`
- `BankaKart_FID = s.BankaId`
- İşlem yönü ve tutarı bordroyla uyumlu
- `CekBordroDT_FID` ve `CekKart_FID` boş
- `ONAY`, `Muhasebe` ve desteklenmeyen yabancı bağlantılar boş
- `MASRAF` sıfır veya boş

Ödeme işlemindeki bilinen `TLALACAK = 0` istisnasını ayrıca kabul et.

### K2. Muhasebe hareketi başlıktaki işaretten bağımsız silinebiliyor

**Kanıt:** `Sil`:

```sql
CASE WHEN ISNULL(n.Muhasebe, '') <> ''
       OR ISNULL(n.ONAY, '') <> ''
     THEN 1 ELSE 0 END AS Kapali
```

`TGR_CEKBORDRODT_After_Delete`:

```sql
ELSE
    DELETE FROM CEKKART WHERE CekKart_ID = @deleted_CekKart_FID
    DELETE FROM MUHHAREKET
    WHERE IslemKodu Like 'CK_%'
      and BelgeDT_FID = @deleted_CekBordroDT_ID
```

`ELSE` sonrasında `BEGIN/END` bulunmadığından `MUHHAREKET` silmesi her iki durumda da çalışır.

**Senaryo:** Başlığın `Muhasebe` alanı boş kalmış veya sonradan temizlenmiş, fakat detayına bağlı muhasebe hareketi mevcut. API silmeye izin verir. Muhasebe hareketi de silinir. Önceki evrak hareketinin bulunması bunu engellemez.

**Öneri:** Silinecek bütün detay kimlikleri için trigger'ın kullandığı koşulla `MUHHAREKET` varlığını kilit altında kontrol et. Eşleşme varsa 409 döndür.

### K3. Önceki hareketi eksik evrakın kartı tamamen silinebilir

**Kanıt:** `Sil`:

```csharp
if (await SonHareket(b, x.KartId.Value, x.Id) is int onceki)
    await b.Izle("CEKBORDRODT", onceki);
```

Önceki hareket bulunması zorunlu tutulmuyor.

`TGR_CEKBORDRODT_After_Delete`:

```sql
IF @previous_CekBordroDT_ID IS NOT NULL
BEGIN
    UPDATE CEKKART ...
END
ELSE
    DELETE FROM CEKKART
    WHERE CekKart_ID = @deleted_CekKart_FID
```

**Senaryo:** Eski bir çek kartının giriş hareketi eksik. Kart `Portfoyde` durumunda olduğu için API bankaya verme işlemine izin verir. Bu bordro silindiğinde önceki hareket bulunamaz ve mevcut çek kartı tamamen silinir.

Aynı sorun geçmişi eksik tahsil, ödeme ve ciro kayıtlarında da oluşabilir.

**Öneri:** Hem mevcut evrak seçiminde hem silmede hareket zincirini doğrula. Önceki hareketin bulunmamasını yalnız gerçek giriş ve kendi çekimizin ilk çıkış hareketinde kabul et. Mevcut evrak üzerinde yapılan işlemlerde geçmiş eksikse 409 döndür.

## Y — Yüksek

### Y1. Bordro dışındaki bağlı hareketler denetlenmeden siliniyor veya değiştiriliyor

**Kanıt:** `TGR_CEKBORDRO_After_Delete`:

```sql
DELETE BAGLIPROJEDT
WHERE Belge_FID = @deletedCekBordro_ID
  and IslemKodu like 'CK_%'
```

`TGR_BANKAISLEM_After_Delete`:

```sql
UPDATE POSTAHSILDT
SET HESABAGECME = 0, BankaIslem_FID = Null
WHERE BankaIslem_FID = @deletedBankaIslem_ID

DELETE DEKONTISL
WHERE MasrafBankaIslem_FID = @deletedBankaIslem_ID;

DELETE BAGLIPROJEDT
WHERE Belge_FID = @deletedBankaIslem_ID
  and IslemKodu like 'BN_%'
```

`Sil` bunların varlığını araştırmıyor.

**Senaryo:** Tahsil hareketine masraf dekontu bağlanmış. Bordro silindiğinde masraf dekontu da silinir. Benzer şekilde proje dağılımları kaybolabilir veya POS tahsilatı yeniden hesaba geçmemiş duruma getirilebilir.

**Öneri:** Bu ters bağlantıları silme öncesinde kontrol et. Desteklenen silme kapsamına alınmamış bağlantılarda işlemi reddet. Özellikle `DEKONTISL` silmesinin devamındaki trigger etkileri verilen metinden belirlenemiyor.

### Y2. Silmede detayın türü, kartın durumu ve toplam bütünlüğü doğrulanmıyor

**Kanıt:** `Sil` detay sorgusu yalnız şu alanları getiriyor:

```sql
d.CekBordroDT_ID, d.CekKart_FID, d.CEKNO,
d.SERINO, d.TUTARI, d.DURUMKODU
```

`HareketGordu` dışında detayın içerik uygunluğu kontrol edilmiyor.

**Senaryo:** `CK_SenetCikisCH` başlıklı ERP bordrosunda kapsam dışı bir `CK_KendiSenedimiz` kartı bulunması halinde başlık denetimi bunu ayıramaz. Reçetede silinmeyeceği belirtilen kayıt silinebilir.

Başka bir örnekte 1000 TL başlığın detayları toplamı 800 TL'dir. Trigger cari toplamından başlıktaki tutarı düşer. API uyuşmazlığı fark etmez.

**Öneri:** Silmeden önce aşağıdaki eşleşmeleri doğrula.

- Başlık `KAYITSAYISI` ile gerçek detay sayısı
- `TOPLAMTUTAR` ile detay tutarlarının toplamı
- İşlem yönü ile `BORC/ALACAK`
- Detay `IslemKodu`, `TURKODU`, `DURUMKODU` ile desteklenen işlem
- Kartın güncel durumu ile son detayın durumu
- Bankalı işlemde geçerli ve zorunlu `BankaKart_FID`

### Y3. Banka ve kasa hareketlerinin detay üzerinden bağlantıları gözden kaçıyor

**Kanıt:** `Sil`:

```sql
NOT EXISTS (
    SELECT 1 FROM KASAISLEM x
    WHERE x.CekBordro_FID = n.CekBordro_ID
)
```

Banka kontrolü de yalnız `CekBordro_FID` üzerinden yapılıyor.

Oysa `TGR_CEKBORDRODT_After_Insert` doğrudan hareketlerde şu bağlantıları oluşturabiliyor:

```sql
CekKart_FID, CekBordroDT_FID
```

`TGR_CEKBORDRODT_After_Delete` bunları temizlemiyor.

**Senaryo:** Silinecek detayın kimliğine bağlı bir `BANKAISLEM` veya `KASAISLEM` satırı mevcut, ancak bu satırın `CekBordro_FID` alanı boş. Başlık denetimi geçer. Detay silinirken finans hareketi geride kalabilir.

Bu bağlantı biçiminin standart bordrolarda oluştuğu verilen metinle kanıtlanmıyor.

**Öneri:** Silinecek `CekBordroDT_ID` değerleri üzerinden iki tabloyu da kontrol et. Kartın tamamen silineceği durumlarda doğrudan `CekKart_FID` bağlantılarını da araştır. Önceki geçerli hareketlere ait bağlantıları gereksiz yere engelleme.

### Y4. Silme denetimi ile trigger silmesi arasında yeni banka/kasa satırı eklenebilir

**Kanıt:** Başlık `UPDLOCK, HOLDLOCK` ile okunuyor ancak bağlı satırları sayan alt sorgularda aynı kilitler yok.

Banka hareketi daha sonra yalnız:

```sql
SELECT BankaIslem_ID
FROM BANKAISLEM WITH (UPDLOCK)
WHERE CekBordro_FID = @id
```

şeklinde okunuyor.

`TGR_BANKAISLEM_After_Delete` ise:

```sql
SELECT @deletedBankaIslem_ID = BankaIslem_ID,
       @deletedBorc = coalesce(BORC, 0),
       ...
FROM deleted
```

ile tek satır varsayıyor.

**Senaryo:** Başka bir yazıcı kontrol sonrasında aynı bordroya ikinci banka satırını bağlarsa ve mevcut izolasyon/kısıtlar bunu engellemiyorsa, başlık trigger'ı iki hareketi tek `DELETE` ile silebilir. Banka trigger'ı toplam düzeltmesini tek satırın değerleriyle yapar.

**Öneri:** `BANKAISLEM` ve `KASAISLEM` bağlantılarını aynı transaction içinde `UPDLOCK, HOLDLOCK` ile okuyup doğrula. Sonradan yeni eşleşme eklenmesini de engelleyen kilit kapsamını sağla. `db.Islem` izolasyon düzeyi verilmediğinden mevcut riskin gerçekleşebilirliği ayrıca doğrulanmalı.

### Y5. ERP ile eşzamanlı işlem aynı evrakı iki bordroya sokabilir

**Kanıt:** API:

```sql
FROM CEKKART WITH (UPDLOCK, HOLDLOCK)
WHERE CekKart_ID = @kartId
```

Reçeteye göre ERP aynı seçim kilidini kullanmıyor.

`TGR_CEKBORDRODT_After_Insert`:

```sql
UPDATE CEKKART
SET DURUMKODU = @inserted_DurumKodu, ...
WHERE CekKart_ID = @real_CekKart_FID
```

Trigger önceki durumun uygunluğunu kontrol etmiyor.

**Senaryo:** ERP kullanıcısı portföydeki çeki ciro için seçer. API aynı çeki bankaya verir ve transaction'ı tamamlar. ERP eski seçimini yeniden doğrulamadan kaydederse iki bordro da oluşabilir. Son hareket kart durumunu değiştirir, önceki bordronun mali etkisi kalır.

**Öneri:** API'nin kendi içindeki kilidi koru. ERP ile ortak kullanımda aynı evrakın eşzamanlı işlenmesini ayrı bir eşzamanlılık vakasıyla doğrula. Ortak yazıcı denetimi bulunmadan ERP ve API arasında mutlak tekillik güvencesi verme.

### Y6. Banka uçlarından silme, bordro korumalarını atlayabilir — koşullu

**Kanıt:** `TGR_BANKAISLEM_After_Delete`:

```sql
ELSE IF (@deletedIslemKodu = 'BN_CekTahsil')
     or (@deletedIslemKodu = 'BN_SenetTahsil')
     or (@deletedIslemKodu = 'BN_CekOdemeBanka')
     or (@deletedIslemKodu = 'BN_SenetOdemeBanka')
BEGIN
    ...
    DELETE FROM CEKBORDRO
    WHERE CekBordro_ID = @deleted_CekBordro_FID;
END
```

`TGR_CekBordroDT_InsteadOf_Delete` içindeki `CanDelete` denetimi yorum satırında.

**Senaryo:** Banka silme ucu bu kodlara izin veriyorsa kullanıcı banka hareketini silerek `CekSenetSilme`, bordro onayı, muhasebe ve sonraki hareket kontrollerini aşabilir.

Banka uçlarının kodu verilmediğinden bu açığın ürün tarafında mevcut olduğu doğrulanamıyor.

**Öneri:** Banka silme ve düzenleme uçlarında çek/senet işlem kodlarını ve dolu `CekBordro_FID`, `CekBordroDT_FID`, `CekKart_FID` bağlantılarını reddet. Bordro kaynaklı hareketler yalnız bordro komutlarından yönetilmeli.

## O — Orta

### O1. Bordro toplamı trigger'ın sayısal kapasitesini aşabilir

**Kanıt:** `Tutar`:

```csharp
t > 999_999_999_999m
```

`Ekle`:

```csharp
var toplam = vadeler.Sum(x => x.Tutar);
```

`TGR_CEKBORDRO_After_Insert`:

```sql
@bordroTutari decimal(18,6)
```

**Senaryo:** İki adet 600 milyar TL evrak ayrı ayrı geçerlidir. Toplam 1,2 trilyon TL olur. `decimal(18,6)` en çok 12 tam sayı basamağı taşıdığından SQL tarafında taşma oluşur.

**Öneri:** Başlık eklenmeden önce toplamı `decimal(18,6)` kapasitesine göre denetle. Hatalı isteği SQL hatasına bırakmadan reddet.

### O2. Otomatik seri, aynı istekteki açık seri numarasını tüketebilir

**Kanıt:** `YenileriHazirla`:

```csharp
var seri = y.SeriNo ?? seriler.Sonraki();
if (!seriler.Kullan(seri))
    throw new CakismaHatasi(...);
```

**Senaryo:** Kart serileri boş. Birinci evrakta seri belirtilmemiş, ikinci evrakın serisi `1`. İlk evrak otomatik `1` alır. İkinci evrak reddedilir. Satırların sırası değiştirilirse aynı istek kabul edilir.

**Öneri:** Önce bütün açık seri numaralarını doğrulayıp ayır. Ardından otomatik numaraları üret.

### O3. Kart numarası ve mükerrerlik denetimi SQL karşılaştırmasıyla farklı sonuç verebilir

**Kanıt:**

```csharp
y.No.ToUpperInvariant()
```

```csharp
new(sirali, StringComparer.OrdinalIgnoreCase)
```

Veritabanındaki mükerrerlik denetimi ise:

```sql
CEKNO = @no
```

**Senaryo:** Türkçe büyük/küçük harf karşılaştırması kullanan bir veritabanında `I`, `İ`, `i`, `ı` içeren numaralar .NET ve SQL tarafından farklı değerlendirilebilir. Bir istekte SQL'in aynı kabul edeceği iki yeni numara kabul edilebilir veya farklı numaralar gereksiz yere reddedilebilir.

Gerçek veritabanı kolasyonu belirtilmemiştir.

**Öneri:** Aynı istek içindeki numara karşılaştırmasını ilgili SQL kolonunun karşılaştırma kurallarıyla uyumlu hale getir. Özellikle açık `SeriNo` ve `CEKNO` için Türkçe harf vakalarını doğrula.

### O4. Silmede artan kart kilit sırası garanti edilmiyor

**Kanıt:** Eklemede:

```csharp
foreach (var k in secilen.Order())
    kartlar[k] = await EvrakiKilitle(...);
```

Silmede:

```sql
SELECT k.CekKart_ID
FROM CEKKART k WITH (UPDLOCK, HOLDLOCK)
WHERE k.CekKart_ID IN (...)
ORDER BY k.CekKart_ID
```

`ORDER BY` sonuç sırasını belirler. Fiziksel kilit edinme sırasını tek başına garanti etmez.

**Senaryo:** Ekleme 10 ve 20 numaralı kartları sırayla kilitlerken silme sorgusunun yürütme planı önce 20'yi ardından 10'u kilitlerse karşılıklı bekleme oluşabilir.

**Öneri:** Silmede kart kimliklerini belirle, ardından eklemedeki gibi artan kimlikle tek tek kilitle. Başlık ve detay bağlantılarını kilitlerden sonra yeniden doğrula.

### O5. TL kayıtları gereksiz yere reddedilebilir

**Kanıt:** `EvrakiKilitle`:

```sql
CASE WHEN ISLEMKURU IS NULL AND CARIKURU IS NULL
     THEN 1 ELSE 0 END AS Kursuz
```

`Sil`:

```sql
n.ISLEMKURU IS NULL AND n.CARIKURU IS NULL
```

**Senaryo:** ERP'nin başka bir sürümünde TL evrakın kuru `1` olarak saklanıyorsa, bütün parasal alanlar tutarlı olmasına rağmen seçim ve silme reddedilir.

Verilen metinde böyle kayıtların bulunduğuna dair kanıt yoktur.

**Öneri:** TL kayıtlarında kur alanlarının gerçek değer dağılımını doğrula. ERP'nin geçerli kabul ettiği kanıtlanırsa parasal alanların eşitliğiyle birlikte `1` değerini de destekle.

---

## Diğer denetim başlıkları

| Başlık | Sonuç |
|---|---|
| Reçeteye göre eksik kolon veya işlem adımı | **Bulgu yok.** Belgelenmiş bilinçli farklar dışında gösterilen akış uyumlu. Ham ERP izi verilmediği için kolonların tamamı bağımsız karşılaştırılamıyor. |
| Şema bekçisine bildirilmeyen tablo | **Bulgu yok.** Verilen baskın trigger tanımlarındaki doğrudan tablo bağımlılıkları bildirilmiş görünüyor. |
| Çok satırlı bordro detayı silme | **Bulgu yok.** `TGR_CekBordroDT_InsteadOf_Delete` cursor ile detayları tek tek siliyor. `After_Delete` içindeki tek satır varsayımı bu yolda korunuyor. |
| Çok satırlı detay ekleme | **Bulgu yok.** API her detay için ayrı `INSERT` çalıştırıyor. |
| API'nin kendi içinde aynı mevcut evrakın eşzamanlı seçimi | **Bulgu yok.** `UPDLOCK, HOLDLOCK` ve kilit altında durum kontrolü uygun. Transaction sınırının belirtildiği şekilde çalıştığı varsayılmıştır. |
| Bordro ve kart seri kilitleri | **Bulgu yok.** API içinde işlem koduna göre kilit alınmış. `b.Kilit` uygulaması ve ERP'nin aynı kilide katılımı doğrulanamıyor. |
| Yetki eşlemesi | **Bulgu yok.** Uçlardaki yetki kodları reçeteyle uyumlu. Banka tarafından dolaylı silme riski Y6'da. |
| SQL Server 2014 | **Bulgu yok.** Gösterilen sorgularda uyumsuz bir SQL sözdizimi görülmedi. |
| Banka açıklaması güncellemesinin toplamı ikinci kez artırması | **Bulgu yok.** Standart tahsil/ödeme satırında eski ve yeni parasal değerler aynı olduğundan banka trigger'ındaki fark sıfırdır. |

### Şema denetiminin sınırı

`SP$GetLastSeriNo`, `SP$SeriNoArttir`, `SP$BakimTaksitToplamlariWithID` gövdeleri ve `TGR_BANKAISLEM_After_Delete` sürüm B verilmemiştir. Bunların dolaylı tablo bağımlılıkları hakkında eksiksizlik hükmü verilemez.

### Belgelenmiş çek ödeme hatası

`TGR_CEKBORDRO_After_Insert` ödeme dalındaki `DOVIZALACAK/TLALACAK = @insertedDovizBorc` hatası doğrulanıyor. API reçeteye uygun olarak hatayı devralıyor. Banka kartı toplamı `ALACAK` üzerinden işlendiğinden bu hata tek başına banka kartı toplamını bozmuyor. TL alanlarını kullanan raporlarda ödeme eksik görünür. Daha önce belgelenmiş olduğundan yeni bulgu sayısına eklemedim.

**Denetim kararı:** K1–K3 kapatılmadan ve Y6 banka modülü tarafında doğrulanmadan silme uçlarının genel kullanıma açılmasını önermiyorum. Geçen eşitlik testi, verilen senaryolardaki ERP uyumunu destekliyor. Eksik hareket geçmişi, beklenmeyen bağlı kayıtlar ve eşzamanlı yazma senaryolarının güvenliğini kanıtlamıyor.