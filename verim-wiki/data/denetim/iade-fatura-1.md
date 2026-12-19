# Bağımsız denetim sonucu

**2 kritik, 9 yüksek, 5 orta önem düzeyinde bulgu tespit ettim.**

Denetim yalnız verilen reçete, C# kodu ve trigger tanımları üzerinden yapıldı. Eşitlik testinin geçtiğini kabul ediyorum. Aşağıdaki bulgular arasında test edilen işlemlerle aynı sonucu üreten çekirdek ERP hataları da bulunuyor.

## K — Kritik

### K1. Başka faturaya ait irsaliye silinebilir

**Kanıt**

`Sil()` yalnız işlem öncesinde satırsız irsaliye bulunup bulunmadığını denetliyor.

```sql
SELECT COUNT(*) FROM IRSALIYE i WITH (UPDLOCK, HOLDLOCK)
WHERE NOT EXISTS (
    SELECT 1 FROM FATURADT f WHERE f.Irsaliye_FID = i.Irsaliye_ID
)
```

`TGR_Fatura_InsteadOf_Delete` önce fatura satırlarını siliyor. Ardından `TGR_Fatura_After_Delete` bütün satırsız irsaliyeleri siliyor.

```sql
DELETE FROM IRSALIYE
WHERE NOT EXISTS (
    SELECT 1 FROM FATURADT
    WHERE FATURADT.Irsaliye_FID = IRSALIYE.Irsaliye_ID
)
```

`Kilitle()` içerisinde `FATURADT.Irsaliye_FID` okunmuyor.

**Senaryo**

A faturasının bir satırı, hatalı veya yerel bir bağlantı nedeniyle B faturasına ait irsaliyenin tek satırıdır. `IS_IRSALIYEDEN = 0` durumundadır. Başlangıçta satırsız irsaliye bulunmaz. A silinince B'nin irsaliyesi satırsız kalır ve trigger tarafından silinir. B başka depoda, onaylı veya e-belgeye bağlı olabilir.

Bu bağlantı biçiminin mevcut müşterilerde bulunduğu verilen metinden doğrulanamıyor.

**Öneri**

Silmeden önce etkilenecek `Irsaliye_FID` değerlerini kilitleyip irsaliye sahipliğini doğrula. İşlem sonucunda satırsız kalacak irsaliyelerin yalnız hedef faturanın otomatik irsaliyeleri olduğunu kanıtlayamıyorsan 409 döndür.

### K2. Konsinye bağlantısı üzerinden korunan başka bir belgenin satırı değişebilir

**Kanıt**

`DtSatir` içerisinde `KonsinyeFaturaDT_FID` bulunmuyor. PUT ve DELETE bu bağlantıyı denetlemiyor.

Hem `TGR_FaturaDT_After_Update` hem `TGR_FaturaDT_After_Delete` bağlantılı başka bir satırı güncelliyor.

```sql
UPDATE FATURADT
SET GIRENMIKTAR =
    (@KonsinyeFaturaDT_MIKTARI * @KonsinyeFaturaDT_REFCARP)
    - @toplamMiktar,
    KRS_KONSINYE = @toplamMiktar
WHERE FaturaDT_ID = @Inserted_KonsinyeFaturaDT_FID
```

Diğer dalda `CIKANMIKTAR` değiştiriliyor.

**Senaryo**

Düzenlenmesine izin verilen bir iade satırının konsinye bağlantısı başka bir belgeye işaret ediyorsa miktar değişikliği o belgenin stok hareketini de değiştirir. Bağlantılı belgenin depo yetkisi, onayı, e-belge durumu ve stok kilitleri denetlenmez.

İade satırlarında böyle bir bağlantının gerçekten kullanıldığı gösterilmemiştir. Trigger bu yolu teknik olarak mümkün kılıyor.

**Öneri**

PUT ve DELETE sırasında `KonsinyeFaturaDT_FID` dolu satırları 409 ile reddet. Ters yöndeki konsinye referanslarını da denetle.

---

## Y — Yüksek

### Y1. E-belgeye ait vergi satırları başlık korumasını aşarak silinebilir

**Kanıt**

