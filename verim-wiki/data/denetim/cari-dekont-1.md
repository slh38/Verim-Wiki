# Bağımsız denetim — CariDekontYazma

**Sonuç: 4 yüksek, 4 orta önem düzeyinde bulgu.** Verilen metinden doğrudan kanıtlanabilen kritik (K) bulgu yok. Eşitlik testi izlenen işlemleri doğruluyor. Aşağıdaki bulguların bir kısmı mevcut kayıtların farklı biçimleri ve eşzamanlı işlemlerle ilgili.

## Y1 — Vade farkının ters bağlantısı korunmuyor

**Kanıt:** `Bagsiz` içinde yalnız şu kontrol var.

```sql
AND n.VFDekontisl_FID IS NULL
```

Başka bir `DEKONTISL` satırının hedef dekonta referans verip vermediği sorgulanmıyor. `After_Delete` da bu bağlantıyı temizlemiyor.

**Senaryo:** 101 numaralı dekontun `VFDekontisl_FID` değeri NULL, 202 numaralı hareketin `VFDekontisl_FID` değeri 101 olsun. Diğer kontroller geçerse 101 düzenlenebilir veya silinebilir. Bu alan vade farkı hareketinin kaynak dekontunu gösteriyorsa silmede yetim kayıt, düzenlemede eski tutara dayanan vade farkı kalabilir. Bağlantının yönü verilen tanımlardan kesinleşmiyor.

**Öneri:** Alanın bağlantı anlamını doğrulayıp `Bagsiz` içine ters kontrol ekleyin.

```sql
AND NOT EXISTS (
    SELECT 1 FROM DEKONTISL v
    WHERE v.VFDekontisl_FID = n.DekontIsl_ID
)
```

## Y2 — Bağlantı denetimi ile yazma arasında yarış var

**Kanıt:** Kod bunu açıkça belirtiyor.

```csharp
// Ters bağ sorguları kilitsiz
```

`BAGLIPROJEDT`, `BAGLIPROJE`, `KASAISLEM`, `BANKAISLEM`, `BAKIMONARIM`, `FASONDT` sorgularında işlem sonuna kadar yeni bağlantı kurulmasını engelleyen bir aralık kilidi görünmüyor.

**Senaryo:**

1. API dekontun bağsız olduğunu doğrular.
2. Başka bir işlem aynı dekonta `BAGLIPROJEDT` kaydı ekleyip tamamlar.
3. API dekontu siler.
4. `After_Delete` cari toplamını düşürür fakat proje dağılımını silmez.

Düzenlemede ise `After_Update` yeni eklenen proje dağılımını API'nin kapsamı dışında değiştirebilir. Bu yarışın gerçekleşmesi işlem izolasyonuna, indekslere ve diğer yazıcının kilit davranışına bağlıdır.

**Öneri:** Ters bağlantı kolonlarına uygun indekslerle birlikte `HOLDLOCK` veya eşdeğer seri hale getirilebilir denetim uygulayın. Bağlantı oluşturan yazıcıların da kaynak dekontun varlığını aynı kilit protokolüyle doğrulamasını sağlayın.

## Y3 — Virman silmede yeni eklenen fiş satırı korunmuyor

**Kanıt:**

```sql
FROM DEKONTISL n WITH (UPDLOCK)
WHERE n.DekontFisi_FID = @id
```

Başlıkta `UPDLOCK, HOLDLOCK` var. Satır kümesinde yalnız `UPDLOCK` var. İki satır doğrulandıktan sonra sadece belleğe alınan ID'ler siliniyor.

**Senaryo:** İki satırlı fiş doğrulandıktan sonra başka bir işlem aynı fişe üçüncü satırı ekler. API ilk iki satırı ve başlığı siler. Engelleyici bir yabancı anahtar veya başka bir kilit mekanizması yoksa üçüncü hareket başlıksız kalır ve cari toplamındaki etkisi devam eder. Yabancı anahtar varsa başlık silme işlemi hata verebilir.

**Öneri:** `DekontFisi_FID` üzerinden yapılan son satır sorgusunda `UPDLOCK, HOLDLOCK` kullanın. Bu kolonun uygun indeksini doğrulayın. Başlığı silmeden önce kalan satır bulunmadığını da denetleyin.

## Y4 — Virman silmede kilitlenen cari kümesi yeniden doğrulanmıyor

