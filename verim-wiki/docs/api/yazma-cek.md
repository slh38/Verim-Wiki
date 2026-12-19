# Yazma: çek ve senet reçeteleri

Yöntem diğer modüllerle aynı ([Yazma: banka](yazma-banka.md)): Fornext Master demo (`Verim_1`), işlemler ERP ekranından yapıldı (2026-12-19, 16:58–17:09), SQL izlemesi (`demo_iz.py`) ve her adımda görüntü farkı (`esitlik.py`, `cek-1`).

Kanıt: [`data/esitlik/cek-1.md`](../../data/esitlik/cek-1.md) (2026-12-19, ✅ ERP = API = Günlük; 10 ERP adımı, 29 ret).

## Yapı

Her hareket bir **bordro**dur:

| Tablo | İçerik |
|---|---|
| `CEKBORDRO` | Başlık: cari ya da banka hesabı, toplam, ortalama vade |
| `CEKKART` | Evrakın kendisi (çek/senet). Girişte ve kendi çekimiz yazılırken açılır; `DURUMKODU` son durumu |
| `CEKBORDRODT` | Evrakın bu bordrodaki hareketi. Son hareketi `CanDelete = 1`, öncekiler 0 |

| API ucu | Ekrandaki yol | `ISLEMKODU` | Evrakın yeni durumu | Başlık | Etki |
|---|---|---|---|---|---|
| `cek/giris`, `senet/giris` | Çek / Senet Giriş | `CK_CekGiris`, `CK_SenetGiris` | `Portfoyde` | `ALACAK` | Cari alacaklanır |
| `cek/cikis`, `senet/cikis` | … Çıkış (Cari Hesaba) | `CK_CekCikisCH`, `CK_SenetCikisCH` | `CiroEdildi`; kendi çekimiz `KendiCekimiz` | `BORC` | Cari borçlanır |
| `cek/bankaya-ver`, `senet/bankaya-ver` | … Çıkış (Banka Tahsil) | `CK_CekCikisBT`, `CK_SenetCikisBT` | `Tahsilde` | `BORC` | Banka toplamı değişmez |
| `cek/tahsil`, `senet/tahsil` | Bankadan Çek / Senet Tahsil | `CK_CekTahsilBanka`, `CK_SenetTahsilBanka` | `TahsilEdildi` | `BORC` | `BANKAISLEM` giriş (`BN_CekTahsil`, `BN_SenetTahsil`) |
| `cek/odeme` | Bankadan Cek Odeme | `CK_CekOdemeBanka` | `Odendi` | `ALACAK` | `BANKAISLEM` çıkış (`BN_CekOdemeBanka`) |

`senet/bankaya-ver` ve `senet/tahsil` ERP'de **izlenmedi**: çekin aynısı; sabitleri (`ISLEMTIPI`, kod, banka satırı açıklaması) bir müşterinin 5 + 5 bordrosuyla karşılaştırıldı.

## Ekleme

**Sıra:** `INSERT CEKBORDRO` → trigger: cari borç/alacak ve `SONISLEMTRH`, tahsil/ödemede `BANKAISLEM` satırı → yeni evrak başına `INSERT CEKKART` → evrak başına `INSERT CEKBORDRODT` → trigger: `CEKKART` durumu ve devir hesabı, önceki hareketin `CanDelete = 0`'ı, `CEKKART_upt` → `INSERT TABLODEGKISI ('CEKBORDRO ')` → tahsil/ödemede `UPDATE BANKAISLEM SET ACIKLAMA = 'Bordro : <seri> - Evrak No:<no>,<no>'`.

- `ORTALAMAVADE`: tutar ağırlıklı ortalama, gün kesri atılır.
- `Plasiyer_FID`: carili türde NULL, bankalı türde `-1`.
- `CEKKART`: müşteri evrakı `ALACAK`, kendi çekimiz `BORC`. Vade `TARIH`; `DONEMNO` ve `DONEMI` (ay adı) vadeden, `AnimsaTarih` = vade. `BORCLUADI` boşsa cari adı. Kendi çekimizde banka adı, şube, hesap no ve borçlu adı banka kartından.
- `CEKBORDRODT.CEKHRKNO`: yeni evrakta 0, seçilen evrakta NULL.
- Bordro seri no `BELGESERISI` önekiyle, `ISLEMKODU` başına sayaç.
- Kart seri no (`CEKKART.SERINO`): program aynı işlem kodundaki kartları `SERINO`'ya göre **metin** sıralar, sonuncuyu bir artırır; hiç yoksa `1`.