`Kilitle()` e-belgeyi yalnız üç başlık alanından belirliyor.

```sql
ISNULL(EFaturaDurumu, '') <> ''
OR ISNULL(EFaturaNO, '') <> ''
OR ISNULL(UUID, '') <> ''
```

`TGR_FaturaDT_InsteadOf_Delete` doğrudan şu işlemi gerçekleştiriyor.

```sql
DELETE FROM EFATURAVERGI WHERE FaturaDT_FID = @xID;
```

**Senaryo**

Başlıktaki üç alanı boş, fakat `EFATURAVERGI` kaydı bulunan bir faturanın silinmesi vergi kayıtlarını da kaldırır. PUT ise fiyat ve KDV değiştirirken bu kayıtları yeniden hesaplamaz.

`EFATURAVERGI` varlığının tek başına gönderilmiş e-belge anlamına geldiği kanıtlanmış değildir. Ancak mevcut korumanın kapsamadığı bir bağımlılık olduğu açıktır.

**Öneri**

`EFATURAVERGI` bağlantısını kilit altında denetle. Bu kayıtların hangi aşamada oluştuğu doğrulanana kadar bağlantılı faturaların PUT ve DELETE işlemlerini reddet.

### Y2. İrsaliyenin kendi onayı ve depo yetkisi korunmuyor

**Kanıt**

`Kilitle()` yalnız `FATURA.ONAY` ve fatura ile satır depolarını denetliyor.

`TGR_Fatura_After_Update` otomatik irsaliyeye şu değerleri aktarıyor.

```sql
IRS.ONAY = INS.ONAY,
IRS.Depolar_FID = INS.Depolar_FID
```

İrsaliyenin mevcut `ONAY` ve `Depolar_FID` değerleri API tarafından okunmuyor.

**Senaryo**

Fatura başlığı onaysız, bağlı otomatik irsaliye onaylıysa PUT sırasında irsaliyenin onayı boşaltılabilir. Başlık ve irsaliye depolarının ayrıştığı durumda kullanıcının yetki alanı dışındaki irsaliye de değiştirilebilir.

**Öneri**

Bağlı `IRSALIYE` kayıtlarını kilitle. Onay, depo yetkisi ve otomatik irsaliye sahipliğini PUT ve DELETE öncesinde denetle.

### Y3. Masraf bağlantılı stok satırı düzenlenebiliyor

**Kanıt**

PUT denetiminde `MASRAF`, `OTVTUTARI`, `TEVKIFAT_KDVSI` ve `EkVergiler` kontrol ediliyor. `IndMasHiz_FID` ve `BAGLIMASRAF` okunmuyor.

`TGR_FaturaDT_After_Update` satır türüne bakmadan şu koşulla çalışıyor.

```sql
IF (@deleted_IndMasHiz_FID is not null)
```

Satış iadesinde `INDMASHIZ.BORC`, alış iadesinde `INDMASHIZ.ALACAK` değiştiriliyor.

**Senaryo**

`TURU = 'Stok'`, `MASRAF = 0`, fakat `IndMasHiz_FID` dolu bir satır PUT denetiminden geçebilir. Birim fiyat değişince `STOKDOVIZEDERI` üzerinden hizmet/masraf kartının toplamı da değişir.

**Öneri**

`IndMasHiz_FID` ve `BAGLIMASRAF` değerlerini `DtSatir` sorgusuna ekle. Desteklenmeyen bağlantıları PUT öncesinde reddet. `BAGLIMASRAF` alanının gerçek boş değerini veriden doğrula.

### Y4. Satır değişmeden PUT yapılması cari bakiyesini değiştirebilir

**Kanıt**

POST hesaplaması:

```csharp
var araToplam = satirlar.Sum(s => s.Tutar);
```

PUT hesaplaması:

```csharp
var araToplam = R2(hesap.Sum(U));
```

`UPDATE FATURA` her durumda çalışıyor. `Degisti()` yalnız satır güncellemesini engelliyor.

**Senaryo**

KDV hariç satış iadesinde iki satırın da miktarı 1, fiyatı 0,05 TL, indirimi %10 ve KDV'si sıfır olsun.

