# Bağımsız denetim — `docs/api/yazma-stok.md`

**Genel değerlendirme:** Reçeteler, izlenen basit ekleme senaryolarını açıklamak için yeterli bir başlangıç oluşturuyor. Ancak özellikle sayım aktarımı, eşzamanlı kayıt, bağlı fişler ve silme/güncelleme işlemleri açısından henüz güvenli bir yazma API’sinin eksiksiz teknik şartnamesi sayılmamalı.

Aşağıdaki 15 bulgu önem sırasına göre düzenlenmiştir. Yalnızca verilen reçete ve SQL tanımları değerlendirilmiştir.

- **Kesin:** Verilen SQL veya izleme metninden doğrudan gösterilebiliyor.
- **Muhtemel:** SQL yapısı riski destekliyor, gerçekleşmesi ek koşullara bağlı.
- **Şüphe:** Doğrulamak için ilave izleme veya şema bilgisi gerekiyor.

---

## 1. Aynı sayım birden fazla kez stoğa aktarılabilir

**Güven: Kesin — Kritik**  
**Referans:** Bölüm 5, adım 2–5.

Fiş ve hareket satırları oluşturulduktan sonra şu komut çalıştırılıyor:

```sql
UPDATE DEPOSAY
SET StokFisi_FID = 25
WHERE DepoSay_ID = 3 AND StokFisi_FID IS NULL
```

İki eşzamanlı istek de fiş oluşturabilir. İkinci isteğin bağlantı güncellemesi sıfır satır etkileyebilir. Bu durum denetlenmeden commit edilirse aynı sayım stok toplamlarına iki kez yansır.

**API için:**

- Sayım kaydı işlem başında `UPDLOCK, HOLDLOCK` ile okunmalı.
- Aktarılmış sayım yeniden işlenmemeli.
- Bağlantı güncellemesinin tam bir satır etkilediği doğrulanmalı.
- Başarısızlıkta fiş, detaylar ve değişiklik kaydı birlikte geri alınmalı.
- Ağ hatası sonrası aynı isteğin tekrarlanması da test edilmeli.

## 2. Sayımın stoğa hangi miktarla aktarıldığı henüz bilinmiyor

**Güven: Kesin — Kritik**  
**Referans:** Bölüm 4 ve 5.

İzlenen örnekte:

- Mevcut = 0
- Sayılan = 10
- Fark = 10
- Fiş girişi = 10

Bu örnek, aktarımın sayılan miktarı mı yoksa farkı mı kullandığını ayırt edemez. Reçete de bunu açıkça doğrulanmamış olarak işaretliyor.

**İzlenmesi gereken asgari senaryolar:**

| Mevcut | Sayılan | Araştırılacak davranış |
|---:|---:|---|
| 10 | 15 | 5 giriş mi, 15 giriş mi? |
| 10 | 6 | Çıkış satırı mı, negatif giriş mi? |
| 10 | 10 | Fiş açılıyor mu? |
| 10 | 0 | Tam eksilme nasıl yazılıyor? |
| −5 | 3 | Negatif mevcut nasıl düzeltiliyor? |

Ayrıca sayım ile aktarım arasında başka bir stok hareketi gerçekleştiğinde hangi mevcudun esas alındığı ve aynı fişte artı/eksi farkların birlikte nasıl temsil edildiği izlenmeli.

Bu doğrulanmadan sayım aktarım uç noktası tamamlanmamalı.

## 3. Tek satır zorunluluğu INSERT dışındaki işlemler için de geçerli

**Güven: Kesin — Kritik**  
**Referans:** Bölüm 5, `TGR_STOKFISIDT_After_Insert`, `TGR_STOKFISIDT_After_Update`, `TGR_StokFisi_InsteadOf_Delete`, `TGR_DEPOSAY_After_Delete`.

Reçete çok satırlı INSERT tehlikesini doğru tespit etmiş. Aynı problem başka işlemlerde de mevcut.

Örneğin fiş silme trigger’ı:

```sql
SELECT @Deleted_StokFisi_ID = StokFisi_ID FROM deleted
```

Ardından yalnız bu kimliğe ait fişi ve detayları siliyor. Çok sayıda başlığı hedefleyen tek DELETE komutunda diğer fişler silinmeden kalabilir.

Benzer şekilde:

