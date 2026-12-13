# Yazma: cari reçeteleri

Yöntem stok reçeteleriyle aynı ([Yazma: stok](yazma-stok.md) → Yöntem): Fornext Master demo (`Verim_1`), işlemleri **Claude ERP'yi kendisi kullanarak** yaptı (2026-12-12, 16:03–16:06), SQL izlemesi (`demo_iz.py`) + anlık görüntü farkı (`demo_anlik.py`, `oturum1-ara10` → `oturum2-ara3`). İşlem listesi: [Fornext tanıtım videoları](../inceleme/06-fornext-videolar.md) (Master Tanıtım videosu, C1 ve C3).

Kullanılan adlar uydurmadır ("Deneme Tedarikci AS", "Deneme Musteri Ltd").

## C1. Cari kart ekleme (satıcı, alıcı)

**Yapılan:** Cari İşlemleri → Yeni Cari Ekle. (1) Hesap tipi **Satıcı**, ünvan, vergi dairesi, vergi no, vade günü 30. (2) Hesap tipi **Alıcı**, ünvan, risk limiti 10000. Kaydet.

**Ekran:** Hesap tipi seçenekleri: Alıcı/Satıcı, Alıcı, Satıcı, Personel, Ortak, Masraf, Özel, Perakende. Sekmeler: Genel Bilgiler, Fiyat Ayarlama, Adres ve Birimler, Diğer Bilgiler, Bağlı Belgeler, Banka Bilgileri. Alt bilgi: Bakiye Borç/Alacak, Durumu (Aktif).

**Sıra:**

1. Pencere açılınca hesap kodu önerisi: `SP$GetLastSeriNo 'CARIKART', 'HESAPKODU', <son kod>` (stok kartıyla aynı yol; `web%` ile başlayan kodlar hariç). Öneri `00002`, `00003`.
2. Vergi no yazılınca: `SELECT CariKart_ID, HESAPADI FROM CARIKART WHERE VNO = @vno`. Aynı VKN varsa (2026-12-13 görüldü) yalnız **Tamam** düğmeli bilgi kutusu: "Belirtilen vergi numarası başka cari içinde kullanılmış" + diğer carinin ünvanı ve VKN'si. Kayıt engellenmez.
3. `INSERT CARIKART` yalnız doldurulan kolonlarla: `HESAPKODU, HESAPADI, CARIDOVIZI = 'TL', IslemKodu, DurumKodu = 'Aktif'` + `VDAIRESI, VNO, VADEGUNU` / `RISKLIMITI`. Varsayılanlardan gelen: `Upt_Flg = 1`, `WebCarisi = 0`, `SatirVerNo`.
4. Ayrı oturumdan `INSERT TABLODEGKISI ('CARIKART ', ekleme tarihi/saati, kullanıcı, Tablo_FID)`.

**Hesap tipi → `IslemKodu`:** Alıcı `CRK_Alici`, Satıcı `CRK_Satici`, Alıcı/Satıcı `CRK_AliciSatici`, Personel `CRK_Personel`, Ortak `CRK_Ortak`, Masraf `CRK_Masraf`, Özel `CRK_Ozel`, Perakende `CRK_Perakende`. 21 yerel veritabanında yalnız bu 8 değer var (ekrandaki 8 seçenek). `CARITURU` kolonu tutarsız metin taşıyor; program INSERT'te yazmıyor, API de yazmaz.

**Escape ile kapatma (2026-12-13, `cariyasam-1`):** yeni kart formu Escape → "Yapılan değişiklikler kaydedilsin mi?" → Evet yolundan kaydedilince `CARIKART` yazılıyor ama **`TABLODEGKISI` satırı yazılmıyor**. İlk düzenlemede program satırı bulamayınca `INSERT TABLODEGKISI` yapıyor (değiştiren alanları boş). Normal **Kaydet** düğmesi satırı hemen yazıyor. API normal Kaydet yolunu izler. (Program hatası; ERP raporuna eklenebilir.)