| Hesap | POST | Değişiklik içermeyen PUT |
|---|---:|---:|
| Birinci satır | 0,05 | 0,05 |
| İkinci satır | 0,05 | 0,05 |
| Başlık ara toplamı | 0,10 | 0,09 |

PUT sırasında hiçbir satır değişmez. Başlık ve cari alacağı 0,01 TL azalır.

Bu sonuç verilen C# hesaplarından doğrudan çıkarılabiliyor.

**Öneri**

Hiçbir satır değişmemişse başlık güncellemesini atla. Bu örneği iade eşitlik vakasına ekle. Gerçek değişiklik içeren PUT işlemlerindeki ERP yuvarlama davranışını ayrıca koru.

### Y5. İade silinince stok kartının iki miktar toplamı geri alınmıyor

**Kanıt**

`TGR_FaturaDT_After_Insert`:

```sql
GirenMiktarToplam =
    COALESCE(GirenMiktarToplam, 0) + coalesce(@insertedGirenMiktar, 0),
CikanMiktarToplam =
    COALESCE(CikanMiktarToplam, 0) + coalesce(@insertedCikanMiktar, 0)
```

`TGR_FaturaDT_After_Update` farkları işliyor. `TGR_FaturaDT_After_Delete` içinde bu iki kolon için karşılık gelen azaltma bulunmuyor.

**Senaryo**

10 adet satış iadesi eklenip silindiğinde `GIREN` eski değerine döner. Gösterilen trigger zincirinde `GirenMiktarToplam` için 10 adetlik artış geri alınmaz. Alış iadesinde aynı sorun `CikanMiktarToplam` için geçerlidir.

Başka bir `STOKKART` trigger'ının bunu telafi edip etmediği bilinmiyor.

**Öneri**

Ekleme → düzenleme → silme çevriminde bu iki kolonu başlangıç değerleriyle karşılaştır. Telafi bulunmazsa çekirdek ERP toplam hatası olarak kaydet ve bu kolonları güvenilir toplam kabul etme.

### Y6. Alış iadesi, daha önceki satış iadelerini `AlisMiktari` içine taşıyabilir

**Kanıt**

Stok trigger'larında kullanılan kalıp:

```sql
AlisMiktari = CASE
    WHEN (@Inserted_ISLEMKODU <> 'FT_SatisIade')
    THEN coalesce(GIREN, 0) + coalesce(@insertedGirenMiktar, 0)
    ELSE AlisMiktari
END
```

Benzer hesap UPDATE ve DELETE trigger'larında da bulunuyor.

**Senaryo**

1. Başlangıçta `GIREN = 100`, `AlisMiktari = 100`.
2. 10 adet satış iadesi girilir. `GIREN = 110`, `AlisMiktari = 100`.
3. 5 adet alış iadesi girilir. Giren miktarı sıfır olduğu halde `AlisMiktari = 110` hesaplanır.

Satış iadesinin dışında tutulduğu miktar, sonraki çıkış işlemiyle alış miktarına aktarılır.

**Öneri**

Bu işlem sırasını bağımsız stok kontrol vakasına ekle. Başka bir mekanizmanın düzeltmediği doğrulanırsa `AlisMiktari` kullanımını sınırlandır ve çekirdek trigger hatası olarak belgele.

### Y7. Şema bekçisine bildirilmeyen doğrudan tablo bağımlılıkları bulunuyor

**Kanıt**

`SemaBagimliliklariniBildir()` ile verilen trigger tanımlarının karşılaştırması:

| İşlem | Bildirilmeyen tablo | Kaynak |
|---|---|---|
| Düzenle, Sil | `ALTSTOK` | `TGR_FaturaDT_After_Update`, `TGR_FaturaDT_InsteadOf_Delete` |
| Düzenle, Sil | `DEGISENSATIR` | `FaturaDTAfterUpdate`, `FaturaDTAfterDelete` |
| Sil | `MUHHAREKET` | `TGR_Fatura_After_Delete`, `TGR_FaturaDT_InsteadOf_Delete` |
| Sil | `STOKFISI` | `TGR_Fatura_InsteadOf_Delete`, `TGR_FaturaDT_InsteadOf_Delete`, `__J_FATURA_DELETE` |
| Sil | `SPSEVKIYAT` | `TGR_Fatura_InsteadOf_Delete` |
| Sil | `PUANHAREKET` | Aynı trigger |
| Sil | `IHRACATEVRAK` | Aynı trigger |
| Sil | `IHRACATSTOK` | Başlık ve satır silme trigger'ları |
| Sil | `FATURASTOKDETAY` | `TGR_FaturaDT_InsteadOf_Delete` |
| Sil | `EFATURAVERGI` | Aynı trigger |
| Sil | `SIPARISTAKIMDT` | `__J_FATURADT_DELETE` |
| Sil | `BIRIMTANIMDT` | Aynı trigger |
| Sil | `__REZERVSTOK` | Aynı trigger |
| Sil | `__TABLOSEVKBARKOD` | Aynı trigger |
| Sil | `LOKASYON` | Aynı trigger, müstahsil dalı |

`LOKASYON` dalına desteklenen dört fatura türünün normal kayıtlarıyla ulaşılması beklenmez. Bazı diğer bağımlılıklar da koşulludur.

Ayrıca aşağıdaki fonksiyon ve prosedürler ilgili işlem kayıtlarında eksik:

- `FN$SonSatisFiyati`
- `FN$SonAlisMaliyeti`
- `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore`
- Düzenleme kaydında `SP$SiparisDurumuAyarla_SiparisSatirinaGore`

Ekleme trigger'ındaki `SP$FindnonNumericPartOfSeriNo` ve `SP$GetLastSeriNo` da bildirilmemiş. API `YeniIrsaliyeNO` gönderdiği için normal ekleme yolunda bu dala girilmiyor.

**Senaryo**

Örneğin müşteri sürümünde `EFATURAVERGI` veya `__TABLOSEVKBARKOD` şeması değiştiğinde mevcut bildirim listesi bu nesneyi kapsamaz. Silme işlemi trigger çalışıncaya kadar uyumsuzlukla karşılaşmayabilir.

**Öneri**

Tablo ve çalıştırılabilir nesne bağımlılıklarını işlem bazında tamamla. Yerel trigger bağımlılıklarını trigger'ın bulunduğu müşteri sürümüne göre etkinleştir. Aksi halde yerel nesnesi olmayan meşru kurulumlar gereksiz reddedilebilir.

### Y8. Kasa bağlantısının bulunmadığı işlem sonuna kadar garanti edilmiyor

**Kanıt**

```sql
CASE WHEN EXISTS (
    SELECT 1 FROM KASAISLEM k
    WHERE k.Fatura_FID = FATURA.Fatura_ID
) THEN 1 ELSE 0 END AS KasaBagi
```

`UPDLOCK, HOLDLOCK` yalnız dış sorgudaki `FATURA` için belirtilmiş. `KASAISLEM` sorgusunda açık bir aralık kilidi bulunmuyor.

**Senaryo**

Fatura işlemi kasa bağlantısı olmadığını okuduktan sonra başka bir işlem aynı faturaya kasa hareketi ekleyebilirse PUT eski kapatma tutarını geçersiz bırakabilir. DELETE ise bağlantısız kasa hareketi bırakabilir.

Kasa ucunun uygulaması, yabancı anahtarlar ve transaction izolasyonu verilmediği için bu yarışın fiilen gerçekleşebildiği kesinleştirilemiyor.

**Öneri**

Fatura ve kasa uçlarında ortak bir bağlantı kilitleme protokolü kullan. `KASAISLEM.Fatura_FID` aramasını uygun indeks üzerinden işlem sonuna kadar koru. Kasa ucunun kilit sırasıyla birlikte doğrula.

### Y9. Siparişli fatura silinirken yerel rezerv toplamları sessizce atlanabilir

**Kanıt**

`Sil()` siparişli faturaları kabul ediyor. `__J_FATURADT_DELETE` içinde:

```sql
update __REZERVSTOK with (readpast)
set StokSevkMiktari = ...,
    SevkEdilenMiktar = ...
where SiparisDT_FID = @siparisDt_FID
```

