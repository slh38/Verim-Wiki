# Stok yazma reçeteleri (Fornext Master izlemesi)

!!! info "Durum: izleniyor; kod yazılmadı (2026-11-26)"
    Fornext Master'ın (Verim) bir işlemde veritabanına ne yazdığı, demo kurulumunda ([Fornext Master demo](../inceleme/05-fornext-demo.md)) izlenerek çıkarılıyor. Her reçete iki kaynağa dayanır: SQL Server izlemesi (programın gönderdiği komutlar, parametreleriyle, trigger içindeki komutlar dahil) ve işlemden önce/sonra alınan tablo görüntülerinin farkı. API'nin yazma uçları bu reçetelere göre yazılacak (karar K3: belge bazlı komut, tek transaction).

## Yöntem

| Araç | Ne yapar |
|---|---|
| Extended Events oturumu `fornext_izleme` (`PC\MASTER`) | Uygulama adı `Master` olan bağlantıların `rpc_completed`, `sql_batch_completed`, `sp_statement_completed` (trigger/SP içi) ve hata olaylarını dosyaya yazar. |
| Tablo görüntüsü | `Verim_1` ve `VerimSQL`'in 20.000 satıra kadar bütün tablolarının tam içeriği (salt okuma). İki görüntünün farkı eklenen, silinen ve değişen satırları kolon kolon verir. |

Program boşta beklerken yalnız dakikada bir `VerimSQL.KULLANICIZAMANI` satırını güncelliyor (oturum süresi); reçetelerde bu gürültü sayılmaz.

## 1. Stok kartı ekleme

> **Kanıt (2026-12-13):** API ile ERP aynı satırları yazıyor, günlük veritabanıyla aynı, tekrar güvenli: `data/esitlik/stokyasam-3.md` (yetkisiz 403 dahil) ([doğrulama standardı](yazma-dogrulama.md)).

**Yapılan:** Stok kartı ekranında yeni kart: ad "DOLMA KALEM", birim Adet, KDV %20, açıklama, ve kart ekranından yeni stok grubu "KIRTASİYE" açıldı. Barkod, fiyat, kategori girilmedi.

**Programın sırası:**

1. **Ekran açılışı (okuma):** `STOKKART`, `BIRIMCARPAN`, `BIRIMTANIMDT`, `STOKBOYUT`, `STOKRESIM`, `FN$StokHareketleri`, `OZELLIST`, `PLASIYER`, `STOKKATEGORI` + `FN$KategoriAgaci`; `VerimSQL.DISPLAYFORMAT` / `ALTTOPLA2` (grid görünümü).
2. **Stok grubu ekleme** (grup açılır listesinden yeni değer): `INSERT OZELLIST (TURU, OZELKOD) VALUES ('Stokkart_StokGrubu_FID', 'KIRTASİYE')` → `OzelList_ID` = 7. Öncesinde `SELECT COUNT(*) FROM OZELLIST WHERE TURU = … AND OZELKOD = …` ile tekrar denetimi.
    - Trigger 🟧 `__MARKA_Insert`: yalnız `TURU = 'Stokkart_Markasi_FID'` (marka) ise `__AKTARIM`'a ticimax ve woo satırı ekler; stok grubunda bir şey yapmaz.
3. **Stok kodu:** Program `SELECT STOKKODU FROM STOKKART WHERE STOKKODU LIKE ? ORDER BY STOKKODU` ile son kodu okuyup bir sonrakini **istemcide** üretiyor (`00003`). Kaydetmeden önce `SELECT STOKKODU FROM Stokkart WHERE STOKKODU = ?` ile tekillik denetimi.
4. **Zorunlu alanlar:** `VerimSQL.BOSOLAMAZ` (`TabloAdi = 'STOKKART'`, firma ve kullanıcı bazında) okunur. Demoda boş.
5. **Kart:** `INSERT STOKKART` (aşağıdaki kolonlar), `SELECT SCOPE_IDENTITY()` → `StokKart_ID` = 3.
    - Trigger 🟧 `__STOKKART_Insert`: yalnız `WebteYayinla = 1` ise `__AKTARIM`'a `(Kart_Id, 9, 'insert', 'ticimax')` ekler. Burada 0, bir şey yazmadı.
6. **Değişiklik kaydı:** `INSERT TABLODEGKISI (DOSYAADI = 'STOKKART ', EKLEMETARIHI = bugün 00:00, EKLEMESAATI = 'ss:dd:nn', EK_KULLANICI_ID, EK_KULLANICIADI, Tablo_FID = StokKart_ID)`. `DOSYAADI` sonunda boşluk var (`'STOKKART '`, char alan). Öncesinde aynı anahtarla var mı diye okunur.
7. **Etiket temizliği:** `DELETE STOKKARTETIKETDEGER WHERE StokKart_FID = 3 AND StokEtiket_FID NOT IN (kartın StokEtiket_FID / StokEtiket2_FID)`. 0 satır sildi, ama trigger `TGR_STOKKARTETIKETDEGER_After_Delete` yine de `rpr_DELETEDRECORDS`'a `DeletedRecord_ID = NULL` olan bir satır yazdı (çekirdek hata: satır sayısına bakmıyor).
8. Kart yeniden okunur, `FN$StokHareketleri(3)` ile hareket sekmesi doldurulur.

**`INSERT STOKKART` kolonları (programın gönderdiği):**

| Kolon | Değer | Not |
|---|---|---|
| `STOKKODU` | `'00003'` | İstemcide üretilen sıradaki kod |
| `STOKADI` | `'DOLMA KALEM'` | |
| `BIRIMA` | `'Adet'` | Birim adı (metin) |
| `BirimTanim_FID`, `BIRIMTANIMKODU`, `BIRIMTANIMADI` | `1`, `'01'`, `'Adet'` | `BIRIMTANIM` kaydından kopya |
| `VarsayilanBirim`, `WebVarsayilanBirim`, `WebListelemeBirimi` | `'Adet'` | |
| `WebListelemeBirimi_FID`, `WebSatisBirimi_FID` | `1` | |
| `WebListelemeBirimiCarpan`, `WebSatisBirimiCarpan` | `1` | |
| `KDV` | `20` | |
| `KDVDURUMU`, `KDVDURUMU2` | `'Kdv_H'` | Fiyat KDV hariç |
| `DOVIZTURU` | `'TL'` | |
| `IslemKodu` | `'ST_TicariMal'` | Stok türü |
| `StokGrubu_FID` | `7` | `OZELLIST` (TURU `Stokkart_StokGrubu_FID`) |
| `DurumKodu` | `'Aktif'` | |
| `ACIKLAMA` | metin | |
| `ENVANTEREDERI` | `NULL` | |
| `SERINOTAKIP` | `0` | |

Varsayılan değerden gelenler: `TEVKIFAT = 1`, `Upt_Flg = 1`, `WebteYayinla = 0`, `DurumKodu = 'Aktif'`, takım/lot/web bayrakları 0. `SatirVerNo` rowversion.

**Yazılan satırlar (önce/sonra farkı, başka değişiklik yok):** `OZELLIST` +1, `STOKKART` +1, `TABLODEGKISI` +1, `rpr_DELETEDRECORDS` +1. `FIYAT`, `BARKOD`, `BIRIMCARPAN`, `STOKBOYUT`, depo tablolarına yazılmadı (bu alanlar girilmedi).

**Önemli bulgular (API için):**

- **Transaction yok.** Program aynı kaydı farklı bağlantılardan yazıyor: grup ve değişiklik kaydı bir oturumdan, kart başka oturumdan, etiket temizliği üçüncü oturumdan; her komut kendi başına kalıcı. API bunları tek transaction içinde yazacak.
- **Stok kodu yarışa açık:** Kod istemcide "son kod + 1" ile üretiliyor; iki kullanıcı aynı anda kart açarsa çakışabilir. API'de kod üretimi transaction içinde, kilitle (`UPDLOCK, HOLDLOCK`) yapılmalı ya da kod istekte zorunlu olmalı.
- **Kopyalanan birim alanları:** Birim hem metin (`BIRIMA`, `VarsayilanBirim`, `BIRIMTANIMADI`) hem kimlik (`BirimTanim_FID`) olarak yazılıyor; API `BIRIMTANIM`'dan okuyup hepsini birlikte doldurmalı.
- **`TABLODEGKISI`:** Kim ne zaman ekledi kaydı; API da yazmalı (kullanıcı = oturumdaki Verim kullanıcısı).
- 🟧 `__` trigger'lar bu işlemde iz bırakmadı; ama `WebteYayinla = 1` ya da marka eklenirse `__AKTARIM`'a pazar yeri aktarım satırı yazılır.

## 2. Barkodlu, fiyatlı, markalı stok kartı ekleme

**Yapılan:** "KURŞUN KALEM": KDV %10, barkod `8690000000017`, satış fiyatı 150 (KDV dahil), alış fiyatı 100 (KDV hariç), kart ekranından yeni marka (FABER CASTEL), renk (KIRMIZI), ölçü (BÜYÜK BOY); stok grubu KIRTASİYE, not, temin süresi 15 gün, garanti 12 ay.

**Programın sırası:**

1. **Liste değerleri (her biri anında, kaydetmeden önce):** `INSERT OZELLIST` ile `Stokkart_Markasi_FID` / FABER CASTEL (8), `Stokkart_Renk` / KIRMIZI (9), `Stokkart_Olcu` / BÜYÜK BOY (10).
    - Marka eklenince 🟧 `__MARKA_Insert` `__AKTARIM`'a `(Kart_Id = 8, Oncelik = 1, 'insert', 'ticimax')` ve `(…, 'woo')` yazdı: yeni marka pazar yeri aktarım kuyruğuna giriyor.
    - Kart iptal edilse de bu liste değerleri kalır.
2. **Fiyat sekmesi açılınca (yan etki, bkz. aşağıda "Yetki kodu dönüşümü"):** `VerimSQL`'de `UPDATE KULLANICIYETKI SET YetkiKodu = 'StokFiyatIsleme' WHERE YetkiKodu = 'StokMaliyetiIzleme'` (3 satır).
3. **Barkod sekmesi:** `DELETE BARKOD WHERE StokKart_FID IS NULL` (genel temizlik; bütün tabloda).
4. **Kaydet:**
    1. `INSERT STOKKART` (30 kolon): ekleme 1'deki kolonlar + `BARKODU` (ilk barkod kartta da metin olarak tutuluyor), `Markasi_FID` = 8, `Renk` = 'KIRMIZI', `Olcu` = 'BÜYÜK BOY' (renk ve ölçü **metin**; `OZELLIST` yalnız seçim listesi), `NOTLAR` (text), `TeminSuresiGun`, `GarantiSuresi`. `STOKKODU` = '00003': silinen kartın kodu yeniden verildi (son kod + 1).
    2. `INSERT TABLODEGKISI` (ekleme 1 gibi).
    3. `INSERT FIYAT` × 2, başka bir oturumdan:

        | Kolon | Satış | Alış |
        |---|---|---|
        | `FiyatGrubu_FID` / `FiyatGrubuSiraNo` | 1 / 1 | 2 / 2 |
        | `FiyatTurKodu` | `Satis_Fiyati` | `Alis_Fiyati` |
        | `BirimFiyati` | 150 | 100 |
        | `KdvDurumKodu` | `Kdv_Dahil` | `Kdv_Haric` |
        | `Birimi`, `ParaBirimi` | 'Adet', 'TL' | 'Adet', 'TL' |
        | `BirimTanim_FID`, `BirimTanimDT_FID`, `AnaBirimCarpani` | 1, 1, 1 | 1, 1, 1 |
        | `DegismeZamani` | fiyatın ekranda girildiği an (istemci saati) | aynı |

    4. `DELETE BARKOD WHERE StokKart_FID IS NULL`, sonra `INSERT BARKOD (StokKart_FID = 4, TURU = '-', BARKODU, BIRIMI = 'Adet', DEPARTMANID = NULL, DegismeZamani)`.
    5. Etiket temizliği (ekleme 1, adım 7; yine boş `rpr_DELETEDRECORDS` satırı).

**Yazılan satırlar:** `OZELLIST` +3, `__AKTARIM` +2, `STOKKART` +1, `FIYAT` +2, `BARKOD` +1, `TABLODEGKISI` +1, `rpr_DELETEDRECORDS` +1; `VerimSQL.KULLANICIYETKI` 3 satır değişti. Renk/ölçü için `STOKBOYUT` (varyant) satırı açılmadı.

**API için:**

- Kart, fiyatlar ve barkod üç ayrı oturumdan ayrı ayrı yazılıyor; API tek transaction.
- Barkod iki yerde: `STOKKART.BARKODU` (ilk barkod) ve `BARKOD` satırı. İkisi birlikte yazılmalı; barkod tekilliği (başka kartta var mı) API'de denetlenmeli.
- Fiyat grubu sabit kodlanmamalı: `FIYATGRUBU` tablosundan satış/alış grubunun kimliği ve sırası okunmalı.
- Marka, renk, ölçü: API yeni liste değeri açacaksa `OZELLIST`'e yazar; marka açmanın pazar yeri kuyruğuna (`__AKTARIM`) satır düşürdüğü bilinmeli.
- **Yetki kodu dönüşümü (önemli):** Fiyat sekmesi her açıldığında program `StokMaliyetiIzleme` yetkisini bütün kullanıcılarda `StokFiyatIsleme`'ye çeviriyor. Müşterilerde sonuç: `StokMaliyetiIzleme` satırı hiç kalmamış ve `StokFiyatIsleme` çift kayıtlı (tıpış 122, Brango 253, Elitra 177, Adım 22, Zelmira 18 kullanıcı×firma çifti). Emin helal'de henüz olmamış (230 `StokMaliyetiIzleme`, çift yok). Bu, [Giriş ve yetki](yetki.md) sayfasındaki "çift yetki satırları" sorusunun kaynağı. Rapor ürünü maliyet için `MaliyetIzleme` kullandığından etkilenmez.

## 3. Stok kartı silme

> **Kanıt (2026-12-13):** API ile ERP aynı satırları yazıyor, günlük veritabanıyla aynı, tekrar güvenli: `data/esitlik/stokyasam-3.md` (yetkisiz 403 dahil) ([doğrulama standardı](yazma-dogrulama.md)).

**Yapılan:** Hareketsiz "DOLMA KALEM" kartı (`StokKart_ID` = 3) stok kartı ekranından silindi.

**Programın sırası:**

1. **Hareket denetimi (okuma):** `FN$StokHareketleri(3)` (hareket sekmesi) ve şu sayımlar: `SELECT COUNT(...) FROM SIPARISDT / DEPOSAYDT / URETIMDT / URETIMRCTDT WHERE StokKart_FID = 3`. `FATURADT` ve `STOKFISIDT` için ayrı sayım yok; bunlar `FN$StokHareketleri` ile denetleniyor (fonksiyon `FATURADT` ∪ `STOKFISIDT` okuyor).
    **Doğrulandı (2026-11-26):** Hareketli KURŞUN KALEM (`ST_MalSayimi` fişi, bölüm 5) silinmek istendi. Program yalnız `FN$StokHareketleri(4)` çalıştırdı (1 satır), "hareket gören stok silinemez" uyarısı verdi; sipariş/sayım/üretim sayımlarına ve `DELETE`'e hiç geçmedi. Yani sıra: önce `FN$StokHareketleri`, boşsa sayımlar, hepsi boşsa silme. Kullanıcıya görünen engel istemcide.
    **Düzeltme (2026-12-12, Codex denetimi + katalog sorgusu):** Veritabanında da engel var. `FATURADT`, `STOKFISIDT` ve `SIPARISDT`'den `STOKKART`'a yabancı anahtar (`NO_ACTION`, etkin, güvenilir) demo dahil 7 veritabanında (Verim_21, Brango, Elitra, Mezbaha, Zelmira, Adım, DBMobilya) aynı. `TGR_STOKKART_InsteadOf_Delete` önce `FIYAT`/`BARKOD`/`STOKBOYUT`'u siler, sonra `DELETE STOKKART` FK hatasına düşer; trigger içindeki hata bütün komutu geri alır, yani fiyat/barkod da yerinde kalır. **FK olmayanlar:** `DEPOSAYDT`, `URETIMDT`, `URETIMRCTDT` (ve `ALTSTOK`) kartı göstermesine rağmen korunmaz; bunlar için engel yalnız istemcideki sayımlar.