**Trigger:** ekleme sırasında `CARIKART` üzerinde insert trigger'ı çalışmadı (yalnız `After_Update` ve `After_Delete` var).

**API için:** `POST /entegrasyon/cari/kart`: hesap kodu sunucuda, kilit altında üretilir ya da istemciden gelir ve benzersizliği denetlenir (stok kartıyla aynı kural); VKN çakışması 409 değil **uyarı** (program yalnız soruyor; karar: proje sahibine). `IslemKodu` izin listesinden.

## C3. Cari açılış kartı (borç ve alacak)

**Yapılan:** carinin satırı seçili, şeritte **Açılış Kartı** (çift tık). Satıcıya **alacak** 12000, alıcıya **borç** 6500, açıklama "Devreden bakiye". Kaydet.

**Ekran:** Hesap no/ünvan, seri no (`FİS0000000/00001`, kendiliğinden), makbuz no, vade, özel kod, tarih, saat, açıklama, stok bilgisi + miktar + birim fiyat (isteğe bağlı), borç bakiyesi / alacak bakiyesi + para birimi, işlem muhasebe kodu, plasiyer, şube, işlem ve cari döviz kuru, gider kartı.

**Sıra:**

1. **Pencere açılırken** program `UPDATE CARIKART SET DurumKodu = 'Aktif' WHERE CariKart_ID = @id` gönderiyor (metin SQL). Değer değişmese de `TGR_CARIKART_After_Update` çalışıyor ve `SatirVerNo` artıyor. API için anlamı: programda açılış kartı penceresinin açılması, API'nin tuttuğu `SatirVerNo`'yu eskitir (yanlış 409 olabilir; sorun değil, istemci yeniden okur).
2. `INSERT DEKONTISL (HESAPKODU, HESAPADI, CariKart_FID, TARIH, SAAT, ACIKLAMA, BORC | ALACAK, TLBORC | TLALACAK, DOVIZBORC | DOVIZALACAK, PARABIRIMI = 'TL', CARIDOVIZI = 'TL', ISLEMKURU, CARIKURU, DekontFisi_FID = 0, SERINO, ISLEMKODU = 'CR_AcilisKarti', DONEMNO = '2026_12', Plasiyer_FID, Sube_FID, VadeUygula, Upt_Flg = 1)`.
3. `TGR_DekontIsl_After_Insert` (çekirdek): kart toplamlarını günceller: `BORC/ALACAK`, `TLBORC/TLALACAK`, `BAKIYEBORC/BAKIYEALACAK`, `TLBAKIYEBORC/TLBAKIYEALACAK` (net bakiye tek tarafa yazılır).
4. Ayrı oturumdan `INSERT TABLODEGKISI ('DEKONTISL', …, Tablo_FID = DekontIsl_ID)`.

**Bulgular:**

