# BankaYazma bağımsız denetim raporu

**Sonuç: 1 kritik, 5 yüksek, 5 orta önem düzeyinde bulgu.**

Eşitlik testinin geçmesi, denenen işlemler için güçlü kanıt sağlıyor. Ancak mevcut kayıtlara yönelik düzenleme ve silme korumalarında, özellikle proje bağlantıları ve ters yönlü referanslarda açıklar bulunuyor.

Denetim yalnızca verilen metne dayanıyor. Veri varlığına, sunucu ayarlarına veya paylaşılmayan kodlara bağlı riskleri ayrıca belirttim.

## K — Kritik

### K1. Proje bağlantılı banka işlemi başka belgelerin proje tutarlarını bozabilir

**Kanıt**

`DigerBaglar` içinde `BAGLIPROJEDT` denetimi yok.

`TGR_BANKAISLEM_After_Update` önce banka bağlantısını arıyor.

```sql
if EXISTS(Select * from BAGLIPROJEDT
 Where IslemKodu like 'BN_%'
 and Belge_FID = @insertedBankaIslem_ID)
```

Ancak ardından gelen güncellemenin filtresi yalnızca şu koşulu içeriyor.

```sql
Where Belge_FID = @insertedBankaIslem_ID
```

Silme trigger'ı da proje bağlantılarını doğrudan siliyor.

```sql
DELETE BAGLIPROJEDT
Where Belge_FID = @deletedBankaIslem_ID
and IslemKodu like 'BN_%'
```

**Senaryo**

`BankaIslem_ID = 125` olan havalenin proje dağılımı mevcut. Aynı zamanda `Fatura_ID = 125` olan bağımsız bir faturanın proje dağılımı bulunuyor.

Havale tutarı PATCH ile değiştirilirse trigger, aynı `Belge_FID` değerine sahip fatura dağılımını da banka tutarı üzerinden yeniden hesaplayabilir. DELETE ise banka işlemine ait proje bağlantılarını kaldırır.

Bu veri birleşiminin müşterilerde bulunduğu gösterilmemiştir. Trigger'daki filtre eksikliği doğrudan görülmektedir.

**Öneri**

`DigerBaglar` içine aşağıdaki korumayı ekleyin. Böylece normal işlem ve virmanın iki tarafı da korunur.

```sql
AND NOT EXISTS (
    SELECT 1
    FROM BAGLIPROJEDT pr WITH (UPDLOCK, HOLDLOCK)
    WHERE pr.Belge_FID = n.BankaIslem_ID
      AND pr.IslemKodu LIKE 'BN_%'
)
```

Trigger'ın kullandığı desenle aynı kapsam korunmalıdır. SQL `LIKE` içinde `_` tek karakterlik joker işaretidir.

## Y — Yüksek

### Y1. Kasa bağlantısı yalnız banka tarafından denetleniyor

**Kanıt**

`DigerBaglar`:

```sql
n.KasaKart_FID IS NULL
AND n.KasaIslem_FID IS NULL
```

Silme trigger'ı karşı yöndeki referansın da bulunduğunu gösteriyor.

```sql
DELETE FROM KASAISLEM
WHERE (KasaIslem_ID = @deletedKasaIslem_FID)
  AND (BankaIslem_FID = @deletedBankaIslem_ID)
```

API, `KASAISLEM.BankaIslem_FID` üzerinden ters bağlantı aramıyor.

**Senaryo**

Kasa satırı banka hareketini gösteriyor ancak banka tarafındaki kasa referansları boş kalmış. Banka hareketinin kodu da API'nin kabul ettiği türlerden biri.

PATCH yalnız banka tutarını değiştirir. DELETE banka hareketini kaldırabilir ve kasa satırı karşılıksız kalabilir. Fiziksel yabancı anahtar kısıtlarının bu işlemi engelleyip engellemediği bilinmiyor.

Normal `BN_KasadanYatan` ve `BN_KasayaAktarilan` satırları mevcut tür listesiyle zaten reddediliyor. Risk tek taraflı veya tutarsız bağlantılarda.

