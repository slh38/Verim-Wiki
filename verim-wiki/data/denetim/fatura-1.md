# Bağımsız denetim raporu — Fatura yazma API’si

**Sonuç:** Mevcut belge, temel alış ve satış işlemlerini anlamak için yeterli bir başlangıç sağlıyor. Ancak doğrudan üretim API’sine dönüştürülmesi özellikle stok tutarlılığı, cari bakiyeler ve silme işlemleri açısından ciddi risk taşıyor. Tek transaction kullanılması, trigger içindeki mantık hatalarını önlemiyor.

Denetim yalnızca verilen belgeler ve SQL tanımları üzerinden yapılmıştır. Tanımı paylaşılmayan SP, fonksiyon ve trigger’ların davranışları doğrulanmış kabul edilmemiştir.

**Güven düzeyleri**

- **Kesin:** Verilen SQL kodundan veya belge içindeki açık çelişkiden doğrulanabiliyor.
- **Muhtemel:** Kod güçlü kanıt sağlıyor, ancak başka bir mekanizma sonucu değiştirebilir.
- **Şüphe:** Ek SQL izlemesi veya şema incelemesi gerekiyor.

---

## 🔴 Kritik bulgular

### 1. Fatura silme, ilgisiz irsaliyeleri silebilir. Başarısız iyimser kilit denemesi bile riskli

**Güven: Kesin — Çekirdek**  
**Tür:** Trigger hatası, API riski  
**Kaynak:** Fatura silme, `TGR_Fatura_After_Delete`

```sql
DELETE FROM IRSALIYE
WHERE NOT EXISTS (
    SELECT 1
    FROM FATURADT
    WHERE FATURADT.Irsaliye_FID = IRSALIYE.Irsaliye_ID)
```

Belgede global silme doğru tespit edilmiş. Ancak daha ciddi bir durum gözden kaçmış.

`TGR_Fatura_InsteadOf_Delete` içinde:

```sql
SELECT @Deleted_Fatura_ID = Fatura_ID FROM deleted
```

```sql
DELETE FROM FATURA WHERE FATURA.Fatura_ID = @Deleted_Fatura_ID
```

SQL Server'da sıfır satır etkileyen DML ifadelerinde de trigger çalışabilir. Trigger'larda boş `deleted` kümesi için çıkış kontrolü bulunmuyor.

API'nin `SatirVerNo` uyuşmazlığı nedeniyle hiçbir faturayı silemediği bir denemede bile global irsaliye silme ifadesine ulaşılması mümkündür. İşlemin kalıcı sonucu diğer trigger'lara, kısıtlara ve rollback davranışına bağlıdır.

**API önerisi:** Silme ucunu açmayın. Sıfır satır, geçersiz ID ve eski sürüm numarası senaryolarını mutlaka doğrulayın. Başarısız denemelerde transaction kesinlikle geri alınmalı.

### 2. Toplu INSERT işlemleri stok ve cari toplamlarını bozabilir

**Güven: Kesin — Çekirdek**  
**Tür:** Tek satır varsayımı  
**Kaynak:** Genel yapı, `TGR_FATURA_After_Insert`, `TGR_FaturaDT_After_Insert`

```sql
SELECT @insertedCariKart_FID = inserted.CariKart_FID,
       @insertedDovizBorc = inserted.DOVIZBORC
FROM inserted
```

```sql
@Inserted_FaturaDT_ID = FaturaDT_ID,
@insertedStokKart_FID = StokKart_FID,
@insertedGirenMiktar = GIRENMIKTAR
```

```sql
WHERE STOKKART.StokKart_ID = @insertedStokKart_FID;
```

Trigger, `inserted` kümesini tek değişken grubuna indiriyor.

Tek SQL ifadesiyle beş farklı stok satırı eklenirse yalnız bir satırın bilgileri üzerinden stok güncellemesi ve irsaliye bağlantısı yapılabilir.

Başlık güncelleme ve silme trigger'larında da aynı yapısal sorun bulunuyor. Detay UPDATE ve DELETE işlemlerinde ise verilen `INSTEAD OF` sürümlerindeki cursor, satırları ayrı ayrı işleyerek bu riski azaltıyor.

**API önerisi:** Aynı transaction içinde her başlık ve her detay için ayrı SQL ifadesi çalıştırın. Çok satırlı `VALUES`, `INSERT ... SELECT` ve toplu yükleme yöntemlerini kullanmayın.

### 3. Cari bakiyenin hangi aşamada oluştuğu belgede yanlış veya eksik anlatılmış

**Güven: Kesin — Çekirdek**  
**Tür:** Belge çelişkisi, finansal risk  
**Kaynak:** F1–F3 sıra 1–2, `TGR_FATURA_After_Insert`

