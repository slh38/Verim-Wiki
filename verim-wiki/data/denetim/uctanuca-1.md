# Faz 7 — Uçtan uca senaryo denetimi

**Sonuç: Ana senaryo başarılı. `VADESI` düzeltmesi doğru. Faz 7.3 için rezerv ve son durum kanıtının güçlendirilmesini öneriyorum.**

Toplam **0 kritik (K), 5 yüksek (Y), 6 orta (O)** bulgu var. Yüksek bulguların bir kısmı henüz gerçekleşmiş veri farkı bulunmayan, koddan doğrulanabilen risklerdir.

Denetim, gönderilen C# kodları, SQL tanımları, vaka ve eşitlik raporu üzerinden yapıldı. Yerel dosya okuma ortam ilkesiyle engellendi, GitHub özel depolara erişim sağlayamadı. Anlık görüntüleri ve `esitlik.py` içeriğini bağımsız olarak inceleyemedim. Satır numaraları gönderilen metinlere göredir.

## 1. Senaryo kapsamı

Planın altı işlem adımının tamamı vakada mevcut. Ayrıca API tarafında stoksuz satış reddi sınanmış.

| Ölçüt | Beklenen sonuç | Kanıt durumu |
|---|---|---|
| Stok kartı | Yeni stok 9 | ✅ |
| Cari kart | Yeni cari 9 | ✅ |
| Alınan sipariş | 4 adet × 50 TL | ✅ |
| Alış faturası | 10 adet × 30 TL, KDV dahil 360 TL | ✅ |
| Siparişten satış | 4 adet, KDV dahil 240 TL | ✅ |
| Nakit kapatma | Kasa 1, tahsilat 240 TL | ✅ |
| Satıcıya ödeme | Cari 4, ödeme 360 TL | ✅ |
| Stok miktarı | GIREN 10, CIKAN 4, MEVCUT 6 | ✅ Bildirilen sonuç |
| Ortalama maliyet | ORTMALIYET 30 | ✅ Bildirilen sonuç |
| Satış maliyeti ve kâr | 120 TL maliyet, 80 TL kâr | 🟨 Açık değer kanıtı yok |
| Cari bakiyeleri | İki carinin net bakiye değişimi 0 | ✅ Bildirilen sonuç |
| Kasa bakiyesi | Başlangıca göre −120 TL | ✅ Bildirilen sonuç |
| Sipariş kapanışı | Başlık ve satır `SP_Karsilandi`, KALAN 0 | 🟨 Satır değerleri gösterilmemiş |
| Rezerv | NULL → 4 → 4 → NULL | 🟨 Dolaylı karşılaştırma |
| Stoksuz satış | 409, veri değişikliği yok | ✅ Ret nedeni ayrıca doğrulanmalı |

Kaynaklar: `docs/api/yazma-plan.md:97–105`, `config/esitlik_vakalari/uctanuca.yaml:14–93`, `data/esitlik/uctanuca-1.md:11–48,84–119`.

### Rezerv nerede tutuluyor?

Çekirdek rezerv alanı **`STOKKART.REZERVMIKAR`**. Kolon adındaki `MIKAR` yazımı orijinaldir.

- Alınan siparişte `REZERVMIKAR` kullanılır.
- Verilen siparişte `BEKLENENSIPARIS` kullanılır.
- `SIPARISDT.KALAN` sipariş birimindedir.
- Rezerv, açık satırların `KALAN × REFCARP` toplamıdır.
- `STOKKART.NetMiktar` rezerv düşülmüş miktarı gösterir.
- Yerel `__REZERVSTOK`, bu alınan sipariş senaryosunun rezerv kaynağı değildir.

Kaynaklar: `docs/api/yazma-siparis.md:15–28,49–52,108–110,131`, çekirdek `TGR_SiparisDT_After_Insert` ve `TGR_SiparisDT_After_Update` tanımları.

Bu vakada beklenen geçişler şöyledir.

| Adım | MEVCUT¹ | REZERVMIKAR | NetMiktar¹ | KARSILANAN | KALAN |
|---|---:|---:|---:|---:|---:|
| Kart açılışı | 0 | NULL | 0 | — | — |
| Sipariş | 0 | 4 | −4 | NULL | 4 |
| Reddedilen satış | 0 | 4 | −4 | NULL | 4 |
| Alış | 10 | 4 | 6 | NULL | 4 |
| Satış ve tahsilat | 6 | NULL | 6 | 4 | 0 |
| Satıcıya ödeme | 6 | NULL | 6 | 4 | 0 |