- `TGR_DEPOSAY_After_Delete` yalnız bir sayımın detaylarını temizler.
- `TGR_STOKFISIDT_After_Update` eski ve yeni satırları ayrı ayrı skaler değişkenlere alır. Çok satırlı güncellemede bunların aynı harekete ait olması garanti edilmez.
- `__STOKFISIDT_INSERT` sırasız `TOP 1` kullanır.
- `__STOKKART_Insert` ve `__J_STOK_UPDATE` tek kart varsayar.

**API için:** İlgili tablolarda her mantıksal satır ayrı SQL komutuyla işlenmeli. Özellikle toplu INSERT, toplu UPDATE, `MERGE` ve çoklu başlık DELETE işlemlerinden kaçınılmalı.

`TGR_STOKFISIDT_InsteadOf_Delete` ve `TGR_STOKKART_InsteadOf_Delete` ise cursor ile satır satır çalışıyor. Bu iki trigger aynı sınıfa konulmamalı.

## 4. Seri numarası üretimi için önerilen çözüm yeterli değil

**Güven: Kesin — Kritik**  
**Referans:** Bölüm 1, 4, 5, 6 ve `SP$GetLastSeriNo`.

SP en büyük seri numarasını doğrudan bulmuyor. Önce uygun kayıtların en büyük anahtarını buluyor:

```sql
SELECT @lastIDOUT = MAX(<primaryKeyFieldName>)
```

Sonra o kaydın seri numarasını okuyup `SP$CheckSeriNo` ve `SP$SeriNoArttir` üzerinden ilerliyor.

Dolayısıyla:

- Son eklenen kayıt ile en büyük seri numarası farklı olabilir.
- Web serilerinde işlem kodu filtresi farklı uygulanıyor.
- SP çağırmak veya aynı algoritmayı uygulamak tek başına numarayı rezerve etmiyor.
- Ayrı bir benzersizlik sorgusu da eşzamanlılık sorununu tek başına çözmüyor.
- İki yardımcı SP’nin tanımı verilmediğinden algoritmanın tamamı doğrulanamıyor.

**API için:** Seri kapsamı belirlenmeli, numara üretimi ile belge INSERT’i aynı transaction içinde uygun kilitle korunmalı. Mevcut benzersiz indeksler incelenmeli ve masaüstü uygulamasıyla eşzamanlı üretim denenmeli.

Aynı yarış `STOKKODU`, barkod ve `OZELLIST` tekrar denetimleri için de geçerli.

## 5. Hareketli kart silmenin veritabanında kesinlikle engellenmediği kanıtlanmamış

**Güven: Kesin — Yüksek**  
**Referans:** Bölüm 3, `TGR_STOKKART_InsteadOf_Delete`, `TGR_STOKKART_After_Delete`, `FN$StokHareketleri`.

Verilen trigger’larda hareket denetimi bulunmuyor. Ancak reçetede şu sonuç daha ileri götürülmüş:

> Veritabanı hareketli kartın silinmesini engellemez, yetim satır kalır.

Tabloların foreign key tanımları, diğer kısıtları ve doğrudan hareketli kart silme deneyinin sonucu verilmemiş. Bu nedenle yetim kayıt oluşacağı kesin söylenemez.

Ayrıca hareket kontrolüyle DELETE arasında başka bir bağlantı yeni hareket ekleyebilir. Varsayılan izolasyon düzeyinde yalnız aynı transaction içinde olmak bu yarışı önlemeyebilir.

**API için:** Kartın hareket ve bağımlılık denetimleri uygun kilitleme stratejisiyle korunmalı. Foreign key yapısı ve eşzamanlı hareket ekleme/silme senaryosu doğrulanmalı.

## 6. Sair giriş rezervlerinin güncelleme ve silme işlemleri simetrik değil

**Güven: Kesin — Yüksek**  
**Referans:** Bölüm 6, 🟧 `__STOKFISIDT_INSERT`, `__STOKFISIDT_UPDATE`, `__STOKFISIDT_DELETE`.

INSERT sırasında:

```sql
@SiparisTakimDT_FID = ISNULL(SiparisTakimDT_FID, -1)
```

DELETE sırasında:

```sql
@SiparisTakimDT_FID = SiparisTakimDT_FID
```

Silme trigger’ı daha sonra şu koşulu kullanıyor:

```sql
IF (@SiparisTakimDT_FID = -1)
```

Takımsız satırda değer `NULL` ise bu koşul sağlanmaz. ELSE dalındaki `SiparisTakimDT_FID = NULL` eşleşme sağlamaz. Böylece eklemede yapılan rezerv aktarımı silmede geri alınmayabilir.

Üstelik `__STOKFISIDT_UPDATE` içinde `ST_SairGiris` dalı bulunmuyor. Bağlı giriş miktarının değiştirilmesi halinde rezerv farkı bu trigger tarafından işlenmiyor.

**API için:** Sipariş bağlantılı sair girişlerin ekleme, miktar değiştirme, bağlantı değiştirme ve silme davranışları ayrı ayrı izlenmeli. `NULL`, `-1` ve gerçek takım kimliği durumları test edilmeli.

## 7. `INDMASHIZ` bakiye yan etkisi reçetede tamamen eksik

**Güven: Kesin — Yüksek**  
**Referans:** Bölüm 5–6, `TGR_STOKFISIDT_After_Insert`, `TGR_STOKFISIDT_After_Update`, `TGR_STOKFISIDT_After_Delete`.

`IndMasHiz_FID` doluysa çekirdek INSERT trigger’ı:

- Sair girişte `INDMASHIZ.BORC` değerini artırıyor.
- Sair çıkışta `INDMASHIZ.ALACAK` değerini artırıyor.
- Hesaplamada `STOKDOVIZEDERI` kullanıyor.

Güncelleme trigger’ında ise belirgin bir hata bulunuyor:

```sql
DECLARE @updatedIslemKodu varchar(25),
        @islemKodu varchar(25)
```

Değer `@updatedIslemKodu` değişkenine atanıyor, bakiye güncelleme koşullarında ise atanmamış `@islemKodu` kontrol ediliyor.

DELETE trigger’ında da karşılık gelen bakiye geri alma işlemi görünmüyor.

**Sonuç:** Bu bağlantı kullanılan işlemlerde bakiye tutarsızlığı riski bulunuyor. Verilen trigger zincirinin dışında telafi yapılıp yapılmadığı bilinmiyor.

## 8. Fiş silme, sayım silme ve aktarımı geri alma reçeteleri eksik

**Güven: Kesin — Yüksek**  
**Referans:** Bölüm 4–6, ilgili DELETE trigger’ları.

SQL tanımları şu ek yan etkileri gösteriyor:

| Trigger | Yan etki |
|---|---|
| `TGR_StokFisi_InsteadOf_Delete` | Önce detayları, sonra başlığı siler. |
| `TGR_StokFisi_After_Delete` | `STOKFISI_DEL` arşivine yazar. |
| `TGR_STOKFISIDT_InsteadOf_Delete` | `ALTSTOK`, `SERIHRKT`, `LOTHAREKET` kayıtlarını siler. |
| `TGR_STOKFISIDT_After_Delete` | Kart toplamlarını geri alır, `STOKFISIDT_DEL` arşivine yazar. |
| `StokFisiDTAfterDelete` | `DEGISENSATIR` kaydı oluşturur. |
| 🟧 `__STOKFISI_DELETE` | İlgili şartlarda `__DEPOTRANSFER` giriş/çıkış fişi bağlarını temizler. |
| `TGR_DEPOSAY_After_Delete` | `DEPOSAYDT` kayıtlarını siler. |

Özellikle verilen fiş silme trigger’larında `DEPOSAY.StokFisi_FID` temizliği görünmüyor. Sayım silme trigger’ında da bağlı stok fişinin silinmesi bulunmuyor.

**İzlenmeli:** Aktarılmış sayımı silme, sayım fişini silme, aktarımı geri alma, yeniden aktarma ve bu işlemlerde oluşturulan `SILINEN`/`TABLODEGKISI` kayıtları.

## 9. Fiş satırı güncellemesi stok kartı maliyetini yanlış etkileyebilir

**Güven: Muhtemel — Yüksek**  
**Referans:** `TGR_STOKFISIDT_After_Update`, `StokFisiDTAfterUpdate`.

Bir hareket başka stok kartına taşındığında trigger önce eski kartın son maliyetini, ardından yeni kartın maliyetini aynı değişkenlere okuyor:

```sql
SELECT TOP(1) @maliyet = DVZBIRIMMALIYETI,
              @sonHareketTarihi = ISLEMTARIHI
```

İki sorgu arasında değişkenler sıfırlanmıyor. Yeni kart için uygun maliyetli hareket bulunmazsa eski kartın değerlerinin yeni karta taşınması riski var.

Ayrıca:

- Kart değişince `DEGISENSATIR` tablosuna eski kart kimliği yazılıyor.
- `ALTSTOK.BIRIMI`, `REFCARP`, `LOKASYON`, `Depolar_FID` güncelleniyor.
- Bu güncellemede `WHERE StokFisi_FID = @updatedStokFisiDT_ID` kullanılıyor. Silme trigger’ındaki `StokFisiDT_FID` kullanımıyla tutarsız görünüyor.
- Eski depo talebi ve üretim bağlantılarının değiştirilmesi durumunda eski bağlantıyı düzelten ayrı bir işlem görünmüyor.

**API için:** Kart değiştirme, yalnız fiyat değiştirme, miktar değiştirme ve bağlı satır düzenleme işlemleri ayrı senaryolar olarak izlenmeli.

## 10. Stok kartı silme ve güncellemenin pazar yeri yan etkileri eksik

**Güven: Kesin — Yüksek**  
**Referans:** Bölüm 1–3 ve 5–6, 🟧 `__STOKKART_Delete`, `__STOKKART_Update`, `__J_STOK_UPDATE`.

Bölüm 3’te `__STOKKART_Delete` hiç anlatılmamış.

Bu trigger `__AKTARIM` kayıtlarının yanı sıra aşağıdaki tablolardan kayıt siliyor:

`__AMAZONSTOK`, `__CICEKSEPETISTOK`, `__EPTT_STOK`, `__HB_STOK`, `__IDEFIX_STOK`, `__MODANISA_STOK`, `__N11_STOK`, `__PAZARAMA_STOK`, `__SEFAMERVE_STOK`, `__TICIMAXSTOK`, `__TY_STOK`.

`__WOO_STOK` için karşılık gelen DELETE görünmüyor.

Güncellemede ise:

- `__STOKKART_Update`, aktif kanallara göre `__AKTARIM` satırı oluşturabiliyor veya mevcut satırın `Aktarim` değerini değiştirebiliyor.
- N11 alt ürün hareketi üst ürünün kuyruğunu da etkileyebiliyor.
- `__J_STOK_UPDATE`, kart durumu değişince `__URETIMRCT.DurumKodu` alanını güncelliyor.
- Trendyol veya Hepsiburada seçenekleri varsa bağlı takım kartlarının `STOKKART.Aktarim` değerini tersine çeviriyor.

Demo ortamında veri değişmemesi, müşteri ortamında da değişmeyeceğini göstermiyor.

## 11. Sipariş bağlantılı girişin etkisi rezerv miktarından daha geniş

**Güven: Kesin — Yüksek**  
**Referans:** Bölüm 6, 🟧 `__STOKFISIDT_INSERT`, `__REZERVUPDATE`, `TGR_SiparisDT_After_Update`.

Reçetedeki sipariş bağlantısı açıklaması eksik.

Yerel INSERT trigger’ı rezerv aktarımını yalnız başlığın `Irsaliye_FID` değeri `NULL` veya `-1` olduğunda yapıyor. Takım bağlantısı varsa `SiparisTakimDT_FID` üzerinden çalışıyor.

Devamındaki zincir şu alanları da değiştirebiliyor:

- `SIPARISDT.WebTeklif_ID`, `DURUMKODU`, `DURUMU`
- `SIPARIS.DURUMKODU`
- `STOKKART.REZERVMIKAR`, `BEKLENENSIPARIS`, `Upt_Flg`
- `ALTSTOKSIPARIS.BIRIMI`, `REFCARP`

Yerel trigger’larda `NOLOCK` ve `READPAST` kullanılıyor. Özellikle `UPDATE SIPARISDT WITH (READPAST)` kilitli bir sipariş satırını atlayabilir.

**API için:** Tek transaction kullanılması, trigger’ın atladığı bir güncellemenin tamamlanmasını garanti etmez. Kilitli sipariş, takım siparişi, kısmi karşılama ve fazla karşılama senaryoları denenmeli.

