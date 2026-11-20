# Üretim v2: ek veritabanı (tasarım)

!!! warning "Durum: ilk taslak; yön değişti, karar rakip araştırmasından sonra (2026-11-20)"
    Bu sayfanın aşağıdaki ilk taslağı mevcut 🟧 `__` prosedürlerini transaction içinde kullanmayı öneriyordu. Proje sahibi 🟧 `__` nesnelerini mümkünse hiç kullanmadan **kendi veritabanı ve kendi API'si** ile devam etmek istiyor (bkz. "Proje sahibinin kararları"). Taslağın Faz 1'i bu yöne göre yeniden ele alınacak. Kod yazılmadı, hiçbir veritabanına yazılmadı.

## Proje sahibinin kararları (2026-11-20)

**Yön:**

- Kendimize ait bir veritabanı ve kendi API'miz ile devam edilecek. 🟧 `__` nesneleri mümkünse kullanılmayacak; eski yazılımcıların hantal yapısının yerine geçecek.
- Aynı API ve veritabanıyla **mobil, masaüstü ve web aynı anda** çalışacak.
- Gerekirse ileride Verim'e bağımlılık da kalkacak.
- Sıra:
    1. Rakip araştırması.
    2. Ek veritabanı kararı.
    3. Backend'in ayrıntılı konuşulup kurulması.
    4. React arayüzü.

**Mevcut yapı:**

- Üretim bugün kendi **DevExpress Joker üretim yazılımı**ndan giriliyor.
- Veritabanındaki `__` ile başlayan bütün tablo, view ve prosedürler bu yapıya ait. Joker bunlara ek olarak Verim'in verisini de kullanıyor.

**İlk taslağın açık sorularına cevaplar:**

| # | Soru | Cevap |
|---|---|---|
| 1 | Üretim nereden giriliyor? | Kendi DevExpress Joker üretim yazılımından |
| 2 | Operatör gerekli mi? | Şimdilik gerekli değil |
| 3 | Açık emirler yeni yıla aktarılıyor mu? | Evet, aktarılıyor |
| 4 | Yedekleme | Müşteriler en az günde bir yedek alıyor; ya da sizin 4 saatte bir yedekleyen sisteminiz kullanılıyor |
| 5 | Sunucuya ek veritabanı konabilir mi? | Evet, istediğimiz gibi |
| 6 | Yazma test kopyası | Test için onay verildi |

## İlk taslak

Kanıtlar: SQL tanımları, katalog, `elitra_Verim_25` / `brango_Verim_34` salt okuma sorguları, GeraPOSWeb kaynak kodu.

## Amaç

Üretimin **takibi** (okutma, operatör, gerçek zaman, fire, istasyon, planlama) bizim veritabanımızda yapılır. Üretimin **sonucu** (mamul girişi, hammadde çıkışı) Verim'e, Verim'in beklediği biçimde ve tek transaction içinde yazılır.

Bugünkü yapı, [Üretim akışı](../akislar/uretim.md) → "Bilinen sorunlar":

- Yarım kalan stok: transaction yok.
- `READPAST` ile atlanan güncellemeler.
- Yetim okutmalar.
- Stok fişinde gerçek üretim tarihi yok.
- Fire ve operatör kaydı yok. `__URETIMASAMA.OPERATOR` Elitra'da 31.138, Brango'da 1.518 satırın hiçbirinde dolu değil.

## Verim'e dokunan nokta: yazma sözleşmesi

Bugün bir bildirim şu iki yoldan Verim'e yazar:

| Yol | Kim | Ne yazar | Transaction |
|---|---|---|---|
| Aşama okutma | GeraPOSWeb `UretimRepository` (EF, doğrudan tablo) | `__URETIMASAMA` (sonraki aşama, `TARIH` = başlangıç, `Zaman` = bitiş) | EF tek `SaveChanges` |
| Stok bildirimi | `POST api/Uretims/UretimAsamaIlerlet` → `__UretimGirisCikisYapAltUretimli` → `__UretimGirisCikisYap` | Aşağıdaki tablo | **Yok** |

`__UretimGirisCikisYap`, bildirim başına sırasıyla:

1. Emrin giriş fişi yoksa `STOKFISI` açar:
    - `ISLEMKODU` = ST_UretimGiris.
    - Seri no: `SP$GetLastSeriNo`, `VerimSQL..BELGESERISI` kullanıcı serisi.
    - `TARIH` = emrin `URETIMTARIHI`.
    - Fiş no `__URETIM.GirisStokFisi_FID`'e yazılır (`READPAST` ile).
2. Mezbaha değilse reçete için `LOKASYON` + `LOKASYONDETAY` açar.
3. `STOKFISIDT` mamul giriş satırını yazar:
    - `OZELKOD` = Uretim_ID, `OZELKOD2` = parti, `OZELKOD3` = belge no.
    - `ISLEMTARIHI` = emir tarihi.
