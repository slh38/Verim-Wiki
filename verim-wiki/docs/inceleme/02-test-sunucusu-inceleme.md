# 02 — Test Sunucusu İncelemesi (Mezbaha + Çok Kullanıcılı Data)

> Tarih: 2026-11-16 · Sunucu: `192.168.1.171,555` (`DESKTOP-EBK1BS8\SQLEXPRESS`)
> Durum: **Sadece okuma sorguları** çalıştırıldı, hiçbir veri değiştirilmedi. Kullanıcı parolaları okunmadı.

## 1. Sunucu

| Öğe | Değer |
|---|---|
| Sürüm | SQL Server **2014** (12.0.6024) **Express** |
| Collation | `Turkish_CI_AS` |
| Veritabanları | `VerimSQL`, `Verim_1` (1 GB), `Verim_2` (2 GB), `Verim_3` (1 GB), `Verim_8` (66 MB) |
| Not | Express sürümünde DB başına **10 GB** sınırı var. API'nin hedef alt sınırı SQL 2014 olmalı: `STRING_AGG`, `STRING_SPLIT`, `OPENJSON`, `JSON_VALUE` yok (2016+). |

## 2. Firma → Veritabanı Eşlemesi (düzeltme)

| `FIRMA.Firma_ID` | Ünvan | LISTNO | DB | Entegratör |
|---|---|---|---|---|
| 1 | SÜSLER TEST | 1 | `Verim_1` | uyumsoft |
| 2 | Test Firma 2 | 1 | `Verim_2` | — |
| 3 | MEZBAHA | 1 | `Verim_3` | uyumsoft |
| 4–7 | (boş kayıtlar) | — | yok | — |
| 8 | TURKA | — | `Verim_8` | — |

⚠️ **DB adı `Verim_<Firma_ID>`'den geliyor, `LISTNO`'dan değil.** Üç firmanın da LISTNO'su 1. ([00](00-sql-ilk-inceleme.md) dokümanındaki varsayım düzeltildi.) `FIRMA.DatabaseName` alanında DB adı değil, makine adı tutuluyor.

## 3. Şema Karşılaştırması

| Nesne | Verim_3 (mezbaha) | Verim_1 (test) | Verim_21 (e-tic.) | Verim_1-altın (restoran) |
|---|---|---|---|---|
| Tablo | 491 | 502 | 490 | 508 |
| Trigger | 219 | 220 | 219 | 218 |
| SP | 187 | 193 | 187 | 191 |
| View | 131 | 133 | 133 | 134 |
| FK | 41 | 41 | 41 | 41 |