Belge:

> `INSERT FATURA` → `CARIKART.ALACAK += 940,03`

Trigger:

```sql
@insertedDovizAlacak = inserted.DOVIZALACAK
```

```sql
ALACAK = coalesce(ALACAK, 0)
       + coalesce(@insertedDovizAlacak, 0)
```

Trigger `NETALACAK` okumuyor. Cari kartına yazılan değer `DOVIZALACAK`.

Belgede `DOVIZALACAK`, ikinci UPDATE sırasında yazılan kolonlar arasında gösterilmiş. İlk INSERT sırasında NULL ise cari artışı ikinci UPDATE ile gerçekleşebilir.

Aynı durum `NETBORC` / `DOVIZBORC` için de geçerli.

**API önerisi:** Aşağıdaki altı kolonun ilk INSERT ve ikinci UPDATE anındaki değerlerini ayrı ayrı doğrulayın.

`NETBORC`, `NETALACAK`, `DOVIZBORC`, `DOVIZALACAK`, `TLBORC`, `TLALACAK`.

İki işlemi tek INSERT'e indirgeme önerisi henüz eşdeğerlik testinden geçmemiştir.

### 4. Yalnız TL tutarı veya tarih değişirse cari kartı güncellenmeyebilir

**Güven: Kesin — Çekirdek**  
**Tür:** Trigger mantık hatası  
**Kaynak:** Fatura düzenleme, `TGR_Fatura_After_Update`

```sql
ELSE IF (@insertedDovizAlacak <> @deletedDovizAlacak)
     or (@insertedDovizBorc <> @deletedDovizBorc)
```

Bu koşulun içinde:

```sql
TLBORC = coalesce(TLBORC, 0)
       + coalesce(@insertedTLBorc, 0)
       - coalesce(@deletedTLBorc, 0)
```

```sql
SONISLEMTRH = (SELECT MAX(FATURA.TARIH) FROM FATURA ...)
```

Cari aynı kaldığında güncelleme koşulu yalnız döviz tutarlarını kontrol ediyor.

- Döviz tutarı aynı kalıp kur değişirse TL bakiyesi güncellenmeyebilir.
- Yalnız fatura tarihi değişirse `SONISLEMTRH` güncellenmeyebilir.
- Son işlem tarihi hesaplanırken yalnız `FATURA` tablosu dikkate alınıyor.

Ayrıca belgede geçmeyen proje dağıtım güncellemesi var:

```sql
Update BAGLIPROJEDT
Set Tutar = (coalesce(inserted.NETBORC,0)
          + coalesce(inserted.NETALACAK,0)) / 100 * Coalesce(Oran,0)
```

`Borc`, `Alacak`, `TLBorc`, `TLAlacak` kolonları da değişiyor.

**İzlenmeli:** Kur değişikliği, yalnız tarih değişikliği, cari değiştirme ve projeye bağlı fatura düzenleme.

### 5. Stok değiştirilirken eski ve yeni kartın değerleri birbirine karışıyor

**Güven: Kesin — Çekirdek**  
**Tür:** Yanlış değişken kullanımı  
**Kaynak:** `TGR_FaturaDT_After_Update`

Eski kart güncellenirken:

```sql
ALISFIYATI = CASE WHEN ...
THEN dbo.FN$SonAlisMaliyeti(@insertedStokKart_FID)
```

```sql
WHERE STOKKART.StokKart_ID = @deletedStokKart_FID;
```

Eski stok kartına yeni stok kartının alış maliyeti yazılıyor.

Yeni kart güncellenirken:

```sql
GirenMiktarToplam = COALESCE(GirenMiktarToplam, 0)
                  + coalesce(@deletedGirenMiktar, 0)
```

```sql
CikanMiktarToplam = COALESCE(CikanMiktarToplam, 0)
                  + coalesce(@deletedCikanMiktar, 0)
```

Yeni stok kartına eski satırın miktarları ekleniyor.

Eski kartın konsinye ve kalite hesaplarında da yeni kartın ID'si kullanılıyor.

**Örnek:** A stokundan 10 adet olan satır, B stokundan 25 adet yapılırsa B'nin `GIREN` değeri 25 artarken `GirenMiktarToplam` değeri 10 artabilir.

**API önerisi:** Stok kartı değiştirme işlemini doğrulama tamamlanana kadar sınırlandırın. Silip yeniden ekleme alternatifinin de ayrı yan etkileri bulunduğunu dikkate alın.

### 6. Satır silme işlemi belgede belirtilenden çok daha geniş bir veri kaybına yol açıyor

