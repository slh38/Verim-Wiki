# Yazma süreci: izleme, çift denetim, kod

!!! info "Durum: kuruldu (2026-12-12), ilk modül stok"
    Proje sahibinin isteği: yazma (CRUD) işlemleri, sonradan düzeltmeyi en aza indirecek biçimde, iki bağımsız yapay zeka denetimiyle yazılsın. Claude işi yönetir, kodu yazar ve denetler; Codex (OpenAI) her adımda bağımsız ikinci denetçidir. Önce **stok** bitirilir; cari, fatura, üretim sonra aynı süreçle.

## Roller

| Kim | Ne yapar |
|---|---|
| **Proje sahibi** | İşlemi Fornext Master demo kurulumunda (`PC\MASTER`) elle yapar; iş kuralı sorularını cevaplar; kapı kararlarını onaylar. |
| **Claude (yönetici)** | İzlemeyi okur (`fornext_izleme` + tablo görüntüsü farkı), reçeteyi yazar, denetimleri başlatır, bulguları tanımlardan doğrular, API kodunu yazar, SQL karşılaştırmasını yapar. |
| **Claude alt ajanı (bağımsız denetçi)** | Aynı malzemeyi, öteki denetçinin bulgularını görmeden inceler. Yöneticinin bakış açısına bağlı kalmasın diye ayrı bağlamda çalışır. |
| **Codex (bağımsız denetçi)** | `tools/codex_denetim.py` ile çalışır. Dosya erişimi yok; yalnız betiğin isteme koyduğu belge, SQL tanımı ve kodu görür. Yanıtı `data/denetim/<ad>.md`. |

Codex ve alt ajanın bulguları **olduğu gibi kabul edilmez**: yönetici her bulguyu SQL tanımından, katalogdan ya da salt okunur sorguyla doğrular. Sonuç "doğrulandı / yanlış / açık" olarak reçeteye yazılır. Çelişen bulgular proje sahibine sorulur.

## Her işlemin geçtiği kapılar

| Kapı | Ne olur | Geçme şartı |
|---|---|---|
| **G1 İzleme** | Proje sahibi işlemi programda yapar; Claude izlemeyi ve önce/sonra farkını okur, reçeteyi `yazma-<modul>.md`'ye yazar. | Her yazılan tablo ve kolon reçetede; yan etkiler trigger adıyla. |
| **G2 Reçete denetimi** | Codex + Claude alt ajanı reçeteyi ve trigger tanımlarını ayrı ayrı inceler; yönetici bulguları doğrular. | Doğrulanan bulgular reçetede; "açık" kalanlar ya yeni izlemeyle kapanır ya da proje sahibi kararı olur. |
| **G3 Kod** | Claude yazma ucunu yazar (Verim-Rapor, `/entegrasyon` bölümü, K2). | Derleme, birim kuralları (aşağıda). |
| **G4 Kod denetimi** | Codex'e reçete + kod (`--kod`) verilir; Claude alt ajanı kodu reçeteye karşı okur. | Kritik bulgu kalmaz. |
| **G5 Yazma testi** | API demo veritabanında işlemi yapar; aynı işlemin program izindeki satırlarıyla **kolon kolon** karşılaştırılır (tablo görüntüsü farkı). Kayıt programda açılır, düzenlenir, silinir. | Fark yalnız beklenen alanlarda (kimlik, saat). **Yalnız demonun test kopyasına (`test_Verim_1`, günlük `test_VerimApi`) yazılır**; demo yalnız ERP ekranından değişir. Standart: [yazma doğrulama](yazma-dogrulama.md). |
| **G6 Belge** | Reçeteye "API karşılaştırması: …" ve bilinen sınırlar yazılır. | Proje sahibi onayı. |

Bir kapıda kritik bulgu çıkarsa geri dönülür; kod, reçete onaylanmadan yazılmaz.

## API yazma kuralları (her yazma ucu)