- **Tüm müşterilerde şema aynı.** Verim_3, Verim_21 ile tablo bazında birebir aynı (sadece `Perkon_FiyatGor*` view'ları eksik).
- Verim_1 (test) ekstra: `SP$AltStokToplamlariniHesapla*`, `SP$FaturaStokToplamlari`, `SP$StokFisiStokToplamlari`, `TGR_FaturaDT_InsteadOf_Update`, `View_BasitFiyatli*StokListesi`, tablo `VIEWPROCGUNCEL`. Bunlar **daha yeni bir Verim sürümünün** izleri.
- Verim_3'teki tüm trigger'ların `modify_date` değeri **13.11.2026 08:52**. Verim güncellemesi trigger'ları toplu olarak drop/create ediyor.
- ➡️ **Şema sürümü müşteriden müşteriye kayıyor.** API, açılışta hedef DB'nin şema sürümünü/yeteneklerini kontrol etmeli (feature detection).

## 4. Çok Kullanıcılı Yapı (VerimSQL)

**16 kullanıcı**: `master`, `1`, `mezbaha`, `TABLET`, `GARSON1/2`, şef/personel adları, `BAYİ`, `BAYİ_AHMET`.

| Tablo | Kolonlar | Anlam |
|---|---|---|
| `KULLANICI` | `Kullanici_ID, KULLANICI, PAROLA, PAROLA2, Depolar_FID, KASANO, MALIYETGIZLE, FIYATDEGISTIRME, RAPORLAR, ONAYLAMA, CARIKODU, Dil_FID…` | Kullanıcı + kısa yetki bayrakları |
| `YETKISABLONU` | `YetkiSirasi, YetkiKodu, YetkiGrubu, DisplayKodu` | **898 yetki kodu, 161 grup** (hiyerarşik: `08.02.10.01`) |
| `KULLANICIYETKI` | `Kullanici_FID, KullaniciGrubu_FID, Firma_FID, YetkiKodu, Yetki` | Kullanıcı × firma × yetki kodu (kullanıcı başına ~1.260–3.262 satır) |
| `FIRMAYETKISI` | `Kullanici_FID, Firma_FID, Yetkisi` | Hangi firmaya girebilir |
| `DEPOYETKISI` | `Kullanici_FID, Firma_FID, Depolar_FID, Yetkisi` | Depo kısıtı |
| `SUBEYETKI` | `Kullanici_FID, Firma_FID, Sube_FID, Yetkisi` | Şube kısıtı |

Örnek profiller: `master` 3 firma + 25 depo; `BAYİ` 1 firma + 14 depo; `BAYİ_AHMET` **0 yetki** (yetkisiz/pasif); garsonlar ~1.260 yetki, depo kısıtı yok.

🔐 Tüm `PAROLA` değerleri 1–20 karakter arası. **Düz metin ya da zayıf şifreleme olma ihtimali yüksek** (değerlere bakılmadı). Yeni API Verim parolasını doğrulayacaksa, mevcut şifreleme yöntemi (masaüstü uygulamadaki) öğrenilmeli. Mevcut `__ParoladanFirmaVeKullaniciIDGetir` SP'si bu iş için aday.

**Firma DB içindeki kullanıcı izleri:**
- `TABLODEGKISI` — kaydı kim ekledi/değiştirdi/onayladı/aktardı/e-belge gönderdi (`EK_KULLANICI_ID`, `DE_KULLANICI_ID`, `ONAYLAYAN`, `AktaranKullanici_FID`, `EBelgeGonderenKullanici_FID`). `DOSYAADI` değerlerinde sonda boşluk var (`'CARIKART '`) → `RTRIM` gerekli.
- `__KULLANILIYOR` — **kayıt kilitleme** (`KullananKullanici_FID, KullanilanTablo, IslemKart_FID, GirisZamani, CikisZamani, Aktif`). Masaüstü uygulama bir belgeyi açınca kilit koyuyor. **API yazma işlemlerinde bu kilide uymalı**, yoksa masaüstüyle çakışır.
- `__SQLLOG`, `__SQLHATALARI`, `*_DEL`, `*_UPT` gölge tablolar.

**Sonuç:** Yeni API'nin yetki modeli = JWT (tenant + Kullanici_ID) → VerimSQL yetki tabloları (firma/depo/şube/yetki kodu). İzin kontrolü `YetkiKodu` bazında yapılabilir. Mevcut GeraPOSWeb'de bu katman yok.

## 5. Verim_1 — Çok Kullanıcılı Test Datası

- Fatura 38 (29 satış, 5 alış, 2+2 iade; 14.09–14.11.2026). Hareketlerin çoğunu `master` yapmış; `BAYİ` sipariş, `1` üretim girmiş.
- Kullanılan özellikler: sipariş + **ürün toplama onayı** (`__URUNTOPLAMAONAY*` 27,8k), sevkiyat planlama, koli, teminat, POS planı, muhasebe hareketi, WooCommerce stok.
- **Veri bütünlüğü sorunları:**
  - `POSTAHSILDT` 132.920 satır, ama `POSTAHSIL` (başlık) **0 satır** → yetim detaylar.
  - `CEKKART_UPT` 491.900 satır (CEKKART'ta neredeyse kayıt yok) → gölge tablo şişmesi.
- `__KULLANILIYOR`'da `SevkiyatPlanlama` için 92 kilit kaydı, hepsi kapanmış.

## 6. Verim_3 — Mezbaha Test Datası

**Kartlar:** Stoklar kg bazlı: `DANA, DÜVE, İNEK, MANDA, KUZU, KEÇİ` (canlı), `KARKAS DANA`, `DERİ BÜYÜKBAŞ`, `SAKATAT TAKIM BÜYÜKBAŞ`, `CİĞER…` (ürünler). 421 cari (çoğu üretici/çiftçi).

**İş akışı (`__Hayvan_*` SP'lerinin bağımlılıklarından çıkarıldı):**

```
1. Ön liste          __Hayvan_Onliste_HayvanSiparisYaz / ...DetayYaz      → SIPARIS / SIPARISDT  (CARIKART, STOKKART)
2. Alış belgesi      __Hayvan_Onliste_HayvanFaturaYaz / ...DetayYaz       → FATURA (Müstahsil Makbuzu / Alış) / FATURADT
                     (seri no: SP$GetLastSeriNo)                            + MUSTAHSIL (stopaj, SSDF, Bağkur, borsa kesintileri)
3. Kesim / üretim    __Hayvan_BuyukBas/StokFisiGiris|CikisYaz, ...DtYaz    → STOKFISI "Üretim Çıkış" (canlı hayvan)
                     __URETIMRCT / __URETIMRCTDT (reçete)                    → STOKFISI "Üretim Giriş" (karkas, deri, sakatat)
4. Küçükbaş          __Hayvan_Kucukbas_DetaylariGuncelle / _StokDegistir
5. Satış             FATURA "Satış Faturası"
```

GeraPOSWeb'deki `HayvanController` bu SP'leri çağırıyor. Mezbaha API'si için hazır bir giriş noktası seti var.

**Veri:** FATURA 14 (3 müstahsil makbuzu, 1 alış, 10 satış), STOKFISI 23 (7 üretim giriş, 7 üretim çıkış).
⚠️ `MUSTAHSIL` tablosunda 2.230 satır var, **2.228'inin FATURA'da karşılığı yok** (yetim kayıt; FK olmadığı için silinen faturaların kesinti satırları kalmış).

## 7. Yeni Bulguların API Tasarımına Etkisi

1. **Tenant çözümleme:** `Firma_ID → Verim_<Firma_ID>` ve aynı sunucudaki `VerimSQL`. Kural müşteri bazında doğrulanmalı; gerekirse override tablosu tutulmalı.
2. **Yetki:** VerimSQL yetki tabloları kaynak alınmalı. JWT'de `tenant`, `firmaId`, `kullaniciId` olmalı, izinler cache'lenmeli.
3. **Kilit:** Yazma uçları `__KULLANILIYOR`'u kontrol etmeli ve yazmalı.
4. **Audit:** API, yaptığı her yazmayı `TABLODEGKISI`'ne masaüstüyle aynı biçimde (kullanıcı ID/adı) yazmalı ki ERP'de "kim yaptı" görünsün.
5. **Uyumluluk:** SQL 2014 Express → T-SQL 2014 alt kümesi, büyük raporlarda sayfalama ve zaman aşımı.
6. **Şema sürümü kontrolü:** SP/kolon var mı kontrolü (ör. `TGR_FaturaDT_InsteadOf_Update` yeni sürümde var).
7. **Veri kalitesi:** Raporlar yetim kayıtlara karşı her zaman başlıktan detaya `INNER JOIN` ile yazılmalı. İleride bir "veri sağlık raporu" ucu da düşünülebilir.

## 8. Verim_2 — Restoran Test Datası

| Öğe | Değer |
|---|---|
| Firma | `Firma_ID 2` "Test Firma 2" |
| Nesneler | 507 tablo, **228 trigger** (en fazla), 191 SP, 134 view; 63 tablo dolu |
| Fiziksel dosya | Mantıksal dosya adları **`Verim_3` / `Verim_3_log`** → başka bir DB'nin yedeğinden restore edilmiş |
| Fatura | 15.527 adet, hepsi "Satış Faturası", TL, 12.12.2025 → 08.06.2026; **e-fatura alanları boş** |
| Profil | Restoran: `__MASALAR` (60), `__SEPET_DEL` (65k), `__FATURASTOKDETAYI`, `__YAZDIRMAAYARLARI`, `__KULLANICIKATEGORI`, `__HUGINBANKALISTESI`, ürünler çorba/şiş vb. |
| Kullanıcı izi | `TABLODEGKISI`'de 111k değişikliğin neredeyse tamamı **`KASA`** kullanıcısında; ayrıca `GARSON`, `1` |
| GeraPOSWeb izi | `__EFMigrationsHistory` (altıntabak ile aynı 3 migration), `__AspNetUsers` (1), `__APILogs` |

**Diğerlerinde olmayan nesneler** (daha yeni bir Verim sürümü):
- Trigger'lar: `__FIYAT_Insert/Update/Delete_fiyatModuluicin`, `TGR_Ozellist_InsteadOf_Update`, `TGR_TAKIMURUN_After_Insert&Update`, `TGR_ALTSTOKSIPARIS_InsteadOf_Update`
- GittiGidiyor: `__GG_STOKKART_INSERT/UPDATE`, view `__GG`
- Inline fonksiyon `StokHareketleri`

## 9. Verim_8 — Üretim / Toptan Ticaret Datası (e-Belge açısından en zengini)

| Öğe | Değer |
|---|---|
| Firma | `Firma_ID 8` "TURKA" |
| Nesneler | 493 tablo, 221 trigger, **194 SP**, 133 view; **101 tablo dolu** (test DB'leri içinde en geniş kullanım) |
| Fatura | 3.521 adet, 02.01.2024 → 19.05.2026 |
| Ürünler | Karton/metal köşebent, ebatlı ürünler (`STOKBOYUT` 241), birimler Adet/Kg/Mt |
| Kullanıcılar | `ayse` (3.440), `SELMA` (1.696), `FATİH` (1.219), `master` → gerçek çok kullanıcılı kullanım |

**Fatura tipleri:**

| ISLEMTIPI | Adet |
|---|---|
| Satış Faturası | 2.280 |
| Alış Faturası | 1.118 |
| İhraç Kayıtlı Satış Fatur(ası) | 110 |
| Alış İade Faturası | 10 |
| Satış İade Faturası | 3 |

**e-Belge senaryoları** (`EFaturaTipi` / `EFaturaSenaryo`): SATIS/EFATURA 2.137 · IHRACKAYITLI/EFATURA 112 · SATIS/EARSIV 61 · ISTISNA/EFATURA 21 · IADE/EFATURA 8 · boş 1.180 (alışlar).
➡️ **e-Fatura entegrasyonu için en iyi test verisi bu.** İhraç kayıtlı, istisna, e-arşiv ve iade senaryolarının hepsi var. Dövizli fatura (`$`, 3 adet) da var.

**Diğer kullanılan modüller:** Çek/senet (`CEKKART` 1.397, `CEKBORDRO` 278), teklif/sipariş (`SIPARIS`: 296 verilen teklif, 24 verilen sipariş, 3 alınan), irsaliye, sevkiyat barkod, depo talep, belge notu, belge kuru (döviz), muhasebe hareketi.

**Ek nesne:** `SP$IrsaliyeStokToplamlari`, `TGR_ALTSTOKSIPARIS_InsteadOf_Update`.

## 10. Verim_2 ve Verim_8'den Çıkan Ek Bulgular

1. **Enum metin kesilmesi:** `ISLEMTIPI` değeri `'İhraç Kayıtlı Satış Fatur'` olarak kesilmiş (kolon `varchar(25)`). API'nin belge tipi eşlemesi tam metne değil, **kesilmiş gerçek değerlere** (ya da `ISLEMKODU` gibi kodlara) dayanmalı. Tüm `ISLEMTIPI` değerlerinin ortak bir sözlüğü çıkarılmalı.
2. **Kullanıcı adları VerimSQL ile tutarsız:** `KASA`, `ayse`, `SELMA`, `FATİH` test sunucusundaki `VerimSQL.KULLANICI` tablosunda yok. Bu DB'ler başka ortamlardan taşınmış ve `TABLODEGKISI` kullanıcı adını ID ile birlikte **metin olarak** saklıyor. Raporlarda kullanıcı bilgisi ID'den değil, kayıttaki addan okunmalı.
3. **AUTO_CLOSE açık** (`Verim_2`, `Verim_8`; diğerlerinde de olabilir): Her bağlantıda DB yeniden açılıyor, API performansını düşürür. Müşteri kurulum kontrol listesine eklenmeli.
4. **Trigger sayısı 218–228 arası değişiyor:** Sürüm farkı somut olarak kanıtlandı. API'nin "şema yetenek" kontrolü şart.
5. **GeraPOSWeb kurulumu** (EF migration + AspNet tabloları) restoran DB'lerinde (altıntabak, Verim_2) ortak bir iz.

## 11. Test Sunucusu Özeti

| DB | Firma | Sektör profili | Dönem | Kullanım amacı (öneri) |
|---|---|---|---|---|
| `Verim_1` | SÜSLER TEST | Sipariş / sevkiyat / ürün toplama, çok kullanıcılı | 09–11.2026 | Yetki, kilit ve sevkiyat testleri |
| `Verim_2` | Test Firma 2 | Restoran (masa, sepet, kasa) | 12.2025–06.2026 | POS / restoran API testleri |
| `Verim_3` | MEZBAHA | Mezbaha (hayvan, müstahsil, kesim) | 2025–2026 | Mezbaha akışı testleri |
| `Verim_8` | TURKA | Üretim / toptan, çok kullanıcılı | 2024–2026 | e-Fatura / e-Arşiv / ihracat, çek-senet, teklif testleri |

## 12. İncelenmeyenler

- SP gövdeleri tek tek okunmadı (sadece bağımlılıklar çıkarıldı). Modül bazlı detay aşamasında okunacak.
