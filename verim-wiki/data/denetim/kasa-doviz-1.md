**0 kritik, 3 yüksek, 2 orta bulgu.** Normal alış ve satış işlemlerinde kolonlar, değerler, yönler, trigger kullanımı ve silme sırası ERP iziyle uyumlu.

Satır numaraları ekteki `KasaYazmaKomutlari.cs` dosyasına göredir.

| No | Satır | Bulgu |
|---|---|---|
| Y1 | 463–464 | **Yuvarlama nedeniyle geçerli işlem silinemeyebilir.** Ayna tutarı ham çarpımla karşılaştırılıyor. Örneğin `1,23 × 35,123456 = 43,20185088`. Kolon `decimal(18,6)` ise saklanan `43,201851` eşleşmez ve DELETE 400 döner. Karşılaştırma kolon hassasiyetinde yapılmalı. |
| Y2 | 419, 439–441, 459 | **Sistem dövizi denetlenmiyor.** Trigger aynaya `SECENEK.SISTEMDOVIZI` yazıyor. Bu değer TL dışında ise POST başarılı olabilir, TL kasa toplamı güncellenmez ve DELETE aynı işlemi reddeder. |
| Y3 | 462–464 | **İşlem koduyla yön eşleştirilmiyor.** `KS_DovizAlis` kodlu fakat `ALACAK` dolu satır, ters yönlü aynasıyla birlikte silinebilir. Satışta da aynı hata var. |
| O1 | 402–405 | **Üst sınırlar trigger ile uyumsuz.** Trigger açıklama üretirken tutarı ve kuru `varchar(12)` yapıyor. `1.000.000.000,00` tutar veya `100000,000000` kur API doğrulamasını geçer ancak SQL dönüşüm hatası verir. [SQL Server dönüşüm kuralları](https://learn.microsoft.com/en-us/sql/t-sql/functions/cast-and-convert-transact-sql?view=sql-server-ver16#truncating-and-rounding-results) |
| O2 | 457–464 | **Ayna satırının karşı kasa ve kur tutarlılığı eksik.** Trigger `a.KarsiKasaKart_FID = k.KasaKart_FID` ve `a.ISLEMKURU = k.ISLEMKURU` yazıyor. Silme bu iki koşulu aramıyor. |

**Kilit ve seri:** Kasa ve işlem çiftinin kilitlenmesi uygun. Seri işlem koduna göre alınıyor. `BelgeSerisi.Sonraki` gövdesi ekte bulunmadığından eşzamanlı seri üretimi doğrulanamadı.

**Günlük:** Ana ve ayna satırları eklemede ve silmede izleniyor. Döviz, kur ve tutar kolonları günlük politikasında mevcut. `BAKIMONARIM` güncellemesi daha önce belgelenen günlük sınırı kapsamında.

**Vaka eksikleri:** Kesirli tutar × altı ondalıklı kur → silme, satış silme, bozuk ayna/yön, sıfır ve negatif tutar, negatif kur, `€`/`£`, eşzamanlı seri ve aynı `Idempotency-Key` ile tekrar POST.

**Kanıt sınırı:** Yerel dosya okuması otomatik güvenlik politikası tarafından engellendi. Denetim ekler üzerinden yapıldı. Y1, gerçek kolon hassasiyeti doğrulanana kadar koşullu bulgudur.