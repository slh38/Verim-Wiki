# Stok modülü (API + rapor)

> Durum: **1. adım (veri kontrolü) tamam**, 2026-11-19. Sıradaki: sorular cevaplanınca uç noktalar planı. Kaynak: tıpış tıpış `Verim_21` (18 Kasım), karşılaştırma için `tipis_Verim_20` (2025), `tipis_V21_1112` (12 Kasım) ve diğer müşteri veritabanları. Yalnız `SELECT`.
> Döngü ve başlama koşulları: [Kararlar ve yol haritası](index.md).

## 1. Veri kontrolü

### Tablolar (tıpış tıpış 2026)

| Tablo | Satır | API'de kullanımı |
|---|---|---|
| [STOKKART](../ref/firma/tablolar/STOKKART.md) | 35.699 | Stok listesi ve kart ayrıntısı; toplam miktar (`MEVCUT`) |
| [FIYAT](../ref/firma/tablolar/FIYAT.md) | 232.950 | Fiyat listeleri (18 fiyat grubu) |
| [FIYATGRUBU](../ref/firma/tablolar/FIYATGRUBU.md) | 18 | Fiyat listesi tanımları (Nakit, Trendyol, Hepsiburada…) |
| [BARKOD](../ref/firma/tablolar/BARKOD.md) | 94.893 | Barkodlar; 56 bini varyant barkodu |
| [ALTSTOK](../ref/firma/tablolar/ALTSTOK.md) | 31.468 | Varyant (renk/beden) hareketleri → varyant miktarı |
| `ALTSTOKSABLONU`, `ALTSTOKBOYUT1/2` | 532 / 601 / 2.436 | Varyant tanımları |
| [STOKRESIM](../ref/firma/tablolar/STOKRESIM.md) | 84.265 | Resim **dosya adları** (dosyanın kendisi veritabanında değil) |
| `STOKKATEGORI`, `BIRIMTANIM(DT)`, `DEPOLAR` | 209 / 9 / 3 | Tanım listeleri |
| `FATURADT` + `STOKFISIDT` | 108.559 + 25.717 stok satırı | Depo bazlı miktar ve stok hareketleri |
| `rpr_DELETEDRECORDS` | | Silinen stok kartı / fiyat / resim günlüğü |

### Bulgular

1. **Toplam miktar güvenilir (bu müşteride).**
    - `STOKKART.MEVCUT` = `FATURADT` + `STOKFISIDT` giren − çıkan: 35.699 kartın 35.680'inde tutuyor.
    - 19 kartta ±1 fark var. Bu fark 12 Kasım'da da aynıydı, yani geçici değil.
    - Rapor toplam miktarı karttan hızlıca okuyabilir.
    - ⚠️ **Diğer sektörlerde tutmuyor:** Altın 108/124 kart, Elitra 664 kart, Adım 138 kart farklı. Restoran ve üretimde miktar başka yoldan da yazılıyor; o modüllerde ayrıca incelenecek.
2. **Depo bazlı miktar kartta yok.**
    - `FATURADT` ve `STOKFISIDT` satırları depo bazında toplanarak hesaplanır; Verim'in `FN$StokMevcut` / `View_STOKOZET` aynısını yapıyor.
    - Hareket yalnız depo 1 ve 2'de, depo 3 boş.
    - **Depo 2'de 6.780 stoğun 2.600'ü eksi bakiyede** (bkz. soru 1).
3. **Kartların %60'ı 2026'da hiç hareket görmemiş.**
    - 21.434 kartta hiç hareket yok ve hepsinin `MEVCUT` değeri 0; 15.574'ü 'Aktif'.
    - Bu yüzden listelerde "stoklu / stoksuz" süzgeci gerekli.
4. **Durum:** `DurumKodu` 'Aktif' 29.737, 'Pasif' 5.933, boş 29. `Aktif` kolonu hiç dolu değil. Süzgeç `DurumKodu` ile yapılır.
5. **`STOKKODU` dış anahtar olabilir.** Tekil, hiç boş değil. `StokKart_ID` yıllar arasında korunuyor: 2025'teki 31.978 kartın 31.974'ü 2026'da aynı ID ve kodla duruyor. Bu, başka yılları eklemeyi kolaylaştırır.
6. **Fiyat yapısı temiz.**
    - Her stok × fiyat grubu × birim için tek satır var; tekrar yok, cariye özel ya da tarihli fiyat yok.
    - Fiyat grupları satış kanalı: Nakit, Kredili, İnternet, N11, GittiGidiyor, Hepsiburada, Trendyol, ePTT, Akakçe, Çiçek Sepeti, Pazarama, Amazon, Idefix, piyasa fiyatı, alış fiyatı.
    - KDV dahil/hariç bilgisi gruptan okunur.
    - Fiyat satırları silinip yeniden yazıldığı için `Fiyat_ID` kalıcı değildir; API anahtarı **stok + fiyat grubu + birim** olur.
    - `FiyatGrubu_FID` −3 ve −4 olan 341 satırın anlamı bilinmiyor (soru 2).
