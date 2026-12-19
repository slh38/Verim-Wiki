# Yazma: fatura reçeteleri

İade faturaları ayrı sayfada: [Satış ve alış iade faturası](yazma-iade-fatura.md).

Yöntem stok/cari/kasa reçeteleriyle aynı ([Yazma: stok](yazma-stok.md) → Yöntem): Fornext Master demo (`Verim_1`), işlemleri **Claude ERP'yi kendisi kullanarak** yaptı (2026-12-12, 16:18–16:22), SQL izlemesi + anlık görüntü farkı (`oturum2-ara5` → `oturum2-ara10`). İşlem listesi: [Fornext tanıtım videoları](../inceleme/06-fornext-videolar.md) (F1–F3, F9). Fatura okuma tarafı: [Fatura iş akışı](../akislar/fatura.md).

Başlangıç: cari 4 "Deneme Tedarikci AS" (satıcı, uydurma ad), cari 1 "PERAKENDE SATIŞ", stok 4 (KURŞUN KALEM, ana birim Adet, KUTU = 10 Adet), stok 1 (Deneme Ürün, Adet), kasa 1 NAKİT.

## Genel yapı

Bir fatura üç tabloya yazılır; **program yalnız ilk ikisini yazar**, gerisini trigger'lar yapar:

| Tablo | Kim yazar | Not |
|---|---|---|
| `FATURA` (başlık) | program | `INSERT` + hemen ardından ikinci bir `UPDATE` (`DONEM`, `NETBORC/NETALACAK`, `TL…`, `DOVIZ…`, `DONEMNO`) |
| `FATURADT` (satırlar) | program | satır türleri: `Stok`, `Hizmet`, `Masraf`, `Iskonto`, `Muhtelif` |
| `IRSALIYE` (başlık) | `TGR_FaturaDT_After_Insert` | faturanın **otomatik irsaliyesi**: `ISLEMKODU 'IR_Alis'/'IR_Satis'`, `DRM = 'F'`, `Fatura_FID`; satırların `Irsaliye_FID`'i buna bağlanır |
| `STOKKART` toplamları | `TGR_FaturaDT_After_Insert`; programın çağırdığı `SP$FaturaAfterInsertTriggerYerine` | `GIREN/CIKAN/MEVCUT`, `ALISFIYATI`, `ORTMALIYET`, satışta `SATISFIYATI`, `SonHareketTarihi` |
| `CARIKART` toplamları | `TGR_FATURA_After_Insert` | alış → `ALACAK`, satış → `BORC`; `SONISLEMTRH` |
| `KASAISLEM` | program (kapatma varsa) | bkz. F9 |
| `TABLODEGKISI` | ayrı oturum | `DOSYAADI = 'FATURA '` (**sonda boşluk**, eklemede de) |
| `LOTHAREKET` | program | `UPDATE LOTHAREKET SET Fatura_FID = @id WHERE FaturaDT_FID IN (…) AND Fatura_FID IS NULL` (lot yoksa etkisiz) |

| Fatura | `ISLEMTIPI` | `ISLEMKODU` | `GC_Tipi` | Satır miktar kolonu | Varsayılan KDV durumu |
|---|---|---|---|---|---|
| Alış | `Alış Faturası` | `FT_Alis` | 1 | `GIRENMIKTAR` | `Kdv_Haric` |
| Satış | `Satış Faturası` | `FT_Satis` | 2 | `CIKANMIKTAR` | `Kdv_Dahil` |

**Fatura numarası** (`FATURANO`, `FİS0000000/0000n`) türe göre ayrı sayılır: ilk alış ve ilk satış ikisi de `…/00001`. Tedarikçinin belge no'su ayrı: `BELGESERI` + `BELGENO` (ör. `A` / `1001`). İrsaliye no `YeniIrsaliyeNO` aynı değeri alır.

**Birim:** `MIKTARI` girilen birimde (5 KUTU), `GIRENMIKTAR/CIKANMIKTAR` **ana birimde** (50 Adet); `BIRIMI = 'KUTU'`, `REFBIRIMI = 'Adet'`, `REFCARP = 10`, `ANABIRIMFIYAT = 15`. Stok kartı ana birimle güncellenir. Form birimi stok kartındaki varsayılandan (KUTU) getiriyor; stok reçetesindeki sayım tuzağı burada da geçerli.

**Fiyat** satıra `FN$FiyatGetir` ile gelir (fiyat listesi; alışta 1000, satışta 1800 geldi), elle değiştirildi.

**Vade:** cari seçilince `VADESI = TARIH + CARIKART.VADEGUNU` (30 gün) kendiliğinden doldu.

## F1–F3. Alış faturası (açık hesap, satır ve dip indirimi)

**Yapılan:** Faturalar → Alış Faturası; cari `00002`, belge `A 1001`; satır 1: stok 00003, 5 KUTU × 150, İND %10, İND2 %5, KDV %20; satır 2: stok 00001, 10 Adet × 20, KDV %10; satır 3: satır türü **İskonto**, birim `Yüzde`, İND 5 (dip iskonto %5); Fatura Kapatma boş (açık hesap).

**Hesap (ekran = veri):**

| | Tutar |
|---|---|
| Satır 1: 750 → %10 → 675 → %5 → 641,25 | `INDTL = 108,75` |
| Satır 2: 200 | |
| Ara toplam (dip iskonto öncesi) | 841,25 (`FATURAMALIYETI`) |
| Dip iskonto %5 | 42,06 |
| `ARATOPLAM` | 799,19 |
| `INDIRIM` (satır + dip) | 150,81 |
| KDV (dip iskonto satırlara dağıtılarak: 641,25×0,95×%20 + 200×0,95×%10) | 121,84 + 19 = 140,84 |
| `NETALACAK` (cari alacak) | 940,03 |

- Zincirleme indirim: `IND`, `IND2`, `IND3`, `IND4` sırayla uygulanır.
- **Dip iskonto ayrı bir `FATURADT` satırı:** `TURU = 'Iskonto'`, `BIRIMI = 'Yüzde'`, `IND = 5`, `SATIR = '9-0000n'` (stok satırları `0-0000n`), stok/fiyat yok. Etkisi satırlara `ALTIND` (satır başına dağıtılan dip indirim: 32,06 ve 10) ve `KDVTL`/`SATIRTUTARI`/`BIRIMMALIYET` olarak yansır.
- `BIRIMMALIYET` dip iskonto **dahil** net birim maliyet (12,1838 = 609,19 / 50); stok `ALISFIYATI` ve `ORTMALIYET` buradan.

**Sıra:**

