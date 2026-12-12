# Bağımsız denetim — SP8–SP11

**Toplam 14 bulgu.** Yalnız verilen metin ve SQL tanımları incelendi. SP1–SP7 ve önceki denetim tablosundaki bulgular yeniden denetlenmedi.

En kritik sonuç, **SP9 ve SP10'da gözlenen karşılanma sonucunun, verilen fatura INSERT trigger'ıyla tek başına açıklanamaması.** API geliştirilmeden önce bu çağrı zinciri netleştirilmeli.

## Kritik bulgular

### 1. Fatura INSERT işleminden siparişin güncellenmesine giden zincir eksik

**Güven: KESİN** · Belge eksikliği / API riski  
**Kaynak:** SP9, SP10, API Faturalandırma — `TGR_FaturaDT_After_Insert`, `TGR_FaturaDT_After_Update`

```sql
SET Context_Info 0x55555;
UPDATE FATURADT Set Irsaliye_FID = @Irsaliye_FID, InsertTriggerProcCalisti = 2 WHERE (FaturaDT_ID = @Inserted_FaturaDT_ID) AND (IS_IRSALIYEDEN <> 1)
SET Context_Info 0x;
```

Siparişi yeniden hesaplayan çağrı ise UPDATE trigger'ında:

```sql
IF (@Cinfo <> 0x55555) or (@Cinfo is null)
```

```sql
if COALESCE(@inserted_SiparisDT_FID, 0) <> 0
    EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore @inserted_SiparisDT_FID
```

INSERT trigger'ında doğrudan sipariş SP çağrısı bulunmuyor. Kendi yaptığı UPDATE sırasında da ilgili UPDATE trigger'ının gövdesi devre dışı bırakılıyor.

SP9–SP10 sonuçları gözlenmiş olsa da bunları oluşturan ek komut veya başka bir mekanizma verilen tanımlarda gösterilmemiş.

**API riski:** Yalnız `SiparisDT_FID` yazarak fatura oluşturulması stok ve cari hareketlerini gerçekleştirirken siparişi açık bırakabilir.

**İzlenmeli:** Fatura kaydının bütün SQL komutları, özellikle INSERT sonrasındaki UPDATE'ler, `InsertTriggerProcCalisti` alanı ve SP çağrısının gerçek kaynağı.

---

### 2. Fazla faturalandırma ve iptal denetimleri eşzamanlı işlemlere karşı yetersiz

**Güven: KESİN** · API tasarım eksikliği  
**Kaynak:** API İptal ve Faturalandırma — `SP$SiparisDurumuAyarla_SiparisSatirinaGore`

```sql
SELECT  @toplamKarsilananMiktar = SUM(COALESCE(GIRENMIKTAR,0) + COALESCE(CIKANMIKTAR,0) ),
```

```sql
FROM FATURADT WHERE SiparisDT_FID = @siparisDT_ID;
```

SP mevcut faturaları topluyor. Sipariş miktarının aşılmasını veya iptal edilmiş satıra fatura bağlanmasını engelleyen bir koşul yok.

Tek transaction kullanılması, iki isteğin aynı `KALAN` değerini okuyup ayrı ayrı karar vermesini tek başına önlemez.

Örnek riskler:

- Kalan 1 KUTU iken iki istek eşzamanlı 1'er KUTU faturalandırabilir.
- İptal işlemi fatura bulunmadığını kontrol ederken başka bir işlem fatura oluşturabilir.

**API önerisi:** Her iki uçta aynı kilitleme protokolü kullanılmalı. Sipariş başlığı ve ilgili satırlar belirli sırayla `UPDLOCK, HOLDLOCK` ile okunmalı. Kontroller kilit alındıktan sonra gerçekleştirilmeli. Aynı istekte aynı `siparisSatirId` birden fazla geçiyorsa toplam miktar üzerinden denetlenmeli.

---

### 3. `siparisSatirId` tek başına güvenilir bir fatura bağlantısı sağlamıyor

**Güven: KESİN** · API riski  
**Kaynak:** API Faturalandırma — `SP$SiparisDurumuAyarla_SiparisSatirinaGore`