**Güven: Kesin — Çekirdek**  
**Tür:** Eksik silme zinciri  
**Kaynak:** Fatura silme, `TGR_FaturaDT_InsteadOf_Delete`

Belgede bu trigger'ın yaptığı fiziksel silmeler eksik.

```sql
DELETE FROM ALTSTOK WHERE FaturaDT_FID = @xID;
DELETE FROM SERIHRKT WHERE FaturaDT_FID = @xID;
DELETE FROM FATURASTOKDETAY WHERE FaturaDT_FID = @xID;
```

```sql
DELETE FROM LOTHAREKET WHERE FaturaDT_FID = @xID;
DELETE FROM EFATURAVERGI WHERE FaturaDT_FID = @xID;
DELETE FROM IHRACATSTOK WHERE FaturaDT_FID = @xID;
```

```sql
if @deletedTakimUrun_Bit = 1
DELETE FROM STOKFISI WHERE FaturaDT_FID = @xID;
```

```sql
DELETE FROM MUHHAREKET
WHERE IslemKodu Like 'FT_%' and BelgeDT_FID = @xID;
```

Belgede programın sonradan `SERIHRKT` ve `LOTHAREKET` bağlantılarını NULL yaptığı anlatılıyor. Fakat satır üzerinden bağlı kayıtların bir bölümü bu aşamadan önce fiziksel olarak silinmiş olabilir.

**API önerisi:** Fatura düzenlemede bütün detayları silip yeniden oluşturma yöntemini kullanmayın. Mevcut satır kimliklerini koruyarak fark bazlı işlem yapın.

### 7. Başlık silme zincirinde muhasebe, puan, ihracat ve stok fişi işlemleri eksik

**Güven: Kesin — Çekirdek**  
**Tür:** Eksik yan etkiler  
**Kaynak:** `TGR_Fatura_InsteadOf_Delete`, `TGR_Fatura_After_Delete`

```sql
UPDATE STOKFISI SET Fatura_FID = NULL
```

```sql
UPDATE SPSEVKIYAT SET Fatura_FID = NULL
WHERE Fatura_FID = @Deleted_Fatura_ID;
```

```sql
DELETE FROM dbo.PUANHAREKET WHERE Fatura_FID = @Deleted_Fatura_ID;
DELETE FROM IHRACATEVRAK WHERE Fatura_FID = @Deleted_Fatura_ID;
DELETE FROM IHRACATSTOK WHERE Fatura_FID = @Deleted_Fatura_ID;
```

```sql
DELETE MUHHAREKET
WHERE IslemKodu Like 'FT_%' and Belge_FID = @deletedFatura_ID;
```

İrsaliyeden gelen detayların işlem kodları da değiştiriliyor:

```sql
UPDATE FATURADT SET Fatura_FID = NULL,
                     ISLEMKODU = @yeniIslemKodu
```

Ayrıca belge `IS_IRSALIYEDEN != 1` yazarken gerçek koşul:

```sql
COALESCE(FATURADT.IS_IRSALIYEDEN, 0) != 1
```

Dolayısıyla NULL değerli satırlar da siliniyor.

**API önerisi:** Muhasebeleştirilmiş, puan hareketli, ihracat bağlantılı ve irsaliyeden oluşturulmuş faturalar için ayrı silme kuralları belirleyin.

### 8. Yerel Joker trigger'ı ilgisiz stok fişini silebilir veya uzun süre döngüde kalabilir

**Güven: Muhtemel — Yerel eklenti**  
**Tür:** Veri kaybı, eşzamanlılık  
**Kaynak:** `__J_FATURA_DELETE`

Bu başlık trigger'ı belgede hiç geçmiyor.

```sql
select @stokFisi_Id = StokFisi_ID
from STOKFISI with(nolock)
where ACIKLAMA = @faturaNo + ' nolu Fatura için Fire Fişi'
```

```sql
delete STOKFISI with (readpast)
where StokFisi_ID = @stokFisi_Id
```

Fatura bağlantısı yerine açıklama metni üzerinden fire fişi seçiliyor. Belgede fatura numarasının tekrar kullanılabildiği de gösterilmiş.

Diğer risk:

```sql
while((select Count(*) from STOKFISI with(nolock)
where Fatura_FID = @fatura_ID)>0)
```

```sql
delete STOKFISI with (readpast)
where Fatura_FID = @fatura_ID
```

`NOLOCK` ile görülen bir kayıt `READPAST` nedeniyle silinemiyorsa döngü ilerlemeyebilir. Verilen kodda deneme sayısı sınırı bulunmuyor.

Ayrıca `__J_FATURADT_DELETE` içinde:

```sql
delete STOKFISIDT with (readpast) where LOKASYON = @lokasyon
delete STOKFISI with (readpast) where IRSALIYENO = @lokasyon
delete LOKASYON with (readpast) where LOKASYON = @lokasyon
```