**Öneri**

```sql
AND NOT EXISTS (
    SELECT 1
    FROM KASAISLEM k WITH (UPDLOCK, HOLDLOCK)
    WHERE k.BankaIslem_FID = n.BankaIslem_ID
)
```

Bu kontrol eklenirse `BankaIslemDuzenle` şema bağımlılıklarına da `KASAISLEM` eklenmeli.

### Y2. Banka kredisi detayından gelen ters bağlantı korunmuyor

**Kanıt**

`DigerBaglar`:

```sql
n.BankaKredi_FID IS NULL
AND n.BankaKrediDT_FID IS NULL
```

Güncelleme trigger'ı:

```sql
UPDATE BANKAKREDIDT
SET BankaIslem_FID = @insertedBankaIslem_ID,
    DurumKodu = 'Odendi'
```

Silme trigger'ı yalnız `@deletedBankaKrediDT_FID IS NOT NULL` olduğunda kredi detayını temizliyor.

**Senaryo**

`BANKAKREDIDT.BankaIslem_FID` dolu ve detay `Odendi` durumunda. Banka hareketindeki kredi referansları ise boş.

API hareketi kabul ederse silme sonrasında kredi detayı ödenmiş görünmeye devam edebilir. Düzenleme yapılırsa ödeme tutarıyla banka hareketi ayrışabilir.

Bu tür tek taraflı kayıtların mevcut olduğu kanıtlanmamıştır.

**Öneri**

```sql
AND NOT EXISTS (
    SELECT 1
    FROM BANKAKREDIDT kr WITH (UPDLOCK, HOLDLOCK)
    WHERE kr.BankaIslem_FID = n.BankaIslem_ID
)
```

### Y3. TL tutar üçlüleri doğrulanmadığı için cari toplamı bozulabilir

**Kanıt**

`SatiriKilitle` yalnız `BORC`, `ALACAK`, para birimleri ve kurları değerlendiriyor. `TLBORC`, `TLALACAK`, `DOVIZBORC`, `DOVIZALACAK` okunmuyor.

Güncelleme trigger'ında normal cari toplamlarının değiştirilmesi şu koşula bağlı.

```sql
ELSE IF (@insertedDovizAlacak <> @deletedDovizAlacak)
     or (@insertedDovizBorc <> @deletedDovizBorc)
```

**Senaryo**

Bağsız ve kursuz bir TL gelen havale aşağıdaki değerlerle kayıtlı olsun.

| Kolon | Eski değer | PATCH sonrası |
|---|---:|---:|
| BORC | 100 | 120 |
| TLBORC | 100 | 120 |
| DOVIZBORC | 120 | 120 |

API satırı kabul eder. Banka toplamı 20 artar. `DOVIZBORC` değişmediği için cari güncelleme dalı çalışmaz ve `CARIKART.TLALACAK` 20 eksik kalır.

Böyle bir satırın müşterilerde bulunduğu bilinmiyor. Verilen değerlere karşı trigger davranışı açıktır.

**Öneri**

Düzenleme ve silme öncesinde TL satırların aktif yönünde üç tutarın eşitliğini, karşı yönlerinde ise değerlerin sıfır veya NULL olmasını doğrulayın. Virmanın iki tarafına da aynı doğrulamayı uygulayın.

### Y4. `IslemMasrafiTL` denetlenmeden sıfırlanıyor

**Kanıt**

`DigerBaglar`:

```sql
ISNULL(n.MASRAF, 0) = 0
AND ISNULL(n.IslemMasrafi, 0) = 0
```

PATCH:

```sql
MASRAF = 0,
POSORANI = NULL,
KrediCariKart_FID = NULL,
IslemMasrafiTL = 0
```

`IslemMasrafiTL` uygunluk kontrolünde bulunmuyor.

**Senaryo**

`MASRAF = 0`, `IslemMasrafi = 0`, `IslemMasrafiTL = 25` olan ve diğer kontrolleri geçen bir havale düzenlenirse 25 TL'lik alan sessizce sıfırlanır.