¹ Miktarlar hesap anlamında verilmiştir. Ham kolonlardaki NULL ile sıfır ayrımı ayrıca korunmalıdır.

Satışta bağlantı zinciri doğru kurulmuş.

`FATURADT.SiparisDT_FID` → `SP$FaturaAfterInsertTriggerYerine` → `SP$SiparisDurumuAyarla_SiparisSatirinaGore` → `TGR_SiparisDT_After_Update` → `STOKKART.REZERVMIKAR`

`FaturaYazmaKomutlari.cs:256–258,303–306`.

## 2. Yüksek bulgular

### Y1 — Rezerv ve son durum için açık kabul ölçütleri eksik

**Dosyalar:** `uctanuca.yaml:3–4,39–57,73–93`, `uctanuca-1.md:18–23,32–48,121–170`.

Vaka açıklaması raporun altındaki “Son durum” bölümüne gönderme yapıyor. Paylaşılan rapor ise 48 doğal/bilinçli farkla bitiyor.

`STOKKART` siparişte ve satışta karşılaştırılmış. Rezerv dışlama listesinde görünmüyor. Bu durum rezerv eşitliğini dolaylı olarak destekliyor. Ancak rezervin gerçekten 4 olduğu ve kapanışta NULL'a döndüğü rapordan okunamıyor.

**Somut senaryo:** Her iki veritabanında da aynı çekirdek trigger hatası nedeniyle rezerv 4 yerine 0 yazılırsa ERP = API karşılaştırması geçebilir.

**Öneri:** `esitlik.py` tarafından üretilen rapora adım bazında beklenen, ERP ve API değerleri eklenmeli. Özellikle `REZERVMIKAR`, `NetMiktar`, `KARSILANAN`, `KALAN` ve iki durum kolonu açıkça sınanmalı.

### Y2 — İlk alış öncesi satış reddi maliyet güvencesi sağlamıyor

**Dosyalar:** `FaturaYazmaKomutlari.cs:146–153,167–169,374–388`, `uctanuca.yaml:53–57`, `uctanuca-1.md:84–86`.

Satış maliyeti şu ifadeyle belirleniyor.

```csharp
maliyet[sid] = R4(await b.Tek<decimal?>(
    "SELECT dbo.[FN$SonAlisMaliyetiTarihli](@sid, @tarih)",
    new { sid, tarih = tarih.ToDateTime(TimeOnly.MinValue) }) ?? 0m);
```

Son alış bulunamazsa maliyet sıfır oluyor. Satışın durdurulması `STOKSEVIYE` seçeneğine bağlı.

| STOKSEVIYE | Davranış |
|---|---|
| NULL | 409 uyarı, kabul edilirse devam |
| 1 | 400, durdur |
| 0 | Mevcut kontrolü yapılmaz |

**Somut senaryo:** Yeni stokta alış yokken müşteri `STOK_MEVCUT` uyarısını kabul eder. Maliyet fonksiyonu NULL döndürürse 4 × 50 TL satışın maliyeti 0, kârı 200 TL olur. Sipariş kapanabilir ve 240 TL tahsilat oluşabilir.

Ayrıca 409 raporunda yalnız HTTP kodu ve `Reddedildi` sonucu doğrulanmış. Beklenen uyarının `STOK_MEVCUT` olduğu gösterilmemiş.

**Öneri:** Uyarı kodunu doğrulayın. İlk alış bulunmaması, maliyet uyarısı ve stok yetersizliği ayrı vakalar olsun. ERP'nin izin verdiği satışlara yeni bir engel konulması ayrıca kararlaştırılmalı.

### Y3 — Sipariş satırının cari ve depo bilgileri faturada doğrulanmıyor

**Dosya:** `FaturaYazmaKomutlari.cs:315–316,336–365`.

`SiparisBagi` başlığın cari ve deposunu kontrol ediyor. Satır sorgusunda `d.CariKart_FID` ve `d.Depolar_FID` bulunmuyor.

**Somut senaryo:**

- Başlık cari 9, depo 1.
- Sipariş satırı cari 4, depo 2.
- Kullanıcının yalnız depo 1 yetkisi var.
- Fatura cari 9, depo 1 ile gönderiliyor.

Mevcut denetimler bu tutarsızlığı yakalamıyor. Satırın karşılanması, stok çıkışı ve nakit tahsilat farklı kaynak bilgileriyle gerçekleşebilir.

