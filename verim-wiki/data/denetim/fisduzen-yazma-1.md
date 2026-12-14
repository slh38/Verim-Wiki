# Bağımsız denetim — Sair stok fişi düzenleme ve silme

**Sonuç: 2 K (kritik), 8 Y (yüksek), 6 O (orta).**

`fisduzen-1` eşitlik koşusu normal giriş, çıkış ve silme senaryolarını doğruluyor. Ancak mevcut kod, başka kayıtların değiştirilmesine veya silinmesine yol açabilecek bazı bağlı fişleri kabul ediyor. Özellikle **K1 ve K2 kapanmadan müşteri veritabanlarında düzenleme ve silme uçlarının açılmasını önermiyorum.**

Denetim, gönderilen C# kodu, SQL tanımları, reçete ve eşitlik sonuçları üzerinden statik olarak yapıldı. Yerel dosya okuma komutları ortam politikasıyla engellendi, GitHub özel depolarına erişim 404 döndürdü. Bu nedenle katalogdaki bütün ters referansları ve müşteri sürümlerini ayrıca doğrulayamadım. Satır numaraları gönderilen kaynak koduna göredir.

## K — Kritik

### K1. Düzenleme başka bir fişin ALTSTOK kayıtlarını değiştirebilir

**Dosya:** `StokFisKomutlari.cs:182-191, 270-282`  
**SQL:** `TGR_STOKFISIDT_After_Update`, son `UPDATE ALTSTOK` bölümü.  
**Reçete:** H1.

`Kilitle` şu denetimi yapıyor:

```sql
SELECT COUNT(*) FROM ALTSTOK WHERE StokFisi_FID = @id
```

Çekirdek trigger ise aşağıdaki koşulla güncelliyor:

```sql
UPDATE ALTSTOK SET
    BIRIMI = @insertedBIRIMI,
    REFCARP = @insertedREFCARP,
    LOKASYON = @insertedLOKASYON,
    Depolar_FID = @updatedDepolar_FID
WHERE StokFisi_FID = @updatedStokFisiDT_ID;
```

Başlık ve satır kimlikleri farklı kimlik uzaylarında bulunuyor.

Örneğin düzenlenen fişin kimliği 38, değiştirilen satırın kimliği 42 olsun. Fiş 38'in alt stoku yoksa API denetimi geçer. Fiş 42'nin alt stokları varsa trigger bunların birim, çarpan, lokasyon ve depo bilgilerini değiştirir.

Üstelik diğer fiş başka depoya ait olabilir. Günlük de bu değişikliği izlemez.

**Önerilen düzeltme:** H1 düzeltilene kadar değişecek her satır için, hem gerçek satır bağını hem hatalı trigger koşulunu transaction içinde denetle.

```sql
SELECT TOP (1) 1
FROM ALTSTOK WITH (UPDLOCK, HOLDLOCK)
WHERE StokFisiDT_FID = @dt
   OR StokFisi_FID = @dt;
```

Eşleşme varsa 409 dön. Çekirdek trigger'ı API içinden değiştirme veya kapatma.

K13 ile program davranışının korunması bilinçli bir karar. Bununla birlikte, başka bir belgenin verisinin değiştirilmesi API açısından ayrıca engellenmesi gereken bir durum.

### K2. Silme, başlık denetiminden kaçan seri, lot ve alt stok kayıtlarını silebilir

**Dosya:** `StokFisKomutlari.cs:185-195, 292-298`  
**SQL:** `TGR_STOKFISIDT_InsteadOf_Delete`.

API üç tabloyu yalnız `StokFisi_FID` üzerinden kontrol ediyor. Trigger'ın fiilen kullandığı koşullar ise şöyle:

```sql
DELETE FROM ALTSTOK WHERE StokFisiDT_FID = @xID;
DELETE FROM SERIHRKT WHERE StokFisiDT_FID = @xID;
DELETE FROM LOTHAREKET WHERE StokFisiDT_FID = @xID;
```

`StokFisiDT_FID` dolu, `StokFisi_FID` NULL veya tutarsız bir kayıt varsa API 409 vermeden silmeye geçer. Trigger bu kaydı siler.