**Kanıt:** `VirmanSil` önce kilitsiz satır listesinden carileri çıkarıyor.

```csharp
.Select(x => x.CariId).OfType<int>().Distinct().Order()
```

Sonraki kilitli okumada yalnız şu denetim yapılıyor.

```csharp
s.Any(x => x.Uygun != 1 || x.CariId is null)
```

Tekil dekontta bulunan `s.CariId != bag.CariId` karşılaştırmasının virman karşılığı yok.

**Senaryo:** İlk okumada cariler 10 ve 20 olsun. Eşzamanlı işlem ikinci satırı 30 numaralı cariye taşır. API 10 ve 20'yi kilitler, son okumada 10 ve 30'u görür ve silebilir. 30 için `CariyiKilitle` çalışmamıştır. Dolayısıyla kartın TL ve mevcut olduğu doğrulanmaz. Silme trigger'ı 30'u güncellerken artan ID kilit sırası da bozulabilir.

**Öneri:** İlk okumadaki `(DekontIsl_ID, CariKart_FID)` çiftlerini saklayın. Kilitli okumayla birebir karşılaştırın. Değişiklik varsa işlemi geri alın.

## O1 — Virman başlık toplamı ve farklı cari koşulu doğrulanmıyor

**Kanıt:** `FisBasligi` yalnız üç alan içeriyor.

```csharp
private sealed record FisBasligi(
    string? Seri, string? IslemKodu, string? ParaBirimi);
```

Tutar karşılaştırması yalnız satırlar arasında.

```csharp
borc[0].Borc != alacak[0].Alacak
```

Eklemede bulunan `i.BorcluCariId == i.AlacakliCariId` kontrolü silmede yok.

**Senaryo:** Başlığı 500 TL, borç ve alacak satırları 100 TL olan bir fiş kabul edilir. Aynı cariye yazılmış iki karşılıklı satır da kabul edilir. Böylece oluşturma kurallarının dışında kalan bir fiş silinebilir. Başlık uyuşmazlığı tek başına cari toplamının yanlış düşüleceğini kanıtlamaz. Trigger satır tutarlarını kullanıyor.

**Öneri:** Başlığın `BORC` ve `ALACAK` kolonlarını okuyun. Başlık ve satır tutarlarının eşitliğini, iki carinin farklı olduğunu doğrulayın.

## O2 — Vade farkı bilgisi bulunan satırın korunması eksik olabilir

**Kanıt:** `After_Delete` arşivinde şu kolonlar mevcut.

```sql
VADESI, FaizTarihi, VadeUygula,
VFDekontisl_FID, VadeFarki
```

`Bagsiz` bunlardan yalnız `VFDekontisl_FID` alanını denetliyor. `DekontDuzenle` yalnız tutar üçlülerini, fiş bağlantısını ve dönemi yazıyor.

**Senaryo:** `VFDekontisl_FID` NULL, `VadeFarki` dolu ve diğer kontrolleri geçen bir dekontun tutarı değiştirilir. `VadeFarki` işlem tutarından türetilmiş parasal bir değerse eski değer kalabilir. Verilen trigger bunu yeniden hesaplamıyor. Kolonun gerçek anlamı metinden doğrulanamıyor.

**Öneri:** `VadeFarki`, `FaizTarihi` ve `VadeUygula` alanlarının aktif vade farkı işlemini hangi değerlerle gösterdiğini doğrulayın. Yalnız aktif bağlantıyı gösteren kombinasyonları reddedin.

## O3 — NULL döviz bilgisi iki farklı kuralla değerlendiriliyor

**Kanıt:** Cari kart kontrolünde NULL, TL kabul ediliyor.

```csharp
k.Value.Doviz?.TrimEnd() ?? "TL"
```

Hareket kontrolünde ise açıkça TL aranıyor.

```sql
n.PARABIRIMI = 'TL' AND n.CARIDOVIZI = 'TL'
```

**Senaryo:** TL çalışan eski bir cari hareketinde `CARIDOVIZI` NULL, `PARABIRIMI = 'TL'`, kurlar boş ve tutar üçlüleri eşit olsun. Kart kontrolü geçer, hareket kontrolü reddeder. Böyle bir eski kayıt biçiminin müşterilerde bulunduğu verilen metinden doğrulanamıyor.