Benzer şekilde takım satırlarında da `READPAST` kullanılıyor. API `__REZERVSTOK` kayıtlarını kilitlemiyor ve sonrasında doğrulamıyor.

**Senaryo**

Sipariş veya sevkiyat işlemi ilgili rezerv satırında satır düzeyinde uyumsuz kilit tutuyorsa trigger bu satırı atlayabilir. Fatura silinir, çekirdek sipariş karşılaması geri alınır, yerel rezerv miktarı eski değerinde kalabilir.

İade POST'unda sipariş bağı engellenmiştir. Mevcut sipariş bağlantılı iadelerin DELETE işleminde aynı engel bulunmuyor.

**Öneri**

Yerel trigger bulunan kurulumlarda ilgili rezerv kayıtlarını önceden belirleyip kilitle. Doğrulanmamış sipariş bağlantılı iadeleri DELETE sırasında reddet. Rezerv değişimini silme eşitlik kapsamına ekle.

---

## O — Orta

### O1. Alış iadesinde sıfır tutarlı satırın kâr oranı POST ve PUT arasında farklı

**Kanıt**

POST:

```csharp
public decimal KarOrani => Tutar == 0 ? 0 : ...
```

PUT:

```csharp
karOrani = tur.Giris || s.Tutar == 0
    ? (decimal?)null : ...
```

`Fiyat()` sıfır fiyatı, `Oran()` ise %100 indirimi kabul ediyor.

**Senaryo**

Sıfır bedelli alış iadesi eklendiğinde `SATIRKARORANI = 0` yazılır. Miktarı düzenlendiğinde aynı ekonomik durumda `NULL` yazılır.

**Öneri**

Sıfır fiyatlı ve %100 indirimli alış iadesini ERP'de ayrı ayrı izle. POST ve PUT değerlerini gözlenen davranışa göre sabitle. Reçetedeki 100 oranının sıfır tutara uygulanacağı kanıtlanmamıştır.

### O2. Alış iadesi düzenlemesinde eski maliyet sıfır varsayımı korunmuyor

**Kanıt**

POST alış iadesinde maliyet okumuyor. PUT ise çıkış türlerinin tamamında eski maliyeti kullanıyor.

```csharp
tMaliyet = tur.Giris
    ? aMaliyet
    : (e.BirimMaliyet ?? 0) * s.AnaMiktar
```

Başlık maliyeti de eski `BirimMaliyet` üzerinden hesaplanıyor.

**Senaryo**

Başka ERP sürümünden veya yerel yazılımdan gelen bir alış iadesinin `BIRIMMALIYET` değeri 20 ise miktar 3'e çıkarıldığında toplam maliyet 60 olur. Reçetede tanımlanan sıfır maliyet ve %100 kâr kalıbı korunmaz.

**Öneri**

Alış iadesi PUT işleminde önceden kayıtlı maliyetlerin reçete kalıbına uygunluğunu doğrula. Uyumsuz kayıtların ERP düzenleme davranışı belirlenene kadar işlemi reddet.

### O3. Ana miktarın `DECIMAL(18,6)` üst sınırı denetlenmiyor

**Kanıt**

```csharp
if (s.AnaMiktar <= 0 ||
    decimal.Round(s.AnaMiktar, 6) != s.AnaMiktar)
```

Trigger değişkenleri:

```sql
@insertedGirenMiktar DECIMAL(18,6),
@insertedCikanMiktar DECIMAL(18,6)
```

**Senaryo**

Miktar 100.000.000, birim çarpanı 10.000, fiyat 1 olduğunda ana miktar 1.000.000.000.000 olur. Mevcut miktar ve parasal sınırlar geçilir. Bu sayı `DECIMAL(18,6)` değişkenine sığmaz.

Böyle bir birim çarpanının mevcut veride bulunduğu gösterilmemiştir.

**Öneri**

POST ve PUT sırasında ana miktar için `1_000_000_000_000m` üst sınırını denetle. Başlık referans miktarı toplamında da gerçek kolon kapasitesini kontrol et.