Normal API sipariş eklemesi başlık ve satırı aynı değerlerle oluşturuyor. Risk özellikle ERP'den veya yerel geliştirmelerden gelen kayıtlarda.

**Öneri:** Kilitli satır sorgusuna cari ve depo eklenmeli. Dolu satır carisinin başlıkla tutarlılığı ve satır deposunun kullanıcı yetkisi doğrulanmalı. NULL satır alanlarının geçerli olduğu eski kayıtlar ayrıca incelenmeli.

### Y4 — Sıfır tutarlı nakit fatura kasa hareketi oluşturabiliyor

**Dosyalar:** `FaturaYazmaKomutlari.cs:95–102,181–183,284–301`, `KasaYazmaKomutlari.cs:45,660–664`.

Tekil kasa işlemi pozitif tutar gerektiriyor. Satış faturasında sıfır fiyat ve yüzde 100 satır indirimi kabul ediliyor. Nakit kapatma yolunda `net > 0` denetimi görünmüyor.

**Somut senaryo:** 4 adet sipariş, faturada birim fiyat 0, kapatma nakit.

Kod siparişin karşılanmasına ve `KASAISLEM.BORC = 0` satırı oluşturulmasına kadar ilerleyebilir. Kasa toplamı değişmez, fatura `Nakit` görünür.

**Öneri:** ERP'de sıfır net tutarlı nakit kapatmayı izleyin. Desteklenmiyorsa kasa satırı oluşturulmadan önce reddedin. Sıfır fiyatlı açık hesap faturası ayrı değerlendirilmelidir.

### Y5 — Sipariş miktar hassasiyeti fatura hassasiyetiyle uyumsuz

**Dosyalar:** `SiparisYazmaKomutlari.cs:63,107,118,180–190,240–251`, `FaturaYazmaKomutlari.cs:155–165,365–370`.

Fatura, ana birim miktarının altı ondalığa sığmasını denetliyor. Sipariş ekleme ve düzenleme aynı denetimi yapmıyor.

**Somut senaryo:** Birim çarpanı 1,5 ve sipariş miktarı 0,333333 olsun.

```text
0,333333 × 1,5 = 0,4999995
```

Sipariş kabul edilebilir. Aynı miktar ve birimle faturalandırma 400 alır. Ana birimde 0,500000 gönderilirse kalan sınırı aşılır. 0,499999 gönderilirse altı ondalıkla ifade edilemeyen bir artık kalır.

**Öneri:** Faturadaki ana birim hassasiyeti denetimini sipariş ekleme ve düzenlemeye de uygulayın. Bu vaka rezervin tam kapanması açısından önemlidir.

## 3. Orta bulgular

| No | Dosya ve satır | Bulgu ve somut senaryo |
|---|---|---|
| **O1** | `SiparisYazmaKomutlari.cs:72–75`, `FaturaYazmaKomutlari.cs:139–142`, `KasaYazmaKomutlari.cs:638–647` | `CARIDOVIZI = ''` olan cari faturada TL kabul edilirken sipariş ve tekil kasada reddediliyor. NULL üçünde de TL kabul ediliyor. Boş metin, boşluk ve NULL için ortak karar gerekli. |
| **O2** | `SiparisYazmaKomutlari.cs:72–82`, `FaturaYazmaKomutlari.cs:139–142` | Sipariş eklemede cari kilitlenmiyor. Cari okunduktan sonra başka oturum vade gününü veya kodunu değiştirirse sipariş eski bilgilerle kaydolabilir. Fatura güncel bilgileri kullanır. |
| **O3** | `SiparisYazmaKomutlari.cs:78–81`, `FaturaYazmaKomutlari.cs:126–127,174–181` | Sipariş ve fatura bağımsız KDV seçeneklerinden başlıyor. Hariç 4 × 50 sipariş, dahil fatura olarak aynı fiyatla gönderilirse tahsilat 240 yerine 200 TL olur. Reçetede bilinçli karar, uçtan uca izi eksik. |
| **O4** | `FaturaYazmaKomutlari.cs:202–204,253–258` | Tek siparişli satır varsa bütün fatura başlığının boş alanları `''`/0 oluyor. Siparişli ve doğrudan satırın birlikte olduğu faturada ERP davranışı kanıtlanmadı. |
| **O5** | `FaturaYazmaKomutlari.cs:669–676`, `KasaYazmaKomutlari.cs:572–580,590–621` | Nakit faturayı silme mesajı önce kapatmanın silinmesini istiyor. Kasa silme ucu `Fatura_FID` veya `Fatura_UUID` dolu satırı reddediyor. Mevcut API ile nakit işlemin geri alınma yolu kapalı. |
| **O6** | `uctanuca.yaml:46,56,65,80,90`, `FaturaYazmaKomutlari.cs:107,132–133`, `KasaYazmaKomutlari.cs:51–52` | Başarılı faturalar sabit tarihli, ret ve ödeme isteği güncel tarihli. Başka gün yapılan T7 koşusunda `KASATARIH` nedeniyle ret veya işlem tarihi farkı oluşabilir. |