- Açılış kartı ayrı bir belge değil: `DEKONTISL`'de başlıksız satır (`DekontFisi_FID = 0`), işlem kodu `CR_AcilisKarti`. Seri no (`FİS0000000/0000n`) açılış kartları arasında ortak sayaç.
- Cari bakiyesi kartta **tutuluyor** (trigger'la), ama raporlar hareketten hesaplamalı (kart toplamlarına güvenme kuralı, bkz. AGENTS.md).
- `HESAPKODU`/`HESAPADI` harekete **kopyalanıyor** (bkz. C4).

**API için:** `POST /entegrasyon/cari/kart/{id}/acilis` → tek transaction: `DEKONTISL` (`CR_AcilisKarti`, `DekontFisi_FID = 0`, seri sunucuda kilit altında) + `TABLODEGKISI`. Kart toplamlarını trigger yapar, API dokunmaz. Döviz açılışı izlenmedi (kur alanları).

### C3 uygulaması (API, 2026-12-13)

| Uç | Yetki | Ne yapar |
|---|---|---|
| `POST /entegrasyon/cari/kart/{id}/acilis` | `CariFisleriEkleme` | `{borc? \| alacak?, aciklama?, tarih?}` → 201 `{id, cariId, seriNo}`. Programın INSERT'i aynı kolon ve değerlerle (tutar TL, döviz ve TL kolonlarına aynen; kurlar, plasiyer, şube NULL; `DekontFisi_FID = 0`, `DONEMNO = yyyy_MM`, `Upt_Flg = 1`) + `TABLODEGKISI ('DEKONTISL ')`. Kart toplamlarını `TGR_DekontIsl_After_Insert` yazar. |
| `DELETE /entegrasyon/cari/acilis/{id}` | `CariFisleriSilme` | Yalnız `ISLEMKODU = 'CR_AcilisKarti'` ve başlıksız satır; başka dekont 400. `DELETE` (trigger toplamdan düşer, `DEKONTISL_DEL`, `rpr_DELETEDRECORDS`) + `SILINEN ('DEKONTISL', id, '')`. |

**Seri no** (ortak yardımcı `Altyapi/BelgeSerisi.cs`, plan 1.3'ün ilk parçası): önek kullanıcının `VerimSQL.BELGESERISI.SeriTipi`'si (kullanıcı × firma × işlem kodu; demoda `FİS0000000/`, müşterilerde `DVR`, `ELT-013-00/`, boş…). Kural `SP$GetLastSeriNo` + `SP$SeriNoArttir` ile aynı: o önekle başlayan ve aynı işlem kodlu **en son eklenen** kaydın numarası, sondaki sayı genişliği korunarak +1; kayıt yoksa önek + `00001` (önek boşsa `000001`); alınmışsa bir sonraki. Program kilitsiz (iki kullanıcı aynı numarayı alabilir), API uygulama kilidi + `UPDLOCK, HOLDLOCK` altında. Program ve API aynı numarayı verdi (`FİS0000000/00002`).

**Varsayılan kararlar:**

- Yalnız TL carisi; dövizli cari 400 (döviz açılışı izlenmedi).
- Tarih verilmezse bugün (program da bugünü öneriyor); mali yıl denetimi yok (program da yapmıyor).
- Program pencere açılırken `UPDATE CARIKART SET DurumKodu = 'Aktif'` gönderiyor (değer değişmez, yalnız sürüm); API göndermez. Eşitlikte fark çıkarmadı (`SatirVerNo` doğal fark).
- Açılış kartı düzenleme şimdilik yok (sil + yeniden ekle).
- `TABLODEGKISI.DOSYAADI` açılış penceresinde `'DEKONTISL '` (sonda boşluk; 2026-12-13 izi). 2026-12-12 izinde aynı pencere boşluksuz göndermişti; demodaki satırlar karışık. API bugünkü programı izler.
- Günlükte `HESAPADI` ve `ACIKLAMA` özetle (kişisel veri olabilir).

**Kanıt:** [`cariacilis-3`](../../data/esitlik/cariacilis-3.md) (2026-12-13): ERP'de 00002 kartına borç 2500 açılış → sil; API'de aynısı + yetkisiz ekle/sil 403 (demoda Adisyon'un `CariFisleriEkleme`/`CariFisleriSilme` kapatıldı), borç+alacak 400, olmayan cari 404, açılış olmayan dekont 400, silineni tekrar silme 404. **ERP = API = Günlük**; kart toplamları (`BORC`, `TLBORC`) ve `DEKONTISL_DEL`, `rpr_DELETEDRECORDS`, `SILINEN` birebir. Yalnız 7 doğal fark (saat ve `SatirVerNo`).

**Kod denetimi** (Codex, 2026-12-13, `data/denetim/cari-acilis-1.md`; 0 kritik, 6 yüksek, 8 orta). 24 INSERT kolonu ve `'DEKONTISL '` iz ile uyumlu bulundu.

| # | Bulgu | Durum |
|---|---|---|
| Y1 | Boş önekte ilk numara: SP `00001` veriyor (`000001` dalı NULL karşılaştırması yüzünden çalışmıyor) | Kapandı |
| Y3 | Silmede `DekontFisi_FID` NULL ve carisiz satır kabul ediliyordu | Kapandı: yalnız `CR_AcilisKarti`, `DekontFisi_FID = 0`, carisi olan |
| Y4 | Ekleme kart → dekont, silme dekont → kart kilitliyordu (kilitlenme) | Kapandı: silme de önce kartı kilitler |
| Y5 | Seri sayısı taşması | Kapandı: kontrollü 409 |
| O5 | `DONEMNO` kültüre bağlı biçim | Kapandı (InvariantCulture) |
| Y2 | ERP formu numarayı açılışta alıp bekletirse API aynı numarayı verebilir | Bilinen sınır: program kayıtta `SP$CheckSeriNo` ile yeniden denetliyor (izde kayıt anında görülüyor); `SERINO`'da benzersiz indeks yok |
| Y6 | Yanıt kaybolunca tekrar POST çift açılış | Ortak altyapı: `Idempotency-Key` ile aynı sonuç döner (eşitlik koşusunda tekrar denendi) |
| O2, O1 | SP'nin artırılmış numarayla yeniden `LIKE` araması ve `ISNUMERIC` ayrıştırması | Bilinen sınır: olağan önek biçimlerinde (`FİS0000000/`, `DVR`, `ELT-013-00/`, boş) aynı sonuç |
| O4 | Program pencere açılışında kartı `Aktif` yapıyor: pasif kartta API farklı | Bilinen fark (varsayılan karar) |
| O3, O6, O7, O8 | Önek okuma zamanı, sıfır tutar, günlük kolon kapsamı, vaka kapsamı (alacak, dövizli, masraf) | Açık, düşük |

## C4. Cari düzenleme (ünvan, telefon)

**Yapılan:** alıcı kartı açıldı (satır seçili + Enter), ünvana " Sti" eklendi, telefon 1 yazıldı, Kaydet. Hareketi olan kartta **Cari Dövizi alanı kilitli**.

**Sıra:**

1. `UPDATE CARIKART SET TELEFON_1 = @p1, HESAPADI = @p2 WHERE CariKart_ID = @id` (yalnız değişen kolonlar; `SatirVerNo` koşulu **yok**: son yazan kazanır).
2. **Program** (ayrı oturumdan, `UPDATE CARIKART`'tan sonra; trigger değil): kod ya da ad değiştiyse `SP$CariKoduVeyaAdiDegistir @id` çağrılıyor. API de aynı transaction'da çağırmalı. SP, kopyaları güncelliyor: `BANKAISLEM (CARIHESAPNO, CARIHESAPADI)`, `PERFATURA`, `KASAISLEM`, `SIPARIS`, `FATURA`, `IRSALIYE`, `DEKONTISL`, `CEKBORDRO`, `CEKBORDRODT (DVR…, DevirCariKart_FID)`, `CEKKART`, `TAKSITPLANI`, `TAKSITPLANIDT` (… `WHERE CariKart_FID = @id`). Bu güncellemeler o tabloların kendi update trigger'larını da çalıştırıyor (ör. `TGR_DEKONTISL_After_Update` kart toplamını fark ile yeniden yazıyor, `TGR_BANKAISLEM_After_Update` `SONISLEMTRH`).
3. Ayrı oturumdan `UPDATE TABLODEGKISI` (değiştiren kullanıcı/tarih/saat) `WHERE TabloDegKisi_ID` = kartın ekleme satırı.

**Not:** izleme aracının iç komutlar için gösterdiği satır sayısı (`r=`) güvenilir değil; boş tablolarda da sayı gösterdi. Farkta yalnız `DEKONTISL.HESAPADI` değişti (kartın tek hareketi).

**API için:** `PATCH /entegrasyon/cari/kart/{id}` → `SatirVerNo` ile iyimser kilit (programdan bilinçli fark); kod/ad değişikliği büyük müşteride çok satır günceller (bütün hareketler), zaman aşımı ve kilit süresi hesaba katılmalı. Hesap kodu değişikliği şimdilik API'de kapalı (öneri).

## C5. Cari silme

**Yapılan:** (1) hareketi olan alıcı → Ctrl+Del → program **"Hareket gören hesap kartı silinemez."** uyarısıyla reddetti. (2) Alıcının açılış kartı (hareket listesinde Ctrl+Del → "Seçili DEKONTU silmek istediğinizden emin misiniz?" → Evet). (3) Alıcı yeniden Ctrl+Del → "Seçili CARİ HESAP kartını silmek istediğinizden emin misiniz?" → Evet. (Listede sağ tık menüsü açılmadı; Ctrl+Del çalıştı.)

**Programın silme denetimi** (salt okuma, kilitsiz): `SELECT CekKart_ID FROM CEKKART WHERE CariKart_FID`, `SELECT COUNT(Siparis_ID) FROM SIPARIS …`, `SELECT COUNT(Irsaliye_ID) FROM IRSALIYE …` ve `FN$CariHesapExtresi(@id)` (ekstrede satır varsa "hareket gören").

**Açılış kartı silme:** `DELETE FROM DEKONTISL WHERE DekontIsl_ID = 1025` (metin SQL) → `TGR_DEKONTISL_After_Delete`: kart toplamlarından düşer, `INSERT DEKONTISL_DEL` (kopya), `INSERT rpr_DELETEDRECORDS (…, 'DEKONTISL')` → ayrı `INSERT SILINEN ('DEKONTISL', id, IslemKodu = '')`.

**Kart silme:** `DELETE FROM CARIKART WHERE CariKart_ID = 5` → `TGR_CARIKART_After_Delete`: `INSERT rpr_DELETEDRECORDS (…, 'CARIKART')` → `INSERT SILINEN ('CARIKART', id, IslemKodu = 'CRK_Alici')`. `SEVKADRES` FK ile **cascade** siliniyor. Trigger ayrıca **`DELETE FIYAT` ve `DELETE ADRES WHERE CariKart_FID = @id`** yapıyor (cariye özel fiyatlar ve adresler kaybolur).

**FK'ler (`CARIKART`'a):** `BANKAISLEM`, `DEKONTISL`, `FATURA`, `IRSALIYE`, `KASAISLEM` (`CariKart_FID`, `KrediCariKart_FID`, `MasrafCariKart_FID`), `SIPARIS` → NO ACTION (hareketli kart DB'de de silinemez); `SEVKADRES` → CASCADE. `CariKart_FID` kolonu olan 82 tablo var; FK'siz olanlar (ör. `CEKKART`, `TAKSITPLANI`, `STOKFISIDT`) yetim kalabilir.

**API için:** `DELETE /entegrasyon/cari/kart/{id}?satirVerNo=` → kilit altında `EXISTS` denetimi: FK'li tablolar + `CEKKART`, `TAKSITPLANI`, `STOKFISIDT`, `PERFATURA`, `CEKBORDRODT.DevirCariKart_FID` (liste kodlamada `CariKart_FID` taramasıyla kesinleşecek); bağ varsa 409 ("hareket gören hesap kartı silinemez"). Sonra `DELETE` + `SILINEN (IslemKodu = kartın IslemKodu)`. `rpr_DELETEDRECORDS`'ı trigger yazar.

## Denetim (G2, Codex, 2026-12-12)

Codex 20 bulgu verdi (`data/denetim/cari-1.md`). Doğrulananlar:

| # | Bulgu | Durum | API kararı |
|---|---|---|---|
| 1 | `SP$CariKoduVeyaAdiDegistir`'i trigger değil program çağırıyor | doğrulandı (iz15, ayrı oturum) | C4 düzeltildi; kod/ad değişince API SP'yi aynı transaction'da çağırır |
| 2 | Cari silinince `FIYAT` ve `ADRES` satırları siliniyor | doğrulandı | **Karar (proje sahibi, 2026-12-12):** program gibi silinir; API ek kontrol yapmaz, trigger `FIYAT` ve `ADRES`'i siler. Yanıtta silinen fiyat/adres sayısı bildirilir. |
| 9 | `CRK_Masraf`'tan başka tipe geçişte `SP$BakimCariKartToplamlariTEK` çalışıyor | doğrulandı | Şimdilik program gibi (K13); hata kayıtlı, [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md) |
| 11 | `WebCarisi` 1 → 0 geçişi `WEBAKTIFPASIF`'e satır ekliyor | doğrulandı | Şimdilik program gibi (K13); hata kayıtlı, [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md) |
| 4, 10 | `SECENEK.MASRAFCARILERI = 0` iken masraf carisinin `BORC/ALACAK`'ı NULL'lanabiliyor | açık (kod var, izlenmedi) | Masraf carisinde açılış G5'te denenir |
| 3, 5–8, 12–20 | Boş DELETE kaydı, çok satırlı DML, eksik bağımlılıklar, `CONTEXT_INFO`, seri sayacı, tekrar gönderim | açık | G5 testleri |

## Uygulama (API, 2026-12-13)

Kod: `verim-rapor/src/VerimApi/Moduller/CariYazma/`. Yetki kodları Verim'inkiler: `CariEkleme`, `CariDegistirme`, `CariSilme`.

| Uç | Ne yapar |
|---|---|
| `POST /entegrasyon/cari/kart` | `{kod, ad, tur, vergiDairesi?, vergiNo?, telefon?, vadeGunu?, riskLimiti?, uyarilariKabulEt?}` → 201 `{id, kod, satirVerNo}`. `tur`: alici, satici, alicisatici, personel, ortak, masraf, ozel, perakende. `CARIDOVIZI = 'TL'`, `DurumKodu = 'Aktif'`. `INSERT CARIKART` + `TABLODEGKISI ('CARIKART ')`. |
| `PATCH /entegrasyon/cari/kart/{id}` | `{satirVerNo, ad?, vergiDairesi?, vergiNo?, telefon?, vadeGunu?, riskLimiti?, durum?}` → 200. Yalnız gelen kolonlar; ünvan değiştiyse aynı transaction'da `SP$CariKoduVeyaAdiDegistir`. `TABLODEGKISI` güncellenir. |
| `DELETE /entegrasyon/cari/kart/{id}?satirVerNo=` | Hareket varsa 409 "Hareket gören hesap kartı silinemez (fatura, kasa…)". Yoksa `DELETE` (trigger `FIYAT`/`ADRES` siler, `rpr_DELETEDRECORDS` yazar; `SEVKADRES` cascade) + `SILINEN ('CARIKART', id, IslemKodu)`. 200 `{id, kod, silinenFiyat, silinenAdres, silinenSevkAdresi}`. |

**Varsayılan kararlar** (proje sahibi aksini söyleyene kadar; basit tutuldu):

- **Aynı vergi no** → K12 uyarısı: 409, `uyarilar: [{kod: "AYNI_VERGI_NO", mesaj}]`. İstemci kullanıcıya sorup aynı isteği `uyarilariKabulEt: ["AYNI_VERGI_NO"]` ile gönderir. Program bilgi verip geçiyor; API'de bilgi kutusu karşılığı bu onay. Mesajda diğer carinin ünvanı ve VKN'si yok (yalnız id).
- **Hesap kodu istemciden** zorunlu (stok kartıyla aynı): müşterilerin kod düzeni farklı, API kod uydurmaz. `web` ile başlayan kodlar reddedilir (web carileri). Mükerrer kod 409 (kilit + `UPDLOCK, HOLDLOCK`).
- **Hesap kodu ve hesap tipi değişikliği** düzenleme ucunda yok. Tip değişikliği masraf tipinde trigger yan etkisi taşıyor (Denetim #9, #4); gerekince ayrı uç.
- **Silme engelleri:** programın denetimi (`CEKKART`, `SIPARIS`, `IRSALIYE` + `FN$CariHesapExtresi`: `FATURA`, `DEKONTISL`, `KASAISLEM`, `CEKBORDRO`, `BANKAISLEM`, `TAKSITPLANI`, `POSTAHSIL`) aynı tablolara doğrudan bakılarak yapılır; ek olarak FK'siz `STOKFISIDT`, `PERFATURA`, `CEKBORDRODT.DevirCariKart_FID`, `TAKSITPLANIDT` ve `KASAISLEM`'in kredi/masraf carisi de engel (yetim kayıt kalmasın; programdan bilinçli olarak daha katı).
- **SatirVerNo** ile iyimser kilit (program son yazan kazanır; bilinçli fark, stokla aynı).
- **Günlükte kişisel veri yok:** `HESAPADI`, `VDAIRESI`, `VNO`, `TELEFON_1` değeri yerine özeti yazılır (`#` + SHA-256 ilk 12 hane; değiştiği görülür, değer okunmaz). `esitlik.py` aynı özeti hesaplayıp veritabanıyla karşılaştırır.

**Kanıt:** [`cariyasam-3`](../../data/esitlik/cariyasam-3.md) (2026-12-13, Codex düzeltmelerinden sonraki kod; ilk geçen koşu `cariyasam-2`): ERP'de ekle → düzenle (ünvan + telefon) → sil; API'de aynısı + 3 yetkisiz (403, demoda Adisyon kullanıcısının cari yetkileri kapatıldı), mükerrer kod 409, aynı vergi no 409, geçersiz tip 400, eski sürümle düzenleme/silme 409, hareketli kart silme 409, olmayan kart 404. **ERP = API = Günlük**, yalnız 6 doğal fark (saat ve `SatirVerNo` kolonları); cariye özel istisna kuralı gerekmedi.

### Kod denetimi (Codex, 2026-12-13, `data/denetim/cari-yazma-1.md`)

0 kritik, 6 yüksek, 8 orta. Temel akış (C1, C4 SP çağrısı, C5 engel listesi ve trigger yan etkileri, K12 yapısı, özet algoritması) reçeteyle uyumlu bulundu.

| # | Bulgu | Durum |
|---|---|---|
| Y4 | Aynı VNO denetimi POST/PATCH arasında yarışa açık | Kapandı: ikisi de `CARIKART:VNO` uygulama kilidini alıyor |
| Y5 | Gizli kolon günlüğe açık yazılsa test düşmüyor | Kapandı: `esitlik.py` gizli kolonda özet biçimi zorunlu (`GIZLI`) |
| O1 | `FN$CariHesapExtresi` "ek süzgeç" yorumu yanlış | Kapandı (yorum düzeltildi) |
| O2 | Silinen fiyat/adres sayısı ile silme arası değişebilir | Kapandı: sayımlar `UPDLOCK, HOLDLOCK` |
| O3 | PATCH'te sürüm boş gelirse karşılaştırma atlanıyor | Kapandı: boş `satirVerNo` 400 |
| Y1 | Kilitsiz engel denetimi: arada FK'siz tabloya eklenen hareket yetim kalabilir | Bilinen sınır (canlı programı kilitlememek için, stokla aynı); FK'li tablolarda DB reddeder |
| Y2 | 82 `CariKart_FID` tablosunun hepsi sınıflandırılmadı | Bilinen sınır: hareket tabloları kapsandı; kalanlar G5'te |
| Y3 | Masraf carisinde düzenleme `BORC/ALACAK`'ı NULL'layabilir (çekirdek trigger) | K13 gereği program gibi; `carimasraf` vakası G5 |
| Y6, O7, O8 | Eşitlik aracı: kolon bazlı ters kontrol, başarısız raporda maskeleme, 409 nedeninin doğrulanması | Açık (araç iyileştirmesi) |
| O4 | Değişmeyen alan da UPDATE'e giriyor | Açık (düşük) |
| O5, O6 | Uyarı onayı bağlamı; anahtarsız özet tahmine açık | Bilinen sınır; gerekirse HMAC |

## Açık sorular (proje sahibine)

- Yukarıdaki varsayılan kararlar (aynı vergi no uyarısı, kodun istemciden gelmesi, tip değişikliğinin kapalı olması) uygun mu?