```sql
FROM FATURADT WHERE SiparisDT_FID = @siparisDT_ID;
```

Toplamada aşağıdaki eşleşmeler denetlenmiyor:

- `StokKart_FID`
- `CariKart_FID`
- Siparişin işlem türü
- Faturanın işlem türü ve hareket yönü
- Referans birim uyumu
- Sipariş satırının iptal veya kapanış durumu

Örneğin yanlış stok kartına ait 10 Adet alış faturası, bağlantı kimliği yanlış gönderilmişse başka bir ürünün 1 KUTU siparişini karşılanmış gösterebilir. Verilen SP bunu engellemez.

**API önerisi:** Bağlantının bütün iş kuralları sunucu tarafında doğrulanmalı. Alınan sipariş için satış, verilen sipariş için alış yönü kontrol edilmeli.

---

### 4. İptal edilmiş satırın kendi durum kodu da ezilebilir

**Güven: KESİN** · Çekirdek trigger hatası  
**Kaynak:** SP11, API İptal — `TGR_SiparisDT_After_Update`

```sql
if (@insertedKalanMiktar <> @deletedKalanMiktar)
BEGIN
    IF (@insertedKalanMiktar <= 0 )
    BEGIN
    UPDATE SIPARISDT SET DURUMKODU = 'SP_Karsilandi'
    WHERE SiparisDT_ID = @insertedSiparisDT_ID;
```

Ayrıca:

```sql
IF ( (@insertedKalanMiktar = 0 ) AND (@insertedDurumKodu <> 'SP_Karsilandi') AND (@insertedDurumKodu <> 'SP_Tamamlandi') )
    UPDATE SIPARISDT SET DURUMKODU = 'SP_Karsilandi'
```

İki koşulda da `SP_IptalEdildi` koruması yok.

SP11'de satırın iptal kalmasının nedeni `KALAN = 2` olmasıdır. `KALAN = 0` olan bir satıra iptal durumu yazılırsa ikinci koşul bunu `SP_Karsilandi` ile değiştirebilir. İptalden sonra bağlı fatura nedeniyle kalan sıfıra düşerse ilk koşul da çalışır.

**Belge düzeltmesi:** Satır durumundan iptal tespiti yalnız gözlenen koşullar altında güvenilir. Satırın iptal bilgisinin her koşulda korunacağı varsayılmamalı.

---

## Yüksek önem

### 5. Farklı birimle faturalandırmada fazla miktar kontrolünün hangi birimde yapılacağı eksik

**Güven: KESİN** · API tasarım eksikliği  
**Kaynak:** SP8, SP9, API Faturalandırma — `SP$SiparisDurumuAyarla_SiparisSatirinaGore`

```sql
UPDATE SIPARISDT SET SIPARISDT.KARSILANAN = @toplamKarsilananMiktar / COALESCE(REFCARP,1),
```

Buradaki `REFCARP`, **sipariş satırının çarpanıdır**. SP fatura satırının `MIKTARI` veya `REFCARP` alanını kullanarak ana birimi yeniden üretmiyor. Hazır `GIRENMIKTAR + CIKANMIKTAR` değerlerine güveniyor.

2 KUTU × 10 Adet siparişi için, diğer koşullar aynı kaldığında matematiksel beklenti:

| Faturalanan toplam | `KARSILANAN` | `KALAN` | Beklenen açık miktar |
|---|---:|---:|---:|
| 5 Adet | 0,5 KUTU | 1,5 KUTU | 15 Adet |
| 1 KUTU | 1 KUTU | 1 KUTU | 10 Adet |
| 15 Adet | 1,5 KUTU | 0,5 KUTU | 5 Adet |
| 20 Adet | 2 KUTU | 0 KUTU | Açık miktar yok |

Bunlar SQL formülünden çıkarılan beklentilerdir. Farklı birimle ERP davranışı henüz gözlenmemiştir.

**API kontrolü:**

```text
İstenen ana miktar = Fatura.MIKTARI × Fatura.REFCARP
Açık ana miktar    = SiparisDT.KALAN × SiparisDT.REFCARP
```