**Öneri:** Eski ERP kayıtlarında NULL değerinin TL anlamına gelip gelmediğini doğrulayın. Doğrulanırsa ilgili hareket kontrolünü `ISNULL(n.CARIDOVIZI, 'TL') = 'TL'` biçiminde uyarlayın.

## O4 — Kapsam dışı büyük fişler reddedilmeden önce bütün carileri kilitleniyor

**Kanıt:** `VirmanSil` satır sayısını ve fiş türünü denetlemeden önce bütün farklı cariler için `CariyiKilitle` çağırıyor.

```csharp
foreach (var c in ...Distinct().Order())
    await CariyiKilitle(b, c, ...);
```

`s.Count != 2` kontrolü bundan sonra geliyor. Reçetede 8.461 satırlı gerçek bir fiş bulunduğu belirtilmiş.

**Senaryo:** Çok satırlı bir fişe DELETE isteği gelir. API sonunda reddedeceği işlem için çok sayıda cari kartı sırayla kilitleyebilir. Bu sırada aynı carilere dekont, virman veya açılış yazan işlemler bekleyebilir.

**Öneri:** İlk okumada başlık türünü ve `TOP (3)` ile satır sayısını denetleyin. İki satır koşulunu sağlamayan fişi cari kilitlerinden önce reddedin. Son kilitli doğrulamayı koruyun.

---

## Diğer denetim başlıkları

| Başlık | Sonuç |
|---|---|
| ERP kolonları ve işlem sırası | Verilen reçeteye göre ek bir eksik kolon veya adım saptanmadı. `DurumKodu = 'Aktif'` gönderilmemesi belgelenmiş bilinçli fark. |
| Şema bekçisi | Verilen dört trigger'ın doğrudan dokunduğu tablolardan bildirilmeyen saptanmadı. |
| Proje, kasa, banka, fason, bakım | Mevcut doğrudan ve ters bağlantılar için statik kontroller mevcut. Eşzamanlılık açığı Y2'de. |
| Onay | `ISNULL(n.ONAY, '') = ''` dolu onay değerlerini engelliyor. Verilen metinde kanıtlanmış bir atlatma yok. |
| Fişe bağlı tekil dekont | `s.FisId is not (null or 0)` kontrolü mevcut. Virman satırlarının işlem kodları da tekil dekont türleriyle eşleşmiyor. |
| Yetki | Beş uçtaki `YazmaYetki` kodları reçeteyle birebir uyumlu. Yetki mekanizmasının iç uygulaması verilmemiş. |
| SQL Server 2014 | Gösterilen SQL ifadelerinde uyumsuz sözdizimi saptanmadı. |
| Trigger'ın tek satır varsayımı | API her hareketi ayrı komutla yazıyor ve siliyor. Trigger'lardaki skaler `inserted`/`deleted` okumasıyla uyumlu. |

### Şema bekçisi karşılaştırması

| Trigger | Doğrudan dokunduğu tablolar | Bildirim |
|---|---|---|
| `DEKONTISL_After_Insert` | `CARIKART` | Var |
| `DEKONTISL_After_Update` | `DEKONTISL`, `CARIKART`, `BAGLIPROJEDT` | Var |
| `DEKONTISL_After_Delete` | `CARIKART`, `rpr_DELETEDRECORDS`, `DEKONTISL_DEL` | Var |
| `DEKONTFISI_After_Delete` | `DEKONTFISI_DEL` | Var |

### Cari açılış uçlarıyla çakışma

**Kesin bir çakışma bulgusu yok. Çift yönlü ayrım doğrulanamıyor.**

`DekontuKilitle` yalnız `CR_BorcDekontu` ve `CR_AlacakDekontu` kodlarını kabul ediyor. Reçetede açılış için belirtilen `ISLEMTIPI = NULL` ve `Plasiyer_FID = NULL` farkları ayrıca denetlenmiyor.

Açılış hareketlerinin işlem kodları farklıysa mevcut kod filtresi bu yönde yeterli olabilir. Açılış uçlarının sorguları, kabul ettikleri işlem kodları ve kilit sırası verilmediğinden ters yöndeki koruma değerlendirilemiyor.

**Öncelik:** Y1–Y4 kapatılmadan bağlı hareketlerin ve eşzamanlı virman silmenin güvenli olduğu sonucuna varılamaz.