### Ek çekirdek bulgusu — `SONISLEMTRH`

`TGR_FATURA_After_Insert` son işlem tarihini yalnız `FATURA` tablosundan, `TGR_KASAISLEM_After_Insert` yalnız `KASAISLEM` tablosundan hesaplıyor.

Örneğin 14 Aralık tarihli faturadan sonra izin verilen 12 Aralık tarihli kasa işlemi girildiğinde cari son işlem tarihi gerileyebilir.

Bu iki sistemde de aynı sonucu üretebilecek çekirdek davranışıdır. K13 gereği trigger değiştirilmemeli. Farklı tarihli uçtan uca vakaya eklenmeli.

## 4. VADESI düzeltmesinin denetimi

**Düzeltme doğru ve korunmalı.**

| Yol | Kod | Sonuç |
|---|---|---|
| Alınan sipariş | `SiparisYazmaKomutlari.cs:72–75,97,106` | ✅ Doğru |
| Verilen sipariş | Aynı `Ekle` yolu | ✅ Kod tutarlı |
| Verilen teklif | `SiparisYazmaKomutlari.cs:18–24,97,106` | ✅ Kod tutarlı, NULL ERP vakası gerekli |
| Teklif → sipariş | `SiparisYazmaKomutlari.cs:295–305` | Mevcut vade korunuyor |
| Alış faturası | `FaturaYazmaKomutlari.cs:139–142,194,204` | ✅ Aynı kalıp |
| Satış faturası | Aynı `Ekle` yolu | ✅ Aynı kalıp |
| Kasa tahsil/ödeme | `KasaYazmaKomutlari.cs:80–86` | `VadeUygula` NULL, ayrı alan |

SQL ifadesi üç durumu doğru biçimde ayırıyor.

```sql
DATEADD(day, @vade, @tarih)
```

| VADEGUNU | TARIH | VADESI |
|---|---|---|
| NULL | 2026-12-14 | NULL |
| 0 | 2026-12-14 | 2026-12-14 |
| 30 | 2026-12-14 | 2027-01-13 |

`int? Vade` kullanılması ve parametrenin doğrudan aktarılması uygun. `COALESCE(@vade, 0)` veya `cari.Vade ?? 0` eski hatayı geri getirir.

### Yeni cari ve nakit kapatma

Mevcut senaryo burada önemli bir kapsam sağlıyor.

- Sipariş yeni cari 9'a açılıyor.
- Satış faturası aynı cari 9'a kesiliyor.
- Faturaya bağlı kasa tahsilatı aynı cari 9'a yazılıyor.
- Fatura ve kasa aynı transaction içinde.
- `Fatura_FID` ve `Fatura_UUID` bağlantıları kuruluyor.
- Çekirdek trigger'lar NULL cari toplamlarını `COALESCE` ile başlatıyor.

Beklenen hareketler:

| Kart | BORC artışı | ALACAK artışı | Net değişim |
|---|---:|---:|---:|
| Cari 9 | 240 | 240 | 0 |
| Cari 4 | 360 | 360 | 0 |

Kasa 1 için GIREN artışı 240, CIKAN artışı 360 ve bakiye değişimi **−120 TL**.

Yeni carinin tekil kasa işleminde kullanılması henüz bu vakada sınanmıyor. Son ödeme mevcut cari 4'e yapılıyor.

## 5. Günlük kanıtının sınırı

`uctanuca-1.md:74–83,97–106` günlük denetimlerinin geçtiğini gösteriyor.

Ancak vaka tanımındaki zorunlu günlük tabloları şöyle.

```yaml
# Sipariş
tablolar: [SIPARIS, SIPARISDT]

# Nakit satış
tablolar: [FATURA, FATURADT, KASAISLEM]
```

`STOKKART`, `CARIKART`, `KASAKART` ve satışın değiştirdiği `SIPARIS`/`SIPARISDT` bu zorunlu listelerde yok.

