## C3 — Bağımsız kod denetimi

**0 kritik, 6 yüksek, 8 orta bulgu.** Normal TL açılışının INSERT kolonları program iziyle uyumlu. Seri üretimi SP’lerle birebir uyumlu değil. Özellikle ERP ile eşzamanlı kullanım ve silme koşulları düzeltilmeli.

Satır numaraları gönderilen kodlara göredir. `B` = `BelgeSerisi.cs`, `C` = `CariYazmaKomutlari.cs`, `G` = `GunlukVeriPolitikasi.cs`, `V` = `cariacilis.yaml`.

### Yüksek bulgular

| No | Satır | Bulgu ve öneri |
|---|---|---|
| **Y1** | B:48 | **Boş önekte ilk seri yanlış.** API `000001` üretir. SP’de `IS NULL AND = ''` koşulu sağlanamaz, sonraki dal `00001` üretir. Boş ve tamamen sayısal öneklerde ilk kayıt sınanmalı. [SQL NULL davranışı](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-ansi-nulls-transact-sql) |
| **Y2** | B:25–40, C:214–229 | **ERP ile mükerrer seri yarışı.** ERP form açılırken numarayı alıp bekleyebilir. API aynı numarayı üretip kaydettikten sonra ERP eski numarayla kaydedebilir. Uygulama kilidi ERP’yi kapsamaz. Benzersiz indeks varlığı ve ERP’nin kaydetme anındaki kontrolü doğrulanmalı. |
| **Y3** | C:240–249 | **Silme koşulu fazla geniş.** `DekontFisi_FID = NULL` kabul ediliyor, `CariKart_FID = NULL` da engellenmiyor. Reçetenin kanıtladığı koşul `CR_AcilisKarti` + `DekontFisi_FID = 0` + geçerli cari bağı. NULL kayıtlar ayrıca kanıtlanana kadar reddedilmeli. |
| **Y4** | C:209–214, 240–247 | **Ters kilit sırası.** POST önce `CARIKART`, ardından `DEKONTISL` kilitliyor. DELETE önce `DEKONTISL`, ardından trigger üzerinden `CARIKART` kilitliyor. Aynı cari üzerinde deadlock oluşabilir. Kilit sırası ortaklaştırılmalı. |
| **Y5** | B:36, 49–52 | **Sayısal taşma.** `long.Parse` sınır aşımında hata verir. `long.MaxValue + 1` varsayılan unchecked derlemede negatif değere dönebilir ve 20 karaktere sığabilir. SQL `bigint` artışı hata verir. `TryParse` ve `checked` ile kontrollü ret uygulanmalı. [C# taşma davranışı](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/checked-and-unchecked) |
| **Y6** | C:197–205, 217–232 | **Tekrar gönderimde çift bakiye riski.** Görünen komutta aynı iş isteğinin tekrarını ayırt eden anahtar yok. İlk kayıt başarılı olup yanıt kaybolursa tekrar POST yeni seriyle ikinci hareketi oluşturabilir. Ortak altyapıda idempotency güvencesi doğrulanmalı. |

### Orta bulgular

| No | Satır | Bulgu ve öneri |
|---|---|---|
| **O1** | B:27–32, 55–58 | Önek ayrıştırması farklı. SP `ISNUMERIC` ve karakter dönüşümleri kullanıyor, API `\d+$` kullanıyor. Ayrıca SP `%`, `_`, `[` karakterlerini LIKE deseni olarak yorumlarken API kaçırıyor. Desteklenen önek biçimleri belirlenmeli. |
| **O2** | B:29–40 | SP artıştan sonra yeni numarayı önek yaparak tekrar `MAX(ID)` arıyor. API yalnız tam eşitlik arıyor. Örneğin son kayıt `F001`, daha eski kayıt `F0029` ise API `F002`, SP `F0030` üretebilir. `Web` içeren öneklerde de SP’nin özel dalı eksik. |
| **O3** | B:15–19, C:203–205 | Önek transaction dışında okunuyor. Seri tanımı arada değişebilir. Birden fazla tanım varsa en küçük `BelgeSerisi_ID` seçiminin ERP karşılığı kanıtlanmamış. |
| **O4** | C:207–213 | Programın `DurumKodu = 'Aktif'` güncellemesi atlanıyor. Pasif kartta gerçek durum farkı oluşur. `CARIDOVIZI = NULL` da doğrudan TL sayılıyor. Her iki davranış için ayrı vaka gerekli. |
| **O5** | C:201, 222–228 | Tarihte mali yıl/dönem kontrolü yok. SQL kolonunun desteklemediği tarihler ve firma yılı dışındaki tarihler kabul edilebilir. `DONEMNO` için kültürden bağımsız biçimlendirme kullanılmalı. |
| **O6** | C:197–199, 252–256 | Bir tarafın sıfır gönderilmesi NULL’a çevriliyor. `{borc:100, alacak:0}` kabul edilir. Ayrıca geçerli tekil tutar mevcut kart toplamıyla birleşince `DECIMAL(18,6)` sınırını aşabilir. Sınır ve rollback testleri eklenmeli. |
| **O7** | G:35–39, C:230, 246 | `HESAPADI` ve `ACIKLAMA` gizli listesinde doğru tanımlanmış. Ancak `DOVIZBORC`, `DOVIZALACAK`, `PARABIRIMI`, `CARIDOVIZI`, kurlar ve `DONEMNO` günlükte yok. Bu alanlardaki hatalar günlük eşitliğiyle yakalanamaz. |
| **O8** | V:16–59 | Yalnız borç başarılı yolu sınanıyor. Alacak, farklı önek, ilk seri, çakışma, taşma, pasif/masraf/dövizli cari, geçersiz tarih, NULL fiş bağı, eşzamanlılık ve tekrar POST eksik. Sabit `1026` kaydının gerçekten açılış dışı olduğu önkoşulla doğrulanmalı. |

### Uyumlu bulunan noktalar

| Kontrol | Sonuç |
|---|---|
| C:217–231 | 24 INSERT kolonu, TL tutarlarının üç kolon grubuna yazılması, NULL kurlar, `Upt_Flg=1` ve `DEKONTISL ` son boşluğu iz ile uyumlu. |
| B:28–31, 49–52 | Normal önekte en büyük kimlikli kaydın seçimi ve sayısal genişliğin korunması uyumlu. `00999 → 01000`, `99999 → 100000` doğru. |
| C:240–247 | Farklı işlem kodu ve sıfırdan farklı fiş bağı reddediliyor. Kilitli okuma sayesinde bulunamayan kayıt için DELETE çalıştırılmıyor. |
| C:247–248 | Tek satırlı silme, toplamların trigger ile düşülmesi, `DEKONTISL_DEL` ve `rpr_DELETEDRECORDS` yazımının trigger’a bırakılması doğru. `SilinenEkle` varsayılan işlem kodunun `''` olduğu ayrıca doğrulanmalı. |
| G:35–39 | Ünvan ve açıklamanın özetlenecek kolonlara alınması doğru. |

**Reçete düzeltmesi:** Verilen `TGR_DekontIsl_After_Insert` doğrudan yalnız `BORC`, `ALACAK`, `TLBORC`, `TLALACAK` güncelliyor. Net bakiye kolonlarının güncellenmesi için `TGR_CARIKART_After_Update` zinciri ayrıca kanıtlanmalı. Masraf carisi riski de bu zincirde açık kalıyor.

**Denetim kararı:** Y1–Y6 kapatılmadan veya gerekçeli olarak kabul edilmeden C3 için tam ERP eşitliği onayı vermiyorum.

Denetim statiktir. Yerel dosya erişimi ortam politikasıyla engellendi, GitHub erişimi de sağlanamadı. Eklerde bulunmayan ortak altyapı, indeksler ve gerçek eşitlik koşusu doğrulanamadı. Veritabanında işlem yapılmadı.