Karşılaştırma aynı ana birimde yapılmalı. Faturaya yazılan giriş/çıkış miktarı da bu hesapla uyumlu olmalı.

---

### 6. Faturalanmış siparişte çarpan değişirse `KARSILANAN` eski birimde kalabilir

**Güven: KESİN** · Çekirdek trigger eksikliği  
**Kaynak:** SP8–SP10 — `TGR_SiparisDT_After_Update`

```sql
IF (@insertedMiktar2 <> @deletedMiktar2) OR (@insertedMiktar3 <> @deletedMiktar3)
    EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore @insertedSiparisDT_ID;
```

Trigger eski ve yeni `REFCARP` değerlerini okuyor. Ancak yalnız çarpan değiştiğinde karşılanma SP'sini çağıran bir koşul bulunmuyor.

Buna karşılık alt stok bilgisi güncelleniyor:

```sql
UPDATE ALTSTOKSIPARIS SET BIRIMI  = @insertedBIRIMI,
                          REFCARP = @insertedREFCARP
```

SP9 sonrasında 2 KUTU siparişin 1 KUTU'su karşılanmış olsun. Sipariş 20 Adet olarak değiştirilirse mevcut `KARSILANAN = 1` korunabilir. Doğru karşılanma 10 Adet olmalıdır.

**API önerisi:** Fatura bağı bulunan satırda birim ve çarpan değişikliği, ERP'nin yeniden hesaplama yolu doğrulanana kadar engellenmeli.

---

### 7. Çok satırlı iptalde başlık ve satırlar farklı durumlarda kalabilir

**Güven: KESİN** · Belgedeki aşırı genelleme  
**Kaynak:** SP11, API İptal — `TGR_SiparisDT_After_Update`

```sql
SELECT @varDecimal = SUM(COALESCE(KALAN, 0)) FROM SIPARISDT WHERE (DURUMKODU <> 'SP_Tamamlandi') and (DURUMKODU <> 'SP_IptalEdildi') and
(SIPARISDT.Siparis_FID = @insertedSiparis_FID) AND COALESCE(KALAN, 0) > 0
```

```sql
IF ((COALESCE(@varDecimal, 0) ) <= 0) AND (@insertedDurumKodu <> 'SP_Tamamlandi')
```

Açık satır bulunduğunda başlığı bekliyor durumuna çeviren koşul:

```sql
WHERE SIPARIS.Siparis_ID = @insertedSiparis_FID AND (SIPARIS.DURUMKODU = 'SP_Karsilandi')
```

SP11'deki “başlığı koşulsuz `SP_Karsilandi` yapar” ifadesi fazla geniştir.

Başlık önce iptal edilmiş ve yalnız bazı satırlar iptal edilmişse diğer satırlar açık olduğu halde başlık `SP_IptalEdildi` kalabilir. Son açık satır da iptal edilince kapanış koşulu sağlanır.

**İzlenmeli:** İki farklı stok satırı, yalnız bir satırın iptali, bütün satırların sırayla iptali ve karışık durumlu sipariş.

**API önerisi:** Başarılı tam iptal için bütün hedef satırların son durumları transaction içinde yeniden okunmalı.

---

### 8. İptal sonrası rezerv ve beklenen toplamları her zaman NULL olmaz

**Güven: KESİN** · Eksik yan etki / doğrulama riski  
**Kaynak:** SP8, SP10, SP11 — `TGR_SiparisDT_After_Update`

```sql
UPDATE STOKKART SET REZERVMIKAR = (SELECT SUM( COALESCE(KALAN, 0) * COALESCE(REFCARP, 0))
```

```sql
UPDATE STOKKART SET BEKLENENSIPARIS = (SELECT SUM( COALESCE(KALAN, 0) * COALESCE(REFCARP, 0) )
```

Her iki toplamada da:

```sql
AND (DURUMKODU <> 'SP_IptalEdildi')
```

SP11'deki `REZERVMIKAR 2 → NULL` sonucu, ilgili stokta toplamaya giren başka satır bulunmamasıyla açıklanabilir.

