# Yazma: cari dekont ve virman

Yöntem cari kart reçeteleriyle aynı ([Yazma: cari](yazma-cari.md)): Fornext Master demo, işlemler ERP ekranından yapıldı (2026-12-19, 15:48–15:52), SQL izlemesi ve her adımda görüntü farkı.

Kanıt: [`data/esitlik/caridekont-1.md`](../../data/esitlik/caridekont-1.md) (2026-12-19, ✅ ERP = API = Günlük; 6 ERP adımı, 18 ret).

## Borç / alacak dekontu

Ekran: Cari İşlemler → cari seçili → Borç Dekontu / Alacak Dekontu. `DEKONTISL`'de başlıksız tek satır (açılış kartının aynı yapısı).

| API türü | `ISLEMTIPI` | `ISLEMKODU` | Kolon (cariyle aynı yön) |
|---|---|---|---|
| `borc` | `Borç Dekontu` | `CR_BorcDekontu` | `BORC` |
| `alacak` | `Alacak Dekontu` | `CR_AlacakDekontu` | `ALACAK` |

- **Ekleme:** `INSERT DEKONTISL` (tutar `BORC/TLBORC/DOVIZBORC` üçlüsüne aynen, kurlar NULL, `DekontFisi_FID = 0`, `Plasiyer_FID = -1`, `Upt_Flg = 1`) → trigger cari toplamı → `INSERT TABLODEGKISI ('DEKONTISL ')`. `SERINO` her `ISLEMKODU` için ayrı sayaç. Açılış kartından farkı: `ISLEMTIPI` dolu, `Plasiyer_FID` −1 (açılışta NULL).
- **Düzenleme:** `UPDATE DEKONTISL` tutar kolonları, `DekontFisi_FID = 0`, `DONEMNO` → trigger toplamı farkla düzeltir → `UPDATE TABLODEGKISI`. Kilit/sürüm yok.
- **Silme:** `DELETE DEKONTISL` → `DEKONTISL_DEL`, `rpr_DELETEDRECORDS` → `INSERT SILINEN ('DEKONTISL', id, IslemKodu = '')`. Dekontta `IslemKodu` programda da boş yazılıyor.

## Cariler arası virman

Ekran: Cari İşlemler → Toplu İşlemler → Virman İşlemi (satır satır cari, borç/alacak; borç toplamı = alacak toplamı).

**Sıra:**

1. `INSERT DEKONTFISI (SERINO, TARIH, BORC, ALACAK, PARABIRIMI, ACIKLAMA, ISLEMKODU = 'CR_CariVirmanIslemi')`; borç ve alacak = toplam.
2. Her satır için `INSERT DEKONTISL` (`CR_VirmanBorc` / `CR_VirmanAlacak`, `DekontFisi_FID` = fiş, `SERINO` = fişinki, `ISLEMKURU = 0`). `ISLEMTIPI`, `SAAT`, `ACIKLAMA`, `VadeUygula` gönderilmez.
3. Satır başına `INSERT TABLODEGKISI ('DEKONTISL ')`; fiş başlığı için yok.

**Bulgu:** fişin açıklaması yalnız başlığa yazılır; satırın açıklaması elle girilmezse carinin hareketinde ve ekstresinde **boş** görünür.

**Silme** (fiş formu → Sil, iki onay): satırlar sondan başa `DELETE` + her biri için `SILINEN` (`IslemKodu` dolu) → `DELETE DEKONTFISI` (trigger `DEKONTFISI_DEL`; başlık için `SILINEN` yok).

**Müşterilerde:** beş müşterideki 1.387 virman fişinin 1.363'ü bir borç + bir alacak satırlı ve hepsi denk. Çok satırlı virman ender; bir müşteride 8.461 satırlı tek fiş var.

## API (`CariDekontYazma/`)

| Uç | Yetki |
|---|---|
| `POST /entegrasyon/cari/dekont` `{tur, cariId, tutar, aciklama?, tarih?}` | `CariFisleriEkleme` |
| `PATCH /entegrasyon/cari/dekont/{id}` `{tutar}` | `CariFisleriDegistirme` |
| `DELETE /entegrasyon/cari/dekont/{id}` | `CariFisleriSilme` |
| `POST /entegrasyon/cari/virman` `{borcluCariId, alacakliCariId, tutar, aciklama?, tarih?}` | `CariFisleriEkleme` |
| `DELETE /entegrasyon/cari/virman/{id}` (id = fiş) | `CariFisleriSilme` |

Eklemelerde `Idempotency-Key` zorunlu.

### Varsayılan kararlar

1. Yalnız TL cari ve TL işlem; dövizli dekont izlenmedi.
2. Virman iki satırlı: bir borçlu, bir alacaklı cari. Çok satırlı virman ve toplu dekont yok.
3. Virman düzenlenmez (izlenmedi): silip yeniden girilir. Dekontta yalnız tutar değişir.
4. Açıklama programdaki gibi yalnız virman başlığına yazılır.
5. Onaylı (`ONAY` dolu), proje, masraf, fason, bakım, fatura, sipariş, gider kartı ya da stok bilgisi olan dekont bu uçlarla değişmez ve silinmez (400).
6. Stok bilgisi, gider kartı, vade, özel kod, muhasebe kodu, satış elemanı, şube alanları yok. Ekstre notu (`CR_ExtreNotu`) kapsam dışı.
7. Program cari seçilince `UPDATE CARIKART SET DurumKodu = 'Aktif'` gönderir; API göndermez.

## Codex denetimi `cari-dekont-1` (2026-12-19)

| # | Bulgu | Durum |
|---|---|---|
| Y1 | Başka dekontun vade farkı bağı (`VFDekontisl_FID`) ters yönde denetlenmiyordu | ✅ Reddedilir (müşterilerde kolon boş) |
| Y2 | Bağ denetimiyle yazma arasında başka program bağ ekleyebilir | 🟨 Sınır: kolonlarda indeks yok, kilit bütün tabloyu tutar. Bu bağlar müşterilerde kullanılmıyor |
| Y3 | Virman silinirken fişe satır eklenirse satır başlıksız kalabilir | ✅ Başlıktan önce kalan satıra bakılır → 409. Yarış ayrıca sınanmadı |
| Y4 | Kilitten önce okunan carilerle silinen satırlar karşılaştırılmıyordu | ✅ |
| O1 | Başlık tutarı ve iki carinin farklı olması denetlenmiyordu | ✅ Müşterilerde başlığı tutmayan iki satırlı virman yok |
| O2 | `VadeFarki` dolu dekont | ✅ Reddedilir |
| O3 | `CARIDOVIZI` boş satır reddediliyor | Müşterilerde boş değer yok; değişmedi |
| O4 | Çok satırlı fiş, ret öncesi bütün carileri kilitliyordu | ✅ Kilitten önce reddedilir |

Koruma koşulu beş müşteri kopyasında salt okunur sorguyla denendi: 12.554 TL dekont ve virman satırının yalnız 5'i reddediliyor (3'ü stok bilgili dekont, 2'si onaylı virman). Reddin kendisi demoda böyle satır olmadığı için API isteğiyle **sınanmadı**.