## 12. Maliyet ve hesaplanan kolonlar konusunda fazla kesin genellemeler var

**Güven: Kesin — Yüksek**  
**Referans:** Bölüm 5–7, `TGR_STOKFISIDT_After_Insert`, `After_Update`, `After_Delete`.

INSERT trigger’ındaki gerçek atama:

```sql
AlisMiktari = COALESCE(GIREN, 0)
            + COALESCE(@insertedGirenMiktar, 0)
```

Dolayısıyla `AlisMiktari` mevcut değerinin üzerine ekleme yapılmıyor. Alan, `GIREN` üzerinden yeniden kuruluyor. Önceden iki alan farklıysa sonuç reçetedeki basitleştirmeden farklı olabilir.

Ayrıca:

- INSERT son maliyet tarihini sorguluyor fakat `SonHareketTarihi` alanına yazmıyor.
- UPDATE ve DELETE bu alanı yazıyor.
- DELETE maliyeti farklı kaynaktan, `FN$StokSonHareket` üzerinden buluyor.
- DELETE içindeki `ALISFIYATI = CASE WHEN ... THEN @maliyet END` ifadesi uygun maliyet bulunmazsa `NULL` yazabiliyor.
- Son maliyet sorgularında yalnız `ORDER BY ISLEMTARIHI DESC` var. Eşit tarihli hareketlerde seçim belirsiz.

`MEVCUT`, `NetMiktar` ve `ORTMALIYET` kolonlarının şema tanımları verilmemiş. Özellikle `NetMiktar` formülü ve sıfır payda davranışı doğrulanamıyor.

**API için:** Hesaplanan kolonlara ve `SatirVerNo` alanına doğrudan değer gönderilmemeli. `6,25` örneği doğrulanmış olsa da genel maliyet yorumları gerçek kolon tanımlarıyla karşılaştırılmalı.

## 13. Bağlantı alanları beklenmedik başka tabloları değiştirebilir

**Güven: Kesin — Yüksek**  
**Referans:** Bölüm 5, `TGR_STOKFISI_After_Insert`, `TGR_STOKFISIDT_After_Insert`.

Reçetede dalların varlığından bahsediliyor ancak açık yazma etkileri eksik.

| Koşul | Trigger etkisi |
|---|---|
| `DepoTalepDT_FID > 0` | `DEPOTALEPDT.Gerceklesen` yeniden hesaplanır. |
| `UretimDT_FID > 0` | `URETIMDT.HarcananMiktar` artırılır. |
| `ST_UretimCikis` ve üretim bağı | `SP$UretimHarcananRezerve` çağrılır. |
| `ST_UretimRezerve` ve üretim bağı | `URETIM.RezerveStokFisi_FID` değiştirilir. |
| `ST_DepoTransferi` | Ters yönlü ikinci `STOKFISIDT` satırı oluşturulur. |
| `FaturaDT_FID < 0` | `STOKFISI` ve `STOKFISIDT` üzerindeki fatura, irsaliye ve fiş bağlantıları yeniden yazılır. |

Son dal özellikle önemli:

```sql
SET Context_Info 0x55555
...
SET Context_Info 0x44444
```

`0x55555`, bazı çekirdek UPDATE trigger’larının çalışmasını engelliyor. Önceki bağlantı bağlamı saklanıp geri yüklenmiyor.

**API için:** İstek modeli serbest tablo kolonları kabul etmemeli. Her belge türü için izin verilen bağlantılar açıkça sınırlandırılmalı. Negatif kimlikler ve oturum bağlamı davranışı ayrıca doğrulanmalı.

## 14. Eksi stok denetiminin kapsamı ve eşzamanlılık davranışı belirsiz

**Güven: Kesin — Orta/Yüksek**  
**Referans:** Bölüm 7–8, `FN$StokHareketleri`.

Sair çıkışta eksi stoğa izin verildiği gösterilmiş. Satış belgesinde ise kullanıcı uyarı almış ve belge kaydedilmemiş.

Bu deneyler şu sonuçları kanıtlamıyor:

- Bütün stok fişi türlerinde kontrol bulunmadığını.
- `STOKSEVIYE` ayarının etkisiz olduğunu.
- Uyarı kipinin bilgisayarda tutulduğunu.
- Satış belgesinin “Evet” seçilince gerçekten kaydedilebildiğini.