Bu veri biçiminin müşteri veritabanlarında bulunup bulunmadığı doğrulanmadı. Denetim ve silme koşullarının farklı olduğu SQL tanımından kesin.

**Önerilen düzeltme:** Satırları kilitledikten sonra üç tabloyu hem başlık hem gerçek satır kimlikleri üzerinden denetle.

```sql
SELECT TOP (1) 1
FROM SERIHRKT S WITH (UPDLOCK, HOLDLOCK)
WHERE S.StokFisi_FID = @id
   OR EXISTS (
       SELECT 1
       FROM STOKFISIDT D
       WHERE D.StokFisi_FID = @id
         AND D.StokFisiDT_ID = S.StokFisiDT_FID
   );
```

Aynı denetimi `ALTSTOK` ve `LOTHAREKET` için uygula. Düzenlemede de bu bağı reddet.

## Y — Yüksek

### Y1. 🟧 `__DEPOTRANSFER` bağlantısı denetlenmiyor

**Dosya:** `StokFisKomutlari.cs:36-39, 182-191, 295`  
**SQL:** `__STOKFISI_DELETE`.  
**Reçete:** E4.

Yerel trigger doğrudan sair giriş ve çıkış fişlerini işliyor:

```sql
update __DEPOTRANSFER
set GirisFisi_FID = null
where GirisFisi_FID = @deletedStokFisi_ID
```

Çıkışta aynı işlem `CikisFisi_FID` için yapılıyor.

Dolayısıyla `ISLEMKODU = 'ST_SairGiris'` veya `'ST_SairCikis'` olması fişin bağımsız olduğunu garanti etmiyor. Yerel transferin bir tarafı API ile silinebilir, karşı fiş ve transfer kaydı kalabilir. Düzenlemede iki tarafın miktarları ayrışabilir.

**Önerilen düzeltme:** Her iki uçta ortak denetim ekle.

```sql
SELECT TOP (1) 1
FROM __DEPOTRANSFER WITH (UPDLOCK, HOLDLOCK)
WHERE GirisFisi_FID = @id
   OR CikisFisi_FID = @id;
```

Eşleşme 409. Tabloyu düzenleme bağımlılıklarına da ekle.

### Y2. Satır seviyesindeki belge, sipariş ve masraf bağları tamamen atlanıyor

**Dosya:** `StokFisKomutlari.cs:162-164, 171-196, 222-225`  
**SQL:** `TGR_STOKFISIDT_After_Update`, `TGR_STOKFISIDT_After_Delete`, `__STOKFISIDT_DELETE`.  
**Reçete:** H2, H3, E3.

`FisDt` bağlantı kolonlarını okumuyor. Başlığın bağlantısız olması satırların da bağlantısız olduğunu kanıtlamıyor.

| Eksik denetim | Kanıtlanan risk |
|---|---|
| `SiparisDT_FID`, `SiparisTakimDT_FID` | 🟧 Rezerv ve sipariş miktarları doğru geri alınmayabilir. |
| `IndMasHiz_FID` | H2 nedeniyle masraf/hizmet bakiyesi düzeltilemez. |
| `DepoTalepDT_FID` | Trigger `DEPOTALEPDT.Gerceklesen` değerini değiştirir. |
| `UretimDT_FID` | Trigger `URETIMDT.HarcananMiktar` değerini değiştirir. |
| `Fatura_FID`, `FaturaDT_FID`, `Irsaliye_FID` | Fatura veya irsaliye bağlantısı başlıktan bağımsız bulunabilir. |
| `FasonDT_FID`, `FFFaturaDT_FID` | Başlık denetimi tarafından kapsanmayan satır referansları. |
| `StokFisiDT_FID` | Transfer karşı satırı bağlantısı. |
| `CariKart_FID`, `Seriler_FID` | İlk sürümün desteklemediği cari ve seri ilişkileri. |

Özellikle sipariş bağı olan sair girişte düzenleme trigger'ı rezerv miktarını düzeltmiyor. Silme trigger'ında da NULL takım kimliği problemi var.

