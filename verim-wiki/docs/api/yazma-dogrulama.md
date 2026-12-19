# Yazma doğrulama standardı (ERP = API = Günlük)

Her yazma uç noktası (ekle, düzenle, sil, belge) **aynı adımlarla** kanıtlanır. Bir işlem bu adımların hepsinden
geçmeden plan tablosunda ✅ olmaz ([yazma-plan.md](yazma-plan.md)). Araç: `tools/esitlik.py`; vaka dosyaları:
`config/esitlik_vakalari/`; kurallar: `config/esitlik_kurallari.yaml`; raporlar: `data/esitlik/<ad>.md`.
Karar: K16 ([index](index.md)).

## Neyi kanıtlıyoruz

Her adım **ayrı** karşılaştırılır: ERP'de her adımdan, API'de her istekten ve her tekrar denemesinden sonra görüntü
alınır. Yalnız baştaki ve sondaki görüntü karşılaştırılsaydı ekle→düzenle→sil zincirinde ara değerler net farkta
kaybolurdu (Codex `dogrulama-1` K01).

| # | Soru | Nasıl |
|---|---|---|
| A | API veritabanına ERP ile **aynı** satırları yazıyor mu? | Demo ve test kopyası aynı yedekten açılır. ERP adımı *k*'nin farkı (demo), eşlendiği API isteğinin farkıyla (test kopyası) tablo tablo, kolon kolon, tip duyarlı karşılaştırılır. Satırlar kimlikle eşlenir; yalnız bilinçli fark tablolarında içerikle |
| B | Günlük gerçeği anlatıyor mu? | İsteğin `IslemGunlugu` değişiklikleri, **o isteğin bağımsız önce/sonra görüntüsüyle** karşılaştırılır: her eklendi/silindi/değişti olayı veritabanında var ve değerleri aynı; vakada beklenen tablolarda ve günlüğe giren tablolarda değişen her satır günlükte var; aynı kayıt bir istekte iki kez geçmez; bilinmeyen olay türü yok |
| C | Ret yolları temiz mi? | Başarısız istek (409, 404…): veri farkı yok, `IslemGunlugu`'nda yok, `HataGunlugu`'nda tek satır |
| D | Tekrar güvenli mi? | Aynı `Idempotency-Key` ile ikinci istek: aynı yanıt, `Tekrar-Cevabi: evet`, tekrar öncesi/sonrası veri farkı yok, yeni günlük satırı yok |
| E | Şema doğrulanmış mıydı? | Her başarılı istekte `SemaSurum` dolu; istekler sırasında `SemaGunlugu`'nda `Durdur` yok |
| K | Kapsam tam mı? | Görüntüde atlanan (20.000 satır üstü) tablo, eksik görüntü, ERP adımı eşlenmemiş başarılı istek ya da vaka/istek kaydı yoksa sonuç **EKSİK KANIT** (başarısız) |

Açıklanmamış her fark testi düşürür. Bilinçli farklar gerekçesi ve wiki reçetesine bağlantısıyla
`esitlik_kurallari.yaml`'a yazılır; gerekçesiz kural eklenmez. Tablo kuralı (`TABLO.*`) dar olmalı: yalnız
`yalniz_erp` koşuluna uyan, ERP'de olup API'de olmayan eklenen satırları affeder; API fazlası, silme ve değişiklik
farkları her zaman farktır.

## Adımlar

