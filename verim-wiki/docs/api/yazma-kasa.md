# Yazma: kasa reçeteleri

Yöntem stok reçeteleriyle aynı ([Yazma: stok](yazma-stok.md) → Yöntem): Fornext Master demo (`Verim_1`), işlemleri **Claude ERP'yi kendisi kullanarak** yaptı (2026-12-12, 16:14–16:16), SQL izlemesi (`demo_iz.py`) + anlık görüntü farkı (`demo_anlik.py`, `oturum2-ara3` → `oturum2-ara5`). İşlem listesi: [Fornext tanıtım videoları](../inceleme/06-fornext-videolar.md) (K1, K3, K4).

Başlangıç: tek kasa (`KasaKart_ID = 1`, "NAKİT", TL, bakiye 0); cari "Deneme Tedarikci AS" (`CariKart_ID = 4`, satıcı, alacak bakiyesi 12000; uydurma ad).

## Ortak yapı: `KASAISLEM` tek satır

Kasa açılış, tahsil ve ödeme **başlıksız tek satırdır**: `KASAISLEM`, `KasaFisi_FID = 0`. **Ayrı bir cari hareket tablosu yok**: cari ekstresi bu satırı `CariKart_FID` ile okur. Kasa ve cari toplamlarını trigger'lar yazar.

| İşlem | Ekrandaki yol | `ISLEMTIPI` | `IslemKodu` | Kasa kolonu | Cari etkisi (trigger) |
|---|---|---|---|---|---|
| Kasa açılış | Kasalar → Kasa Açılış Fişi | `Açılış Kartı` | `KS_AcilisKarti` | `BORC` (giriş) | yok (cari yok) |
| Tahsil | Kasalar → Tahsil, ya da Cari → Yeni Cari Hareket → Tahsil | `Tahsil` | `KS_Tahsil` | `BORC` (giriş) | carinin `ALACAK`'ı artar |
| Ödeme | Kasalar → Ödeme, ya da Cari → Yeni Cari Hareket → Ödeme | `Ödeme` | `KS_Odeme` | `ALACAK` (çıkış) | carinin `BORC`'u artar |

Kasa tarafında `BORC` = kasaya giren, `ALACAK` = kasadan çıkan; cari tarafında ters (trigger `@insertedDovizAlacak` → cari `BORC`).

**Seri no** (`SERINO`, `FİS0000000/0000n`) her işlem türünün kendi sayacı: ilk tahsil ve ilk ödeme ikisi de `…/00001`; ikinci ödeme `…/00002`. Açılış kartı da `…/00001`.

Cari kartından açılan ödeme formu kasadan açılanla **aynı form** (kasa NAKİT varsayılan, "Kasa Seç" ile değişir). Yazılan satır da aynı.

## K1. Kasa açılış fişi

**Yapılan:** Kasalar → Kasa Açılış Fişi (şeritte çift tık), açıklama, tutar 7500. Formda "Kasa Açığı" alanı da var (boş bırakıldı; anlamı izlenmedi).