**Önerilen düzeltme:** `Kilitle` içindeki satır sorgusuna bir `Bagli` alanı ekle. Desteklenmeyen satır ilişkilerini iki uç için de 409 ile reddet. Negatif geçici `FaturaDT_FID` değerlerini gözden kaçırma.

### Y3. Depo yetkisi yalnız başlıktan denetleniyor, satırın işlem türü doğrulanmıyor

**Dosya:** `StokFisKomutlari.cs:171-181, 192-203, 222-225, 292-295`.

API yalnız `STOKFISI.Depolar_FID` değerini kullanıcı yetkisiyle karşılaştırıyor. `STOKFISIDT` sorgusunda aşağıdaki alanlar bulunmuyor:

- `Depolar_FID`, `Depolar_FID2`
- `ISLEMKODU`, `GC_Tipi`
- `GIRENMIKTAR`, `CIKANMIKTAR`

Başlığı yetkili depoda, satırı başka depoda bulunan bir fiş kabul edilebilir. Düzenleme veya silme diğer deponun hareketini etkiler.

Ayrıca çekirdek trigger kararını satırdaki `ISLEMKODU` üzerinden veriyor. Satır kodu NULL ise düzenlemede kart güncellemesi atlanabilir. Transfer kodu varsa karşı satır işlemleri devreye girebilir.

**Önerilen düzeltme:** Ortak denetime şu kuralları ekle.

- Başlık deposu geçerli olmalı.
- Her satırın deposu başlık deposuyla aynı ve kullanıcıya yetkili olmalı.
- İkinci depo ve transfer karşı satırı bulunmamalı.
- Satır işlem kodu ve `GC_Tipi` başlıkla uyumlu olmalı.
- Girişte çıkış miktarı, çıkışta giriş miktarı boş veya sıfır olmalı.

Yetkisiz depoya 403, desteklenmeyen veya tutarsız fişe 400/409 dön.

### Y4. Bağlı belge kontrolü ile yazma arasında yarış var

**Dosya:** `StokFisKomutlari.cs:182-196, 249-253, 295`  
**Altyapı:** `YazmaVeritabani.cs:89-98`.

Transaction `READ COMMITTED` çalışıyor. Başlık, satırlar ve kartlar `UPDLOCK, HOLDLOCK` ile korunuyor. Altı bağlantı sorgusunda bu ipuçları bulunmuyor.

Olası sıra:

1. API `DEPOSAY` veya seri/lot bağlantısını arar, bulamaz.
2. Başka oturum fişe bağlantı ekler.
3. API başlığı düzenler veya siler.
4. Yeni bağlantı yetim kalabilir ya da trigger tarafından silinebilir.

Başlık üzerindeki güncelleme kilidi, bütün bağımsız tablolardaki yeni kayıtları kendiliğinden engellemez. FK ve indeks yapısına göre gerçekleşme koşulları değişir.

**Önerilen düzeltme:** Bağlantıların yokluğunu da transaction sonuna kadar koru. `EXISTS` ile `UPDLOCK, HOLDLOCK` kullan, ilgili referans indekslerini doğrula. İndeks bulunmayan tablolarda geniş aralık kilitlerinin performans ve kilitlenme etkisini ölç.

### Y5. Ekleme ile düzenleme/silmenin kilit sırası ters

**Dosya:** `StokFisKomutlari.cs:88-104, 131-132, 166-202, 306-315`.

Kod yorumunda kilit sırasının eklemeyle aynı olduğu belirtiliyor. Yalnız kartların kendi aralarındaki sırası aynı.

| Ekleme | Düzenleme / silme |
|---|---|
| 1. `STOKKART` | 1. `STOKFISI` |
| 2. Seri üretimi ve `STOKFISI` | 2. Bağlantı tabloları |
| 3. `STOKFISIDT` | 3. `STOKFISIDT` |
| 4. Trigger'lar | 4. `STOKKART` |
| | 5. Trigger'lar |