Verilen trigger'lar bu kolon üzerinden toplam hesaplamıyor. Bu yüzden doğrudan kart toplamı kaybı kanıtlanamaz. Alanın kaybolacağı ise açıktır.

**Öneri**

```sql
AND ISNULL(n.IslemMasrafiTL, 0) = 0
```

Ayrıca `POSORANI` dolu mevcut kayıtların PATCH ile temizlenmesi, bu alanın bağımsız kullanımının bulunup bulunmadığı doğrulanana kadar engellenmeli.

### Y5. Virman karşı hesap toplamının işlendiği doğrulanmıyor

**Kanıt**

Ekleme trigger'ı ayna hareketini aynı tabloya ekliyor.

```sql
INSERT INTO BANKAISLEM (...)
SELECT ...
FROM inserted
```

Ardından banka toplamlarını yalnız mevcut trigger çağrısındaki `@insertedBankaKart_FID` için güncelliyor.

Silme trigger'ı da aynı yapıda.

```sql
DELETE FROM BANKAISLEM
WHERE BankaIslem_ID = @deletedKarsiBankaIslem_FID
  AND KarsiBankaIslem_FID = @deletedBankaIslem_ID
```

`VirmanEkle` yalnız ayna kimliğinin oluştuğunu kontrol ediyor.

```csharp
var ayna = await b.Tek<int?>(...)
    ?? throw new InvalidOperationException(...);
```

**Senaryo**

Aynı tablodaki AFTER trigger'ın kendi oluşturduğu işlem için yeniden çalışmadığı bir veritabanında iki hareket satırı oluşabilir ancak karşı hesabın toplamı güncellenmeyebilir.

Silmede de iki satır kaldırıldığı halde karşı kartın toplamı geri alınmayabilir.

Paylaşılan metinde `RECURSIVE_TRIGGERS` ve ilgili sunucu ayarları bulunmuyor. Demo testinin geçmesi diğer kurulumların aynı yapılandırmaya sahip olduğunu kanıtlamaz.

**Öneri**

Virman yazmasını açmadan önce ilgili trigger çalışma ayarlarını doğrulayın. Eşitlik testine iki hesabın işlem öncesi ve sonrası toplam farklarını bağımsız olarak ekleyin.

- Eklemede kaynak `ALACAK + tutar`, hedef `BORC + tutar`.
- Silmede her iki kartın önceki toplamlarına dönmesi.

Yalnız iki hareketin oluşmasını kontrol etmek yeterli değildir.

## O — Orta

### O1. Virman eklemenin dolaylı UPDATE bağımlılıkları eksik

**Kanıt**

```csharp
SemaBekcisi.Kaydet("BankaVirmanEkle",
    [.. ortak, "TABLODEGKISI"]);
```

INSERT trigger'ı ana satırı güncelliyor.

```sql
UPDATE BANKAISLEM
SET BANKAISLEM.KarsiBankaIslem_FID = @newBankaIslem_ID
WHERE BANKAISLEM.BankaIslem_ID = @insertedBankaIslem_ID
```

UPDATE trigger'ında `BAGLIPROJEDT` ve `BANKAKREDIDT` kullanılıyor. İkisi de `BankaVirmanEkle` bağımlılıklarında yok.

**Senaryo**

Bu tabloların şeması farklı bir kurulumda virman ekleme bekçiyi geçebilir. Dolaylı UPDATE trigger'ının ilgili SQL ifadeleri çalışırsa şema hatası oluşabilir.

Normal virman eklemede tutar değişmediğinden ve kredi bağlantısı olmadığından ilgili dalların çalışması beklenmiyor. Bu nedenle önem orta.

**Öneri**

```csharp
SemaBekcisi.Kaydet("BankaVirmanEkle",
    [.. ortak, "TABLODEGKISI",
     "BAGLIPROJEDT", "BANKAKREDIDT"]);
```

### O2. Virman bağlantılarının ters yönü ve tekilliği denetlenmiyor