4. `__URETIMASAMA` satırını yazar (`ISLEMTIPI` = GCFIS).
5. `__URETIM.GERCEKLESENURT` değerini artırır (`READPAST`).
6. Çıkış fişi (ST_UretimCikis) için aynı adımları uygular. Her `__URETIMDT` satırı için `__UretimIcinCikisDTInsert` hammadde çıkış satırı yazar.

Satır eklenince şu trigger'lar çalışır. Biz bunları **atlamamalıyız**; atlamamanın tek güvenli yolu satırı Verim'in yazdığı gibi eklemektir:

| Trigger | Köken | Etkisi |
|---|---|---|
| `TGR_STOKFISIDT_After_Insert` | çekirdek | `STOKKART` giren/çıkan/maliyet, `URETIMDT` harcanan, depo talebi |
| `StokFisiDTAfterUpdate` / `AfterDelete` | çekirdek | `DEGISENSATIR` maliyet kuyruğu |
| `__STOKFISIDT_INSERT` | 🟧 | Üretim girişini sipariş üretimlerine dağıtır (`__SIPARISURETIM`, `__REZERVSTOK`, `SIPARISDT`); `STOKFISI.TARIH`'i satır tarihiyle ezer |
| `__URETIM_UPDATE` | 🟧 | Emir tamamlanınca bütün aşamaları `__URETIMBITTI`'ye yazar |
| `__STOKFISIDT_DELETE`, `__STOKFISI_DELETE` | 🟧 | Geri alma: satır silinince emir, okutma ve rezerv düzeltilir |

**Sonuç:** Verim'e yazma işi yeni baştan yazılmaz. İlk aşamada mevcut prosedür **bizim transaction'ımızın içinde** çağrılır (K3). Kendi yazma prosedürümüz ancak çıktısı birebir aynı olduğu kanıtlanınca devreye girer (Faz 2).

## Mimari

```mermaid
flowchart LR
  T[Tablet / el terminali<br>okutma ekranı] -->|HTTPS| API[Yeni API<br>/uretim komutları]
  API -->|tek transaction| EK[(VerimEk<br>okutma, fire, operatör,<br>istasyon, olay günlüğü)]
  API -->|aynı transaction| V[(Verim_&lt;Firma&gt;<br>__UretimGirisCikisYap<br>→ STOKFISI/DT + trigger'lar)]
  V -.okunur.-> R[Raporlar]
  EK -.okunur.-> R
  D[Verim masaüstü / GeraPOSWeb] --> V
```

- **Tek ek veritabanı, sunucu başına bir tane:** `VerimEk`. Satırlar `FirmaId` ve `VerimDb` taşır; yıl devrinde bölünmez. Müşterinin `Verim_*` veritabanlarıyla aynı SQL Server örneğinde durur.
- **Aynı örnekte iki veritabanı:** Tek transaction, dağıtık transaction (DTC) gerektirmez; raporlar iki veritabanını tek sorguda birleştirir (`VerimEk.uretim.Okutma` + `Verim_25.dbo.__URETIM`).
- **SQL 2014 Express uyumu:** Her veritabanının kendi 10 GB sınırı var. Sorgularda 2014 dışı fonksiyon kullanılmaz (Kesin kural 6).
- **Şema yönetimi bizde:** `ek.Surum` tablosu ve sıralı migration betikleri. Verim tablolarına kolon eklenmez; boş kolonlar başka amaçla kullanılmaz.

### Yıl devri

Elitra'nın 2026 veritabanında 2023 tarihli 1, 2025 tarihli 8 emir var; hepsi açık. Yani açık emirler yeni yıla taşınıyor ama sayıları az. Ek veritabanı emri `(VerimDb, Uretim_ID)` ile tanır. Taşınan emrin yeni yıldaki ID'si eskisine nasıl bağlanıyor, bilinmiyor (açık soru 3).

## Ek veritabanı: ilk şema (Faz 1)