Seçim listesi (programın süzgeci): ciro ve bankaya vermede `Portfoyde`; tahsilde `Tahsilde` ya da `Teminatta` ve devir hesabı o banka; ödemede o bankanın `KendiCekimiz` çekleri.

## Silme

Program önce `CanDelete = 0` satır arar; varsa "Çek bordrosunda hareket gören satırlar olduğundan silme iptal edildi." Yoksa `DELETE CEKBORDRO` → trigger: cari toplamı, banka satırı, bordro satırları, evrak bir önceki durumuna; ilk hareketiyse `CEKKART` da silinir → `INSERT SILINEN ('CEKBORDRO', id, ISLEMKODU)`.

## 🟧 Bulgular (program hataları; düzeltilmedi)

1. **Çek ödemesinde TL tutarı 0:** `TGR_CEKBORDRO_After_Insert`, `CK_CekOdemeBanka` satırında `DOVIZALACAK/TLALACAK`'a `DOVIZBORC`'u yazıyor (boş → 0). `ALACAK` ve banka toplamı doğru. Müşterilerde `BN_CekOdemeBanka` satırlarının neredeyse hepsi böyle (31/31, 1/4). `TLALACAK` okuyan rapor bu ödemeleri görmez.
2. **Geçici numara çakışması:** yeni evrak satırı negatif geçici numarayla yazılır, trigger kartı `CEKKART.TMP_Serino` ile bulur. Bu numara eski kartlarda tekrarlanıyor (bir müşteride 106, diğerinde 46 numara); yanlış karta bağlanabilir. Bakılan üç müşteride bozulmuş kart bulunmadı.
3. **Kart seri no tekrarı:** metin sıralamasında "9" > "10" olduğundan 9'dan sonra hep 10 öneriliyor (bir müşteride 18 tekrarlı numara).
4. **Genel temizlik:** program her kayıttan sonra hareketi olmayan **bütün** `CEKKART` kayıtlarını siliyor. Müşterilerde hareketsiz kart yok.
5. Bordro düzenlemede trigger banka satırının `SERINO`'sunu NULL yapıyor (trigger tanımından; izlenmedi).

## API (`CekYazma/`)

Uçlar `/entegrasyon/cek/…` ve `/entegrasyon/senet/…`:

| Uç | Yetki |
|---|---|
| `POST giris`, `POST cikis`, `POST bankaya-ver` | `CekSenetEkleme` |
| `POST tahsil` | `CekTahsil` / `SenetTahsil` |
| `POST cek/odeme` | `CekOdeme` |
| `DELETE bordro/{id}` | `CekSenetSilme` |

Eklemelerde `Idempotency-Key` zorunlu. Bir bordroda en çok 200 evrak.

### Programdan bilinçli farklar

- Satıra gerçek `CekKart_FID` yazılır, `TMP_Serino` boş kalır (bulgu 2).
- Kullanılmış kart seri no atlanır (bulgu 3); istenirse `seriNo` gönderilir.
- Genel temizlik yapılmaz (bulgu 4). Cari `DurumKodu = 'Aktif'` gönderilmez (kasadaki karar).
- Banka, cari ve evrak kartları kilitlenir; aynı evrak aynı anda iki bordroya giremez (program kilitlemez).
- Banka satırı açıklaması 100 karakterde kesilir (çok evraklı bordro).

### Varsayılan kararlar