Raporda genel değişen satır kontrolü de başarılı olduğu için bu tabloların günlükten kesin olarak eksik olduğunu söylemiyorum. Günlük kapsamı ve karşılaştırma betiğinin izin listesi görülmeden rezervin günlükte kolon düzeyinde kanıtlandığı da söylenemez.

Ayrıca `uctanuca-1.md:154,158,163` UUID alanlarını doğal fark olarak dışlıyor. Bu doğru olabilir. Her veritabanının kendi içinde aşağıdaki ilişkiler ayrıca doğrulanmalı.

- `KASAISLEM.Fatura_FID = FATURA.Fatura_ID`
- `KASAISLEM.Fatura_UUID = FATURA.Fatura_UUID`
- `FATURADT.Fatura_UUID = FATURA.Fatura_UUID`
- Faturaya bağlı tek tahsilat bulunması
- Tahsilat tutarının fatura net tutarına eşit olması

## 6. Eklenecek uçtan uca vakalar

| Öncelik | Önerilen vaka | Senaryo ve kabul ölçütü |
|---|---|---|
| 1 | `uctanuca-2` | Mevcut vakanın tekrarı. Rezerv geçişleri, satış maliyeti 120, kâr 80, cari ve kasa hareketleri, bağlantılar açık değerlerle doğrulanır. |
| 2 | `uctanuca-vade-1` | Yeni carilerde NULL, 0 ve 30 gün. Teklif → dönüşüm → siparişten fatura → nakit. Her belgenin `VADESI` değeri karşılaştırılır. |
| 3 | `uctanuca-kismi-1` | 4 adet sipariş → 1 adet nakit satış → 3 adet nakit satış. Rezerv 4 → 3 → NULL. Tahsilatlar 60 ve 180 TL. |
| 4 | `uctanuca-rezerv-1` | Aynı stokta iki sipariş, 4 ve 3 adet. Birincisi faturalanır, ikincisi iptal edilir. Rezerv 7 → 3 → NULL. |
| 5 | `uctanuca-maliyet-1` | İlk alış öncesi satış, uyarı kabulü, alış dışı stok girişi ve geçmiş tarihli satış. Maliyet, kâr ve uyarı kodları doğrulanır. |
| 6 | `uctanuca-yenicarikasa-1` | Yeni satıcı → alış faturası → tekil kasa ödemesi. Yeni alıcı → açık satış → sonradan tahsilat. Başlangıçta NULL olan toplamlar sınanır. |
| 7 | `uctanuca-birim-1` | Kesirli çarpan ve farklı birimle kısmi kapanış. Negatif veya kapatılamayan rezerv kalmamalı. |
| 8 | `uctanuca-kdv-1` | KDV dahil sipariş, hariç fatura seçeneği ve tersi. Sipariş ile kasa tutarları karşılaştırılır. |
| 9 | `uctanuca-geri-1` | Siparişten açık satış → fatura sil → sipariş yeniden açılsın → tekrar faturala. Rezerv, maliyet ve cari toplamları geri dönmeli. |
| 10 | `uctanuca-ret-1` | Sıfır tutarlı nakit, yanlış cari, yetkisiz depo, kapalı siparişe tekrar fatura, geçersiz kasa. ERP verisi ve işlem günlüğü değişmemeli. |
| 11 | `uctanuca-cakisma-1` | Aynı sipariş kalanına iki eşzamanlı nakit satış. Tek fatura, tek tahsilat, tek stok çıkışı ve doğru rezerv. |

## 7. Faz 7 kapanış kararı

| Plan maddesi | Denetim kararı |
|---|---|
| 7.1 Senaryo betiği | ✅ Ana senaryo eksiksiz |
| 7.2 ERP senaryosu | ✅ Bildirilen koşu ve adım karşılaştırması mevcut |
| 7.3 Son durum ve Codex | 🟨 Denetim tamamlandı, açık değer kanıtı eksik |

**Öncelikli kararım:** `VADESI` düzeltmesini koruyun. `uctanuca-2` koşusuna rezerv, sipariş satırı, maliyet ve kasa bağlantısı kontrollerini ekleyin. Y3–Y5 bulgularını doğrulayıp gerekli düzeltmelerden sonra T7 uygulayın.

Mevcut `uctanuca-1` koşusunda açıklanmamış bir ERP–API veri farkı tespit etmedim. Faz 7'nin temel işlem zinciri doğrulanmış durumda. Tam kabul için özellikle rezervin oluştuğu ve çözüldüğü ara durumların sayısal kanıtı tamamlanmalı.