Örneğin aynı stokta iki açık verilen sipariş varsa:

| Sipariş | Açık miktar |
|---|---:|
| A | 2 KUTU × 10 = 20 Adet |
| B | 3 KUTU × 10 = 30 Adet |

A iptal edildiğinde beklenen sonuç `BEKLENENSIPARIS 50 → 30` olur.

Ayrıca trigger her güncellemede **iki toplamı da** yeniden hesaplıyor. SP8'de `REZERVMIKAR` değerinin değişmemiş olması bu alanın yazılmadığını göstermez.

**İzlenmeli:** Verilen siparişin iptali, aynı stokta başka açık sipariş bulunması ve aynı stokta hem alınan hem verilen sipariş olması.

---

### 9. Verilen sipariş iptal edilince bağlı tedarik miktarı açık kalabilir

**Güven: KESİN** · Çekirdek hesaplama eksikliği  
**Kaynak:** SP8, SP11, API İptal — `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore`

```sql
SELECT @toplamSiparislenenTedarikMiktari = SUM(COALESCE(GIRENMIKTAR, 0) + COALESCE(CIKANMIKTAR, 0) )
FROM SIPARISDT WHERE (SiparisDT_FID = @siparisDT_FID) AND (ISLEMKODU = 'SP_VerilenSiparis');
```

Bu toplamada iptal durumu dışlanmıyor.

Üstelik UPDATE trigger'ındaki tedarik SP çağrısının koşulları arasında yalnız `DURUMKODU` değişikliği bulunmuyor.

Verilen sipariş iptalinde `GIRENMIKTAR` korunuyorsa bağlı tedarik satırı iptal edilen miktarı sipariş edilmiş saymayı sürdürebilir. SP11 yalnız alınan siparişi gözlediği için verilen siparişin giriş miktarını koruyup korumadığı bilinmiyor.

Yerel `__SIPARISDT_DEL` de iptal sırasında çalışmaz:

```sql
ON  [dbo].[SIPARISDT]
AFTER DELETE
```

**İzlenmeli:** Tedarik bağlantılı verilen siparişin iptali sonrasında `SiparislenenTedarikMiktari`, `SiparisBekleyenTedarikMiktari`, `BEKLENENSIPARIS` ve ilgili `__REZERVSTOK` kayıtları birlikte karşılaştırılmalı.

---

### 10. SP11'deki tutar sıfırlama ile API reçetesi çelişiyor

**Güven: KESİN** · Belge çelişkisi  
**Kaynak:** SP11 ve API İptal

SP11:

```text
TOPLAM, ARATOPLAM, KDV 0;
NETBORC, TLBORC, DOVIZBORC, Borc NULL;
```

API maddesi:

```text
başlık + satır DURUMKODU 'SP_IptalEdildi', tutarlar 0
```

SQL açısından `NULL` ve `0` farklı sonuçlar üretebilir. API'nin bütün tutarları sıfırlaması gözlenen ERP kaydıyla birebir uyuşmaz.

Ayrıca SP8'de verilen sipariş alacak tarafını kullanıyor:

```text
NETALACAK, TLALACAK, DOVIZALACAK, Alacak = 2.400
```

Bu alanların iptalde nasıl değiştiği gözlenmemiştir.

**Belge düzeltmesi:** Alınan sipariş için kolon bazında `0`, `NULL` ve korunan değerler belirtilmeli. Verilen siparişin iptal reçetesi ayrıca çıkarılmalı.

---

## Orta önem

### 11. Kısmi faturalandırmada satır her zaman `SP_Bekliyor` kalmaz

**Güven: KESİN** · Eksik durum geçişi  
**Kaynak:** SP9 — `TGR_SiparisDT_After_Update`

```sql
IF (@insertedBekleyenMiktar <> @deletedBekleyenMiktar) AND (@insertedDurumKodu <> 'SP_IptalEdildi') AND (@insertedDurumKodu <> 'SP_Tamamlandi')
```

```sql
IF (@insertedBekleyenMiktar = 0) AND (@insertedKalanMiktar <> 0 )
    UPDATE SIPARISDT Set DURUMKODU = 'SP_Hazir'
```

