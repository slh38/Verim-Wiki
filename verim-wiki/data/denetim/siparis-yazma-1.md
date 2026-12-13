**1 kritik, 4 yüksek, 5 orta bulgu.** Denetim paylaşılan kod ve SQL tanımları üzerinden yapıldı. Yerel dosya erişimi engellendiği için eşitlik koşusu yeniden çalıştırılamadı.

Satır numaraları aksi belirtilmedikçe `SiparisYazmaKomutlari.cs` dosyasına aittir.

| No | Satır | Bulgu |
|---|---|---|
| **K1** | 57, 264–286 | **Depo yetkisi PUT ve DELETE'te yok.** Tür yetkisi olan kullanıcı yetkisiz olduğu deponun siparişini değiştirebilir veya silebilir. Başlık ve satırların `Depolar_FID` değerleri denetlenmeli. |
| **Y1** | 275–285 | **İptal edilmiş sipariş kabul ediliyor.** SP11'de başlık `SP_Karsilandi`, satır `SP_IptalEdildi`. Kod yalnız başlıktaki iptale bakıyor. PUT iptal edilmiş belgeye yeniden tutar yazabilir, DELETE silebilir. |
| **Y2** | 200–228, 267–285 | **Dövizli mevcut sipariş reddedilmiyor.** PUT, TL ve döviz tutarlarını aynı değerle ezerek kur farkını yok ediyor. DELETE de kapsam dışındaki dövizli belgeyi kabul ediyor. |
| **Y3** | 195–228, 277–285 | **İndirimli ve ek vergili ERP siparişleri korunmuyor.** PUT bütün başlığı indirimsiz hesaplıyor. Mevcut `INDTL`, `INDIRIM`, `OTV`, `MASRAF`, `TEVKIFAT_KDVSI` değerleri korunurken toplamlar bunları yok sayıyor. Değişmeyen satırlarda bile başlık tutarsızlaşabilir. |
| **Y4** | 184–208 | **Kayıp güncelleme mümkün.** Reçetedeki `SatirVerNo` denetimi uygulanmamış. İki kullanıcının aynı eski belge üzerinden gönderdiği PUT işlemlerinden ikincisi ilkinin değişikliklerini sessizce geri alabilir. `UPDLOCK` bunu önlemez. |
| **O1** | 264–281 | Stok kimlikleri kilitsiz okunuyor. Arada ERP satır ekler veya stok değiştirirse sonradan okunan satır kümesiyle önceden kilitlenen stok kümesi farklı olabilir. Sabit kilit sırası güvencesi bozulur. |
| **O2** | 186–193, 200–212 | Satırsız mevcut başlıkta boş PUT kabul edilir. Eksik/fazla satır listeleri boş kalır ve başlık toplamları sıfırlanır. |
| **O3** | 53, 187 | `satirlar: [null]` gönderildiğinde eleman doğrulaması yapılmadan özelliklerine erişiliyor. `NullReferenceException` oluşur. |
| **O4** | 170, `GunlukVeriPolitikasi.cs` 105–110 | Tanımsız birim hatası istemcinin gönderdiği serbest metni doğrudan içeriyor. `IstekHatasi` mesajı maskelenmediğinden değer günlüğe açık geçebilir. |
| **O5** | 138 | SP1 izinde alınan sipariş eklemesinde `TABLODEGKISI.DOSYAADI` değeri `'SIPARIS'`. API her iki türde `'SIPARIS '` gönderiyor. Son boşluğun saklanıp saklanmadığı ayrıca doğrulanmalı. |

### Eşitlik vakasının kanıtlamadığı yollar

| Konu | Eksik doğrulama |
|---|---|
| Çok satırlı KDV | 42–43, 71–72, 200–201. İki adet 0,05 TL'lik %10 KDV satırında API başlık KDV'sini **0,01 TL** hesaplar. Satır başına kuruş yuvarlamasında **0,02 TL** çıkar. ERP izi olmadan hangisinin doğru olduğu belirlenemez. |
| Birim çevrimi | Alınan siparişte `REFCARP ≠ 1` için `CIKANMIKTAR` ve `TOTALSTOK`, verilen siparişte düzenleme ve silme sınanmamış. |
| Uygunluk | SP11 iptali, kısmi fatura, devir, hazır miktar, dövizli ve indirimli mevcut belgeler sınanmamış. |
| Yetki ve eşzamanlılık | Yetkisiz PUT, türler arası yetki ayrımı, depo kısıtı, eşzamanlı seri üretimi ve iki eski PUT sınanmamış. |
| Günlük | Çok satırlı değişiklik, verilen sipariş silme ve ret mesajlarında maskeleme sınanmamış. |

**Doğrulanan kısım:** SP1 ve SP8 tutarları, borç/alacak yönleri, izlenen birim çevrimi, tür bazlı yetki kodları, `FATURADT` bağı, `KARSILANAN`/`DevirKarsilanan` kontrolü ve silme sonrası başlık doğrulaması verilen tanımlarla uyumlu. Seri üretiminde mevcut kanıtlarla kesin bir hata saptanmadı.