| Adım | Komut / iş | Çıktı | Kim |
|---|---|---|---|
| 0. Reçete | İşlem ERP'de izlenmiş, `yazma-<modul>.md`'de reçetesi yazılı (XE izi + görüntü farkı) | Reçete bölümü | Claude |
| 1. Vaka | `config/esitlik_vakalari/<vaka>.yaml`: değişkenler, numaralı ERP adımları, API istekleri (`erp:` adım eşlemesi, beklenen HTTP, `gunluk.islem`, `gunluk.tablolar`; değişiklik yapmayan başarılı istekte `gunluk.degisiklik_yok: true`; retlerde `hata: "<kod ya da depo>"` ile ret nedeni de denetlenir: 403 başka sebepten dönmesin), **ret yolları** | Vaka dosyası | Claude |
| 2. Hazırla | `esitlik.py hazirla <vaka>-<n>` (eski görüntüleri siler) | Demo COPY_ONLY yedeği → `test_*` kopyaları, iki aynı başlangıç görüntüsü | araç |
| 3. ERP | Her ERP adımı demo ekranında, **her adımdan hemen sonra** `esitlik.py erp <vaka>-<n> <adım>` | `-erp-<adım>` görüntüleri | Claude (bilgisayar kullanımı) |
| 4. API | API `yazma-test` profiliyle çalışırken `esitlik.py api <vaka>-<n>` | Her istek ve tekrar sonrası görüntü, `data/esitlik/<ad>-api.json` (koşu kimliğiyle anahtarlar) | araç |
| 4b. API düzeltmesi | ERP adımları bittikten sonra API'de hata çıkarsa: kodu düzelt, `esitlik.py api-yeniden <vaka>-<n>` | Test kopyası aynı başlangıç yedeğinden yeniden açılır (yalnız son `hazirla`'nın koşusu), başlangıç görüntüsü ERP'ninkiyle yeniden sınanır, ERP görüntüleri korunur; istekler yeniden | araç |
| 5. Karşılaştır | `esitlik.py karsilastir <vaka>-<n>` (çıkış 0 = geçti) | `data/esitlik/<ad>.md`: A, B–E, eksik kanıt | araç |
| 6. Fark varsa | Sebep bulunur (reçete eksik, kod hatası, bilinçli fark). Kod ya da reçete düzeltilir, **2. adımdan** yeniden | Yeni rapor | Claude |
| 7. Denetim | Rapor + değişen kod/araç Codex'e (`codex_denetim.py`); bulgular `data/denetim/`, Claude koda karşı doğrular | Denetim notu | Codex + Claude |
| 8. Belgeler | Aşağıdaki "Güncellenecek belgeler" listesi | Belgeler güncel | Claude |

Notlar:

- Kimlikler iki tarafta aynı çıkar (aynı yedek, aynı kimlik sayaçları). ERP'de vakadaki sıradan farklı bir işlem
  yapılırsa (ör. yanlışlıkla ikinci kart) test geçersizdir; 2. adımdan başlanır. Hazırlık ile ERP adımı arasında uzun
  süre geçtiyse (demo başka iş için kullanılmış olabilir) hazırlık yenilenir.
- Demo veritabanları yalnız ERP ekranından değişir; araç demoya yalnız okuma ve COPY_ONLY yedek yapar.
- Ret yollarının hata kaydı SQL'e 30 sn'de bir aktarılır; araç ret varsa karşılaştırmadan önce bekler.

## Güncellenecek belgeler (her geçen vakadan sonra)

| Belge | Ne yazılır |
|---|---|
| `docs/api/yazma-<modul>.md` | Reçete bölümüne "Kanıt: `data/esitlik/<ad>.md` (tarih, geçti)", bulunan bilinçli farklar |
| `docs/api/yazma-plan.md` | İlgili satırın durumu ✅ ve rapor adı |
| Bu sayfa | Kanıt tablosu |
| `docs/api/yazma-gunluk.md` | Yeni işlem adı / günlüğe giren tablo / politika (izinli kolon) değiştiyse |
| `docs/api/index.md` | Yeni karar (K…) çıktıysa |
| `notes/firma/<TABLO>.md` | Veriyle doğrulanan kolon anlamı çıktıysa (`kaynaklar:`) |
| `verim-rapor/AGENTS.md` | Kod düzeni, kurallar değiştiyse (ürün reposu, ayrı commit) |
| Şema imzası | Yeni işlem yeni tablo/trigger'a dokunuyorsa `SemaBagimliliklariniBildir` + imza yeniden üretimi |

Son adım: `.venv/Scripts/mkdocs.exe build` hatasız.

## Vaka dosyası biçimi

Tam örnek: `config/esitlik_vakalari/stokyasam.yaml`.