Bu kurallar reçetelerden ve denetimlerden çıktı; değişirse burada güncellenir.

1. **Tek belge = tek transaction.** Bütün komutlar aynı `SqlConnection` + `SqlTransaction` üzerinden; `XACT_ABORT ON`. Program bazı adımları ayrı oturumda yapıyor (`TABLODEGKISI`, `SILINEN`); API bunları aynı transaction'a alır.
2. **Satır satır yazma.** Çekirdek ve `__` trigger'larının çoğu `inserted`/`deleted`'den tek satır okuyor. `STOKFISIDT`, `STOKKART`, `STOKFISI`, `DEPOSAY` vb. için toplu `INSERT … SELECT`, toplu `UPDATE`, `MERGE` ya da çok başlıklı `DELETE` **yasak**; her satır ayrı komut.
3. **Trigger'ın yaptığını tekrar yapma.** Kart toplamları (`GIREN`, `CIKAN`, `AlisMiktari`, `DovizToplamMaliyet`, `ALISFIYATI`), bağlı fiyat/barkod silme vb. trigger'da. API yalnız programın kendi gönderdiği komutları gönderir.
4. **Hesaplanan kolonlara ve `SatirVerNo`'ya değer gönderilmez** (`MEVCUT`, `NetMiktar`, `ORTMALIYET`…).
5. **Seri no ve kod üretimi kilitli.** `IRSALIYENO`, `STOKKODU` gibi numaralar transaction içinde ilgili tablo kilitlenerek (`UPDLOCK, HOLDLOCK`) üretilir ve aynı transaction'da yazılır; benzersizlik ayrıca denetlenir. Program aynı anda yazmaya devam eder: çakışma senaryosu G5'te denenir.
6. **Önce denetim, sonra yazma, aynı kilit altında.** Silme/aktarma öncesi denetimler (hareket var mı, sayım aktarılmış mı) yazılacak satırlar `UPDLOCK` ile okunarak yapılır. Çift gönderime karşı belge düzeyinde tekrar anahtarı (K7, `__API_ESLEME`, onay bekliyor).
7. **Bilinen trigger hataları API'de telafi edilmez, engellenir.** Hatalı trigger dalına düşen işlem (ör. sipariş bağlantılı sair giriş silme) ilk sürümde API'de reddedilir; düzeltme önerisi wiki'ye yazılır, veritabanı değiştirilmez.
8. **Yazma kullanıcısı ayrı** (K2): rapor kullanıcısı salt okunur kalır; yazma kullanıcısı yalnız gereken tablolara yetkili.
9. **İstek modeli kapalı:** yalnız ucun tanımladığı alanlar; bağlantı alanları (`FaturaDT_FID`, `UretimDT_FID`, `IndMasHiz_FID`, `DepoTalepDT_FID`…) ilk sürümde kabul edilmez, çünkü trigger'larda ayrı dallar ve yan etkiler açıyor.
10. **Programın ekran yan etkileri taklit edilmez:** `DELETE BARKOD WHERE StokKart_FID IS NULL` (bütün tablo), `UPDATE KULLANICIYETKI`, cari seçince `CARIKART.DurumKodu='Aktif'` gibi komutlar API'de yok.

## Stok: işlem listesi ve durum

Proje sahibinin kapsamı (2026-12-12): stok ekleme, güncelleme, silme, değiştirme. Cariye stok bitince geçilir.