Aynı stok kartında ekleme kart kilidini tutarken düzenleme mevcut fiş satırlarını kilitleyip kartı bekleyebilir. Seri üretimi veya satır ekleme sırasında mevcut kilitli kayıt/aralık gerekirse döngü oluşabilir.

**Muhtemelen** seri sorgusunun erişim planı ve `STOKFISIDT.StokFisi_FID` indeksleri bu riskin sıklığını belirleyecek. Fiilî deadlock raporu bulunmuyor.

**Önerilen düzeltme:** Üç komut için ortak kilit sırası belirle. İlk aşamada aynı firma içindeki stok fişi işlemlerini ortak transaction kapsamlı uygulama kilidiyle, kart veya fiş kilitlerinden önce sıraya almak uygulanabilir. Daha yüksek paralellik gerekiyorsa kart kimliklerini ön okuma ile belirleyip kartları sıralı kilitle, ardından fiş ve satırları kilitleyerek ilk okumanın hâlâ geçerli olduğunu doğrula.

`YazmaVeritabani` içindeki 1205/1222 çevirisi yararlı, ancak kilit sırasındaki sorunu ortadan kaldırmıyor.

### Y6. Reçetede istenen iyimser eşzamanlılık denetimi yok

**Dosya:** `StokFisKomutlari.cs:162-175, 209-234, 250-253, 290-295`  
**Reçete:** Bölüm 13.

Transaction kilitleri aynı anda çalışan komutları sıraya alır. İstemcinin daha önce okuduğu fişin güncelliğini doğrulamaz.

Örneğin iki kullanıcı da fişi `12 × 20` olarak açsın. İlk kullanıcı miktarı 8 yapar. İkinci kullanıcı yalnız fiyatı değiştirmek amacıyla eski miktarıyla `12 × 25` gönderirse ilk kullanıcının miktar değişikliği kaybolur.

Bütün satırların gönderilmesi zorunluluğu bu riski artırıyor.

**Önerilen düzeltme:** Başlık ve satırlarda `SatirVerNo` bulunup bulunmadığını katalogdan doğrula. Varsa istemcinin okuduğu sürümü kilit altında karşılaştır. Yoksa başlık ile sıralı satırların ilgili alanlarından sürüm özeti üret. Eski sürümle gelen PUT ve DELETE için 409 dön.

ERP izinde iyimser kilit bulunmaması doğru. Reçetenin API için ayrıca belirttiği koruma uygulanmamış.

### Y7. Silme, düzenlemedeki stok dışı ve dövizli kart denetimlerini uygulamıyor

**Dosya:** `StokFisKomutlari.cs:197-203, 221-225, 290-298`.

`Duzenle` stok dışı satırı, eksik stok kimliğini, geçersiz çarpanı ve dövizli kartı reddediyor. `Sil` ise `Kilitle` sonucundaki kart sözlüğünü `_` ile atıyor ve doğrudan silmeye geçiyor.

Dolayısıyla belirtilen bilinçli 400 kuralı DELETE için sağlanmıyor.

Özellikle `IndMasHiz_FID` taşıyan stok dışı satırların silinmesi H2 nedeniyle bakiye tutarsızlığı bırakabilir.

**Önerilen düzeltme:** İki ucun ortak kapsam doğrulamalarını `Kilitle` içine veya ortak bir doğrulama metoduna taşı. Düzenlemeye özgü miktar ve fiyat doğrulamalarını `Duzenle` içinde bırak.

### Y8. Desteklenmeyen mali yapıdaki fişlerin tutarları sessizce değiştirilebilir

**Dosya:** `StokFisKomutlari.cs:171-175, 193-195, 224-246, 250-258, 273-276`.

TL kart denetimi, mevcut belgenin de basit TL ve KDV hariç yapıda olduğunu kanıtlamıyor.

Kod aşağıdaki bilgileri okumadan hesap yapıyor:

- Başlık `PARABIRIMI`, `ISLEMKURU`, `KdvDurumKodu`, `KDVDAHIL`
- Başlık masraf, indirim, ÖTV, tevkifat ve ek vergi alanları
- Satır `PARABIRIMI`, `STOKDOVIZI`, indirim ve özel vergi alanları

