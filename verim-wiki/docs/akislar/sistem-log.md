# Ayarlar, bakım ve günlükler

!!! warning "Durum: taslak"
    SQL tanımlarına, profil verisine, V21/Altın'da salt okuma sorgularına ve GeraPOSWeb kaynak koduna dayanır; proje sahibi onayı bekliyor.

## Ayarlar

| Tablo | Kapsam | API için önemli olanlar |
|---|---|---|
| [SECENEK](../ref/firma/tablolar/SECENEK.md) 🟦 | Firma geneli, tek satır | `SATISFTRKDV` (satış fiyatı KDV dahil mi), `MALIYETTURU` (Fifo / son alış / ortalama), varsayılan fiyat grupları, `BARKODBASI` |
| [__SECENEKLER](../ref/firma/tablolar/__SECENEKLER.md) 🟧 | Kullanıcı/terminal başına | ÖKC cihazı: Pavo IP/seri no/sıra no, Hugin, Inpos; terazi, yazıcılar, vardiya biçimi |
| `__FIRMASECENEKLER` 🟧 | Firma, yerel | TürkVet bilgileri, kulak numarası önekleri (mezbaha), otomatik kargo paketleme |
| VerimSQL | Kullanıcı, yetki, seri | Bkz. [Sistem veritabanı](verimsql.md) |

Sektör farkı: satış fiyatı restoran, e-ticaret ve siparişte KDV dahil, mezbaha ve toptanda KDV hariç giriliyor. Maliyet yöntemi müşteriye göre değişiyor.

## Artımlı toplamlar ve bakım prosedürleri

Verim bakiyeleri (cari borç/alacak, stok giren/çıkan, kasa/banka toplamları, sipariş kalanları) **trigger'larla artımlı** tutuyor. Tek satır varsayan trigger'lar ve toplu silmeler bu toplamları bozabiliyor. `SP$Bakim*` prosedürleri toplamları hareketlerden yeniden kuruyor:

| Prosedür | Yeniden kurduğu |
|---|---|
| `SP$BakimCariKartToplamlari` / `…TEK` | CARIKART borç/alacak (`FN$CariHesapExtreOzeti`'nden), taksit kredi toplamları |
| `SP$BakimStokKartToplamlari` / `…Tek` | STOKKART giren/çıkan, konsinye, son alış/satış fiyatı, maliyet, son hareket |
| `SP$BakimKasaKartToplamlari`, `SP$BakimBankaKartToplamlari` | Kasa ve banka kartları |
| `SP$BakimSiparis*` | Sipariş kalanları, durum, stok rezerv/beklenen |
| `SP$BakimHesapPlaniToplamlari`, `SP$BakimTaksitToplamlari*` | Hesap planı, taksitler |
| `SP$BakimCariKartHesapKoduDegisimleri*`, `SP$BakimStokKoduUpdateTek` | Kart kodu/adı değişince belgelerdeki kopya kolonlar |
| `SP$DegisenStokToplamlari` | Yalnız `DEGISENSATIR` kuyruğundaki stoklar (artımlı bakım) |

**API için:** Bakiyeleri kart tablolarından okumak hızlıdır ama V1 gibi bozulma görülen veritabanlarında hareketlerden hesaplanan değerle karşılaştırılmalı. Bakım prosedürlerini API **çalıştırmamalı**: uzun sürüyor, tabloları kilitliyor ve tüm satırları yeniden yazıyor.

## Günlük ve denetim tabloları

```mermaid
flowchart LR
  E[Kayıt eklendi / değişti] --> T[TABLODEGKISI<br>ekleyen, son değiştiren]
  D[Kayıt silindi] -->|TGR_*_After_Delete| A[TABLO_DEL<br>tam kopya]
  D --> R[rpr_DELETEDRECORDS<br>tablo + ID + zaman]
  D -->|masaüstü / 🟧 __*SIL| S[SILINEN, __SILINENKAYITLAR<br>kim sildi]
  U[Çek / fiyat güncellendi] --> UP[CEKKART_upt, FIYAT_UPT<br>eski hâl]
  P[🟧 POS / web prosedürleri] --> L[__SQLLOG adımlar]
  P -->|CATCH| H[__SQLHATALARI]
  W[🟧 GeraPOSWeb] --> AL[__APILogs Serilog]
```

| Tablo | V21 | Altın | Not |
|---|---|---|---|
| [TABLODEGKISI](../ref/firma/tablolar/TABLODEGKISI.md) | 104.885 | 118.641 | Kayıt başına tek satır; geçmiş değil son durum |
| [rpr_DELETEDRECORDS](../ref/firma/tablolar/rpr_DELETEDRECORDS.md) | 22.437 | 24.172 | Silinen ID'lerin yarısı boş |
| [__SQLLOG](../ref/firma/tablolar/__SQLLOG.md) 🟧 | 263.153 | 7.584.648 | Günde ~5.500 satır, temizlenmiyor |
| [__SQLHATALARI](../ref/firma/tablolar/__SQLHATALARI.md) 🟧 | **8.363.088** | 220.224 | V21: tek sonsuz döngü |
| [__APILogs](../ref/firma/tablolar/__APILogs.md) 🟧 | — | 719 | Uyarı ve hata |

## V21: 1 Ocak 2026 hata döngüsü

🟧 `__FaturaIslemleri` tüm işlemi `WHILE(@hataVar = 1)` içinde yapıyor. CATCH bloğu hatayı `__SQLHATALARI`'na yazıp işlemi **sınırsız** tekrar deniyor. Bu yapı deadlock'tan kurtulmak için kurulmuş ama kalıcı hatayı ayırt etmiyor.

1 Ocak 2026'da 11:30–19:00 arasında bir fatura satırı var olmayan fatura başlığına bağlanmaya çalıştı (`FK_FATURADT_FATURA`). Aynı hata 8.363.056 kez yazıldı, yani saniyede yaklaşık 310. Bu süre boyunca o POS terminali kilitlenmiş olmalı; döngü dışarıdan durdurulmuş. Aynı gün `SP$AltStokToplamlariniHesapla` bulunamadı hatası da var (prosedür V21'de yok).