### O4. Meşru satış iadesi düzenlemesi eski maliyet nedeniyle reddedilebilir

**Kanıt**

PUT işleminde bütün türler için:

```csharp
(e.DvzBirimMaliyet ?? 0) * s.AnaMiktar
    >= 100_000_000_000m
```

Satış iadesinin yeni maliyeti ise yeni satır tutarından hesaplanıyor.

**Senaryo**

Eski birim maliyeti 1.000.000 TL olan satış iadesinin yeni miktarı 200.000, yeni fiyatı 1 TL olarak gönderilsin. Yeni tutar 200.000 TL olmasına rağmen eski maliyetle yapılan kontrol 200 milyar TL bulur ve isteği reddeder.

**Öneri**

Eski maliyetle çarpma kontrolünü yalnız eski birim maliyetini gerçekten kullanan türlerde çalıştır. Satış iadesinde yeni hesaplanan maliyeti denetle.

### O5. Yerel stok fişi silme döngüsü eşzamanlılıkta ilerleyemeyebilir

**Kanıt**

`__J_FATURA_DELETE`:

```sql
while((select Count(*) from STOKFISI with(nolock)
       where Fatura_FID = @fatura_ID)>0)
BEGIN
    delete STOKFISI with (readpast)
    where Fatura_FID = @fatura_ID
END
```

**Senaryo**

Başka işlem bağlı stok fişini satır düzeyinde kilitlediğinde `NOLOCK` sayımı kaydı görmeye devam edebilir. `READPAST` silmesi aynı kaydı atlayabilir. Kilit kalkana veya komut zaman aşımına uğrayana kadar döngü ilerlemeyebilir.

**Öneri**

Yerel trigger bulunan kurulumlarda silme öncesinde bağlı `STOKFISI` kayıtlarını kilitle. Bu bağlantının desteklenmediği durumlarda 409 döndür.

---

## Bulgu çıkmayan ve kanıtı sınırlı alanlar

| Denetim | Sonuç |
|---|---|
| İade türlerinin `ISLEMKODU`, `ISLEMTIPI`, `GC_Tipi` eşlemesi | Reçeteyle uyumlu. |
| Cari borç/alacak yönü | İki iade türünde de uyumlu. |
| Otomatik irsaliye işlem kodları | Trigger ve reçete uyumlu. |
| Normal, pozitif tutarlı iade POST maliyetleri | Verilen reçeteyle uyumlu. |
| İade POST kapatma, dip iskonto ve sipariş reddi | Uygulanmış. |
| Alış iadesi stok kontrolü | K12 kararına uygun. |
| Tür bazlı ekleme, değiştirme ve silme yetkileri | Kod üretimi reçeteyle uyumlu. |
| Başlık e-belge ve onay koruması | Reçetede belirtilen dört alan için uygulanmış. |
| `Fatura_UUID` ve `UUID` ayrımı | Hata kanıtı yok. API her faturaya `Fatura_UUID` üretiyor. Bu alanın doğrudan engel yapılması meşru faturaları reddeder. |
| SQL Server 2014 uyumu | Verilen SQL ifadelerinde açık sürüm uyumsuzluğu bulmadım. |
| Temel kilit sırası | Gösterilen kodda cari → sıralı stok → sipariş → belge yaklaşımı tutarlı. Kasa ve sipariş uçlarının kaynakları olmadan karşılıklı kilit sırası tamamen doğrulanamaz. |

`EFaturaDurumu` ve `ONAY` alanlarının gerçek değer dağılımları verilmediğinden taslak, reddedilmiş veya onay bekleyen belgelerin gereksiz engellendiği sonucuna varılamaz.

## Nihai değerlendirme

**İade POST işleminin temel reçete uyumunda engelleyici bir fark bulmadım. PUT ve DELETE için denetim kapanmamalı.**

Öncelikle K1, K2, Y1–Y4 ve Y7 kapatılmalı. Y5 ve Y6 çekirdek ERP kaynaklı toplam riskleri olarak ayrıca doğrulanmalı. ERP = API = Günlük eşitliği, üç tarafın aynı çekirdek trigger hatasını üretmesi ihtimalini dışlamıyor.