**Kanıt**

Normal işlem kontrolü:

```sql
n.KarsiBankaKart_FID IS NULL
AND n.KarsiBankaIslem_FID IS NULL
```

Virman silme kontrolü:

```sql
ON a.BankaIslem_ID = n.KarsiBankaIslem_FID
AND a.KarsiBankaIslem_FID = n.BankaIslem_ID
```

Başka bir hareketin bu satırlara referans verip vermediği kontrol edilmiyor.

**Senaryo**

A ve B karşılıklı bağlı geçerli bir virman çifti. Üçüncü C satırı da A'yı `KarsiBankaIslem_FID` üzerinden gösteriyor.

`VirmanSil` A ve B'yi kabul ederek silebilir. C satırı karşılıksız kalır.

Benzer biçimde tek taraflı bir virman referansının hedefi olan normal havale de `SatiriKilitle` kontrolünden geçebilir.

**Öneri**

Normal işlemde ters `KarsiBankaIslem_FID` bağlantısı bulunmadığını, virman çiftinde ise birbirleri dışında ters bağlantı olmadığını kilitli sorguyla doğrulayın.

`BANKAISLEM.BankaIslem_FID` kolonunun ters yöndeki iş anlamı ayrıca doğrulanmalı. Verilen trigger'lar bu kolonun anlamını açıklamıyor.

### O3. ERP ile ters kilit sırası deadlock oluşturabilir

**Kanıt**

API düzenleme ve silme sırası:

```csharp
await BankayiKilitle(...);
await CariyiKilitle(...);
```

Ardından:

```sql
FROM BANKAISLEM n WITH (UPDLOCK, HOLDLOCK)
```

ERP reçetesinde doğrudan `UPDATE BANKAISLEM` yapılıyor. AFTER trigger daha sonra `BANKAKART` ve `CARIKART` güncelliyor.

**Senaryo**

1. API banka kartında güncelleme kilidini alır.
2. ERP aynı banka hareketini güncelleyerek hareket satırını kilitler.
3. ERP trigger'ı banka kartını güncellemek için API'yi bekler.
4. API hareket satırını kilitlemek için ERP'yi bekler.

SQL Server işlemlerden birini deadlock kurbanı seçebilir.

**Öneri**

ERP ile eşzamanlı PATCH ve DELETE vakalarını bu sırayla sınayın. `YazmaVeritabani.Islem` içinde SQL 1205 için bütün transaction'ı kapsayan sınırlı yeniden deneme bulunup bulunmadığını doğrulayın.

API'nin kendi virman işlemlerinde kartları artan kimlikle kilitlemesi doğru bir önlemdir.

### O4. Alt işlem yetkileri bağımsız olarak uygulanmıyor

**Kanıt**

```csharp
.YazmaYetki("BankaIslemleriEkleme")
```

Reçetede ayrıca şu yetkilerin bulunduğu belirtilmiş.

```text
BN_PosKartTahsilEkleme
BN_BankaIslemiEkleme
```

**Senaryo**

Bir kurulumda kullanıcıya genel banka ekleme yetkisi verilirken POS tahsil yetkisi kapatılırsa API genel yetki üzerinden POS tahsil işlemine izin verir.

Müşteri verilerinde farklı yetki değerlerine rastlanmadığı belirtiliyor. ERP'nin bu durumda gerçekten alt yetkiyi uyguladığı da gösterilmemiştir.

**Öneri**

Ana yetki açık, alt yetki kapalı bir kullanıcıyla ERP davranışını doğrulayın. ERP işlemi engelliyorsa API'de tür çözümlendikten sonra aynı alt yetkiyi denetleyin.

### O5. `Fatura_FID = 0` olan bağsız hareketler gereksiz reddedilebilir

**Kanıt**

API:

```sql
n.Fatura_FID IS NULL
```

Silme trigger'ı:

```sql
ELSE IF COALESCE(@deleted_Fatura_FID, 0) <> 0
```