Müstahsil işleminde filtre yalnız lokasyon bilgisine dayanıyor.

**İzlenmeli:** Tekrar kullanılmış fatura numarası, aynı açıklamalı iki fire fişi, kilitli stok fişi ve ortak lokasyon.

---

## 🟠 Yüksek önem taşıyan bulgular

### 9. Stok fiyatı ve maliyet güncellemesinin gerçek mekanizması kanıtlanmamış

**Güven: Kesin — Belge ve kanıt eksikliği**  
**Kaynak:** Genel yapı, F1–F3 sıra 4, `TGR_FaturaDT_After_Insert`

Belgede:

> `SP$FaturaAfterInsertTriggerYer`: stok kartı son hareket/fiyat alanları.

Verilen INSERT trigger'ında bu SP'ye çağrı bulunmuyor.

Doğrudan görülen güncelleme:

```sql
UPDATE STOKKART SET GIREN = ...,
                    CIKAN = ...,
                    AlisMiktari = ...,
                    GirenMiktarToplam = ...,
                    CikanMiktarToplam = ...,
                    DovizToplamMaliyet = ...
```

Burada doğrudan `ALISFIYATI`, `SATISFIYATI`, `ORTMALIYET`, `MEVCUT` veya `SonHareketTarihi` ataması yok.

Silme belgesindeki “son hareket geri hesaplanmıyor, siliniyor” genellemesi de kodla uyuşmuyor:

```sql
SELECT @sonSatisFiyati = SonSatisFiyati,
       @sonIslemTarihi = SonIslemTarihi
from FN$SonSatisFiyati(@deletedStokKart_FID);
```

Önceki satış bulunmadığı için NULL dönmüş olabilir.

**API önerisi:** `SP$FaturaAfterInsertTriggerYer` tanımı, çağıran nesne, `STOKKART` trigger'ları ve hesaplanan kolonlar incelenmeden stok maliyet mekanizmasını tamamlanmış saymayın. Hesaplanan kolonların hangileri olduğu verilen metinden belirlenemiyor.

### 10. Stok toplamlarının ekleme ve silme işlemleri simetrik değil

**Güven: Kesin — Çekirdek**  
**Tür:** Trigger mantık eksikliği  
**Kaynak:** `TGR_FaturaDT_After_Insert`, `TGR_FaturaDT_After_Delete`

Eklemede:

```sql
GirenMiktarToplam = COALESCE(GirenMiktarToplam, 0)
                  + coalesce(@insertedGirenMiktar, 0)
```

```sql
CikanMiktarToplam = COALESCE(CikanMiktarToplam, 0)
                  + coalesce(@insertedCikanMiktar, 0)
```

Silmede:

```sql
UPDATE STOKKART SET
GIREN = coalesce(GIREN, 0) - coalesce(@deletedGirenMiktar, 0),
CIKAN = coalesce(CIKAN, 0) - coalesce(@deletedCikanMiktar, 0),
```

Silme trigger'ında `GirenMiktarToplam` ve `CikanMiktarToplam` geri alınmıyor.

Ayrıca `DovizToplamMaliyet` eklenirken `FT_AlisIK` kapsam dışında, silinirken kapsam içinde.

```sql
OR (@Deleted_ISLEMKODU = 'FT_AlisIK')
```

Başka bir mekanizma bu farkları düzeltiyor olabilir. Verilen trigger'lar kendi içinde simetrik değil.

**İzlenmeli:** Fatura ekle → düzenle → sil işlemlerinden sonra stok kartının bütün sayısal alanlarının başlangıç değerlerine dönüp dönmediği.

### 11. Fatura iptali, seri ve lot hareketlerini fiziksel olarak siliyor

**Güven: Kesin — Çekirdek**  
**Tür:** Belgelenmemiş yan etki  
**Kaynak:** `TGR_Fatura_After_Update`

```sql
if @Iptal = 1
begin
    Delete LOTHAREKET where Fatura_FID = @Fatura_ID
    and FaturaDT_FID in (...)
```

```sql
Delete SERIHRKT where Fatura_FID = @Fatura_ID
and FaturaDT_FID in (...)
```

Koşul `Iptal` alanının eski değerini kontrol etmiyor.

- İptal işlemi seri ve lot hareketlerini silebilir.
- Zaten iptal edilmiş faturanın başka bir alanı düzenlendiğinde de aynı blok çalışabilir.
- İptalin geri alınmasında bu kayıtların yeniden oluşturulması verilen kodda görünmüyor.
- Yalnız `Iptal = 1` yapılmasının cari ve stok hareketlerini geri aldığı da kanıtlanmıyor.