Örneğin:

- `MIKTARI = 2`
- `HAZIRMIKTAR = 1`
- `KARSILANAN = 1`
- `KALAN = 1`
- `BEKLEYENMIKTAR = 0`

Bekleyen miktar bu güncellemede sıfıra düşmüşse trigger satırı `SP_Hazir` yapabilir.

SP9'daki gözlem doğru. Ancak kısmi faturalandırmanın bütün satırlarda `SP_Bekliyor` sonucunu vereceği çıkarılamaz.

**İzlenmeli:** Hazır miktarı bulunan siparişlerin kısmi ve tam faturalandırılması.

---

### 12. Kesirli çevrimlerde yuvarlama kapanış ve stok toplamlarını etkileyebilir

**Güven: MUHTEMEL** · Hassasiyet riski  
**Kaynak:** SP9–SP10 — `SP$SiparisDurumuAyarla_SiparisSatirinaGore`, `TGR_SiparisDT_After_Update`

```sql
DECLARE @toplamKarsilananMiktar DECIMAL(18,6),
```

```sql
@insertedKalanMiktar DECIMAL(18,6),
```

```sql
IF (@insertedKalanMiktar <= 0 )
```

```sql
AND (KALAN <> 0)
```

SP8–SP10'daki 10 çarpanı ve tam kutu miktarları yuvarlama sorununu ortaya çıkaracak örnekler değil.

Örneğin 1 KUTU = 3 Adet olduğunda 1 Adet faturanın karşılığı sonsuz ondalıklı `1/3` KUTU olur. Altı basamakta saklanması halinde `0,333333` olarak temsil edilebilir.

Böyle bir durumda kalan miktarın tekrar ana birime çevrilmesi küçük farklar üretebilir. Kolonların gerçek veri tipleri ve computed ifadelerinin tam tanımları verilmediğinden kesin sonuç söylenemez.

**İzlenmeli:** Çarpan 3, 6 ve 12 ile parçalı faturalandırma, her adımda `KARSILANAN`, `KALAN`, stok toplamları ve son kapanış.

**API önerisi:** .NET tarafında `decimal` kullanılmalı. Yuvarlama kuralı gerçek SQL kolon ölçekleriyle doğrulanmalı.

---

### 13. Kapanışta aynı satıra iki ayrı durum UPDATE'i gönderilebilir

**Güven: KESİN** · Çekirdek trigger yan etkisi  
**Kaynak:** SP10 — `TGR_SiparisDT_After_Update`

İlk blok:

```sql
if (@insertedKalanMiktar <> @deletedKalanMiktar)
```

```sql
IF (@insertedKalanMiktar <= 0 )
```

```sql
UPDATE SIPARISDT SET DURUMKODU = 'SP_Karsilandi'
```

İkinci blok:

```sql
IF ( (@insertedKalanMiktar = 0 ) AND (@insertedDurumKodu <> 'SP_Karsilandi') AND (@insertedDurumKodu <> 'SP_Tamamlandi') )
    UPDATE SIPARISDT SET DURUMKODU = 'SP_Karsilandi'
```

SP10'daki `KALAN 1 → 0` geçişinde, ilk UPDATE öncesindeki satır durumu `SP_Bekliyor` ise iki koşul da sağlanır. İlk UPDATE sonrasında `@insertedDurumKodu` değişkeni yeniden okunmuyor.

İki UPDATE'in gönderilmesi koddan doğrulanıyor. Bunun kaç ek trigger çalışmasına, sürüm numarası değişikliğine veya başka yan etkiye yol açacağı verilen bilgilerle kesinleştirilemez.

**API önerisi:** Son durum ve `SatirVerNo` değerleri bütün trigger işlemleri bittikten sonra yeniden okunmalı.

---

### 14. Fatura kaydı sırasında `SEVIYE` alanı sessizce değişebilir

**Güven: KESİN** · Belgelenmemiş çekirdek yan etkisi  
**Kaynak:** SP9–SP10 — `TGR_FaturaDT_After_Insert`, `TGR_FaturaDT_InsteadOf_Update`

