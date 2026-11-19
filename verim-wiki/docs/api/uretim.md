# Üretim modülü (API + rapor)

> Durum: **plan + ilk sürüm**, 2026-11-19. Kaynak: Brango (`brango_Verim_34`, çelik kapı) ve Elitra (`elitra_Verim_25`, mobilya), ikisi de 2026 mali yılı. Yalnız `SELECT`. Akış ve tablolar: [Üretim akışı](../akislar/uretim.md).
> tıpış tıpış üretim yapmıyor (`__URETIM` tablosu yok): API bu firmada üretim uçlarına "kullanılmıyor" döner.

## 1. Veri analizi (2026)

| | Brango | Elitra |
|---|---|---|
| İş emri (`__URETIM`) | 1.477 (Haziran–Ekim) | 33.857 (+9 eski yıl) |
| Planlanan / gerçekleşen miktar | 54.241 / 90 | 55.124 / 52.197 |
| Gerçekleşeni tam olan emir | 6 | 32.432 (%96) |
| Stok fişi yazılan emir (giriş/çıkış) | 6 | 32.446 |
| Aşama sözlüğü | 8 (kesim, büküm, kaynak, menteşe, boyahane, montaj, paketleme, kasa kaplama) | 16 (kullanılan: kumaş kesim, malzeme kutusu, üretim, iskelet kesim) |
| Emir başına aşama (`__ASAMAURT`) | 2, 5 ya da 6 | 1 ya da 2; 22.761 emirde aşama yok |
| Aşama hareketi (`__URETIMASAMA`, GCFIS hariç) | 1.512 | 17.371 |
| Tamamlanan aşama (`__URETIMBITTI`) | 30 (6 emir) | 16.861 |
| Parti (`PARTINO`) | haftalık: '41-HAFTA' | hafta-sıra: '11-5'; 'DEVİR' = önceki yıldan taşınan 452 emir |
| Siparişe bağlı emir | 1.477 / 1.477 | 33.834 / 33.866 |
| Teslim tarihi dolu | 0 | %99,5 |
| Grup (`GRUBU`) | 01-KANAT, 02-KASA, 36-YANGIN KAPISI, 01-ÇELİK KAPI, 37-ŞAFT KAPAĞI | REÇETE (yarı mamul), HIRDAVAT, KÖŞE TAKIMI, KANEPE, BEYAZLAMA, BERJER… |
| Depo | 2 depo | 2 depo |

**Kullanım biçimleri:**

- **Elitra:** üretimin tamamı sistemde. Siparişten emir açılır, aşamalar (kumaş kesim → üretim; malzeme kutusu) okutulur. Bildirimde `__UretimGirisCikisYap` mamulü stoğa sokar, hammaddeyi düşer (GCFIS). Emirden bildirime ortalama 9 gün. Tamamlanan emirlerin %34'ü teslim tarihinden sonra bitmiş (3.603 / 10.608, aşamalı emirler). 18 Kasım'da 1.434 açık emir var; 946'sı son bir haftada açılmış.
- **Brango:** yalnız aşama takibi. Kanat emirlerinde büküm, kasa emirlerinde montaj okutuluyor (Haziran–Ekim). Kaynak, menteşe, boyahane ve kesim yalnız 8 emirde bildirilmiş; paketleme hiç. Stok girişi yalnız 6 emirde (Ekim). Bu yüzden Brango'da "tamamlandı" neredeyse hiç görünmez; rapor ilerlemeyi okutulan aşamalarla gösterir. 1.471 açık emrin hepsi 30 günden eski.

**Kurallar (doğrulandı):**