Buna rağmen her düzenlemede `MASRAF`, `INDIRIM`, `OTV`, `TEVKIFAT_KDVSI`, `EkVergiler`, `MFIndirim` sıfırlanıyor. Değişen satırlarda da `INDTL = 0`, `ALTIND = NULL` yazılıyor.

Müşteride bu özellikleri taşıyan sair fişlerin bulunup bulunmadığı doğrulanmadı. Böyle bir fiş kabul edildiğinde mevcut hesap mantığı mali bilgileri korumaz.

**Önerilen düzeltme:** İlk sürümde yalnız izlenen basit TL, KDV hariç, indirimsiz ve ek vergisiz fişleri kabul et. Diğer mali yapıları yazmadan önce 400/409 ile reddet.

## O — Orta

### O1. Değişmeyen satırların tutarları korunuyor, ana miktarları korunmuyor

**Dosya:** `StokFisKomutlari.cs:193-195, 238-245, 258, 264-267`.

`TOPLAM` ve `KDVTL` dolu olduğunda değişmeyen satırın kayıtlı değerlerinin kullanılması doğru.

Ancak `ToplamReferansMiktar`, değişmeyen satırlar dahil olmak üzere her zaman `MIKTARI × REFCARP` üzerinden hesaplanıyor. Kayıtlı `GIRENMIKTAR` veya `CIKANMIKTAR` okunmuyor.

Ayrıca `TOPLAM` veya `KDVTL` NULL ise hesaplanan değer başlığa ekleniyor, satır NULL kalıyor.

Böylece başlık, saklanan satırların toplamından ayrılabilir. Yanıt da saklanan değer yerine hesaplanan değeri gösterebilir.

**Önerilen düzeltme:** Kayıtlı ana miktarları da oku. Değişmeyen satırlarda tutar, KDV ve ana miktar için aynı saklanan değer politikasını uygula. NULL veya tutarsız eski kayıtlar için açık bir ret veya normalleştirme kararı belirle. Toplam büyüklük sınırını da yazılacak gerçek tutarlara uygula.

### O2. Giriş fiyatının sıfırlanması satırda tutarlı, kartın son alış fiyatı eski kalabilir

**Dosya:** `StokFisKomutlari.cs:47-52, 234-237, 273-281`  
**SQL:** `TGR_STOKFISIDT_After_Update`.

Mevcut kodda fiyatlı giriş satırı sıfıra çekildiğinde sonuç şöyledir:

| Alan | API değeri |
|---|---:|
| `BIRIMFIYAT` | 0 |
| `DVZBIRIMFIYAT` | 0 |
| `ANABIRIMFIYAT` | NULL |
| `BIRIMMALIYET` | 0 |
| `DVZBIRIMMALIYETI` | 0 |
| `TOPLAMMALIYET` | 0 |
| `DVZTOPLAMMALIYET` | 0 |
| `TOPLAM`, `KDVTL` | 0 |

Ana miktar pozitif doğrulandığından burada sıfıra bölme oluşmuyor. Bu değerler fiyatsız giriş ekleme reçetesiyle uyumlu.

Ancak çekirdek trigger sıfır maliyetli hareketleri son maliyet hesabından dışlıyor ve pozitif maliyet bulamazsa şu ifadeyle kartın eski değerini koruyor:

```sql
ALISFIYATI =
    CASE WHEN COALESCE(@maliyet, 0) > 0
         THEN @maliyet ELSE ALISFIYATI END
```

Tek maliyetli giriş sıfırlanırsa `DovizToplamMaliyet` düşerken `ALISFIYATI` eski fiyatı gösterebilir.

**Önerilen düzeltme:** API kartı ayrıca güncellemesin. ERP'de fiyatlı KUTU girişini sıfırlama vakasını izle. `ANABIRIMFIYAT` için NULL/0 ayrımını ve kartın son alış fiyatını eşitlik vakasına ekle. Fiyatsız ekleme kanıtı, fiyatlı satırı sıfırlamanın birebir kanıtı değildir.