| # | İşlem | G1 izleme | G2 denetim | Not |
|---|---|---|---|---|
| S1 | Stok kartı ekleme (sade) | ✅ | ✅ tur 1 | [Reçete 1](yazma-stok.md#1-stok-kart-ekleme) |
| S2 | Barkodlu, fiyatlı, renk/beden kart ekleme | ✅ | ✅ tur 1 | [Reçete 2](yazma-stok.md#2-barkodlu-fiyatl-markal-stok-kart-ekleme) |
| S3 | Hareketsiz kart silme / hareketli kart reddi | ✅ | ✅ tur 1 | FK düzeltmesi yazıldı |
| S4 | **Stok kartı düzenleme** (ad, grup, KDV, birim, açıklama, **Pasif yapma**) | ✅ pasif/aktif, ad, grup, KDV, ek birim | ⬜ | `__STOKKART_UPDATE` pazar yeri kuyruğu (`__AKTARIM`), `__J_STOK_UPDATE` `DurumKodu` → `__URETIMRCT` |
| S5 | **Fiyat değiştirme** (satış/alış, fiyat listesi) | ✅ satış fiyatı | ⬜ | [Reçete 10](yazma-stok.md#10-fiyat-degistirme-s5) |
| S6 | **Barkod ekleme / silme** (var olan kartta) | ✅ ekleme ve silme | ⬜ | [Reçete 11](yazma-stok.md#11-barkod-ekleme-s6), [11b](yazma-stok.md#11b-kaytl-barkod-silme-s6); silme `SILINEN`'e iz bırakıyor (önceki "iz bırakmıyor" notu yanlıştı) |
| S7 | Sair giriş / sair çıkış fişi | ✅ | ✅ tur 1 | |
| S8 | **Çok satırlı fiş + farklı birim (çarpan)** | ✅ KUTU birimi, iki satır (fiş 35) | ⬜ | [Reçete 12](yazma-stok.md#12-kutu-birimli-sair-giris-fisi-s8); E10 kapandı |
| S9 | **Fiş düzenleme**: miktar, fiyat, satır ekle, satır sil, satırda kartı değiştir | ✅ miktar, fiyat (fiş 35) | ⬜ | [Reçete 13](yazma-stok.md#13-fis-duzenleme-miktar-ve-fiyat-s9); satır ekle/sil/kart değiştir izlenmedi; `TGR_STOKFISIDT_After_Update` hataları (aşağıdaki denetim) |
| S10 | **Fiş silme** | ✅ iki satırlı fiş | ⬜ | [Reçete 14](yazma-stok.md#14-fis-silme-s10); **H4 canlı doğrulandı** (`ALISFIYATI` NULL); `TGR_StokFisi_InsteadOf_Delete` tek fiş varsayıyor |
| S11 | Mal sayımı | ✅ | ✅ tur 1 | |
| S12 | **Sayımı aktarma: mevcut 10, sayılan 6 / 15 / 10** | ✅ sayılan 25 / mevcut 28 | ⬜ | [Reçete 15](yazma-stok.md#15-saym-stoga-aktarma-ve-silme-s12-s13): **fark** yazılıyor (−3 → `CIKANMIKTAR`); E6 doğrulandı |
| S13 | **Aktarılmış sayımı silme, sayım fişini silme, aktarılmamış sayımı silme** | ✅ fiş sil, sayım sil | ⬜ | [Reçete 15](yazma-stok.md#15-saym-stoga-aktarma-ve-silme-s12-s13); E5 doğrulandı (sayım silinmiş fişi gösteriyor) |
| S14 | Eksi stok / "Stok Mevcudu Uyarısı" | ✅ | ✅ tur 1 | "durdur" kipi denenmedi |
| S15 | Depo transferi (iki depo varsa) | ✅ depo 02 + 1 KUTU (fiş 37) | ⬜ | [Reçete 16](yazma-stok.md#16-depo-acma-ve-depo-transferi-s15): trigger giriş satırını yazıyor (**H6 doğrulandı**); depo açma `VerimSQL..DEPOYETKISI` de yazıyor |
| S16 | Lot / seri takipli kartta giriş-çıkış | ⬜ | ⬜ | yalnız müşteride kullanılıyorsa; `SERIHRKT`, `LOTHAREKET` |

**Kalın** satırlar proje sahibinin programda yapacağı işlemler.

## Sıradaki modüller: cari, kasa, fatura

İşlem listesi ve izleme sırası Master tanıtım videolarından çıkarıldı: [Fornext tanıtım videoları](../inceleme/06-fornext-videolar.md). Şimdilik yalnız Master videoları esas (proje sahibi). Sıra: cari (C1, C3) → kasa temel (K1, K3, K4) → fatura (F1 alış açık hesap, F9 satış nakit kapatma) → kasa ileri (K5, K7–K10) → döviz (K2, K6). İzlemeyi Claude ERP'de kendisi yapar; durum tablosu her modül başlarken buraya eklenir.

| # | Cari işlemi | İzlendi | Denetim | Not |
|---|---|---|---|---|
| C1 | Cari kart ekleme (satıcı, alıcı) | ✅ | 🟨 Codex | [Reçete C1](yazma-cari.md#c1-cari-kart-ekleme-satc-alc); diğer hesap tiplerinin `IslemKodu`'su veriyle doğrulanacak |
| C3 | Açılış kartı (borç, alacak) | ✅ | 🟨 Codex | `DEKONTISL` `CR_AcilisKarti`; pencere açılışı kartı güncelliyor |
| C4 | Cari düzenleme (ünvan, telefon) | ✅ | 🟨 Codex | ad/kod değişince `SP$CariKoduVeyaAdiDegistir` bütün hareketleri güncelliyor |
| C5 | Cari silme (hareketli red, açılış silme, kart silme) | ✅ | 🟨 Codex | ekstre + çek + sipariş + irsaliye denetimi; `SEVKADRES` cascade |
| C4b | Borç/alacak dekontu (ekle, düzenle, sil), cariler arası virman (ekle, sil) | ✅ | ✅ Codex | [Reçete](yazma-cari-dekont.md); virman `DEKONTFISI` + satırlar, açıklama yalnız başlıkta |
| C2 | Fiyat ayarlama, personel/masraf carisi | ⬜ | ⬜ | Master videosunda yok |

| # | Kasa işlemi | İzlendi | Denetim | Not |
|---|---|---|---|---|
| K1 | Kasa açılış fişi | ✅ | 🟨 Codex | [Kasa reçeteleri](yazma-kasa.md): `KASAISLEM` `KS_AcilisKarti`, başlıksız |
| K3 | Tahsil (kasadan) | ✅ | 🟨 Codex | `KS_Tahsil`; ayrı cari hareket tablosu yok |
| K4 | Ödeme (kasadan, cari kartından) | ✅ | 🟨 Codex | `KS_Odeme`; iki yol aynı satırı yazıyor |
| K-dz | Tahsil tutarı düzenleme | ✅ | 🟨 Codex | iyimser kilit yok; `TABLODEGKISI.DOSYAADI` sonda boşlukla yazılıyor |
| K-sl | Kasa işlemi silme | ✅ | 🟨 Codex | `KASAISLEM_DEL`; boş `rpr_DELETEDRECORDS` satırı; `BAKIMONARIM` güncellemesi |
| K5 | Toplu tahsil (tahsil fişi) | ✅ | 🟨 Codex | `KASAFISI` + satırlar; satırlarda `ISLEMTIPI` boş |
| K7 | Virman borç + silme | ✅ | 🟨 Codex | tek satır, ayna satırı trigger açıyor; adsız kasa kartı bulgusu |
| K8 | Bankaya yatan, bankadan çekilen | ✅ | 🟨 Codex | `BANKAISLEM`'i trigger açıyor (`BN_KasadanYatan`, `BN_KasayaAktarilan`) |
| K-ayar | Kasada tarih kontrolü | ✅ | 🟨 Codex | `KASATARIH`: bugünden önceki tarih engelleniyor |
| K5b | Toplu ödeme + masraf carisi | ✅ | 🟨 Codex | `KS_OdemeFisi`; masraf carisine `CR_BorcDekontu` trigger'dan |
| K10 | Gider kartıyla ödeme | ✅ | 🟨 Codex | `INDMASHIZ` (`TURU 'Gider'`), `IndMasHiz_FID`; cari zorunlu |
| K6 | Döviz alış | ✅ | 🟨 Codex | `KS_DovizAlis` + trigger'ın TL ayna satırı; `KASAKART` döviz girişini tutmuyor |
| K2, K6b, K7b, K9, K11 | Dövizli kasa, döviz satış, virman alacak, taksit, para sayma | ⬜ | ⬜ | sıradaki |

| # | Banka işlemi | İzlendi | Denetim | Not |
|---|---|---|---|---|
| B1 | Gelen/giden havale, düzenleme, silme | ✅ | ✅ Codex | [Banka reçeteleri](yazma-banka.md): `BANKAISLEM` tek satır; ekran silmede `SILINEN.IslemKodu`'nu yanlış yazıyor |
| B2 | POS kart tahsil/ödeme, banka işlemi (çekilen), açılış | ✅ | ✅ Codex | POS'ta `TaksitliToplam = tutar` |
| B3 | Banka virmanı + silme | ✅ | ✅ Codex | tek satır (`BN_VirmanAlacak`), aynayı trigger açıyor |
| B-diğer | Dövizli havale, masraf, POS düzenleme, banka fişi, kredi | ⬜ | ⬜ | |

| # | Çek/senet işlemi | İzlendi | Denetim | Not |
|---|---|---|---|---|
| Ç1 | Çek girişi, cariye çıkış (ciro + kendi çekimiz), bankaya verme, bankadan tahsil, bankadan ödeme; ödeme bordrosunu silme | ✅ | ✅ Codex | [Çek/senet reçeteleri](yazma-cek.md): bordro + kart + hareket; ödemede `TLALACAK = 0` (trigger hatası) |
| Ç2 | Senet girişi, ciro; ikisini silme | ✅ | ✅ Codex | çekin aynısı |
| Ç-diğer | Kendi senedimiz, teminat, iadeler, karşılıksız, kasadan tahsil/ödeme, bordro düzenleme | ⬜ | ⬜ | müşterilerde çok az |

| # | Fatura işlemi | İzlendi | Denetim | Not |
|---|---|---|---|---|
| F1–F3 | Alış faturası, açık hesap, birim (KUTU), satır indirimleri, dip iskonto satırı | ✅ | 🟨 Codex | [Fatura reçeteleri](yazma-fatura.md): otomatik irsaliyeyi trigger açıyor |
| F9 | Satış faturası, nakit kapatma | ✅ | 🟨 Codex | fatura + bağlı `KASAISLEM` (`KS_Tahsil`, `Fatura_FID`) |
| F-ks | Kapatma hareketini silme | ✅ | 🟨 Codex | uyarısız; `FATURA.KAPATMA = NULL` |
| F-dz | Fatura düzenleme | ✅ | 🟨 Codex | iyimser kilit yok; iskonto satırı tutarı bir kayıt geride |
| F-sl | Fatura silme | ✅ | 🟨 Codex | 🟥 satırsız bütün irsaliyeleri siliyor; `__J_FATURADT_DELETE` |
| F-ayar | Seçeneklere göre satış (KDV hariç; stok Uyar/Uyarma/Durdur; maliyet altı uyarısı; depo alanı) | ✅ | 🟨 Codex | [Firma seçenekleri](yazma-secenekler.md); silinen fatura numarası tekrar veriliyor |
| F-iade | Satış ve alış iade faturası: ekle, düzenle, sil | ✅ | ✅ Codex | [Reçete](yazma-iade-fatura.md): satış iadesi alış, alış iadesi maliyetsiz satış kalıbı |
| F-diğer | Alış kapatma, kapatmalı fatura silme, irsaliyeden fatura, dövizli fatura | ⬜ | ⬜ | sıradaki |

| # | Sipariş/teklif işlemi | İzlendi | Denetim | Not |
|---|---|---|---|---|
| SP1 | Alınan sipariş ekleme | ✅ | 🟨 Codex | [Sipariş reçeteleri](yazma-siparis.md); yalnız `REZERVMIKAR` değişir; satırda `CIKANMIKTAR = MIKTARI` |
| SP2 | Sipariş düzenleme | ✅ | 🟨 Codex | iyimser kilit yok; bağlı `URETIM` adı/numarası eşitlenir |
| SP3 | Sipariş silme | ✅ | 🟨 Codex | program yalnız başlığı siler; karşılanmış sipariş sessizce silinmez |
| SP4 | Verilen teklif ekleme | ✅ | 🟨 Codex | `TeklifDurumu = 1`; fiyat gelmiyor; rezerv yok |
| SP5 | Teklifi siparişe dönüştürme | ✅ | 🟨 Codex | aynı kayıtta `ISLEMKODU` değişir, numara aynı |
| SP6–SP7 | Siparişi faturalandırma, faturayı silme | ✅ | 🟨 Codex | `FATURADT.SiparisDT_FID`; silmede sipariş geri açılır |
| SP8 | Verilen sipariş (KUTU birimli satır) | ✅ | 🟨 Codex | `GC_Tipi 1`, alacak tarafı; `GIRENMIKTAR` ana birim; `BEKLENENSIPARIS` |
| SP9 | Verilen siparişi kısmen faturalandırma | ✅ | 🟨 Codex | `KARSILANAN` sipariş biriminde; durum `SP_Bekliyor` kalır |
| SP10 | Siparişin kalanını faturalandırma | ✅ | 🟨 Codex | satır ve başlık `SP_Karsilandi`; `BEKLENENSIPARIS` NULL |
| SP11 | Siparişi iptal etme | ✅ | 🟨 Codex | tutarlar 0; başlık trigger'la `SP_Karsilandi` (iptal satırdan okunur) |
| SP12 | Siparişi farklı birimle faturalandırma (5 Adet + 1,5 KUTU) | ✅ | ⬜ | karşılama ana birimde; kalan sipariş biriminde kesirli |
| SP13 | Fazla faturalandırma (1 KUTU sipariş, 2 KUTU fatura) | ✅ | ⬜ | program engellemiyor; `KALAN −1`, `BEKLENENSIPARIS −10` (SP-1) |
| SP-diğer | Alınan teklif, sevk (irsaliye), iptal, satır silme, dövizli | ⬜ | ⬜ | sıradaki |

## Hızlandırma (2026-12-12)

Tek tek izleme (işlem → kontrol → yaz → sonraki) yavaş kaldı. Yeni düzen üç paralel iş hattı:

| Hat | Kim | Ne |
|---|---|---|
| **1. Toplu izleme** | Proje sahibi (~45 dk) + Claude | Kalan bütün işlemler aşağıdaki listeyle tek oturumda, arada beklemeden. Claude önce/sonra görüntüsü (`tools/demo_anlik.py`) ve izlemeyi (`tools/demo_iz.py`) oturum sonunda bir kez okur; işlemler saatle ayrılır. Her işlem için ayrı alt ajan reçete taslağı çıkarır, yönetici birleştirir. |
| **2. Kod iskeleti** | Claude | İzlemeyi beklemeyen kısımlar hemen: yazma bölümü (`/entegrasyon`), transaction + satır satır yazma altyapısı, seri no kilidi, `TABLODEGKISI`/`SILINEN`, hata eşleme; reçetesi bitmiş uçlar (kart ekle/düzenle/pasif/sil, birim ekle, sair giriş/çıkış). |
| **3. Otomatik karşılaştırma (G5)** | Claude | Demo veritabanının **test kopyasında** API aynı işlemi yapar; `demo_anlik.py fark` çıktısı programın çıktısıyla otomatik karşılaştırılır (kimlik ve saat dışında fark = hata). Her uç için tekrar çalıştırılabilir test. Test kopyası proje sahibinin onayıyla açılır. |

Denetim (Codex + Claude alt ajanı) işlem başına değil, **iki kez**: toplu reçete bitince bir tur, kod bitince bir tur. Açık iş kuralı soruları toplanıp tek seferde sorulur.

### Toplu izleme oturumu 1: adımlar

Kurallar: adımları sırayla yap, her adımın sonunda **kaydet**, adımlar arasında birkaç saniye yeter. Uyarı ya da hata çıkarsa ekran görüntüsünü al ve devam et (uyarıyı "hayır" ile geç). Bitince "bitti" yaz. Başlangıç görüntüsü: `oturum1-oncesi` (2026-12-12 15:10 yerel).

| Adım | İşlem | Ne yapılacak (demo verisi) |
|---|---|---|
| 1 | S5 fiyat | KURŞUN KALEM kartında satış fiyatını **30**, alış fiyatını **18** yap, kaydet. |
| 2 | S6 barkod ekle | KURŞUN KALEM'e barkod **8690000000017** ekle, kaydet. |
| 3 | S6 barkod sil | Aynı barkodu sil, kaydet. |
| 4 | S8 çok satırlı fiş | Yeni **sair giriş** fişi, 2 satır: KURŞUN KALEM **2 KUTU** birim fiyat **150**; Deneme Ürün **5 Adet** birim fiyat **10**. Kaydet. |
| 5 | S9 miktar | 4'teki fişi aç, KURŞUN KALEM satırını **3 KUTU** yap, kaydet. |
| 6 | S9 satır ekle | Aynı fişe Deneme Ürün **1 Adet** fiyat **10** satırı ekle, kaydet. |
| 7 | S9 satır sil | Aynı fişte 6'da eklenen satırı sil, kaydet. |
| 8 | S9 kart değiştir | Aynı fişte Deneme Ürün satırının stok kartını KURŞUN KALEM yap (miktar aynı), kaydet. Program izin vermezse not et. |
| 9 | S10 fiş sil | En son **sair çıkış** fişini (çıkış no 6) sil. |
| 10 | S12 sayım | Yeni **mal sayımı**: KURŞUN KALEM sayılan **5**, Deneme Ürün sayılan **20**. Kaydet, sonra **stoğa aktar**. |
| 11 | S13 sayım fişi sil | 10'daki aktarımın oluşturduğu stok fişini (mal sayımı fişi) sil. |
| 12 | S13 sayım sil | 10'daki sayımı sil; sonra eski aktarılmamış sayımı (ilk denediğin) sil. |
| 13 | S15 depo | Yeni depo **02 Yan Depo** aç; KURŞUN KALEM **1 KUTU** Merkez → Yan Depo **depo transferi** yap. |

Atlananlar (sonra): S16 lot/seri (demo verisi yok), ana birim değiştirme, "durdur" kipi.

## Denetim kayıtları

| Ad | Ne | Sonuç |
|---|---|---|
| `data/denetim/stok-recete-1-codex.md` | Codex, reçete (bölüm 1–8) + 25 trigger/SP | 15 bulgu; doğrulama sonucu [reçetede](yazma-stok.md#denetim-bulgular-tur-1) |
| `data/denetim/stok-recete-1-claude.md` | Claude alt ajanı, aynı malzeme, Codex'i görmeden | aynı yerde |

Yeni denetim:

```powershell
cd verim-wiki
.venv\Scripts\python.exe -I tools\codex_denetim.py --ad stok-recete-2 --belge docs/api/yazma-stok.md --nesne-tablo STOKFISI STOKFISIDT STOKKART --kuru
```

`--kuru` önce yalnız istemi üretir ve tarar; sonra `--kuru` olmadan çalıştırılır. Codex CLI: `C:\Users\USER\npm-global\codex.cmd`, proje sahibinin ChatGPT hesabıyla girişli; her çalıştırma o hesabın kullanımından düşer.

## Kod ve otomatik yazma testi (G3, G5)

Kod `verim-rapor/src/VerimApi`: `Altyapi/YazmaVeritabani.cs` (bütün yazmalar buradan geçer) ve `Moduller/StokYazma/`. Yazma bölümü varsayılan **kapalı**. `Verim:Yazma:Acik` açıkken bile yalnız `Verim:Yazma:IzinliVeritabanlari` listesindeki veritabanlarına yazılır; liste boşsa API açılmaz.

| Uç | Yetki | Reçete | Programdan bilinçli fark |
|---|---|---|---|
| `POST /entegrasyon/stok/kart` | `StokEkleme` | 1 | kod zorunlu, kilit altında tekrar denetimi; `ENVANTEREDERI` yazılmaz; etiket temizliği yok; `KDVDURUMU` yalnız `Kdv_H` |
| `PATCH /entegrasyon/stok/kart/{id}` | `StokDegistirme` | 9, 9b | `SatirVerNo` zorunlu (başkası değiştirdiyse 409); `ENVANTEREDERI` yazılmaz |
| `DELETE /entegrasyon/stok/kart/{id}[?satirVerNo=]` | `StokSilme` | 3 | `satirVerNo` isteğe bağlı: verilirse kart o sürümde değilse 409 (program silmede sürüm denetlemiyor). fatura/fiş/sipariş dışında sayım, üretim, takım, seri/lot, pazar yeri eşlemesi de denetlenir (FK yok, yetim kalırdı) |
| `POST /entegrasyon/stok/kart/{id}/birim` | `StokDegistirme` | 9c | `EFaturaBirimi` zorunlu (UN/ECE kodu) |
| `POST /entegrasyon/stok/liste` | `StokEkleme` | 1, 9b | aynı değer varsa var olanı döner |

Ortak kurallar `YazmaVeritabani`'nda: tek transaction, `XACT_ABORT`, `CONTEXT_INFO` sıfırlama, satır sayısı `@@ROWCOUNT` ile (trigger satırları sayılmaz), `sp_getapplock` kilit, SQL hatası 547/2601/2627 → 409, kilitlenme ve zaman aşımı → 503, `TABLODEGKISI` ve `SILINEN` aynı transaction'da.

**Otomatik test** (`tools/yazma_test.py`):

1. `PC\MASTER` üzerindeki test kopyasını (`test_Verim_1`, `test_VerimSQL`) taban yedeğinden geri yükler.
2. API'yi çağırır: 16 adım; başarılı istekler ve reddedilmesi gerekenler (400/404/409).
3. Önce ve sonra tablo görüntüsünü karşılaştırır: yalnız beklenen tablolar mı değişti (reddedilen istek iz bırakmamalı), API'nin yazdığı satır programın yazdığı satırla kolon kolon aynı mı.

```powershell
# 1. API (launch profili yazma-test, port 5090; yalnız test_Verim_1'e yazar)
cd verim-rapor; dotnet run --project src/VerimApi --launch-profile yazma-test
# 2. Test
cd verim-wiki; .venv\Scripts\python.exe -I tools\yazma_test.py
```

İlk sonuç (2026-12-12): **BAŞARILI.** 16/16 adım beklenen HTTP kodunu verdi. Bütün denetimler geçti:

- yalnız beklenen tablolar değişti;
- `STOKKART` (155 kolon), `TABLODEGKISI`, `BIRIMTANIMDT` ve `SILINEN` satırları programın yazdığıyla aynı (bilinçli farklar hariç);
- hareketli kartın reddedilen silmesi fiyat/barkod silmedi (transaction geri alındı).

Sınır: karşılaştırma demo verisindeki tek örneğe dayanıyor (kart 2, birim 3); toplu izleme oturumunun reçeteleri geldikçe senaryo eklenir.