2. **Silme:** Tek komut, `DELETE FROM STOKKART WHERE StokKart_ID = 3`. Gerisini trigger zinciri yapar (aynı komut içinde, yani kendi içinde atomik):
    - `TGR_STOKKART_InsteadOf_Delete` (çekirdek): `FIYAT` (onun da `TGR_FIYAT_InsteadOf_Delete`'i var), `BARKOD`, `STOKBOYUT` satırlarını, sonra kartı, sonra `TAKIMURUN` bağlarını siler.
    - `TGR_STOKKART_After_Delete`: `rpr_DELETEDRECORDS`'a (`DeletedRecord_ID` = 3, `'STOKKART'`) yazar, `ALTERNATIFSTOK` bağlarını siler.
    - `TGR_ALTERNATIFSTOK_After_Delete`: `rpr_STOKALTERNATIFLERI` temizliği ve `STOKKART.miAlternatifiVar = 0` güncellemesi. Bu güncelleme 🟧 `__J_STOK_UPDATE` ve 🟧 `__STOKKART_Update` trigger'larını boşuna çalıştırır (0 satır, iz bırakmadı).
    - `TGR_TAKIMURUN_After_Delete`: 0 satır silinmesine rağmen `rpr_DELETEDRECORDS`'a `DeletedRecord_ID = NULL`, `'TAKIMURUN'` satırı yazdı (ekleme adım 7'deki hatanın aynısı).
3. **Silme kaydı:** Ayrı komutla `INSERT SILINEN (BelgeAdi = 'STOKKART', Belge_ID = 3, Kullanici_FID = 1, Tarih = bugün 00:00, Saat = 'ss:dd:nn', IslemKodu = '')`.

**Yazılan satırlar (önce/sonra farkı):** `STOKKART` −1, `SILINEN` +1, `rpr_DELETEDRECORDS` +2 (biri boş kimlikli). **Silinmeyenler:** kartla açılan `OZELLIST` grubu (KIRTASİYE) ve `TABLODEGKISI` satırı (`Tablo_FID` = 3) yerinde kalıyor.

**API için:**

- Silme, `DELETE STOKKART` ile yapılmalı; bağlı fiyat, barkod, boyut, takım ve alternatif temizliğini çekirdek trigger'lar yapıyor, API bunları ayrıca silmemeli.
- `SILINEN` kaydı ayrı komut; API bunu aynı transaction içinde yazmalı.
- Fatura, stok fişi ve sipariş satırı olan kartı veritabanı FK ile reddeder; sayım (`DEPOSAYDT`), üretim (`URETIMDT`) ve üretim reçetesi (`URETIMRCTDT`) satırı olan kartı **reddetmez** (yetim satır kalır). API silmeden önce programın denetimini (`FN$StokHareketleri`, sipariş, sayım, üretim, üretim reçetesi) aynı transaction içinde, kartı `UPDLOCK` ile kilitleyerek yapmalı ve anlaşılır hata dönmeli; FK hatası (547) yine de yakalanıp aynı hataya çevrilmeli.

## 4. Mal sayımı (depo sayımı)

**Yapılan:** Stok fişleri ekranında sağ tık → Yeni → **Mal Sayımı**; KURŞUN KALEM (`StokKart_ID` = 4) için Merkez Depo'da 10 adet sayıldı.

**Programın sırası:**

1. Menü önce bir stok fişi açmaya başlıyor: `BELGESERISI` (`IslemKodu = 'ST_MalSayimi'`) okunup `SP$GetLastSeriNo 'STOKFISI', 'IRSALIYENO', 'FİS0000000/', 'ST_MalSayimi'` ile sıradaki fiş no (`FİS0000000/00001`) hesaplanıyor. Bu numara yazılmadı; ekran sayım ekranına (`DEPOSAY` / `SAYDETAY`) geçti. `SP$GetLastSeriNo` yalnız okuyor (sorgu ve `SP$CheckSeriNo` döngüsü).
2. Kayıtta (tek oturum, transaction yok):
    - `INSERT DEPOSAY (TARIH, DEPOADI, Depolar_FID, MEVCUTEDERI, SAYIMEDERI, SATISEDERI, KdvDurumKodu = 'Kdv_Haric')`, `SCOPE_IDENTITY()` ile kimlik alınıyor.
    - `INSERT DEPOSAYDT`: `DepoSay_FID`, `Depolar_FID`, `StokKart_FID`, `STOKADI`, `STOKKODU`, `MEVCUT` (program hesaplıyor, burada 0), `SAYIMMEVCUDU` = `SAYILAN` = 10, `FARK` = 10, `SATIR = '0-00001'`, `BIRIMI`/`ANABIRIM` = 'Adet', `REFCARP` = 1, `PARABIRIMI`/`STOKDOVIZI` = 'TL', `KDV`. Değer alanları (`MEVCUTEDERI`, `SAYIMEDERI`, `SATISEDERI`) 0.
    - `UPDATE DEPOSAY SET Sayilan = 10, SayilanAnaBirim = 10, ...` (başlık toplamı, iyimser kilitle: `WHERE` eski değerleri içeriyor).
3. Ekran açılışında `SELECT * FROM toplamlar` hatası (208, nesne yok) görüldü; programın yuttuğu zararsız bir hata.

**Sonuç:** Yalnız `DEPOSAY` +1, `DEPOSAYDT` +1. **Stok fişi açılmadı, stok miktarı değişmedi.** Bu, sahadaki veriyle uyumlu: sayım ancak "stoğa aktar" ile `ST_MalSayimi` stok fişine dönüşür ve `DEPOSAY.StokFisi_FID` dolar (bkz. [Depo akışı](../akislar/depo.md)). Trigger çalışmadı.

**API için:**

- Sayım girişi (ör. el terminali) yalnız `DEPOSAY` + `DEPOSAYDT` yazar; stoğa etkisi yoktur, iki tablo tek transaction'da yazılmalı.
- `MEVCUT`/`FARK` sayım anındaki mevcuda göre hesaplanmalı; stoğa aktarım ayrı bir komuttur (bölüm 5).

## 5. Sayımı stoğa aktarma (stok fişi `ST_MalSayimi`)

**Yapılan:** Bölüm 4'teki sayım (`DepoSay_ID` = 3) stoğa aktarıldı. Program önce yeniden başlatıldı; aktarım 2 saniyede tamamlandı.

**Programın sırası:**

1. **Fiş no:** `BELGESERISI` (`ST_MalSayimi`) + `SP$GetLastSeriNo 'STOKFISI', 'IRSALIYENO', 'FİS0000000/', 'ST_MalSayimi'` → `FİS0000000/00001` (yalnız okuma).
2. **Başlık (oturum A):** `INSERT STOKFISI` 31 kolon: `IRSALIYENO`, `TARIH`, `DONEM` ('Kasım'), `DONEMNO` ('2026_11'), `SAAT`, `Depolar_FID`, `ISLEMKODU = 'ST_MalSayimi'`, `GC_Tipi = 1` (giriş), `KdvDurumKodu = 'Kdv_Haric'`, `ToplamMiktar` = `ToplamReferansMiktar` = 10, tutarlar 0, `StokFisi_UUID` (programın ürettiği GUID). Toplamlar istemcide hesaplanıp ilk INSERT'te yazılıyor; sonradan başlık güncellemesi yok.
    - `TGR_STOKFISI_After_Insert` (çekirdek): yalnız `ST_UretimRezerve` + `Uretim_FID` için iş yapıyor; burada boş geçti.
3. **Satır (aynı oturum A):** `INSERT STOKFISIDT` 48 kolon: `StokFisi_FID`, `StokKart_FID`, `Depolar_FID`, `ISLEMTARIHI`, `TURU = 'Stok'`, `ACIKLAMA` (stok adı), `KODU` (stok kodu), `GIRENMIKTAR` = `MIKTARI` = 10 (sayım farkı; mevcut 0 olduğu için sayılanla aynı, ayrımı doğrulanacak `[veri karşılaştırması]`), `REFBIRIMI`/`BIRIMI` = 'Adet', `REFCARP` = 1, `BIRIMFIYAT`/`BIRIMMALIYET`/`DVZBIRIMMALIYETI` = 0, `IR_SATIR = '0-00001'`, `IS_IRSALIYEDEN = 1`, `TEVKIFAT = 1`, `ISLEMKODU`, `GC_Tipi = 1`, satır ve başlık UUID'leri. Tetiklenenler:
    - `TGR_STOKFISIDT_After_Insert` (çekirdek): son maliyeti (`View_STOKHAREKETLERI_KISA`, giriş türü hareketlerden en son sıfırdan farklı `DVZBIRIMMALIYETI`) bulup `UPDATE STOKKART SET GIREN += giren, CIKAN += çıkan, AlisMiktari = GIREN + giren, DovizToplamMaliyet += DVZTOPLAMMALIYET, ALISFIYATI = (maliyet > 0 ise maliyet), Upt_Flg = 2`. Depo transferi, depo talebi, üretim ve fatura bağlantıları için dallar var; burada hiçbiri çalışmadı.
    - Bu `STOKKART` güncellemesi 🟧 `__J_STOK_UPDATE` (Trendyol/Hepsiburada seçenekleri yok → çıktı) ve 🟧 `__STOKKART_Update` (pazar yeri tablolarına bakıp yazmadı) trigger'larını çalıştırdı.
    - 🟧 `__STOKFISIDT_INSERT`: `UPDATE STOKFISI SET TARIH = (satırın ISLEMTARIHI)`; sipariş bağlantısı yoksa başka iş yapmıyor.
4. **Sayım bağı (oturum B):** `UPDATE DEPOSAY SET StokFisi_FID = 25 WHERE DepoSay_ID = 3 AND StokFisi_FID IS NULL`.
5. **Ekleme kaydı (oturum B):** `INSERT TABLODEGKISI ('STOKFISI ', Tablo_FID = 25, ...)`. `DOSYAADI` sonunda boşluk var.

**Sonuç (önce/sonra farkı):** `STOKFISI` +1, `STOKFISIDT` +1, `DEPOSAY.StokFisi_FID` dolu, `TABLODEGKISI` +1; `STOKKART` (KURŞUN KALEM): `GIREN` 10, `CIKAN` 0, `AlisMiktari` 10, `DovizToplamMaliyet` 0, `Upt_Flg` 2. `MEVCUT`, `NetMiktar` ve `ORTMALIYET` hesaplanmış kolon:

- `MEVCUT = GIREN − CIKAN` (0 ise NULL).
- `ORTMALIYET = DovizToplamMaliyet / AlisMiktari`. `AlisMiktari` her girişte (sayım dahil) artıyor; **maliyetsiz sayım girişi ortalama maliyeti düşürür.** Bu, `ORTMALIYET`'in neden güvenilmez olduğunun bir kaynağı.

**API için:**

- Stok fişi `STOKFISI` → `STOKFISIDT` sırasıyla, aynı transaction'da yazılmalı; stok kartı toplamlarını (`GIREN`, `CIKAN`, maliyet) **trigger günceller, API güncellememeli**.
- `TGR_STOKFISIDT_After_Insert` ve `__STOKFISIDT_INSERT` değişkenleri `inserted`'dan **tek satır** varsayarak okuyor. Çok satırlı tek INSERT'te yalnız bir satır işlenir, kart toplamları bozulur. **Satırlar tek tek INSERT edilmeli** (program da böyle yapıyor).
- Başlık toplamları (`ToplamMiktar`, `TOPLAM`…) istemcide hesaplanıp yazılmalı; trigger hesaplamıyor.
- `__STOKFISIDT_INSERT` başlık `TARIH`'ini son satırın tarihine çekiyor; satır tarihleri başlıkla aynı verilmeli.
- Sayımdan gelen fişte `DEPOSAY.StokFisi_FID` aynı transaction'da güncellenmeli.

## 6. Sair giriş ve sair çıkış fişi

**Yapılan:** KURŞUN KALEM için sırayla dört fiş: sair giriş 1 adet (fiyatsız), sair çıkış 2 adet (fiyatsız), sair giriş 5 adet × 20 TL, sair çıkış 3 adet × 20 TL. KDV %10, `Kdv_Haric`.

**Yazma sırası** bölüm 5 ile aynı: fiş no (`SP$GetLastSeriNo`, salt okur) → `INSERT STOKFISI` → `INSERT STOKFISIDT` (tek tek) → ayrı oturumdan `INSERT TABLODEGKISI`. Transaction yok, hata görülmedi.

**Başlık (`STOKFISI`) farkları:**

| Alan | Sair giriş | Sair çıkış |
|---|---|---|
| `ISLEMKODU` / `ISLEMTIPI` | `ST_SairGiris` / 'Sair Giriş' | `ST_SairCikis` / 'Sair Çıkış' |
| `GC_Tipi` | 1 | 2 |
| `IRSALIYENO` | `0000000000000001`, `…02` | `0000000000000001`, `…02` (seri işlem koduna göre ayrı) |
| Tutar (5 × 20, 3 × 20) | `ARATOPLAM`/`TOPLAM` 100, `KDV` 10, `NETALACAK` = `TLALACAK` = `DOVIZALACAK` = `Alacak` = 110 | `TOPLAM` 60, `KDV` 6, `NETBORC` = `TLBORC` = `DOVIZBORC` = `Borc` = 66 |
| `ToplamMiktar` | 1 / 5 | 2 / 3 |

Girişte tutar **alacak**, çıkışta **borç** tarafına yazılıyor. `ACIKLAMA` kullanıcının girdiği açıklama.

**Satır (`STOKFISIDT`) farkları:** Girişte `GIRENMIKTAR`, çıkışta `CIKANMIKTAR` dolu; `MIKTARI` ikisinde de pozitif. Fiyatlı girişte `BIRIMFIYAT` = `DVZBIRIMFIYAT` = `ANABIRIMFIYAT` = `BIRIMMALIYET` = `DVZBIRIMMALIYETI` = 20, `TOPLAM` = `KDVSIZTOPLAM` = `STOKDOVIZEDERI` = `TOPLAMMALIYET` = `DVZTOPLAMMALIYET` = 100, `KDVTL` 10. **Çıkışta maliyet alanları boş** (`BIRIMMALIYET`, `DVZTOPLAMMALIYET` NULL); fiyat 20 yalnız `BIRIMFIYAT`/`TOPLAM`'da. Çıkışta `TOTALSTOK` = çıkan miktar (anlamı belirsiz `[veri karşılaştırması]`).