- **Gerçekleşen:** `GERCEKLESENURT` = emrin `ST_UretimGiris` satırlarının `MIKTARI` toplamı (iki firmada da %100). Bildirim tarihi = giriş satırının `ISLEMTARIHI`.
- **Durum** (API'nin tanımı): *tamamlandı* = `GERCEKLESENURT ≥ URETIMMIKTARI` ya da emrin bütün aşamaları `__URETIMBITTI`'de; *devam ediyor* = gerçekleşen > 0 ya da en az bir aşama hareketi var; *bekliyor* = hiçbiri. Verim'de durum kolonu yok (`DurumKodu` boş; `ASAMADURUMU` yalnız son bildirimin adı).
- **Aşama ilerlemesi:** emrin aşamaları `__ASAMAURT` (sıra `Sira`), işlenen miktar `__URETIMASAMA.MIKTAR` (aşama başına; Elitra'da 12 emirde aynı aşama iki kez). Hareket miktarı hep plan miktarına eşit: kısmi okutma yok.
- **Planlanan maliyet:** `BIRIMFIYATI × URETIMMIKTARI` = emrin `__URETIMDT.TOPLAMFIYATI` toplamı (Brango %100, Elitra %99,9). `TOPLAM` ve `NETTUTAR` kolonları bununla tutmuyor; kullanılmaz.
- **Gerçek tüketim:** `ST_UretimCikis` satırları (`OZELKOD` = Uretim_ID). Tutar = reçete satırlarının (yarı mamul satırları dahil) gerçekleşen oranındaki karşılığı (Elitra 91,02 mn ↔ plan 91,06 mn). Fire ya da sapma girilmiyor; "plan ↔ gerçek" farkı yuvarlamadan ibaret.
- **Yetki:** `UretimEmriIzleme` (emir, aşama, parti, tüketim), maliyet tutarları ayrıca `MaliyetIzleme`. Depo kısıtı emrin `Depolar_FID`'sine uygulanır; üretimde şube yok.

## 2. Raporlar (ilk sürüm)

| Ekran | Uç | İçerik |
|---|---|---|
| Özet | `GET /rapor/uretim/ozet?bas&bit` | Dönemde açılan emir, planlanan / gerçekleşen miktar, tamamlanma oranı, açık ve geciken emir, ortalama süre, planlanan maliyet; aylık açılan / üretilen; aşama yükü (bekleyen iş); grup dağılımı |
| Emirler | `GET /rapor/uretim/emir?durum&bas&bit&parti&grup&ara&ilk` | Emir listesi: parti, mamul, sipariş, plan / gerçekleşen, aşama ilerlemesi, teslim ve gecikme |
| Emir detayı | `GET /rapor/uretim/emir/{id}` | Başlık, aşamalar (plan, işlenen, son okutma, bitti), aşama hareketleri, hammadde planı ve gerçek çıkış |
| Aşamalar | `GET /rapor/uretim/asama?bas&bit&kirilim` | Aşama × gün/ay işlenen miktar; aşamada bekleyen emir ve miktar |
| Partiler | `GET /rapor/uretim/parti?bas&bit` | Parti bazında emir, miktar, tamamlanma, ilk/son tarih |
| Tüketim | `GET /rapor/uretim/tuketim?bas&bit&ilk` | Dönemde üretime çıkan hammadde (stok fişi): miktar, tutar, emir sayısı |

**Sonraki sürüme kalanlar:** reçete listesi ve reçete maliyeti (Elitra'da ana reçete `ISLEMKODU = 'Orjinal'`; Brango'da ana reçete ayrımı belirsiz), üretim planlama (`__URETIMPLANLAMA`, tarih alanları boş), fason (yalnız Adım), kapasite (aşama süreleri ve çalışan sayısı boş).

## 3. Kontrol planı

Her firma için API ↔ doğrudan SQL: dönem emir sayısı ve miktarları, durum dağılımı, aşama bazında hareket toplamı, bir emrin detayı (aşama, hareket, hammadde, çıkış satırları), parti toplamları, tüketim toplamı ↔ `ST_UretimCikis`. Yetkisiz kullanıcı 403.

## 4. Açık sorular

1. **Brango:** kaynak, menteşe, boyahane, paketleme neden okutulmuyor; stok girişi hangi belgeyle yapılıyor? (Varsayılan: rapor yalnız okutulan aşamayı gösterir; tamamlanma Brango'da anlamlı değil.)
2. **Elitra:** emirlerin üçte ikisinde aşama yok (hırdavat, yarı mamul): bunlar doğrudan bildiriliyor mu? (Varsayılan: aşamasız emir gerçekleşen miktarla tamamlanır.)
3. **Gecikme ölçüsü:** teslim tarihi sipariş satırının teslim tarihi mi, üretim için ayrı bir hedef mi? (Varsayılan: `__URETIM.TESLIMTARIHI`.)

## 5. Teslim (2026-11-19)

**Uç noktalar** (`api/src/VerimApi/Moduller/Uretim/`, hepsi `.Oturumlu()`, yetki sorguda):

| Uç | Not |
|---|---|
| `GET /rapor/uretim/ozet?bas&bit` | `kullaniliyor: false` → firmada `__URETIM` yok ya da boş (tıpış tıpış) |
| `GET /rapor/uretim/emir?durum&bas&bit&parti&grup&ara&ilk` | `durum`: tumu, acik, tamam, devam, bekliyor, geciken. Açık/geciken dönem verilmezse bugünkü durumdur. `ilk` ≤ 5000 |
| `GET /rapor/uretim/emir/{id}` | aşamalar, okutmalar, hammadde planı, çıkış fişi (stoğa göre), giriş fişi |
| `GET /rapor/uretim/asama?bas&bit&kirilim` | `kirilim`: ay, hafta, gun (gün ≤ 400 gün) |
| `GET /rapor/uretim/parti?bas&bit` | |
| `GET /rapor/uretim/tuketim?bas&bit&ara&ilk` | |

Üretim kaydı olmayan firmada özet dışındaki uçlar 400 döner. Maliyet tutarları `MaliyetIzleme` yoksa (ya da kullanıcıda `MALIYETGIZLE`) `null`.

**Geliştirme ortamı:** API tek firmaya bağlı (`appsettings`). Brango ve Elitra için `launchSettings.json`'da `brango` (5081) ve `elitra` (5082) profilleri var: aynı kod, müşterinin `VerimSQL` ve firma veritabanına bağlanır (`Verim__Firmalar__0__*` ortam değişkenleri).

**Ekranlar:** Üretim Raporları (`/uretim`): Özet, İş emirleri, Aşamalar, Partiler, Hammadde tüketimi. Emir ayrıntısı `/uretim/emir/:id`.

**SQL karşılaştırması** (`brango_Verim_34`, `elitra_Verim_25`, 2026): **62 / 62 kontrol tuttu.**

| Kontrol | Brango | Elitra |
|---|---|---|
| Dönem emir, plan, gerçekleşen, planlanan maliyet | ✅ 1.477 / 54.241 / 90 / 17,32 mn | ✅ 33.857 / 55.124 / 52.197 / 96,23 mn |
| Durum (Python'da bağımsız hesap): tamam / devam / bekliyor | ✅ 6 / 1.448 / 23 | ✅ 32.432 / 351 / 1.074 |
| Açık emir (bugün) | ✅ 1.471 | ✅ 1.434 |
| Stoğa giren mamul ↔ `ST_UretimGiris` | ✅ 90 | ✅ 53.871 |
| Aşama okutması (yetim kayıtlar hariç) | ✅ 1.003 (+24 yetim) | ✅ 17.371 (+183 yetim) |
| Aşama × ay hücreleri, bekleyen aşama | ✅ 16 hücre, 4.869 | ✅ 46 hücre, 101 |
| Parti sayısı ve toplamları | ✅ 22 | ✅ 64 |
| Tüketim ↔ `ST_UretimCikis` (tutar, satır, emir) | ✅ 10.999 TL | ✅ 118,58 mn TL |
| Emir detayı (aşama, hareket, hammadde, çıkış, giriş, maliyet) | ✅ emir 1415 | ✅ emir 161254 |
| Yetkisiz kullanıcı (6 uç) | ✅ 403 | ✅ 403 |
| tıpış tıpış (tablolar var, boş) | özet `kullaniliyor: false`, diğer uçlar 400 | |

**Bulgular:**

1. **Stok fişi tarihi = emir tarihi.** `__UretimGirisCikisYap` giriş ve çıkış satırlarının `ISLEMTARIHI`'ne emrin `URETIMTARIHI`'ni yazıyor (35.504 / 35.504 satır). Fiş tarihine göre "ayın üretimi" aslında o ay açılan emirlerin üretimidir. Gerçek bildirim zamanı yalnız okutmalarda (`__URETIMASAMA`, GCFIS satırı) var. Elitra'da tamamlanan 32.432 emrin 21.673'ünde hiç okutma yok: bunların bitiş tarihi bilinmiyor.
2. **Yetim aşama hareketleri** (silinmiş emirlere ait): Brango 24, Elitra 183. API bunları saymaz (emre bağlanamaz).
3. **Brango:** 1.477 emrin yalnız 6'sı stoğa girmiş; okutma çoğunlukla büküm ve montajda. Aşama yükünde kaynak, menteşe, boyahane ve kesim her emirde "bekliyor" görünür (973 emir). Rapor bunu olduğu gibi gösterir ve özette uyarır.
4. **Elitra:** teslim tarihi geçmiş 1.009 açık emir var. 2026'da geç tamamlanan 3.607 emir (bitiş = son okutma; stok bildirimi aşamadan günler sonra okutulabildiği için gecikme olduğundan büyük görünebilir). Bazı emirlerin teslim tarihi açılış tarihinden önce (sipariş teslim tarihi kopyalanmış).
5. **Gerçek tüketim = plan:** çıkış fişi, reçete satırlarının gerçekleşen oranındaki karşılığı (Brango %0,06, Elitra %−0,04 fark; yuvarlama). Fire ya da sapma girilmediği için "plan ↔ gerçek sapma" raporu anlamlı değil.
6. `__URETIM.TOPLAM` ve `NETTUTAR` planlanan maliyetle tutmuyor (Brango 1.143, Elitra 33.447 emirde). API `BIRIMFIYATI × URETIMMIKTARI` kullanır (= Σ `__URETIMDT.TOPLAMFIYATI`).

**Açık sorulara eklenenler:**

4. Gecikmeyi hangi okutma belirler: son aşama mı, stok bildirimi (GCFIS) mi? (Varsayılan: son okutma; GCFIS dahil.)