```yaml
islem: StokKart yaşam döngüsü
kullanici: 1                 # geliştirme token'ı kullanıcısı (istek başına `kullanici:` ile değişir)
firma: 1
degiskenler: {KOD: "00004ESIT002", AD: "ESITLIK YASAM"}
erp: |                       # ERP ekranında sırayla; her adımdan sonra `esitlik.py erp <ad> <no>`
  1. Stok Kartları > Yeni Stok Ekle: ...
api:
  - ad: ekle
    yontem: POST
    yol: /entegrasyon/stok/kart
    govde: {kod: "{KOD}", ad: "{AD}", birimTanimId: 1, kdv: 10}
    beklenen: 201
    erp: 1                             # bu isteğin ERP adımı (A); başarılı her istekte zorunlu
    kaydet: {ID: id, SV: satirVerNo, DT1: satirlar.0.id}   # yanıttan sonraki isteklere değişken (noktalı yol: iç alan, liste sırası)
    gunluk: {islem: StokKartEkle, tablolar: [STOKKART]}
    # tekrar: false                    # tekrar denemesini kapatmak için (varsayılan açık)
  - ad: mükerrer kod (ret)
    yontem: POST
    yol: /entegrasyon/stok/kart
    govde: {kod: "{KOD}", ad: "BASKA", birimTanimId: 1, kdv: 10}
    beklenen: 409                      # ERP adımı yok; veri farkı yok, hata günlüğünde var
```

Her vakada en az şu ret yolları: mükerrer/çakışan kayıt (409), eski `satirVerNo` (409), olmayan kayıt (404); yetkisiz
kullanıcı (403): demoda **Adisyon (Kullanici_ID 3)** için `StokEkleme`, `StokDegistirme`, `StokSilme` ERP yetki ekranından
kapatıldı (2026-12-13, proje sahibi onayı); vakada `kullanici: 3`.

