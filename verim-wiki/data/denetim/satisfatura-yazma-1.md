**Denetim sonucu: 0 K, 2 Y, 4 O.** KDV hariç nakit satışın kolonları, hesapları ve yazma sırası verilen eşitlik vakasıyla uyumlu. Alış yolunda yeni bir hesap hatası saptamadım.

Satır numaraları ekteki `FaturaYazmaKomutlari.cs` dosyasına göredir.

| No | Kod satırı | Bulgu |
|---|---|---|
| **Y1** | 112–115, 123–129, 152–153, 299–304 | **Cari kilit sırası korunmuyor.** `CARIKART` düz SELECT ile okunuyor. API kasa ve stoku kilitledikten sonra fatura trigger’ı cariyi güncelliyor. ERP önce cariyi güncelleyip aynı stoku beklerse karşılıklı kilitlenme oluşabilir. Cari SELECT’ine `WITH (UPDLOCK, HOLDLOCK)` eklenmeli. |
| **Y2** | 62–66, 133–137, 168, 205–209 | **Satış maliyetinde taşma denetimi eksik.** Sınır yalnız satış bedeline uygulanıyor. Örneğin 100 milyon adet × 1 TL satış, son alış fiyatı 10.000 TL ise maliyet 1 trilyon TL olur. `DVZTOPLAMMALIYET` trigger’daki `DECIMAL(18,6)` değişkenine sığmaz. Ana miktar ve hesaplanan maliyetler de yazmadan önce denetlenmeli. |
| **O1** | 110–111, `FaturaYazmaModelleri.cs` 7–9 | **K11 ve F9 kapsamı eksik.** Firma `Kdv_Dahil` seçtiğinde bütün satışlar 400 alıyor. İstek modelinde `kdvDurumu` da bulunmuyor. İlk F9 işlemi bu uçtan yapılamıyor. |
| **O2** | 93–94, 128–129, 272–284 | **K12 maliyet uyarısı uygulanmıyor.** `MaliyettenDusukSatir = 1` iken ERP’nin onay istediği satış API’den onaysız geçebilir. Bilinen kapsam farkı. |
| **O3** | 128–137, 276–283 | **Stok uyarısı miktar doğrulamasından önce çalışıyor.** Örneğin miktar `0,000001`, çarpan `0,5`, mevcut sıfır ve ayar NULL ise geçersiz ana miktar önce 409 üretir, onaydan sonra 400 alır. Doğrulamalar öne alınmalı. |
| **O4** | 153, 246–249, `TGR_KASAISLEM_After_Insert` | **Çekirdek trigger son işlem tarihini geriye alabilir.** Fatura trigger’ı `MAX(FATURA.TARIH)` yazıyor, tahsil trigger’ı bunu `MAX(KASAISLEM.TARIH)` ile eziyor. Carinin daha ileri tarihli açık faturası varsa `SONISLEMTRH` geriler. ERP ile ortak hata. |

### Doğrulananlar

- **Maliyet ve kâr:** 20 Adet → `BIRIMMALIYET = 12,18`, `TOPLAMMALIYET = 243,60`, `DVZTOPLAMMALIYET = 243,676`, `SATIRKARI = 296,40`, `SATIRKARORANI = 54,888888`. Hesap doğru.
- **Nakit kapatma:** Cari borç ve alacak ayrı ayrı 648 TL artar, bakiye değişmez. Kasa girişi 648 TL artar. Fatura bağlantıları ve SP çağrı sırası doğru.
- **Stok kontrolü:** Aynı stokun farklı birimlerdeki satırları ana miktara çevrilip toplanıyor. Kartlar kimlik sırasıyla transaction içinde kilitleniyor. Durdur seçeneği onayla geçilemiyor.
- **Alış:** Mevcut hesap dalları korunmuş. Zorunlu `Idempotency-Key` eski anahtarsız istemcileri etkileyen bilinçli değişiklik.

### Vakanın kapsamadığı önemli yollar

| Kod satırı | Ek eşitlik vakası |
|---|---|
| 62–66 | `ALISFIYATI` NULL ve sıfır, maliyetin yarım kuruşa denk gelmesi, zararına satış |
| 66, 241–257 | Sıfır fiyat ve %100 indirimle nakit kapatma |
| 274–283, 312–328 | Aynı stok 1 KUTU + 3 Adet, mevcut 12, üç `STOKSEVIYE` durumu ve onaylı tekrar |
| 121–126 | Geri tarihli nakit satış, dövizli kasa, kapatmasız satış |
| 107, 267 | Aynı anahtarla başarılı tekrar ve 409 sonrasında onaylı tekrar |

`ALISFIYATI` NULL olduğunda API maliyeti sıfır kabul edip pozitif tutarlı satırda %100 kâr yazıyor. ERP’nin bu durumdaki davranışı izlenmediği için bunu doğrulanmış hata olarak saymadım.

Denetim eklerdeki kod, SQL tanımları ve bildirilen eşitlik sonuçları üzerinden yapıldı. Yeni veritabanı koşusu gerçekleştirilmedi.