## Bilinen sorunlar (düzeltme önerisi — veritabanında değiştirilmez)

1. **Sınırsız tekrar:** `__FaturaIslemleri`'nin tekrar döngüsünün üst sınırı yok. Yalnız deadlock (1205) hatasında ve en çok birkaç kez denenmeli.
2. **Eksik prosedür:** `SP$AltStokToplamlariniHesapla` çağrılıyor ama V21'de yok.
3. **Temizlenmeyen günlükler:** `__SQLLOG` ve `__SQLHATALARI` hiç temizlenmiyor; düzenli arşivleme gerekiyor.
4. **Konsinye hatası:** `SP$DegisenStokToplamlari` verilen konsinyede `GIRENMIKTAR` topluyor (`CIKANMIKTAR` olmalı).
5. **Sonsuz döngü riski:** 🟧 `__TabloSil`'de `WHILE(COUNT > 0)` + `READPAST` kullanılıyor; kilitli satır varsa döngü bitmez.
6. **Sessizce atlanan güncelleme:** 🟧 prosedürler `TABLODEGKISI`'ni `READPAST` ile güncelliyor; kilitte değiştiren bilgisi kayboluyor.
7. **Riskli prosedür:** `SP$DisableAllTriggers` bütün trigger'ları kapatıyor. Açık unutulursa bakiye ve arşiv mekanizmaları durur.
8. **Kalıcı olmayan anahtarlar:** GeraPOSWeb veri koruma anahtarlarını bellekte tutuyor (`__APILogs` uyarıları); yeniden başlatmada oturumlar düşebilir.

## API için öneriler

- Kayıt yazan API `TABLODEGKISI`'ne de satır yazmalı, yoksa masaüstünde "kim ekledi" boş görünür.
- Artımlı senkron için silinenleri `rpr_DELETEDRECORDS` ile, değişenleri `TABLODEGKISI.DEGISMETARIHI` ile izleyin. Silinen ID'si boş satırlar için `_DEL` tablolarına da bakın.
- POS entegrasyonunda cihaz bilgisi `__SECENEKLER`'den (kullanıcı bazında) okunur.
- Yerel prosedür çağrısından sonra `__SQLHATALARI`'nı kontrol edin; prosedür hatayı dönmüyor.

## Açık sorular

- 1 Ocak 2026'da V21'de hangi işlem döngüye girdi, nasıl durduruldu?
- `DEGISENFIYAT`'ı (V21'de 26 bin satır) hangi uygulama yazıyor?
- Bakım prosedürleri (`SP$Bakim*`) ne sıklıkla, kim tarafından çalıştırılıyor?