1. `INSERT FATURA (… ISLEMTIPI, ISLEMKODU 'FT_Alis', HESAPKODU, HESAPADI, BELGESERI, BELGENO, KDV, INDIRIM, TOPLAM, ARATOPLAM, FATURAMALIYETI, NETALACAK, VADESI, KdvDurumKodu, GC_Tipi 1, ToplamMiktar, ToplamReferansMiktar, FaturaDT_Sayisi, Fatura_UUID, Depolar_FID, Upt_Flg 1 …)` → `TGR_FATURA_After_Insert` cariye `DOVIZALACAK/TLALACAK` ekler; bu kolonlar INSERT'te boş olduğundan burada cari değişmez.
2. `UPDATE FATURA SET DONEM, NETBORC, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, DONEMNO WHERE Fatura_ID` (programın ikinci yazımı) → `TGR_Fatura_After_Update` (`DOVIZALACAK` 0 → 940,03 farkı): **`CARIKART.ALACAK += 940,03`** burada olur. Cari toplamı `NETALACAK`'tan değil `DOVIZ…/TL…` kolonlarından gelir; API bunları dolu yazmalı.
3. Her satır için `INSERT FATURADT` → `TGR_FaturaDT_After_Insert`: ilk satırda `INSERT IRSALIYE` (otomatik irsaliye), her satırda `UPDATE FATURADT SET Irsaliye_FID, InsertTriggerProcCalisti = 2` ve `UPDATE STOKKART` (giren, alış fiyatı, maliyet).
4. **Program, satırlar yazıldıktan sonra her satır için `exec SP$FaturaAfterInsertTriggerYerine <FaturaDT_ID>` çağırır** (trigger değil; iz44'te satır s61 oturumunda yazıldı, SP s75 oturumundan çağrıldı, yani programda **aynı transaction'da değil**). SP: stok kartı son hareket/fiyat alanları, `SiparisDT_FID` doluysa `SP$SiparisDurumuAyarla_SiparisSatirinaGore` (siparişin karşılanan miktarı), `SiparisDT_FID2` doluysa tedarik miktarları, alt stok toplamları. **API bu çağrıyı her `FATURADT` satırı için aynı transaction içinde yapmalı**; yapılmazsa stok/cari doğru, sipariş açık kalır (Codex `siparis-2` #1).
5. Ayrı oturum: `INSERT TABLODEGKISI ('FATURA ')`; ardından `UPDATE LOTHAREKET`.

## F9. Satış faturası, nakit kapatma

**Yapılan:** Faturalar → Satış Faturası; cari `00001`; stok 00003, 2 KUTU × 300, KDV %20 dahil; **Fatura Kapatma = Nakit** (seçenekler: boş, Nakit, Banka Havalesi, Pos Kart, Taksit); Nakit seçilince "Kasa Seçin" (NAKİT) açıldı.

**Sonuç:** `FATURA.KAPATMA = 'Nakit'`, `NETBORC = 600` (KDV dahil: matrah 500, KDV 100). Faturayla **aynı oturumda**:

- `INSERT KASAISLEM (KasaKart_FID, HESAPKODU, HESAPADI, CariKart_FID, BORC = 600, Fatura_FID = 5, Fatura_UUID, ACIKLAMA = 'FİS0000000/00001 nolu fatura kapatma işlemi', IslemKodu = 'KS_Tahsil', SERINO (tahsil sayacı), KasaFisi_FID = 0, …)`; `ISLEMTIPI` boş.
- Kasa trigger'ı kasayı (+600) ve cariyi (`ALACAK += 600`) yazar → cari: fatura `BORC 600` + kapatma `ALACAK 600` = bakiye 0.
- `TABLODEGKISI ('KASAISLEM ')` (bu yolda da sonda boşluk), sonra `TABLODEGKISI ('FATURA ')`.
- Stok: `CIKAN += 20` (ana birim), `SATISFIYATI = 300`, `SonHareketTarihi`.

Yani nakit satış = **açık hesap fatura + aynı cari için bağlı kasa tahsili** (`KASAISLEM.Fatura_FID`). Ayrı bir "kapalı fatura" yapısı yok.

## Kapatma hareketini silme

**Yapılan:** Kasalar → hareket listesinde kapatma satırı (Tahsil 600) → Ctrl+Del → Evet. Program **uyarmadan** sildi.

**Sıra:** kasa silme reçetesinin aynısı ([Kasa reçeteleri](yazma-kasa.md) → Silme), artı `TGR_KASAISLEM_After_Delete` içinde **`UPDATE FATURA SET KAPATMA = NULL WHERE Fatura_ID = @deletedFatura_FID`**. Fatura açık hesaba döner; cari bakiyesi 600 borç kalır. Bu `FATURA` güncellemesi `TGR_Fatura_After_Update`'i tetikler; o da otomatik irsaliyeyi faturayla eşitler (yan etki: `IRSALIYE.KdvDurumKodu` NULL → `Kdv_Dahil`).

## Fatura düzenleme (alış, satır 2 miktarı 10 → 12)

**Yapılan:** faturalar listesinde satır + Enter → aynı form; miktar değiştirildi, Kaydet.

**Sıra:**

1. `UPDATE FATURA SET` bütün tutar kolonları (`KDV, INDIRIM, TOPLAM, NET…, FATURAMALIYETI, ARATOPLAM, ToplamMiktar, DipIsktOrani …`) `WHERE Fatura_ID` (**iyimser kilit yok**) → `TGR_Fatura_After_Update`: cari `ALACAK` **farkla** düzeltilir, otomatik irsaliye başlığı yeniden eşitlenir.
2. Değişen **her** satır için `UPDATE FATURADT` (`TGR_FaturaDT_InsteadOf_Update` → `TGR_FaturaDT_After_Update`: stok `GIREN` farkla). Dip iskonto oranı bütün satırlara dağıldığı için iskonto satırı da güncellendi.
3. `UPDATE TABLODEGKISI` (değiştiren), `UPDATE LOTHAREKET`.

**🟧 Bulgular (düzenleme):**

- **İskonto satırının tutarı bir kayıt geride:** eklemede iskonto satırı `TOPLAM = NULL`, `INDTL = 0` yazıldı; düzenlemede `INDTL = 42,06` yazıldı, ama yeni doğru değer 44,06 (881,25 × %5). Başlık `INDIRIM` (152,81) doğru. Dip iskonto tutarı **satırdan okunmamalı**; başlıktan ya da `ALTIND` toplamından alınmalı.
- **`FATURAMALIYETI` anlamı değişiyor:** eklemede dip iskonto **öncesi** (841,25), düzenlemeden sonra dip iskonto **sonrası** (837,19 = `ARATOPLAM`). Raporda kullanılmamalı.
- `DipIsktOrani` eklemede NULL, düzenlemede 5.

## Fatura silme (satış)

**Yapılan:** faturalar listesi → Ctrl+Del → "Seçili FATURAYI silmek istediğinizden emin misiniz?" → Evet.

**Sıra:**

1. Program: `DELETE FROM FATURA WHERE Fatura_ID = 5`.
2. `TGR_Fatura_InsteadOf_Delete`: `DELETE FATURADT WHERE Fatura_FID = @id AND IS_IRSALIYEDEN != 1` → her satırda `TGR_FaturaDT_After_Delete` (stok toplamları geri, `FATURADT_DEL`, `rpr_DELETEDRECORDS 'FATURADT'`) ve **yerel `__J_FATURADT_DELETE`** (fatura türüne göre `STOKFISIDT`, `__FATURATAKIMDT`, `SEVKIYATBARKOD`, sipariş paket adedi temizliği; Joker eklentisi, bkz. [İki köken](../rehber/mimari.md)); `UPDATE STOKFISIDT SET Fatura_FID = NULL`.
3. `TGR_Fatura_After_Delete`: **`DELETE FROM IRSALIYE WHERE NOT EXISTS (SELECT 1 FROM FATURADT WHERE FATURADT.Irsaliye_FID = IRSALIYE.Irsaliye_ID)`** (→ `IRSALIYE_DEL`), cari `BORC` geri, `SONISLEMTRH`, `FATURA_DEL`, `DELETE BAGLIPROJEDT … 'FT_%'`, `rpr_DELETEDRECORDS 'FATURA'`.
4. Program: `INSERT SILINEN ('FATURA', 5, 'FT_Satis')`, ardından `UPDATE SERIHRKT / LOTHAREKET / FATURADT SET Fatura_FID = NULL WHERE Fatura_FID = 5` ve `UPDATE IRSALIYE SET Fatura_FID = NULL, DRM = '' WHERE Fatura_FID = 5` (irsaliyeden faturalanmış bir faturada irsaliyeyi serbest bırakır).

Stok kartı: `CIKAN` geri, `SATISFIYATI` → NULL, `SonHareketTarihi` → NULL (stokta H4 ile aynı desen: son hareket geri hesaplanmıyor, siliniyor).

**🟥 Bulgu (çekirdek, bütün müşterilerde aynı sürüm):** `TGR_Fatura_After_Delete` içindeki `DELETE IRSALIYE` **silinen faturayla sınırlı değil**: veritabanında satırı olmayan **her** irsaliye başlığını siler. Elle açılıp henüz satırı girilmemiş (ya da satırları başka yoldan silinmiş) bir irsaliye, ilgisiz bir fatura silindiğinde kaybolur. Düzeltme önerisi: `AND IRSALIYE.Fatura_FID IN (SELECT Fatura_ID FROM deleted)`. API kendi silme işleminde bu davranışı bilmeli; müşterilerde satırsız irsaliye sayısı [veri karşılaştırması] ile kontrol edilmeli.

**Not:** kapatma kasa hareketi (fatura 5'inki) bu denemede faturadan önce silinmişti. Kapatması duran bir faturanın silinmesinde `KASAISLEM`'in ne olduğu izlenmedi (sıradaki adımlarda).

## Ayarlara göre satış faturası (KDV hariç, stok kontrolü)

Proje sahibinin gösterdiği **Seçenekler** penceresinde (bkz. [Firma seçenekleri](yazma-secenekler.md)) "Satış Faturasında KDV" Hariç, "Stok Mevcudu Uyarısı" İşlemi Durdur yapıldı (16:32), sonra satış faturası girildi:

- Form KDV durumunu **Hariç** getirdi; fiyat listesindeki 10 TL (KDV dahil) satıra 9,09 olarak çevrildi.
- Mevcut 12 iken 20 Adet: Kaydet'te "Stok mevcudu yeterli değil." ve **kayıt yapılmadı** (veritabanına hiçbir şey yazılmadı; kontrol programda).
- 5 Adet × 100 (hariç), açık hesap: `FATURA.KdvDurumKodu = 'Kdv_Haric'`, `TOPLAM = ARATOPLAM = 500`, `KDV = 50`, `NETBORC = 550`; cari `BORC += 550`. Yazma sırası yukarıdaki alış/satış ile aynı.
- **🟧 Bulgu: numara tekrar kullanımı.** Yeni faturaya **`FİS0000000/00001`** verildi; bu numara az önce silinen fatura 5'indi. Numara form açılırken `SP$GetLastSeriNo` ile mevcut kayıtların en büyüğünden hesaplanıyor; son fatura silinince numarası boşa çıkıp tekrar veriliyor. `SILINEN`/`FATURA_DEL`'deki eski kayıtla aynı `FATURANO` taşıyan iki belge olur; e-Fatura ya da dışa aktarımda numara benzersizliği varsayılmamalı. Aynı form açıkken ikinci bir kullanıcı da aynı numarayı alabilir (numara kayıtta değil açılışta üretiliyor).

## F10. KDV dahil fatura (alış ve satış, 2026-12-14)

**Yapılan:** formdaki **Kdv Durumu** (Hariç / Dahil) faturaya özeldir; firmanın seçeneği (`ALISFTRKDV`, `SATISFTRKDV`) yalnız formun açılıştaki varsayılanıdır. Seçenekler hariçken iki fatura Dahil ile girildi:

- **Satış** (fatura 18): cari 00001; stok 00003, 2 KUTU × 300, İND 10, KDV 20; stok 00001, 3 Adet × 33,33, KDV 10; açık hesap.
- **Alış** (fatura 19): cari 00002; stok 00003, 5 KUTU × 150, İND 10, İND2 5, KDV 20; stok 00001, 10 Adet × 20, KDV 10; dip iskonto %5.

**Komut sırası hariç faturayla aynı** (F1–F3, F9): `INSERT FATURA` → `UPDATE FATURA` → `INSERT FATURADT` … → her satır `SP$FaturaAfterInsertTriggerYerine` → `TABLODEGKISI` → `LOTHAREKET`. Değişen yalnız tutar kolonları ve `KdvDurumKodu = 'Kdv_Dahil'`.

**Hesap (birim fiyat KDV dahil girilir):**

| Kolon | Kural | Satış satır 1 / 2 | Alış satır 1 / 2 |
|---|---|---|---|
| `BIRIMFIYAT`, `DVZBIRIMFIYAT`, `ANABIRIMFIYAT` | girildiği gibi (dahil) | 300 / 33,33 | 150 / 20 |
| `TOPLAM`, `STOKDOVIZEDERI` | miktar × fiyat (dahil) | 600 / 99,99 | 750 / 200 |
| `KDVSIZTOPLAM` (matrah) | TOPLAM / (1 + KDV%), 2 hane | 500 / 90,90 | 625 / 181,82 |
| `INDTL` | matrah − zincirleme indirimli matrah, **2 haneye yuvarlanmaz** | 50 / 0 | 90,625 / 0 |
| `ALTIND` | indirimli matrah (yuvarlanmamış) × dip %, 2 hane | 0 / 0 | 26,72 / 9,09 |
| `SATIRTUTARI`, `SatirEderiTL` | indirimli matrah (2 hane) − ALTIND | 450 / 90,90 | 507,66 / 172,73 |
| `KDVTL` | SATIRTUTARI × KDV%, 2 hane | 90 / 9,09 | 101,53 / 17,27 |

Başlık: `TOPLAM` = Σ matrah (590,90 / 806,82); `INDIRIM` = Σ INDTL + dip tutarı, **4 hane** (alış: 90,625 + 716,195 × %5 = 126,43475 → 126,4348); `ARATOPLAM` = Σ SATIRTUTARI; `KDV` = Σ KDVTL; net = ARATOPLAM + KDV (639,99 / 799,19); alışta `Alacak` = Σ indirimli matrah − dip + KDV, 4 hane (799,18525 → 799,1852; yarıda çifte yuvarlama: programın para tipi 4 haneli). Satış maliyeti ve kârı hariçteki gibi `SATIRTUTARI`'ndan (F9).

Hariç fatura aynı kuralın matrah = TOPLAM halidir. Önceki koşularda tutarlar tam bölündüğü için `INDTL`'nin yuvarlanmadığı görünmemişti; API iki durumda da yuvarlamaz (eşitlik `faturayuvarlama` vakasında sınandı).

**🟧 Bulgu (program):** formun belge kilidi (`EDITTEMP`, TabloAdi `FATURA`) kayıttan sonra silinmeden kalabiliyor: F10 izinde ve `kdvdahil` koşularında (dahil) ve `faturayuvarlama-1`'de (hariç, ardışık iki fatura) kaldı; `fatura-1` ve `satisfatura`'da kalmadı. Koşulu bilinmiyor; kalan kilit başka kullanıcının belgeyi açmasını etkileyebilir [veri karşılaştırması]. API belge kilidi tutmaz.

**Kesirli tutarda maliyet (`faturayuvarlama-1`, hariç, 2026-12-14):**

- **Alış** `BIRIMMALIYET` = `DVZBIRIMMALIYETI` = SATIRTUTARI / ana miktar, **6. haneden kesilir** (87,53 / 7 = 12,504285…; yuvarlansaydı 12,504286).
- **Satış** maliyeti kartın `ALISFIYATI`'ndan değil, form stoku seçince çağırdığı `FN$SonAlisMaliyetiTarihli(stok, fatura tarihi)`'nden gelir: son alış faturası (ya da daha yeniyse devir/sayım/üretim fişi) satırının `DVZBIRIMMALIYETI`'si, **4 haneye** yuvarlanmış (12,504285 → 12,5043). `BIRIMMALIYET` bunun 2 hanesi (12,50), `TOPLAMMALIYET` = 12,50 × ana miktar, `DVZ…` 4 haneli değerle. Önceki koşularda iki kaynak aynı değeri veriyordu (12,1838), farkı bu vaka gösterdi.
- Satışta `Borc` 4 hane (101,7408), `NETBORC` 2 hane (101,74); program da böyle yazar (alıştaki `Alacak`/`NETALACAK` gibi).

## Denetim (G2, Codex, 2026-12-12)

Codex 20 bulgu verdi (`data/denetim/fatura-1.md`). Doğrulananlar:

| # | Bulgu | Durum | API kararı |
|---|---|---|---|
| 1 | Fatura silmede global `DELETE IRSALIYE` | doğrulandı (yukarıda 🟥) | Silme ucu açılmadan önce karar |
| 3 | Cari bakiye `NETALACAK`'tan değil `DOVIZALACAK/TLALACAK`'tan; ikinci `UPDATE`'te oluşuyor | doğrulandı (iz + tanım) | F1–F3 sırası düzeltildi; API tek INSERT'te `DOVIZ…/TL…` dolu yazarsa `After_Insert` aynı işi yapar, bu G5'te karşılaştırılır |
| 4 | `After_Update` cari dalı yalnız `DOVIZBORC/DOVIZALACAK` farkında çalışır; TL ya da tarih tek başına değişirse cari güncellenmez | doğrulandı | Tutar düzenlemesi `DOVIZ…` ile birlikte |
| 5 | `TGR_FaturaDT_After_Update`, satırın stok kartı değişince eski karta yeni kartın `FN$SonAlisMaliyeti`'ni, yeni karta eski satırın miktarını (`GirenMiktarToplam += @deletedGirenMiktar`) yazıyor | doğrulandı | Şimdilik program gibi (K13); hata kayıtlı, [ERP ekibine rapor](../inceleme/07-erp-trigger-raporu.md) |
| 6 | Satır silme `ALTSTOK`, `SERIHRKT`, `FATURASTOKDETAY`, `LOTHAREKET`, `EFATURAVERGI`, `IHRACATSTOK`, takım ürünse `STOKFISI`, `MUHHAREKET` siliyor | doğrulandı | Program gibi: düzenlemede programın yaptığı satır işlemleri izlendiği gibi; silinen bağlı kayıtlar ERP raporunda |
| 11 | `Iptal = 1` olan faturada her UPDATE'te `LOTHAREKET` ve `SERIHRKT` siliniyor (eski değere bakılmıyor) | doğrulandı | İptal ayrı reçete; izlenmeden açılmaz |
| 12 | `FaturaDT_After_Insert`'te `@yeniIrsaliye_IslemKodu = 'IR_AlisIK'` atanmadan karşılaştırılıyor; otomatik irsaliye `IS_IRSALIYEDEN = 0` şartına bağlı | doğrulandı | API `IS_IRSALIYEDEN = 0` açıkça yazar; ilk sürümde yalnız `FT_Alis` / `FT_Satis` |
| 2, 7–10, 13–20 | Çok satırlı DML, muhasebe/puan zinciri, Joker trigger döngüsü, maliyet mekanizması, eşzamanlı stok kontrolü, hizmet/masraf satırları, sipariş rezervi | açık | Her satır ayrı DML; geri kalanı G5 ve sonraki izlemelerde |

## API için

- **Fatura ekleme:** `POST /entegrasyon/fatura` tek transaction: `FATURA` (+ programın ikinci `UPDATE`'inde yazdığı kolonlar doğrudan ilk `INSERT`'te) → satırlar `FATURADT` → `TABLODEGKISI ('FATURA ')`. İrsaliye, stok ve cari toplamları trigger'a bırakılır; API bunlara dokunmaz.
- **Hesap API'de yapılır ve programla aynı olmalı:** zincirleme indirim, dip iskontonun satırlara dağıtımı (`ALTIND`), KDV dahil/hariç, ana birim çevrimi (`REFCARP`), `BIRIMMALIYET`. Doğrulama: aynı faturayı ERP'de ve API'de girip kolon kolon karşılaştırmak (G5).
- **Kapatma:** `kapatma: { tur: 'nakit', kasaId }` → aynı transaction'da kasa reçetesindeki `KASAISLEM` (`KS_Tahsil` satışta, alışta muhtemelen `KS_Odeme`; izlenmedi), `Fatura_FID` + `Fatura_UUID` + `FATURA.KAPATMA`.
- **Numara:** API numarayı kayıt anında, kilit altında üretmeli (`sp_getapplock`), açılışta değil.
- **KDV durumu ve stok denetimi:** [Firma seçenekleri](yazma-secenekler.md) → API için kural.
- **Düzenleme/silme:** `FATURA.SatirVerNo` ile iyimser kilit (program yapmıyor). Silmede bağlı kapatma ve irsaliye davranışı netleşmeden API silmeyi açmamak önerilir.

## Uygulama (API, 2026-12-13): alış faturası, açık hesap (6.1)

| Uç | Yetki | Ne yapar |
|---|---|---|
| `POST /entegrasyon/fatura` (`tur: alis`) | `FT_AlisEkleme` | Başlık + stok satırları (+ dip iskonto satırı) → her satır için `SP$FaturaAfterInsertTriggerYerine` → `TABLODEGKISI ('FATURA ')` → `UPDATE LOTHAREKET`. Otomatik irsaliye, stok kartı toplamları, alış fiyatı/maliyet ve cari bakiyesi trigger'larla oluşur |

İstek: `cariId`, `depoId`, `tarih`, `belgeSeri`, `belgeNo`, `aciklama`, `dipIskonto` (yüzde), satırlar `{stokId, miktar, birim?, birimFiyat, kdv?, ind?, ind2?, ind3?, ind4?}`.

**Hesap (F1–F3 ile aynı, `fatura-1`'de birebir):** satır brüt = miktar × fiyat (2 hane); indirimler zincirleme, sonuç 2 haneye yuvarlanır (`INDTL` = brüt − net); dip iskonto satırın net tutarına dağıtılır (`ALTIND`, 2 hane); `SATIRTUTARI` = net − `ALTIND`; `KDVTL` = `SATIRTUTARI` × oran (2 hane); `BIRIMMALIYET` = `SATIRTUTARI` / ana birim miktarı. Başlık: `TOPLAM` = Σ brüt, `FATURAMALIYETI` = Σ net, `INDIRIM` = Σ `INDTL` + dip tutarı (**yuvarlanmadan**, izde 150,8125), `ARATOPLAM` = Σ `SATIRTUTARI`, `KDV` = Σ `KDVTL`, `NETALACAK/TLALACAK/DOVIZALACAK` = `ARATOPLAM` + `KDV`, `Alacak` = `FATURAMALIYETI` − dip + `KDV` (yuvarlanmadan).

**Programdan farklar ve varsayılan kararlar:**

- Program `INSERT FATURA`'dan sonra `DONEM`/`TL…`/`DOVIZ…`/`DONEMNO` için ikinci bir `UPDATE` gönderiyor (cari bakiyesi `TGR_Fatura_After_Update`'te oluşuyor). API bunları ilk `INSERT`'te yazar; bakiye `TGR_FATURA_After_Insert`'te oluşur, sonuç aynı (Codex fatura-1 #3, `fatura-1` ile kanıtlandı).
- Program SP'yi ayrı oturumdan, transaction dışında çağırıyor; API aynı transaction'da çağırır (K13, yarım kayıt olmasın).
- Program cari seçilince `UPDATE CARIKART SET DurumKodu = 'Aktif'` gönderiyor; API göndermez (cari ve sipariş kararı).
- Satırda `OncekiAlis` = stok kartının kayıttan önceki `ALISFIYATI` (form yazıyor; F1 izinde kart boş olduğu için görülmemişti). `KimlikTmp` formun oturumda artan geçici sayacı; API satır sırasına göre −1, −2… yazar ([eşitlik kuralı](../../config/esitlik_kurallari.yaml)). `EKACIKLAMA` = stok kartının `Olcu` ve `Renk`'i (" - " ile).
- Yalnız alış, açık hesap; TL cari ve stok; KDV hariç (`SECENEK.ALISFTRKDV` hariç değilse 400, K11). Fiyat istekten gelir (fiyat listesinden getirme yok). Depo zorunlu ([hızlı işlem notu](yazma-plan.md): ileride kullanıcı varsayılanı). Hizmet/masraf satırı, kapatma (6.2), siparişten fatura (6.3) bu uçta yok.
- Numara `BelgeSerisi` ile kayıt anında, kilit altında (programdaki açılışta numara alma ve silinen numaranın tekrar kullanımı yok).

**Kanıt:** [`fatura-1`](../../data/esitlik/fatura-1.md) (2026-12-13): ERP'de F1–F3 ile aynı fatura (5 KUTU × 150, %10 + %5; 10 Adet × 20; dip %5; belge A 1002); API'de aynısı + yetkisiz 403, olmayan cari 404, tanımsız birim 400, geçersiz indirim 400. İlk koşuda `OncekiAlis` farkı vardı; düzeltmeden sonra ve Codex düzeltmelerinden sonra **ERP = API = Günlük** (5 istek): `FATURA`, `FATURADT`, otomatik `IRSALIYE`, `STOKKART` (`GIREN`, `MEVCUT`, `ALISFIYATI` 12,1838, `ORTMALIYET`), `CARIKART` bakiyesi (+940,03) birebir.

**Codex denetimi** ([`fatura-yazma-1`](../../data/denetim/fatura-yazma-1.md), 0 K, 3 Y, 3 O):

| # | Bulgu | Sonuç |
|---|---|---|
| Y1 | Dip iskonto satırlara yuvarlanarak dağıtılınca kuruş farkı birikebilir (Σ `ALTIND` ≠ başlıktaki dip tutarı) | Değişiklik yok: API izdeki hesabı uygular; programın kalan kuruşu nasıl dağıttığı izlenmedi, çok satırlı dip iskonto vakası açık |
| Y2 | Ana birim miktarı 6 haneyi aşarsa trigger'da sıfıra düşer | Düzeltildi: 400 |
| Y3 | Tutar taşması (`DECIMAL(18,6)`) denetlenmiyor | Düzeltildi: satır ve fatura toplamı sınırı, 400 |
| O1 | `ALISFTRKDV` NULL ise hariç kabul ediliyor | Varsayılan karar: NULL = hariç (formun varsayılanı; bütün müşterilerde hariç) |
| O2 | `BIRIMMALIYET`/`ANABIRIMFIYAT` yuvarlama kuralı izlenmedi | Değişiklik yok: izdeki değerler tam bölünüyordu; açık |
| O3 | Birim verilmezse API ana birimi alır, form kartın varsayılan birimini (KUTU) getirir | Varsayılan karar: birim verilmezse ana birim (basit kural; istemci birimi gönderir) |

**Sınanmayanlar:** aynı stok iki satırda, %100 indirim, sıfır fiyat, `IND3`/`IND4`, dip iskontosuz fatura, çok satırlı dip iskonto yuvarlaması.

## Uygulama (API, 2026-12-13): satış faturası, nakit kapatma (6.2)

| Uç | Yetki | Ne yapar |
|---|---|---|
| `POST /entegrasyon/fatura` (`tur: satis`) | `FT_SatisEkleme` | Alıştaki sıra; `kapatma: {tur: nakit, kasaId}` verilirse satırlardan sonra faturaya bağlı kasa tahsili (`KASAISLEM`, `KS_Tahsil`) + `TABLODEGKISI ('KASAISLEM ')`, sonra SP'ler ve `TABLODEGKISI ('FATURA ')` (F9 sırası) |

Aynı uç, aynı satır alanları; ek alanlar `kapatma` ve `uyarilariKabulEt`. `Idempotency-Key` artık her iki türde zorunlu (belge açan işlem).

**Satışın alıştan farkı (F9 izi, `satisfatura`'da birebir):**

- Başlık: tutar `NETBORC`/`TLBORC`/`DOVIZBORC`/`Borc`'ta; `GC_Tipi` 2; `KAPATMA` = `'Nakit'` ya da NULL; `FATURAMALIYETI` = satırların toplam maliyeti. Cari vade günü yoksa `VADESI` NULL (alışta da).
- Satır: `CIKANMIKTAR`; maliyet = son alış maliyeti (`FN$SonAlisMaliyetiTarihli`, 4 hane; ilk sürümde kartın `ALISFIYATI` sanılmıştı, `faturayuvarlama-1`'de düzeltildi, F10): `BIRIMMALIYET` 2 haneye yuvarlı (12,18), `TOPLAMMALIYET` = 12,18 × ana miktar, `DVZBIRIMMALIYETI`/`DVZTOPLAMMALIYET` 4 haneli değerle (12,1838); `SATIRKARI` = satır tutarı − `TOPLAMMALIYET`; `SATIRKARORANI` = kâr / satır tutarı × 100, **6 haneden kesilir** (54,888888); `TOTALSTOK` = ana birim miktarı; `IS_IRSALIYEDEN` 0 (NULL yazılırsa otomatik irsaliye **oluşmuyor**: ilk koşuda görüldü).
- Kasa satırı: `BORC` = fatura net tutarı, `Fatura_FID`, `CariKart_FID`, `ACIKLAMA` = "<fatura no> nolu fatura kapatma işlemi", `SERINO` tahsil serisinden, `KasaFisi_FID` 0, `BELGENO`/`SATICIADI` boş, `Fatura_UUID`. Kasa ve cari bakiyesini kasa trigger'ı yazar (cari: fatura borcu + kapatma alacağı = 0).
- **Stok mevcudu (K12):** `SECENEK.STOKSEVIYE` NULL (uyar) → mevcut aşılırsa 409 + uyarı `STOK_MEVCUT`, istemci `uyarilariKabulEt: ["STOK_MEVCUT"]` ile tekrar gönderir; `1` (durdur) → 400; `0` → denetim yok. Karşılaştırma kartın toplam `MEVCUT`'u ile, aynı stokun satırları toplanır (programın depo bazında bakıp bakmadığı izlenmedi).

**Varsayılan kararlar:** satışta dip iskonto henüz yok (400; satış dip iskontosu izlenmedi); maliyet altı satış uyarısı (`MaliyettenDusukSatir`) uygulanmadı (karşılaştırdığı maliyet izlenmedi); kapatma yalnız nakit ve TL kasa (banka/POS/taksit sonra); alışta kapatma 400; `KASATARIH` kasa reçetesindeki gibi (geriye dönük kasa işlemi 400). F9 izi KDV dahil bir faturaydı; 6.2'de API yalnız hariç destekliyordu. KDV dahil 2026-12-14'te eklendi (aşağıda, `kdvDahil`).

**Kanıt:** [`satisfatura`](../../data/esitlik/satisfatura.md) (2026-12-13): ERP'de cari 00001'e 2 KUTU × 300, %10 indirim, KDV %20 hariç, nakit (kasa 1) → fatura 17 (net 648); API'de aynısı + yetkisiz 403, satışta dip iskonto 400, alışta kapatma 400, olmayan kasa 404, stok mevcudu 409. İlk koşuda `IS_IRSALIYEDEN` (otomatik irsaliye oluşmadı) ve `SATIRKARORANI` kesme farkı vardı; düzeltmeden sonra **ERP = API = Günlük** (6 istek): `FATURA`, `FATURADT`, otomatik `IRSALIYE`, `KASAISLEM`, `KASAKART`, `CARIKART` (borç ve alacak), `STOKKART` (`CIKAN`, `MEVCUT`, `SATISFIYATI`) birebir. Değişiklikten sonra ve Codex düzeltmelerinden sonra `satisfatura` ve `fatura-1` (alış) yine geçti; 409 günlükte "Reddedildi" olarak yazılıyor (önceden "GeriAlindi"; `YazmaVeritabani` düzeltildi).

**Codex denetimi** ([`satisfatura-yazma-1`](../../data/denetim/satisfatura-yazma-1.md), 0 K, 2 Y, 4 O):

| # | Bulgu | Sonuç |
|---|---|---|
| Y1 | Cari kart kilitlenmeden okunuyor; trigger cariyi kasa ve stoktan sonra günceller, kilitlenme riski | Düzeltildi: kilit sırası kasa komutlarıyla aynı (kasa kartı, cari kart, stok kartları), cari `UPDLOCK, HOLDLOCK` |
| Y2 | Satış maliyeti (`DVZTOPLAMMALIYET`) taşma denetimi yok | Düzeltildi: satır ve fatura maliyeti de sınırda, 400 |
| O1 | Firma satış KDV seçeneği dahilse bütün satışlar 400; istekte `kdvDurumu` yok | Kapandı (2026-12-14): istekte `kdvDahil`, verilmezse firma seçeneği |
| O2 | Maliyet altı satış uyarısı (`MaliyettenDusukSatir`) yok | Bilinen kapsam: karşılaştırılan maliyet izlenmedi |
| O3 | Stok uyarısı (409) miktar doğrulamasından (400) önce çalışıyor | Düzeltildi: uyarı en son |
| O4 | Çekirdek kasa trigger'ı carinin `SONISLEMTRH`'ını kasa tarihine çekiyor, ileri tarihli faturada geriler | ERP ile ortak çekirdek davranışı; not edildi, değişiklik yok |

**Sınanmayanlar:** alışı olmayan stokta satış (fonksiyon NULL döner, API maliyeti 0 alır; ERP izlenmedi), zararına satış, sıfır fiyat/%100 indirimle nakit, aynı stok iki birimde, `STOKSEVIYE` 1/0 ve onaylı tekrar, kapatmasız satış, geri tarihli nakit.

## Uygulama (API, 2026-12-14): KDV dahil fatura (6.2b)

**Tek uç, alan ile:** ayrı uç yok. `POST /entegrasyon/fatura` isteğinde **`kdvDahil`** (true/false), formdaki Kdv Durumu gibi faturaya özeldir:

- Verilmezse firma seçeneği: alışta `SECENEK.ALISFTRKDV`, satışta `SATISFTRKDV` (`Kdv_Dahil` ise dahil).
- Verilirse seçeneği ezer: seçenek dahil olsa bile `kdvDahil: false` ile hariç fatura yazılır (programda formdaki alanı değiştirmek gibi).
- Dahilde `birimFiyat` KDV dahil fiyattır; hesap F10 kuralı. Yanıtta `kdvDahil` döner.
- Hariç hesap da aynı koddan geçer (matrah = brüt); F10 ile `INDTL` yuvarlanmaz, `ALTIND` yuvarlanmamış zincirden, `INDIRIM`/`Alacak`/`Borc` 4 hane. Ayrıca kesirli tutarda alış birim maliyeti kesilir, satış maliyeti `FN$SonAlisMaliyetiTarihli`'den (F10, `faturayuvarlama-1`).

**Kanıt:**

- [`kdvdahil-2`](../../data/esitlik/kdvdahil-2.md) (2026-12-14, firma seçenekleri hariçken): ERP'de satış (iki satır, %10 indirim, KDV 20/10) ve alış (İND 10 + 5, dip %5) faturaları Dahil ile; API'de aynısı `kdvDahil: true` ile → **ERP = API = Günlük** (sipariş adımlarıyla birlikte 5 istek). İlk koşu `kdvdahil-1` de geçmişti; `kdvdahil-2` maliyet düzeltmesi ve Codex O2'den sonraki tekrar.
- [`faturayuvarlama-1`](../../data/esitlik/faturayuvarlama-1.md) (hariç, kesirli): alış 3 KUTU × 33,33 İND 7,5 + 7 × 13,57 İND 3, dip %5; satış 3 × 33,33 İND 7,5 (`kdvDahil: false` açıkça). İlk koşuda alış `BIRIMMALIYET` (6. hane) ve satış maliyeti (`ALISFIYATI` yerine son alış) farkı çıktı; düzeltmeden sonra **ERP = API = Günlük**.

**Codex denetimi** ([`kdvdahil-yazma-1`](../../data/denetim/kdvdahil-yazma-1.md), 0 K, 1 Y, 2 O):

| # | Bulgu | Sonuç |
|---|---|---|
| Y1 | Satışta `Borc` 4 haneli, `NETBORC`/kasa tahsili 2 haneli; kesirli tutarda kuruş farkı | Değişiklik yok: program da aynısını yazar (`faturayuvarlama-1`: `Borc` 101,7408, `NETBORC` 101,74; ERP = API) |
| O1 | `INDIRIM` satır başına 4 haneli INDTL toplamı; çok satırda (200 satır) toplamdan hesaba göre kuruş sapabilir | Açık: ERP'nin bu ölçekteki davranışı izlenmedi; iki-üç satırlı vakalarda birebir |
| O2 | Dahil sipariş düzenleme reddi testi tek satır gönderiyor; eksik satır reddine takılıp yanlış nedenle geçebilir | Düzeltildi: vaka iki satırı da gönderir (`kdvdahil-2`, ret mesajı "KDV dahil … henüz desteklenmiyor") |

**Varsayılan kararlar:** yalnız TL; dövizli dahil fatura 400 (değişmedi). Satışta dip iskonto hâlâ 400.

**Sınanmayanlar:** firma seçeneği dahilken alanın verilmemesi ve `kdvDahil: false` (seçenek değiştirmek proje sahibi onayı ister; kod yolu seçeneği okur), dahil nakit satış, çok satırlı KDV yuvarlaması (iki ayrı 99,99 dahil satır: fatura satır satır matrahtan hesaplar), yarım kuruşlu matrah.

## Uygulama (API, 2026-12-14): fatura düzenleme ve silme (6.4)

**Uçlar:**

- `PUT /entegrasyon/fatura/{id}`: `{satirlar: [{id, miktar, birimFiyat}], uyarilariKabulEt?}`. Faturanın **bütün stok satırları** (ve yalnız onlar; iskonto satırı gönderilmez) gönderilir; yalnız miktar ve birim fiyat değişir. Yetki `FT_AlisDegistirme` / `FT_SatisDegistirme` + fatura deposu.
- `DELETE /entegrasyon/fatura/{id}`: yetki `FT_AlisSilme` / `FT_SatisSilme` + fatura deposu + bağlı siparişin deposu.

**Düzenleme (program izi, faturaduzen-1):** `UPDATE FATURA` (tutarlar; alışta dip iskontoluysa `DipIsktOrani` da) → yalnız **değişen** stok satırları ve dip iskonto satırı için `UPDATE FATURADT` (stok, cari ve otomatik irsaliyeyi trigger'lar farkla düzeltir) → `UPDATE TABLODEGKISI` → `UPDATE LOTHAREKET`. `SP$FaturaAfterInsertTriggerYerine` düzenlemede çağrılmaz. Düzenleme formunun hesabı eklemeden farklı:

- Satır tutarı yuvarlanmadan taşınır: U = indirim zinciri − `ALTIND`. `KDVTL` = R2(U × KDV) (112,5461 → 11,25; yuvarlı 112,55'ten 11,26 olurdu), `ARATOPLAM` = R2(ΣU) (204,8111 → 204,81; ΣSATIRTUTARI 204,82). `SATIRTUTARI` yine yuvarlı net − `ALTIND`.
- Alış `TOPLAMMALIYET` = U'nun yarıda çifte yuvarlaması (92,265 → 92,26), `BIRIMMALIYET` 6. haneden kesilir; `FATURAMALIYETI` = `ARATOPLAM` (dip sonrası; eklemede öncesi, yukarıdaki bulgu).
- Satışta birim maliyet korunur (`FN$SonAlisMaliyetiTarihli` yeniden çağrılmaz); toplam maliyet, kâr ve kâr oranı yeni miktarla.
- İskonto satırı **bir kayıt geride** yazılır (programın hatası, aynen): `TOPLAM = INDTL` = düzenlemeden önceki dip tutarı, `ALTIND` = −(o tutar × dip %). Ürün dip tutarını bu satırdan okumaz.
- Değişmeyen satır yazılmaz; başlık KDV'si o satırın kayıtlı `KDVTL`'sini toplar (başlık = Σ satır kalır; Codex Y1).
- Satışta artan miktar stok mevcudunu aşarsa `SECENEK.STOKSEVIYE` kuralı (K12): `uyarilariKabulEt: ["STOK_MEVCUT"]` ile geçilir.

**Silme (program izi):** `DELETE FATURA` (trigger'lar satırları, stok/cari toplamlarını, otomatik irsaliyeyi, `FATURA_DEL`/`FATURADT_DEL`/`rpr_DELETEDRECORDS` arşivini ve **bağlı sipariş karşılamasını** geri alır, SP7) → `INSERT SILINEN` → `SERIHRKT`/`LOTHAREKET`/`FATURADT`/`IRSALIYE` bağları NULL. Kilit sırası POST ile aynı: cari, stok kartları, bağlı sipariş başlıkları (kimlik sırası), sipariş satırları, fatura, fatura satırları.

**Varsayılan kararlar (ret):**

| Durum | Düzenleme | Silme |
|---|---|---|
| İptal edilmiş fatura (`Iptal = 1`) | 409 | 409 |
| Kapatmalı (`KAPATMA` dolu ya da `KASAISLEM` bağlı) | 409 | 409 (önce kapatma silinmeli; izlenmedi) |
| Siparişten (`SiparisDT_FID` / `SiparisDT_FID2`) | 409 | izinli (sipariş yeniden açılır) |
| KDV dahil | 400 (izlenmedi) | izinli |
| Dövizli (başlık, cari, satır ya da stok dövizi) | 400 | izinli |
| Masraf, ÖTV, tevkifat, stopaj, ek vergi dolu | 400 (sıfırlanırdı) | izinli |
| İrsaliyeden (`IS_IRSALIYEDEN`), hizmet/masraf satırı, satışta dip iskonto | 400 | izinli |
| Satır ekleme/çıkarma, stok/birim/KDV/indirim değişikliği | 400 | – |
| Veritabanında satırsız irsaliye var | – | 409 (`TGR_Fatura_After_Delete` hepsini silerdi, 🟥 bulgu) |

**Kanıt:** [`faturaduzen-1`](../../data/esitlik/faturaduzen-1.md): ERP'de fatura 22 (alış, dip %5) satır 1 fiyat 33,33 → 35 ve satır 2 miktar 7 → 9; fatura 23 (satış) miktar 3 → 5; fatura 26 (siparişten satış) ve 25 (KDV dahil alış) silindi. API'de aynısı + 403 (düzenleme, silme), 404 (olmayan, silinmiş), 400 (eksik satır, iskonto satırı, KDV dahil), 409 (kapatmalı düzenleme ve silme, siparişli düzenleme) → **ERP = API = Günlük**, ilk koşuda; Codex düzeltmelerinden sonra yeniden koşu da geçti.

**Codex denetimi** ([`faturaduzen-yazma-1`](../../data/denetim/faturaduzen-yazma-1.md), 3 K, 6 Y, 4 O):

| # | Bulgu | Sonuç |
|---|---|---|
| K1 | İptal edilmiş fatura düzenlenebiliyor (trigger `Iptal = 1`'de seri/lot siler) | Düzeltildi: düzenleme ve silme 409 |
| K2 | Masraf/ÖTV/tevkifat/stopaj/ek vergi sıfırlanıyor | Düzeltildi: bu alanlardan biri doluysa düzenleme 400 |
| K3 | Silmede bağlı siparişin depo yetkisi yok | Düzeltildi: sipariş deposu da denetlenir (403) |
| Y1 | Değişmeyen satırın KDV'si başlıktan ayrışabilir | Düzeltildi: başlık değişmeyen satırın kayıtlı `KDVTL`'sini toplar |
| Y2 | Stok uyarısı kabul edilemiyor | Düzeltildi: `uyarilariKabulEt` |
| Y3 | Ana miktar hassasiyeti ve taşma sınırları yok | Düzeltildi: POST'taki sınırlar |
| Y4 | Satır/cari/stok dövizi denetlenmiyor | Düzeltildi: 400 |
| Y5 | Kasa bağlı (`KAPATMA` boş) fatura düzenlenebiliyor | Düzeltildi: 409 |
| Y6 | `SiparisDT_FID2` gözden kaçıyor | Düzeltildi: düzenleme 409, silmede kilit ve yetki iki bağ için |
| O1 | Silmede sipariş kilit sırası POST'tan farklı | Düzeltildi: sipariş kilitleri faturadan önce, kimlik sırasıyla |
| O2 | Satırsız irsaliye taraması başka işlemin son satır silmesini engellemez | Açık (bilinen sınır): yarış penceresi dar; çekirdek trigger düzeltilmedikçe tam koruma yok |
| O3 | `KAPATMA = ''` gereksiz ret | Düzeltildi: boşluk kapatma sayılmaz |
| O4 | Eşitlik kapsamı | Aşağıda "Sınanmayanlar" |

**Sınanmayanlar:** değişmeyen satırlı düzenleme (yalnız bir satır değişir), indirimsiz/dip iskontosuz alış düzenlemesi, aynı stokun iki satırı, çarpanlı birimde miktar değişikliği, stok uyarısı ve onayı, satırsız irsaliye varken silme, birden çok siparişe bağlı fatura silme, irsaliyeden fatura silme, seri/lot, banka, taksit, e-fatura bağlantılı fatura.

## Uçtan uca senaryo (Faz 7, 2026-12-14)

`uctanuca-1` (stok kartı → cari → alınan sipariş → alış faturası → siparişten nakit satış → kasadan ödeme) her adımda ERP = API = Günlük; ara durumlar ve son durum [yazma-plan.md Faz 7](yazma-plan.md)'de. Codex `uctanuca-1` sonrası fatura ucuna eklenen denetimler:

- Siparişten faturada sipariş **satırının** dolu `CariKart_FID`'i fatura carisinden farklıysa 400, satır deposu kullanıcının depo yetkisinde değilse 403 (başlık zaten denetleniyordu; Y3).
- Net tutarı sıfır olan faturaya nakit kapatma 400 (`BORC 0` kasa satırı açılmasın; varsayılan karar, ERP izlenmedi; Y4).

## Açık sorular (proje sahibine)

- Kapatmalı (nakit) bir faturanın kasa hareketi tek başına silinebiliyor (fatura açık hesaba dönüyor). API'de buna izin verilsin mi, yoksa 409 mu?
- `__J_FATURADT_DELETE` (Joker) fatura silmede stok fişi ve sevkiyat barkodu siliyor; API'nin fatura silmesi bu yan etkileri istiyor mu?
- Satırsız irsaliye silinmesi (yukarıdaki 🟥 bulgu) müşterilerde sorun olarak bilindi mi?