**API önerisi:** İptali ayrı bir işlem reçetesi olarak izleyin. İptal ve iptalden dönüş doğrulanmadan bu özelliği açmayın.

### 12. Otomatik irsaliye oluşması koşullu ve işlem kodu eşlemesinde hata var

**Güven: Kesin — Çekirdek**  
**Tür:** Atanmamış değişken, eksik API alanı  
**Kaynak:** Genel yapı, `TGR_FaturaDT_After_Insert`

```sql
if @fatura_IslemKodu = 'FT_Alis'
or @yeniIrsaliye_IslemKodu = 'IR_AlisIK'
```

İkinci karşılaştırmada kullanılan `@yeniIrsaliye_IslemKodu` henüz atanmamış.

Dolayısıyla `FT_AlisIK` için beklenen `IR_Alis` eşlemesi bu blokta yapılmıyor.

Ayrıca:

```sql
IF (@Irsaliye_FID IS NULL)
and (@Inserted_FaturaDT_Is_Irsaliyeden = 0)
...
and (@Inserted_KonsinyeFaturaDT_FID is null)
```

```sql
AND (IS_IRSALIYEDEN <> 1)
```

`IS_IRSALIYEDEN = NULL` olduğunda her iki koşul da sağlanmayabilir. Stok hareketi gerçekleşirken otomatik irsaliye oluşmayabilir.

Bir başka şüpheli atama:

```sql
@inserted_Fatura_ID = FaturaDT_ID
```

Bu değişken verilen gövdede sonradan kullanılmadığı için doğrudan zarar gösterilemiyor.

**API önerisi:** Normal doğrudan faturada `IS_IRSALIYEDEN = 0` değerini açıkça yazın. API'nin desteklediği işlem kodlarını sınırlayın.

### 13. Otomatik irsaliye güncellemesi bütün faturalarda garanti edilmiyor

**Güven: Kesin — Çekirdek**  
**Tür:** NULL karşılaştırması, belge genellemesi  
**Kaynak:** Fatura düzenleme, `TGR_Fatura_After_Update`

```sql
AND ( (SELECT COUNT(IRSALIYE.Irsaliye_ID)
FROM IRSALIYE
WHERE IRSALIYE.Fatura_FID = @Fatura_ID) = 1 )
```

```sql
AND @irsaliye_FID NOT IN
(SELECT dbo.FATURADT.Irsaliye_FID
 FROM FATURADT
 WHERE FATURADT.IS_IRSALIYEDEN = 1)
```

İki risk var.

- Bir faturaya birden fazla irsaliye bağlıysa eşitleme bloğu çalışmıyor.
- Alt sorguda tek bir NULL `Irsaliye_FID` bulunması, diğer faturaların da `NOT IN` kontrolünden geçmesini engelleyebilir.

İlk irsaliye INSERT'inde `KdvDurumKodu` bulunmuyor. Sonraki güncellemede yazılıyor:

```sql
IRS.KdvDurumKodu = INS.KdvDurumKodu
```

Aynı farklılık `ONAY`, `Upt_Flg`, `SECIM`, `Sube_FID` alanlarında da görülüyor.

**İzlenmeli:** Çoklu irsaliye, NULL bağlantı, kapatma değiştirme ve sonradan KDV durumu değiştirme.

### 14. Stok kontrolü eşzamanlı işlemlerde aşılabilir ve K12 kararı kendi içinde çelişkili

**Güven: Kesin — Belge çelişkisi**  
**Tür:** Eşzamanlılık, iş kuralı  
**Kaynak:** `yazma-secenekler.md` → API için kural

K12:

> İlk istekte 409 + uyarı kodları.

Aynı bölüm:

> NULL → kaydet + yanıtta uyarı.

`STOKSEVIYE = NULL` için iki farklı API davranışı tanımlanmış.

Verilen stok trigger'ında ayrıca:

```sql
CIKAN = coalesce(CIKAN, 0)
      + coalesce(@insertedCikanMiktar, 0)
```

Mevcut kontrolü bulunmuyor.

İki eşzamanlı satış, mevcut 10 iken ayrı ayrı 8 adet satış kontrolünden geçebilir. Ayrıca aynı faturada aynı stok iki satırda tekrarlanabilir.

**API önerisi:**

- K12 ile uyumlu tek bir davranış belirleyin.
- Aynı stok ve depo için satırları ana birime çevirerek toplayın.
- Stok kontrolü ile yazma arasında uygun kilitleme sağlayın.
- Uyarı onaylı ikinci istekte mevcudu yeniden kontrol edin.
- Rezerv ve depo davranışını ayrıca izleyin.