INSERT trigger'ı:

```sql
UPDATE FATURADT Set Irsaliye_FID = @Irsaliye_FID, InsertTriggerProcCalisti = 2 WHERE (FaturaDT_ID = @Inserted_FaturaDT_ID) AND (IS_IRSALIYEDEN <> 1)
```

INSTEAD OF UPDATE trigger'ı:

```sql
FTDT.SEVIYE = (Case when INS.SEVIYE = 1 then 1 else NULL end),
```

Bu INSTEAD OF trigger'ında `Context_Info` koruması bulunmuyor.

Dolayısıyla verilen sürümde ilgili UPDATE çalıştığında `SEVIYE = 1` dışındaki değerler `NULL` yapılır. Fatura satırı ilk INSERT sırasında `-1` veya `0` ile yazılmışsa son kayıt farklı olabilir.

**İzlenmeli:** SP9 ve SP10 faturalarının ilk INSERT parametreleri ile kaydedilmiş `FATURADT.SEVIYE`, `InsertTriggerProcCalisti` ve `Irsaliye_FID` değerleri karşılaştırılmalı.

---

## Öncelikli yeni izleme planı

Aşağıdaki deneyler mevcut bulguları doğrulamak veya sınırlarını belirlemek için yeterli başlangıç kümesidir.

| Öncelik | Senaryo | Doğrulanacak sonuç |
|---|---|---|
| P0 | SP9'un eksiksiz SQL çağrı zinciri | Sipariş SP'sini gerçekte hangi komut çağırıyor? |
| P0 | 2 KUTU sipariş → 5 Adet + 15 Adet fatura | 0,5 → 2 karşılanma, 15 → NULL beklenen |
| P0 | 20 Adet sipariş → 1 KUTU + 10 Adet fatura | Ters yönde birim çevrimi |
| P0 | Verilen sipariş iptali | Alacak alanları, `GIRENMIKTAR`, `BEKLENENSIPARIS` |
| P0 | Aynı kalan için iki eşzamanlı fatura | Fazla karşılamanın engellenmesi |
| P0 | Eşzamanlı iptal ve fatura | İptal ile fatura bağlantısının çakışmaması |
| P1 | İki satırlı siparişin tam ve kısmi iptali | Başlık ve satır durumlarının son hali |
| P1 | Aynı stokta iki açık siparişten birinin iptali | Diğer siparişin rezerv/beklenen miktarının korunması |
| P1 | Kısmen karşılanmış siparişte birim değişimi | `KARSILANAN` yeniden hesaplanıyor mu? |
| P1 | Tedarik bağlantılı verilen sipariş iptali | Çekirdek tedarik ve yerel rezerv tutarlılığı |
| P1 | Hazır miktarlı siparişin kısmi faturası | `SP_Hazir` geçişi |
| P1 | Çarpan 3 ile üç ayrı 1 Adet fatura | Kesir hassasiyeti ve kapanış |

## Denetim kararı

| Bölüm | Değerlendirme |
|---|---|
| SP8 | Gözlenen birim çevrimi ve beklenen miktar hesabı SQL ile uyumlu. |
| SP9 | Sayısal sonuç tutarlı. Faturadan siparişe güncelleme zinciri eksik. |
| SP10 | Gözlenen kapanış kodları çekirdek trigger koşullarıyla uyumlu. |
| SP11 | Tek satırlı, faturasız alınan sipariş için sonuç tutarlı. Genelleme sınırlandırılmalı. |
| API İptal | Kolon bazında sıfırlama, eşzamanlılık ve verilen sipariş davranışı eksik. |
| API Faturalandırma | Çağrı zinciri, bağlantı doğrulaması ve ana birim üzerinden miktar denetimi tamamlanmalı. |

**Sonuç:** SP8–SP11 gözlemlerinde doğrudan bir aritmetik yanlışlık tespit etmedim. Ancak mevcut belge, güvenilir bir yazma API'si için henüz yeterli değil. Özellikle **1, 2, 3, 4 ve 5 numaralı bulgular** uygulamaya geçmeden önce kapatılmalı.