Aynı API, banka fişi için sıfırı bağlantısız kabul ediyor.

```sql
ISNULL(n.BankaFisi_FID, 0) = 0
```

**Senaryo**

Eski bir ERP sürümü bağsız havalelerde `Fatura_FID = 0` bırakıyorsa trigger bu satırı fatura bağlantılı saymaz. API ise düzenleme ve silmeyi reddeder.

Bu değerlerin müşteri kayıtlarında bulunduğu verilen metinden doğrulanamıyor.

**Öneri**

Sıfır değerli `Fatura_FID` kayıtlarının gerçekten bağlantısız olduğu veriyle doğrulanırsa kontrolü aşağıdaki hale getirin.

```sql
AND ISNULL(n.Fatura_FID, 0) = 0
```

Diğer `_FID` kolonlarına aynı değişikliği topluca uygulamayın. Örneğin kredi referanslarında trigger doğrudan `IS NOT NULL` kullanıyor.

## Diğer denetim sonuçları

| Başlık | Sonuç |
|---|---|
| Reçetedeki temel INSERT kolonları | Verilen reçeteye göre eksik tutar kolonu veya ters yön bulunmadı. |
| PATCH kolonları | Reçetede belirtilen SET listesiyle uyumlu. |
| POS | `TaksitliToplam` eklemede yazılıyor, PATCH engelleniyor. |
| POS aktarımı | Hem `PosTahsilDT_FID` hem ters `POSTAHSILDT.BankaIslem_FID` korunuyor. |
| Masraf dekontu | Hem doğrudan hem ters `DEKONTISL.MasrafBankaIslem_FID` korunuyor. |
| Çek ve senet | Gösterilen doğrudan bağlantılar ve işlem kodları bakımından açık bulunmadı. |
| Taksit | Plan ve detay referansları korunuyor. `TaksitOdemesi` okunuyor ancak gösterilen trigger'da işleme alınmıyor. Tek başına etkisi kanıtlanamadı. |
| Normal işlemden virman silme | Tür listesi ve karşı hesap kontrolleri engelliyor. |
| Virman aynasının doğrudan silinmesi | `n.BankaIslem_ID < a.BankaIslem_ID` kontrolü engelliyor. |
| SQL Server 2014 | Gösterilen SQL ifadelerinde uyumsuz sözdizimi bulunmadı. |
| İdempotency | İki POST işleminde zorunluluk parametresi mevcut. Altyapının uygulaması paylaşılmamış. |
| Şema bekçisi | O1 dışında gösterilen doğrudan trigger tablo bağımlılıklarında eksik bulunmadı. `SP$BakimTaksitToplamlariWithID` gövdesi verilmediğinden iç bağımlılıkları denetlenemedi. |
| Kasa uçları | Banka tarafında Y1 mevcut. Kasa modülünün kodu verilmediğinden karşı yöndeki kontroller ve kilit sırası doğrulanamadı. |

### Belgelenmiş ERP farklılıkları

Aşağıdakileri yeni hata olarak değerlendirmedim.

- `CARIKART.DurumKodu = 'Aktif'` güncellemesinin gönderilmemesi.
- `SILINEN.IslemKodu` alanına işlemin gerçek kodunun yazılması.
- ERP'nin ayrı oturumda yaptığı `TABLODEGKISI` işleminin API transaction'ına alınması.
- Son yazanın kazanması ve sürüm kontrolünün bulunmaması.
- POS ve virman tutarı düzenlemesinin kapatılması.

`yatirilan` ve `acilisKredi` için ERP izi bulunmadığından bu iki yönün tam program eşitliği ayrıca kanıtlanmış sayılmamalı.

**Denetim kararı:** K1 ile Y1–Y4 giderilmeden mevcut müşteri kayıtlarına yönelik PATCH ve DELETE uçlarının genel kullanıma açılmasını önermiyorum. Virman için Y5 her hedef veritabanında doğrulanmalı. DELETE trigger'ının yalnız hash bilgisi verilen B sürümü bu denetimin kapsamı dışında kalıyor.