### O3. Miktar değişikliğinde fiyat kolonları gereksiz yeniden yazılıyor

**Dosya:** `StokFisKomutlari.cs:234-237, 273-281`.

Verilen giriş izinde fiyat kolonları fiyat değiştiğinde güncelleniyor. API ise miktar veya fiyat değişikliklerinden herhangi birinde şu üç kolonu da yazıyor:

```sql
BIRIMFIYAT = @fiyat,
DVZBIRIMFIYAT = @fiyat,
ANABIRIMFIYAT = @anaFiyat
```

Eski `BIRIMFIYAT` NULL ve istek fiyatı 0 ise fiyat değişmemiş kabul ediliyor. Miktar değiştiğinde aynı satırdaki NULL fiyat 0 olarak yazılıyor.

Eski `DVZBIRIMFIYAT` ve `ANABIRIMFIYAT` farklıysa onlar da fiyat yetkisi aranmadan değişebilir. `CARIKODU = ''` ayrıca verilen düzenleme izinde bulunmuyor.

**Önerilen düzeltme:** Miktar ve fiyat değişikliğini ayrı belirle. Girişte fiyat kolonlarını yalnız fiyat değişmişse SQL'e ekle. Çıkıştaki `ANABIRIMFIYAT` davranışını kendi iziyle koru. Cari bağlantılı satırları önceden reddet ve izde bulunmayan `CARIKODU` güncellemesini kaldır.

### O4. Şema bağımlılık listesi eksik

**Dosya:** `StokFisKomutlari.cs:34-39`.

Gönderilen SQL tanımlarından aşağıdaki eksikler görülebiliyor.

| Nesne | İşlem | Gerekçe |
|---|---|---|
| `FN$StokSonHareket` | Silme | Çekirdek silme trigger'ının doğrudan kullandığı fonksiyon. |
| `DEPOTALEPDT` | İkisi | Satır trigger'ları gerçekleşen miktarı güncelliyor. |
| `URETIMDT` | İkisi | Satır trigger'ları harcanan miktarı güncelliyor. |
| `INDMASHIZ` | Düzenleme | Trigger tanımında mevcut, H2 nedeniyle baskın sürümde dal çalışmıyor. |
| `__SECENEKLER` | Silme | `__STOKFISIDT_DELETE` başında doğrudan okunuyor. |
| `__DEPOTRANSFER` | Düzenleme | Y1 için ortak denetime alınmalı. |
| `URETIM` | İkisi | Ters üretim bağlantısı denetimi için gerekli. |
| `ALTSTOKSIPARIS` | Silme | 🟧 Rezerv → sipariş trigger zincirinde bulunuyor. |

`FN$StokSonHareket` özellikle önemli. Silme trigger'ı bu fonksiyonu kullanırken ortak listede yalnız `View_STOKHAREKETLERI_KISA` bulunuyor.

**Önerilen düzeltme:** Yukarıdaki erişilebilir bağımlılıkları kaydet. `SemaBekcisi` fonksiyon ve view tanım değişikliklerini de izleyebilmeli. Üretim koduna özgü `__URETIMASAMA`, `__SIPARISURETIM`, `SEVKIYATBARKOD` gibi dalları, satır türü doğrulamasıyla erişilemez hale geldikten sonra ayrıca değerlendir.

### O5. Hiçbir satır değişmese de başlık ve değiştiren kaydı yazılıyor

**Dosya:** `StokFisKomutlari.cs:234, 244-259, 264-267, 284`.

Bütün satırlar aynı gönderilirse satır güncellemeleri atlanıyor. Başlık UPDATE'i ve `TabloDegKisiGuncelle` yine çalışıyor.

Sonuç olarak:

- Gerçek değişiklik olmadan değiştiren kullanıcı ve tarih değişiyor.
- Başlıkta desteklenmeyen alanlar sıfırlanabiliyor.
- Günlüğe boş alan farkı olan bir değişiklik düşebiliyor.

Ayrıca program izinde bulunan `DONEM`, `DONEMNO` başlık güncellemesinde yok. Tarih değiştirilemediğinden normal kayıtta bunun etkisi beklenmez, fakat izden sapma belgelenmemiş.

