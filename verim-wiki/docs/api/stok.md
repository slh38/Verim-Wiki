# Stok modülü (API + rapor)

> Durum: **veri kontrolü ve ana taslak tamam**, 2026-11-19. Sıradaki: proje sahibinin onayı, sonra kod. Sorular cevapsız kaldı; varsayılan kararlarla ilerleniyor (§2.1), öğrenildikçe değişecek. Kaynak: tıpış tıpış `Verim_21` (18 Kasım), karşılaştırma için `tipis_Verim_20` (2025), `tipis_V21_1112` (12 Kasım) ve diğer müşteri veritabanları. Yalnız `SELECT`.
>
> Yazma reçeteleri (ERP izinden, yazma API'si): [yazma-stok](yazma-stok.md); kanıt standardı: [yazma doğrulama](yazma-dogrulama.md).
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
13. **Silme yan etkisi:** Stok kartı silinince `__STOKKART_Delete` trigger'ı bütün pazar yeri eşleme tablolarından (`__TY_STOK`, `__HB_STOK`…) o kartı siliyor. ~~Yazma aşamasında API kart silmeyecek, pasife çekecek.~~ **Değişti (K13, 2026-12):** API program gibi siler; trigger eşlemeleri de siler. Pazar yeri eşlemesi olan kart silinmez (409) → [stok yazma reçeteleri](yazma-stok.md), bölüm 3.

### Sorular (proje sahibine)

1. **Depolar:** Depo 1, 2 ve 3 nedir? Depo 2'de stokların çoğu eksi bakiyede (2.600 / 6.780). Bu bilinen bir durum mu (ör. mağaza ya da pazar yeri deposu, satış önce düşülüp alış sonra giriliyor)? Raporda depo 2 gösterilsin mi?
2. **Fiyat grubu −3 / −4:** `FIYATGRUBU`'nda tanımı olmayan bu iki grup (341 fiyat satırı) nedir?
3. **Varyant miktarı:** Varyantlı kartlarda doğru miktar hangisi: varyant toplamı (`ALTSTOK`) mı, kart toplamı (`MEVCUT`) mı? 452 kartta ikisi farklı.
4. **Satılabilir miktar:** Raporda ve entegrasyonda "mevcut" mu, "mevcut − açık sipariş" mi gösterilsin? Pazar yerine giden, ikincisi.
5. **Resimler:** Stok resim dosyaları hangi sunucuda / klasörde ya da web adresinde? API resmi göstermeli mi, yoksa yalnız dosya adı yeter mi?
6. *(düşük öncelik)* 19 kartta ±1 miktar farkı biliniyor mu? Verim'in "stok kartı toplamlarını düzelt" bakımı çalıştırılıyor mu?

## 2. Ana taslak (ortak stok yapısı)

Proje sahibinin kararı (2026-11-19): sorular şimdilik cevapsız; mevcut verilerle **bütün sektörlerde ortak** bir stok yapısı kurulur, raporlar ve sektöre özel ekranlar istek geldikçe eklenir. Kaynak: 11 firma veritabanı (e-ticaret, restoran, sipariş, mezbaha, toptan, üretim).

### 2.1 Varsayılan kararlar (cevapsız sorular yerine)

| Soru | Varsayılan | Neden / ne zaman değişir |
|---|---|---|
| 1. Depolar, eksi bakiye | Bütün depolar olduğu gibi gösterilir, eksi bakiye dahil; gizleme yok. Depo adı `DEPOLAR`'dan. | Verim masaüstü de böyle gösteriyor. Gizlenecek depo öğrenilirse ayara eklenir. |
| 2. Fiyat grubu −3 / −4 | `FIYATGRUBU`'nda tanımı olmayan gruplar listelenmez. | Anlamı öğrenilince eklenir. |
| 3. Varyant miktarı | İkisi ayrı alan: kart toplamı (`mevcut`) ve varyant satırları (`varyantlar[].mevcut`, `ALTSTOK`'tan). Birbirine zorlanmaz. | Fark eden kartlar rapor ekranında işaretlenir. |
| 4. Mevcut / satılabilir | İkisi birden: `mevcut` ve `satilabilir` = mevcut − açık alınan sipariş (Verim'in `FN$VaryantToplamlari` kuralı). | |
| 5. Resim | API'de yok. | İstenirse sonra. |
| 6. ±1 farkı | Bilinmiyor; bakılmaz. | |

### 2.2 Miktarın tek kuralı

Bütün sektörlerde stok hareketi iki tablodadır: `FATURADT` (fatura + irsaliye satırları) ve `STOKFISIDT` (devir, sayım, transfer, üretim). Restoranda adisyon da `FATURADT`'ye `FT_Satis` olarak yazılıyor; üretim `ST_UretimGiris/Cikis` ile `STOKFISIDT`'de.

- **API'nin miktarı = hareketlerin toplamı** (`GIRENMIKTAR − CIKANMIKTAR`, ana birim cinsinden), depo bazında. Verim'in kendi `FN$StokMevcut` fonksiyonu da böyle hesaplıyor.
- Kart toplamı `STOKKART.MEVCUT` yalnız karşılaştırma için döner (`kartMevcut`). Tıpış tıpış'ta ikisi neredeyse aynı, ama Altın, Elitra ve Adım'da çok farklı (§1, bulgu 1). Hareket toplamı her sektörde aynı kuralla hesaplandığı için ortak yapıya o esas alınır.
- Verim'in `View_STOKHAREKETLERI_KISA` view'ı `UNION` kullanıyor; bu hem yavaş hem de aynı değerli iki satırı teke indirebilir. API kendi sorgusunda **`UNION ALL`** kullanır.

### 2.3 Ortak stok kartı (her sektörde dolu alanlar)

Doluluk 11 veritabanında `col_summary.py STOKKART` ile ölçüldü.

| API alanı | Kaynak | Not |
|---|---|---|
| `id` | `StokKart_ID` | Yıllar arasında aynı kalıyor |
| `kod` | `STOKKODU` | Her yerde %100 dolu, tekil |
| `ad` | `STOKADI` | %100 |
| `birim` | `BIRIMA` / `BIRIMTANIMADI` | %99+ |
| `kdv` | `KDV` | e-ticaret, toptan ve restoranda dolu; üretimde %40 |
| `durum` | `DurumKodu` ('Aktif' / 'Pasif') | %100. `Aktif` kolonu kullanılmıyor |
| `grup` | `StokGrubu_FID` → ad | Çoğu sektörde %60–99 |
| `kategori` | `StokKategori_FID` → ad | Restoranda %99, e-ticarette %26 |
| `marka` | `Markasi_FID` → ad | Yalnız e-ticaret ve sipariş |
| `ureticiKodu` | `URETICIKODU` | e-ticaret %87 |
| `tur` | `IslemKodu` (ST_TicariMal, ST_Demirbas…) | %100 |
| `doviz` | `DOVIZTURU` | Üretim ve mobilyada $ / € var |
| `barkodlar[]` | `BARKOD` | Kartın `BARKODU` kolonu yalnız birinci barkod |
| `fiyatlar[]` | `FIYAT` + `FIYATGRUBU` | §2.4 |
| `varyantlar[]` | `ALTSTOK` + `ALTSTOKBOYUT1/2` | Yalnız varyant kullanan firmada (bugün tıpış tıpış) |
| `mevcut`, `depolar[]` | Hareket toplamı | §2.2 |
| `satilabilir` | mevcut − açık `SP_AlinanSiparis` | |
| `sonHareket` | `SonHareketTarihi` | |
| `degisim` | `SatirVerNo` | Değişenleri çekmek için |

Kullanılmayan ya da sektöre göre anlamı değişen kolonlar ortak yapıya alınmaz: `FIYATA–H`, `OZELKOD*`, `MEVCUT2`, `RETAILSIRA`, web kolonları. Gerekirse sektör ekranında eklenir.

**Maliyet alanları** (`ALISFIYATI`, `ORTMALIYET`, `FATURADT.TOPLAMMALIYET`) yalnız `MaliyetIzleme` yetkisi olan kullanıcıya döner ([yetki](yetki.md), madde 4). Doluluk düşük (%0–88), bu yüzden kâr raporları "maliyeti olan satırlar" diye işaretlenir.

### 2.4 Fiyat

- Anahtar: **stok + fiyat grubu + birim**. `Fiyat_ID` kullanılmaz.
- Fiyat grubunun adı ve KDV dahil/hariç bilgisi `FIYATGRUBU`'ndan gelir. Alış fiyatı grubu (`FiyatTurKodu = 'Alis_Fiyati'`) maliyet yetkisine bağlıdır.
- Tarihli ve cariye özel fiyat bugün hiçbir müşteride yok. Yapı ileride eklemeye açık bırakılır, ilk sürümde bu alanlar yok.

### 2.5 Satış (raporların ortak temeli)

Bütün sektörlerde satış `FATURADT` satırıdır:

| `ISLEMKODU` | Etki |
|---|---|
| `FT_Satis`, `FT_SatisIK`, `FT_Ihracat` | Satış (+) |
| `FT_SatisIade` | İade (−) |
| `IR_Satis`, `IR_KonsinyeCikis` | Yalnız stok; faturaya dönüşünce sayılır. Satış raporunda **yok** (çift sayım olmaması için) |

- `FATURA.Iptal = 1` olan satırlar satış raporundan çıkarılır.
- Tutar: `SatirEderiTL` (KDV hariç, iskonto sonrası, TL). Boşsa `KDVSIZTOPLAM − INDTL` (`KDVSIZTOPLAM` iskonto öncesidir; pratikte boş satır yok).
- Yalnız stok kartlı satırlar (`StokKart_FID > 0`): hizmet satırları (ör. tıpış tıpış'ta 51 satır, 0,84 milyon TL) stok satış raporuna girmez.
- Miktar: `CIKANMIKTAR` (satış), `GIRENMIKTAR` (iade), ana birim cinsinden.
- Tarih: `ISLEMTARIHI`. Şube: `FATURA.Sube_FID` (şube yetkisi süzgeci).

### 2.6 Uç noktalar (ilk sürüm, yalnız okuma)

| Uç | Ne döner | Yetki kodu |
|---|---|---|
| `GET /rapor/stok/ozellikler` | Bu firmada kullanılan özellikler: varyant var mı, depo sayısı, fiyat grupları, döviz, üretim fişi var mı, maliyet dolu mu. **Arayüz hangi ekranları açacağını buradan öğrenir** (kurulumda sektör sormanın yerine ya da yanında). | `StokIzleme` |
| `GET /rapor/stok` | Liste. Süzgeçler: `durum`, `grup`, `kategori`, `marka`, `stoklu`, `ara` (kod/ad/barkod), sayfalama | `StokIzleme` |
| `GET /rapor/stok/{id}` | Kart ayrıntısı: barkodlar, fiyatlar, varyantlar, depo miktarları | `StokIzleme` |
| `GET /rapor/stok/barkod/{barkod}` | Barkodla kart; birden çok sonuç dönebilir | `StokIzleme` |
| `GET /rapor/stok/miktar` | Stok × depo miktar tablosu (`mevcut`, `satilabilir`), süzgeçler listeyle aynı | `StokIzleme` |
| `GET /rapor/stok/fiyat` | Fiyat listesi (grup seçilerek) | `Fiyat Gor` |
| `GET /rapor/stok/{id}/hareketler` | Hareket listesi: tarih, belge, işlem kodu, depo, giren, çıkan, bakiye | `StokHareketleriIzleme` |
| `GET /rapor/stok/satis` | Satış özeti; `kirilim` = `ay` / `stok` / `grup` / `marka` / `kategori` / `depo` / `sube`; tarih aralığı; `ilk=N` (en çok satan N) | `GenelRaporlar` |
| `GET /rapor/panel?bas&bit` | Ana sayfa: satış ve alış (bu dönem + aynı uzunlukta önceki dönem), stok değeri (pozitif mevcut × maliyet: ortalama maliyet → alış fiyat listesi → kart alış fiyatı; kapsam oranıyla), aylık satış/alış trendi, stok dağılımı (ilk 5 grup), en çok satan 5 stok. Doğrudan SQL ile karşılaştırıldı (Kasım: satış 5.530.084,61, alış 2.979.966,35, 845 cari) | `StokIzleme`; satış `GenelRaporlar`, alış/stok değeri maliyet yetkisi |
| `GET /rapor/stok/degisenler?sonra={SatirVerNo}` | Değişen kartlar (`STOKKART`, `FIYAT`, `BARKOD` `SatirVerNo`) + silinenler (`rpr_DELETEDRECORDS`) + yeni imleç | `StokIzleme` |

Örnek istekler (proje sahibinin verdiği örnekler):

- **Stoğun aylara göre satış grafiği:** `GET /rapor/stok/satis?stok=123&kirilim=ay&bas=2026-01-01&bit=2026-12-31`
- **Hangi çelik kapı daha çok satılıyor:** `GET /rapor/stok/satis?kirilim=stok&grup=<çelik kapı grubu>&ilk=20&siralama=miktar`

Satış özeti ilk sürümde doğrudan sorguyla hesaplanır. Tıpış tıpış'ta 2026'da 100 bin satış satırı var; **ölçüldü (2026-11-19, yerel):** en çok satan 5 stok 0,05 sn, tek stoğun aylık satışı 0,03 sn, bütün stok × depo miktarı 0,07 sn (Elitra 0,19 sn). Veri büyüyüp yavaşlarsa günlük özet tablosu düşünülür (bu yeni bir tablo demek, onay gerekir).

Örnek sorgu (SQL 2014 uyumlu, aylık satış):

```sql
SELECT YEAR(d.ISLEMTARIHI) AS Yil, MONTH(d.ISLEMTARIHI) AS Ay,
       SUM(CASE WHEN d.ISLEMKODU = 'FT_SatisIade' THEN -COALESCE(d.GIRENMIKTAR,0) ELSE COALESCE(d.CIKANMIKTAR,0) END) AS Miktar,
       SUM(CASE WHEN d.ISLEMKODU = 'FT_SatisIade' THEN -1 ELSE 1 END * COALESCE(d.SatirEderiTL, d.KDVSIZTOPLAM, 0)) AS TutarKdvHaric
FROM FATURADT d
JOIN FATURA f ON f.Fatura_ID = d.Fatura_FID
WHERE d.StokKart_FID = @StokKart_ID
  AND d.ISLEMKODU IN ('FT_Satis','FT_SatisIK','FT_Ihracat','FT_SatisIade')
  AND COALESCE(f.Iptal, 0) = 0
  AND d.ISLEMTARIHI >= @Bas AND d.ISLEMTARIHI < @Bit
GROUP BY YEAR(d.ISLEMTARIHI), MONTH(d.ISLEMTARIHI)
ORDER BY Yil, Ay;
```

### 2.7 Sektöre özel ekranlar

API ortak kalır; farklılık arayüzde olur. `ozellikler` ucu firmada hangi verinin dolu olduğunu söyler, arayüz buna göre ekran açar:

| Özellik | Açılan ekran / alan | Bugün kimde |
|---|---|---|
| Varyant (`ALTSTOK` dolu) | Renk/beden matrisi | tıpış tıpış |
| Çok fiyat grubu (`FIYATGRUBU` > 5) | Fiyat listesi karşılaştırması (pazar yeri, bayi) | tıpış tıpış (18), Toptan V8 ve Zelmira (11), DB Mobilya (9), Elitra (8), Adım (6) |
| Üretim fişi (`ST_Uretim*`) | Hammadde tüketimi, mamul girişi | Elitra, Adım, Brango, Zelmira |
| Döviz | Döviz bazlı fiyat ve maliyet | Adım, DB Mobilya, Elitra, Brango |
| Birden çok depo | Depo karşılaştırması, transfer | tıpış tıpış, DB Mobilya, Brango |

Kurulumda sektör sorulursa (proje sahibinin fikri), bu tablo varsayılan ekran setini belirler; `ozellikler` ucu da eksik ya da fazla açılmış ekranı yakalar.

### 2.8 Bilinen sınırlar

- Barkod silmesi izlenemiyor; `degisenler` barkodları kart bazında tam liste olarak döndürür.
- Restoran ve üretimde kart toplamı hareketlerle tutmuyor; API hareket toplamını esas alıyor. Verim masaüstündeki stok raporundan farklı sayı çıkarsa doğrulama adımında incelenir.
- İrsaliyesi kesilip faturası kesilmemiş satış raporda görünmez.

## 3. Kod durumu

`api/src/VerimApi/Moduller/Stok/` (2026-11-19). Bütün uçlar yerel `Verim_21` (18 Kasım) üzerinde iki kullanıcıyla (tam yetkili ve kısıtlı) denendi.

| Uç | Sonuç | Süre (yerel) |
|---|---|---|
| `GET /rapor/stok/ozellikler` | 35.699 kart, 29.737 aktif, varyant var, 3 depo (2'si hareketli), 18 fiyat grubu, döviz ve üretim yok | 0,07 sn (sonra önbellek) |
| `GET /rapor/stok/tanimlar` | Grup, marka, kategori, depo, fiyat grubu listeleri | önbellek |
| `GET /rapor/stok` | Süzgeçler çalışıyor; `ara` kod/ad/barkod | 0,17 sn (`ara` ile 0,6 sn) |
| `GET /rapor/stok/miktar` | Depo kırılımı | 0,15 sn |
| `GET /rapor/stok/{id}` | Barkod, fiyat, varyant, depo; maliyet yalnız yetkiliye | 0,11 sn |
| `GET /rapor/stok/barkod/{barkod}` | | |
| `GET /rapor/stok/fiyat?grup=` | Alış fiyatı grubu maliyet yetkisi istiyor (403 denendi) | 0,12 sn |
| `GET /rapor/stok/{id}/hareketler` | Devreden + yürüyen bakiye | 0,06 sn |
| `GET /rapor/stok/satis` | Doğrudan SQL ile aynı sonuç (stok 88014: 6.152 adet, 915.369 TL; aylık dağılım aynı). `kirilim` = ay, gun, stok, grup, marka, kategori, depo, sube | 0,08–0,17 sn |
| `GET /rapor/stok/degisenler` | İlk çağrı 35.699 kart + 40 silinen; ikinci çağrı boş | 0,11 sn |

Yetki denemesi: `GenelRaporlar` kapalı kullanıcıya satış raporu 403; `MaliyetIzleme` kapalı kullanıcıya alış fiyatı listesi 403.

Uygulanan yetki kuralları (varsayılan; [yetki.md](yetki.md)):

- Aynı yetki kodu için birden çok satır varsa hepsi izinli olmalı; satır yoksa kapalı.
- Maliyet: `MaliyetIzleme` + `KULLANICI.MALIYETGIZLE`. `StokMaliyetiIzleme` firma 21'de hiç tanımlı değil, kullanılmıyor.
- Depo/şube: kullanıcının satırı yoksa hepsi açık; satırı varsa yalnız izinliler.

### Doğrulama: Verim'in kendi hesabıyla karşılaştırma (2026-11-19)

API'nin döndürdüğü sayılar, Verim masaüstünün kullandığı veritabanı fonksiyonlarıyla karşılaştırıldı (yalnız SELECT; `Verim_21`, 18 Kasım).

| Kontrol | Karşılaştırılan | Sonuç |
|---|---|---|
| Depo bazlı miktar | `GET /rapor/stok/miktar` ↔ `FN$DepolarinStokMevcudu`, **bütün 35.699 stok** | Fark yok |
| Hareket bakiyesi | `/hareketler` son bakiye ↔ mevcut, 200 rastgele stok | Fark yok |
| Fiyat | Kart fiyatları ↔ `FN$YeniFiyatGetir`, 300 stok, 1.846 fiyat | İlk denemede fark: API fiyatı boş/0 olan satırları da gösteriyordu (18.759 satır; Verim bunları fiyat saymaz, boş olanlar indirim/zam kuralı). **Düzeltildi**, şimdi fark yok |
| Satış toplamı | `/satis` ↔ doğrudan SQL | Birebir (122.068 adet, 78.641.281,03 TL). Hizmet satırları dahil edilince fark 0,84 milyon TL; bunlar stok satışı değil |
| Satır ↔ fatura başlığı | Satır `SatirEderiTL` toplamı ↔ `FATURA.ARATOPLAM` | 73.386 faturanın 72.561'i aynı; 825'te toplam 11.662 TL fark (on binde 1,5; 483'ü kuruş). Bilinen fark: stok bazlı rapor satırdan hesaplanır |
| Açık sipariş | API (`SIPARISDT`) ↔ pazar yeri (`FN$VaryantToplamlari`, `ALTSTOKSIPARIS`) | Aynı durum süzgeci; şu an varyantlı açık sipariş yok (açık: 19 satır, 30 adet) |

Bu karşılaştırmada düzeltilenler:

1. `?durum=` boş gönderilince 400 dönüyordu; artık "hepsi" demek.
2. Fiyat listesi ve kart fiyatlarında boş/0 fiyatlı satırlar artık yok (Verim kuralı).
3. Satır tutarı boşsa yedek formül `KDVSIZTOPLAM` (iskonto öncesi) idi; `KDVSIZTOPLAM − INDTL` yapıldı.

Denenmeyenler:

- Gerçek parolayla giriş. Müşterinin parolaları kullanılmadı; test için yalnız geliştirmede çalışan parolasız token kullanıldı. Hatalı girişte 401 ve 10 denemeden sonra 429 denendi.
- SQL hatası (500) yolu.
- SQL Server 2014 (test sunucusu) üzerinde çalışma: bu bilgisayarda test sunucusunun parolası yok.

### Maliyet ve kâr (2026-11-20)

Proje sahibinin isteği: "alışına göre ortalama, FIFO, LIFO maliyetini yaz; şu anki satış fiyatını yaz; aradaki kârı göster". Uç: `GET /rapor/stok/{id}/maliyet` (`StokIzleme` + maliyet yetkisi; yetkisiz kullanıcı 403, denendi). Ekran: stok kartı → **Maliyet ve kâr** sekmesi.

**Kurallar (varsayılan kararlar):**

| Konu | Kural |
|---|---|
| Kapsam | Oturumdaki firma veritabanı (bir mali yıl), bütün depolar. Maliyet şirket düzeyindedir. Depo transferi ve iptal faturalar hariç. |
| Sıra | Tarih; aynı gün önce girişler, sonra çıkışlar; fatura önce, fiş sonra; satır numarası. |
| Giriş maliyeti | Alış (`FT_Alis`, `FT_AlisIK`, `FT_Mustahsil`, `IR_Alis`): `SatirEderiTL / GIRENMIKTAR` (KDV hariç, iskontolu, TL, ana birim). Stok fişi (devir, üretim girişi, sayım fazlası, sair giriş): `BIRIMMALIYET`, yoksa `TOPLAMMALIYET / GIRENMIKTAR`. |
| Maliyeti olmayan giriş | Satış iadesi ve maliyetsiz sayım fazlası: o anki ağırlıklı ortalama. Maliyetsiz devir (stok sıfırken): yılın ilk bilinen giriş maliyeti → kart `ALISFIYATI` → alış fiyat listesi. Bunlar **tahmini** işaretlenir. |
| Çıkış | Bütün çıkışlar (satış, üretim çıkışı, sayım eksiği, alış iadesi) partileri tüketir. Alış iadesi de FIFO/LIFO'da sıradaki partiden düşer (yaklaşık). |
| Eksi stok | Parti yokken çıkış "açık" kalır; sonraki giriş önce açığı kapatır. Açık kalan çıkışların FIFO/LIFO maliyeti ortalamayla alınır. |
| Yöntemler | Hareketli ağırlıklı ortalama; FIFO; LIFO; son alış (alış yoksa son üretim girişi). |
| "Sıradaki" maliyet | Kâr hesabında kullanılan birim maliyet: FIFO en eski kalan parti, LIFO en yeni kalan parti, ortalama, son alış. |
| Satış fiyatı | `FIYAT` satış grupları (`FiyatTurKodu = 'Satis_Fiyati'`), TL, ana birimde olanlar. KDV dahil listeler kartın `KDV` oranıyla KDV hariçe çevrilir. Ek olarak bu yıl gerçekleşen ortalama satış fiyatı (satış − iade, KDV hariç) ve son satış fiyatı. |
| Kâr | Birim kâr = KDV hariç fiyat − sıradaki maliyet. Marj = kâr ÷ fiyat; kâr oranı = kâr ÷ maliyet. Dönem brüt kârı = satış tutarı − satılan malın maliyeti (her yöntemle). |

**Doğrulama:** Her firmada en çok alışı olan 40 stok; FIFO stok değeri, ağırlıklı ortalama, kalan miktar ve tahmini miktar ayrı yazılmış bir Python hesabıyla karşılaştırıldı: tıpış 40/40, Brango 40/40, Elitra 40/40.

**Verim'in kendi alanları:**

- `STOKKART.ORTMALIYET`: hareketli ortalama değil, dönem alışlarının ortalaması (`DovizToplamMaliyet / AlisMiktari`). Brango'da bizim ortalamayla 40/40 aynı; tıpış'ta medyan %9, Elitra'da %4,5 farklı. Ekranda "Verim'in alış ortalaması" diye karşılaştırma için gösterilir.
- `STOKKART.DVRMALIYETI` (devir maliyeti): üç firmada da hiç dolu değil.
- `STOKKART.FIFOMALIYETI`: tıpış'ta bizim FIFO ile aynı çıkan örnekler var; Elitra'da eski ve tutarsız (ör. 0,04 karşı 1,90). Kullanılmadı.

**Bilinen sınırlar:**

- **Devir maliyeti:** tıpış'ta devir satırlarının yalnız %13'ünde, Elitra'da hiçbirinde maliyet yok. Devir partileri tahminidir. Önceki yılın veritabanı aynı sunucudaysa oradan kapanış maliyeti alınabilir (yapılmadı).
- **Brango:** Kapılar stoğa girilmeden satılıyor (üretim girişi 1.477 emrin 6'sında). Satışların yarısından fazlası stoksuzsa ekran kâr rakamlarının güvenilir olmadığını kırmızı uyarıyla söyler.
- **Elitra hammaddeleri:** Üretim çıkışları alışlardan çok olduğu için birçok hammadde büyük eksidedir (ör. −70.489).
- Fiyat listesi ana birimde değilse (tıpış 1.826 satır) kâr hesabına girmez.

### Birim kontrolü (2026-11-20)

Proje sahibinin isteği: birim ya da çarpanı yanlış girilmiş satırları bulmak. Uç: `GET /rapor/stok/kontrol/birim?oran=5&stok=` (`StokIzleme` + maliyet yetkisi; yetkisiz 403 denendi). Ekran: Stok listesi → **Birim kontrolü** (`/stok/kontrol`). Stok kartının maliyet sekmesi de alış maliyetleri arasında 5 kattan fazla fark varsa uyarır.

| Kural | Tanım |
|---|---|
| Alış fiyatı sapması | Aynı stokun bu yılki alış birim maliyetleri (`SatirEderiTL / GIRENMIKTAR`; ana birim, KDV hariç, iskontolu TL) arasında en düşük/en yüksek oranı eşiği (3, 5 ya da 10 kat; varsayılan 5) aşıyor. İptal hariç. Satır, kendisi dışındaki alışların ortancasından eşik kadar sapıyorsa "şüpheli" işaretlenir (iki alışlı stokta ikisi de). |
| Çarpanı eksik satır | Fatura satırının birimi (`BIRIMI`) stokun ana biriminden (`BIRIMA`) farklı ama `REFCARP = 1`: miktar ana birime çevrilmemiş. Bütün fatura türleri; boş birimler ve büyük/küçük harf farkı sayılmaz. |

**Sonuç (bu yıl, 5 kat):**

| Firma | Alış fiyatı sapan stok | Çarpanı eksik satır |
|---|---|---|
| tıpış | 22 / 4.953 | 1 |
| Brango | 25 / 1.102 | 0 |
| Elitra | 32 / 769 | 40 (12 stok) |

Sayılar doğrudan SQL ile karşılaştırıldı, aynı.

Örnekler (Elitra):

- Bir üründe aynı tedarikçiden iki alış: $6,875 ve $0,001. İkincisi neredeyse sıfır fiyatlı.
- Birimi KOLİ olan bir üründe iki alış: koli başına ₺38,50 ve ₺1.650. Biri büyük olasılıkla adet fiyatı.
- `S-000065 "diğer"`: 175 alışlı toplama kartı, fiyatlar doğal olarak çok farklı. Kontrol bunu da listeler.

Belge birim fiyatı dövizli faturada belge dövizindedir; karşılaştırma TL ana birim maliyetiyle yapılır.

## 4. ERP düzeninde stok ekstresi (2026-12-15)

Proje sahibinin ERP'deki "Stok Extresi" çıktısı örnek alındı. Parametre penceresi de ERP'deki "Stok Ekstresi" penceresine göre düzenlendi (2026-12-19): Stok Kodu ve Stok Adı (yazarak arayıp başka stok seçilebilir), Depo No ve Depo Adı (birlikte değişir, "-" = bütün depolar), İlk Tarih (yıl başı), Son Tarih (yıl sonu), Tamam / İptal.

**API:** `GET /rapor/stok/{id}/ekstre?bas&bit&depo` (yetki `StokHareketleriIzleme`; `bit` hariç). Döner: `kod`, `ad`, `devreden` (önceki mal mevcudu), `satirlar[]` (`kaynak`, `satirId`, `belgeId`, `tarih`, `islem`, `belgeNo`, `hesapAdi`, `depoId`, `birim`, `giren`, `cikan`, `alis`, `birimFiyat`, `tutar`, `paraBirimi`, `mevcut`, `birimMaliyet`, `envanterTutari`), `toplamlar[]` (para birimine göre giren, alış tutarı, çıkan, satış tutarı; bütün aralığın), `kesildi` (5.000 satır sınırı; ilk 5.000 satır döner).

**Ekran:** stok listesinde sağ tık → "Stok Extresi" (stok kartı Hareketler sekmesinde de düğme var) → `/stok/{id}/ekstre`. Sütunlar ERP'deki gibi: İşlem Tarihi, Hesap Adı, İşlem Türü, Depo No, Birimi, Giren Miktar, Alış Birim Fiyatı, Alış Tutarı, Çıkan Miktar, Satış Birim Fiyatı, Satış Tutarı, Para Birimi, Mal Mevcudu; ilk satır "ilk tarih − 1 gün" ve önceki mal mevcudu, sonda Genel Toplamlar.

**Kurallar**

- Kaynak Verim `FN$StokHareketleri` ile aynı: `FATURADT` + `STOKFISIDT` satırları, iptal dahil (fonksiyon süzmez).
- İşlem Türü = `VerimSQL.ISLEMKODU.Aciklama` (fonksiyonun `ISLEMTIPI`'si). Hesap Adı = `CARIKART.HESAPADI`, yoksa satırdaki `CARIADI`.
- Fiyat `BIRIMFIYAT`, tutar `TOPLAM` (satırın dövizinde, KDV hariç, iskonto öncesi). Mal mevcudu `GIRENMIKTAR − CIKANMIKTAR`'ın yürüyen toplamı. Depo süzgeci ve kullanıcının depo yetkisi önceki mevcuda da uygulanır.

**Varsayılan kararlar (1 onaylandı, diğerleri proje sahibi onayı bekliyor)**

1. **Onaylandı (proje sahibi, 2026-12-19):** sıra tarihe göre; aynı günde kaynak (fatura önce), sonra satır no. ERP örneğinde satırlar tarih sırasında değil (muhtemelen kayıt sırası); bilinçli fark.
2. Giren satır alış sütunlarına, çıkan satır satış sütunlarına yazılır. Miktarı 0 olan satır işlem koduna göre: alış, satış iadesi, giriş, müstahsil, devir → alış; diğerleri → satış.
3. Birim maliyet ve envanter tutarı ekranda gizli. Satırdaki `BIRIMMALIYET` (Verim'in yazdığı) satıştan satışa tutarsız sıçrıyor (ör. tıpış'ta aynı stokta 344, 464, 361, 0); ERP örneğinde iki sütun da 0. API maliyet yetkisiyle `BIRIMMALIYET` ve `mevcut × BIRIMMALIYET` döndürür, doğrulanmadı.
4. Toplamlar para birimine göre ayrı satır (ERP tek satırda topluyor; döviz karışınca anlamsız olmasın diye).
5. Birimi satırın birimi (`BIRIMI`), miktar ise ana birimdeki `GIRENMIKTAR`/`CIKANMIKTAR`. Satır birimi ana birimden farklıysa ikisi uyuşmayabilir.

**Doğrulama (2026-12-15):** API, ERP'nin kendi `FN$StokHareketleri` fonksiyonuyla satır satır karşılaştırıldı (önceki mevcut, satır sırası ve sayısı, işlem türü, giren/çıkan, fiyat, tutar, para birimi, birim, depo, hesap adı, yürüyen mevcut, taraf, para birimine göre toplamlar, depo süzgeci). Aralık 01.03.2026–01.10.2026, her müşteride en çok hareketli 20 + rastgele 20 stok.

| Müşteri | Stok | Hata | Karşılaştırılan satır | Not |
|---|---|---|---|---|
| Tıpış (Verim_21) | 40 | 0 | 17.161 | |
| Brango (brango_Verim_34) | 40 | 0 | 1.988 | |
| Elitra (elitra_Verim_25) | 40 | 0 | 51.743 | 9 hammadde 5.000 satır sınırını aştı (üretim çıkışı); karşılaştırmaya alınmadı |

Pencere denemesi (2026-12-19, tıpış): adla aranıp başka stok seçildi, depo 1 ile bütün yıl; 31 satır, giren 32, çıkan 31, `FN$StokHareketleri` ile aynı.

Denenmedi: yetkisiz kullanıcıyla 403.

## Yapılacaklar

- [x] Veri kontrolü (2026-11-19)
- [x] Ana taslak: ortak yapı, varsayılan kararlar, uç noktalar (2026-11-19)
- [ ] Soruların cevapları (öğrenildikçe; §2.1)
- [x] Proje sahibinin onayı (2026-11-19)
- [x] Kod: 11 uç nokta, yerel Verim_21'de denendi (2026-11-19) → [§3](#3-kod-durumu)
- [x] Doğrulama: Verim'in kendi fonksiyonlarıyla (2026-11-19) → §3
- [ ] Ekran üzerinden masaüstü raporlarıyla göz kontrolü (proje sahibi)
- [x] Web rapor ekranı, ilk sürüm (2026-11-19)
