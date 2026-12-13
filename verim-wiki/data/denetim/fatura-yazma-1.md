**Kritik bulgu yok.** 3 yüksek (Y), 3 orta (O) bulgu var. Satır numaraları `FaturaYazmaKomutlari.cs` dosyasına aittir.

| No | Satır | Bulgu |
|---|---|---|
| Y1 | 48–50, 97–102, 122 | **Dip iskonto dağıtımında kuruş farkı birikiyor.** İki satır 10,10 TL, dip %5, KDV %0 olduğunda `ALTIND` toplamı 1,02, başlık `INDIRIM` 1,01 olur. `NETALACAK` 19,18, `Alacak` 19,19 çıkar. 500 satırda fark 2,50 TL'ye ulaşır. ERP'nin kalan kuruşu nasıl dağıttığı izlenmeli. |
| Y2 | 51, 121, 149, 154 | **Ana birim miktarı SQL hassasiyetine göre doğrulanmıyor.** Miktar 0,0004 ve çarpan 0,001 ise sonuç 0,0000004 olur. Trigger'ın `DECIMAL(18,6)` değişkeninde sıfıra düşer. Tutar oluşurken stok girişi sıfır kalabilir. |
| Y3 | 37, 96–102, 254–264 | **Tutar taşması kontrol edilmiyor.** 1.000.000 × 1.000.000 isteği doğrulamadan geçer. Sonuç `DECIMAL(18,6)` sınırını aşar. Başlık ve satır trigger'larında bu tip kullanılıyor. |
| O1 | 83–84 | `ALISFTRKDV` NULL veya seçenek kaydı yoksa API kendiliğinden `Kdv_Haric` kabul ediyor. Belirtilen «`Kdv_Haric` değilse 400» kararına aykırı. |
| O2 | 37–54, 154, 157 | Parasal hesaplarda `AwayFromZero`, birim maliyet ve ana birim fiyatında varsayılan `ToEven` kullanılıyor. Örneğin 1 / 128 sonucu 0,007812 yazılır. ERP'nin yarım basamak kuralı F1–F3 ile doğrulanmamış. |
| O3 | 224–235 | Birim gönderilmezse API ana birimi seçiyor. ERP formu kartın varsayılan birimini getiriyor. Reçetedeki stokta aynı miktar API'de Adet, ERP'de KUTU olarak değerlendirilebilir. |

**Diğer denetim sonuçları**

- **Kolonlar ve sıra:** INSERT kolon/değer eşleşmelerinde hata görmedim. Alacakların ilk INSERT'te yazılması verilen cari trigger'ıyla uyumlu.
- **SP:** İskonto dahil her satır için, bütün INSERT'lerden sonra çağrılıyor. Aynı transaction kullanılması reçeteye uygun.
- **Aynı stok, %100 indirim ve sıfır fiyat:** Verilen tanımlarda kesin bir API hatası saptamadım. Son alış fiyatının davranışı için `FN$SonAlisMaliyeti` tanımı gerekli.
- **Yetki ve günlük:** `FT_AlisEkleme`, depo kontrolü ve başlık/satır günlük bildirimleri mevcut. Verilen vakada yetkisiz işlem reddi doğrulanmış.

**Öncelikli ek eşitlik vakaları:** Y1 ve Y2 örnekleri, aynı stok farklı fiyatlarla iki satır, %100 satır/dip indirimi, sıfır fiyat, IND3–IND4 ve dip iskontosuz fatura.

Denetim paylaşılan kod ve SQL tanımları üzerinden statik olarak yapıldı. Yerel dosyalara ve özel GitHub depolarına erişilemedi. Y1 ve O2'deki hesap davranışları koddan doğrulanabiliyor, ERP'den sapma ise yeni iz gerektiriyor.