**Önerilen düzeltme:** `yeni.Any(Degisti)` yanlışsa kayıtlı fiş sonucunu DML yapmadan döndür. Programın yeniden kaydetme davranışı özellikle isteniyorsa bunu bilinçli fark kararı olarak belgele. Dönem alanlarını mevcut tarihten üretme veya koruma kararını da açıklaştır.

### O6. Silmenin son koşulu yalnız başlık için doğrulanıyor

**Dosya:** `StokFisKomutlari.cs:293-298`  
**Altyapı:** `YazmaVeritabani.cs`, `Komut`, `DegisiklikleriTopla`.

`b.Komut` tarafından dönen satır sayısı kullanılmıyor. Başlığın artık bulunmadığı doğrulanıyor ancak kilitlenen satırların gerçekten silindiği doğrulanmıyor.

Standart trigger tanımında silme zinciri uygun. Transaction içinde tetiklenen bir SQL hatasının geri alınması da altyapıda ele alınmış. Buna karşılık farklı veya eksik trigger bulunan bir kurulumda yalnız başlığın kaybolması başarı için yeterli kabul edilebilir.

**Önerilen düzeltme:** DELETE sonrasında, `SILINEN` kaydından önce en azından şu denetimi yap.

```sql
SELECT TOP (1) StokFisiDT_ID
FROM STOKFISIDT
WHERE StokFisi_FID = @id;
```

Satır kalmışsa işlemi geri al. Zorunlu `_DEL` arşiv davranışını şema bekçisi ve eşitlik testleriyle doğrula. `DEGISENSATIR` için trigger'ın açık/kapalı durumunu dikkate al.

## STOKFISI bağlantı haritası

Gönderilen SQL ve reçeteden doğrulanabilen başlık referansları aşağıda.

| Tablo | Bağlantı | Mevcut kontrol |
|---|---|---|
| `STOKFISIDT` | `StokFisi_FID` | Satırlar okunuyor |
| `DEPOSAY` | `StokFisi_FID` | Var |
| `URETIM` | `GirisStokFisi_FID`, `CikisStokFisi_FID`, `RezerveStokFisi_FID` | **Yok** |
| 🟧 `__URETIM` | `GirisStokFisi_FID`, `CikisStokFisi_FID` | Var |
| 🟧 `__DEPOTRANSFER` | `GirisFisi_FID`, `CikisFisi_FID` | **Yok** |
| `ALTSTOK` | `StokFisi_FID`, `StokFisiDT_FID` | Kısmi |
| `SERIHRKT` | `StokFisi_FID`, `StokFisiDT_FID` | Kısmi |
| `LOTHAREKET` | `StokFisi_FID`, `StokFisiDT_FID` | Kısmi |
| `EIRSALIYEBILGILERI` | `StokFisi_FID` | Var |
| `STOKFISIDT` | `StokFisiDT_FID` → karşı satır | Yok |

Başlığın kendi bağlantılarında `FaturaDT_FID` de eksik. `TGR_STOKFISIDT_After_Insert` bu alan üzerinden başlık buluyor ve fatura bağlantısı kuruyor.

`DEGISENSATIR`, `STOKFISI_DEL`, `STOKFISIDT_DEL`, `SILINEN` ve `TABLODEGKISI` ise işlem geçmişi veya yardımcı kayıt niteliğinde. Bunların bulunması tek başına 409 nedeni yapılmamalı.

Bu liste verilen tanımlarla sınırlı. Katalog tamamlaması için SQL Server 2014 uyumlu, salt okunur sorgu:

```sql
SELECT
    SCHEMA_NAME(t.schema_id) AS Sema,
    t.name AS Tablo,
    c.name AS Kolon
FROM sys.tables AS t
JOIN sys.columns AS c
    ON c.object_id = t.object_id
WHERE c.name LIKE '%StokFisi%FID%'
   OR c.name LIKE '%GirisFisi%FID%'
   OR c.name LIKE '%CikisFisi%FID%'
ORDER BY t.name, c.column_id;
```

