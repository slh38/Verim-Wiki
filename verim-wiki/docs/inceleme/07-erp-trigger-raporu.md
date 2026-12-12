# Fornext Master (Verim): işlem bazında tablo ve trigger analizi

!!! info "Bu belge ne için"
    Fornext Master (Verim) ERP'nin temel işlemlerinde (stok fişi, cari, kasa, alış/satış faturası) **hangi tabloya kimin yazdığını** ve bu sırada çalışan **trigger'larda gördüğümüz olası hataları** başlık başlık anlatır. ERP geliştirme ekibine iletilmek üzere hazırlandı. Amaç suçlamak değil, birlikte bakmak: **yanlış gördüğümüz yer olabilir**, düzeltilirse ya da yapı değişirse (ör. trigger'ların yerine prosedür gelirse) bu belgeyi yeniden kontrol ederiz.

    - **Hazırlayan:** Verim entegrasyon/API ekibi · **Tarih:** 12.12.2026
    - **Veritabanında hiçbir değişiklik yapılmadı.** Öneriler yalnız öneridir.
    - Belge müşteri verisi içermez; örnekler demo firmadaki deneme kayıtlarıdır.

## 1. Yöntem ve sürüm

| | |
|---|---|
| İzlenen ortam | Fornext Master demo ("1 Aylık Kullanım Demosu", bitiş 26.12.2026), firma veritabanı `Verim_1`, SQL Server 2019 |
| İzleme | Her işlem programın ekranından yapıldı; aynı anda **SQL Extended Events** ile programın gönderdiği komutlar ve trigger içi komutlar kaydedildi, işlem öncesi ve sonrası tablo görüntüleri karşılaştırıldı. |
| Kod incelemesi | Trigger, SP ve fonksiyon tanımları okundu; bulgular ayrıca ikinci bir bağımsız inceleme ile karşılaştırıldı. **Her bulgu tanımdaki kod satırıyla** verildi. |
| Sürüm karşılaştırması | Aynı nesneler, ERP'yi kullanan **11 farklı firma veritabanında** da karşılaştırıldı (bölüm 8). Bulguların çoğu bütün sürümlerde aynı koddur. |

**Önem dereceleri**

| İşaret | Anlamı |
|---|---|
| 🟥 | Veri kaybı: ilgisiz kayıtların silinmesi ya da başka belgenin bozulması |
| 🟧 | Yanlış toplam: stok/cari/kasa kart toplamı hareketlerden farklı kalır |
| 🟨 | Kod kusuru: etkisi sınırlı ya da belirli koşulda görülür |
| ℹ️ | Hata değil; tasarım notu ya da bilgi |

## 2. Özet: bulgu listesi

| No | Önem | İşlem | Nesne | Kısaca |
|---|---|---|---|---|
| F-1 | 🟥 | Fatura silme | `TGR_Fatura_After_Delete` | Satırı olmayan **bütün** irsaliyeler siliniyor (silinen faturaya bağlı olmasa da) |
| S-1 | 🟥 | Stok fişi satırı düzenleme | `TGR_STOKFISIDT_After_Update` | `ALTSTOK` güncellemesi yanlış kolonla eşleşiyor; başka fişin satırını bozabilir |
| F-2 | 🟧 | Fatura satırında stok kartı değiştirme | `TGR_FaturaDT_After_Update` | Eski karta yeni kartın maliyeti, yeni karta eski satırın miktarı yazılıyor |
| K-1 | 🟧 | Kasa hareketinde cari değiştirme | `TGR_KASAISLEM_After_Update` | TL toplamları (`TLBORC/TLALACAK`) eski/yeni cari arasında taşınmıyor |
| K-2 | 🟧 | Kasa hareketinde cari ekleme/kaldırma | `TGR_KASAISLEM_After_Update` | `NULL <> değer` karşılaştırması: cari boş ↔ dolu geçişi algılanmıyor |
| K-3 | 🟧 | Tahsili ödemeye çevirme | `TGR_KASAISLEM_After_Update` | `ELSE IF` nedeniyle yalnız `GIREN` düzeltiliyor, `CIKAN` eksik kalıyor |
| K-4 | 🟧 | Kasa tutarı yalnız TL/kur değişince | `TGR_KASAISLEM_After_Update` | Cari dalı yalnız döviz tutarı farkında çalışıyor |
| F-3 | 🟧 | Fatura tutarı yalnız TL/tarih değişince | `TGR_Fatura_After_Update` | Aynı desen: cari yalnız döviz tutarı farkında güncelleniyor |
| S-2 | 🟧 | Masraf/hizmet bağlı stok fişi satırı | `TGR_STOKFISIDT_After_Update`, `_After_Delete` | `@islemKodu` hiç atanmıyor; `INDMASHIZ` toplamı düzeltilmiyor |
| S-3 | 🟧 | Stok fişi satırı silme | `TGR_STOKFISIDT_After_Delete`, `FN$StokSonHareket` | `ALISFIYATI` NULL'a düşebiliyor |
| F-4 | 🟨 | Fatura iptali | `TGR_Fatura_After_Update` | İptalli faturada her güncellemede lot/seri hareketleri yeniden siliniyor |
| F-5 | 🟨 | Fatura satırı ekleme | `TGR_FaturaDT_After_Insert` | `@yeniIrsaliye_IslemKodu` atanmadan karşılaştırılıyor |
| K-5 | 🟨 | Kasa silme (çek/senet) | `TGR_KASAISLEM_After_Delete` | `KS_SenetOdeme` iki kez yazılmış; muhtemelen `KS_CekOdeme` eksik |
| K-6 | 🟨 | Kasa silme (taksit) | `TGR_KASAISLEM_After_Delete` | `IF` sonrası `BEGIN/END` yok; ikinci adım koşuldan bağımsız |
| K-7 | 🟨 | Kasa düzenleme | `TGR_KASAISLEM_After_Update` | `@deletedCariKuru` hiç atanmıyor (yeni kur değişkeni eziliyor) |
| C-1 | 🟨 | Dekont/kasa silme | `TGR_DEKONTISL_After_Delete` | Silinecek satır yokken de `rpr_DELETEDRECORDS`'a boş kayıt yazıyor |
| G-1 | 🟨 | Hepsi | Çoğu trigger | `inserted`/`deleted` tek satır varsayılıyor |
| G-2 | ℹ️ | Fatura, kasa, cari | `SP$GetLastSeriNo` | Son belge silinince numarası tekrar veriliyor; numara form açılırken üretiliyor |
| G-3 | ℹ️ | Kasa | `KASAKART` | Dövizli işlemde kasa kartı toplamı yalnız kasa para birimini tutuyor |
| G-4 | ℹ️ | Hepsi | `TABLODEGKISI` | `DOSYAADI` bazen sonda boşlukla (`'KASAISLEM '`), bazen boşluksuz yazılıyor |
| G-5 | ℹ️ | Program açılışı | `StokFisiDTAfterUpdate/Delete` | Program yeni trigger'ı adla ararken Türkçe harmanlamada `i`/`I` farkı yüzünden bulamıyor; eski stok fişi trigger'larını açık bırakıyor |
| SP-1 | 🟧 | Sipariş ekleme/düzenleme/silme, fazla faturalandırma | `TGR_SiparisDT_After_Insert/Update/Delete` | Stok kartı rezerv (`REZERVMIKAR`) ve beklenen sipariş hesabı üç trigger'da farklı koşullarla yapılıyor |
| SP-2 | 🟨 | Sipariş satırında stok kartı değiştirme | `TGR_SiparisDT_After_Update` | Eski kartın `BEKLENENSIPARIS`'i düzeltilmiyor; `REZERVMIKAR` farklı filtreyle |
| SP-3 | 🟨 | Faturası silinen siparişin yeniden açılması | `TGR_SiparisDT_After_Update` | Satır durumu, başlık güncellenmeden **önce** okunan eski başlık durumuyla yazılıyor |
| SP-4 | 🟨 | Sipariş durum hesabı | `SP$SiparisDurumuAyarla_SiparisSatirinaGore`, `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore` | Başlangıç atamaları atanmamış değişkenle `if` içinde; hiç çalışmıyor, `KARSILANAN` NULL kalabiliyor |
| SP-5 | ℹ️ | Sipariş / satır silme | `TGR_Siparis_InsteadOf_Delete`, `TGR_SiparisDT_InsteadOf_Delete` | Karşılanmış sipariş sessizce silinmiyor (hata yok); satır silmede karşılanma denetimi yok |
| SP-6 | 🟨 | Sipariş iptali | `TGR_SiparisDT_After_Update` | Bütün satırları iptal edilen siparişin başlığı "karşılandı" yapılıyor; programın yazdığı iptal durumu kayboluyor |

Ayrıntılar aşağıda işlem işlem.

---

## 3. Stok fişi

### 3.1 Stok fişi ekleme (sair giriş / çıkış)

| Adım | Kim | Ne yazıyor |
|---|---|---|
| 1 | Program | `INSERT STOKFISI` (başlık), numara `SP$GetLastSeriNo` ile |
| 2 | Program | Her satır için `INSERT STOKFISIDT` (`GIRENMIKTAR/CIKANMIKTAR` ana birimde: `MIKTARI × REFCARP`) |
| 3 | `TGR_STOKFISIDT_After_Insert` | `STOKKART` toplamları (`GIREN/CIKAN`, `GirenMiktarToplam`…), `ALTSTOK`; depo transferinde karşı satırı açar |
| 4 | Program (ayrı oturum) | `TABLODEGKISI` |

**ℹ️ Not (depo transferi):** karşı satır `GC_Tipi` ve `ISLEMKODU` değiştirilmeden kopyalanıyor; yön tersine dönerken `GC_Tipi` aynı kalıyor. `GC_Tipi`'ye dayanan raporlar transferde yanlış yön görebilir.

**🟨 Not:** satırda `ISLEMKODU` boş gelirse `IF (@insertedIslemKodu <> 'ST_DepoTransferi')` NULL'da yanlış olur ve kart toplamı sessizce atlanır.

### 3.2 Stok fişi satırı düzenleme (miktar, fiyat)

Program değişen satıra `UPDATE STOKFISIDT` gönderiyor → `TGR_STOKFISIDT_After_Update` kart toplamlarını farkla düzeltiyor.

**🟥 S-1. `ALTSTOK` yanlış kolonla eşleşiyor**

```sql
-- TGR_STOKFISIDT_After_Update
UPDATE ALTSTOK SET ...
WHERE StokFisi_FID = @updatedStokFisiDT_ID;
```

Satır kimliği (`StokFisiDT_ID`) başlık kolonu `StokFisi_FID` ile karşılaştırılıyor. Silme trigger'ı doğru kolonu (`StokFisiDT_FID`) kullanıyor. Sonuç: düzenlenen satırın `ALTSTOK` kaydı güncellenmiyor; kimliği tesadüfen o sayıya eşit olan **başka bir fişin** `ALTSTOK` satırları değişiyor.
**Öneri:** `WHERE StokFisiDT_FID = @updatedStokFisiDT_ID`.

**🟧 S-2. `@islemKodu` atanmıyor**

```sql
DECLARE ... @islemKodu varchar(25), ...
-- atanan değişken @updatedIslemKodu; @islemKodu hiç set edilmiyor
IF (@islemKodu = 'ST_UretimGiris') or (@islemKodu = 'ST_SairGiris') or (@islemKodu = 'ST_Devir')
```

`INDMASHIZ` (masraf/hizmet kartı) toplamını düzelten dallar hiç çalışmaz. Silme trigger'ında da `INDMASHIZ` geri alma yok. Masraf/hizmet bağlı satır düzenlenince ya da silinince `INDMASHIZ.BORC/ALACAK` hareketlerden farklı kalır.
**Öneri:** `@islemKodu` yerine `@updatedIslemKodu`; silmeye `INDMASHIZ` geri alma.

### 3.3 Stok fişi satırı / fişi silme

Program `DELETE STOKFISI` → `TGR_StokFisi_InsteadOf_Delete` satırları siler → her satırda `TGR_STOKFISIDT_After_Delete` (kart toplamı geri, `ALTSTOK`, `SERIHRKT`, `LOTHAREKET` silinir, `STOKFISIDT_DEL`, `DEGISENSATIR`) → başlık `STOKFISI_DEL`.

**🟧 S-3. `ALISFIYATI` NULL'a düşüyor**

```sql
-- TGR_STOKFISIDT_After_Delete
ALISFIYATI = CASE WHEN COALESCE(@maliyet, 0) > 0 THEN @maliyet END,
```

`ELSE` yok; `@maliyet` `FN$StokSonHareket`'ten geliyor ve bu fonksiyon yalnız `FT_Alis`, `FT_Mustahsil`, `ST_Devir`, `ST_MalSayimi`, `ST_UretimGiris` hareketlerine bakıyor (`ST_SairGiris` yok). Örnek: alışı sair girişle yapılmış bir stokun herhangi bir satırı silinince `ALISFIYATI` 20 → NULL. Satış faturası silmede de aynı desen: `SATISFIYATI` ve `SonHareketTarihi` geri hesaplanmıyor, NULL oluyor.
**Öneri:** `ELSE ALISFIYATI` ve fonksiyonun hareket listesinin gözden geçirilmesi.

**🟨 Not:** `SP$DegisenStokFisiStokToplamlari` kart toplamlarını farklı bir formülle yeniden kuruyor ve sonunda `DELETE DEGISENSATIR` komutu **`WHERE`'siz**: aynı anda çalışan başka oturumun kuyruğu da silinir.

**🟨 Not:** sayım (`DEPOSAY`) ile fiş arasındaki bağ fiş silinince temizlenmiyor; `TGR_DEPOSAY_After_Delete` yalnız `DEPOSAYDT`'yi siliyor.

---

## 4. Cari

### 4.1 Cari kart ekleme

| Adım | Kim | Ne yazıyor |
|---|---|---|
| 1 | Program | Hesap kodu önerisi `SP$GetLastSeriNo 'CARIKART', 'HESAPKODU', …` |
| 2 | Program | `INSERT CARIKART` (yalnız doldurulan kolonlar) |
| 3 | Program (ayrı oturum) | `INSERT TABLODEGKISI ('CARIKART ', …)` |

`CARIKART`'ta insert trigger'ı yok.

### 4.2 Cari açılış kartı

| Adım | Kim | Ne yazıyor |
|---|---|---|
| 1 | Program | Pencere açılırken `UPDATE CARIKART SET DurumKodu = 'Aktif'` (değer aynı olsa da `TGR_CARIKART_After_Update` çalışır) |
| 2 | Program | `INSERT DEKONTISL (… ISLEMKODU 'CR_AcilisKarti', DekontFisi_FID = 0 …)` |
| 3 | `TGR_DekontIsl_After_Insert` | Cari `BORC/ALACAK`, `TL…`, `BAKIYE…` toplamları |

**🟨 Not:** `TGR_CARIKART_After_Update`, `SECENEK.MASRAFCARILERI = 0` iken masraf carisi (`CRK_Masraf`) bakiyesi sıfır değilse `BORC/ALACAK`'ı NULL yapıyor. Dekont trigger'ı kart güncellediği için iç içe çalışmada masraf carisinin açılış bakiyesi silinebilir (izlenmedi, koddan).

### 4.3 Cari düzenleme (ünvan / kod)

| Adım | Kim | Ne yazıyor |
|---|---|---|
| 1 | Program | `UPDATE CARIKART SET …` (yalnız değişen kolonlar) |
| 2 | **Program** (ayrı oturumdan, trigger değil) | `EXEC SP$CariKoduVeyaAdiDegistir @id`: `BANKAISLEM`, `PERFATURA`, `KASAISLEM`, `SIPARIS`, `FATURA`, `IRSALIYE`, `DEKONTISL`, `CEKBORDRO`, `CEKBORDRODT`, `CEKKART`, `TAKSITPLANI`, `TAKSITPLANIDT` içindeki kod/ad kopyalarını günceller |
| 3 | `TGR_CARIKART_After_Update` | `CRK_Masraf`'tan başka tipe geçişte `SP$BakimCariKartToplamlariTEK`; `WebCarisi` 1 → 0'da `INSERT WEBAKTIFPASIF` |

**ℹ️ Not:** ünvan yayılımı ayrı oturumda çalıştığı için `UPDATE CARIKART` ile aynı transaction'da değil; arada hata olursa hareketlerde eski ünvan kalır. Trigger `HESAPKODU/HESAPADI` değişkenlerini okuyor ama kullanmıyor; yayılım trigger'a alınabilir.

### 4.4 Cari silme

Program önce denetliyor (`CEKKART`, `SIPARIS`, `IRSALIYE`, `FN$CariHesapExtresi`), sonra `DELETE CARIKART`.

`TGR_CARIKART_After_Delete`: `rpr_DELETEDRECORDS`, **`DELETE FIYAT` ve `DELETE ADRES WHERE CariKart_FID = @id`**; `SEVKADRES` FK ile cascade. Program ayrıca `INSERT SILINEN`.

**ℹ️ Not:** `CariKart_FID` kolonu olan 82 tablo var; FK'siz olanlar (`CEKKART`, `TAKSITPLANI`, `STOKFISIDT`…) programın denetimine girmezse yetim kalabilir.

**🟨 C-1. Boş silme kaydı**

```sql
-- TGR_DEKONTISL_After_Delete
INSERT INTO rpr_DELETEDRECORDS (DeletedRecord_ID, TableNameOfDeletedRecord) ...
```

`deleted` boşken de çalışıyor: kasa hareketi silinirken `DELETE DEKONTISL WHERE MasrafKasaIslem_FID = @id` 0 satır silse bile `rpr_DELETEDRECORDS`'a `DeletedRecord_ID = NULL` satırı yazılıyor. **Öneri:** trigger başına `IF NOT EXISTS (SELECT 1 FROM deleted) RETURN`.

---

## 5. Kasa

### 5.1 Tahsil / ödeme / kasa açılış (ekleme)

| Adım | Kim | Ne yazıyor |
|---|---|---|
| 1 | Program | `INSERT KASAISLEM` (başlıksız, `KasaFisi_FID = 0`; tahsil `BORC`, ödeme `ALACAK`) |
| 2 | `TGR_KASAISLEM_After_Insert` | `KASAKART.GIREN/CIKAN`, cari `BORC/ALACAK`, `TL…`, `SONISLEMTRH`; gider kartı varsa `INDMASHIZ.BORC` |
| 3 | Program (ayrı oturum) | `INSERT TABLODEGKISI` |

Toplu tahsil/ödeme: önce `INSERT KASAFISI`, sonra her satır `INSERT KASAISLEM (KasaFisi_FID)`. **Masraf carili** toplu ödemede program ayrıca `INSERT DEKONTISL (CR_BorcDekontu, MasrafKasaIslem_FID)` ve `UPDATE KASAISLEM SET MasrafDekontIsl_FID` yazıyor.

### 5.2 Kasa hareketi düzenleme

Program `UPDATE KASAISLEM SET BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, DONEMNO` (satır sürüm denetimi yok) → `TGR_KASAISLEM_After_Update`.

**🟧 K-1. Cari değişince TL toplamları taşınmıyor**

```sql
-- cari değişti dalı
UPDATE CARIKART SET BORC   = coalesce(BORC, 0)   - coalesce(@deletedDovizAlacak, 0),
                    ALACAK = coalesce(ALACAK, 0) - coalesce(@deletedDovizBorc, 0)
 WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
UPDATE CARIKART SET BORC   = coalesce(BORC, 0)   + coalesce(@insertedDovizAlacak, 0),
                    ALACAK = coalesce(ALACAK, 0) + coalesce(@insertedDovizBorc, 0)
 WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
```

Ekleme ve silme trigger'ları `TLBORC/TLALACAK`'ı da yazıyor, bu dal yazmıyor. Cari değiştirilen hareketten sonra iki kartın TL toplamı hareketlerden farklı kalır.
**Öneri:** dala `TLBORC/TLALACAK` eklenmesi.

**🟧 K-2. Cari boş ↔ dolu geçişi algılanmıyor**

```sql
IF (@insertedCariKart_FID <> @deletedCariKart_FID) or (@insertedKrediCariKart_FID <> @deletedKrediCariKart_FID)
...
if (@deletedCariKart_FID is not null) and (@insertedCariKart_FID <> @deletedCariKart_FID)
```

Biri NULL ise karşılaştırma `UNKNOWN`; carisiz harekete cari eklemek ya da cariyi kaldırmak kart toplamlarına yansımıyor.
**Öneri:** `ISNULL(@insertedCariKart_FID, 0) <> ISNULL(@deletedCariKart_FID, 0)`.

**🟧 K-3. Aynı satırda giriş ve çıkış birlikte değişince**

```sql
IF (coalesce(@insertedBorc, 0) <> coalesce(@deletedBorc, 0))
    UPDATE KASAKART SET GIREN = coalesce(GIREN, 0) + (coalesce(@insertedBorc, 0) - coalesce(@deletedBorc, 0)) ...
ELSE IF (coalesce(@insertedAlacak, 0) <> coalesce(@deletedAlacak, 0))
    UPDATE KASAKART SET CIKAN = ...
```

Tahsil (`BORC 1000`) ödemeye (`ALACAK 1000`) çevrilirse `GIREN` düşer ama `CIKAN` artmaz. Aynı dosyanın başka dalında `ELSE IF` yorum satırına alınmış; bu dalda kalmış.
**Öneri:** `ELSE` kaldırılarak iki `IF`.

**🟧 K-4. Yalnız TL tutarı ya da kur değişince**

```sql
ELSE IF (@insertedDovizAlacak <> @deletedDovizAlacak) or (@insertedDovizBorc <> @deletedDovizBorc)
BEGIN
    ... TLBORC = coalesce(TLBORC, 0) + coalesce(@insertedTLAlacak, 0) - coalesce(@deletedTLAlacak, 0) ...
```

Cari TL toplamları yalnız döviz tutarı değişince güncelleniyor. Dövizli bir harekette yalnız kur (dolayısıyla TL karşılığı) düzeltilirse cari TL toplamı eski kalır.
**Öneri:** koşula `TLBORC/TLALACAK` farkı da eklenmeli.

**🟨 K-7. `@deletedCariKuru` atanmıyor**

```sql
-- FROM deleted bloğunda
@insertedCariKuru = CARIKURU,
```

`deleted` okunurken yeni kur değişkeni eziliyor, `@deletedCariKuru` hiç atanmıyor. Bugünkü kodda bu değişkenler sonra kullanılmadığı için etkisi yok; ileride kullanılırsa hata verir.

### 5.3 Kasa hareketi silme

Program `DELETE KASAISLEM` → `TGR_KASAISLEM_InsteadOf_Delete` (imleçle, satır satır) → `TGR_KASAISLEM_After_Delete`: kasa ve cari toplamı geri, `SONISLEMTRH`, `KASAISLEM_DEL`, `BAGLIPROJEDT`, `DELETE DEKONTISL WHERE MasrafKasaIslem_FID`, `rpr_DELETEDRECORDS`; **`Fatura_FID` varsa `UPDATE FATURA SET KAPATMA = NULL`**. Program ayrıca `INSERT SILINEN` ve `UPDATE BAKIMONARIM SET ODEMESEKLI = 'Açık Hesap'`.

**ℹ️ Not (kapatma):** nakit kapatmalı faturanın kasa satırı kasadan uyarısız silinebiliyor; fatura açık hesaba dönüyor. Birden çok kapatma hareketi olan faturada, biri silinince diğerleri dururken `KAPATMA` yine NULL oluyor.

**🟨 K-5. Yinelenen işlem kodu**

```sql
ELSE IF (@deletedIslemKodu = 'KS_CekTahsil') or (@deletedIslemKodu = 'KS_SenetTahsil')
     OR (@deletedIslemKodu = 'KS_SenetOdeme') or (@deletedIslemKodu = 'KS_SenetOdeme')
```

`KS_SenetOdeme` iki kez yazılmış; dördüncünün `KS_CekOdeme` olması bekleniyor. Aynı dalda `DELETE CEKBORDRO WHERE CekBordro_ID = …` bordronun başka satırları var mı bakmadan siliyor.

**🟨 K-6. Eksik `BEGIN/END`**

```sql
IF (@deletedIslemKodu = 'KS_TaksitOdeme')
    UPDATE CARIKART SET KREDIBORC = ...
    IF @deletedTaksitPlaniDT_FID IS NOT NULL          -- girinti koşula bağlı gibi, ama değil
        UPDATE TAKSITPLANIDT SET FISEAITTOPLAM = ..., KALAN_ALACAK = ...
```

İkinci `IF` `KS_TaksitOdeme` koşulundan bağımsız çalışıyor.

### 5.4 Virman, bankaya yatan / bankadan çekilen, döviz alış

| İşlem | Program | Trigger |
|---|---|---|
| Virman | `INSERT KASAISLEM (KS_VirmanBorc)` | Karşı kasaya `KS_VirmanAlacak` aynası (`KarsiKasaIslem_FID`, `TMP_Virman`) |
| Bankaya yatan / çekilen | `INSERT KASAISLEM (KS_BankayaYatan / KS_BankadanCekilen)` | `INSERT BANKAISLEM (BN_KasadanYatan / BN_KasayaAktarilan)`, `BANKAKART` |
| Döviz alış | `INSERT KASAISLEM (KS_DovizAlis, PARABIRIMI '$', ISLEMKURU)` | Aynı kasaya TL çıkış aynası `KS_DovizAlisE` |

Ayna satırları yalnız `KarsiKasaIslem_FID IS NULL` / `BankaIslem_FID IS NULL` iken açılıyor (0 değil).

**ℹ️ G-3. Kasa kartı döviz girişini tutmuyor:** TL kasada 100 $ alışta `KASAKART.CIKAN += 3500` oldu, 100 $ giriş kart toplamına yansımadı. Kasanın döviz bakiyesi yalnız hareketlerden hesaplanabiliyor.

**🟨 Not:** döviz aynası eklemede `ALACAK*ISLEMKURU` ile, düzenlemede `inserted.TLALACAK` ile hesaplanıyor; yuvarlama ya da elle değişen TL karşılığında ikisi ayrışabilir. Ayna satırının `SERINO`'su güncellemede ana satırınkiyle eziliyor (`SERINO = inserted.SERINO`). Virman/banka/döviz düzenlemesi `TMP_Virman` bayrağına bağlı; bayrak NULL iken ayna güncellenmiyor.

---

## 6. Alış ve satış faturası

### 6.1 Fatura ekleme

| Adım | Kim | Ne yazıyor |
|---|---|---|
| 1 | Program | `INSERT FATURA` (tutarlar, `NETALACAK/NETBORC`; `DOVIZ…/TL…` boş) → `TGR_FATURA_After_Insert` (cari dalı 0 ekler) |
| 2 | Program | Her satır `INSERT FATURADT` → `TGR_FaturaDT_After_Insert`: **otomatik irsaliye** (`IRSALIYE`, `IR_Alis/IR_Satis`, `DRM='F'`), `STOKKART` toplamları |
| 2b | Program | Ayrı oturumdan her satır için `exec SP$FaturaAfterInsertTriggerYerine <FaturaDT_ID>`: stok kartı son hareket/fiyat, sipariş karşılanan miktarı, tedarik ve alt stok toplamları. Fatura satırıyla **aynı transaction'da değil**; program arada kapanırsa sipariş açık kalır |
| 3 | Program | `UPDATE FATURA SET DONEM, NET…, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, DONEMNO` → `TGR_Fatura_After_Update`: **cari bakiye burada artar** (0 → tutar farkı), irsaliye başlığı eşitlenir |
| 4 | Program | Kapatma varsa `INSERT KASAISLEM (KS_Tahsil, Fatura_FID)`; `TABLODEGKISI`; `UPDATE LOTHAREKET` |

**🟨 F-5. İrsaliye işlem kodu eşlemesi**

```sql
-- TGR_FaturaDT_After_Insert
if @fatura_IslemKodu = 'FT_Alis' or @yeniIrsaliye_IslemKodu = 'IR_AlisIK'
    SET @yeniIrsaliye_IslemKodu = 'IR_Alis'
```

`@yeniIrsaliye_IslemKodu` bu noktada henüz atanmamış (NULL); ikinci koşul hiçbir zaman doğru olmaz. Büyük olasılıkla `@fatura_IslemKodu = 'FT_AlisIK'` kastedilmiş.

**ℹ️ Not:** otomatik irsaliye `@Inserted_FaturaDT_Is_Irsaliyeden = 0` şartına bağlı; `IS_IRSALIYEDEN` NULL gelirse irsaliye oluşmuyor.

### 6.2 Fatura düzenleme

Program `UPDATE FATURA` (bütün tutarlar, satır sürüm denetimi yok) → `TGR_Fatura_After_Update` (cari farkla, irsaliye eşitleme); değişen her satır `UPDATE FATURADT` → `TGR_FaturaDT_InsteadOf_Update`* → `TGR_FaturaDT_After_Update` (stok farkla).

\* `TGR_FaturaDT_InsteadOf_Update` demoda var; incelenen müşteri veritabanlarının çoğunda yok ya da farklı sürüm (bölüm 8).

**🟧 F-2. Satırda stok kartı değiştirilince kartlar karışıyor**

```sql
-- eski kart güncellenirken
ALISFIYATI = CASE WHEN ... THEN dbo.FN$SonAlisMaliyeti(@insertedStokKart_FID) else ALISFIYATI END,
...
WHERE STOKKART.StokKart_ID = @deletedStokKart_FID;

-- yeni kart güncellenirken
GirenMiktarToplam = COALESCE(GirenMiktarToplam, 0) + coalesce(@deletedGirenMiktar, 0),
CikanMiktarToplam = COALESCE(CikanMiktarToplam, 0) + coalesce(@deletedCikanMiktar, 0),
```

Eski karta **yeni** kartın son alış maliyeti, yeni karta **eski** satırın miktarı yazılıyor. Örnek: A stokundan 10 adetlik satır B stokundan 25 adet yapılırsa B'nin `GIREN`'i 25 artarken `GirenMiktarToplam`'ı 10 artar.
**Öneri:** eski kartta `@deletedStokKart_FID`, yeni kartta `@insertedGirenMiktar/@insertedCikanMiktar`.

**🟧 F-3. Yalnız TL tutarı ya da tarih değişince**

```sql
ELSE IF (@insertedDovizAlacak <> @deletedDovizAlacak) or (@insertedDovizBorc <> @deletedDovizBorc)
    UPDATE CARIKART SET SONISLEMTRH = ..., BORC = ..., TLBORC = ... 
```

Kasa K-4 ile aynı desen: dövizli faturada yalnız kur düzeltilirse cari TL toplamı, yalnız tarih düzeltilirse `SONISLEMTRH` güncellenmez.

**ℹ️ Not (iskonto satırı):** dip iskontolu faturada iskonto satırının `INDTL`'i bir kayıt geriden geliyor (eklemede 0, düzenlemede bir önceki değerin tutarı); başlık `INDIRIM` doğru. `FATURAMALIYETI` eklemede dip iskonto öncesi, düzenlemeden sonra dip iskonto sonrası değeri taşıyor.

### 6.3 Fatura silme

| Adım | Kim | Ne yazıyor |
|---|---|---|
| 1 | Program | `DELETE FATURA WHERE Fatura_ID = @id` |
| 2 | `TGR_Fatura_InsteadOf_Delete` | `DELETE FATURADT WHERE Fatura_FID = @id AND IS_IRSALIYEDEN != 1` |
| 3 | `TGR_FaturaDT_InsteadOf_Delete` (her satır) | `DELETE ALTSTOK, SERIHRKT, FATURASTOKDETAY, LOTHAREKET, EFATURAVERGI, IHRACATSTOK`, takım ürünse `STOKFISI`, `MUHHAREKET (FT_%)` → `TGR_FaturaDT_After_Delete`: stok geri, `FATURADT_DEL` |
| 4 | `TGR_Fatura_After_Delete` | **irsaliye silme (F-1)**, cari geri, `FATURA_DEL`, `BAGLIPROJEDT`, `rpr_DELETEDRECORDS` |
| 5 | Program | `INSERT SILINEN`; `UPDATE SERIHRKT / LOTHAREKET / FATURADT SET Fatura_FID = NULL`; `UPDATE IRSALIYE SET Fatura_FID = NULL, DRM = ''` |

**🟥 F-1. İlgisiz irsaliyeler siliniyor**

```sql
-- TGR_Fatura_After_Delete
DELETE FROM IRSALIYE
 WHERE NOT EXISTS (SELECT 1 FROM FATURADT WHERE FATURADT.Irsaliye_FID = IRSALIYE.Irsaliye_ID)
```

Silme, silinen faturayla sınırlı değil: veritabanında `FATURADT` satırı bağlı olmayan **her** irsaliye başlığı siliniyor. Elle açılmış ama satırı henüz girilmemiş ya da satırları faturaya bağlanmamış bir irsaliye, ilgisiz bir fatura silindiğinde kaybolur (`IRSALIYE_DEL`'e düşer). Kod 11 veritabanının hepsinde aynı.
**Öneri:** `AND IRSALIYE.Fatura_FID IN (SELECT Fatura_ID FROM deleted)` (ya da otomatik irsaliye koşulu `DRM = 'F'`).

### 6.4 Fatura iptali

**🟨 F-4. İptalli faturada her güncellemede silme**

```sql
-- TGR_Fatura_After_Update
if @Iptal = 1
begin
    Delete LOTHAREKET where Fatura_FID = @Fatura_ID and FaturaDT_FID in (...)
    Delete SERIHRKT   where Fatura_FID = @Fatura_ID and FaturaDT_FID in (...)
```

Koşul eski değere bakmıyor (`deleted.Iptal = 0 and inserted.Iptal = 1` değil). İptal edilmiş faturada başka bir alan güncellendiğinde de blok yeniden çalışıyor; iptalden dönüşte silinen lot/seri hareketleri geri gelmiyor.

---

## 6b. Sipariş ve teklif

İzlenen işlemler (2026-12-12): alınan ve verilen sipariş ekleme, düzenleme, silme, iptal; kısmi faturalandırma; verilen teklif ekleme; teklifi siparişe dönüştürme; siparişi faturalandırma ve faturayı silme. Program `SIPARIS` (başlık) ve `SIPARISDT` (satır) yazar; satırın karşılanan miktarı, stok kartının rezerv/beklenen sipariş toplamı ve durum kodları trigger'larla güncellenir. Sipariş cari, stok miktarı ve kasayı değiştirmez.

**🟧 SP-1. Rezerv hesabı üç trigger'da farklı**

```sql
-- TGR_SiparisDT_After_Insert ve TGR_SiparisDT_After_Delete
FROM SIPARISDT INNER JOIN SIPARIS ON SIPARISDT.Siparis_FID = SIPARIS.Siparis_ID
WHERE (SIPARIS.DURUMKODU <> 'SP_Karsilandi') AND (SIPARIS.ISLEMKODU = 'SP_AlinanSiparis')
  AND ... AND (SIPARISDT.KALAN > 0)

-- TGR_SiparisDT_After_Update
FROM SIPARISDT
WHERE (StokKart_FID = @insertedStokKart_FID) AND (ISLEMKODU = 'SP_AlinanSiparis')
  AND ... AND (KALAN <> 0)
```

| Koşul | INSERT / DELETE | UPDATE |
|---|---|---|
| Belge türü | başlıktan (`SIPARIS.ISLEMKODU`) | satırdan (`SIPARISDT.ISLEMKODU`) |
| Başlık `SP_Karsilandi` | hariç | bakılmıyor |
| Negatif `KALAN` (fazla faturalanmış satır) | hariç (`> 0`) | **dahil** (`<> 0`) |
| `BEKLENENSIPARIS`'te satır `SP_Karsilandi` | hariç | bakılmıyor |

Aynı stok kartının rezerv toplamı, en son hangi trigger çalıştığına göre farklı çıkabilir. Öneri: üç trigger tek bir hesap SP'sini çağırsın.

Demoda görüldü (2026-12-12): 1 KUTU (10 Adet) verilen sipariş 2 KUTU ile faturalandı; program uyarı vermedi. Sipariş kapandı (`SP_Karsilandi`, `KALAN −1`), ama UPDATE trigger'ı negatif kalanı ve kapanmış satırı toplama kattığı için stok kartında `BEKLENENSIPARIS = −10` kaldı; açık sipariş yokken INSERT/DELETE formülü 0 (NULL) verirdi.

**🟨 SP-2. Satırda stok kartı değişince eski kart**

```sql
-- TGR_SiparisDT_After_Update
IF (@deletedStokKart_FID <> @insertedStokKart_FID)
BEGIN
    UPDATE STOKKART SET REZERVMIKAR = (...)   -- KALAN > 0 ve SP_Tamamlandi filtresi yok
    WHERE StokKart_ID = @deletedStokKart_FID;
END;
```

Eski kart için yalnız `REZERVMIKAR` yeniden hesaplanıyor; verilen siparişte eski kartın `BEKLENENSIPARIS` değeri olduğu gibi kalıyor.

**🟨 SP-3. Satır yeniden açılırken eski başlık durumu**

```sql
-- TGR_SiparisDT_After_Update
SELECT @siparisDurumKodu = DURUMKODU FROM SIPARIS WHERE Siparis_ID = @insertedSiparis_FID;  -- ör. 'SP_Karsilandi'
...
UPDATE SIPARIS SET DURUMKODU = 'SP_Bekliyor' WHERE ... AND (SIPARIS.DURUMKODU = 'SP_Karsilandi')
...
IF (@insertedKalanMiktar > 0) AND (@insertedDurumKodu = 'SP_Karsilandi') and (@insertedIslemKodu <> 'SP_Tedarik')
    UPDATE SIPARISDT SET DURUMKODU = @siparisDurumKodu   -- hâlâ 'SP_Karsilandi'
```

Faturası silinen (ya da miktarı artırılan) siparişte satır, başlık açıldıktan sonra yine "karşılandı" yazılabiliyor. Demoda sonuç doğru çıktı, çünkü bu `UPDATE` trigger'ı iç içe bir kez daha çalıştırıyor ve ikinci turda başlık artık `SP_Bekliyor`. İç içe trigger kapalı (`nested triggers = 0`) bir sunucuda satır karşılandı olarak kalır.

**🟨 SP-4. Atanmamış değişkenle başlangıç ataması**

```sql
-- SP$SiparisDurumuAyarla_SiparisSatirinaGore (SP$TedarikMiktarlariniAyarla… içinde de aynı)
DECLARE @toplamKarsilananMiktar DECIMAL(18,6), ...
if @toplamKarsilananMiktar >= 0      -- NULL; koşul hiçbir zaman doğru değil
    SET @toplamKarsilananMiktar = 0;
```

Muhtemelen `if @x is null` amaçlanmış. Bağlı fatura yokken `SUM` NULL döner ve `KARSILANAN` NULL yazılır (0 değil). Raporlarda `COALESCE` gerekir.

**ℹ️ SP-5. Silme denetimi**

```sql
-- TGR_Siparis_InsteadOf_Delete
IF ((SELECT COALESCE(SUM(KARSILANAN), 0) FROM dbo.SIPARISDT WHERE (Siparis_FID = @deletedSiparis_ID)) = 0)
BEGIN
    DELETE FROM SIPARISDT WHERE (Siparis_FID = @deletedSiparis_ID)
    DELETE FROM SIPARIS WHERE Siparis_ID = @deletedSiparis_ID
END
```

Karşılanmış siparişte hiçbir şey silinmiyor ama hata da verilmiyor (çağıran tarafa başarılı görünür); `DevirKarsilanan` bakılmıyor. `TGR_SiparisDT_InsteadOf_Delete` ise satırı karşılanma durumuna bakmadan siliyor. Öneri: karşılanmış siparişte `RAISERROR`/`THROW`; satır silmede aynı denetim.

**🟨 SP-6. İptal edilen sipariş "karşılandı" oluyor**

```sql
-- TGR_SiparisDT_After_Update
SELECT @varDecimal = SUM(COALESCE(KALAN, 0)) FROM SIPARISDT WHERE (DURUMKODU <> 'SP_Tamamlandi') and (DURUMKODU <> 'SP_IptalEdildi') and
(SIPARISDT.Siparis_FID = @insertedSiparis_FID) AND COALESCE(KALAN, 0) > 0
IF ((COALESCE(@varDecimal, 0) ) <= 0)  AND (@insertedDurumKodu <> 'SP_Tamamlandi')
BEGIN
    UPDATE SIPARIS SET DURUMKODU = 'SP_Karsilandi'
    WHERE SIPARIS.Siparis_ID = @insertedSiparis_FID
END
```

Demo denemesi (2026-12-12): faturasız sipariş "İptal Edildi" yapılıp kaydedildi. Program başlığa `SP_IptalEdildi` yazdı; ardından satır güncellemesi bu trigger'ı çalıştırdı, iptal satırı açık kalandan sayılmadığı için başlık `SP_Karsilandi` oldu. Başlık durumuna bakan liste ve raporlar iptal edilmiş siparişi "karşılandı" gösterir. Aynı trigger'da satırın kendi durumu da korunmuyor: `KALAN` 0 olan satıra (`IF (@insertedKalanMiktar <= 0)` ve `IF ((@insertedKalanMiktar = 0) AND (@insertedDurumKodu <> 'SP_Karsilandi') …)`) iptal yazılırsa satır da `SP_Karsilandi` olur. Öneri: koşula `@insertedDurumKodu <> 'SP_IptalEdildi'` eklenmeli ya da bütün satırlar iptalse başlık `SP_IptalEdildi` yapılmalı.

---

## 7. Bütün işlemlerde ortak

**🟨 G-1. Tek satır varsayımı.** `TGR_KASAISLEM_After_Insert/Update`, `TGR_FATURA_After_Insert`, `TGR_Fatura_After_Update`, `TGR_FaturaDT_After_Update`, `TGR_CARIKART_After_Update`, `TGR_STOKFISIDT_After_Update`, `TGR_StokFisi_After_Delete`, `TGR_DEPOSAY_After_Delete`… `SELECT @x = kolon FROM inserted` ile tek satır okuyor. Program satır satır yazdığı sürece sorun yok; toplu `INSERT … SELECT` ya da çok satırlı `UPDATE` (ör. bir bakım betiği) yalnız bir satırın toplamını işler. `TGR_KASAISLEM_After_Update` içindeki `(SELECT BORC FROM inserted)` çok satırda hata verir. (`STOKFISIDT`, `STOKKART`, `KASAISLEM` INSTEAD OF DELETE trigger'ları imleçle doğru çalışıyor.)

**ℹ️ G-2. Belge numarası.** `SP$GetLastSeriNo` numarayı en son kimlikli kaydın numarası + 1 olarak, **form açılırken** üretiyor; kilit ve benzersizlik kısıtı yok. Son belge silinince numarası tekrar veriliyor (fatura ve kasa ödemesinde görüldü); aynı formu aynı anda açan iki kullanıcı aynı numarayı alabilir. e-Fatura tarafında numara tekrarına yol açabilir.

**ℹ️ G-4. `TABLODEGKISI.DOSYAADI`.** Tekil tahsil/ödeme formu `'KASAISLEM'`, düzenleme ve diğer formlar `'KASAISLEM '` (sonda boşluk) yazıyor; fatura `'FATURA '`. Aynı kaydın ekleme ve değiştirme satırları farklı adla eşleşebilir.

**ℹ️ G-5. Eski trigger'ların açılıp kapatılması.** Program açılışta `SELECT count(*) FROM sys.triggers WHERE name = 'TGR_FaturaDT_After_Insert'` gibi bir kontrolle yeni trigger varsa eski trigger'ları kapatıyor (`disable trigger FaturaDTAfterUpdate/FaturaDTAfterDelete On FATURADT`), yoksa açıyor. Stok fişinde kontrol `'TGR_StokFisiDT_After_Insert'` adıyla yapılıyor; gerçek ad `TGR_STOKFISIDT_After_Insert`. Veritabanı `Turkish_CI_AS` harmanlamasında `i` ile `I` farklı harf sayıldığı için sorgu 0 dönüyor ve program `enable trigger StokFisiDTAfterUpdate/StokFisiDTAfterDelete On STOKFISIDT` çalıştırıyor. Bu eski trigger'lar yalnız `DEGISENSATIR` kuyruğuna satır ekliyor (stok toplamını doğrudan değiştirmiyor); kuyruğun sonradan nasıl işlendiği ve yeni trigger'larla çift etki yaratıp yaratmadığı incelenmedi. Öneri: ad kontrolü harmanlamadan bağımsız yapılsın (`OBJECT_ID` ya da gerçek büyük/küçük harfle). Ayrıca programın açılışta `ALTER TABLE … DISABLE TRIGGER` yetkisi istemesi, uygulama kullanıcısına DDL yetkisi verilmesini gerektiriyor.

**ℹ️ `CONTEXT_INFO`.** Bazı trigger'lar `CONTEXT_INFO = 0x55555` iken çalışmıyor ve değeri sonunda `0x44444` yapıyor; önceki değeri geri yüklemiyor. Bağlantı havuzu kullanan bir istemcide sonraki komutu etkileyebilir.

---

## 8. Sürüm bilgisi

Bulguların hangi koda göre yazıldığını göstermek için tanımların imzası (yorum ve boşluklar yok sayılarak alınan kısa özet). "Firma DB" sütunu: incelenen 11 firma veritabanından kaçında demo ile aynı kod var.

| Nesne | Demo imzası | Firma DB |
|---|---|---|
| `TGR_KASAISLEM_After_Insert` | `291c8a2b81` | 11/11 aynı |
| `TGR_KASAISLEM_After_Update` | `c2c85db7f6` | 11/11 aynı |
| `TGR_KASAISLEM_After_Delete` | `16e8c898c4` | 10/11 aynı, 1 farklı |
| `TGR_KASAISLEM_InsteadOf_Delete` | `4b62ca9a99` | 11/11 aynı |
| `TGR_FATURA_After_Insert` | `323dfa1b19` | 11/11 aynı |
| `TGR_Fatura_After_Update` | `885d8e22da` | 11/11 aynı |
| `TGR_Fatura_After_Delete` | `b9c43cbbe7` | 11/11 aynı |
| `TGR_Fatura_InsteadOf_Delete` | `d1cf5c76f5` | 11/11 aynı |
| `TGR_FaturaDT_After_Insert` | `e22b8fb2a9` | 8/11 aynı, 3'ünün dökümünde yok |
| `TGR_FaturaDT_After_Update` | `4ff7a9888d` | 8/11 aynı, 3'ünün dökümünde yok |
| `TGR_FaturaDT_After_Delete` | `c2de2ef574` | 11/11 aynı |
| `TGR_FaturaDT_InsteadOf_Delete` | `d70671c018` | 11/11 aynı |
| `TGR_FaturaDT_InsteadOf_Update` | `060c58d87e` | 1/11 aynı, 5 farklı, 5'inde yok |
| `TGR_CARIKART_After_Update` | `a5bb377da7` | 11/11 aynı |
| `TGR_CARIKART_After_Delete` | `b85fca5e3e` | 11/11 aynı |
| `TGR_DekontIsl_After_Insert` | `113c3d06bf` | 11/11 aynı |
| `TGR_DEKONTISL_After_Delete` | `7e0cae6d31` | 11/11 aynı |
| `TGR_STOKFISIDT_After_Insert` | `96cd8af265` | 8/11 aynı, 3'ünün dökümünde yok |
| `TGR_STOKFISIDT_After_Update` | `c8a0987eb8` | 8/11 aynı, 3'ünün dökümünde yok |
| `TGR_STOKFISIDT_After_Delete` | `09a9c901ac` | 11/11 aynı |
| `SP$DegisenStokFisiStokToplamlari` | `36b09d444c` | 11/11 aynı |
| `FN$StokSonHareket` | `923d467baa` | 11/11 aynı |
| `SP$GetLastSeriNo` | `fbc5cfea52` | 11/11 aynı |
| `SP$CariKoduVeyaAdiDegistir` | `0f2e54f47a` | 11/11 aynı |

## 9. Henüz incelenmeyenler

Verilen sipariş, alınan teklif, kısmi faturalandırma, siparişten irsaliye, irsaliyeden fatura, iade faturaları, dövizli fatura, çek/senet, taksit ve üretim işlemleri bu belgede yok; sırayla izlenip eklenecek.

---

## Ek (iç kullanım, ERP ekibine gönderilmez)

??? note "Yerel (`__`) nesneler ve sürüm takibi"
    **Yerel nesneler** (şirket içi geliştirme, ERP çekirdeği değil; düzeltmesi bizde):

    - `__STOKFISIDT_DELETE`: ekleme `ISNULL(SiparisTakimDT_FID, -1)` okuyor, silme okumuyor; `WHERE SiparisTakimDT_FID = NULL` 0 satır. Siparişe bağlı sair giriş silinince `__REZERVSTOK` ve sipariş durumu geri alınmaz. `__STOKFISIDT_UPDATE`'te `ST_SairGiris` dalı yok.
    - `__J_FATURADT_DELETE`: fatura satırı silinirken `STOKFISIDT`, `__FATURATAKIMDT`, `SEVKIYATBARKOD`, sipariş paket adedi temizliği (Joker). İlgisiz stok fişine dokunma riski denetimde "muhtemel" çıktı, doğrulanmadı.

    **API kararı (K13):** API şimdilik bu hataların hepsinde **program gibi** davranır; sapma yok. Gerekirse ileride izlenip karar değişir.

    **ERP güncellemesi gelince kontrol:**

    1. Yeni sürüm kurulan veritabanından imza al: `.venv\Scripts\python.exe -I tools\nesne_surum.py al demo-<tarih>` (müşteri için `--sunucu . --db <ad>`).
    2. Karşılaştır: `.venv\Scripts\python.exe -I tools\nesne_surum.py fark demo-2026-12-12 demo-<tarih> --md data/surum/fark-<tarih>.md`. Çıktı, `config/izlenen_nesneler.yaml`'daki tabloların trigger'larını ve SP'leri "İZLENEN" diye öne alır; izlenen tablolara yazan **yeni prosedürleri** (trigger'ın yerine prosedür geçmesi) ayrıca listeler.
    3. Değişen nesnenin farkı: `nesne_surum.py goster demo-<tarih> <nesne> --eski demo-2026-12-12`.
    4. Bu rapordaki bulgunun kodu değiştiyse bulguyu yeniden kontrol et; yazma reçetelerinde (`docs/api/yazma-*.md`) ilgili işlemi yeniden izle.