### 15. Fatura numarası için önerilen kilit tek başına yeterli olmayabilir

**Güven: Muhtemel — API riski**  
**Kaynak:** Ayarlara göre satış faturası, API için, `TGR_FaturaDT_After_Insert`

```sql
EXEC DBO.SP$GetLastSeriNo
'IRSALIYE', 'IRSALIYENO',
@unNumericPart_ch, @yeniIrsaliye_IslemKodu,
@sonSeriNo OUT
```

```sql
SET @IRSALIYENO = @sonSeriNo;
```

Alternatif yol:

```sql
SET @IRSALIYENO = @insertedYeniIrsaliyeNo;
```

Fatura numarası, irsaliye numarası ve nakit kapatma seri numarası ayrı çakışma alanları oluşturuyor.

Belgede önerilen `sp_getapplock`, aynı kilit düzenine katılan işlemleri birbirine karşı korur. ERP'nin bu kilidi aldığına dair kanıt bulunmuyor.

Ayrıca `SP$GetLastSeriNo` tanımı verilmediği için numaranın mevcut maksimum değer üzerinden nasıl üretildiği doğrulanamıyor.

**İzlenmeli:**

- API ile API'nin eşzamanlı kaydı.
- ERP ile API'nin eşzamanlı kaydı.
- Son numara silindikten sonra kayıt.
- Aynı numaranın alış ve satışta kullanılması.
- İrsaliye ve kasa sayacı çakışmaları.

Ağ hatası sonrası aynı isteğin yeniden gönderilmesi için de işlem tekrarı koruması tasarlanmalı. `Fatura_UUID` benzersizliği mevcut metinle kanıtlanmıyor.

### 16. `CONTEXT_INFO`, `Upt_Flg` ve trigger sürümleri API sonucunu değiştirebilir

**Güven: Kesin — Çekirdek**  
**Tür:** Transaction ve Dapper entegrasyon riski  
**Kaynak:** `TGR_Fatura_After_Update`, `TGR_FaturaDT_After_Insert`, `TGR_FaturaDT_InsteadOf_Update`

```sql
IF (@Cinfo <> 0x55555) or (@Cinfo is null)
```

```sql
SET Context_Info 0x55555;
UPDATE FATURADT Set Irsaliye_FID = @Irsaliye_FID,
InsertTriggerProcCalisti = 2 ...
SET Context_Info 0x;
```

Başlık güncellemesinde ise:

```sql
SET Context_Info 0x55555;
UPDATE FATURA SET Upt_Flg = 1 ...
SET Context_Info 0x44444;
```

Trigger'lar bağlantı durumunu değiştiriyor ve önceki değeri saklayarak geri yüklemiyor.

Detay güncellemesi bazı alanları da dönüştürüyor:

```sql
FTDT.SEVIYE = (Case when INS.SEVIYE = 1 then 1 else NULL end)
```

```sql
FTDT.Upt_Flg = CASE WHEN ...
```

Ayrıca `TGR_FaturaDT_InsteadOf_Update` için iki sürüm listelenmiş. B sürümünün gövdesi verilmemiş.

**API önerisi:**

- Bütün Dapper komutları aynı açık bağlantı ve transaction ile çalışmalı.
- `CONTEXT_INFO` başlangıç ve bitiş durumu doğrulanmalı.
- `ExecuteAsync()` dönüşü tek başına başarı veya iyimser kilit kanıtı sayılmamalı. Trigger'larda `NOCOUNT` kullanımı değişken.
- `SatirVerNo` tipi ve davranışı şemadan doğrulanmalı.
- Son sürüm değeri trigger zinciri tamamlandıktan sonra okunmalı.

---

## 🟡 Diğer önemli bulgular

### 17. Hizmet, masraf ve iskonto kartı hareketleri eksik belgelenmiş ve güncellemede hata var

**Güven: Kesin — Çekirdek**  
**Kaynak:** `TGR_FaturaDT_After_Insert`, `TGR_FaturaDT_After_Update`

```sql
UPDATE INDMASHIZ
SET BORC = coalesce(BORC, 0)
         + coalesce(@inserted_StokDovizEderi, 0)
```

Satış tarafında `ALACAK` güncelleniyor.

Güncelleme sırasında:

```sql
IF (@deleted_IndMasHiz_FID is not null)
```

```sql
SET BORC = coalesce(BORC, 0)
         - coalesce(@deleted_StokDovizEderi, 0)
         + coalesce(@inserted_StokDovizEderi, 0)
WHERE INDMASHIZ.IndMasHiz_ID in
(Select IndMasHiz_FID From inserted)
```

Eski ve yeni hizmet kartı farklıysa yalnız yeni karta fark uygulanıyor. Eski kartın hareketi geri alınmıyor.