Ayrıca farklı isimli gerçek FK bağlantıları `sys.foreign_key_columns` üzerinden taranmalı. Kolon adı eşleşmesi tek başına iş ilişkisini kanıtlamaz.

## Doğru uygulanan noktalar

- `ST_SairGirisDegistirme`, `ST_SairCikisDegistirme`, `ST_SairGirisSilme`, `ST_SairCikisSilme` kodlarının oluşturulması doğru.
- Sıfır dışı yeni fiyat için `BirimFiyat` yetkisi aranması belirtilen kuralla uyumlu. Mevcut fiyatın sıfırlanması da bu karar gereği serbest.
- İstek satırlarında tekrar, eksik ve yabancı kimlik denetimi doğru.
- Başlık → değişen satırlar tek tek → `TABLODEGKISI` sırası doğru. Ayrı SQL çağrılarının aynı transaction içinde yapılması trigger'ların tek satır varsayımını koruyor.
- Silmede tek başlık DELETE'i ve ardından `SILINEN` yazılması doğru.
- `XACT_ABORT ON`, `CONTEXT_INFO` sıfırlama, transaction kapsamındaki günlük kaydı ve rollback yaklaşımı uygun.
- Gönderilen standart silme trigger'larında bağımsız `COMMIT` veya `ROLLBACK` bulunmuyor. Normal sair fiş silmesinde API transaction'ını doğrudan bozan bir komut saptamadım.
- H4 nedeniyle silmede `ALISFIYATI` boşalabilir. Bu bilinen çekirdek davranışıdır. API'nin ayrıca kart toplamlarını yazmaması mevcut kararla uyumlu.
- `StokFisiDTAfterUpdate`, stok kimliği değişmediğinde `DEGISENSATIR` yazmıyor. Miktar/fiyat düzenlemesinde bu tablonun değişmemesi beklenen sonuçtur.

## Önerilen eşitlik ve ret vakaları

| Vaka | Beklenen sonuç |
|---|---|
| Satır kimliği başka fişin `ALTSTOK.StokFisi_FID` değeriyle çakışıyor | PUT 409, diğer fiş değişmez |
| Yalnız `StokFisiDT_FID` ile bağlı seri/lot/alt stok | PUT ve DELETE 409 |
| `__DEPOTRANSFER` giriş veya çıkış fişi | PUT ve DELETE 409 |
| Sipariş, masraf, üretim veya depo talebi bağlı satır | PUT ve DELETE 409 |
| Başlık yetkili, satır yetkisiz depoda | 403 |
| Stok dışı veya dövizli satır | DELETE 400 |
| Fiyat yetkisi olmayan kullanıcı, miktar değişikliği | Başarılı |
| Fiyat yetkisi olmayan kullanıcı, 10 → 12 | 403 |
| Fiyat yetkisi olmayan kullanıcı, 10 → 0 | Mevcut karara göre başarılı |
| Fiyatlı KUTU girişi → 0 | ERP ile fiyat, maliyet ve kart karşılaştırması |
| İki satırdan yalnız biri değişiyor | Diğer satırın tüm kayıtlı değerleri korunur |
| Aynı fişe eski sürümle ikinci PUT | İyimser kilit eklendiğinde 409 |
| Aynı kartta eşzamanlı POST ve PUT/DELETE | Kilitlenme ve kart toplamı kontrolü |
| Silme sırasında günlük yazımı başarısız | Başlık, satırlar, arşiv ve kart değişikliklerinin tamamı geri alınır |

**Düzeltme önceliğim:** Önce K1, K2 ve Y1–Y3 ile desteklenen bağımsız fiş kapsamını güvenceye almak. Ardından Y4–Y6 ile eşzamanlılığı düzeltmek, Y7–Y8 ile ortak kapsam doğrulamalarını tamamlamak ve yeni eşitlik koşusunu gerçekleştirmek.

Mevcut `fisduzen-1` kanıtı geçerlidir. Kanıtın kapsadığı normal senaryolar başarılıdır. Bağlı belge güvenliği ve eşzamanlılık için ek kanıt gerekiyor.