7. **Varyant miktarı ayrı tutuluyor.**
    - `ALTSTOK` hareketlerinin toplamı varyant miktarını verir.
    - Varyantı olan 4.523 kartın 452'sinde varyant toplamı kart toplamından farklı (soru 3).
    - Mevcut `FN$VaryantToplamlari` fonksiyonu varyant miktarından açık siparişleri düşüyor ("satılabilir miktar") ve `SatirVerNo` ile yalnız değişenleri veriyor. Pazar yeri stok gönderimi bunu kullanıyor olmalı; GeraPOSWeb kullanmıyor.
8. **Değişenleri çekme (K4) düzeltmesi:** `STOKKART`, `FIYAT` ve `BARKOD`'da `SatirVerNo` var. Ancak `STOKKART_DEL` / `BARKOD_DEL` tabloları **yok**.
    - Silinen stok kartı, fiyat ve resim `rpr_DELETEDRECORDS` tablosuna yazılıyor (tablo adı + ID + zaman); 2026'da 40 stok kartı silinmiş.
    - **Tek başına silinen barkod hiçbir yere yazılmıyor** (`BARKOD`'da silme trigger'ı yok). Bu yüzden barkodlar için periyodik tam liste gerekir.
    - Bir stok hareket gördüğünde kart toplamları güncellendiği için `STOKKART.SatirVerNo` da değişir; miktar değişimi de bu yolla yakalanır.
9. **Barkodlar:** 94.893 barkodun 5'i birden çok stokta tekrar ediyor. POS'ta barkod araması bu durumda birden çok sonuç döndürebilmeli.
10. **Resimler:** `STOKRESIM` yalnız kısa bir klasör adı (6 farklı klasör) ve dosya adı tutuyor; dosyalar bir sunucu klasöründe. 21.328 kartın resmi var; 37 bin resim varyanta bağlı. API resmi sunabilmek için o klasörün yerini bilmeli (soru 5).
11. **Sınıflandırma dolulukları:**

    | Alan | Dolu kart oranı |
    |---|---|
    | `StokGrubu_FID` | %94 |
    | `Markasi_FID` | %80 |
    | `StokKategori_FID` | %26 |

    Raporda ana kırılım grup ve marka olmalı.
12. **Performans:**
    - `BARKOD.BARKODU` üzerinde indeks **yok**, `SatirVerNo` kolonlarında da yok.
    - Bugünkü hacimde (95 bin barkod, 233 bin fiyat) sorun değil.
    - Barkodla anlık arama (POS) için indeks önerilecek. Veritabanına biz dokunmuyoruz; karar senin.
13. **Silme yan etkisi:** Stok kartı silinince `__STOKKART_Delete` trigger'ı bütün pazar yeri eşleme tablolarından (`__TY_STOK`, `__HB_STOK`…) o kartı siliyor. Yazma aşamasında API **kart silmeyecek, pasife çekecek**.

### Sorular (proje sahibine)

1. **Depolar:** Depo 1, 2 ve 3 nedir? Depo 2'de stokların çoğu eksi bakiyede (2.600 / 6.780). Bu bilinen bir durum mu (ör. mağaza ya da pazar yeri deposu, satış önce düşülüp alış sonra giriliyor)? Raporda depo 2 gösterilsin mi?
2. **Fiyat grubu −3 / −4:** `FIYATGRUBU`'nda tanımı olmayan bu iki grup (341 fiyat satırı) nedir?
3. **Varyant miktarı:** Varyantlı kartlarda doğru miktar hangisi: varyant toplamı (`ALTSTOK`) mı, kart toplamı (`MEVCUT`) mı? 452 kartta ikisi farklı.
4. **Satılabilir miktar:** Raporda ve entegrasyonda "mevcut" mu, "mevcut − açık sipariş" mi gösterilsin? Pazar yerine giden, ikincisi.
5. **Resimler:** Stok resim dosyaları hangi sunucuda / klasörde ya da web adresinde? API resmi göstermeli mi, yoksa yalnız dosya adı yeter mi?
6. *(düşük öncelik)* 19 kartta ±1 miktar farkı biliniyor mu? Verim'in "stok kartı toplamlarını düzelt" bakımı çalıştırılıyor mu?

## 2. Uç noktalar (plan)

Sorular cevaplanınca yazılacak. İlk sürüm yalnız okuma:
- stok listesi (süzgeç: durum, grup, marka, stoklu)
- kart ayrıntısı (barkodlar, fiyatlar, varyantlar, resim adları)
- depo bazlı miktar
- fiyat listesi
- stok hareketleri
- değişenleri çekme (`SatirVerNo` + `rpr_DELETEDRECORDS`)

## Yapılacaklar

- [x] Veri kontrolü (2026-11-19)
- [ ] Soruların cevapları
- [ ] Uç noktalar planı ve örnek yanıtlar
- [ ] Proje sahibinin onayı
- [ ] Kod
- [ ] Doğrulama (Verim masaüstü stok raporlarıyla)
- [ ] Web rapor ekranı