Not: demoda yeni açılan `Yetkisiz Test` (4) kullanıcısına program ne açılışta ne girişte `KULLANICIYETKI` satırı yazdı;
yetki ağacı boş, ERP onu her şeye izinli sayıyor (K14'ün ikinci kanıtı). 2026-12-14 (Faz 1, proje sahibi onayı): ERP yetki ekranında sağ tık **Yetki Güncelle** ağacı doldurdu, **Tümünü Kaldır** + Kaydet ile bütün kodlar kapatıldı → `VerimSQL.KULLANICIYETKI` firma 1 için 905 satır, hepsi `Yetki=0`. K14 ile satırsız kullanıcı izinli olduğundan yetkisiz testler artık bu kapalı satırlara dayanır (`yetki-1`). Yetki ekranında işaret fareyle değil
satır seçilip **boşluk** tuşuyla değişiyor.

## Yeniden koşu sınırı ve toplu yeniden koşu (2026-12-14)

Eskiden `esitlik.py api-yeniden <ad>` yalnız **son `hazirla` edilen** vakada çalışıyordu (başlangıç yedeği tekti). Başka vakada komut çıkıyor, ardından çalıştırılan `karsilastir` **eski API verisiyle** "geçti" gösteriyordu; 2026-12-14'te bu yüzden yazılan "yeniden koşuldu" kayıtları düzeltildi.

**Düzeltme:** `hazirla` artık her koşunun başlangıcını ayrı saklar (`esitlik_<koşu>_<db>.bak`, koşu başına ~31 MB); `api-yeniden` koşunun kendi yedeğinden açar, yedeği yoksa (2026-12-14'ten önceki koşular) hata verir.

**Toplu yeniden koşu (2026-12-14, ERP adımlarıyla baştan):**

| Önceki | Yeni koşu | Sonuç | Not |
|---|---|---|---|
| `stokyasam-3` | [`stokyasam-4`](../../data/esitlik/stokyasam-4.md) | ✅ ERP = API = Günlük | Yeni kural: stok kartı formu açılınca program `KULLANICIYETKI`'de `StokMaliyetiIzleme` → `StokFiyatIsleme` yapar (yetki.md açık soru 1); API VerimSQL'e yazmaz |
| `stokfis-1` | [`stokfis-4`](../../data/esitlik/stokfis-4.md) | ✅ | Kart 4'ün varsayılan birimi artık KUTU: çıkış satırı 4 KUTU × 20 oldu (ERP formunda birim klavyeyle değişmiyor); ESITLIK KALEM'in kart fiyatı geldiği için "fiyatsız" satıra 0 yazıldı. `stokfis-2/3` iki yanlış ERP girişiyle bozuldu (formda **F2 kaydedip kapatır**); demoda yanlış fişler 43, 45 silindi, fazladan giriş fişleri 42, 44 kaldı |
| `siparis-1` | [`siparis-2`](../../data/esitlik/siparis-2.md) | ✅ | |
| `teklif-1` | [`teklif-2`](../../data/esitlik/teklif-2.md) | ✅ | |
| `satisfatura` | [`satisfatura-2`](../../data/esitlik/satisfatura-2.md) | ✅ | Yeni kural: satış satırı maliyetin altındaysa program `FATURADT.KarDurum = -2` yazar (uyarı "Maliyet fiyatına ya da daha düşük satırlar var"); anlamı tam çözülmedi (-1 bilinmiyor; kâr ≤ 0 olup NULL kalan satırlar da var), ürün okumaz, API yazmaz (varsayılan karar) |
| `kdvdahil-2` | [`kdvdahil-3`](../../data/esitlik/kdvdahil-3.md) | ✅ | `KarDurum` kuralıyla |
| `siparisfatura-1` | [`siparisfatura-4`](../../data/esitlik/siparisfatura-4.md) | ✅ | İlk denemeler (`-2`, `-3`) boş fatura yüzünden yarıda kaldı ve silindi: liste satırında **shift+F10** açılan menü başka bir ızgaranın menüsü ("Diğerlerini Süz", "Toplu Onaylama"); oradaki Faturalandır formu satırsız açar. Satıra **sağ tıkla** açılan menü ("Seçimi Süz", "Belge Onayla") satırları getirir. Yetki nedeni değildi: kullanıcı 1'in kapalı "depo 2" satırı olmayan bir depoya ait (`DEPOLAR`'da yalnız 1 ve 3 var), yetki değiştirilmedi. Deneme siparişleri 1047, 1048 silindi |

## Denetim geçmişi

- `data/denetim/dogrulama-1.md` (Codex, ilk araç): 23 bulgu. En önemlisi: yalnız baş/son görüntü karşılaştırıldığı için ara
  değerler kanıtlanmıyordu → araç adım adım görüntüye geçirildi, `stokyasam-1` kısmi sayıldı.
- `data/denetim/dogrulama-2.md` (Codex, yeni araç): eski bulguların 4'ü kapandı, 11'i kısmen; 16 yeni bulgu (çoğu eksik ya
  da kurcalanmış kanıtla "geçti" yolu). Kapatılanlar: istek kaydı vakayla birebir (N01, N02), başlangıç eşitliği
  karşılaştırmada da (N05), ERP adım sırası (N06), tekrar kaydı zorunlu (N07), boş/dolu olmaması gereken eski-yeni
  değerler (N03, N09), `eklendi-sonra-silindi` yalnız vakada izinliyse (N04), günlük satırında anahtar = istek (N10),
  tekrarın kayıt no'su zorunlu (N11), tip duyarlı yanıt eşitliği (N12), tek taraflı değişen kolon (N13), tarih kesri
  (N14), ret beklemesinden sonra son görüntü (N15), başlık büyük/küçük harf (N16), koşu boyunca günlük satırı = başarılı
  istek sayısı (Y10), görüntüde kapsam bilgisi zorunlu (K06).
- **Öz-sınama** (2026-12-13): `stokyasam-2` kanıtı kopyalanıp bozuldu (boş liste, eksik istek, ERP adımı tekrarı, silinmiş
  tekrar kaydı, başka isteğin günlüğü, yanlış adım görüntüsü): araç altısını da reddetti.

## Bilinen sınırlar (Codex bulgularından açık kalanlar)

| Bulgu | Durum |
|---|---|
| Y04 ilk kolon kimlik sayılıyor; birleşik anahtar desteklenmiyor | Açık. Verim tablolarında ilk kolon `<Tablo>_ID`; birleşik anahtarlı tabloya yazan ilk işlemde katalogdan PK okunacak |
| Y05 içerikle eşlenen satırların başka tablolardaki referansları | Açık. Yalnız `rpr_DELETEDRECORDS` içerikle eşleniyor (referansı yok) |
| Y06/Y07/Y08 geniş dışlamalar (`ENVANTEREDERI`, `*_UUID`, `SAAT`, `KULLANICIZAMANI`) | Kısmen: tablo kuralı daraltıldı; kolon dışlamaları raporda tek tek görünür. Tablo/kolon bazına indirme belge işlemlerinde |
| Y09 günlük olayları `Verim_1`'e uygulanıyor | Açık: `VerimSQL`'e ya da başka firmaya yazan ilk işlemde (kullanıcı, firma) olaylara veritabanı eklenecek |
| O01 eşzamanlı istekler | Açık: aynı anahtar paralel ve aynı sürümle iki düzenleme vakası, fatura öncesi |
| O02 çok satırlı belgeler | Açık: fatura/fiş vakalarında başlık-satır, toplam ve ara satır hatasında tam geri alma zorunlu olacak |
| Y13 yetkisiz 403 | Kapandı (`stokyasam-3`: ekle/düzenle/sil 403, veri farkı yok, hata günlüğünde). Doğrulama hatası (400) vakası açık |
| N08 günlüğe girmeyen yan tablolar | Tasarım gereği: günlük yalnız izinli ana tabloları anlatır (`yazma-gunluk.md` politika); yan tablolar (TABLODEGKISI, SILINEN, rpr_DELETEDRECORDS) A ile ERP'ye karşı kanıtlanır |
| K05 tablo kuralında adet sınırı | Kısmen: koşul içerikle daraltıldı; adım başına beklenen adet henüz yok |
| Y03 `"1"` = `"1.00"` metin | Kabul: SQL tipi görüntüde yok; sayısal görünen metin kolonlar (kod alanları) baştaki sıfırla ayrışır |
| O03 pozitif şema doğrulaması | Kısmen: `SemaSurum` dolu ve `Durdur` yok; beklenen imza karşılaştırması yok |

## Kanıt tablosu

| Vaka | Tarih | Kapsam | Sonuç | Rapor (`data/esitlik/`) |
|---|---|---|---|---|
| stokkart-1 | 2026-12-12 | Ekleme, tek görüntü, günlük öncesi | EKSİK KANIT (yalnız A; araç yenilenince yeniden değerlendirildi) | `stokkart-1.md` |
| stokyasam-1 | 2026-12-12 | Ekle→düzenle→sil, yalnız baş/son görüntü | Kısmi (Codex `dogrulama-1`: ara değerler kanıtlanmadı) | — (eski araçla, silindi) |
| stokyasam-2 | 2026-12-13 | Ekle→düzenle→sil adım adım + 4 ret yolu + 3 tekrar | ✅ ERP = API = Günlük | `stokyasam-2.md` |
| stokyasam-3 | 2026-12-13 | stokyasam-2 + yetkisiz kullanıcıyla ekle/düzenle/sil (3 × 403) | ✅ ERP = API = Günlük | `stokyasam-3.md` |
| cariyasam-1 | 2026-12-13 | cari ekle/düzenle/sil | ❌ ERP 1. adım Escape yolundan kaydedildi (`TABLODEGKISI` yazılmadı); silindi, program bulgusu `yazma-cari.md`'de | — |
| cariyasam-2 | 2026-12-13 | cari ekle/düzenle/sil + 3 × 403 + 7 ret yolu | ✅ ERP = API = Günlük | `cariyasam-2.md` |
| cariyasam-3 | 2026-12-13 | cariyasam-2, Codex `cari-yazma-1` düzeltmelerinden sonra (VNO kilidi, gizli kolon özet zorunluluğu) | ✅ ERP = API = Günlük | `cariyasam-3.md` |
| cariacilis-2 | 2026-12-13 | cari açılış ekle/sil + 2 × 403 + 4 ret yolu | ❌ tek fark `TABLODEGKISI.DOSYAADI` (program `'DEKONTISL '`); API düzeltildi | — |
| cariacilis-3 | 2026-12-13 | cariacilis-2, `DOSYAADI` ve Codex `cari-acilis-1` düzeltmelerinden sonra | ✅ ERP = API = Günlük | `cariacilis-3.md` |
| kasaislem-1 | 2026-12-13 | kasa açılış, tahsil → tutar düzenle, ödeme → sil + 3 × 403 + 4 ret yolu | ✅ ERP = API = Günlük (ilk API koşusu `TABLODEGKISI.DOSYAADI` boşluğunda düştü; düzeltip `api-yeniden`) | `kasaislem-1.md` |
| kasafis-1 | 2026-12-13 | toplu tahsil fişi → sil, toplu ödeme fişi, gider kartıyla ödeme + 2 × 403 + 6 ret yolu | ✅ ERP = API = Günlük (ERP adımlarından sonra API yazıldı, `api-yeniden`; Codex düzeltmelerinden sonra yeniden geçti) | `kasafis-1.md` |
| kasavirman-1 | 2026-12-13 | virman → sil, bankaya yatan → sil, bankadan çekilen + 2 × 403 + 10 ret yolu | ✅ ERP = API = Günlük (ilk koşuda trigger'ın açtığı ayna satırı günlükte yoktu; düzeltildi; Codex düzeltmelerinden sonra yeniden geçti) | `kasavirman-1.md` |
| kasadoviz-1 | 2026-12-13 | döviz alış → sil, döviz satış + 3 × 403 + 9 ret yolu (kursuz istek: tablodan kur) | ✅ ERP = API = Günlük (Codex düzeltmelerinden sonra yeniden geçti) | `kasadoviz-1.md` |
| siparis-1 | 2026-12-13 | alınan sipariş ekle → düzenle → sil, verilen sipariş (KUTU) + 3 × 403 + 8 ret yolu | ✅ ERP = API = Günlük (Codex düzeltmelerinden sonra yeniden geçti) | `siparis-1.md` |
| teklif-1 | 2026-12-13 | verilen teklif → siparişe dönüştür, ikinci teklif → sil + 2 × 403 + 3 ret yolu | ✅ ERP = API = Günlük (numara düzeltmesi ve Codex düzeltmelerinden sonra) | `teklif-1.md` |
| iptal-1 | 2026-12-13 | alınan ve verilen sipariş iptali + 403 + faturalı 409 + olmayan 404 + tekrar iptal 409 + iptal edilmişi düzenleme 409 | ✅ ERP = API = Günlük (satır yeniden yazım ve Codex düzeltmelerinden sonra) | `iptal-1.md` |
| fatura-1 | 2026-12-13 | alış faturası (satır indirimi + dip iskonto) + 403 + olmayan cari 404 + tanımsız birim 400 + geçersiz indirim 400 | ✅ ERP = API = Günlük (`OncekiAlis` düzeltmesinden sonra) | `fatura-1.md` |
| satisfatura | 2026-12-13 | satış faturası, nakit kapatma + 403 + satışta dip iskonto 400 + alışta kapatma 400 + olmayan kasa 404 + stok mevcudu 409 | ✅ ERP = API = Günlük (`IS_IRSALIYEDEN`, `SATIRKARORANI` düzeltmelerinden sonra) | `satisfatura.md` |
| kdvdahil-1 | 2026-12-14 | KDV dahil satış ve alış faturası (dip %5), alınan ve verilen sipariş, dahil sipariş düzenleme 400 | ✅ ERP = API = Günlük (`SEVIYE` düzeltmesinden sonra; `EDITTEMP` gerekçeli) | `kdvdahil-1.md` |
| faturayuvarlama-1 | 2026-12-14 | KDV hariç kesirli tutarlar: alış (iki satır, kesirli indirim, dip %5) ve satış (`kdvDahil: false`) | ✅ ERP = API = Günlük (alış birim maliyeti kesme, satış maliyeti `FN$SonAlisMaliyetiTarihli` düzeltmelerinden sonra) | `faturayuvarlama-1.md` |
| siparisfatura-1 | 2026-12-14 | alınan sipariş → tam satış faturası; verilen sipariş → kısmi alış (farklı birim) → kalan (kapanış) + 403 + 3 × 400 + 404 + 3 × 409 | ✅ ERP = API = Günlük (`''`/0 başlatma ve `SEVIYE` düzeltmelerinden sonra) | `siparisfatura-1.md` |
| faturaduzen-1 | 2026-12-14 | alış (dip iskontolu) fiyat + miktar düzenleme, satış miktar düzenleme, siparişten satış silme (sipariş yeniden açılır), KDV dahil alış silme + 2 × 403 + 2 × 404 + 3 × 400 + 3 × 409 | ✅ ERP = API = Günlük (ilk koşuda; Codex düzeltmelerinden sonra yeniden) | `faturaduzen-1.md` |
| stokfiyat-1 | 2026-12-14 | satış fiyatı değiştirme, fiyatsız karta satış + alış fiyatı, barkod ekleme, barkod silme + 403 + 2 × 404 + 5 × 400 + 2 × 409 | ✅ ERP = API = Günlük (günlük politikası ve Codex düzeltmelerinden sonra) | `stokfiyat-1.md` |
| stokfis-1 | 2026-12-14 | sair giriş (KUTU + Adet, iki satır), sair çıkış (fiyatlı + fiyatsız) + 2 × 403 + 404 + 3 × 400 | ✅ ERP = API = Günlük (`SEVIYE` gerekçeli; Codex düzeltmelerinden sonra yeniden) | `stokfis-1.md` |
| fisduzen-1 | 2026-12-14 | sair giriş düzenleme (miktar + fiyat), sair çıkış silme, sair çıkış düzenleme + 2 × 403 + 2 × 404 + 3 × 400 | ✅ ERP = API = Günlük (Codex düzeltmelerinden sonra yeniden; stokfis-1 da yeniden geçti) | `fisduzen-1.md` |
| sayim-1 | 2026-12-14 | depo sayımı, stoğa aktarma, sayım fişi silme (bağ NULL: bilinçli fark), sayım silme, depo transferi ve silmesi + 6 × 403 + 2 × 409 + 3 × 400 + 1 × 404 | ✅ ERP = API = Günlük (Codex düzeltmelerinden sonra yeniden) | `sayim-1.md` |
| stokbirim-1 | 2026-12-14 | karta ek birim (KOLİ = 12), grup değeri, grup atama, pasif, aktif + 2 × 403 + 5 × 409 + 10 × 400 + 2 değişikliksiz 200 (Codex `kart-yazma-1` düzeltmeleri dahil). `stokyasam-3` sonra `stokyasam-4` olarak yeniden koşuldu ✅; kart silmenin yeni kodu test kopyasında elle sınandı: fiyatlı+barkodlu kart 204, fiyat/barkod günlükte; karta özel birimli kart 409 | ✅ ERP = API = Günlük | `stokbirim-1.md` |
| uctanuca-1 | 2026-12-14 | Faz 7 uçtan uca: stok kartı → cari → alınan sipariş → alış faturası → siparişten nakit satış faturası → kasadan ödeme + stoksuz satış 409; son durum (stok, maliyet, cari, kasa, sipariş) doğrudan SQL ile birebir | ✅ ERP = API = Günlük (sipariş `VADESI` düzeltmesinden ve Codex Y3–Y5 düzeltmelerinden sonra). Bu düzeltmelerden sonra `siparis-2`, `teklif-2`, `satisfatura-2`, `kdvdahil-3`, `siparisfatura-4` yeniden koşuldu ✅ (yukarıda "Yeniden koşu sınırı"); ara durumlar `tools/uctanuca_ozet.py` | `uctanuca-1.md` |
| yetki-1 | 2026-12-14 | Faz 1 T5: 40 yazma ucunun hepsi (43 istek) bütün kodları kapalı kullanıcı 4 ile 403; 6 istek kapalı depo 2 ile kullanıcı 1 (fatura, sipariş, stok fişi, sayım, transferin iki yönü); Codex `yetki-yazma-1` sonrası 5 istek: satırsız depo (K1), kasa yetkisi kapalıyken nakit satış (K3), olmayan fatura/sipariş/fiş 404 yerine 403 (Y1). Her istekte ret nedeni (`hata`) denetlendi. ERP adımı yok | ✅ ERP = API = Günlük: 54/54 doğru kod/depoyla 403, hiçbir istek veri değiştirmedi, işlem günlüğünde satır yok, hata günlüğünde 54 × Reddedildi | `yetki-1.md` |
| kdvdahil-2 | 2026-12-14 | kdvdahil-1, maliyet düzeltmesi ve Codex O2'den sonra (düzenleme reddi iki satırla) | ✅ ERP = API = Günlük | `kdvdahil-2.md` |
| stokyasam-4 | 2026-12-14 | stokyasam-3'ün ERP adımlarıyla yeniden koşusu (kart ekle/düzenle/sil + ret yolları), Faz 1 yetki ve `kart-yazma-1` kodu | ✅ ERP = API = Günlük (`KULLANICIYETKI.YetkiKodu` gerekçeli) | `stokyasam-4.md` |
| stokfis-4 | 2026-12-14 | stokfis-1'in yeniden koşusu, 2.5/2.6 ve Faz 1 kodu; çıkış satırı 4 KUTU × 20, fiyatsız satır 0 | ✅ ERP = API = Günlük | `stokfis-4.md` |
| siparis-2 | 2026-12-14 | siparis-1'in yeniden koşusu, Faz 7 (`VADESI`, Y3–Y5) ve Faz 1 kodu | ✅ ERP = API = Günlük | `siparis-2.md` |
| teklif-2 | 2026-12-14 | teklif-1'in yeniden koşusu | ✅ ERP = API = Günlük | `teklif-2.md` |
| satisfatura-2 | 2026-12-14 | satisfatura'nın yeniden koşusu (maliyet altı satış) | ✅ ERP = API = Günlük (`FATURADT.KarDurum` gerekçeli) | `satisfatura-2.md` |
| kdvdahil-3 | 2026-12-14 | kdvdahil-2'nin yeniden koşusu | ✅ ERP = API = Günlük | `kdvdahil-3.md` |
| siparisfatura-4 | 2026-12-14 | siparisfatura-1'in yeniden koşusu (tam, birim değiştirerek kısmi, kapanış + retler) | ✅ ERP = API = Günlük | `siparisfatura-4.md` |
| banka-1 | 2026-12-19 | gelen havale → düzenle, giden havale → sil, virman → sil, banka işlemi (çekilen), POS kart tahsil ve ödeme, açılış + 5 × 403 + 4 × 404 + 10 × 400 | ✅ ERP = API = Günlük (`SILINEN.IslemKodu` gerekçeli) | `banka-1.md` |
| caridekont-1 | 2026-12-19 | borç dekontu → düzenle, alacak dekontu → sil, cariler arası virman → sil + 5 × 403 + 5 × 404 + 8 × 400 | ✅ ERP = API = Günlük | `caridekont-1.md` |
| iadefatura-1 | 2026-12-19 | satış ve alış iade faturası → düzenle, KDV dahil satış ve alış iadesi → sil, değişikliksiz düzenleme + 4 × 403 + 6 × 400 + 2 × 404 + 1 × 409 | ✅ ERP = API = Günlük (`EDITTEMP`, `KimlikTmp` gerekçeli) | `iadefatura-1.md` |
| cek-1 | 2026-12-19 | çek girişi (2 çek), cariye çıkış (ciro + kendi çekimiz), bankaya verme, bankadan tahsil, bankadan ödeme → sil, senet girişi → sil, senet cirosu → sil + 7 × 403 + 10 × 400 + 4 × 404 + 8 × 409 | ✅ ERP = API = Günlük (`CEKKART.TMP_Serino`, `TMP` gerekçeli) | `cek-1.md` |