NULL → dolu ve dolu → NULL geçişleri de doğru işlenmiyor.

Ayrıca `FT_Ihracat` ekleme ve güncellemede bulunurken silme tarafındaki `INDMASHIZ.ALACAK` koşulunda bulunmuyor.

**İzlenmeli:** Hizmet, masraf, kart bağlantılı iskonto, hizmet kartı değiştirme ve hizmet satırı silme.

### 18. Sipariş ve rezerv işlemlerinde çalışmayan koşullar mevcut

**Güven: Kesin — Yerel eklenti**  
**Kaynak:** `__FATURA_UPDATE`, `__FATURA_INSERT`, `__J_FATURADT_DELETE`

```sql
if ((@ACIKLAMA3 != '' and @ACIKLAMA3 is null)
```

Normal SQL NULL karşılaştırma davranışında bu koşul TRUE olamaz.

Dolayısıyla aşağıdaki sipariş güncellemesi çalışmaz:

```sql
update SIPARIS with (readpast)
set ACIKLAMA3 = @ACIKLAMA3
```

Üstelik `__FATURA_INSERT`, başlık eklenirken detay arıyor:

```sql
select top 1 SiparisDT_FID
from FaturaDt with(nolock)
where Fatura_FID = @Fatura_ID
```

Belgelenen başlık → detay sıralamasında henüz detay bulunması beklenmez.

Rezerv tarafında başka bir NULL hatası var:

```sql
if((select BirimTanim_FID from STOKKART
where StokKart_ID = @takimStokKart_FID) != null)
```

Bu koşul normal NULL davranışında çalışmaz. Alternatif birim çarpanı 1 kalabilir.

Belgelenmeyen güncelleme:

```sql
update __REZERVSTOK with (readpast)
set StokSevkMiktari = StokSevkMiktari + (...),
    SevkEdilenMiktar = ISNULL(SevkEdilenMiktar, 0) - (...)
```

**İzlenmeli:** Siparişten faturaya dönüşüm, takım ürün, alternatif birim, kısmi sevkiyat ve rezervin geri verilmesi.

### 19. Detay düzenleme ve silmede ek tablolar, SP çağrıları ve NULL kaynaklı kayıt kayıpları var

**Güven: Kesin — Çekirdek**  
**Kaynak:** `FaturaDTAfterUpdate`, `FaturaDTAfterDelete`, `TGR_FaturaDT_After_Update`

Belgede bulunmayan kayıt:

```sql
INSERT INTO DEGISENSATIR
(FaturaDT_FID, Fatura_FID, Irsaliye_FID,
 SiparisDT_FID, SiparisDT_FID2,
 FaturaDT_Is_Irsaliyeden, StokKart_FID)
```

Güncelleme koşulu:

```sql
if (@deleted_SiparisDT_FID <> @Inserted_SiparisDT_FID)
OR (@deleted_StokKart_FID <> @Inserted_StokKart_FID)
```

Sipariş bağlantısının NULL → dolu veya dolu → NULL geçişi, diğer karşılaştırma TRUE olmadığı sürece kaydedilmeyebilir.

Diğer belgelenmemiş işlemler:

```sql
EXEC DBO.SP$SiparisDurumuAyarla_SiparisSatirinaGore
@inserted_SiparisDT_FID
```

```sql
EXEC DBO.SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore
@inserted_SiparisDT_FID, @inserted_SiparisDT_FID2;
```

```sql
UPDATE ALTSTOK SET BIRIMI = @insertedBIRIMI,
                   REFCARP = @insertedREFCARP,
                   LOKASYON = @insertedLOKASYON,
                   Depolar_FID = @insertedDepolar_FID
```

Konsinye bağlantılı işlemlerde başka `FATURADT` satırlarının `GIRENMIKTAR`, `CIKANMIKTAR`, `KRS_KONSINYE` değerleri ve `IRSALIYE.DRM` de değiştiriliyor.

**API önerisi:** Bu nesneler karşılaştırma kapsamına eklenmeli. SP tanımları paylaşılmadığı için bunların bütün yan etkileri henüz bilinmiyor.

### 20. API'nin işlem sınırı, kapatma davranışı ve hesaplama doğrulaması tamamlanmamış

**Güven: Kesin — Belge ve test kapsamı eksikliği**  
**Kaynak:** Genel yapı, F1–F3, F9, API için

Belgede:

> `TABLODEGKISI` — ayrı oturum

> Faturayla aynı oturumda `INSERT KASAISLEM`

Aynı oturum kullanılması, aynı transaction kullanıldığını tek başına kanıtlamaz.

Programın ayrıca yaptığı işlem API ekleme sıralamasında bulunmuyor:

```sql
UPDATE LOTHAREKET SET Fatura_FID = @id
WHERE FaturaDT_FID IN (…)
AND Fatura_FID IS NULL
```

Kapatma konusunda şu senaryoların sonuçları bilinmiyor:

- Kasa hareketi dururken faturayı silme.
- Nakit kapatılmış faturanın tutarını veya carisini değiştirme.
- Alış faturası nakit kapatma.
- Banka, POS kart ve taksit.
- Kasa işlemi başarısız olduğunda başlık ve stok hareketlerinin durumu.

Hesaplamada da mevcut örnek genel yuvarlama algoritmasını kanıtlamıyor.

> `ALTIND` 32,06 ve 10

> `BIRIMMALIYET` 12,1838

Birden fazla satırda kuruş farkının hangi satıra dağıtıldığı, ara hesap hassasiyeti, KDV dahil zincirleme indirim ve negatif tutar davranışı bilinmiyor.

Ayrıca `FATURAMALIYETI` değerinin ekleme ve düzenleme arasında anlam değiştirdiği zaten belgelenmiş.

**API önerisi:** ERP ile kolon bazlı karşılaştırmada yalnız başlık toplamlarını kullanmayın. Bütün detay tutarlarını, maliyetleri, cari-kasa-stok bakiyelerini ve bağlantılı kayıtları karşılaştırın. Her yazma aşamasında kontrollü hata senaryosuyla transaction bütünlüğünü doğrulayın.

---

## API açılmadan önce önerilen izleme matrisi

Aşağıdaki tablo, yukarıdaki 20 bulgunun doğrulama planıdır.

| Öncelik | İzlenecek senaryo | Temel kontrol |
|---|---|---|
| P0 | Aynı faturada farklı üç stok ve iki iskonto | Bütün stok hareketleri, irsaliye bağlantıları |
| P0 | Aynı stok iki farklı birimle iki satırda | Ana birim toplamı, stok kontrolü |
| P0 | Eşzamanlı ERP ve API satışı | Negatif stok, seri numarası çakışması |
| P0 | Dövizli fatura, yalnız kur değişikliği | Cari TL ve döviz bakiyesi |
| P0 | Stok ve miktarı birlikte değiştirme | Eski ve yeni kartın bütün toplamları |
| P0 | Kapatması duran faturayı düzenleme ve silme | Kasa, cari, `KAPATMA`, bağlı hareket |
| P0 | Geçersiz ID veya eski `SatirVerNo` ile silme | İlgisiz irsaliye ve diğer yan etkiler |
| P0 | Her yazma aşamasında hata ve rollback | Yarım kayıt, kalıcı yan etki |
| P1 | İrsaliyeden tekli ve çoklu faturalama | `DRM`, `ISLEMKODU`, bağlantılar |
| P1 | Lotlu, serili ve alt stoklu fatura | Silme, iptal ve geri dönüş |
| P1 | Sipariş, takım ürün ve rezerv bağlantısı | Sipariş durumu, sevk, rezerv |
| P1 | Hizmet, masraf ve iade faturaları | `INDMASHIZ`, stok ve cari |
| P1 | KDV dahil çoklu iskonto ve kuruş farkı | `ALTIND`, `KDVTL`, `BIRIMMALIYET` |
| P1 | Alış nakit, banka, POS ve taksit | Finans hareketleri ve sayaçlar |
| P1 | Farklı trigger sürümüne sahip müşteri | Aynı reçetenin sürümler arası sonucu |

## Nihai değerlendirme

| API işlemi | Denetim kararı |
|---|---|
| Temel açık hesap alış | 🟠 Ek doğrulamayla geliştirilebilir |
| Temel açık hesap satış | 🟠 Ek doğrulamayla geliştirilebilir |
| Nakit satış | 🟠 Transaction ve kasa zinciri doğrulanmalı |
| Fatura düzenleme | 🔴 Stok ve cari tutarsızlıkları çözülmeli |
| Fatura silme | 🔴 Mevcut haliyle açılmamalı |
| Fatura iptali | 🔴 İzleme ve geri dönüş reçetesi gerekli |
| Sipariş, konsinye, takım ürün | 🔴 Ayrı reçete gerekli |

**En önemli mimari kararım:** İlk sürümü doğrudan oluşturulan, açık hesap, stok satırlı temel alış ve satış faturalarıyla sınırlandırırdım. Her detay ayrı SQL ifadesiyle, bütün işlem tek transaction içinde yürütülmeli. Stok fiyatı ve maliyetini güncelleyen gerçek mekanizma ile cari tutarlarının oluşum sırası doğrulanmadan bu sınırlı sürüm de üretime alınmamalı.