**Sıra:** `INSERT KASAISLEM (KasaKart_FID, TARIH, ISLEMTIPI = 'Açılış Kartı', BORC = 7500, Plasiyer_FID = -1, SAAT, ACIKLAMA, TLBORC, DOVIZBORC, PARABIRIMI = 'TL', ISLEMKURU, SERINO, KasaFisi_FID = 0, IslemKodu = 'KS_AcilisKarti', DONEMNO, Sube_FID, Upt_Flg = 1)` → `TGR_KASAISLEM_After_Insert`: `KASAKART.GIREN/CIKAN` (+ `TGR_KASAKART_InsteadOf_Update` `BAKIYE`'yi yeniden yazar) → ayrı oturumdan `INSERT TABLODEGKISI ('KASAISLEM', …)`.

## K3. Tahsil

**Yapılan:** Kasalar → Tahsil, hesap no `00002` + Enter (ünvan gelir, "Cari Bakiyesi" önce/sonra gösterilir), açıklama, tahsil edilen 1000.

**Sıra:**

1. Cari seçilince program `UPDATE CARIKART SET DurumKodu = 'Aktif' WHERE CariKart_ID = 4` gönderiyor (açılış kartında da görülen yan yazma; `SatirVerNo` artar).
2. `INSERT KASAISLEM (KasaKart_FID, HESAPKODU, HESAPADI, CariKart_FID, TARIH, ISLEMTIPI = 'Tahsil', BORC = 1000, TLBORC, DOVIZBORC, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, SERINO, KasaFisi_FID = 0, IslemKodu = 'KS_Tahsil', DONEMNO, Plasiyer_FID, Sube_FID, VadeUygula, Upt_Flg = 1)`.
3. `TGR_KASAISLEM_After_Insert`: kasa `GIREN`; cari `ALACAK`, `TLALACAK`, `BAKIYEALACAK/BORC`, `SONISLEMTRH`.
4. Ayrı oturumdan `TABLODEGKISI`.

## K4. Ödeme

**Yapılan:** (a) Kasalar → Ödeme, aynı cari, 3000. (b) Cari Kartlar → Yeni Cari Hareket → Ödeme, 2000.

**Sıra:** tahsil ile aynı; `ISLEMTIPI = 'Ödeme'`, `ALACAK = tutar`, `IslemKodu = 'KS_Odeme'`. Kasa `CIKAN`, cari `BORC` artar. Videoda görüldüğü gibi kasa eksiye düşebilir (bu denemede düşmedi; uyarı izlenmedi).

## Düzenleme (tahsil 1000 → 1500)

**Yapılan:** cari hareket listesinde satır seçili + Enter → aynı form; tutar değiştirildi, Kaydet. (Tutar alanında üç tık metni seçmedi; "1.000,001500" yazıldı ve program kayıttan önce "not a valid floating point value" hatasıyla reddetti; Ctrl+A ile düzeltildi.)

**Sıra:** `UPDATE KASAISLEM SET BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, DONEMNO WHERE KasaIslem_ID = 124` (iyimser kilit **yok**) → `TGR_KASAISLEM_After_Update`: kasa `GIREN` ve cari toplamları **farkla** düzeltilir, `SONISLEMTRH` yeniden hesaplanır → `UPDATE TABLODEGKISI` (değiştiren).

**🟧 Bulgu:** düzenleme `TABLODEGKISI.DOSYAADI`'yi `'KASAISLEM'` → **`'KASAISLEM '`** (sonda boşluk) yazıyor; tekil tahsil/ödeme formundan ekleme 12 Aralık izinde boşluksuz, **13 Aralık eşitlik koşusunda boşluklu** yazdı (cari açılışta da aynı değişim; API güncel davranışı izliyor); toplu fiş, virman, bankaya yatan ve fatura kapatma eklemede de boşluklu yazıyor. `DOSYAADI` ile arama yapan her okuma (ör. "son değiştiren") ikisini de denemeli (`RTRIM`).

## Silme (cari kartından ödeme)

**Yapılan:** hareket listesinde Ctrl+Del → "Seçili KASA İŞLEMİNİ silmek istediğinizden emin misiniz?" → Evet.

**Sıra:**

1. Program: `DELETE FROM KASAISLEM WHERE KasaIslem_ID = 126` (metin SQL).
2. `TGR_KASAISLEM_InsteadOf_Delete` satırı siliyor → `TGR_KASAISLEM_After_Delete`: kasa ve cari toplamlarından düşer, `SONISLEMTRH`, `INSERT KASAISLEM_DEL` (kopya), `DELETE BAGLIPROJEDT WHERE Belge_FID = @id AND IslemKodu LIKE 'KS_%'`, **`DELETE DEKONTISL WHERE MasrafKasaIslem_FID = @id`** (masraf bağı), `INSERT rpr_DELETEDRECORDS ('KASAISLEM')`.
3. Ayrı: `INSERT SILINEN ('KASAISLEM', 126, IslemKodu = 'KS_Odeme')`, ardından **`UPDATE BAKIMONARIM SET ODEMESEKLI = 'Açık Hesap' WHERE KasaIslem_FID = 126`** (programın kendisi; bakım-onarım modülünün kasa bağı).

**🟧 Bulgu:** `DEKONTISL` silme trigger'ı, silinecek satır yokken de çalışıp `rpr_DELETEDRECORDS`'a **`DeletedRecord_ID = NULL`** satırı yazıyor (tek satırlık değişkenle çalışan trigger). Her kasa işlemi silmede bir boş "silinen dekont" kaydı oluşur. Düzeltme önerisi olarak kalır; API okuma tarafında `DeletedRecord_ID IS NOT NULL` süzülmeli.

## K5. Toplu tahsil (tahsil fişi)

**Yapılan (16:34):** Kasalar → Toplu Tahsil → "Tahsil Fişi": satır 1 cari `00001` 550, satır 2 cari `00002` 100, açıklama. Fişte ayrıca "Masraf Carisi Kodu/Adı" alanları var (boş bırakıldı).

**Sıra:** `INSERT KASAFISI (KasaKart_FID, SERINO, TARIHI, ACIKLAMA, BORC = 650, ALACAK = 0, SAAT, PARABIRIMI, ISLEMKODU = 'KS_TahsilFisi')` → her satır için `INSERT KASAISLEM (… BORC, CariKart_FID, KasaFisi_FID = 8, SERINO = fişin serisi, IslemKodu = 'KS_Tahsil', MASRAFCARIKODU = '', MASRAFCARIADI = '', ISLEMKURU = 0 …)` → trigger'lar kasa ve cari toplamları (tekil tahsille aynı) → `TABLODEGKISI` satır başına (`KASAFISI` için yok).

- Tekil tahsilden farkı: başlık `KASAFISI` ve `KasaFisi_FID`; satırlarda **`ISLEMTIPI` boş** (liste ekranı türü `IslemKodu`'ndan gösteriyor). Okuma tarafında tür için `IslemKodu` kullanılmalı.
- Fiş serisi tahsil sayacından (`…/00002`; tekil tahsil `…/00001` idi): fiş ve tekil tahsil aynı sayacı paylaşıyor.
- Toplu ödeme aşağıda (K5b).

## K7. Virman (kasalar arası)

**Önce kasa kartı:** Kasalar → Yeni Kasa Ekle. **🟧 Bulgu:** ad yazılıp alan terk edilmeden Kaydet'e basılınca program önce `INSERT KASAKART (KASAKODU = '00002', PARABIRIMI)` **adsız** yazdı, sonra "Kasa adı girilmelidir." uyarısı verdi. Adsız kasa kartı kaldı (`KasaKart_ID = 2`). Doğrulama kayıttan sonra. İkinci denemede `INSERT KASAKART (KASAKODU '00003', KASAADI 'MERKEZ KASA', PARABIRIMI)`. Kasa kodu kart sayısından (00002 → 00003).

**Yapılan:** NAKİT seçili → Diğer Kasa İşlemleri → **Virman Borç**; Kasa No `00003` (MERKEZ KASA), 1000. Formda "Gider Kartı" alanı da var (boş).

**Sıra:** program **tek satır** yazar: `INSERT KASAISLEM (KasaKart_FID = 1, KarsiKasaKart_FID = 3, HESAPKODU/HESAPADI = karşı kasa, ISLEMTIPI 'Virman Borç', BORC = 1000, IslemKodu 'KS_VirmanBorc', TMP_Virman, …)`. `TGR_KASAISLEM_After_Insert` karşı kasaya **ayna satırı** açar (`KasaKart_FID = 3`, `ALACAK = 1000`, `IslemKodu 'KS_VirmanAlacak'`, `HESAPKODU` = NAKİT), iki satırı `KarsiKasaIslem_FID` ile birbirine bağlar, `TMP_Virman` bayrağı ile kendi güncellemesinin döngüye girmesini engeller. Stok depo transferindeki desenin aynısı ([Stok reçeteleri](yazma-stok.md)).

- "Virman Borç" = seçili kasaya giriş, karşı kasadan çıkış; "Virman Alacak" tersi.
- **Karşı kasa uyarısız eksiye düştü** (MERKEZ −1000).
- Ayna satırında `ISLEMTIPI` boş.

**Silme:** listede virman satırı → Ctrl+Del → Evet. Program yalnız `DELETE KASAISLEM WHERE KasaIslem_ID = 130`; `TGR_KASAISLEM_After_Delete` ayna satırını da siler (`DELETE KASAISLEM WHERE KasaIslem_ID = @KarsiKasaIslem_FID AND KarsiKasaIslem_FID = @id`), iki kasa toplamı geri alınır, iki `KASAISLEM_DEL`. `SILINEN` yalnız silinen satır için (`KS_VirmanBorc`). `rpr_DELETEDRECORDS`'a iki gerçek `KASAISLEM` satırına ek olarak üç boş `DEKONTISL` satırı düştü (yukarıdaki boş kayıt bulgusu, özyinelemeli silmede katlanıyor).

## K8. Bankaya yatan

**Yapılan:** Diğer Kasa İşlemleri → Bankaya Yatan; Hesap No `01` (banka kartı seçim listesinde "Seç" düğmesi çalışmadı, satırda Enter çalıştı), 2000.

**Sıra:** program yalnız `INSERT KASAISLEM (KasaKart_FID, HESAPKODU = banka hesap no, HESAPADI, BankaKart_FID, ISLEMTIPI 'Bankaya Yatan', ALACAK = 2000, IslemKodu 'KS_BankayaYatan', …)`. `TGR_KASAISLEM_After_Insert`:

- kasa `CIKAN += 2000`;
- **`INSERT BANKAISLEM (BankaKart_FID, KasaKart_FID, KasaIslem_FID, BANKAHESAPNO, BORC = 2000, IslemKodu 'BN_KasadanYatan', …)`** → `TGR_BANKAISLEM_After_Insert`: `BANKAKART.BORC/BAKIYE/KullanilabilirBakiye`;
- `UPDATE KASAISLEM SET BankaIslem_FID` (karşılıklı bağ), `TMP_Virman` bayrağı burada da kullanılıyor.

**Bankadan çekilen** (16:49) aynı desenin tersi: `KASAISLEM` `ISLEMTIPI 'Bankadan Çekilen'`, `BORC = 500`, `IslemKodu 'KS_BankadanCekilen'` → trigger `BANKAISLEM` `ALACAK = 500`, `IslemKodu 'BN_KasayaAktarilan'`, `BANKAKART.ALACAK/BAKIYE`.

Banka tarafını trigger yazdığı için API yalnız `KASAISLEM` yazmalı; `BANKAISLEM`'e ayrıca yazarsa çift kayıt olur.

## K10. Gider kartıyla ödeme (masraf)

**Gider kartı:** Diğer Kartlar → Gider Kartları → Yeni Gider: `INSERT INDMASHIZ (KODU 'G00001', ACIKLAMA, KDV 20, TURU 'Gider', TEVKIFAT, DOVIZTURU)` + `TABLODEGKISI ('INDMASHIZ ')`. `INDMASHIZ` aynı zamanda Masraf, Hizmet, Muhtelif, İskonto, Maliyet kartlarının tablosu (`TURU` ile ayrılır); fatura satır türleriyle aynı kartlar.

**Yapılan (16:58):** Kasalar → Ödeme; Gider Kartı alanında yazarak arama ("Kargo") ile `G00001`; açılır liste boş görünüyor, yazınca doluyor. Cari boşken Kaydet: **"Cari hesap belirtilmedi."** (cari zorunlu). Cari `00002` ile 300 kaydedildi.

**Sıra:** normal ödeme satırı (`KS_Odeme`, `ALACAK 300`, `CariKart_FID 4`) + **`IndMasHiz_FID = 1`**. `TGR_KASAISLEM_After_Insert` ek olarak `UPDATE INDMASHIZ SET BORC += TLALACAK` (gider kartı toplamı). Cari de normal ödeme gibi borçlanır. Yani "masraf", cari ödemesinin gider türüne etiketlenmesi; ayrı masraf belgesi yok.

## K5b. Toplu ödeme ve masraf carisi

**Yapılan (16:59):** Kasalar → Toplu Ödeme → "Ödeme Fişi": satır cari `00002` 200; altta **Masraf Carisi** `00001`.

**Sıra (XE izi, 16:59:46):**

1. Program: `INSERT KASAFISI (… ALACAK 200, ISLEMKODU 'KS_OdemeFisi', MasrafCariKart_FID, MASRAFCARIKODU, MASRAFCARIADI, MASRAFCARIDOVIZI)`.
2. Program: `INSERT KASAISLEM (KS_Odeme, KasaFisi_FID, MasrafCariKart_FID, MASRAFCARIKODU/ADI …)` → trigger kasa ve ödenen cari (00002) toplamlarını normal ödeme gibi günceller.
3. **Program** (trigger değil): `INSERT DEKONTISL (HESAPKODU '00001', BORC 200, ACIKLAMA '<ödenen cari> - MASRAFI', ISLEMKODU 'CR_BorcDekontu', DekontFisi_FID 0, MasrafKasaIslem_FID = 137, …)` → `TGR_DekontIsl_After_Insert` masraf carisinin toplamını artırır.
4. **Program:** `UPDATE KASAISLEM SET … MasrafDekontIsl_FID = 1026 … WHERE KasaIslem_ID = 137` (tutarlar ve `DONEMNO` yeniden yazılır).

Yani masraf carisine yansıtma dekontunu **API kendisi yazmalı**; trigger yalnız silmede `DELETE DEKONTISL WHERE MasrafKasaIslem_FID = @id` ile temizler. (İlk sürümde "trigger açar" yazılmıştı; Codex denetimi kodda bunu bulamadı, iz programı gösterdi.) İş anlamı (ör. kargo bedelinin müşteriye yansıtılması) proje sahibine sorulacak.

Seri: ödeme fişi `…/00004`, tekil ödemenin sayacıyla ortak (tahsilde olduğu gibi). Satırda `ISLEMTIPI` yine boş.

## K6. Döviz alış

**Yapılan (17:00):** NAKİT (TL kasa) → Diğer Kasa İşlemleri → Döviz Alış (+); döviz tutarı 100, para birimi `$` (listede $, €, £, TL), İşlem Döviz Kuru 35.

**Sıra:** program tek satır: `INSERT KASAISLEM (KasaKart_FID 1, KarsiKasaKart_FID 1, ISLEMTIPI 'Döviz Alış (+)', BORC = 100, PARABIRIMI '$', ISLEMKURU 35, TLBORC = 3500, DOVIZBORC = 3500, IslemKodu 'KS_DovizAlis', …)`. `TGR_KASAISLEM_After_Insert` **aynı kasaya** ayna satırı açar: `ALACAK = 3500`, `PARABIRIMI 'TL'`, `IslemKodu 'KS_DovizAlisE'`, `ACIKLAMA = 'KS_DovizAlisA  (100.00$ Kur =35.000000)'`, `ISLEMTIPI` boş; iki satır `KarsiKasaIslem_FID` ile bağlı (virman deseni).

**🟧 Bulgular:**

- `KASAKART` yalnız TL çıkışını aldı (`CIKAN += 3500`); 100 $ girişi `GIREN`'e yansımadı. Kasa kartındaki toplamlar **kasanın kendi para biriminde**; kasadaki döviz bakiyesi yalnız `KASAISLEM`'den `PARABIRIMI`'ne göre toplanarak bulunur (kasa kartı ekranındaki "Dovizi / Toplam Giren / Bakiye" ızgarası). Rapor tarafı `KASAKART.BAKIYE`'yi dövizli kasada tek başına kullanmamalı.
- Ayna satırının açıklaması `KS_DovizAlisA` diyor, kodu `KS_DovizAlisE`: açıklamadaki kod güvenilmez.
- Döviz satış simetrik (iz 2026-12-13, aşağıda Uygulama bölümünde): `ALACAK` döviz, `TLALACAK`/`DOVIZALACAK` TL karşılığı, `KS_DovizSatis`; ayna `KS_DovizSatisA` (açıklamasında `KS_DovizSatisE`).

## Tarih ve seri notları (16:48–16:49)

- `SECENEK.KASATARIH = 1` iken geçmiş tarihli ödeme kaydedilmedi ("Geriye dönük kasa işlemi yapılamaz..."); ileri tarihli (13.12) tahsil kaydedildi ve carinin `SONISLEMTRH`'ini **ileri tarihe** taşıdı. Bkz. [Firma seçenekleri](yazma-secenekler.md).
- Seri sayaçları: tekil tahsil `…/00003` aldı (önce tekil `…/00001`, toplu fiş `…/00002`): tekil ve toplu tahsil **aynı sayaç**. Ödeme `…/00002` aldı; `…/00002` daha önce silinen ödemenindi: fatura numarasındaki gibi **silinen son numara tekrar veriliyor** (`SP$GetLastSeriNo`, en büyük mevcut + 1).

## Denetim (G2, Codex, 2026-12-12)

Codex 20 bulgu verdi (`data/denetim/kasa-1.md`). Aşağıdakiler trigger tanımlarından ya da izden **doğrulandı**; doğrulanmayanlar "açık".

| # | Bulgu | Durum | API kararı |
|---|---|---|---|
| 1 | `KASAISLEM` trigger'ları `inserted`'ı tek satır sayıyor | doğrulandı | Her satır ayrı `INSERT`/`UPDATE`; çok satırlı DML yok |
| 2 | Masraf dekontunu trigger açmıyor | doğrulandı (iz: program yazıyor) | K5b düzeltildi; API dekontu kendisi yazar |
| 3 | Cari değişince `After_Update` eski/yeni kartta yalnız `BORC/ALACAK` taşıyor, `TLBORC/TLALACAK` taşımıyor | doğrulandı | Şimdilik program gibi (K13); hata kayıtlı, [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md) |
| 4 | `@insertedCariKart_FID <> @deletedCariKart_FID`: NULL geçişinde dal çalışmıyor | doğrulandı | Şimdilik program gibi (K13); hata kayıtlı, [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md) |
| 5 | TL karşılığı/kur tek başına değişirse cari TL toplamı güncellenmiyor (dal `DOVIZ…` farkına bağlı) | doğrulandı | Tutar düzenlemesinde `DOVIZ…` de değişmeli; yalnız kur düzenleme yok |
| 7 | `Fatura_FID`'li satır silinince `FATURA.KAPATMA = NULL` | doğrulandı (fatura sayfasında da) | Şimdilik program gibi (K13); hata kayıtlı, [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md) |
| 8 | Aynı satırda `BORC` ve `ALACAK` birlikte değişirse yalnız `GIREN` düzeltilir (`ELSE IF`) | doğrulandı | Şimdilik program gibi (K13); hata kayıtlı, [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md) |
| 15 | Ayna satırları yalnız `KarsiKasaIslem_FID IS NULL` / `BankaIslem_FID IS NULL` iken açılır; `TaksitPlani_FID IS NULL` değilse cari dalı atlanır | doğrulandı | Bu `_FID`'ler 0 değil **NULL** gönderilir |
| 16 | Silme trigger'ında `KS_SenetOdeme` iki kez yazılmış (muhtemelen `KS_CekOdeme` eksik) | doğrulandı (düzeltme önerisi) | Şimdilik program gibi (K13); hata kayıtlı, [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md) |
| 17 | `KS_TaksitOdeme` dalında `BEGIN/END` yok; ikinci `IF` koşulsuz çalışıyor | doğrulandı | Şimdilik program gibi (K13); hata kayıtlı, [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md) |
| 6, 10, 14 | Virman/banka/döviz düzenlemesi `TMP_Virman`'a bağlı; ayna satırının `SERINO`'su ezilebilir; döviz aynası INSERT ve UPDATE'te farklı hesaplanıyor | açık | Şimdilik program gibi (K13); düzenleme izlenecek |
| 9, 11, 12, 13, 18–20 | Seri SP'leri, toplu fiş başlığının düzenleme/silmesi, `CONTEXT_INFO`, proje/gider düzenleme, `KASAISLEM_DEL` eksik kolonlar | açık | G5 testlerinde ve sonraki izlemelerde |

## API için

- **Tahsil/ödeme ucu:** `POST /entegrasyon/kasa/islem` (`tur: tahsil | odeme`, `kasaId`, `cariId`, `tutar`, `tarih`, `aciklama`) → tek transaction: `KASAISLEM` (başlıksız, `KasaFisi_FID = 0`, seri türün kendi sayacından, kilit altında) + `TABLODEGKISI ('KASAISLEM')`. Toplamları trigger yazar; API `KASAKART`/`CARIKART` toplamlarına dokunmaz. `HESAPKODU`/`HESAPADI` karttan kopyalanır.
- **Açılış:** aynı uç, `tur: acilis`, cari yok.
- **Düzenleme:** `PATCH` → `SatirVerNo` yoksa `KASAISLEM`'de iyimser kilit için ne kullanılacağı kodlamada (kolon listesi) belirlenecek; tutar değişikliği trigger farkıyla doğru düzeltiliyor.
- **Silme:** `DELETE KASAISLEM` + `SILINEN (IslemKodu)`; `BAKIMONARIM` bağı varsa programın yaptığı `ODEMESEKLI = 'Açık Hesap'` güncellemesi de yapılmalı ya da bağlı kayıt varsa 409 (karar: proje sahibine).
- Kasa eksiye düşme: programda engel görülmedi; API'de depo eksisi gibi ayarla yönetilmesi önerilir (proje sahibine).
- **Toplu fiş:** `KASAFISI` + satırlar tek transaction; satırlara `ISLEMTIPI` de yazılmalı (programın boş bırakması okuma tarafını bozuyor).
- **Masraf:** gider kartı `IndMasHiz_FID` ile; cari zorunlu. Masraf carisi verilirse `DEKONTISL` satırını ve `KASAISLEM.MasrafDekontIsl_FID` bağını **API yazar** (program gibi).
- **Döviz alış/satış:** API tek satır (`KS_DovizAlis`) yazar, TL ayna satırını trigger açar; döviz bakiyesi `KASAISLEM`'den hesaplanır.
- **Virman ve bankaya yatan:** API **tek satır** yazar, ayna/banka satırını trigger açar; silmede de yalnız ana satır silinir.
- Döviz (`ISLEMKURU`, `CARIKURU`, `DOVIZBORC`) TL dışı kasada izlenmedi (K2, K6).

## Uygulama (API, 2026-12-13): açılış, tahsil, ödeme, tutar düzenleme, silme

| Uç | Yetki | Ne yapar |
|---|---|---|
| `POST /entegrasyon/kasa/islem` (`tur: acilis \| tahsil \| odeme`, `kasaId`, `cariId`, `tutar`, `aciklama`, `tarih`) | `KasaIslemleriEkleme` | K1/K3/K4 satırı, programın kolonları ve değerleriyle; `Idempotency-Key` **zorunlu** |
| `PATCH /entegrasyon/kasa/islem/{id}` (`tutar`) | `KasaIslemleriDegistirme` | Programın UPDATE'i: altı tutar kolonu + `DONEMNO`; toplamları trigger farkla düzeltir |
| `DELETE /entegrasyon/kasa/islem/{id}` | `KasaIslemleriSilme` | `DELETE` + `SILINEN (IslemKodu)` + `UPDATE BAKIMONARIM … 'Açık Hesap'` (programın sırası) |

**Seri no:** ortak `BelgeSerisi` (öneki `BELGESERISI`'nden, işlem türünün kendi sayacı; toplu tahsil satırları aynı `IslemKodu` ile aynı sayacı paylaşır).

**Varsayılan kararlar:**

- Yalnız para birimi tam `TL` olan kasa ve TL carisi (NULL para birimli kasa reddedilir: trigger `=` ile karşılaştırıyor, toplam güncellenmez).
- Düzenleme ve silme yalnız **tekil, bağsız** açılış/tahsil/ödeme satırında: fiş, virman, banka, fatura, sipariş, masraf (dekont bağı dahil), taksit, çek, gider kartı, kredi carisi bağlı satır, dövizli/kurlu satır ve yönü ters satır 400. Bunlar kendi akışlarıyla gelecek.
- Program cari seçilince `UPDATE CARIKART SET DurumKodu = 'Aktif'` gönderiyor; API göndermez (cari açılıştaki karar; pasif cariye işlem kartı pasif bırakır).
- `KASATARIH = 1` ise bugünden önceki tarih 400 (onayla geçilmez); düzenlemede satırın tarihine de uygulanır (programın düzenleme davranışı izlenmedi, güvenli taraf).
- Kasa eksiye düşebilir (program gibi; açık soru duruyor).
- `KASAISLEM`'de sürüm kolonu yok, program da kilit koymuyor: düzenleme son yazan kazanır.
- Kilit sırası her komutta kasa → cari → satır.

**Kod denetimi** (Codex, 2026-12-13, `data/denetim/kasa-yazma-1.md`; 0 kritik, 5 yüksek, 6 orta). Normal TL hareketinde kolonlar, yönler, `KasaFisi_FID = 0`, ayna koşulları ve silme sırası uyumlu bulundu.

| # | Bulgu | Durum |
|---|---|---|
| Y1 | Anahtarsız tekrar POST ikinci para hareketi açar | Kapandı: `Idempotency-Key` zorunlu |
| Y2 | Dövizli cari/kurlu satırda PATCH döviz kolonlarını ezer | Kapandı: `CARIDOVIZI` TL değilse ya da kur doluysa 400 |
| Y3 | NULL para birimli kasa TL sayılıyordu | Kapandı: tam `TL` |
| Y4 | Ters yönlü/iki tarafı dolu satırda PATCH (`ELSE IF` yalnız `GIREN`'i düzeltir) | Kapandı: yön denetimi |
| Y5 | Bağ denetiminde `Siparis_FID`, `Fatura_FID2`, `Fatura_UUID`, `CekBordroDT_FID`, masraf dekontu eksik | Kapandı |
| O1 | `KASATARIH` düzenlemede yok | Kapandı (yukarıda) |
| O2 | Silinmiş cariye bağlı satır kabul ediliyordu | Kapandı: 400 |
| O3 | ERP satırı önce, API kasayı önce kilitliyor (eşzamanlı ERP + API'de kilitlenme olası) | Bilinen sınır: SQL kilitlenmeyi bir tarafı geri alarak çözer (API 503/tekrar) |
| O4 | `DurumKodu = 'Aktif'` gönderilmiyor | Varsayılan karar |
| O5 | `BAKIMONARIM` güncellemesi günlüğe girmiyor | Bilinen sınır (tablo bütün veritabanlarında boş) |
| O6 | Vaka kapsamı (açılış düzenleme/silme, dövizli, eşzamanlı seri) | Açık, düşük |

**Kanıt:** [`kasaislem-1`](../../data/esitlik/kasaislem-1.md) (2026-12-13): ERP'de NAKİT kasada açılış 7500, cari 00002'den tahsil 1000 → 1500, ödeme 300 → sil; API'de aynısı + yetkisiz ekle/düzenle/sil 403 (demoda Adisyon'un `KasaIslemleriEkleme/Degistirme/Silme` yetkileri kapatıldı), carisiz tahsil 400, geriye dönük tarih 400, olmayan kasa 404, bankaya yatan satırı silme 400, silineni tekrar silme 404. **ERP = API = Günlük**; kasa (`GIREN/CIKAN/BAKIYE`) ve cari toplamları, `KASAISLEM_DEL`, `rpr_DELETEDRECORDS`, `SILINEN` birebir. İlk API koşusu `TABLODEGKISI.DOSYAADI` boşluğunda düştü; düzeltilip aynı başlangıç yedeğinden `api-yeniden` ile koşturuldu.

## Uygulama (API, 2026-12-13): toplu tahsil/ödeme fişi, gider kartı

**Fiş silme izi (2026-12-13, `kasafis-1` ERP 2. adımı):** listede fiş satırı + Ctrl+Del → "Seçili KASA İŞLEMİNİ silmek istediğinizden emin misiniz?" → fiş formu açılır → "Kasa fişinin tüm hareketlerini silmek istediğinize emin misiniz?" → Evet. Program her satır için `DELETE KASAISLEM` + `INSERT SILINEN ('KASAISLEM', id, IslemKodu)`, en sonda `DELETE KASAFISI` gönderiyor. `KASAFISI`'nin trigger'ı ve FK'si yok; başlık için `SILINEN` ve `TABLODEGKISI` yazılmıyor. Silmeden sonra boş kalan formda Vazgeç'e basınca program "Access violation" hatası verdi (veriye etkisi yok; demo sürümüne bağlı olabilir).

| Uç | Yetki | Ne yapar |
|---|---|---|
| `POST /entegrasyon/kasa/fis` (`tur: tahsil \| odeme`, `kasaId`, `aciklama`, `tarih`, `satirlar: [{cariId, tutar}]`) | `KasaIslemleriEkleme` | `KASAFISI` + satır başına `KASAISLEM` (programın kolonları: `ISLEMKURU 0`, boş metinler, `ISLEMTIPI` ve açıklama yok) + satır başına `TABLODEGKISI ('KASAISLEM ')`; `Idempotency-Key` zorunlu |
| `DELETE /entegrasyon/kasa/fis/{id}` | `KasaIslemleriSilme` | Programın sırası: satırlar (`DELETE` + `SILINEN`), sonra başlık |
| `POST /entegrasyon/kasa/islem` + `giderKartiId` | `KasaIslemleriEkleme` | Gider kartıyla ödeme (K10): `IndMasHiz_FID`; trigger `INDMASHIZ.BORC`'u artırır |

**Varsayılan kararlar:**

- Seri tekil tahsil/ödemenin sayacından (`BELGESERISI` satır işlem koduyla; programda da aynı).
- Masraf carili fiş (K5b) yok: iş anlamı açık soru. Masraf carili fiş API'den silinemez.
- Fiş silme yalnız başlık ve satırlar tutarlıysa: aynı kasa, seri, tarih, tür, yön, TL, kursuz, bağsız, satır toplamı = başlık toplamı.
- Fiş düzenleme yok (program formu izlenmedi): silip yeniden eklenir. Fiş satırı tekil uçla düzenlenip silinemez.
- Gider kartı yalnız ödemede ve `TURU = 'Gider'` kartla; gider kartlı satır tekil uçla düzenlenip silinemez (düzenleme izlenmedi).

**Kod denetimi** (Codex, 2026-12-13, `data/denetim/kasa-fis-1.md`; 0 kritik, 3 yüksek, 5 orta). Kolonlar, yönler, NULL/0/boş metin ayrımı ve silme sırası iz ile uyumlu bulundu.

| # | Bulgu | Durum |
|---|---|---|
| Y1 | Fiş silmede bağ denetimi eksikti (kredi carisi, taksit, sipariş, e-fatura, çek bordrosu, banka, karşı kasa) | Kapandı: tekil uçla ortak koşul |
| Y2 | Başlık–satır tutarlılığı denetlenmiyordu | Kapandı (yukarıdaki koşullar) |
| Y3 | Başlık ve cari listesi kilitten önce okunuyordu | Kapandı: kilitten sonra yeniden okunup cari kümesi karşılaştırılıyor; dekont bağı kilitli |
| O1 | Silme yanıtında toplam 0 | Kapandı |
| O2 | `IndMasHiz_FID` günlükte yoktu | Kapandı |
| O3 | `satirlar: [null]` 500 veriyordu | Kapandı: 400 |
| O4 | `DurumKodu = 'Aktif'` gönderilmiyor | Varsayılan karar (tekil işlemdeki gibi) |
| O5 | Vaka kapsamı (ödeme fişi silme, bozuk fiş, eşzamanlı seri) | Açık, düşük |

**Kanıt:** [`kasafis-1`](../../data/esitlik/kasafis-1.md) (2026-12-13): ERP'de toplu tahsil fişi (cari 00001 550, 00002 100) → sil, toplu ödeme fişi (00002 200), gider kartı G00001 ile ödeme 300; API'de aynısı + yetkisiz fiş ekle/sil 403, satırsız fiş 400, olmayan cari 404, masraf carili fişi silme 400, silineni tekrar silme 404, tahsilde gider kartı 400, olmayan gider kartı 404. **ERP = API = Günlük**; kasa, cari ve gider kartı toplamları, `KASAISLEM_DEL`, `rpr_DELETEDRECORDS`, `SILINEN` birebir. API ERP adımlarından sonra yazıldı ve `api-yeniden` ile aynı başlangıç yedeğinden koşturuldu.

## Uygulama (API, 2026-12-13): virman, bankaya yatan, bankadan çekilen

**İz (2026-12-13, `kasavirman-1` ERP adımları)** 12 Aralık reçetesiyle aynı: program yalnız ana `KASAISLEM` satırını yazıyor (virmanda `KarsiKasaKart_FID`, bankada `BankaKart_FID`; `Plasiyer_FID -1`, `ISLEMKURU`/`CARIKURU` NULL, `KasaFisi_FID 0`, `TMP_Virman 1`, `Upt_Flg 1`) ve `TABLODEGKISI ('KASAISLEM ')`. Ayna satırını ve `BANKAISLEM`'i trigger açıyor. Silmede `DELETE` + `SILINEN` + `BAKIMONARIM` güncellemesi; ayna satırını / `BANKAISLEM`'i trigger siliyor. Seri her işlem kodunun kendi sayacından (`KS_VirmanBorc`, `KS_BankayaYatan`, `KS_BankadanCekilen`).

| Uç | Yetki | Ne yapar |
|---|---|---|
| `POST /entegrasyon/kasa/virman` (`kasaId`, `karsiKasaId`, `tutar`, `aciklama`, `tarih`) | `KasaIslemleriEkleme` | Para karşı kasadan `kasaId`'ye: programın "Virman Borç" satırı; yanıtta ayna satırının id'si (`karsiIslemId`) |
| `DELETE /entegrasyon/kasa/virman/{id}` | `KasaIslemleriSilme` | Ana satırı siler, ayna satırını trigger siler |
| `POST /entegrasyon/kasa/banka` (`tur: yatan \| cekilen`, `kasaId`, `bankaId`, `tutar`, `aciklama`, `tarih`) | `KasaIslemleriEkleme` | Bankaya yatan (kasadan çıkış) / bankadan çekilen (kasaya giriş); yanıtta `BANKAISLEM` id'si |
| `DELETE /entegrasyon/kasa/banka/{id}` | `KasaIslemleriSilme` | `KASAISLEM` satırını siler, `BANKAISLEM`'i trigger siler |

**Varsayılan kararlar:**

- "Virman Alacak" formu ayrıca yok: aynı sonuç kasalar yer değiştirerek "Virman Borç" ile alınır.
- Virman silme yalnız ana satırın id'siyle (ayna satırı 400); iki satır da bağsız, TL ve birbirine bağlı olmalı.
- Banka satırında `HESAPADI` = `BANKAKART.HESAPADI` (demoda `BANKA` ile aynı değer; formdaki "Hesap Adı" alanı).
- Yalnız TL kasa ve TL banka hesabı. Karşı kasanın eksiye düşmesi engellenmez (programda da yok).
- Düzenleme yok (program izlenmedi): silip yeniden eklenir. Tekil uç (`/islem`) virman ve banka satırını 400 ile reddeder.
- Trigger'ın açtığı ayna satırı da işlem günlüğüne yazılır (eşitlik testinin ilk koşusunda eksik bulundu, düzeltildi).

**Kanıt:** [`kasavirman-1`](../../data/esitlik/kasavirman-1.md) (2026-12-13): ERP'de MERKEZ KASA → NAKİT virman 1000 → sil, bankaya yatan 2000 → sil, bankadan çekilen 500; API'de aynısı + yetkisiz virman/banka silme 403, aynı kasaya virman 400, olmayan karşı kasa 404, ayna satırını silme 400, virmanı ve bankadan çekileni tekil uçla silme 400, silineni tekrar silme 404, olmayan banka hesabı 404, geçersiz tür 400, tahsil satırını banka uçla silme 400. **ERP = API = Günlük**; iki kasa ve banka toplamları, ayna satırları, `BANKAISLEM`, `KASAISLEM_DEL`, `BANKAISLEM_DEL`, `rpr_DELETEDRECORDS`, `SILINEN` birebir.

**Kod denetimi** (Codex, 2026-12-13, `data/denetim/kasa-virman-1.md`; 0 kritik, 3 yüksek, 3 orta). Kolonlar, yönler, işlem kodları ve komut sırası iz ile uyumlu bulundu.

| # | Bulgu | Durum |
|---|---|---|
| Y1 | Virman silmede ayna satırının bağları denetlenmiyordu | Kapandı: ayna satırı da bağsız, TL, kursuz olmalı |
| Y2 | Banka silmede `BANKAISLEM`'in kendi bağları (cari, fatura, kredi, taksit, masraf…) denetlenmiyordu | Kapandı |
| Y3 | Banka hareketine dışarıdan bağlı POS tahsilatı (`POSTAHSILDT`) ve masraf dekontu denetlenmiyordu | Kapandı: kilitli `NOT EXISTS` |
| O1 | Karşı satırın tutarı, yönü, para birimi ve kasası eşleşmesi aranmıyordu | Kapandı |
| O2 | `BAGLIPROJEDT` bağı denetlenmiyor | Program davranışı: programın silmesinde de trigger proje bağını siliyor; değiştirilmedi |
| O3 | `BANKAISLEM` günlükte yoktu | Kapandı (ekleme ve silme; vakada beklenen tablo) |

Vaka, denetimden sonra bankadan çekilen satırın tekil uçla silinmesi (400) ile genişletildi (16 istek).

## Uygulama (API, 2026-12-13): döviz alış ve satış

**İz (2026-12-13, `kasadoviz-1` ERP adımları):** program tek `KASAISLEM` satırı yazıyor: `KarsiKasaKart_FID` ve `HESAPKODU/HESAPADI` kasanın kendisi; `BORC` (alış) / `ALACAK` (satış) **döviz tutarı**; `TLBORC`/`TLALACAK` ve `DOVIZBORC`/`DOVIZALACAK` **TL karşılığı** (tutar × kur; 100 × 35 = 3500, 50 × 36 = 1800); `PARABIRIMI` döviz, `ISLEMKURU` kur, `CARIKURU` NULL, `CARIDOVIZI 'TL'`, `Plasiyer_FID -1`, `TMP_Virman 1`. Ardından `TABLODEGKISI ('KASAISLEM ')`. TL ayna satırını trigger açıyor; kasa kartı yalnız TL tarafını alıyor (alışta `CIKAN`, satışta `GIREN`). Silme: `DELETE` + `SILINEN (KS_DovizAlis)` + `BAKIMONARIM`; aynayı trigger siliyor. Program kasada satılacak kadar döviz olup olmadığına bakmadı. Kur formda kullanıcıdan alınıyor (`FN$KurBilgisi` `KURTBL`'den günün kurunu arıyor; demoda yok).

| Uç | Yetki | Ne yapar |
|---|---|---|
| `GET /entegrasyon/kasa/kur?paraBirimi=$&tarih=` | `KasaIslemleriEkleme` | Ekranda önerilecek günün kuru (`KURTBL.SERBESTKURU`, programın `FN$KurBilgisi`'si); yoksa `kur: null` |
| `POST /entegrasyon/kasa/doviz` (`tur: alis \| satis`, `kasaId`, `paraBirimi`, `tutar` (döviz), `kur` (isteğe bağlı), `aciklama`, `tarih`) | `KasaIslemleriEkleme` | Programın döviz satırı; yanıtta kullanılan `kur`, `tlTutar` ve TL ayna satırının id'si (`karsiIslemId`) |
| `DELETE /entegrasyon/kasa/doviz/{id}` | `KasaIslemleriSilme` | Döviz satırını siler, TL satırını trigger siler |

**Varsayılan kararlar:**

- **Kur (proje sahibi, 2026-12-13): programdaki gibi.** Ekran günün kurunu `GET /kur` ile gösterir, kullanıcı isterse değiştirir (51,35 yerine 52 ya da 51 gibi). İstekte `kur` gönderilirse o kullanılır; gönderilmezse kur tablosundaki işlem tarihinin kuru; o da yoksa 400 ("kur gönderin"). Kur 0–100.000, en çok 6 ondalık. TL karşılığı = tutar × kur, 6 ondalık (kolon hassasiyeti; trigger'ın ayna hesabıyla aynı). Döviz tutarı en çok 999.999.999,99.
- Firmanın sistem dövizi (`SECENEK.SISTEMDOVIZI`) TL olmalı.
- Para birimi `KURTBL.DOVIZTURU`'nda bulunan, TL dışı bir döviz olmalı.
- Yalnız TL kasa (dövizli kasada kasa kartı toplamları izlenmedi). Kasadaki döviz bakiyesi denetlenmez (program gibi).
- Silme yalnız döviz satırının id'siyle; TL satırı aynı kasada, ters yönde ve tutar × kur kadar olmalı. Düzenleme yok (izlenmedi).
- TL ayna satırı da işlem günlüğüne yazılır; günlüğe `ISLEMKURU` eklendi.

**Kanıt:** [`kasadoviz-1`](../../data/esitlik/kasadoviz-1.md) (2026-12-13): ERP'de NAKİT kasada $ 100 alış (kur 35) → sil, $ 50 satış (kur 36); API'de aynısı + yetkisiz ekle/sil 403, TL ile alış 400, kur tablosunda olmayan döviz 400, sıfır kur 400, çok büyük kur 400, tabloda günün kuru yokken kursuz istek 400, yetkisiz kur sorgusu 403, olmayan kasa 404, TL satırını silme 400, döviz satırını tekil uçla silme 400, silineni tekrar silme 404. **ERP = API = Günlük** ilk koşuda ve Codex düzeltmelerinden sonra (15 istek); ayna satırları, kasa toplamları, `KASAISLEM_DEL`, `rpr_DELETEDRECORDS`, `SILINEN` birebir.

**Kod denetimi** (Codex, 2026-12-13, `data/denetim/kasa-doviz-1.md`; 0 kritik, 3 yüksek, 2 orta). Kolonlar, değerler, yönler ve silme sırası iz ile uyumlu bulundu.

| # | Bulgu | Durum |
|---|---|---|
| Y1 | Silmede ayna tutarı ham çarpımla karşılaştırılıyordu; kesirli tutar × 6 ondalık kurda geçerli işlem silinemezdi | Kapandı: TL karşılığı 6 ondalığa yuvarlanır, karşılaştırma kolon hassasiyetinde |
| Y2 | Trigger aynaya `SECENEK.SISTEMDOVIZI`'ni yazıyor; TL değilse kasa toplamı bozulur | Kapandı: sistem dövizi TL değilse 400 |
| Y3 | Silmede işlem kodu ile yön eşleşmesi aranmıyordu | Kapandı |
| O1 | Trigger açıklamada tutarı ve kuru `varchar(12)`'ye çeviriyor; çok büyük değer SQL hatası verir | Kapandı: döviz tutarı < 1 milyar, kur < 100.000 |
| O2 | Ayna satırının karşı kasası ve kuru eşleşmesi aranmıyordu | Kapandı |

## Açık sorular (proje sahibine)

- Kasa eksiye düşebilsin mi (kasa bazında ayar)?
- Formdaki "Kasa Açığı" alanı ne işe yarıyor (açılışta)?
- Bakım-onarım (`BAKIMONARIM.KasaIslem_FID`) kullanılıyor mu; bağlı kasa işlemi API'den silinebilsin mi?