Ayrıca bölüm 7’de önerilen kart genel mevcudu ile bölüm 8’deki depo ve lokasyon bazlı denetim farklı iş kurallarıdır.

`FN$StokHareketleri` stok fişi tarafında birleşik sonucun `IRSALIYETARIHI` konumuna `ISLEMTARIHI` koyuyor. Dolayısıyla tarih filtresinin gerçek satış sorgusuyla doğrulanması önemli.

**API için:** Eksi stok engeli uygulanacaksa aynı stok, depo ve lokasyon için eşzamanlı çıkışların birlikte bakiyeyi aşması önlenmeli. Aynı belgedeki tekrarlı stok satırları da topluca değerlendirilmelidir.

## 15. Ekran yan etkileri, transaction sınırı ve izleme kapsamı ayrıştırılmalı

**Güven: Kesin — Orta/Yüksek**  
**Referans:** Yöntem, Bölüm 1, 2, 4, 5, 6 ve 8.

API’nin doğrudan taklit etmemesi gereken gözlemlenmiş ekran işlemleri bulunuyor:

- `DELETE BARKOD WHERE StokKart_FID IS NULL` bütün tabloyu kapsıyor.
- `UPDATE KULLANICIYETKI` stok kartı ekleme kapsamını aşarak kullanıcı yetkilerini değiştiriyor.
- `UPDATE CARIKART SET DurumKodu = 'Aktif'` belge kaydedilmeden gerçekleşiyor.
- Boş etiket temizliği gereksiz `rpr_DELETEDRECORDS` satırı oluşturuyor.

Bunların her biri için API davranışı bilinçli belirlenmeli.

Diğer iki kanıt sınırlaması da önemli:

- Tanımlanan Extended Events olayları arasında açık transaction başlangıç, commit ve rollback olayları sayılmamış. Ayrı oturumlar ortak atomiklik konusunda güçlü kanıt oluşturuyor, ancak her bölümdeki “transaction yok” ifadesi aynı kesinlikle doğrulanmış görünmüyor.
- Tablo görüntülerinin 20.000 satır sınırı var. Bu sınırın üzerindeki tablolar için “başka değişiklik yok” sonucu eksiksiz kabul edilemez.

**API için:** Dapper komutlarının tamamı aynı açık `SqlConnection` ve `SqlTransaction` üzerinden yürütülmeli. `SCOPE_IDENTITY()` ilgili INSERT ile aynı SQL kapsamından alınmalı. Ara adımlarda hata oluşturularak trigger yan etkileri dahil geri alma davranışı doğrulanmalı.

---

## API geliştirmeden önce önerilen izleme önceliği

| Öncelik | İzlenecek işlem | İlgili bulgular |
|---|---|---|
| **P0** | Pozitif, negatif, sıfır ve karma sayım farklarının aktarılması | 1, 2 |
| **P0** | Eşzamanlı seri üretimi, aynı sayımın çift aktarımı, eşzamanlı kart silme ve hareket ekleme | 1, 4, 5 |
| **P0** | Çok satırlı fiş ekleme, düzenleme, silme ve aktarımı geri alma | 3, 8, 9 |
| **P0** | Sipariş bağlantılı sair giriş ekleme, değiştirme ve silme | 6, 11 |
| **P1** | Farklı birim/çarpan, seri ve lot takibi, depo transferi | 8, 12, 13 |
| **P1** | Kart düzenleme, çoklu barkod, fiyat güncelleme, web yayınlama ve bağlı kart silme | 10, 15 |
| **P1** | Farklı KDV, döviz, geçmiş tarih ve maliyet düzeltmesi | 9, 12 |
| **P1** | Uyar/durdur/izin ver seçenekleri ve eşzamanlı çıkış | 14 |

**Denetim kararı:** Basit, bağlantısız stok kartı ve sair giriş/çıkış uçlarının geliştirilmesine başlanabilir. Sayım aktarımı, bağlı hareketler ve fiş düzenleme/silme işlemlerinin üretime açılması için P0 doğrulamaları tamamlanmalı. Özellikle 6 ve 7 numaralı bulgularda doğrudan trigger kodundan görülen tutarsızlıklar, API’nin yalnızca masaüstü uygulamasının SQL sırasını taklit etmesiyle giderilemez.