| Tablo | Amaç | Önemli kolonlar |
|---|---|---|
| `ek.Surum` | Uygulanan migration'lar | Surum, Tarih |
| `ek.Firma` | Firma ve yıl → veritabanı eşlemesi, firma ayarları | FirmaId, Yil, VerimDb, StokBildirimi (evet/hayır), Aktif |
| `uretim.Istasyon` | Tablet ya da terminal | Ad, Aşama (Verim `__URETIMASAMAADI` ID'si), Depo |
| `uretim.Operator` | Okutmayı yapan kişi | Ad, Kart/barkod, Aktif (kişisel veri: yalnız ad) |
| `uretim.FireNedeni` | Sözlük | Kod, Ad |
| `uretim.Okutma` | **Her okutma, gerçek zamanıyla** | Id, IstekAnahtari (tekil), FirmaId, VerimDb, UretimId, AsamaId, Miktar, Miktar2, Miktar3, FireMiktar, FireNedeniId, OperatorId, IstasyonId, Baslangic, Bitis, Kullanici, Durum (islendi / hata / geri alindi), VerimAsamaId, VerimGirisFisId, Hata |
| `uretim.Olay` | Değişmez günlük (kim, ne, ne zaman, önce/sonra) | Id, Zaman, Tur, Kayit, Kullanici, Ayrinti |

- **`IstekAnahtari`:** Tablet bağlantıyı kaybedip aynı okutmayı yeniden gönderirse stok iki kez girmesin diye tekil anahtar. Tablet anahtarı üretir; ikinci istek ilk sonucu döner.
- **Fire:** Bugün Verim'de fire kaydı yok. Faz 1'de fire yalnız ek veritabanında tutulur ve rapora girer. Fireyi stoğa yansıtma (ST_Fire fişi) Faz 2 kararıdır.

## Bildirim komutu (Faz 1)

`POST /uretim/okutma` (yetki: GeraPOSWeb'in kullandığı aşama yetkisi `VerimSQL.__ASAMAYETKI` (Elitra 1.346, Brango 164 satır) + üretim yetkisi), tek SQL transaction:

```sql
SET XACT_ABORT ON;
BEGIN TRAN;
  -- 1. Aynı emre eşzamanlı bildirim olmasın
  EXEC sp_getapplock @Resource = 'uretim:<VerimDb>:<Uretim_ID>', @LockMode = 'Exclusive', @LockOwner = 'Transaction', @LockTimeout = 5000;
  -- 2. IstekAnahtari daha önce işlendiyse: sonucu dön, çık
  -- 3. Ön koşullar: emir var, silinmemiş, aşama emirde tanımlı, miktar > 0, gerçekleşen + miktar <= plan (aşım ayarla açılır)
  -- 4. GERCEKLESENURT önceki değeri okunur
  -- 5. Aşama okutması: GeraPOSWeb'in yazdığı __URETIMASAMA satırı
  -- 6. Stok bildirimi (firma ayarı açıksa): EXEC Verim_<F>.dbo.__UretimGirisCikisYapAltUretimli ...
  -- 7. Son koşul: GERCEKLESENURT tam olarak + miktar arttı mı? (READPAST atlamasını yakalar) değilse ROLLBACK + hata
  -- 8. VerimEk.uretim.Okutma + uretim.Olay satırları
COMMIT;
```

Böylece:

- **Yarım stok olmaz:** Herhangi bir hata hepsini geri alır.
- **Sessiz atlama olmaz:** `READPAST` atlaması son koşulda yakalanır.
- **Çift okutma olmaz:** `sp_getapplock` ve `IstekAnahtari` bunu engeller.
- **Gerçek zaman ve operatör kayıtlıdır:** Bunlar ek veritabanında tutulur. Stok fişindeki tarih Faz 1'de Verim'in bugünkü davranışıyla aynı kalır (emir tarihi).
- **Eski ekranlar değişmeden çalışır:** Verim masaüstü ve GeraPOSWeb aynı tabloları görür.

**Firma ayarı `StokBildirimi`:**

| Firma | Değer | Neden |
|---|---|---|
| Elitra | evet | Emirlerin %96'sında stok fişi var |
| Brango | hayır | Okutma yalnız aşama takibi; 1.477 emrin yalnız 6'sında stok girişi var |

## Fazlar

| Faz | Kapsam | Verim'e yazılan | Bitiş ölçütü |
|---|---|---|---|
| 0 ✅ | Raporlar (salt okuma) | — | [Üretim modülü](uretim.md), 62/62 |
| 1 | Okutma ekranı (tablet), operatör, istasyon, fire kaydı, gerçek zaman; transaction + kilit + tekil istek | Mevcut prosedürler ve GeraPOSWeb'in yazdığı satırlar, aynen | Test kopyasında 100 okutma: stok, rezerv, `__URETIMBITTI` GeraPOSWeb ile birebir aynı |
| 2 | Kendi yazma prosedürümüz (`VerimEk`'te): gerçek üretim tarihi, fire stok fişi, yetim temizliği yerine geri alma komutu | `STOKFISI/DT` ve `__URETIMASAMA`, Verim'in yazdığı kolonlarla | "Altın karşılaştırma": aynı girdiyle eski prosedür ve yeni prosedür, test kopyasında satır satır aynı (tarih hariç) |
| 3 | Planlama, kapasite, reçete ve emir yönetimi ek veritabanında; `__URETIM` yalnız ayna | Emir açma, reçete kopyası | Elitra'nın yeni emirleri bizden açılır |
| 4 | Aynı alan modeliyle başka ERP adaptörü (Logo / Mikro / Netsis) | — | Müşteri talebine bağlı |

## Güvenlik ve işletme

- **Ayrı SQL kullanıcısı:** API'nin yazma bölümü (K2) ayrı bir SQL kullanıcısıyla bağlanır. Yetkileri:
    - `VerimEk`'te yazma.
    - Verim'de yalnız gerekli prosedürleri çalıştırma ve gerekli tablolara ekleme/güncelleme.
    - `db_owner` verilmez.
    - Rapor bölümü salt okunur kullanıcıyla kalır.
- **Yedekleme:** `VerimEk`, Verim yedekleriyle aynı plana eklenmeli; iki veritabanı birlikte geri yüklenir. Verim'in kendi yedek aracı yalnız `Verim*` veritabanlarını alıyor olabilir (açık soru 4).
- **Kurulum:** Tek betik: veritabanını oluştur, migration'ları uygula, kullanıcıyı ve izinleri ver. Betik tekrar çalıştırılabilir.
- **İzleme:** Her komut kayıt numarasıyla loglanır (öncelik 2). `uretim.Olay` ile "bu stok fişini kim, hangi okutmayla yazdı" tek sorguda bulunur.
- **Geri dönüş:** Faz 1'de Verim'e yeni yapı eklenmez. Tablet kapatılırsa müşteri GeraPOSWeb ile devam eder.

## Test ortamı

Kesin kural 1 gereği yerel müşteri kopyalarına da yazılmaz. Faz 1'i denemek için proje sahibinin onayıyla **ayrı bir yazma test kopyası** gerekir (ör. Elitra yedeğinden `elitraTEST_Verim_25` + `elitraTEST_VerimSQL` + `VerimEk_test`). Wiki kaynağı olan kopyalar salt okuma kalır. Doğrulama:

1. Aynı emre GeraPOSWeb yoluyla (prosedür doğrudan) ve yeni komutla bildirim yapılır.
2. `STOKFISI/DT`, `STOKKART` miktar ve maliyet, `__SIPARISURETIM`, `__REZERVSTOK`, `SIPARISDT`, `__URETIMASAMA`, `__URETIMBITTI` farkları `compare_snapshots.py` ile karşılaştırılır.
3. Hata senaryoları denenir:
    - Çıkış satırında hata: hepsi geri alınmalı.
    - Eşzamanlı iki bildirim: biri beklemeli.
    - Aynı `IstekAnahtari`: tek stok hareketi.
    - Plan aşımı: reddedilmeli.

## Riskler

| Risk | Önlem |
|---|---|
| Verim güncellemesi `__` prosedürleri ya da trigger'ları değiştirir | Bağlandığımız prosedürün `tanim_hash`'i açılışta kontrol edilir; değişmişse yazma kapanır ve hata loglanır (bugün 10 kaynakta tek sürüm: `6a978ed4bd`) |
| `__STOKFISIDT_INSERT` `STOKFISI.TARIH`'i eziyor | Faz 2'de tarih bu davranışa göre seçilir; altın karşılaştırmada denenir |
| Uzun transaction kilitleri (emir başına onlarca hammadde satırı) | Kilit yalnız emir düzeyinde; bildirim süresi loglanır, 2 saniyeyi aşarsa uyarı |
| Masaüstünden aynı anda elle stok fişi | Son koşul kontrolü; çakışma hatası kullanıcıya "tekrar dene" olarak döner |
| Lisans / destek şartları | Açık soru 5 |

## Varsayılan kararlar (değiştirilebilir)

| # | Karar |
|---|---|
| U1 | Ek veritabanının adı `VerimEk`; sunucu başına bir tane, çok firmalı |
| U2 | Faz 1'de Verim'e yazma mevcut prosedürle; kendi prosedürümüz Faz 2'de ve altın karşılaştırmadan sonra |
| U3 | Pilot: Elitra (stok bildirimli). Brango ikinci, yalnız aşama okutmasıyla |
| U4 | Okutma ekranı mevcut React uygulamasının içinde tablet görünümü; ayrı uygulama yok. React Native gerekirse sonra |
| U5 | Fire Faz 1'de yalnız kayıt ve rapor; stoğa yansımaz |
| U6 | Plan aşımı varsayılan olarak reddedilir. Elitra'da gerçekleşeni planı aşan 2 emir var (toplam 8 birim), firma ayarıyla açılabilir |

## Açık sorular

İlk taslağın soruları cevaplandı (yukarıda). Kalan:

1. Taşınan açık emrin yeni yıldaki ID'si eskisine bağlanıyor mu? `[veri karşılaştırması]` Ocak öncesi ve sonrası yedekle kapatılır.