1. Yalnız TL. Müşterilerde dövizli çek/senet yok.
2. Aynı numaralı çek kabul edilir; yalnız tıpatıp aynısı (cari, no, vade, tutar) ve aynı hesaptan aynı numaralı **kendi çekimiz** reddedilir (409).
3. Evrak no ve vade zorunlu (müşterilerde boş olan yok).
4. Onaylı ya da muhasebeye aktarılmış (`Muhasebe` dolu) bordro silinmez (409). Program silmeye izin veriyor ve muhasebe hareketini de siliyor.
5. Bordro düzenlenmez: silip yeniden girilir.
6. Kendi senedimiz, teminata verme, iadeler, karşılıksız, kasadan tahsil/ödeme kapsam dışı (müşterilerde birkaç kayıt ya da hiç yok). Bu türden bordro bu uçlarla silinmez (400).
7. Dövizli cariden alınan TL çek (`CARIKURU` dolu; bir müşteride dört bordro) seçilemez ve bordrosu silinemez (400).

## Codex denetimi `cek-yazma-1` (2026-12-19)

| # | Bulgu | Durum |
|---|---|---|
| K1, Y1, Y3 | Bağlı banka hareketinin yalnız sayısına bakılıyordu; dekont, proje, POS ve satır bağları denetlenmiyordu | ✅ Kod, hesap, yön, tutar ve bağlar doğrulanır, tutmazsa 400; banka hareketi onaylı/muhasebeli ise 409 |
| K2 | `MUHHAREKET` kaydı, başlıkta `Muhasebe` boşken de olabilir; trigger onu da siler | ✅ 409. Veride var: iki müşteride 3 bordro |
| K3 | Önceki hareketi eksik evrakın bordrosu silinirse kart da silinir | ✅ Hareketi olmayan evrak seçilemez; önceki hareket bulunması gereken bordro silinmez |
| Y2 | Silmede başlık–satır–kart tutarlılığı bakılmıyordu | ✅ Adet, toplam, yön, işlem kodu, tür ve durum eşleşmeli |
| Y4 | Denetim ile silme arasında başka program banka satırı bağlayabilir | 🟨 Sınır: bordroya banka satırını yalnız başlık trigger'ı bağlıyor; tabloyu kilitlemek ERP'yi durdurur |
| Y5 | ERP, seçtiği çeki kaydederken durumunu yeniden sormuyor: API ile aynı anda iki bordroya girebilir | 🟨 Sınır (ERP'nin davranışı; iki ERP kullanıcısı için de geçerli). API'nin kendi içinde engellendi |
| Y6 | Banka ucundan çek hareketi silinebilir mi | Zaten reddediliyor (`BankaYazmaKomutlari`) |
| O1 | Toplam `decimal(18,6)`'yı aşabilir | ✅ 400 |
| O2 | Otomatik seri no, aynı istekte elle verileni tüketiyordu | ✅ Önce elle verilenler ayrılır |
| O3 | Türkçe harf karşılaştırması SQL'den farklıydı | ✅ |
| O4 | Silmede kart kilit sırası garanti değildi | ✅ Artan sırayla tek tek |
| O5 | Kuru dolu TL evrak reddediliyor | 🟨 Varsayılan karar 7 |

Yeni silme koşulları beş müşteri veritabanında salt okunur sorguyla denendi: 573 bordroda tutarsız kayıt yok, yani meşru bordroyu reddetmiyor. Bu retlerin kendisi (K1–K3, Y1–Y3) eşitlik vakasında **sınanmadı**: demoda böyle kayıt üretilemiyor. Onaylı/muhasebeli bordronun 409'u da sınanmadı.

## Ek deneme (API, test kopyası)

Üç evraklı giriş → bankaya verme → ikisini tahsil (çek ve senet): banka satırı, açıklama (`Evrak No:1,2`) ve durumlar beklendiği gibi. Aynı çek için 8 eşzamanlı ciro: biri 201, yedisi 409. 8 eşzamanlı giriş: numaralar farklı. Hepsi silinince cari, banka ve satır sayıları başlangıca döndü.

## Rapora etkisi

Bulgu 1 yüzünden finans raporumuz çek ödemelerinin TL karşılığını 0 gösteriyordu. 2026-12-19'da düzeltildi: API bu satırlarda `ALACAK`'ı okur ([finans](finans.md)). Veritabanındaki değer değişmedi.
