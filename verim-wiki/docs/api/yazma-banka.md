# Yazma: banka reçeteleri

Yöntem kasa reçeteleriyle aynı ([Yazma: kasa](yazma-kasa.md)): Fornext Master demo (`Verim_1`), işlemler ERP ekranından yapıldı (2026-12-19, 15:29–15:35), SQL izlemesi (`demo_iz.py`) ve her adımda görüntü farkı (`esitlik.py`, `banka-1`).

Kanıt: [`data/esitlik/banka-1.md`](../../data/esitlik/banka-1.md) (2026-12-19, ✅ ERP = API = Günlük; 10 ERP adımı, 19 ret).

Başlangıç: hesap `01` (KREDİ KARTI, POS'lu) ve bu iş için ERP'den açılan `02` (ESITLIK VADESIZ, TL). Kart ekleme: `INSERT BANKAKART (HESAPNO, BANKA, HESAPADI, PARABIRIMI, POSVAR, POSAKTARIM, IslemKodu = 'BN_VadesizMevduat')`; kart yazma API'de yok.

## Ortak yapı: `BANKAISLEM` tek satır

`BORC` = bankaya giren, `ALACAK` = çıkan (cari tarafında ters). Banka ve cari toplamlarını trigger yazar; `SERINO` her `IslemKodu` için ayrı sayaçtır.

| API türü | Ekrandaki yol | `ISLEMTIPI` | `IslemKodu` | Kolon | Cari |
|---|---|---|---|---|---|
| `gelen` | Gelen Havale | `Gelen Havale` | `BN_GelenHavale` | `BORC` | `ALACAK` artar |
| `giden` | Giden Havale | `Gönderilen Havale` | `BN_GonderilenHavale` | `ALACAK` | `BORC` artar |
| `posTahsil` | Pos Kart Tahsil | `Pos Kart Tahsil` | `BN_PosKartTahsil` | `BORC` | `ALACAK` artar |
| `posOdeme` | Pos Kart Ödeme | `Pos Kart Ödeme` | `BN_PosKartOdeme` | `ALACAK` | `BORC` artar |
| `yatirilan` / `cekilen` | Banka İşlemi: Yatırılan / Çekilen | `Banka İşlemi` | `BN_BankaIslemi` | `BORC` / `ALACAK` | yok |
| `acilis` / `acilisKredi` | Açılış Kartı: Hesap Bakiyesi / Kredi Bakiyesi | `Açılış Kartı` | `BN_AcilisKarti` | `BORC` / `ALACAK` | yok |

`yatirilan` ve `acilisKredi` ERP'de izlenmedi: aynı formun öteki tutar alanı. Müşterilerde iki yön de var (açılışların 33'ü `ALACAK`, 79'u `BORC`).

## Ekleme

**Sıra:** `INSERT BANKAISLEM` → `TGR_BANKAISLEM_After_Insert` (`BANKAKART.BORC/ALACAK`, `CARIKART` borç/alacak ve `SONISLEMTRH`) → ayrı oturumdan `INSERT TABLODEGKISI ('BANKAISLEM ')` (sonda boşluk).

- Tutar `BORC/TLBORC/DOVIZBORC` (ya da `ALACAK` üçlüsü) kolonlarına aynen; kurlar NULL, `MASRAF = 0`, `IslemMasrafiTL = 0`, `Upt_Flg = 1`.
- Carili türlerde `CARIHESAPNO/ADI`, `CARIDOVIZI = 'TL'`, `Plasiyer_FID` NULL; carisiz türlerde bunlar yok, `Plasiyer_FID = -1`.
- POS türlerinde ek kolon `TaksitliToplam = tutar` (taksit sayısı boşken).
- Cari seçilince program yine `UPDATE CARIKART SET DurumKodu = 'Aktif'` gönderiyor; API göndermez (kasadaki karar).

## Düzenleme

`UPDATE BANKAISLEM SET` tutar kolonları, `MASRAF`, `POSORANI`, `DONEMNO`, `KrediCariKart_FID`, `IslemMasrafiTL` → trigger toplamları farkla düzeltir → `UPDATE TABLODEGKISI`. Sürüm kolonu ve kilit yok (son yazan kazanır).

## Silme

`DELETE BANKAISLEM` → trigger toplamlardan düşer, `BANKAISLEM_DEL`, `rpr_DELETEDRECORDS` → `INSERT SILINEN ('BANKAISLEM', id, …)`.

**🟧 Bulgu (program hatası):** banka ekranından silmede `SILINEN.IslemKodu`'na silinen banka işleminin kodu değil, ilgisiz bir kod yazılıyor (demoda iki silmede de `KS_Tahsil`). Müşterilerde de `BANKAISLEM` silmelerinde `FT_Alis`, `FT_Satis`, `CR_AcilisKarti`, `KS_Tahsil` gibi kodlar var; muhtemelen başka listede seçili kaydın kodu. `SILINEN` okunurken banka satırlarında `IslemKodu`'na güvenilmez (`BANKAISLEM_DEL` doğru). API işlemin kendi kodunu yazar.

## Virman

Form `BN_VirmanAlacak`: para **seçili hesaptan** "Paranın Aktarılacağı Hesap"a gider. Program tek satır yazar (`ALACAK`, `KarsiBankaKart_FID`, `CARIHESAPNO/ADI` = karşı hesap, `ISLEMTIPI 'Banka Virman Alacak'`); trigger karşı hesaba `BN_VirmanBorc` ayna satırını açar (`SERINO` NULL, `ISLEMTIPI` = kodun kendisi) ve iki satırı `KarsiBankaIslem_FID` ile bağlar. Müşterilerdeki 1.442 virmanın hepsinde ana satır `BN_VirmanAlacak`.

Silme: program seçili satırı siler, aynayı trigger siler. `rpr_DELETEDRECORDS`'a boş (`NULL`) satırlar da düşer (kasadaki bulgunun aynısı).

## API (`BankaYazma/`)

| Uç | İş | Yetki |
|---|---|---|
| `POST /entegrasyon/banka/islem` | Yukarıdaki türler | `BankaIslemleriEkleme` |
| `PATCH /entegrasyon/banka/islem/{id}` | Tutar değiştir | `BankaIslemleriDegistirme` |
| `DELETE /entegrasyon/banka/islem/{id}` | Sil | `BankaIslemleriSilme` |
| `POST /entegrasyon/banka/virman` | `bankaId` → `karsiBankaId` | `BankaIslemleriEkleme` |
| `DELETE /entegrasyon/banka/virman/{id}` | Virmanı iki satırıyla sil | `BankaIslemleriSilme` |

Eklemelerde `Idempotency-Key` zorunlu.

### Varsayılan kararlar

1. Yalnız TL hesap ve TL cari. Dövizli havale üç müşteride var (119, 61 ve 27 satır): ihtiyaç olunca ayrıca izlenecek.
2. Kasa, fatura, banka fişi, çek, taksit, kredi, masraf ya da POS aktarımına bağlı satır bu uçlarla değişmez ve silinmez (400). Kasadan yatan/kasaya aktarılan kasa uçlarıyla silinir.
3. POS ve virman tutarı düzenlenmez (izlenmedi): silip yeniden girilir.
4. Masraf, gider kartı, taksit, vade, özel kod, şube, satış elemanı alanları yok.
5. Geriye dönük tarih denetimi yok (`SECENEK.KASATARIH` kasaya ait; bankada ayarı yok). Programın davranışı izlenmedi.
6. Yetki: program ayrıca `BN_PosKartTahsilEkleme`, `BN_BankaIslemiEkleme` gibi kodlar tutuyor. Müşterilerde ana kodla farklı değerde satır yok; API yalnız ana kodları denetler.

Kapsam dışı: `POS Tahsil` / `POS Ödeme` (`POSTAHSIL` bütün müşterilerde boş), banka fişi (toplu; bir müşteride giden havalelerin %48'i), banka kredileri.

## Codex denetimi `banka-yazma-1` (2026-12-19)

| # | Bulgu | Durum |
|---|---|---|
| K1 | Proje dağılımı (`BAGLIPROJEDT`) olan satır denetlenmiyordu; `After_Update` yalnız `Belge_FID` ile güncellediği için aynı numaralı başka belgenin dağılımını bozabilir (trigger hatası) | ✅ Böyle satır reddedilir. Müşterilerde örneği yok |
| Y1, Y2, O2 | Ters yönlü bağlar (kasa, kredi detayı, başka virman) denetlenmiyordu | ✅ Reddedilir. Müşterilerde örneği yok |
| Y3 | Tutar üçlüsü eşit değilse trigger cari toplamını yanlış düzeltir | ✅ TL kolonu her satırda, döviz kolonu carili satırda eşit olmalı. Carisiz devir açılışlarında döviz kolonu boş: geçerli |
| Y4 | `IslemMasrafiTL` ve `POSORANI` sessizce sıfırlanıyordu | ✅ Dolu ise reddedilir (müşterilerde hep 0) |
| Y5 | Ayna satırının hesap toplamı, trigger'ın kendini yeniden çağırmasına (`RECURSIVE_TRIGGERS`) bağlı | ✅ Ayar kapalıysa virman yazılmaz. Bakılan bütün kopyalarda açık |
| O1 | Virman eklemede `BAGLIPROJEDT`, `BANKAKREDIDT` şema bekçisinde yoktu | ✅ |
| O3 | ERP önce satırı, API önce kartı kilitler: kilitlenme olabilir | 🟨 Sınır: transaction geri alınır, API "tekrar deneyin" döner |
| O4 | `BN_…Ekleme` alt yetkileri | 🟨 Varsayılan karar 6 |
| O5 | `Fatura_FID = 0` satırları gereksiz ret | Müşterilerde böyle satır yok; değişmedi |

Yeni ret koşullarının (K1, Y1–Y5, O2) kendisi eşitlik vakasında **sınanmadı**: demoda böyle satır üretilemiyor. Koşullar müşteri kopyalarında salt okunur sorguyla denendi.

Denetimde ayrıca: bağ sorgularındaki `HOLDLOCK` kaldırıldı (kolonlarda indeks yok, tabloyu bütünüyle kilitler). Aynı kalıp kasa modülünde duruyor (`KasaYazmaKomutlari`, `DEKONTISL` ve `POSTAHSILDT`); kasa virmanında `RECURSIVE_TRIGGERS` denetimi de yok.

Eski şemalar: bir müşteride `Fatura_UUID`, bir eski yılda `BAGLIPROJEDT` yok. Şema bekçisi doğrulanmamış sürümde yazmayı zaten durdurur.