**Stok kartına etkisi (trigger, bölüm 5'teki `UPDATE STOKKART`):**

| | Önce | Sonra |
|---|---|---|
| `GIREN` / `CIKAN` / `MEVCUT` | 10 / 0 / 10 | 16 / 5 / 11 |
| `AlisMiktari` | 10 | 16 |
| `DovizToplamMaliyet` | 0 | 100 |
| `ORTMALIYET` (hesaplanmış) | 0 | **6,25** = 100 / 16 |
| `ALISFIYATI` | NULL | 20 (son maliyetli giriş) |

- `ORTMALIYET` hareketli ortalama **değil**: çıkışlar `AlisMiktari`'ni ve `DovizToplamMaliyet`'i düşürmüyor; maliyetsiz girişler (sayım 10, sair giriş 1) payda olarak sayılıyor. Gerçek ortalama alış maliyeti 20 iken kart 6,25 gösteriyor.
- Çıkışta stok yeterliliği denetimi görülmedi (stok yeterliydi; eksiye düşürme ayrıca denenmeli `[veri karşılaştırması]`).

**🟧 Sair girişte `__` zinciri:** `__STOKFISIDT_INSERT` (demo sürümü) fiş türü `ST_SairGiris` ise `UPDATE __REZERVSTOK SET StokSevkMiktari += miktar, DepoSevkMiktari −= miktar WHERE SiparisDT_FID = (satırın SiparisDT_FID'i)` çalıştırıyor (mobil sevkiyatta depodan stoğa rezerv aktarımı). Sipariş bağı yoksa 0 satır etkiliyor ama trigger zinciri yine de çalışıyor: `__REZERVUPDATE` → `UPDATE SIPARISDT ... WHERE SiparisDT_ID = NULL` → `TGR_SiparisDT_After_Update` → `STOKKART.REZERVMIKAR` / `BEKLENENSIPARIS` güncellemeleri ve `ALTSTOKSIPARIS` → her biri yine `__J_STOK_UPDATE` ve `__STOKKART_Update`. Veri değişmedi; yalnız gereksiz iş. `ST_SairCikis` ve `ST_MalSayimi`'de bu dal yok. `ST_UretimGiris`'te aynı trigger `__URETIM`/`__SIPARISURETIM` üzerinden sipariş karşılamasını yapıyor (üretim v2 için önemli).

**API için:**

- Sair giriş/çıkış = `STOKFISI` (`ISLEMKODU`, `ISLEMTIPI`, `GC_Tipi`) + `STOKFISIDT` (giriş `GIRENMIKTAR`, çıkış `CIKANMIKTAR`); başlık tutarları (alacak/borç tarafı) API'de hesaplanmalı.
- Fiyatlı girişte maliyet alanları (`BIRIMMALIYET`, `DVZBIRIMMALIYETI`, `TOPLAMMALIYET`, `DVZTOPLAMMALIYET`) dolu yazılmalı; kart maliyeti bunlardan güncelleniyor.
- Fiş numarası seri işlem koduna göre ayrı; `BELGESERISI` + `SP$GetLastSeriNo` mantığı API'de (okuyarak) taklit edilmeli, SP çağrılmamalı ya da çakışmaya karşı benzersizlik denetimi yapılmalı.
- Sair girişte siparişe bağ (`SiparisDT_FID`) verilirse 🟧 `__REZERVSTOK` ve sipariş durumu değişir; bağsız girişte değişmez.

## 7. Stoktan fazla çıkış (eksi stok)

**Yapılan:** Mevcudu 11 olan KURŞUN KALEM için 12 adet × 20 TL sair çıkış (`StokFisi_ID` = 30, `IRSALIYENO` `…03`).

**Sonuç:** Program **uyarmadan kaydetti**; mevcut −1 oldu (`CIKAN` 5 → 17, `MEVCUT` ve `NetMiktar` −1). Kayıt öncesinde mevcut okunmadı: izlemede `STOKKART` miktarına, `FN$StokHareketleri`'ne ya da depo bakiyesine bakan bir sorgu yok, yalnız seri no ve fiş yazımı var. Veritabanında da engel yok: `TGR_STOKFISIDT_After_Insert` toplamları denetimsiz güncelliyor, `MEVCUT` hesaplanmış kolon eksiye düşebiliyor. Bu, müşterilerde görülen büyük eksi bakiyelerle uyumlu (bkz. [Stok modülü](stok.md), Elitra hammaddeleri).

Çıkış satırında yine maliyet alanı yok; `ORTMALIYET` değişmedi (6,25).

**API için:**

- Verim'in davranışı eksi stoğa izin vermek. API varsayılanı bunu taklit etmeli; istenirse ayarla "eksi stok uyarısı / engeli" eklenebilir (kendi denetimimiz, `STOKKART.MEVCUT` ya da depo bazında hareket toplamı ile, aynı transaction içinde).
- Programda eksi stok uyarısını açan bir ayar olup olmadığı bilinmiyor `[proje sahibine soru]`.

## 8. "Stok Mevcudu Uyarısı" ayarı ve satış belgesinde mevcut denetimi

**Ayar:** Firma seçeneklerindeki "Kontroller → Stok Mevcudu Uyarısı" kutusu `Verim_1.SECENEK.STOKSEVIYE` alanına yazılıyor (işaretleyince `1`, kaldırınca `NULL`; program `sp_cursor` ile güncelliyor, `TGR_SECENEK_After_Update` yalnız masraf carisi ayarına bakıyor). Kutunun yanındaki ok menüsündeki "durdur / uyar / dokunma" seçimi veritabanına **yazılmadı**; muhtemelen bilgisayarda yerel tutuluyor `[proje sahibine soru]`.

**Stok fişi:** Ayar açıkken (`STOKSEVIYE = 1`, 2026-11-27 21:54) mevcudu −1 olan KURŞUN KALEM'e 1 ve 10 adetlik iki sair çıkış **uyarısız** kaydedildi; ayar kapatıldıktan sonra bir 10 adetlik çıkış daha. Mevcut −22. Stok fişlerinde mevcut hiç okunmuyor (bölüm 7).

**Satış belgesi:** Satış ekranında (izlemede `IR_Satis`, yani satış irsaliyesi seri numarası alındı) aynı stok için satır girilip kaydedilmek istendi; program "Stok mevcudu yeterli değil. devam edilsin mi ?" (Evet / Hayır) sorusunu gösterdi; belge **kaydedilmedi** (`IRSALIYE`/`FATURA` değişmedi). Proje sahibi: ok menüsünde **Uyar** seçili; Evet/Hayır sorusu "uyar" kipinin davranışı, "durdur" kipinde muhtemelen devam seçeneği yok `[denenecek]`. Kayıt denetimi sırası:

1. `VerimSQL.BOSOLAMAZ` (zorunlu alanlar, `TabloAdi = 'IRSALIYE'`).
2. `SELECT * FROM MEMSTOKMIKTAR` (boş tablo).
3. `SELECT SUM(GIREN), SUM(CIKAN) FROM FN$StokDepoMevcudu(StokKart_ID, Depolar_FID, Lokasyon)`: stok × depo × lokasyon mevcudu.
4. Bütün stoklar için depo/lokasyon mevcudu: `FATURADT` ∪ `STOKFISIDT`, `GIRENMIKTAR − CIKANMIKTAR`, `IRSALIYETARIHI <= belge tarihi`, `StokKart_FID, Depolar_FID, LOKASYON` bazında. (Her kayıtta bütün stokları toplayan ağır bir sorgu.)

Bu denetim, ayar kapalıyken (`STOKSEVIYE = NULL`, 21:55:17'den sonra) de çalıştı ve uyarı verdi. Veritabanında kutu kapalıyken (`STOKSEVIYE = NULL`) uyarının "uyar" kipinde çıkması, satış belgesi uyarısının yerel tutulan kip seçimine bağlı olduğunu düşündürüyor; `STOKSEVIYE`'nin tam etkisi bilinmiyor (ya başka bir denetim ya da program yeniden açılınca okunuyor) `[veri karşılaştırması]`.

**Uyarı/hatırlatma tabloları (mevcut denetimiyle ilgisi yok):**

| Tablo | Ne tutar | GeraPOSWeb |
|---|---|---|
| `ANIMSAT` (firma DB; VerimSQL'de eski kopya) | Kullanıcıya hatırlatma/görev (tarih-saat, atayan, atanan, cari, okundu). Program dakikada bir `ANIMSATICI < GETDATE()` ile okuyor | `api/Uyaris/ByKullaniciId` (oku, ekle), `api/Animsats/{id}` (güncelle): web'deki "uyarılar" bunlar |
| `STOKUYARI`, `CARIUYARI` | Stok/cari seçilince gösterilecek elle yazılmış mesaj (`Tipi`, `Mesaj`) | `api/Uyaris/ByStok/{id}`, `api/Uyaris/ByCari/{id}` |
| `VerimSQL.MESAJBOX` | Programın ekran metinleri (çeviri tablosu); "Stok mevcudu yeterli değil..." metni burada | — |
| 🟧 `__SECENEKLER` | GeraPOS/web için **kullanıcı başına** seçenekler: `NegatifStokSatis`, `SiparisDepoMevcutlari`, `LokasyonTakibiYap`, zorunlu alan denetimleri… | `api/Seceneklers/ByKullaniciId/{id}`; `NegatifStokSatis` kaynak kodda yalnız modelde tanımlı, kullanılmıyor |

Yani masaüstündeki "durdur / uyar" kipi bu tablolarda da yok; GeraPOS'un eksi stok ayarı ayrı (`__SECENEKLER.NegatifStokSatis`, kullanıcı başına).

**Yan bulgu:** Satış ekranında cari seçilince program `Update CARIKART Set DurumKodu = 'Aktif' Where CariKart_ID = 1` çalıştırıyor (belge kaydedilmese de; `TGR_CARIKART_After_Update` tetikleniyor). Pasif bir cariye belge kesilmeye başlanınca cari kendiliğinden aktifleşiyor olabilir.

**API için:**

- Mevcut denetimi belge türüne göre: Verim satış belgesinde depo + lokasyon mevcuduna bakıyor (belge tarihine kadarki hareketlerle), stok fişinde bakmıyor. API'de denetim aynı kaynaktan (`FATURADT` ∪ `STOKFISIDT`, depo + lokasyon, tarih ≤ belge tarihi) yapılmalı; `STOKKART.MEVCUT` depo ayrımı yapmadığı için yetmez.
- Davranış (durdur / uyar / izin ver) API ayarı olmalı; Verim'in seçimi veritabanında olmadığı için ondan okunamıyor.

## 9. Stok kartı düzenleme: pasif yapma (S4)

> **Kanıt (2026-12-13):** API ile ERP aynı satırları yazıyor, günlük veritabanıyla aynı, tekrar güvenli: `data/esitlik/stokyasam-3.md` (yetkisiz 403 dahil) ([doğrulama standardı](yazma-dogrulama.md)). Düzenlemede kanıtlanan: ad ve KDV değişikliği; pasif yapma ayrıca vakalanacak.

**Yapılan (2026-12-12):** Stok kartı ekranında iki kart Pasif yapılıp kaydedildi: `00002` (`StokKart_ID` = 2, hareketsiz) ve `00003` KURŞUN KALEM (`StokKart_ID` = 4, mevcut −22). İzleme: `tools/demo_iz.py 2026-12-12T11:34:00`.

**Ekran açılırken (kayıttan önce):** Stok listesi açılınca program şu DDL'i gönderiyor:

```sql
enable trigger StokFisiDTAfterUpdate On STOKFISIDT
enable trigger StokFisiDTAfterDelete On STOKFISIDT
disable trigger FaturaDTAfterUpdate On FATURADT
disable trigger FaturaDTAfterDelete On FATURADT
```

Yani bu dört çekirdek trigger'ın açık/kapalı durumu **programın son açılan ekranına ve ayarına bağlı**, veritabanında sabit değil. Bugünkü durum (salt okunur `sys.triggers`): `STOKFISIDT`'dekiler 9 veritabanının hepsinde açık; `FATURADT`'dekiler demo, Verim_21, Brango, Elitra, Adım, tıpış'ta kapalı, Mezbaha, Zelmira, DBMobilya'da açık. Bunlar `DEGISENSATIR` kuyruğunu dolduran trigger'lar (denetim H5).

**Kayıt sırası (her kart için aynı):**

1. **Denetim (okuma):** `BOSOLAMAZ` (zorunlu alanlar, kullanıcılı ve kullanıcısız), stok kodu tekrar denetimi `SELECT STOKKODU FROM STOKKART WHERE StokKart_ID <> 2 AND STOKKODU = '00002'` (iki kez). **Mevcut ya da hareket denetimi yok:** eksi mevcutlu kart da sorgusuz pasif oldu.
2. **Kart güncellemesi:** yalnız değişen kolonlar, iyimser kilitsiz:
   `UPDATE STOKKART SET ENVANTEREDERI = @P1, DurumKodu = 'Pasif' WHERE StokKart_ID = @P3`.
   `ENVANTEREDERI` program tarafından hesaplanıp her kayıtta yazılıyor: kart 4'te −440 = `MEVCUT` (−22) × `ALISFIYATI` (20); hareketsiz kartta NULL. `Upt_Flg`'e dokunulmuyor.
   Trigger'lar:
    - 🟧 `__J_STOK_UPDATE`: `DurumKodu` değiştiği için `UPDATE __URETIMRCT SET DurumKodu = 'Pasif' WHERE StokKart_FID = @id AND ISLEMKODU = 'Orjinal'` (demoda 0 satır; üretim reçetesi olan müşteride reçete de pasif olur). `__TYSECENEKLER`/`__HBSECENEKLER` boş, takım dalı çalışmadı.
    - 🟧 `__STOKKART_Update`: 11 pazar yeri tablosunda kartı aradı, hiçbirinde yok; `WebteYayinla` boş; `__AKTARIM`'a yazmadı.
3. **Değişiklik kaydı (ayrı oturum):** `UPDATE TABLODEGKISI SET DE_KULLANICI_ID = 1, DE_KULLANICIADI = 'master', DEGISMETARIHI = bugün 00:00, DEGISTIRMESAATI = 'ss:dd:nn' (yerel saat), Tablo_FID = @id WHERE TabloDegKisi_ID = @x` (kartın eklemede açılan satırı).
4. **Etiket temizliği (ayrı oturum, kayıttan sonra):**
    - kart 2: `DELETE FROM STOKKARTETIKETDEGER WHERE StokKart_FID = 2 AND StokEtiket_FID NOT IN (kartın StokEtiket_FID) AND StokEtiket_FID NOT IN (kartın StokEtiket2_FID)`
    - kart 4: `DELETE FROM STOKKARTETIKETDEGER WHERE StokKart_FID = 4` (koşulsuz)

    İki kayıtta farklı biçim çıktı; neye bağlı olduğu bilinmiyor. Her ikisi 0 satır sildi ama `TGR_STOKKARTETIKETDEGER_After_Delete` yine `rpr_DELETEDRECORDS`'a `DeletedRecord_ID = NULL` satırı yazdı (bölüm 3'teki `TAKIMURUN` hatasının aynısı).

**Yazılan satırlar:** `STOKKART` 2 satır (`DurumKodu`, `ENVANTEREDERI`), `TABLODEGKISI` 2 satır güncellendi, `rpr_DELETEDRECORDS` +2 (boş kimlikli). Başka tabloya yazılmadı.

**API için:**

- Pasif yapma: tek satır `UPDATE STOKKART SET DurumKodu = 'Pasif' WHERE StokKart_ID = @id` + `TABLODEGKISI` güncellemesi, tek transaction. `__URETIMRCT` yan etkisi beklenen davranış.
- `ENVANTEREDERI`'ni API yazmamalı ya da programla aynı formülle yazmalı: **karar gerekiyor** (alan raporlarda kullanılmıyor; program her kayıtta yeniden yazdığı için API'nin bırakması kalıcı tutarsızlık yaratmaz).
- Etiket temizliği taklit edilmez (koşulsuz biçimi etiket değerlerini siler).
- API trigger açıp kapatmaz; ama `FATURADT`/`STOKFISIDT` trigger'larının açık olup olmadığı müşteriye göre değiştiği için yazma ucu açılışta `sys.triggers` durumunu loglamalı.
- Açık: pasif kartın satışa/fişe girmesi programda engelleniyor mu (veritabanında engel yok).

### 9b. Ad, grup, KDV değiştirme ve aktif yapma

**Yapılan (2026-12-12):** KURŞUN KALEM (`StokKart_ID` = 4) kartında kart ekranından yeni grup "GENEL" açıldı; grup, KDV (%20) değiştirilip kart Aktif yapıldı, kaydedildi. Sonra ad "KURŞUN KALEM YENİ AD" yapılıp ayrıca kaydedildi. İzleme: `tools/demo_iz.py 2026-12-12T11:35:00`.

**Sıra:**

1. **Yeni grup (kart ekranından, kayıttan önce, ayrı oturum):** tekrar denetimi `SELECT COUNT(*) FROM OZELLIST WHERE TURU = 'Stokkart_StokGrubu_FID' AND OZELKOD = 'GENEL'`, sonra `INSERT OZELLIST (TURU, OZELKOD) VALUES ('Stokkart_StokGrubu_FID', 'GENEL'); SELECT SCOPE_IDENTITY()` → `OzelList_ID` 11. 🟧 `__MARKA_Insert` çalıştı, yalnız marka türünde iş yapıyor (bölüm 2 ile aynı). Kart kaydedilmeseydi grup yine kalırdı.
2. **Denetim:** bölüm 9 ile aynı (`BOSOLAMAZ`, stok kodu tekrarı).
3. **Kart güncellemesi:** yine yalnız değişen kolonlar + her seferinde `ENVANTEREDERI`:
    - 1. kayıt: `UPDATE STOKKART SET KDV = 20, ENVANTEREDERI = -440, StokGrubu_FID = 11, DurumKodu = 'Aktif' WHERE StokKart_ID = 4`
    - 2. kayıt: `UPDATE STOKKART SET STOKADI = 'KURŞUN KALEM YENİ AD', ENVANTEREDERI = -440 WHERE StokKart_ID = 4`

    Grup yalnız `StokGrubu_FID` ile tutuluyor; metin kolonu `GRUBU` NULL kalıyor. Aktif yapma pasif yapmanın tersi, aynı komut. Trigger'lar bölüm 9'daki gibi (`DurumKodu` değişince `__URETIMRCT`; pazar yeri kuyruğuna yazmadı).
4. **`TABLODEGKISI`** güncellemesi ve **etiket temizliği** (`DELETE FROM STOKKARTETIKETDEGER WHERE StokKart_FID = 4`, boş kimlikli `rpr_DELETEDRECORDS` satırı) her kayıtta tekrarlandı.

**Yazılan satırlar:** `OZELLIST` +1, `STOKKART` 2 güncelleme, `TABLODEGKISI` 2 güncelleme, `rpr_DELETEDRECORDS` +2.

**API için (kart düzenleme ucu):**

- Kart düzenleme: değişen alanlar tek `UPDATE STOKKART … WHERE StokKart_ID = @id` + `TABLODEGKISI`, tek transaction. Program iyimser kilit kullanmıyor (son yazan kazanır); API `SatirVerNo` ile eşzamanlı düzenlemeyi yakalamalı (istemci okuduğu `SatirVerNo`'yu geri gönderir, farklıysa 409).
- Grup/marka/renk gibi `OZELLIST` değerleri ayrı uçla eklenir (tür + kod tekrar denetimi, `UPDLOCK` altında); kart ucu yalnız var olan `OzelList_ID`'yi kabul eder ve türünü denetler.
- Yazılabilir alan listesi kapalı tutulur (ad, grup, marka, KDV, birim, açıklama, durum, fiyat alanları ayrı ucla). Stok toplam alanları (`GIREN`, `CIKAN`, `AlisMiktari`, `DovizToplamMaliyet`, `ALISFIYATI`) düzenleme ucunda yazılamaz.
- Açık: ana birim (`BIRIMA`) değiştirme hareketli kartta serbest mi; KDV değişikliği fiyatları etkiliyor mu (fiyat değiştirme izlemesinde, S5).

### 9c. Karta ek birim ekleme (KUTU = 10 Adet)

**Yapılan (2026-12-12):** KURŞUN KALEM (`StokKart_ID` = 4, ana birim Adet, mevcut −22) kartına çarpanı 10 olan "KUTU" birimi eklenip kaydedildi; ikinci kayıtta KUTU varsayılan birim oldu. İzleme: `tools/demo_iz.py 2026-12-12T11:38:10`.

**Sıra:**

1. **1. kayıt:** denetimler (`BOSOLAMAZ`, stok kodu), sonra kartın birim listesine yeni satır:
   `INSERT BIRIMTANIMDT (BirimTanim_FID, EFaturaBirimi, BIRIM, CARPAN, BOLEN, EN, BOY, YUKSEKLIK, AGIRLIK, ALAN, HACIM, Guncel, StokKart_FID) VALUES (NULL, '', 'KUTU', 10, NULL…, '+', 4); SELECT SCOPE_IDENTITY()` → `BirimTanimDT_ID` 3.
   Karta özel birim, birim setine (`BirimTanim_FID`) değil doğrudan karta (`StokKart_FID`) bağlanıyor. `RefCarpan` hesaplanan kolon (10). `BIRIMTANIMDT`'nin trigger'ı yok. `STOKKART` bu kayıtta güncellenmedi.
2. **2. kayıt (varsayılan birim):** `UPDATE STOKKART SET ENVANTEREDERI = -440, VarsayilanBirim = 'KUTU', VarsayilanBirim_FID = 3, VarsayilanBirimCarpan = 10 WHERE StokKart_ID = 4`. Ardından aynı değerlerle **iyimser kilitli** birim satırı güncellemesi: `UPDATE BIRIMTANIMDT SET … WHERE BirimTanimDT_ID = 3 AND <bütün eski değerler>` (değişiklik yok; program grid satırını yeniden yazıyor). `TABLODEGKISI` ve etiket temizliği her kayıtta tekrarlandı.
3. Kullanılmayanlar: eski birim kolonları `BIRIMB`, `BIRIMC`, `BIRIMBKAT`, `BIRIMCKAT` boş kaldı; `BIRIMCARPAN` tablosu yazılmadı.

**Dikkat:**

- **`EFaturaBirimi` boş yazıldı.** Bu birimle kesilecek e-Faturada birim kodu (UN/ECE, kutu için `BX`) eksik kalır. Müşterilerde karta özel birim: Brango 9 satırın 1'i, Mezbaha 9'un 9'u, DBMobilya 2'nin 2'si e-Fatura kodsuz (salt okunur sayım; `scriptler/efatura_birim_duzelt.sql` bu sorunun düzeltme betiği).
- `VarsayilanBirimCarpan`, `NetMiktar` hesaplanan kolonunda (`TedarikciMevcudu × VarsayilanBirimCarpan`) kullanılıyor; bu kartta `TedarikciMevcudu` boş, etkisi yok.
- Kart toplamları (`GIREN`, `CIKAN`, `MEVCUT`) ana birimde kalıyor; birim eklemek geçmiş hareketlere dokunmuyor.

**API için:**

- Birim ekleme ayrı uç (ya da kart ucunun alt listesi): `INSERT BIRIMTANIMDT` (karta bağlı, `Guncel = '+'`); aynı kartta aynı birim adı tekrar denetimi; **`EFaturaBirimi` zorunlu** (programdan sıkı, bilinçli fark).
- Varsayılan birim değişimi `STOKKART.VarsayilanBirim`, `VarsayilanBirim_FID`, `VarsayilanBirimCarpan` üçlüsü birlikte, birimin karta ait olduğu denetlenerek.
- Hareketlerde kullanılan birimin silinmesi/çarpanının değişmesi: izlenmedi, ilk sürümde API'de yok.

## 10. Fiyat değiştirme (S5)

**Yapılan (2026-12-12, toplu oturum 1):** KURŞUN KALEM (`StokKart_ID` 4) satış fiyatı 150 → 180 (KDV dahil), kart ekranından kaydedildi. İzleme `tools/demo_iz.py 2026-12-12T12:27:00`, fark `demo_anlik.py fark oturum1-oncesi oturum1-ara1`.

**Sıra (kart kaydı ile birlikte, her biri ayrı oturumdan):**

1. Kart kaydının olağan kısmı (bölüm 9): `UPDATE STOKKART SET ENVANTEREDERI` (yine −440), `UPDATE TABLODEGKISI` (değiştiren), birim satırını aynı değerlerle yeniden yazma, etiket temizliği.
2. `UPDATE FIYAT SET StokKart_FID = 4, BirimFiyati = 180, Upt_Flg = -1, DegismeZamani = <fiyatın ekranda girildiği istemci saati> WHERE Fiyat_ID = 1017`. Yalnız değişen fiyat satırı yazılıyor; alış fiyatı satırına dokunulmadı.
3. Tetiklenenler:
    - `TGR_FIYAT_After_Update` (çekirdek): fiyat, zam ya da indirim değiştiyse `INSERT FIYAT_UPT`. Bu satır yeni değerin kopyasıdır (`Fiyat_ID`, grup, kart, birim, `BirimFiyati` 180, `KdvDurumKodu`, `FiyatTurKodu`, birim tanımı, `UpdateZamani` sunucu saati). Fiyat değişiklik günlüğü; demo'daki ilk satır.
    - 🟧 `__FIYAT_Update` ve `__FIYAT_Update_fiyatModuluicin`: pazar yeri ve web carisi aktarımı; demo'da bütün pazar yerleri kapalı, satır yazmadı.

**Yazılan satırlar:** `FIYAT` ~1, `FIYAT_UPT` +1, `STOKKART` ~1 (`ENVANTEREDERI`, `SatirVerNo`), `TABLODEGKISI` ~1, `rpr_DELETEDRECORDS` +1 (boş etiket silme kaydı).

**API için:**

- Fiyat ucu: `UPDATE FIYAT SET BirimFiyati, Upt_Flg = -1, DegismeZamani = GETDATE() WHERE Fiyat_ID = @id AND StokKart_FID = @kart` (satır kartına ait olmalı). `FIYAT_UPT`'i trigger yazar; API yazmaz.
- `Upt_Flg = -1` programın "değişti" işareti; anlamı (aktarım bayrağı mı?) doğrulanmadı `[veri karşılaştırması]`. Program böyle yazdığı için API de aynısını yazar.
- Kartta fiyat satırı yoksa (yeni fiyat grubu) `INSERT FIYAT` gerekir; bölüm 2'deki kolonlarla. İlk sürümde yalnız var olan satırı güncelleme.
- `STOKKART.SATISFIYATI` gibi eski kart kolonları yazılmadı; fiyatın tek yeri `FIYAT`.

## 11. Barkod ekleme (S6)

**Yapılan:** KURŞUN KALEM'e KUTU birimi için iki barkod: biri programın ürettiği (`8690000010028`, "Otomatik üretildi..."), biri elle yazılan (`ekodbarkod`); iki ayrı kayıt.

**Sıra:**

1. Barkod sekmesi açılınca seçim listesi (`OZELLIST` `Barkod_Grubu_FID`).
2. **Barkod üret** (her tıklamada, kaydetmeden önce, ayrı oturumdan imleçle): `SECENEK.BARKODSAYACI` +1. Üç kez tıklandı → sayaç 1, 2, 3. Kaydedilmeyen numaralar geri alınmıyor (sayaç boşa artıyor). Barkod = `SECENEK.BARKODBASI` (`869000001`) + 3 haneli sayaç (`002`) + EAN-13 kontrol hanesi (`8`).
3. **Kaydet** (her biri ayrı oturum, transaction yok):
    1. Elle yazılan her barkod için tekrar denetimi: `SELECT COUNT(BARKODU), StokKart_FID FROM BARKOD WHERE BARKODU = '<değer>' GROUP BY StokKart_FID` (metin birleştirilmiş SQL, parametresiz).
    2. `DELETE BARKOD WHERE StokKart_FID IS NULL` (tablo geneli temizlik, bölüm 2'deki gibi).
    3. `UPDATE STOKKART SET BARKODU = <son eklenen barkod>, ENVANTEREDERI = -440`. Kartın `BARKODU` alanı her yeni barkodda **son eklenen**le değişti (`8690000000017` → `8690000010028` → `ekodbarkod`); "ilk barkod" değil.
    4. `UPDATE TABLODEGKISI`, birim satırını yeniden yazma.
    5. `INSERT BARKOD (StokKart_FID, ACIKLAMA, TURU = '-', BARKODU, BIRIMI = 'KUTU', DEPARTMANID = NULL, DegismeZamani = istemci saati)`. `ACIKLAMA` yalnız üretilen barkodda dolu.
    6. Etiket temizliği.
4. `TRG_BARKOD_After_Insert_Update` (çekirdek): bütün `BARKOD` tablosunda sekme, satır başı ya da yeni satır içeren barkodları bu karakterden itibaren kesiyor (tablo geneli tarama, her eklemede).

**Dikkat:**

- `BARKOD.BARKODU` üzerinde **tekillik indeksi yok**. Program denetimi kilitsiz ve kayıttan ayrı oturumda; aynı anda iki kayıt aynı barkodu alabilir.
- Barkod birimi (`BIRIMI`) karta özel birim adıyla eşleşiyor (KUTU); satışta barkod okutulunca birim ve çarpan buradan geliyor (doğrulanacak, S8 benzeri satış izlemesi).
- Kayıtlı bir barkodun silinmesi bu oturumda izlenmedi: 12:28:15'te denetlenen `dsafmjkgjfdsa` kaydedilmeden satırdan silindi. Kayıtlı barkod silme ayrı izlenecek.

**API için:**

- Barkod ekleme ucu: barkodu kırp (boşluk ve kontrol karakteri yok), `sp_getapplock('BARKOD:<değer>')` ve `UPDLOCK, HOLDLOCK` altında bütün tabloda tekrar denetimi, `INSERT BARKOD`, `UPDATE STOKKART SET BARKODU`. Birim, kartın ana birimi ya da karta/birim setine ait birim olmalı.
- `STOKKART.BARKODU`'nu her eklemede değiştirmek programın davranışı; API de aynı (son eklenen). Proje sahibine sorulacak: kartta görünen barkod "son eklenen" mi olmalı?
- Barkod üretme: API `BARKODSAYACI`'nı ekleme ile aynı transaction'da, kilit altında artırır (programdaki boşa artışı ve yarışı yapmaz). İlk sürümde yalnız verilen barkodu ekleme; üretim sonra.
- `DELETE BARKOD WHERE StokKart_FID IS NULL` API'de yapılmaz (genel silme).

### 11b. Kayıtlı barkod silme (S6)

**Yapılan (Claude, ERP'yi kendisi kullanarak, 2026-12-12 15:42):** KURŞUN KALEM kartı → Barkod Tanımları → `ekodbarkod` (`Barkod_ID` 7) seç → Barkod Sil → "Evet" → Kaydet.

**Sıra:**

1. **"Barkod Sil" onayında, kaydetmeden önce** (ayrı oturum): `INSERT SILINEN (BelgeAdi = 'BARKOD', Belge_ID = 7, Kullanici_FID, Tarih, Saat, BagliKart_FID = 4, Aciklama = <barkod>)`. Barkod bu anda silinmedi. Kart sonra "Vazgeç" ile kapatılsaydı `SILINEN` silinmemiş bir barkodu gösterirdi (programın tutarsızlığı).
2. **Kaydet:** `UPDATE STOKKART SET BARKODU = <kalan son barkod>, ENVANTEREDERI` (bu kez 912 = 48 × 19), `UPDATE TABLODEGKISI`, birim satırını yeniden yazma, `DELETE BARKOD WHERE Barkod_ID = 7`, etiket temizliği. `BARKOD`'un silme trigger'ı yok.

**Yazılan satırlar:** `BARKOD` −1, `SILINEN` +1, `STOKKART` ~1 (`BARKODU` `ekodbarkod` → `8690000010028`), `TABLODEGKISI` ~1, `rpr_DELETEDRECORDS` +1.

**API için:** barkod silme ucu tek transaction: barkodun karta ait olduğunu denetle → `DELETE BARKOD WHERE Barkod_ID = @id AND StokKart_FID = @kart` → `SILINEN` (programdaki kolonlarla, `BagliKart_FID` ve `Aciklama` = barkod) → kartın `BARKODU`'nu kalan barkodlardan sonuncuya (en büyük `Barkod_ID`) ya da hiç kalmadıysa NULL'a çek. Barkod satışta kullanılmış olsa da silmeye engel yok (hareketler barkodu metin olarak tutuyor, `Barkod_ID` bağı yok; doğrulanacak).

## 12. KUTU birimli sair giriş fişi (S8)

**Yapılan:** KURŞUN KALEM, sair giriş, **5 KUTU × 190 TL** (KUTU = 10 Adet), KDV %20, `Kdv_Haric`, Merkez depo. Fiş `StokFisi_ID` 34, no `0000000000000003`. Proje sahibi iki satır girip kaydettiğini söyledi; veritabanına ve ekrana tek satır yazıldı (fiş yeniden açılınca da tek satır). İkinci satırın neden düştüğü belirlenemedi: program satır girişinde veritabanına gitmiyor, ikinci satırın içeriği izlenemiyor (büyük olasılıkla kodu ya da miktarı eksik kaldı ve program sessizce attı). **API kuralı:** geçersiz satır varsa bütün fiş 400 ile reddedilir, satır sessizce atılmaz.

**İki satırlı tekrar (Claude, ERP'yi kendisi kullanarak, 2026-12-12 15:41):** fiş 35, `…0004`: KURŞUN KALEM 2 KUTU × 190 + Deneme Ürün 3 Adet (fiyatsız). İki satır da yazıldı:

- `INSERT STOKFISI`, sonra satırlar **tek tek** `INSERT STOKFISIDT` (her birinde trigger zinciri ayrı çalışıyor), sonra `TABLODEGKISI`.
- Satır sırası `IR_SATIR`: `0-00001`, `0-00002`.
- Başlık `ToplamMiktar` = 5 = girilen miktarların **birim gözetmeden** toplamı (2 KUTU + 3 Adet; anlamsız ama program böyle), `ToplamReferansMiktar` = 23 = ana birimde (20 + 3). API ikisini de aynı biçimde hesaplar.
- Fiyatsız satırda maliyet alanları 0 (NULL değil), `ANABIRIMFIYAT` boş.
- `TABLODEGKISI.DOSYAADI` bu kez `'STOKFISI '` (sonda boşluk); fiş 34'te `'STOKFISI'` idi. Arama `=` ile yapıldığı için fark etmiyor; API sonda boşluklu yazar.

**Fiş ekranında "Yeni Ekle" (yanlış yol, kaçınılmalı):** Açık bir fişte "Yeni Ekle"ye basınca program **açık fişi sormadan yeniden kaydediyor** (`UPDATE STOKFISI`, `UPDATE STOKFISIDT`, `TABLODEGKISI` değiştiren; değer değişmese de trigger'lar çalışıp kartın `SonHareketTarihi`'ni dolduruyor). Yeni fişin başlığı temizlenmiyor: seri no ya eski fişin numarası (`…0003`) ya da bozuk (`000000000000000m`) kalıyor, saat eski fişin saati, alt toplamlar eski fişin tutarını içeriyor. Bu yolla kaydedilen fiş **aynı ya da bozuk seri numarası** alabilir. Doğru yol: fiş listesinde sağ tık → Yeni → Sair Giriş (seri `SP$GetLastSeriNo` ile yeniden alınıyor). API için: seri numarası her zaman sunucuda, kilit altında üretilir; istemciden gelen seri kabul edilecekse tekilliği denetlenir.

**Sıra** bölüm 6 ile aynı: son fiş no (`SELECT TOP(1) IRSALIYENO … WHERE ISLEMKODU = 'ST_SairGiris' ORDER BY StokFisi_ID DESC`) → `SP$GetLastSeriNo` (salt okur) → `INSERT STOKFISI` → `INSERT STOKFISIDT` → ayrı oturumdan `INSERT TABLODEGKISI ('STOKFISI', …)`.

**Birim ve çarpan (denetim E10'u kapatır):**

| Alan | Değer | Anlamı |
|---|---|---|
| `BIRIMI` / `MIKTARI` | KUTU / 5 | girilen birim ve miktar |
| `REFBIRIMI` / `REFCARP` | Adet / 10 | ana birim ve çarpan |
| `GIRENMIKTAR` | **50** | **ana birimde** (`MIKTARI × REFCARP`) |
| `BIRIMFIYAT` / `DVZBIRIMFIYAT` | 190 | girilen birim (KUTU) fiyatı |
| `ANABIRIMFIYAT`, `BIRIMMALIYET`, `DVZBIRIMMALIYETI` | 19 | ana birim (Adet) fiyatı ve maliyeti |
| `TOPLAM`, `KDVSIZTOPLAM`, `STOKDOVIZEDERI`, `TOPLAMMALIYET`, `DVZTOPLAMMALIYET` | 950 | 5 × 190 |
| `KDV` / `KDVTL` | 20 / 190 | |

Başlık: `ToplamMiktar` 5 (girilen birimde), `ToplamReferansMiktar` 50 (ana birimde), `ARATOPLAM`/`TOPLAM` 950, `KDV` 190, `NETALACAK` = `TLALACAK` = `DOVIZALACAK` = `Alacak` = 1140.

**Kart etkisi (`TGR_STOKFISIDT_After_Insert`):** `GIREN` 16 → 66 ve `AlisMiktari` 16 → 66 (+50, ana birim), `MEVCUT` −22 → 28, `DovizToplamMaliyet` 100 → 1050 (+950), `ALISFIYATI` 20 → 19 (ana birim maliyeti), `ORTMALIYET` 6,25 → 15,909 (= 1050 / 66; bölüm 6'daki tanımla).

Sonuç: trigger `GIRENMIKTAR`'ı çarpmadan ekliyor ama program onu zaten ana birimde yazıyor; doğru. **Denetim E10 kapandı:** API `GIRENMIKTAR`/`CIKANMIKTAR`'ı ana birimde (`MIKTARI × REFCARP`), birim fiyatı girilen birimde, maliyet alanlarını ana birimde yazmalı.

🟧 Bölüm 6'daki `__STOKFISIDT_INSERT` zinciri (`__REZERVSTOK`, `SIPARISDT`) yine çalıştı, veri değiştirmedi.

## 13. Fiş düzenleme: miktar ve fiyat (S9)

**Yapılan (Claude, ERP'yi kendisi kullanarak, 2026-12-12 15:43):** fiş 35 açıldı (Enter), 1. satır 2 → 3 KUTU, 2. satır fiyat 0 → 12 TL, Kaydet.

**Sıra (tek oturum, transaction yok):**

1. `UPDATE STOKFISI SET <başlık toplamları: KDV, TOPLAM, ARATOPLAM, NETALACAK, TLALACAK, DOVIZALACAK, Alacak, ToplamMiktar, ToplamReferansMiktar …> WHERE StokFisi_ID = 35`.
2. Satırlar tek istekte **iki ayrı** `UPDATE STOKFISIDT … WHERE StokFisiDT_ID = @id` komutuyla güncellendi (yalnız değişen kolonlar ve bazı sabitler). Her komutta:
    - `StokFisiDTAfterUpdate` (çekirdek, açık): değişen satırı `DEGISENSATIR` için işaretliyor (bu kez satır yazmadı).
    - `TGR_STOKFISIDT_After_Update`: miktar değiştiyse kart toplamlarını **farkla** güncelliyor (`GIREN += yeni − eski`), sonra `ALISFIYATI`, `DovizToplamMaliyet`, `SonHareketTarihi`'ni yeniden hesaplıyor.
3. Ayrı oturumdan `UPDATE TABLODEGKISI` (değiştiren).

**Sonuç:** satır 34 `GIRENMIKTAR` 20 → 30 (ana birimde), maliyet toplamları 380 → 570; satır 35'te fiyat ve maliyet alanları 12/36, `ANABIRIMFIYAT` boş → 12. Kart 4 `GIREN` 86 → 96; kart 1 `ALISFIYATI` boş → 12, `ORTMALIYET` 12.

**API için:** fiş düzenleme = başlık `UPDATE` + değişen her satır için ayrı `UPDATE` (tek transaction, `SatirVerNo` ile iyimser kilit). Başlık toplamları satırlardan yeniden hesaplanır. Satır ekleme/silme/kart değiştirme bu oturumda izlenmedi (satır silme fiş silmede görüldü: bölüm 14).

## 14. Fiş silme (S10)

**Yapılan:** fiş 35 (iki satır) → listede sağ tık → Sil → "Evet".

**Sıra:**

1. Program yalnız `DELETE FROM STOKFISI WHERE StokFisi_ID = 35` gönderiyor (metin SQL).
2. `TGR_StokFisi_InsteadOf_Delete` (çekirdek): `DELETE FROM STOKFISIDT WHERE StokFisi_FID = 35` → her satır için `TGR_STOKFISIDT_InsteadOf_Delete` satırı tek tek siliyor; her satırda:
    - `StokFisiDTAfterDelete` (programın açıp kapattığı trigger, şu an açık): `INSERT DEGISENSATIR (StokFisiDT_FID, StokFisi_FID, StokKart_FID)`.
    - `TGR_STOKFISIDT_After_Delete`: kart toplamlarından düşüyor (`GIREN −= GIRENMIKTAR` …), `INSERT STOKFISIDT_DEL` (silinen satırın tam kopyası).
    - 🟧 `__STOKFISIDT_DELETE`: `__REZERVSTOK`/`SIPARISDT` zinciri (bağ yok, veri değişmedi).
3. Başlık: `INSERT STOKFISI_DEL` (kopya + `DeleteDateTime`), `DELETE STOKFISI`.
4. Ayrı oturumdan `INSERT SILINEN (BelgeAdi = 'STOKFISI', Belge_ID = 35, Kullanici_FID, Tarih, Saat, IslemKodu = 'ST_SairGiris')`. `TABLODEGKISI`'ye dokunulmadı.

**Yazılan satırlar:** `STOKFISI` −1, `STOKFISIDT` −2, `STOKFISI_DEL` +1, `STOKFISIDT_DEL` +2, `DEGISENSATIR` +2, `SILINEN` +1, `STOKKART` ~2.

**🟥 Denetim H4 canlı doğrulandı:** silmeden sonra kart 4'ün `ALISFIYATI` 19 → **NULL** oldu; oysa kartın 19 TL maliyetli başka girişi (fiş 34) duruyor. `SonHareketTarihi` 12.12 → 26.11'e geriledi (fiş 34 12.12 tarihli). Kart 1'de (başka hareketi yok) NULL doğru. Yani her fiş silme, kartın alış fiyatını siliyor. Düzeltme önerisi olarak kalır; API kart `ALISFIYATI`'nı kullanmaz (raporlar zaten hareketten hesaplıyor).

**API için:** fiş silme = tek transaction içinde `DELETE STOKFISI WHERE StokFisi_ID = @id` (satırları ve `_DEL` kopyalarını trigger'lar yapıyor; API satırları kendisi silmez) + `SILINEN`. Önce denetim: fiş başka belgeye bağlı mı (fatura, sayım aktarımı `DEPOSAY`, depo transferi karşı fişi) — bağlıysa 409. `DEGISENSATIR` satırlarını H5'teki SP siliyor; API dokunmaz.

## 15. Sayım, stoğa aktarma ve silme (S12, S13)

**Yapılan (Claude, ERP'yi kendisi kullanarak, 2026-12-12 15:45–15:47):** Depo Sayımları (şeritte çift tık) → Yeni Depo Sayımı → depo 1, KURŞUN KALEM (mevcut 28) sayılan **25 Adet** → Kaydet → sayımı aç → "Mal Sayım Fiş Oluştur" → Kaydet; ardından sayım fişini sil, sonra sayımı sil.

**Birim tuzağı:** satıra kart yazılınca birim **varsayılan birimden (KUTU)** geldi; 25 girildiğinde `SAYIMMEVCUDU` = 250 (25 × 10) hesaplandı, mevcut ise adet (28). Böyle kaydedilip aktarılsaydı stok 222 adet artardı. Birim elle Adet'e çevrildi. API için: sayım satırında birim zorunlu ve açık; varsayılan birim kullanılmaz, `SAYIMMEVCUDU = SAYILAN × REFCARP`.

**1. Sayım kaydı (tek oturum):** `INSERT DEPOSAY (TARIH, DEPOADI, Depolar_FID, MEVCUTEDERI, SAYIMEDERI, SATISEDERI, KdvDurumKodu)` → `INSERT DEPOSAYDT (DepoSay_FID, Depolar_FID, StokKart_FID, STOKADI, STOKKODU, MEVCUT = 28, SAYIMMEVCUDU = 25, FARK = -3, SAYILAN = 25, BIRIMI/ANABIRIM = 'Adet', REFCARP = 1, SATIR = '0-00001', TARIH, KDV, fiyat/değer alanları 0)` → `UPDATE DEPOSAY SET Sayilan = 25, SayilanAnaBirim = 25, <değerler> WHERE DepoSay_ID = 4 AND <eski değerler>` (iyimser kilit). `DEPOSAY` için `TABLODEGKISI` yazılmadı; seri numarası yok.

**2. Stoğa aktarma ("Mal Sayım Fiş Oluştur"):** fiş ekranı **fark** ile doldu: **`MIKTARI` = −3** (sayılan değil). Kaydet:

- `INSERT STOKFISI` (`ISLEMKODU = 'ST_MalSayimi'`, `IRSALIYENO = 'FİS0000000/00002'`: bu işlem türünün kendi seri biçimi, `GC_Tipi = 1`, `ToplamMiktar` −3, `ToplamReferansMiktar` 3, tutarlar 0).
- `INSERT STOKFISIDT`: **negatif fark `CIKANMIKTAR` = 3, `MIKTARI` = −3**, `GIRENMIKTAR` boş, `GC_Tipi` = 1 (çıkış olduğu hâlde), `TOTALSTOK` = 3, fiyat/maliyet 0. Kart: `CIKAN` 38 → 41, `MEVCUT` 28 → 25.
- `UPDATE DEPOSAY SET StokFisi_FID = 36 WHERE DepoSay_ID = 4 AND StokFisi_FID IS NULL` (aktarıldı işareti), sonra `TABLODEGKISI`.

Böylece bölüm 5'teki açık soru kapandı: **fişe sayım farkı yazılıyor**; pozitif fark `GIRENMIKTAR`, negatif fark `CIKANMIKTAR`. **E6 doğrulandı:** bağ fişten sonra ve `IS NULL` koşuluyla yazılıyor; aynı sayım ikinci kez aktarılırsa fiş yine oluşur, yalnız bağ kurulmaz (çift stok hareketi).

**3. Sayım fişini silme:** bölüm 14 ile aynı (`DELETE STOKFISI`, trigger zinciri, `_DEL` kopyaları, `SILINEN` `IslemKodu = 'ST_MalSayimi'`). **`DEPOSAY.StokFisi_FID` = 36 kaldı**: sayım, silinmiş fişi "aktarıldı" diye göstermeye devam ediyor (**E5 doğrulandı**). Program uyarı vermedi. Kart `ALISFIYATI` yine NULL oldu (H4).

**4. Sayımı silme:** `DELETE FROM DEPOSAY WHERE DepoSay_ID = 4` (metin SQL) → `DEPOSAYDT` hem cascade FK (`FK_DEPOSAYDT_DEPOSAY`) hem `TGR_DEPOSAY_After_Delete` ile siliniyor → `INSERT SILINEN (BelgeAdi = 'DEPOSAY', IslemKodu = '')`. Aktarılmış sayımı silerken fiş denetimi yapılıp yapılmadığı denenmedi (fiş önce silindi).

**API için:**

- Sayım ucu: `DEPOSAY` + `DEPOSAYDT` (mevcut sunucuda hesaplanır, birim açık) tek transaction.
- Aktarma ucu: kilit altında `DEPOSAY.StokFisi_FID IS NULL` denetimi **önce**; fiş (`ST_MalSayimi`, fark satırları) ve bağ aynı transaction'da; zaten aktarılmışsa 409.
- **Karar (proje sahibi, 2026-12-12):** sayım fişi silinince bağlı sayım **aktarılmamış duruma döner**: aynı transaction'da `UPDATE DEPOSAY SET StokFisi_FID = NULL WHERE StokFisi_FID = @fis` (programdan bilinçli fark, E5 düzeltmesi).
- Aktarılmış sayım (bağlı fişi duran) silinemez: 409.

## 16. Depo açma ve depo transferi (S15)

**Yapılan (Claude, ERP'de, 2026-12-12 15:48):** Depolar → Yeni Depo Ekle → kod `02`, ad "Yan Depo" → Kaydet → yetkili kullanıcılar penceresi (üçü işaretli) → Kaydet. Sonra Stok Fişleri → sağ tık → Yeni → Depo Transferi: çıkan Merkez Depo, giren Yan Depo, KURŞUN KALEM **1 KUTU** (fiyat 0) → Kaydet.

**Depo açma:**

- `INSERT DEPOLAR (DEPOADI, DEPOKODU)` → `Depolar_ID` 3 (ID 2 daha önce silinmiş).
- Sistem veritabanına: `INSERT VerimSQL..DEPOYETKISI (Firma_FID, Kullanici_FID, Depolar_FID, Yetkisi = 1)`, seçilen her kullanıcı için bir satır (burada 3). Rapor ürünü depo süzgecini buradan okuyor; API'den açılan depoda bu satırlar yazılmazsa depo kimseye görünmez. Depo için `TABLODEGKISI` yazılmadı.
- İki veritabanına yazıldığı için tek transaction değil; API'de iki ayrı bağlantı (ya da önce `VerimSQL` yetkisi ve telafi) gerekir. Açık soru.

**Depo transferi (fiş 37):**

- `INSERT STOKFISI` (`ISLEMKODU = 'ST_DepoTransferi'`, `ISLEMTIPI = 'Depo Transferi'`, `Depolar_FID = 1` çıkan, **`Depolar_FID2 = 3` giren**, `GC_Tipi = 2`, `IRSALIYENO = 'FİS0000000/00001'`: işlem türüne göre ayrı seri, `ToplamMiktar` 1, `ToplamReferansMiktar` 10, tutarlar 0).
- Program **tek satır** ekliyor: çıkış satırı (`Depolar_FID = 1`, `Depolar_FID2 = 3`, `CIKANMIKTAR = 10` ana birimde, `GIRENMIKTAR = 0`, `MIKTARI = 1`, `BIRIMI = 'KUTU'`, `REFCARP = 10`, `GC_Tipi = 2`).
- **Giriş satırını trigger üretiyor:** `TGR_STOKFISIDT_After_Insert` (çekirdek) aynı fişe ikinci satırı ekliyor: `Depolar_FID = 3`, `GIRENMIKTAR = 10`, `CIKANMIKTAR = 0`, **`StokFisiDT_FID = 37`** (çıkış satırına bağ). Bu satırda `IR_SATIR`, `TEVKIFAT`, `IS_IRSALIYEDEN`, `StokFisi_UUID`, `OTVTUTARI` boş.
- `STOKKART` **değişmedi** (`GIREN`/`CIKAN`/`MEVCUT` aynı): kart toplamı depo ayrımı yapmıyor, transfer net sıfır. Depo bazlı mevcut `STOKFISIDT` (ve fatura satırları) `Depolar_FID`'e göre toplanarak bulunur.
- Ayrı oturumdan `TABLODEGKISI` (`'STOKFISI '`).

**API için:**

- Transfer ucu yalnız çıkış satırını yazar; giriş satırını trigger'a bırakır (programla aynı). Yazdıktan sonra trigger'ın giriş satırını ürettiği (`StokFisiDT_FID` = çıkış satırı) aynı transaction içinde denetlenir; yoksa geri alınır (trigger kapalı/değişmiş müşteri).
- Çıkan ≠ giren depo. Çıkan depoda yeterli miktar denetimi programda görülmedi. **Karar (proje sahibi, 2026-12-12):** eksi depo mevcuduna izin verilebilir; API denetimi yapar ve **depo bazında ayarla** yönetilir (bazı depolarda izin, bazılarında engel → 409). Ayarın yeri (API ayarı mı, Verim'de bir alan mı) kodlamada belirlenecek.
- Transfer fişini düzenleme/silme izlenmedi: silmede `TGR_StokFisi_InsteadOf_Delete` iki satırı da siliyor olmalı (bölüm 14 zinciri), doğrulanacak.

## Uygulama (API, 2026-12-14): birim, liste değeri, grup ve durum (2.1 eksiği, 2.2)

**Uçlar** (kart ekle/düzenle/sil 2026-12-13'te `stokyasam-3` ile kanıtlandı):

- `POST /entegrasyon/stok/kart/{id}/birim` `{birim, carpan, eFaturaBirimi, varsayilan?}` → 201. Yetki `StokDegistirme`. Aynı kartta (karta özel ya da birim setinde) aynı birim adı 409. e-Fatura birimi UN/ECE kodu olarak zorunlu (bilinçli fark: program boş bırakabiliyor).
- `POST /entegrasyon/stok/liste` `{tur: grup|marka|renk|olcu, kod}` → 201 (yeni) ya da 200 (var olan döner). Yetki `StokEkleme`.
- `PATCH /entegrasyon/stok/kart/{id}` `{satirVerNo, grupId?, markaId?, durum?: Aktif|Pasif, …}` → 200. Grup ve marka var olan liste değeri olmalı ve türü tutmalı (400). Eski `satirVerNo` 409.

**Program izi (stokbirim-1, 2026-12-14)**, bölüm 9, 9b ve 9c ile aynı:

- **Birim:** Birimler ızgarasında e-Fatura birimi sütunu da var; vakada `CT` girildi. İlk kayıtta yalnız `INSERT BIRIMTANIMDT` ve etiket temizliği yazıldı; `STOKKART` ve `TABLODEGKISI` değişmedi.
- **Grup:** Özel Listeler penceresinde "Düzenlemeyi Etkinleştir" ile satır eklenince `INSERT OZELLIST` hemen yazılıyor (kart kaydından bağımsız). Kart kaydı şunları yazıyor:
    - `UPDATE STOKKART SET ENVANTEREDERI, StokGrubu_FID`;
    - `TABLODEGKISI`;
    - birim satırlarını aynı değerlerle yeniden yazma;
    - etiket temizliği.
- **Pasif/aktif:** yalnız `DurumKodu` (ve `ENVANTEREDERI`) değişiyor.

**Kanıt:** [`stokbirim-1`](../../data/esitlik/stokbirim-1.md) → **ERP = API = Günlük** (25/25 istek; 16–25 Codex düzeltmelerinin ret ve değişikliksiz yolları). `stokyasam-3` düzeltmelerden sonra 2026-12-14'te ERP adımlarıyla [`stokyasam-4`](../../data/esitlik/stokyasam-4.md) olarak yeniden koşuldu: **ERP = API = Günlük** (yeni gerekçeli fark: kart formu `KULLANICIYETKI`'de `StokMaliyetiIzleme` → `StokFiyatIsleme` yapar). Kart silmenin fiyatlı/barkodlu ve karta özel birimli yolları ayrıca test kopyasında elle sınandı (204; 409). Bilinçli farklar `stokkart` kurallarıyla aynı: `ENVANTEREDERI` ve boş etiket temizliğinin `rpr_DELETEDRECORDS` izi. Kapsadığı işlemler:

- KOLİ = 12 Adet birimi, OKUL grubu, grubu karta atama, pasif ve aktif yapma;
- 403: yetkisiz birim ve liste değeri;
- 409: ana birimi ve aynı birimi yeniden ekleme, eski sürümle düzenleme;
- 400: geçersiz e-Fatura kodu, liste türü, olmayan grup, marka yerine grup değeri, geçersiz durum.

**Codex denetimi** ([`kart-yazma-1`](../../data/denetim/kart-yazma-1.md)): 1 K, 9 Y, 10 O.

| # | Bulgu | Durum |
|---|---|---|
| K1 | 🟧 `__STOKKART_Delete` kuyruktan `Kart_Id` = kart kimliği olan ticimax dışı her satırı siler; marka (`Oncelik` 1) ve kategori (2) aktarımları da `Kart_Id`'ye kendi kimliklerini yazdığından aynı sayıdaki markanın Woo aktarımı silinebilir | ✅ Silmeden önce `__AKTARIM`'da aynı kimlikli `Oncelik` 0/9 dışı ticimax-dışı satır varsa 409. **Trigger hatası ERP'de de var: düzeltme önerisi** (`Oncelik IN (0, 9)` koşulu eklenmeli) |
| Y1 | Sürümsüz PATCH/DELETE iyimser kilidi atlıyor | ✅ PATCH ve DELETE'te `satirVerNo` zorunlu; eksik/boş/biçimsiz 400 (kart yoksa önce 404), eski 409 |
| Y2 | Silme bağ listesi eksik (karta özel birim, 🟧 `__URETIMRCT`, etiket, resim…) | ✅ Bağlar artık katalogdan (`sys.columns`: `StokKart_FID`/`StokKart_ID`/`StokKart2_FID`) okunur; yalnız silme trigger'larının temizlediği tablolar (FIYAT, BARKOD, STOKBOYUT, ALTERNATIFSTOK) ve değişiklik günlükleri hariç. Tutucu: bağı olan kart 409 |
| Y3 | Denetim ile DELETE arasında yarış | ✅ FK'siz bağ tabloları `UPDLOCK, HOLDLOCK` ile aranır; FK'li FATURADT, STOKFISIDT, SIPARISDT kilitsiz (FK 547 → 409). Sınır: indekssiz tabloda aralık kilidi tabloyu kısa süre kilitler |
| Y4 | 🟧 `__J_STOK_UPDATE` üretim reçetesini `READPAST` ile günceller; kilitli reçete atlanabilir | ✅ Durum değişince `Orjinal` reçetelerin durumu doğrulanır; uyumsuzsa geri alınır, 409 |
| Y5 | Trigger'ın sildiği fiyat/barkod günlükte yok | ✅ Silmeden önce kartın FIYAT ve BARKOD satırları da günlüğe (`Izle`). 🟧 `__AKTARIM`/`__URETIMRCT` yan etkileri günlük politikası dışında (yerel tablolar, `yazma-gunluk.md`) |
| Y6 | ANSI dönüşümünde sessiz kayıp | ✅ Kod, ad, açıklama, birim, liste değeri: veritabanı kod sayfasına kayıpsız dönmeyen karakter 400, bayt sınırı denetimi |
| Y7 | Eksik KDV 0 sayılıyor | ✅ Kart eklemede KDV zorunlu (eksik 400, açık 0 geçerli) |
| Y8 | Liste değeri tekilliği ERP ile yarışta | 🟨 API tarafı `UPDLOCK, HOLDLOCK` ile; ERP'nin kendi ön denetimi kilitsiz olduğundan kalan risk programda da var (benzersizlik kısıtı yok) |
| Y9 | `VerimSQL.BOSOLAMAZ` zorunlu alan kuralları uygulanmıyor | 🟨 Sınır: demoda boş, kural biçimi doğrulanmadı. Müşteride dolu ise kart ekleme/düzenleme ERP'nin reddedeceği kart açabilir; Faz 7'de müşteri verisiyle ele alınacak |
| O1 | Varsayılan birim değişiminde sürüm yok | ✅ `varsayilan: true` iken `satirVerNo` zorunlu |
| O2 | Ana birim adı doğrudan denetlenmiyor | ✅ Kartın `BIRIMA` adıyla aynı ek birim 409 |
| O3 | Ana birim yalnız `CARPAN = 1` ile seçiliyor | 🟨 Sınır: programın da aynı kuralı izlediği izde görüldü; belirsiz set müşteri verisinde aranacak |
| O4 | e-Fatura birimi yalnız biçimle doğrulanıyor | 🟨 Sınır: UN/ECE listesi üyeliği sonra (program boş bile kabul ediyor) |
| O5 | Grup/marka doğrulaması kilitsiz | ✅ `OZELLIST` okuması kilitli |
| O6 | Değişmeyen alan yeniden yazılıyor | ✅ Yalnız değişen alanlar; hiçbiri değişmediyse yazmadan güncel sürüm döner (`stokbirim-1` istek 23) |
| O7 | Var olan liste değerinin kayıtlı yazımı dönmüyor | ✅ Kayıtlı `OZELKOD` döner (istek 24) |
| O8 | Şema bağımlılıkları eksik | 🟨 Silme bağları artık çalışma anında katalogdan okunduğu için kolon adı değişikliği sorgu hatası değil eksik bağ olur; çekirdek bağ tabloları bekçide. Yerel nesneler bekçiye eklenmedi |
| O9 | Silmenin sonucu doğrulanmıyor | ✅ Silmeden sonra kart, fiyat ve barkod kalmadığı denetlenir; kalırsa 409 |
| O10 | e-Fatura kodu vaka tarifinde eksik | ✅ ERP adımında `CT` girildi (izde `INSERT BIRIMTANIMDT … CT`); vaka tarifi buna göre |

**Sınanmayanlar:** marka ve kartın aynı kimlikte olduğu Woo kuyruğu (demoda `__AKTARIM` boş), kilitli üretim reçetesiyle pasif yapma, iki oturumlu silme yarışı, `BOSOLAMAZ` dolu müşteri, bağ türlerinin tek tek 409'u (kart 5 hareketli olduğundan istek 25 genel 409 döner).

## Uygulama (API, 2026-12-14): fiyat ve barkod (2.3)

**Uçlar** (yetki `StokDegistirme`):

- `PUT /entegrasyon/stok/kart/{id}/fiyat`: `{fiyatlar: [{fiyatGrubuId, birimFiyat}]}`. Fiyat grubu başına **genel** fiyat (`CariKart_FID` ve `CariGrubu_FID` NULL). Satır varsa ve fiyat farklıysa `UPDATE FIYAT SET StokKart_FID, BirimFiyati, Upt_Flg = -1, DegismeZamani`; yoksa `INSERT FIYAT` (tür, KDV durumu ve sıra `FIYATGRUBU`'ndan; kartın ana birimi ve onun `BIRIMTANIMDT`'si, çarpan 1, TL; `Upt_Flg` varsayılan 1). Gönderilmeyen gruplara dokunulmaz. `FIYAT_UPT`'i trigger yazar.
- `POST /entegrasyon/stok/kart/{id}/barkod`: `{barkod, birim?}`. `UPDATE STOKKART SET BARKODU` (kartta görünen barkod son eklenen olur, program gibi) → `TABLODEGKISI` → `INSERT BARKOD (TURU '-', DEPARTMANID NULL)`.
- `DELETE /entegrasyon/stok/kart/{id}/barkod/{barkodId}`: `INSERT SILINEN ('BARKOD', BagliKart_FID, Aciklama = barkod)` → kartın `BARKODU` kalan en büyük `Barkod_ID`'li barkod (yoksa NULL; aynıysa yazılmaz) → `TABLODEGKISI` → `DELETE BARKOD`.

**Program izi (stokfiyat-1) reçeteyle aynı çıktı.** Yeni: fiyatsız karta fiyat kart ekranındaki "Stok Fiyat Ayarlama" penceresinden eklenir; kayıtta grup başına bir `INSERT FIYAT` (bölüm 2'deki kolonlar, `Upt_Flg` yazılmaz → 1).

**Bilinçli farklar** (kural dosyasında): `ENVANTEREDERI` ve birim satırının yeniden yazılması, `STOKKARTETIKETDEGER` temizliği, tablo geneli `DELETE BARKOD WHERE StokKart_FID IS NULL` (E13) yapılmaz. `DegismeZamani` programda değerin ekranda girildiği istemci saati, API'de kayıt anı (saniye).

**Varsayılan kararlar:**

- Fiyat ≥ 0, en çok 6 ondalık; aynı grupta birden çok genel fiyat satırı varsa 409 (hangisi belirsiz). Cariye özel fiyat bu uçta yok.
- Barkod yalnız görünür ASCII, boşluksuz (baş/son boşluk ya da sekme kırpılmaz, 400), ≤ 50; **bütün kartlarda tekil** (`sp_getapplock` + `UPDLOCK, HOLDLOCK`; tabloda tekillik indeksi yok, program kilitsiz denetler). `TRG_BARKOD_After_Insert_Update` sekme/satır sonundan sonrasını bütün tabloda kestiği için "ABC⇥123" varken "ABC" de 409 (Codex Y2).
- Barkod birimi kartın birimlerinden biri (set ya da karta özel); verilmezse ana birim.
- Yetki `StokDegistirme` (kart kaydı). Programdaki `StokFiyatIsleme` kodu kullanılmaz (proje sahibi, 2026-12-14: anlamı bilinmiyor, ayrı yetki gerekmez).

**Kanıt:** [`stokfiyat-1`](../../data/esitlik/stokfiyat-1.md): ERP'de KURŞUN KALEM satış fiyatı 180 → 195; fiyatsız ESITLIK KALEM'e satış 25 ve alış 12; ESITLIK KALEM'e barkod `ESIT0000001`; KURŞUN KALEM'den barkod `8690000000017` silindi. API'de aynısı (satışla birlikte aynı alış fiyatı da gönderildi, yazılmadı) + 403 (yetkisiz), 404 (olmayan kart, başka kartın barkodu), 400 (olmayan grup, eksi fiyat, boşluklu ve sekmeli barkod, kartta olmayan birim), 409 (başka kartın barkodu, aynı barkod ikinci karta) → **ERP = API = Günlük**. İlk koşuda günlük politikasında `FIYAT`/`BARKOD` yoktu (500) ve kalan barkod değişmeyen silmede kart boş değişiklikle günlüğe düşüyordu; ikisi düzeltildi.

**Codex denetimi** ([`stokfiyat-yazma-1`](../../data/denetim/stokfiyat-yazma-1.md), 0 K, 2 Y, 6 O):

| # | Bulgu | Sonuç |
|---|---|---|
| Y1 | Fiyat için ayrı yetki (`StokFiyatIsleme`) gerekebilir | Kapandı: proje sahibi kararı, ayrı yetki yok, `StokDegistirme` |
| Y2 | Sekmeli eski barkod trigger'la kırpılınca tekillik bozulur | Düzeltildi: önek + sekme/satır sonu da çakışma sayılır |
| O1 | Ana birim kimliği birim adıyla eşleştirilmiyor | Düzeltildi: `BIRIM = BIRIMA` ve çarpan 1 |
| O2 | Güncellemede yanıt KDV durumu/türü gruptan | Düzeltildi: satırın kendi değerleri |
| O3 | `TGR_FIYAT_After_Update` `TAKIMURUN`'a yazar, bağımlılıkta yok | Düzeltildi |
| O4 | Baş/son sekme kırpılıp kabul ediliyor | Düzeltildi: kırpmadan önce denetim (vakaya sekmeli barkod reddi eklendi) |
| O5, O6 | Kapsanmayan yollar | Aşağıda |

**Sınanmayanlar:** dövizli ve pasif kartta fiyat, cariye özel fiyatın korunması, birden çok genel satır (409), farklı birimli mevcut fiyat, NULL fiyatın güncellenmesi (`TGR_FIYAT_After_Update` `<> NULL` karşılaştırması yüzünden `FIYAT_UPT` yazmaz), eşzamanlı barkod ekleme, karta özel birimli barkod, kartta görünen (son) barkodun silinmesi.

## Uygulama (API, 2026-12-14): sair giriş ve sair çıkış fişi (2.4)

**Uç:** `POST /entegrasyon/stok/fis` `{tur: giris|cikis, depoId, tarih?, aciklama?, satirlar: [{stokId, miktar, birim?, birimFiyat?, kdv?}]}` → 201. `Idempotency-Key` zorunlu. Yetki `ST_SairGirisEkleme` / `ST_SairCikisEkleme`; birim fiyat (≠ 0) girilirse ayrıca `ST_SairGirisBirimFiyat` / `ST_SairCikisBirimFiyat`; depo yetkisi (`DEPOYETKISI`).

**Program izi (stokfis-1, 2026-12-14)** bölüm 6 ve 12 ile aynı: seri (`SP$GetLastSeriNo`, işlem kodu başına) → `INSERT STOKFISI` (33 kolon) → satır satır `INSERT STOKFISIDT` → `INSERT TABLODEGKISI ('STOKFISI ')`. Ayrıntılar:

- Başlık: giriş tutarı `NETALACAK` = `TLALACAK` = `DOVIZALACAK` = `Alacak`, `NETBORC` 0, `TLBORC`/`DOVIZBORC`/`Borc` NULL; çıkışta tersi. `KDV` = Σ satır KDV, `TOPLAM` = `ARATOPLAM` = Σ satır tutarı, `MASRAF`/`INDIRIM`/`OTV`/`TEVKIFAT_KDVSI`/`EkVergiler`/`MFIndirim` 0, `ISLEMKURU` NULL, `KdvDurumKodu` `Kdv_Haric`, `ToplamMiktar` girilen birimde, `ToplamReferansMiktar` ana birimde.
- Satır: giriş `GIRENMIKTAR` = miktar × çarpan, `BIRIMMALIYET` = `DVZBIRIMMALIYETI` = ana birim fiyatı, `TOPLAMMALIYET` = `DVZTOPLAMMALIYET` = `TOPLAM`, `TOTALSTOK` 0. Çıkış `CIKANMIKTAR`, maliyet kolonları **hiç yazılmaz**, `TOTALSTOK` = ana miktar. İkisinde `ALTIND`/`OTV`/`TEVKIFAT_KDVSI` NULL, `TEVKIFAT` 1, `IS_IRSALIYEDEN` 1, `OTVTUTARI`/`INDTL` 0, `CARIKODU`/`LOKASYON`/`KARSILOKASYON`/`CARIADI` `''`, `KDVSIZTOPLAM` = `STOKDOVIZEDERI` = `TOPLAM`, `ANABIRIMFIYAT` = fiyat / çarpan.
- Form kendiliğinden birim (KURŞUN KALEM'de KUTU) ve fiyat (113,84; ESITLIK KALEM'de son giriş fiyatı 10) önerdi; kanıtta elle değiştirildi. API önermez: birim boşsa ana birim, fiyat boşsa 0.
- `SEVIYE`: program fiyatsız çıkış satırına −1 yazdı. Demo verisinde de tutarsız (fiş 31–33 fiyatlı satırlarda −1, fiş 27 fiyatsız satırda NULL); anlamı bilinmiyor, ürün okumaz, API yazmaz (kural dosyasında, `SIPARISDT.SEVIYE` ile aynı).

**Varsayılan kararlar:**

- KDV her zaman hariç (fiş formunda yalnız "Hariç" izlendi; firmanın fiş için KDV seçeneği bulunamadı). KDV oranı verilmezse kartın oranı.
- Stok mevcudu denetlenmez (program da denetlemiyor, bölüm 7–8); eksiye düşebilir.
- Giriş birim maliyeti faturadaki kural: satır tutarı / ana miktar, 6. haneden kesilir (`faturayuvarlama-1`). Kesirli fiyatlı fiş izlenmedi (Codex Y1).
- Fiyatsız giriş satırında `ANABIRIMFIYAT` NULL (bölüm 12), çıkışta 0 (stokfis-1).
- `birimFiyat: 0` fiyat girmek sayılmaz; fiyat yetkisi aranmaz (Codex O4).
- Kart pasif ya da dövizliyse 400; birim kartın ana birimi ya da karta özel birimi (`BIRIMTANIMDT.StokKart_FID`) olmalı.
- `SiparisDT_FID`, masraf (`IndMasHiz_FID`), lokasyon, cari bağı kabul edilmez (H2, H3, E2).

**Kanıt:** [`stokfis-1`](../../data/esitlik/stokfis-1.md): ERP'de sair giriş (KURŞUN KALEM 2 KUTU × 190 + ESITLIK KALEM 3 Adet × 10, açıklamalı) ve sair çıkış (KURŞUN KALEM 4 Adet × 20 + ESITLIK KALEM 1 Adet fiyatsız). API'de aynısı + 403 (yetkisiz kullanıcı, listede olmayan depo), 404 (olmayan stok), 400 (geçersiz tür, kartta olmayan birim, sıfır miktar) → **ERP = API = Günlük**, kart toplamları (trigger) aynı. İlk koşuda olmayan depo 404 beklenmişti; kullanıcının depo yetkisi listeli olduğundan 403 döner (fatura ile aynı sıra), vaka düzeltildi.

**Codex denetimi** ([`stokfis-yazma-1`](../../data/denetim/stokfis-yazma-1.md), 0 K, 1 Y, 4 O):

| # | Bulgu | Sonuç |
|---|---|---|
| Y1 | Birim maliyet yuvarlanmış toplamdan (kesirli fiyatta ana birim fiyatından sapar) | Faturadaki kanıtlı kural korundu; kesirli fiyatlı fiş izlenmedi (sınanmayanlarda) |
| O1 | Web önekli seride `SP$GetLastSeriNo` işlem kodu ayrımını kaldırıyor | Bilinen sınır (`BelgeSerisi` bütün modüllerde aynı; web serisi kullanılmıyor) |
| O2 | Ana miktar büyüklüğü denetlenmiyor | Düzeltildi: ana miktar < 1 milyar |
| O3 | `ALTSTOKSIPARIS`, `View_STOKHAREKETLERI_KISA` bağımlılıkta yok | Düzeltildi |
| O4 | `birimFiyat: 0` fiyat yetkisi istemiyor | Karar: 0 fiyat girilmemiş sayılır |

**Sınanmayanlar:** fiyatsız giriş, KUTU birimli çıkış, kesirli fiyat ve KDV yuvarlaması, yalnız fiyat yetkisi kapalı kullanıcı, çıkış yetkisi reddi, eşzamanlı seri üretimi, firmanın ilk fişi (programın ilk numara genişliği, bölüm 6'da `0000000000000001`; API önek yoksa `00001` üretir), pazar yeri kuyruğu.

## Uygulama (API, 2026-12-14): sair fiş düzenleme ve silme (2.5)

**Uçlar:**

- `PUT /entegrasyon/stok/fis/{id}` `{satirlar: [{id, miktar, birimFiyat}]}` → 200. Fişin bütün satırları gönderilir; yalnız miktar ve birim fiyat değişir. Yetki `ST_SairGirisDegistirme` / `ST_SairCikisDegistirme`; fiyatı sıfır dışı bir değere değiştirmek ayrıca `ST_Sair…BirimFiyat` ister.
- `DELETE /entegrasyon/stok/fis/{id}` → 200 (silinen fişin özeti). Yetki `ST_SairGirisSilme` / `ST_SairCikisSilme`.
- İkisinde de depo yetkisi (`DEPOYETKISI`) denetlenir.

**Program izi (fisduzen-1, 2026-12-14)** bölüm 13–14 ile aynı:

- Giriş düzenleme (fiş 38): `UPDATE STOKFISI` (tutarlar, iyimser kilit yok) → değişen satırlar tek batch'te ayrı `UPDATE STOKFISIDT` komutlarıyla → ayrı oturumdan `UPDATE TABLODEGKISI`.
    - Yalnız miktarı değişen satırda fiyat kolonları yazılmaz.
    - Fiyatı değişen satırda `BIRIMFIYAT`, `DVZBIRIMFIYAT`, `ANABIRIMFIYAT` yazılır.
    - Maliyet kolonları her zaman yeniden yazılır.
- Çıkış düzenleme (fiş 30, 12 × 20 → 8 × 25): maliyet kolonları yazılmaz, `SEVIYE` NULL'a çekilir, `TOTALSTOK` ana miktar olur.
- Silme (fiş 39): yalnız `DELETE STOKFISI` → ayrı oturumdan `INSERT SILINEN`. Satırları, `_DEL` arşivini, `DEGISENSATIR`'ı ve kart toplamlarını trigger'lar yazar.

**Kapsam (izlenen basit fiş):** API yalnız sair giriş/çıkış fişini kabul eder. Fiş TL, KDV hariç olmalı; masraf, indirim, ÖTV, tevkifat ve ek vergi içermemeli. Satırlar stok türünde, başlıkla aynı depo, işlem kodu ve giriş/çıkış tipinde olmalı. Aksi 400 döner.

Başlıkta ya da satırda başka belgeye bağ varsa 409 döner:

- belge bağları: fatura, irsaliye, sipariş/takım, üretim, depo talebi, fason, masraf, cari, seri, transfer karşı satırı;
- fişe bağlı kayıtlar: sayım (`DEPOSAY`), `URETIM`, 🟧 `__URETIM`, 🟧 `__DEPOTRANSFER`, e-İrsaliye;
- fişe ya da satırlarına bağlı seri, lot, alt stok kayıtları.

Bağ denetimleri kilit altındadır.

`ALTSTOK` satır kimliğiyle ayrıca aranır: düzenleme trigger'ı `ALTSTOK`'u `StokFisi_FID = satır kimliği` koşuluyla güncelliyor (H1). Bu koşul başka bir fişin alt stokunu değiştirebilir.

**Varsayılan kararlar:**

- Değişmeyen satır yazılmaz. Başlık o satırın kayıtlı tutarını, KDV'sini ve ana miktarını toplar. Hiçbir satır değişmediyse hiçbir şey yazılmaz; değiştiren kaydı da güncellenmez.
- Fiş ekleme, düzenleme ve silme aynı uygulama kilidini (`STOKFISI:YAZMA`) alır. Böylece kart ve fiş kilitleri ters sırayla alınmaz.
- İyimser kilit yok: `STOKFISI`/`STOKFISIDT`'de sürüm kolonu bulunmuyor. Aynı fişi iki istemci üst üste düzenlerse son yazan kazanır; program da böyle çalışır, fatura düzenleme de aynı.
- Silmeden sonra başlık ve satırların gerçekten silindiği denetlenir. Trigger zinciri eksikse işlem geri alınır.
- H4 (silmede kartın `ALISFIYATI`'nın boşalması) çekirdek davranışıdır. API kartı ayrıca düzeltmez ve bu alanı okumaz.

**Kanıt:** [`fisduzen-1`](../../data/esitlik/fisduzen-1.md) → **ERP = API = Günlük**. Kapsadığı işlemler:

- fiş 38 giriş: KUTU satırı 2 → 3, Adet satırı fiyat 10 → 12;
- fiş 39 çıkış silme;
- fiş 30 çıkış: 12 × 20 → 8 × 25;
- 403: yetkisiz düzenleme ve silme;
- 404: olmayan fiş, silinmiş fişi yeniden silme;
- 400: depo transferi fişini düzenleme ve silme, eksik satır.

Ortak kilit eklendikten sonra `stokfis-1` 2026-12-14'te ERP adımlarıyla [`stokfis-4`](../../data/esitlik/stokfis-4.md) olarak yeniden koşuldu: **ERP = API = Günlük** (çıkış satırı artık 4 KUTU × 20, çünkü kart 4'ün varsayılan birimi KUTU; [yeniden koşu](yazma-dogrulama.md)).

**Codex denetimi** ([`fisduzen-yazma-1`](../../data/denetim/fisduzen-yazma-1.md), 2 K, 8 Y, 6 O):

| # | Bulgu | Sonuç |
|---|---|---|
| K1 | Düzenleme trigger'ı başka fişin `ALTSTOK`'unu değiştirebilir (H1) | Düzeltildi: satır kimliğiyle eşleşen alt stok varsa 409 |
| K2 | Seri/lot/alt stok yalnız başlıktan aranıyordu; trigger satır kimliğiyle siliyor | Düzeltildi: başlık ve satır kimliğiyle aranıyor |
| Y1 | 🟧 `__DEPOTRANSFER` bağı denetlenmiyordu | Düzeltildi (409) |
| Y2 | Satır bağları (sipariş, masraf, üretim, depo talebi, fatura…) denetlenmiyordu | Düzeltildi (409) |
| Y3 | Satır deposu ve işlem kodu başlıkla karşılaştırılmıyordu | Düzeltildi (400) |
| Y4 | Bağ denetimi kilitsizdi | Düzeltildi (`UPDLOCK, HOLDLOCK`) |
| Y5 | Ekleme ile düzenleme/silmenin kilit sırası ters | Düzeltildi: ortak uygulama kilidi |
| Y6 | İyimser kilit yok | Bilinen sınır: sürüm kolonu yok, program ve fatura düzenleme ile aynı |
| Y7 | Silme stok dışı/dövizli satırı denetlemiyordu | Düzeltildi: kapsam denetimi ortak |
| Y8 | Dövizli, KDV dahil, masraflı/indirimli fiş sıfırlanabilirdi | Düzeltildi (400) |
| O1 | Değişmeyen satırın ana miktarı yeniden hesaplanıyordu | Düzeltildi: kayıtlı değer |
| O2 | Fiyatlı giriş satırını sıfırlama izlenmedi (kartın son alış fiyatı) | Sınanmayanlarda |
| O3 | Miktar değişikliğinde fiyat kolonları da yazılıyordu | Düzeltildi: yalnız fiyat değişince. `CARIKODU = ''` izde var, kaldı |
| O4 | Şema bağımlılıkları eksikti | Düzeltildi (`FN$StokSonHareket`, `URETIM`, `__DEPOTRANSFER`…) |
| O5 | Değişiklik yokken de yazıyordu | Düzeltildi |
| O6 | Silmeden sonra satırlar denetlenmiyordu | Düzeltildi |

**Sınanmayanlar:**

- fiyatlı giriş satırını 0'a çekmek;
- yalnız fiyat yetkisi kapalı kullanıcı;
- bağlı fiş ret yolları: demoda bağlı sair fiş yok; 409 kodla ve şemayla sınırlı;
- eşzamanlı düzenleme;
- KUTU birimli çıkış düzenlemesi.

## Uygulama (API, 2026-12-14): sayım, aktarma ve depo transferi (2.6)

**Uçlar:**

- `POST /entegrasyon/stok/sayim` `{depoId, tarih?, satirlar: [{stokId, sayilan, birim}]}` → 201. Birim **zorunlu** (bölüm 15 birim tuzağı). Yetki `ST_MalSayimiEkleme`.
- `POST /entegrasyon/stok/sayim/{id}/aktar` → 201 (oluşan `ST_MalSayimi` fişi). Yetki `ST_MalSayimiEkleme`. Aktarılmış sayım 409.
- `DELETE /entegrasyon/stok/sayim/{id}` → 200. Yetki `ST_MalSayimiSilme`. Fişi duran sayım 409.
- `POST /entegrasyon/stok/transfer` `{cikisDepoId, girisDepoId, tarih?, aciklama?, satirlar: [{stokId, miktar, birim?}]}` → 201. Yetki `ST_DepoTransferiEkleme`; iki depoda da depo yetkisi.
- `DELETE /entegrasyon/stok/fis/{id}` artık mal sayımı ve depo transferi fişini de siler (yetki `ST_MalSayimiSilme` / `ST_DepoTransferiSilme`). Düzenleme (`PUT`) yalnız sair fişte kalır.
- Hepsinde depo yetkisi (`DEPOYETKISI`) denetlenir. Sayım ve aktarma ayrı yetki kodu bulunmadığından `ST_MalSayimi…` kodlarını kullanır (varsayılan karar).

**Program izi (sayim-1, 2026-12-14)** bölüm 15–16 ile aynı; yeni görülenler:

- Sayım: program mevcudu `FN$StokHareketleri(stok) WHERE Depolar_FID = depo` ile hesaplar (fatura + stok fişi satırları). Satır değerleri ana birimde: `MEVCUTEDERI` = mevcut × kartın `ALISFIYATI`, `SAYIMEDERI` = sayım × alış, `SATISEDERI` = sayım × `SATISFIYATI`; `BIRIMFIYAT`/`ANABIRIMFIYAT` alış fiyatı, `SONSATISFIYATI` satış fiyatı. Kartta fiyat yoksa bu alanlar boş, değerler 0.
- Başlıkta **`SATISEDERI` = Σ sayım değeri** (satırların satış değeri değil: 5700, satırlarda 90000). Program tutarsızlığı; API aynısını yazar, ürün okumaz.
- Aktarma fişi fiyatlı: satır fiyatı sayımın alış fiyatı (yoksa 0), tutarlar ve KDV hesaplanır (KURŞUN −2 × 19 = −38, KDV −7,60). Başlıkta `ISLEMTIPI` ve `ACIKLAMA` yok; `ToplamMiktar` işaretli fark toplamı (0), `ToplamReferansMiktar` mutlak toplam (4).
- Aktarma fişinin **her satırına `IR_SATIR = '0-00001'`** yazılıyor (program hatası); API aynısını yazar.
- Satır biçimi: negatif farkta `CIKANMIKTAR`, `TOTALSTOK` = miktar, maliyet yalnız `TOPLAMMALIYET`; pozitif farkta `GIRENMIKTAR`, maliyet alanlarının hepsi, fiyatsızsa `ANABIRIMFIYAT` boş. `GC_Tipi` = 1 iki yönde de.
- Transfer: program fiyat önerir (KUTU 101,53); vakada 0'a çekildi. API transferde fiyat yazmaz (0). Silmede `TGR_StokFisi_InsteadOf_Delete` iki satırı da siler (bölüm 16'daki açık nokta doğrulandı).
- Sayım silme: `DELETE DEPOSAY` → `TGR_DEPOSAY_After_Delete` satırları siler → `SILINEN ('DEPOSAY', IslemKodu = '')`.

**Varsayılan kararlar:**

- Mevcut sunucuda, aynı fiş kilidi (`STOKFISI:YAZMA`) altında ve `UNION ALL` ile hesaplanır. Programın sorgusundaki `UNION` aynı değerli iki hareketi teke indirebilir; API bu hatayı taşımaz.
- Farksız satır fişe yazılmaz. Farksız sayım aktarılamaz (400). Programda farksız satır izlenmedi.
- **Bilinçli fark (proje sahibi kararı, E5):** sayım fişi silinince `DEPOSAY.StokFisi_FID` NULL yapılır; sayım yeniden aktarılabilir ya da silinebilir. Eşitlik kuralı `sayim: DEPOSAY.StokFisi_FID`.
- Transferde trigger'ın giriş satırı aynı transaction'da denetlenir; yoksa 409 ve geri alma.
- **Eksi depo stoku:** API ayarı `Verim:Yazma:EksiStokEngelliDepolar` (depo kimlikleri). Boşsa her depoda izin var (Verim gibi). Listedeki çıkış deposu transferle eksiye düşerse 409.
- Fiş silme mal sayımı ve transfer fişinde de bölüm 2.5 kapsam ve bağ denetimlerini uygular. Transferde satırlar çıkış + bağlı giriş çifti olmalı.

**Kanıt:** [`sayim-1`](../../data/esitlik/sayim-1.md) → **ERP = API = Günlük** (18/18 istek, Codex düzeltmelerinden sonra yeniden). Kapsadığı işlemler:

- sayım (iki satır: −2 fiyatlı, +2 fiyatsız), aktarma, sayım fişini silme, sayımı silme;
- depo transferi (1 KUTU, Merkez → Yan) ve silmesi;
- 403: yetkisiz sayım, aktarma, sayım silme, transfer, transfer fişi silme; yetkisiz depo;
- 409: ikinci aktarma, fişi duran sayımı silme;
- 400: birimsiz sayım satırı, sayılanı eksik satır, aynı depoya transfer;
- 404: silinmiş sayımı yeniden silme.

**Codex denetimi** ([`sayim-yazma-1`](../../data/denetim/sayim-yazma-1.md), 1 K, 9 Y, 8 O):

| # | Bulgu | Sonuç |
|---|---|---|
| K1 | Sayım fişi silinirken fişe bağlı başka depodaki sayımın bağı çözülebiliyordu | Düzeltildi: bağlı sayım en çok bir ve fişin deposunda olmalı (409); bağ `StokFisi_FID = @fis` koşuluyla çözülür |
| Y1 | Sayım satırlarının deposu denetlenmiyordu | Düzeltildi: satırlar başlığın deposunda değilse 409 |
| Y2 | Aktarımda sayım satırları kilitsizdi | Düzeltildi (`UPDLOCK, HOLDLOCK`) |
| Y3 | Sayım eklerken kart kilitsizdi (yetim satır) | Düzeltildi: kartlar kimlik sırasıyla kilitli; pasif kart 400 (O2 ile) |
| Y4 | Transfer silmede çıkış/giriş eşleşmesi denetlenmiyordu | Düzeltildi: her çıkışın aynı kart ve miktarda tam bir giriş eşi (409) |
| Y5 | Transfer eklemede trigger'ın satırı eksik denetleniyordu | Düzeltildi: tam bir eş (kart, depo, miktar, işlem kodu) ve fişte 2 × satır |
| Y6 | Depo mevcudu ERP'nin eşzamanlı hareketlerine karşı kilitli değil | Bilinen sınır: ERP uygulama kilidini kullanmaz; hareket tablolarına aralık kilidi alınmadı |
| Y7 | Kayıtlı `FARK` doğrulanmadan fişe geçiyordu | Düzeltildi: `SAYIMMEVCUDU = SAYILAN × REFCARP`, `FARK = SAYIMMEVCUDU − MEVCUT`, kartın ana birimi aynı; aksi 409 |
| Y8 | H4 sonrası boşalan `ALISFIYATI` sayım değerine ve aktarım maliyetine giriyor | Program da aynı alanı okuyor (sayim-1 izi); ERP eşitliği için aynı. Sınanmayanlarda; 2.5'teki "API okumaz" notu artık yalnız düzenleme/silme için geçerli |
| Y9 | Eksik `sayilan` 0 sayılabilirdi | Düzeltildi: alan zorunlu (400), açık 0 geçerli |
| O1 | Silinmiş fişe bağlı (yetim) sayım yeniden aktarılıyor | Bilinçli: E5 kararıyla tutarlı, eski ERP kayıtları için |
| O2 | Pasif kart sayılabiliyordu | Düzeltildi: sayımda ve aktarmada 400 |
| O3 | Belge tarihi mevcut hesabına girmiyor | Bilinen sınır: mevcut bütün hareketlerden (program da tarihsiz topluyor) |
| O4 | Değer alanlarında taşma denetimi yok | Düzeltildi: değer ≥ 10¹¹ ise 400 |
| O5 | Aynı adlı iki birim tanımında ilk kayıt seçiliyor | Bilinen sınır: fiş ve faturadaki birim kuralıyla aynı |
| O6 | Mal sayımı satırının yön ve işareti denetlenmiyordu | Düzeltildi: tek yön, `MIKTARI × REFCARP` = giren ya da −çıkan |
| O7 | Dış bağ denetimi `StokFisi_FID` NULL satırı kaçırabiliyordu | Düzeltildi (`ISNULL`) |
| O8 | Aktarım ve sayım fişi silme yanıtında alış fiyatı dönüyordu | Düzeltildi: maliyet görmeyen kullanıcıya tutarlar 0 |

**Sınanmayanlar:**

- eksi stok engelli depo (`EksiStokEngelliDepolar`) ret yolu;
- KUTU birimle sayım ve fiyatlı pozitif fark;
- farksız sayım (programda izlenmedi);
- fiş silindikten sonra aynı sayımı yeniden aktarma;
- çok satırlı transfer, eşzamanlı aktarım;
- bağlı kayıt retleri (başka depodaki sayım, eşleşmeyen transfer satırı): demoda böyle kayıt yok; kodla sınırlı;
- 2.5 vakası `fisduzen-1` yeniden koşulmadı: 2.6 ile transfer fişi silinebildiğinden 4. isteği artık 200 döner (vakaya not düşüldü). Sair fiş yolu O7 dışında değişmedi.

## Denetim bulguları (tur 1)

**2026-12-12.** Bölüm 1–8 ve stok tablolarının 25 trigger/SP tanımı iki bağımsız denetçiye verildi: Codex (C, `data/denetim/stok-recete-1-codex.md`) ve öteki denetçiyi görmeyen bir Claude alt ajanı (A, `data/denetim/stok-recete-1-claude.md`). Her bulgu tanımdan ya da salt okunur katalog sorgusundan ayrıca doğrulandı. Süreç: [Yazma süreci](yazma-sureci.md).

**Reçete düzeltmesi:** Bölüm 3'teki "veritabanı hareketli kart silmeyi engellemez" yanlıştı: FK var (bölüm 3'teki düzeltme notu). Bunu C sorguladı, katalog sorgusu doğruladı.

### Trigger hataları (düzeltme önerisi; veritabanında değiştirilmez)

| # | Nesne | Hata (kanıt) | Etki | API kararı | Kaynak |
|---|---|---|---|---|---|
| H1 | `TGR_STOKFISIDT_After_Update` (çekirdek) | `UPDATE ALTSTOK … WHERE StokFisi_FID = @updatedStokFisiDT_ID`: satır kimliği başlık kolonuyla karşılaştırılıyor; silme trigger'ı doğru kolonu (`StokFisiDT_FID`) kullanıyor. | Satır güncellemesi başka bir fişin `ALTSTOK` birim/çarpan/depo değerlerini bozar, kendi satırını güncellemez. | Fiş satırına `UPDATE` yapılmaz; düzenleme izlemesinden sonra karar (sil + yeniden ekle adayı). **K13 (2026-12-12): şimdilik program gibi**; hata [ERP raporunda](../inceleme/07-erp-trigger-raporu.md). | C, A |
| H2 | `TGR_STOKFISIDT_After_Update` (çekirdek) | `@islemKodu` tanımlı, hiç atanmıyor (atanan `@updatedIslemKodu`); `INDMASHIZ` dalları hiç çalışmaz. `After_Delete`'te `INDMASHIZ` geri alma yok. | Masraf/hizmet bağlı satır düzenlenince/silinince `INDMASHIZ.BORC/ALACAK` şişer. | `IndMasHiz_FID` ilk sürümde kabul edilmez. **K13 (2026-12-12): şimdilik program gibi**; hata [ERP raporunda](../inceleme/07-erp-trigger-raporu.md). | C, A |
| H3 | 🟧 `__STOKFISIDT_DELETE` | Ekleme `ISNULL(SiparisTakimDT_FID, -1)` okuyor, silme okumuyor; `IF(@SiparisTakimDT_FID=-1)` NULL'da yanlış, ELSE `WHERE SiparisTakimDT_FID=NULL` 0 satır. `__STOKFISIDT_UPDATE`'te `ST_SairGiris` dalı yok. | Siparişe bağlı sair giriş silinince/değişince `__REZERVSTOK` ve sipariş durumu geri alınmaz. | Sair girişte `SiparisDT_FID` ilk sürümde kabul edilmez. **K13 (2026-12-12): şimdilik program gibi**; hata [ERP raporunda](../inceleme/07-erp-trigger-raporu.md). | C, A |
| H4 | `TGR_STOKFISIDT_After_Delete` + `FN$StokSonHareket` (çekirdek) | Silmede son maliyet `FN$StokSonHareket`'ten (yalnız `FT_Alis`, `FT_Mustahsil`, `ST_Devir`, `ST_MalSayimi`, `ST_UretimGiris`; `ST_SairGiris` yok, sıfır maliyet elenmiyor); `ALISFIYATI = CASE WHEN … > 0 THEN @maliyet END` ELSE'siz. | Örnekte KURŞUN KALEM'in herhangi bir satırı silinirse `ALISFIYATI` 20 → NULL. | Bilinen davranış; API düzeltmez; `ALISFIYATI` maliyet kaynağı sayılmaz. Fiş silme izlemesinde gözlenecek. | C, A |
| H5 | `SP$DegisenStokFisiStokToplamlari` (çekirdek) | Kart toplamlarını ikinci, farklı formülle yeniden kuruyor (`DovizToplamMaliyet` yalnız `FT_Alis`, `FT_AlisIK`, `FT_Mustahsil`), sonunda `DELETE DEGISENSATIR` WHERE'siz. | Program düzenleme/silmede bunu çağırıyorsa sair giriş maliyeti düşer; eşzamanlı oturumların kuyruğu silinir. | Programın çağırıp çağırmadığı fiş düzenleme/silme izlemesinde bakılacak. | A |
| H6 | `TGR_STOKFISIDT_After_Insert` (çekirdek) | Depo transferinde karşı satırı trigger yazıyor; `GC_Tipi` ve `ISLEMKODU` olduğu gibi kopyalanıyor (yön ters, `GC_Tipi` aynı). | `GC_Tipi`'ye dayanan rapor transferde yanlış yön görür. | API yalnız asıl satırı yazar; depo transferi ayrı izlenecek. | C, A |

### Reçetede eksik olan ve API'yi bağlayan davranışlar

| # | Konu | Kanıt | API kararı | Kaynak |
|---|---|---|---|---|
| E1 | Tek satır varsayımı INSERT dışında da var | `TGR_StokFisi_InsteadOf_Delete`, `TGR_StokFisi_After_Delete`, `__STOKFISI_DELETE`, `TGR_DEPOSAY_After_Delete`, `TGR_STOKFISIDT_After_Update`, `__STOKFISIDT_UPDATE`, `__J_STOK_UPDATE`, `__STOKKART_Delete` değişkene tek satır okuyor. (`STOKFISIDT` ve `STOKKART`'ın INSTEAD OF DELETE'i imleçle, güvenli.) | Her komut tek başlık/tek satır; `@@ROWCOUNT` denetlenir ([kural 2](yazma-sureci.md#api-yazma-kurallar-her-yazma-ucu)). | C, A |
| E2 | Satırda `ISLEMKODU` zorunlu | `IF (@insertedIslemKodu <> 'ST_DepoTransferi')`: NULL'da kart güncellemesi sessizce atlanır. | Her satıra başlıkla aynı `ISLEMKODU` ve `GC_Tipi`. | A |
| E3 | `FaturaDT_FID < 0` dalı ve `CONTEXT_INFO` | `SET Context_Info 0x55555` … `0x44444`; `0x55555` iken `TGR_STOKFISIDT_After_Update`, `TGR_SiparisDT_After_Update`, barkod trigger'ı çalışmaz. | Bağlantı alanları kabul edilmez; her yazma transaction'ı başında `SET CONTEXT_INFO 0x`. Havuzlu bağlantıda sıfırlanma G5'te denenir. | C, A |
| E4 | Fiş silme zinciri | `TGR_StokFisi_InsteadOf_Delete` → satırlar (`ALTSTOK`, `SERIHRKT`, `LOTHAREKET` silinir; kart toplamı geri alınır; `STOKFISIDT_DEL`, `DEGISENSATIR`) → başlık (`STOKFISI_DEL`); 🟧 `__STOKFISI_DELETE` sair fişte `__DEPOTRANSFER` bağını, üretim fişinde `__URETIM` bağını ve `SEVKIYATBARKOD`'u temizler. | Fiş silme tek `DELETE STOKFISI WHERE StokFisi_ID = @id`; `_DEL` arşivleri API yazmaz. Program davranışı izlenecek (S10). | C, A |
| E5 | Sayım ↔ fiş bağı korunmuyor | `TGR_DEPOSAY_After_Delete` yalnız `DEPOSAYDT`'yi siler; fiş silme trigger'larının hiçbiri `DEPOSAY.StokFisi_FID`'e dokunmaz. | Aktarılmış sayımı silme reddedilir; fiş silmede bağ aynı transaction'da temizlenir (program davranışı S13'te izlenecek). | C, A |
| E6 | Sayımın çift aktarımı | Aktarım `… WHERE StokFisi_FID IS NULL`; denetim ile yazma arasında kilit yok. | Sayım başlığı `UPDLOCK` ile okunur; bağ güncellemesi tam 1 satır etkilemezse geri alınır. | C |
| E7 | Seri no yarışı | `SP$GetLastSeriNo`: `MAX(<PK>)` satırının numarası + `SP$CheckSeriNo`/`SP$SeriNoArttir` döngüsü; kilit yok, `IRSALIYENO` için tekillik kısıtı görülmedi. Numara en büyük numaradan değil en son kimlikten. | Aynı algoritma transaction içinde `sp_getapplock('STOKFISI:'+ISLEMKODU)` altında; INSERT öncesi aynı işlem kodu + numara denetimi. `STOKKODU` için de aynı. | C, A |
| E8 | Pazar yeri kuyruğu | Her fiş satırı `STOKKART`'ı günceller → 🟧 `__STOKKART_Update` kart pazar yerinde ya da `WebteYayinla = 1` ise `__AKTARIM`'a yazar; 🟧 `__J_STOK_UPDATE` `DurumKodu` değişince `__URETIMRCT`'i, TY/HB seçenekleri varsa takım bileşenlerinin `Aktarim`'ını değiştirir. Demoda pazar yeri yok, iz bırakmadı. | Beklenen yan etki; pazar yeri kullanan müşterinin **yazma test kopyasında** doğrulanacak (proje sahibi onayıyla). | C, A |
| E9 | Kart silmenin pazar yeri ve takım yan etkileri | 🟧 `__STOKKART_Delete` `__AKTARIM` ve 11 pazar yeri tablosundan siler (`__WOO_STOK` hariç). `TGR_TAKIMURUN_After_Delete` bileşen kartın `AutoCreated = 1` fiyatlarını siler. `BIRIMCARPAN`, `STOKRESIM`, `STOKKARTETIKETDEGER` silinmez. | Pazar yeri eşlemesi olan kartın silinmesi ilk sürümde reddedilir; yetim tablolar kart silme izlemesinde kesinleşir. | C, A |
| E10 | Birim çarpanı | Trigger'lar `GIRENMIKTAR`'ı çarpansız ekliyor. | **Kapandı (S8, bölüm 12):** program `GIRENMIKTAR`'ı ana birimde yazıyor (`MIKTARI × REFCARP`); API de öyle. | A |
| E11 | Sayım aktarımında hangi miktar | Tek örnek (mevcut 0, sayılan 10) "sayılan" ile "fark"ı ayırmıyor. | S12 izlenmeden sayım aktarım ucu yazılmaz. | C, A |
| E12 | Kart toplam alanlarının anlamı | Her trigger `AlisMiktari = GIREN ± …` yazıyor (alış miktarı değil, `GIREN`'in kopyası); `ALISFIYATI`'na döviz birim maliyeti; `SonHareketTarihi` eklemede yazılmıyor. | Bu alanlar maliyet kaynağı değil; API dokunmaz. | C, A |
| E13 | Programın ekran yan etkileri | `DELETE BARKOD WHERE StokKart_FID IS NULL` (bütün tablo), `UPDATE KULLANICIYETKI`, cari seçiminde `CARIKART.DurumKodu='Aktif'`. | Taklit edilmez ([kural 10](yazma-sureci.md#api-yazma-kurallar-her-yazma-ucu)). | C |
| E14 | İzleme yönteminin sınırı | XE oturumunda transaction başlangıç/commit olayı yok; tablo görüntüsü 20.000 satırla sınırlı. | Sonraki izlemelere `sql_transaction` olayı eklenir; büyük tablolar için hedefli görüntü. | C |

### Yanlış ya da abartılı çıkan bulgu

- C, `__STOKFISI_DELETE`'in yalnız `__DEPOTRANSFER` bağını temizlediğini yazdı; tanımda üretim fişleri için `__URETIM` ve `SEVKIYATBARKOD` temizliği de var (E4'e eklendi).
- C, hareketli kart silmede "yetim kayıt oluşacağı kesin değil" dedi; doğru çıktı ama nedeni FK'nin hem engellemesi hem de `DEPOSAYDT`/`URETIMDT` için engellememesi (bölüm 3).
