# Yazma: sipariş ve teklif reçeteleri

Yöntem stok/cari/kasa/fatura reçeteleriyle aynı ([Yazma: stok](yazma-stok.md) → Yöntem): Fornext Master demo (`Verim_1`), işlemleri **Claude ERP'yi kendisi kullanarak** yaptı (2026-12-12, 18:07–18:12 yerel), SQL izlemesi (iz37–iz42) + anlık görüntü farkı (`siparis-oncesi` → `teklif-4`).

Başlangıç: cari 4 "Deneme Tedarikci AS" (uydurma ad), stok 1 "Deneme Ürün" (Adet, mevcut −5; fiyat listesinde satış 10 KDV dahil, alış 5; kartta `SATISFIYATI 30` = son satış), kasa/depo 1. Demoda daha önce sipariş yoktu (`SIPARIS` boş; ilk kimlik 1025).

İş akışı ve müşteri verisindeki kullanım: [Sipariş akışı](../akislar/siparis.md). Rapor ucu: [Sipariş (rapor)](siparis.md).

## Genel yapı

Sipariş ve teklif **aynı tablo çiftinde**: `SIPARIS` (başlık) + `SIPARISDT` (satır). Türü `ISLEMKODU` belirler.

| Belge | `ISLEMTIPI` | `ISLEMKODU` | `GC_Tipi` | Stok kartına etkisi |
|---|---|---|---|---|
| Alınan sipariş (müşteriden) | `Alınan Sipariş` | `SP_AlinanSiparis` | 2 | `REZERVMIKAR` ↑ |
| Verilen sipariş (tedarikçiye) | `Verilen Sipariş` | `SP_VerilenSiparis` | 1 | `BEKLENENSIPARIS` ↑ |
| Verilen teklif (müşteriye) | `Verilen Teklif` | `SP_VerilenTeklif` | 2 | yok |
| Alınan teklif (tedarikçiden) | `Alınan Teklif` | `SP_AlinanTeklif` | — | yok (izlenmedi) |

**Sipariş cariyi, stok miktarını, kasayı ve irsaliyeyi değiştirmez.** Yalnız stok kartının açık sipariş toplamı (`REZERVMIKAR` / `BEKLENENSIPARIS`) trigger'la yeniden hesaplanır; `NetMiktar` (hesaplanan kolon) `GIREN − CIKAN − REZERVMIKAR` olduğu için o da değişir.

| Tablo | Kim yazar | Not |
|---|---|---|
| `SIPARIS` | program | `INSERT` + hemen ardından ikinci `UPDATE` (aynı tutarlar: `DONEM`, `TOPLAM`, `NETBORC`, `TLBORC`, `DOVIZBORC`, `KDV`, `ToplamMiktar`, `ARATOPLAM`, `Borc`…) — faturadaki desenin aynısı |
| `SIPARISDT` | program | satır başına bir `INSERT`; sipariş satırında da `CIKANMIKTAR = MIKTARI` yazılıyor (alınan siparişte; stok hareketi değil, kalan hesabında kullanılmıyor) |
| `SIPARISDT.KARSILANAN` | `SP$SiparisDurumuAyarla_SiparisSatirinaGore` (trigger'dan) | bu satıra bağlı `FATURADT` satırlarının `SUM(GIRENMIKTAR + CIKANMIKTAR) / REFCARP`; bağlı fatura yoksa **NULL** |
| `SIPARISDT` hesaplanan kolonlar | SQL Server (computed) | `KALAN = MIKTARI − KARSILANAN − DevirKarsilanan`, `BEKLEYENMIKTAR = MIKTARI − HAZIRMIKTAR − KARSILANAN − DevirKarsilanan`, `KalanTedarikMiktari`, `SiparisBekleyenTedarikMiktari`, `SevkBekleyenMiktar` — **yazılmaz** |
| `STOKKART.REZERVMIKAR` / `BEKLENENSIPARIS` | `TGR_SiparisDT_After_Insert/Update/Delete` | stoğun bütün açık siparişlerinden `SUM(KALAN × REFCARP)` |
| `SPSEVKIYATPLANIDT` | program, ayrı oturum | `INSERT … SELECT` yalnız `SIPARISDT.SPSevkiyatPlani_FID` doluysa; planı olmayan siparişte etkisiz |
| `TABLODEGKISI` | program, ayrı oturum | eklemede `'SIPARIS'` (boşluksuz), düzenlemede ve teklifte `'SIPARIS '` (sonda boşluk) — [ERP raporu G-4](../inceleme/07-erp-trigger-raporu.md) |
| `CARIKART` | program | cari seçilince `Update CARIKART Set DurumKodu = 'Aktif' Where CariKart_ID = @id` (değer değişmese de yazar; yalnız `SatirVerNo` değişir) |

**Numara:** `SIPARISNO` kullanıcının `BELGESERISI` serisinden, form açılırken `SP$GetLastSeriNo 'SIPARIS', 'SIPARISNO', 'FİS0000000/', 'SP_AlinanSiparis'` ile; kayıtta `SP$CheckSeriNo` aynı parametrelerle denetler. Sayaç **`ISLEMKODU` başına** (teklifin ilk numarası da `…/00001`; sipariş ile ortak sayaç değil). Silinen son numara tekrar verilir ([G-2](../inceleme/07-erp-trigger-raporu.md)). Fatura ayrı tabloda, ayrı sayaçta (`…/00004`).

**Fiyat:** Alınan siparişte satır fiyatı `FN$FiyatGetir` ile fiyat listesinden geldi (`FIYAT` satış 10 KDV dahil → `BIRIMFIYAT 9,090909` KDV hariç, %10; 3 adet = 27,27 + 2,73 = 30). Bu denemede **verilen teklifte fiyat gelmedi** (0,00; tek örnek); elle 12 KDV hariç girildi (2 × 12 = 24 + 2,40 KDV).

**Vade:** `VADESI = TARIH + CARIKART.VADEGUNU` (30 gün), faturadaki gibi.

## SP1. Alınan sipariş ekleme

**Yapılan:** Siparişler → Alınan Sipariş; cari `00002`; satır stok `00001`, 3 Adet (fiyat listeden 9,09 + %10 KDV); Kaydet. Not: miktar hücresine fareyle tıklamak bir kez "Siparişin bağlı olduğu bir üretim emri yok." bilgisini açtı (yalnız mesaj, yazım yok).

**Sıra (iz37, 18:07:42):**

1. `INSERT SIPARIS` (42 kolon): `CariKart_FID`, `SIPARISNO`, `ISLEMTIPI 'Alınan Sipariş'`, `TARIH`, `DONEM 'Aralık'`, `HESAPKODU/HESAPADI`, `TOPLAM 27,27`, `NETBORC 30`, `TLBORC`, `DOVIZBORC`, `KDV 2,73`, `SAAT`, `VADESI`, `ISLEMKODU 'SP_AlinanSiparis'`, `DONEMNO '2026_12'`, `DURUMKODU 'SP_Bekliyor'`, `KdvDurumKodu 'Kdv_Haric'`, `ToplamMiktar 3`, `GC_Tipi 2`, `SabitKur 0`, `ARATOPLAM`, `Borc 30`, `Depolar_FID 1`, `Siparis_UUID`, `SiparisDT_Sayisi 1`. `Plasiyer_FID`, `Sube_FID` NULL.
2. `TGR_Siparis_After_Update`: burada yalnız `Upt_Flg`'yi oynattı (1 → 2 → 1). Trigger ayrıca başlık `SP_IptalEdildi` yapılırken `KALAN <= 0` stok satırı varsa, `SP_Karsilandi` yapılırken açık stok satırı varsa **durumu eskisine geri çevirir** (API durum değiştirdikten sonra başlığı yeniden okumalı).
3. `UPDATE SIPARIS` (aynı tutarlar, ikinci kez).
4. `INSERT SIPARISDT` (52 kolon): `Siparis_FID`, `CariKart_FID`, `StokKart_FID`, `Depolar_FID`, `MIKTARI 3`, `CIKANMIKTAR 3`, `BIRIMI/REFBIRIMI 'Adet'`, `REFCARP 1`, `BIRIMFIYAT 9,090909`, `TOPLAM 27,27`, `KDV 10`, `KDVTL 2,727`, `KODU`, `SATIR '0-00001'`, `TURU 'Stok'`, `SIPARISNO`, `CARIADI`, `ISLEMKODU`, `DURUMKODU 'SP_Bekliyor'`, `ANABIRIMFIYAT`, `GC_Tipi 2`, `KDVSIZTOPLAM`, `SATIRTUTARI`, `SEVIYE -1`, `TOTALSTOK 3`, `Siparis_UUID`, `SiparisDT_UUID`.
5. Trigger: `TGR_SiparisDT_After_Insert` → `REZERVMIKAR` / `BEKLENENSIPARIS` yeniden hesap → `SP$SiparisDurumuAyarla_SiparisSatirinaGore` (bağlı fatura yok: `KARSILANAN` NULL; hesaplanan `KALAN 3`) → bu `UPDATE` `TGR_SiparisDT_After_Update`'i de tetikler (tedarik miktarları, rezerv bir kez daha, `ALTSTOKSIPARIS.BIRIMI/REFCARP` eşitlemesi).
6. Ayrı oturum: `SPSEVKIYATPLANIDT` `INSERT … SELECT` (0 satır), `TABLODEGKISI ('SIPARIS')`.

**Sonuç:** `STOKKART(1).REZERVMIKAR` NULL → 3, `NetMiktar` −5 → −8. Cari, kasa, irsaliye, stok `GIREN/CIKAN` değişmedi.

## SP2. Sipariş düzenleme (miktar 3 → 5)

**Sıra (iz38, 18:08:44):**

1. `UPDATE SIPARIS` (tutarlar; WHERE yalnız `Siparis_ID`, **iyimser kilit yok**).
2. Program, ayrı oturum: `UPDATE URETIM SET HESAPADI = @cari, SIPARISNO = @no WHERE Siparis_FID = @id AND (HESAPADI <> … OR SIPARISNO <> …)` — siparişe bağlı üretim emirlerinin cari adı ve numarası eşitlenir (demoda bağlı üretim yok).
3. `UPDATE SIPARISDT SET … MIKTARI, CIKANMIKTAR, TOPLAM, KDVTL …` → `TGR_SiparisDT_After_Update`: `REZERVMIKAR` yeniden hesap, `SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore`, başlık `SP_Karsilandi` ise `SP_Bekliyor`'a döner.
4. Ayrı oturum: `SPSEVKIYATPLANIDT` (etkisiz), `UPDATE TABLODEGKISI` (`DOSYAADI 'SIPARIS '`, değiştiren kullanıcı/saat).

**Sonuç:** satırda `MIKTARI`, `CIKANMIKTAR`, `KALAN`, `BEKLEYENMIKTAR`, `KalanTedarikMiktari`, `TOTALSTOK` 5; başlık toplamları; `REZERVMIKAR` 3 → 5.

## SP3. Sipariş silme

**Yapılan:** liste → sağ tık → Sil → "Seçili SİPARİŞ İŞLEMİNİ silmek istediğinize emin misiniz?" → Evet.

**Program yalnız iki komut yazar (iz39, 18:09:13):** `Delete From SIPARIS Where Siparis_ID = @id` ve `INSERT SILINEN (BelgeAdi 'SIPARIS', Belge_ID, Kullanici_FID, Tarih, Saat, IslemKodu 'SP_AlinanSiparis')`. Gerisi trigger:

| Trigger | Yaptığı |
|---|---|
| `TGR_Siparis_InsteadOf_Delete` | **Satırların `KARSILANAN` toplamı 0 ise** önce `SIPARISDT`, sonra `SIPARIS` silinir; karşılanmış (faturalanmış) sipariş **sessizce silinmez** (hata yok) |
| `TGR_SiparisDT_InsteadOf_Delete` | satır başına (imleçle) `ALTSTOKSIPARIS`, `SIPARISSTOKDETAY`, `SPRLOTHAREKET`, `SIPARISTAKIMDT`, `SEVKIYATBARKOD`, `SPSEVKIYATDT` silinir |
| `TGR_SiparisDT_After_Delete` | `REZERVMIKAR`/`BEKLENENSIPARIS` yeniden hesap, `SIPARISDT_DEL` arşivi |
| `TGR_Siparis_After_Delete` | `SIPARIS_DEL` arşivi |
| 🟧 `__SIPARISDT_DEL`, `__SIPARIS_Delete` | yalnız verilen sipariş / `SP_Tedarik` için `__REZERVSTOK`, `__TOPLUURETIM`, `__TEDARIKPLAN` temizliği (alınan siparişte etkisiz) |

**Sonuç:** `SIPARIS`, `SIPARISDT` silindi; `SIPARIS_DEL`, `SIPARISDT_DEL`, `SILINEN` birer satır; `REZERVMIKAR` 5 → NULL. `TABLODEGKISI`'ne silmede yazılmıyor.

## SP4. Verilen teklif ekleme

**Yapılan:** Siparişler → Verilen Teklif; cari `00002`; stok `00001`, 2 Adet × 12 (fiyat gelmedi, elle), %10; Kaydet.

**Sıra:** SP1 ile aynı (başlık `INSERT` + `UPDATE`, satır `INSERT`, `TABLODEGKISI 'SIPARIS '`). Farklar:

- `ISLEMTIPI 'Verilen Teklif'`, `ISLEMKODU 'SP_VerilenTeklif'` (başlık ve satır), **`TeklifDurumu = 1`**.
- Satırda `DURUMKODU 'SP_Bekliyor'`, `CIKANMIKTAR 2`, `KALAN 2` (sipariş gibi).
- **Rezerv değişmez:** INSERT/DELETE trigger'ları türü **başlıktaki**, UPDATE trigger'ı **satırdaki** `ISLEMKODU`'ndan alır; ikisi de yalnız `SP_AlinanSiparis` (rezerv) ve `SP_VerilenSiparis` (beklenen) sayar. Satır koşulundaki `DURUMKODU NOT LIKE '%Teklif%'` bu durumda işe yaramıyor; teklif satırının durumu da `SP_Bekliyor`.

## SP5. Teklifi siparişe dönüştürme

**Yapılan:** liste → sağ tık → "Teklifi Siparişe Dönüştür" → "Teklifi siparişe çevirmek istediğinize emin misiniz?" → Evet → "Teklif fişi Alınan Sipariş e dönüştürüldü."

**Yeni belge açılmaz; aynı kayıt türü değiştirilir (iz40, 18:10:38):**

1. Her satır için `UPDATE SIPARISDT SET ISLEMKODU = 'SP_AlinanSiparis' WHERE SiparisDT_ID = @id AND ISLEMKODU = 'SP_VerilenTeklif'` (satırda `ISLEMTIPI` değişmez) → `TGR_SiparisDT_After_Update` satırın türüne baktığı için başlık henüz teklifken rezervi hesaplar (`REZERVMIKAR` NULL → 2).
2. `UPDATE SIPARIS SET SIPARISNO, ISLEMTIPI 'Alınan Sipariş', DONEM, NETALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, ISLEMKODU 'SP_AlinanSiparis', DONEMNO, GC_Tipi, Alacak WHERE <bütün eski değerler>` (bu komutta iyimser kilit var).

**Sonuç:** numara bu izde aynı kaldı (`FİS0000000/00001`), çünkü alınan sipariş serisinin sıradaki numarası da oydu: **başlığa alınan sipariş serisinden yeni numara verilir** (2026-12-13 `teklif-1`: teklif `/00001` → sipariş `/00002`; satırların `SIPARISNO`'su teklifinki kalır). `TeklifDurumu = 1` siparişte de kaldı; teklifin kendisi artık yok (geçmişi yalnız `TeklifDurumu` ve `TABLODEGKISI` gösteriyor). Verilen teklif → **alınan** sipariş olur (müşteriye verilen teklif müşterinin siparişi olur).

## SP6. Siparişi faturalandırma (tam miktar)

**Yapılan:** liste → sağ tık → "Faturalandır" → satış faturası formu sipariş bilgileriyle açıldı (cari kilitli, satırlar ekranda görünmedi ama toplam 24 TL doğru) → Kaydet → "Maliyet fiyatına yada daha düşük satırlar var devam edilsin mi?" Evet → "Stok mevcudu yeterli değil. devam edilsin mi?" Evet ([K12](index.md) uyarıları).

**Sıra (iz41, 18:11:23):** [F9 satış faturası](yazma-fatura.md) ile aynı (`FATURA` `INSERT` + `UPDATE`, `FATURADT` `INSERT`, otomatik `IRSALIYE`, `STOKKART`, `CARIKART`, `TABLODEGKISI 'FATURA '`, `LOTHAREKET`). Sipariş bağı:

- `FATURADT.SiparisDT_FID = 2` (programın yazdığı tek fark).
- `TGR_FaturaDT_After_Insert` → sipariş satırı güncellenir → `TGR_SiparisDT_After_Update` iç içe iki kez çalışır: satır `DURUMKODU 'SP_Karsilandi'`, başlık `DURUMKODU 'SP_Karsilandi'`, `REZERVMIKAR` 2 → NULL; `SP$SiparisDurumuAyarla_SiparisSatirinaGore`: `KARSILANAN 2`, `KALAN 0`, `BEKLEYENMIKTAR 0`.
- Stok kartı: `CIKAN` +2, `SATISFIYATI` 30 → 12 (son satış fiyatı; [fatura reçetesi](yazma-fatura.md)'ndeki davranış).

## SP7. Siparişten kesilen faturayı silme

**Sıra (iz42, 18:12:05):** [Fatura silme](yazma-fatura.md#fatura-silme-sats) ile aynı; ek olarak `FATURADT` silinince sipariş satırı geri açılır (`SP$SiparisDurumuAyarla…` `KARSILANAN`'ı yeniden toplar, `TGR_SiparisDT_After_Update` iç içe birkaç kez çalışır): `KARSILANAN` NULL, `KALAN 2`, `BEKLEYENMIKTAR 2`, satır ve başlık `SP_Bekliyor`, `REZERVMIKAR` → 2. Stok `CIKAN` −2, `SATISFIYATI` 12 → 30 (önceki satıştan geri hesap), cari `BORC` geri. 🟧 `__REZERVUPDATE` da sipariş satırına `WebTeklif_ID = 0, DURUMU 'Bekliyor'` yazmayı deniyor (alınan siparişte görünür değişiklik yok).

## SP8. Verilen sipariş ekleme (birim çevrimli satır)

**Yapılan (18:24):** Siparişler → Verilen Sipariş; cari `00002`; stok `00003` (ana birim Adet, KUTU = 10 Adet), 2 KUTU; fiyat `FN$FiyatGetir`'den alış fiyatı × birim çarpanı = 1.000 / KUTU, KDV %20; Kaydet.

**Sıra (iz43, 18:24:12):** SP1 ile aynı (başlık `INSERT` + `UPDATE`, satır `INSERT`, `SPSEVKIYATPLANIDT`, `TABLODEGKISI 'SIPARIS '`, cari seçiminde `DurumKodu 'Aktif'`). Farklar:

- Numara: `SP$GetLastSeriNo 'SIPARIS', 'SIPARISNO', 'FİS0000000/', 'SP_VerilenSiparis'` → `…/00001` (türe göre ayrı sayaç bir kez daha doğrulandı).
- Başlık: `ISLEMTIPI 'Verilen Sipariş'`, `ISLEMKODU 'SP_VerilenSiparis'`, **`GC_Tipi 1`**, tutar **alacak** tarafında: `NETALACAK`, `TLALACAK`, `DOVIZALACAK`, `Alacak` = 2.400 (alınan siparişte `…BORC`). `ToplamMiktar 2` (girilen birim), `ToplamReferansMiktar 20` (ana birim).
- Satır: `MIKTARI 2`, `BIRIMI 'KUTU'`, `REFBIRIMI 'Adet'`, `REFCARP 10`, **`GIRENMIKTAR 20`** (= `MIKTARI × REFCARP`, ana birim; alınan siparişteki `CIKANMIKTAR`'ın karşılığı), `BIRIMFIYAT 1000`, `ANABIRIMFIYAT 100`, `TOPLAMMALIYET 2000`, `GC_Tipi 1`. Hesaplanan `KALAN 2` girilen birimde.
- Stok kartı: **`BEKLENENSIPARIS` NULL → 20** (= `KALAN × REFCARP`, ana birim); `REZERVMIKAR` değişmez.

## SP9. Verilen siparişi kısmen faturalandırma

**Yapılan:** liste → sağ tık → Faturalandır → alış faturası formu sipariş satırıyla açıldı (2 KUTU) → miktar **1 KUTU** yapıldı → Kaydet (uyarı çıkmadı).

**Siparişi güncelleyen:** trigger değil; program fatura satırını yazdıktan sonra **ayrı oturumdan** `exec SP$FaturaAfterInsertTriggerYerine <FaturaDT_ID>` çağırır, o da `SP$SiparisDurumuAyarla_SiparisSatirinaGore`'yi çalıştırır ([fatura F1 adım 4](yazma-fatura.md)). `TGR_FaturaDT_After_Insert` siparişe dokunmaz.

**Sonuç (fark `vsiparis-1` → `vsiparis-2`):** alış faturası [F1](yazma-fatura.md) gibi (`FATURA`, `FATURADT`, otomatik `IRSALIYE`, stok `GIREN` +10 Adet, cari `ALACAK` +1.200); sipariş bağı:

- `FATURADT.SiparisDT_FID = 3`, `GIRENMIKTAR 10` (ana birim), `MIKTARI 1`, `BIRIMI 'KUTU'`.
- Sipariş satırı: `KARSILANAN` NULL → **1** (= fatura `GIRENMIKTAR 10 / REFCARP 10`, girilen birimde), `KALAN` 2 → 1, `BEKLEYENMIKTAR` 2 → 1; satır ve başlık **`SP_Bekliyor` kalır** (kısmi karşılamada ayrı durum kodu yok; ama `HAZIRMIKTAR` dolu satırda `BEKLEYENMIKTAR` 0'a inerse trigger satırı `SP_Hazir` yapar, izlenmedi).
- Stok kartı: `BEKLENENSIPARIS` 20 → 10.

**Kural:** sipariş satırında miktarlar iki birimde tutulur: `MIKTARI`, `KARSILANAN`, `KALAN` girilen birimde (KUTU); `GIRENMIKTAR`/`CIKANMIKTAR` ve stok kartı toplamları ana birimde (Adet). SP, fatura satırlarının ana birim miktarlarını (`GIRENMIKTAR + CIKANMIKTAR`) toplayıp **sipariş satırının** `REFCARP`'ına böler; faturanın kendi birimi kullanılmaz. Fatura farklı birimle girilirse (ör. 5 Adet) `KARSILANAN` kesirli olur (0,5 KUTU; SP12). Sipariş satırının `REFCARP`'ı sonradan değişirse `KARSILANAN` **yeniden hesaplanmaz** (trigger yalnız `Miktar2/Miktar3` değişiminde SP'yi çağırır).

## SP10. Siparişin kalanını faturalandırma (kapanış)

**Yapılan (20:05):** verilen sipariş 1027 → Faturalandır. Form yalnız **kalan** miktarla açıldı (1 KUTU; program `KALAN`'ı öneriyor) → Kaydet.

**Sonuç (fark `vsiparis-2` → `vsiparis-3`):** ikinci alış faturası (SP9 ile aynı yazımlar) ve:

- Sipariş satırı: `KARSILANAN` 1 → 2, `KALAN` 1 → 0, `DURUMKODU` → **`SP_Karsilandi`**.
- Başlık: `DURUMKODU` → **`SP_Karsilandi`** (trigger; açık satır kalmayınca).
- Stok kartı: `BEKLENENSIPARIS` 10 → **NULL** (0 değil; boş kümenin `SUM`'ı). Raporlarda `COALESCE`.

## SP11. Siparişi iptal etme

**Yapılan (20:05):** alınan sipariş 1026 (2 Adet, faturasız) açıldı → Durumu = **İptal Edildi** → Kaydet. Uyarı çıkmadı.

**Program (iz44, 20:05:45):** başlık `UPDATE SIPARIS` (`DURUMKODU 'SP_IptalEdildi'`, **tutarlar sıfır**: `TOPLAM`, `ARATOPLAM`, `KDV` 0; `NETBORC`, `TLBORC`, `DOVIZBORC`, `Borc` NULL; `ToplamMiktar`, `ToplamReferansMiktar` 0) → bağlı `URETIM` ad/numara eşitlemesi → satır `UPDATE SIPARISDT` (`DURUMKODU 'SP_IptalEdildi'`, `TOPLAM`, `KDVTL`, `KDVSIZTOPLAM`, `SATIRTUTARI` 0; **`MIKTARI 2` korunur**) → `SPSEVKIYATPLANIDT` → `TABLODEGKISI` düzenleme kaydı.

**Trigger:** `TGR_SiparisDT_After_Update` iptal satırını açık kalandan sayar dışı (`DURUMKODU <> 'SP_IptalEdildi'`) → siparişte iptal dışı açık kalan kalmadıysa başlığı **`SP_Karsilandi`** yapar (başka açık satır varsa başlığa dokunmaz; çok satırlı iptal izlenmedi). Rezerv yeniden hesaplanır (`REZERVMIKAR` 2 → NULL).

**Sonuç:**

| Alan | Değer |
|---|---|
| `SIPARIS.DURUMKODU` | **`SP_Karsilandi`** (program `SP_IptalEdildi` gönderdi; trigger üzerine yazdı, [ERP raporu SP-6](../inceleme/07-erp-trigger-raporu.md)) |
| `SIPARISDT.DURUMKODU` | `SP_IptalEdildi` |
| `SIPARISDT.KALAN` | 2 (hesaplanan kolon; iptal düşmez) |
| Tutarlar | başlık ve satırda 0 / NULL |
| `STOKKART.REZERVMIKAR` | NULL (bu stokta başka açık sipariş olmadığı için; varsa onların toplamı kalır) |

**Kural:** iptal edilmiş sipariş başlıktan anlaşılmaz; **satır durumundan** (`SIPARISDT.DURUMKODU = 'SP_IptalEdildi'`) okunur. Bu da her koşulda güvenilir değil: `KALAN` 0 olan satırda trigger'ın iki `SP_Karsilandi` ataması iptali korumuyor (iptalden sonra fatura bağlanırsa ya da faturalanmış satır iptal edilirse ezilir). Bekleyen sipariş raporu `KALAN`'a bakarken iptal satırlarını ayrıca dışlamalı. İptalden geri dönüş izlenmedi (tutarlar sıfırlandığı için fiyatlar yeniden hesaplanmalı).

## SP12. Siparişi farklı birimle faturalandırma

**Yapılan (22:43–22:44):** verilen sipariş `FİS0000000/00003` (1029): stok `00003`, 2 KUTU (= 20 Adet). İki alış faturası:

1. Faturalandır → satırda birim **KUTU → Adet** yapıldı (hücreye yazarak) → miktar 5 → Kaydet.
2. Faturalandır → program kalanı sipariş biriminde, **kesirli** önerdi (**1,5 KUTU**) → olduğu gibi Kaydet.

**Programın formu:** birim değişince birim fiyatı çevirdi (1.000/KUTU → 100/Adet), **miktarı çevirmedi** (2 kaldı; elle 5 yapıldı).

**Sonuç (fark `birim-3` → `birim-4` → `birim-5`):**

| | 1. fatura (5 Adet) | 2. fatura (1,5 KUTU) |
|---|---|---|
| `FATURADT` | `MIKTARI 5`, `BIRIMI 'Adet'`, `REFCARP 1`, `GIRENMIKTAR 5`, `BIRIMFIYAT 100` | `MIKTARI 1,5`, `BIRIMI 'KUTU'`, `REFCARP 10`, `GIRENMIKTAR 15`, `BIRIMFIYAT 1000` |
| `SIPARISDT.KARSILANAN` | NULL → **0,5** (= 5 / sipariş `REFCARP` 10) | 0,5 → 2 |
| `SIPARISDT.KALAN` | 2 → **1,5** | 1,5 → 0 |
| Durum (satır, başlık) | `SP_Bekliyor` | `SP_Karsilandi` |
| `STOKKART.BEKLENENSIPARIS` | 20 → 15 | 15 → NULL |
| `STOKKART.GIREN` | +5 | +15 |

**Kural (Codex `siparis-2` #5 doğrulandı):** karşılama ana birim toplamı üzerinden hesaplanır (`Σ FATURADT.GIRENMIKTAR+CIKANMIKTAR / SIPARISDT.REFCARP`); fatura satırının birimi serbesttir. Kalan miktar sipariş biriminde kesirli olabilir (1,5 KUTU) ve program sonraki faturaya onu önerir. API karşılaştırmayı ana birimde yapar; kesirli kalan sorun değildir (`DECIMAL(18,6)`; 1 KUTU = 3 gibi devirli çarpan izlenmedi).

**Kaza notu:** faturalandırma formunda **F2 kaydet kısayoludur**; hücre düzenlemek için basılınca fatura (`FİS0000000/00004`, 2 KUTU) kaydedildi ve sipariş 1028 tam kapandı (SP10 ile aynı sonuç; demoda test verisi olarak kaldı).

## SP13. Fazla faturalandırma

**Yapılan (22:49–22:50):** verilen sipariş `FİS0000000/00004` (1030): stok `00003`, **1 KUTU**. Faturalandır → miktar **2 KUTU** yapıldı → Kaydet. **Program uyarı vermedi, engellemedi.**

**Sonuç (fark `fazla-0` → `fazla-1`):**

| Alan | Değer |
|---|---|
| `SIPARISDT.KARSILANAN` | NULL → 2 |
| `SIPARISDT.KALAN`, `BEKLEYENMIKTAR` | 1 → **−1** |
| Satır ve başlık durumu | `SP_Karsilandi` |
| `STOKKART.GIREN` | +20 Adet (faturanın tamamı) |
| `STOKKART.BEKLENENSIPARIS` | 10 → **−10** |

**Neden −10:** bu stokta açık sipariş kalmadı; ama `TGR_SiparisDT_After_Update` toplamı `KALAN <> 0` ile alıyor ve satır `SP_Karsilandi` durumunu dışlamıyor → kapanmış siparişin negatif kalanı (−1 KUTU × 10) stok kartına "beklenen sipariş" olarak yazıldı ([ERP raporu SP-1](../inceleme/07-erp-trigger-raporu.md); INSERT/DELETE trigger'ları `KALAN > 0` ile bunu dışlar). Stoğun bir sonraki sipariş hareketinde değer aynı yanlış formülle yeniden hesaplanır; kendiliğinden düzelmez.

**API:** kararı değişmez: kalan miktarı aşan faturalandırma ilk sürümde **reddedilir** (409, ana birimde karşılaştırma). Program buna izin verdiği için mevcut veride `KALAN < 0` satırlar ve negatif `BEKLENENSIPARIS`/`REZERVMIKAR` olabilir; raporlar bunları sıfıra kırpmalı ya da ayrıca göstermeli.

## SP14. KDV dahil sipariş (alınan ve verilen, 2026-12-14)

**Yapılan:** formdaki **KDV** alanı (Hariç / Dahil) siparişe özeldir; varsayılanı alınan siparişte firmanın `SiparisKdvDurumu` seçeneği (seçenek penceresinde "Kdv → Alınan Siparişler"). Seçenek hariçken Dahil ile: alınan sipariş (cari 00002; stok 00003, 2 KUTU × 300, KDV 20; stok 00001, 3 Adet × 33,33, KDV 10) ve verilen sipariş (cari 00002; stok 00003, 2 KUTU × 300, KDV 20).

**Komut sırası hariçle aynı** (SP1, SP8); değişen tutar kolonları, `KdvDurumKodu = 'Kdv_Dahil'` ve alınanda `SEVIYE`:

- Satır: `TOPLAM` = miktar × fiyat (dahil: 600 / 99,99), `KDVSIZTOPLAM` = `SATIRTUTARI` = TOPLAM / (1 + KDV%), 2 hane (500 / 90,90), `KDVTL` matrahtan (100 / 9,09); verilende `TOPLAMMALIYET` = matrah (500).
- Başlık: `TOPLAM` = `ARATOPLAM` = Σ matrah (590,90), `KDV` 109,09, net 699,99.
- **`SEVIYE`:** KDV dahil alınan siparişte program yazmadı (NULL). İlk sanılan "hariçte -1" kuralı yanlış çıktı: -1 yalnız ilk izlerdeki iki alınan siparişte (1026, 1033) var; sonraki bütün siparişlerde (hariç `siparisfatura-1` dahil) NULL. Anlamı bilinmiyor, ürün okumaz; API 2026-12-14'ten beri yazmaz (eşitlikte gerekçeli kural).
- Düzenleme, iptal ve faturalandırma KDV dahil siparişte izlenmedi.

## Yan bulgu: "Yeni Kasa Ekle" formu açılır açılmaz kart yazar

İzleme sırasında Kasalar → "Yeni Kasa Ekle" yanlışlıkla açıldı ve **Vazgeç** ile kapatıldı. Program form açılır açılmaz `INSERT KASAKART (KASAKODU '00004', PARABIRIMI 'TL')` yazmıştı (iz37, 18:06:42); Vazgeç silmedi. Demoda adsız `00004` kasası kaldı (eski adsız `00002` kasası da muhtemelen aynı yoldan). API'de kart ekleme tek `INSERT` olarak, ad zorunlu yapılmalı. **Proje sahibi (2026-12-12):** bu davranış programın demo sürümünden kaynaklanıyor olabilir; lisanslı programda yeniden denenecek. O zamana kadar ERP raporuna bulgu olarak girmez.

## API için

- **Sipariş/teklif ekleme:** `POST /entegrasyon/siparis` (`tur: alinanSiparis | verilenSiparis | verilenTeklif | alinanTeklif`) tek transaction: `SIPARIS` (programın ikinci `UPDATE`'indeki kolonlar ilk `INSERT`'te) → satırlar tek tek `SIPARISDT` (trigger'lar tek satır varsayar) → `TABLODEGKISI ('SIPARIS ')`. Rezerv ve kalan kolonları trigger'a bırakılır.
- **Satırda `CIKANMIKTAR`/`GIRENMIKTAR`:** program alınan siparişte `CIKANMIKTAR = MIKTARI` yazıyor (`REFCARP = 1` örneği; birim çevrimli satır izlenmedi). Kalan hesabında kullanılmıyor (`KALAN` hesaplanan kolon, `KARSILANAN` faturadan); API program gibi yazar. Hesaplanan kolonlar (`KALAN`, `BEKLEYENMIKTAR`, `KalanTedarikMiktari`, `SiparisBekleyenTedarikMiktari`) yazılmaz. Verilen siparişte `GIRENMIKTAR = MIKTARI × REFCARP` (SP8).
- **Teklif:** fiyat istemciden gelir (program getirmiyor); `TeklifDurumu = 1`.
- **Teklif → sipariş:** `POST /entegrasyon/siparis/{id}/siparise-donustur`: satırlarda sonra başlıkta `ISLEMKODU`/`ISLEMTIPI` değişir, başlığa alınan sipariş serisinden yeni numara verilir (satırların numarası teklifinki kalır; 5.2 uygulama bölümü).
- **Düzenleme:** `SIPARIS.SatirVerNo` ile iyimser kilit (program yapmıyor); bağlı üretim emirlerinde `HESAPADI`/`SIPARISNO` eşitlemesi program gibi yapılır.
- **Silme:** trigger yalnız `SUM(KARSILANAN) = 0` ise siler; değilse sessizce hiçbir şey yapmaz (`DevirKarsilanan` bakılmıyor). API aynı transaction'da satırları kilitleyerek (`UPDLOCK`) bağlı `FATURADT`/`KARSILANAN`/`DevirKarsilanan` denetler, varsa **409**; `DELETE`'ten sonra başlığın gerçekten silindiğini doğrular, sonra `SILINEN` yazar.
- **Satır silme** (düzenlemede satır çıkarma): `TGR_SiparisDT_InsteadOf_Delete`'te karşılanma denetimi yok → API faturalanmış satırın silinmesini reddeder; istemcinin göndermediği satırları otomatik silmez.
- **İptal:** program gibi başlık + satır `DURUMKODU 'SP_IptalEdildi'`; alınan siparişte `TOPLAM`, `ARATOPLAM`, `KDV`, satır tutarları **0**, `NETBORC`, `TLBORC`, `DOVIZBORC`, `Borc` **NULL**, `MIKTARI` korunur (SP11; verilen siparişin alacak kolonları izlenmedi). Trigger başlığı `SP_Karsilandi` yapar (K13: düzeltilmez). İlk sürümde yalnız **faturası olmayan** sipariş iptal edilir (bağlı `FATURADT` varsa 409); iptal edilmiş satıra fatura bağlanmaz. Sonuç durumları trigger'lardan sonra yeniden okunur.
- **Faturalandırma:** fatura ucuna `siparisSatirId` (`FATURADT.SiparisDT_FID`); her satırdan sonra `SP$FaturaAfterInsertTriggerYerine` aynı transaction'da çağrılır. API bağı doğrular: aynı stok kartı, aynı cari, yön (alınan sipariş → satış, verilen → alış), satır iptal değil. Miktar denetimi **ana birimde**: `fatura MIKTARI × fatura REFCARP ≤ sipariş KALAN × sipariş REFCARP`; aynı istekte aynı satır birden çok geçerse toplamı. Sipariş satırları `UPDLOCK, HOLDLOCK` ile kilitlenip denetim kilitten sonra yapılır (iptal ucu da aynı sırayla kilitler). Fazla faturalandırma ilk sürümde reddedilir (program engellemiyor, SP13). Faturası olan sipariş satırında birim/`REFCARP` değişikliği reddedilir.
- **Yetki kodları:** `SP_AlinanSiparis{Izleme,Ekleme,Degistirme,Silme}`, `SP_VerilenTeklif…`; dönüştürme ve faturalandırma için ayrı kod (`SP_*Faturala`) kullanıcılarda satır olarak yok → [K14](index.md) gereği izinli.

## Uygulama (API, 2026-12-13): alınan/verilen sipariş ekle, düzenle, sil (5.1)

**İz (2026-12-13, `siparis-1` ERP adımları):** SP1, SP2, SP3 ve SP8 ile aynı komutlar. Bu koşuda `TABLODEGKISI` eklemede de sonda boşlukla (`'SIPARIS '`) yazıldı (kasa ve caride de 12 → 13 Aralık arasında aynı değişiklik görüldü; güncel davranış).

| Uç | Yetki | Ne yapar |
|---|---|---|
| `POST /entegrasyon/siparis` (`tur: alinan \| verilen`, `cariId`, `depoId`, `tarih`, `aciklama`, `satirlar: [{stokId, miktar, birim?, birimFiyat, kdv?}]`) | `SP_AlinanSiparisEkleme` / `SP_VerilenSiparisEkleme` (türe göre) | Başlık + satırlar; rezerv/beklenen sipariş miktarını trigger yazar |
| `PUT /entegrasyon/siparis/{id}` (`satirlar: [{id, miktar, birimFiyat}]`) | `SP_…Degistirme` | Mevcut satırların miktarı ve birim fiyatı; başlık toplamları yeniden hesaplanır |
| `DELETE /entegrasyon/siparis/{id}` | `SP_…Silme` | Program gibi `DELETE SIPARIS` + `SILINEN`; satırları ve arşivi trigger'lar yapar |

**Varsayılan kararlar:**

- Fiyat istemciden gelir, **KDV hariç** (program formu `FN$FiyatGetir` ile fiyat listesinden doldurur; liste fiyatını önermek sonraki adım). KDV oranı verilmezse stok kartındaki `KDV`. Birim verilmezse stoğun ana birimi; başka birim `BIRIMTANIMDT`'de o stoğa tanımlı olmalı (`CARPAN`).
- Tutarlar: satır `TOPLAM = miktar × fiyat` (2 ondalık), `KDVTL = TOPLAM × oran / 100`; başlık `KDV` satır KDV'lerinin toplamının 2 ondalığa yuvarlanmışı; genel toplam alınanda `NETBORC/TLBORC/DOVIZBORC/Borc`, verilende `…ALACAK` kolonlarında.
- Satır: alınanda `CIKANMIKTAR`, verilende `GIRENMIKTAR` = miktar × çarpan; `SEVIYE` yazılmaz (ilk sürüm alınanda -1 yazıyordu; programda tutarsız, SP14), alınanda `TOTALSTOK` = miktar × çarpan, verilende `TOTALSTOK 0` (izdeki gibi; `TOTALSTOK`'un anlamı bilinmiyor, ürün okumaz).
- Depo zorunlu (`depoId`); kullanıcının depo yetkisi varsa ona uymalı. Cari ve stok yalnız TL; pasif stok reddedilir. Program cari seçilince `CARIKART.DurumKodu = 'Aktif'` yazıyor; API yazmaz (cari açılıştaki karar).
- `VADESI = TARIH + CARIKART.VADEGUNU`; vade günü boşsa `VADESI` NULL (programla aynı, `uctanuca-1` 2026-12-14; ilk sürüm tarihi yazıyordu).
- Ana birim miktarı (miktar × çarpan) en çok 6 ondalık; değilse 400 (faturadaki denetimle aynı: aksi hâlde sipariş tam faturalanamaz, rezerv kapanmaz; Codex `uctanuca-1` Y5). Siparişten faturada satırın kendi carisi ve deposu da denetlenir (Y3); sıfır tutarlı faturaya nakit kapatma 400 (Y4, varsayılan karar).
- Düzenleme ve silme yalnız faturası/karşılanması/devri/hazır miktarı olmayan, başlığı ya da satırı iptal edilmemiş alınan/verilen siparişte (yoksa 409); kullanıcının depo yetkisi başlık ve satır depolarına uymalı (yoksa 403). Düzenleme ayrıca dövizli, indirimli ya da ek vergili (ÖTV, masraf, tevkifat) siparişi reddeder (400): uç tutarları indirimsiz TL olarak yeniden hesaplar. Düzenlemede siparişin bütün satırları gönderilir; satır ekleme/çıkarma, birim ve KDV değişikliği yok (izlenmedi). Program düzenlemede kilit kullanmıyor (`SIPARIS`'te sürüm kolonu yok: reçetedeki "`SatirVerNo` ile iyimser kilit" kararı uygulanamadı); API satırları kilitler, son yazan kazanır (program gibi; iki ekranın eski kopyadan gönderdiği düzenlemeden ikincisi kazanır).
- Programın `UPDATE URETIM` (bağlı üretim emrinin cari adı/numarası) komutu bu uçta gönderilmez: uç cariyi ve numarayı değiştirmediği için hep etkisiz.
- Silmeden sonra başlığın gerçekten silindiği doğrulanır (InsteadOf trigger karşılanmış siparişi sessizce silmez).
- Kilit sırası: stok kartları (kimlik sırasıyla), başlık, satırlar. Satırlar kilitlendikten sonra stok kümesi değişmişse 409 (tekrar denenir).
- Çok satırlı siparişte başlık KDV'si satır KDV'lerinin toplamı yuvarlanarak bulunur; programın satır satır mı topluca mı yuvarladığı izlenmedi (tek satırlı izlerde ikisi aynı).

**Kanıt:** [`siparis-1`](../../data/esitlik/siparis-1.md) (2026-12-13): ERP'de alınan sipariş (cari 00002, stok 00001, 3 Adet × 9,090909, %10) → miktar 5 → sil; verilen sipariş (stok 00003, 2 KUTU × 1000, %20); API'de aynısı + yetkisiz ekle/düzenle/sil 403, satırsız sipariş 400, boş satır 400, tanımsız birim 400, pasif stok 400, olmayan cari 404, sıfır miktar 400, düzenlemede eksik satır 400, silineni tekrar silme 404. **ERP = API = Günlük** ilk koşuda (13 istek) ve Codex düzeltmelerinden sonra (15 istek); stok kartı `REZERVMIKAR`/`BEKLENENSIPARIS`, `SIPARIS_DEL`, `SIPARISDT_DEL`, `SILINEN` birebir.

**Codex denetimi** ([`siparis-yazma-1`](../../data/denetim/siparis-yazma-1.md), 1 K, 4 Y, 5 O):

| # | Bulgu | Sonuç |
|---|---|---|
| K1 | Düzenleme/silmede depo yetkisi yok | Düzeltildi: başlık ve satır depoları (403) |
| Y1 | Yalnız satırı iptal edilmiş sipariş kabul ediliyor | Düzeltildi: satırda `SP_IptalEdildi` → 409 |
| Y2 | Dövizli sipariş düzenlemede TL olarak eziliyor | Düzeltildi: düzenlemede 400 |
| Y3 | İndirimli/ek vergili sipariş düzenlemede bozuluyor | Düzeltildi: düzenlemede 400 |
| Y4 | Eşzamanlı düzenlemede kayıp güncelleme | Program da kilitsiz; `SIPARIS`'te sürüm kolonu yok. Varsayılan karar olarak yazıldı |
| O1 | Stok kümesi kilitten sonra değişebilir | Düzeltildi: yeniden karşılaştırma, 409 |
| O2 | Satırsız başlıkta boş düzenleme | Düzeltildi: 400 |
| O3 | `satirlar: [null]` 500 veriyor | Düzeltildi: 400 |
| O4 | Hata mesajında istemcinin birim metni | Düzeltildi: mesajdan çıkarıldı |
| O5 | Eklemede `TABLODEGKISI 'SIPARIS'` boşluksuz mu | Eşitlik koşusunda program da `'SIPARIS '` yazdı; değişiklik yok |

## Uygulama (API, 2026-12-13): verilen teklif, teklifi siparişe dönüştürme (5.2)

**İz (2026-12-13, `teklif-1` ERP adımları):** teklif ekleme SP4 ile aynı; fiyat yine listeden gelmedi (0, elle girildi). Dönüştürme SP5 ile aynı sırada, ancak başlığın `SIPARISNO`'su alınan sipariş serisinden yeni numara aldı (yukarıda). Teklif silme sipariş silme ile aynı (`SILINEN.IslemKodu 'SP_VerilenTeklif'`).

| Uç | Yetki | Ne yapar |
|---|---|---|
| `POST /entegrasyon/siparis` (`tur: teklif`) | `SP_VerilenTeklifEkleme` | Verilen teklif: alınan siparişle aynı yazım, `TeklifDurumu = 1`; rezerv tutmaz |
| `POST /entegrasyon/siparis/{id}/siparise-donustur` | `SP_AlinanSiparisEkleme` | Teklifi alınan siparişe çevirir: satırların, sonra başlığın türü; başlığa alınan sipariş serisinden yeni numara; rezervi trigger yazar |
| `PUT` / `DELETE /entegrasyon/siparis/{id}` | `SP_VerilenTeklifDegistirme` / `…Silme` | Sipariş ile aynı kurallar |

**Varsayılan kararlar:**

- Dönüştürmenin Verim'de ayrı yetki kodu yok ([K14](index.md)); sipariş açıldığı için `SP_AlinanSiparisEkleme` istenir.
- Yalnız verilen teklif dönüştürülür (alınan teklif izlenmedi, API'de yok). Faturalı/iptal satırlı teklif reddedilir (siparişle aynı denetim); satırsız, dövizli/indirimli/ek vergili ya da bekleyen durumda olmayan satırlı teklif de (400). Program dönüştürmede başlığı iyimser kilitle günceller; API kilit altında yapar, ekranda eski görülen teklif sonradan değişmişse yeni haliyle dönüşür (siparişteki kilitsiz düzenleme kararıyla aynı).
- Satırdaki `STOKDOVIZEDERI` program formunda fiyatın girildiği andaki `miktar × fiyat`'tır (fiyat miktardan önce girilirse birim fiyat; SP4 izinde 24, bu koşuda 12): ekran yan etkisi, ürün okumaz; API birim fiyatı (2 ondalık) yazar. Vakada ERP'de fiyat miktardan önce girildi.

**Kanıt:** [`teklif-1`](../../data/esitlik/teklif-1.md) (2026-12-13): ERP'de teklif (2 Adet × 12, %10) → siparişe dönüştür; ikinci teklif (1 × 15) → sil; API'de aynısı + yetkisiz teklif ekleme ve dönüştürme 403, teklif olmayan kaydı dönüştürme 400, olmayan kayıt 404, dönüştürülmüş teklifi tekrar dönüştürme 400. İlk koşuda tek fark başlık numarasıydı (API numarayı koruyordu); düzeltmeden sonra ve Codex düzeltmelerinden sonra **ERP = API = Günlük** (9 istek); rezerv (`REZERVMIKAR` → 2), `SIPARIS_DEL`, `SILINEN` birebir.

**Codex denetimi** ([`teklif-1`](../../data/denetim/teklif-1.md), 0 K, 3 Y, 3 O):

| # | Bulgu | Sonuç |
|---|---|---|
| Y1 | Dövizli teklif dönüştürülebiliyor | Düzeltildi: 400 |
| Y2 | Satırsız teklif dönüştürülebiliyor | Düzeltildi: 400 |
| Y3 | Kapalı (`SP_Tamamlandi`) satır dönüşür ama rezerv tutmaz | Düzeltildi: yalnız bekleyen satırlı teklif |
| O1 | Programın dönüştürmedeki iyimser kilidi yok | Kilit altında; varsayılan karar olarak yazıldı |
| O2 | Dönüştürme yetkisi kayıt okunduktan sonra denetleniyor | Düzeltildi: önce yetki |
| O3 | Açıklamalarda "aynı numara" | Düzeltildi (uç açıklaması ve reçete) |

## Uygulama (API, 2026-12-13): sipariş iptali (5.3)

**İz (2026-12-13, `iptal-1` ERP adımları):** SP11 ile aynı. Ek olarak form satırı bütün kolonlarıyla yeniden yazdığı için iptalde satırda `STOKDOVIZEDERI = miktar × birim fiyat`, `TOPLAMMALIYET` doluysa 0 (verilende 2000 → 0, alınanda NULL kalır) ve satırın `SIPARISNO`'su başlığınkiyle eşitlenir (teklif dönüşümünden kalan satır `/00001` → `/00002`).

| Uç | Yetki | Ne yapar |
|---|---|---|
| `POST /entegrasyon/siparis/{id}/iptal` | `SP_AlinanSiparisDegistirme` / `SP_VerilenSiparisDegistirme` | Başlık ve satırlar `SP_IptalEdildi`, tutarlar 0/NULL, miktar korunur → `TABLODEGKISI`. Başlığı trigger `SP_Karsilandi` yapar, rezerv düşer |

**Varsayılan kararlar:**

- Program iptali formdan düzenleme olarak kaydettiği için yetki `…Degistirme`.
- Faturalı ya da kısmen karşılanmış sipariş iptal edilmez (409, düzenleme ile aynı denetim); iptal edilmiş sipariş yeniden iptal edilmez, düzenlenmez (409). Teklif iptali yok (400; teklif silinir). Dövizli/indirimli/ek vergili sipariş (iz yok) ve miktarı 0 satırlı sipariş (trigger iptali `SP_Karsilandi` ile ezer) reddedilir (400). İptalden geri dönüş yok.
- `UPDATE URETIM` (bağlı üretim emri yoksa etkisiz) ve `SPSEVKIYATPLANIDT` gönderilmez (5.1 ile aynı).
- İptal edilmiş sipariş başlıktan anlaşılmaz (trigger `SP_Karsilandi` yazar, [K13](index.md)); okuyan taraf satır durumuna bakar (SP11 kuralı).

**Bulgu (çekirdek trigger):** verilen sipariş iptalinde `STOKKART.BEKLENENSIPARIS` yeniden hesaplanmıyor, satır miktarı kadar düşülüyor: demoda önceki işlemlerden kalan 10 değeri iptalden sonra **-10** oldu (ERP ve API aynı). `BEKLENENSIPARIS` güvenilir değil; ürün bekleyen siparişi satırlardan hesaplamalı.

**Kanıt:** [`iptal-1`](../../data/esitlik/iptal-1.md) (2026-12-13): ERP'de alınan sipariş (teklif-1'den, 2 Adet) ve verilen sipariş (siparis-1'den, 2 KUTU) iptal; API'de aynısı + yetkisiz 403, faturalı sipariş 409, olmayan 404, tekrar iptal 409, iptal edilmişi düzenleme 409. İlk koşudaki satır farkları (`SIPARISNO`, `STOKDOVIZEDERI`, `TOPLAMMALIYET`) giderildikten sonra ve Codex düzeltmelerinden sonra **ERP = API = Günlük** (7 istek); rezerv (`REZERVMIKAR` 2 → NULL) birebir.

**Codex denetimi** ([`iptal-1`](../../data/denetim/iptal-1.md), 0 K, 2 Y, 2 O):

| # | Bulgu | Sonuç |
|---|---|---|
| Y1 | Miktarı 0 satırda trigger iptali `SP_Karsilandi` ile ezer | Düzeltildi: 400 |
| Y2 | `SPSEVKIYATPLANIDT` eklemesi yok | Değişiklik yok: 5.1 kararı (demoda sevkiyat planı yok, 5.1 Y4) |
| O1 | `UPDATE URETIM` yok | Değişiklik yok: 5.1 kararı (bağlı üretim emri senaryosu izlenmedi) |
| O2 | Teklif iptali 400 yerine yetkiye göre 403 dönebilir | Düzeltildi: teklif denetimi yetkiden önce |
| — | Dövizli/indirimli iptal izi yok | Önlem: 400 |

## Uygulama (API, 2026-12-14): KDV dahil sipariş (SP14)

- `POST /entegrasyon/siparis` isteğinde **`kdvDahil`** (true/false), formdaki KDV alanı gibi siparişe özel. Verilmezse: alınan sipariş ve teklif `SECENEK.SiparisKdvDurumu`; verilen sipariş **hariç** (varsayılan karar: verilen siparişin varsayılanını belirleyen seçenek izlenmedi). Verilirse seçeneği ezer.
- Hesap SP14: `TOPLAM` brüt, `KDVSIZTOPLAM` = `SATIRTUTARI` = matrah, KDV matrahtan; başlık `TOPLAM` = `ARATOPLAM` = Σ matrah; verilende `TOPLAMMALIYET` = matrah; `SEVIYE` yazılmaz.
- **Düzenleme:** KDV dahil sipariş `PUT` ile düzenlenemez → 400 (izlenmedi). Dönüştürme (teklif → sipariş) KDV durumunu korur; iptal ve silme tutar hesaplamaz.
- Yanıtta `kdvDahil`.

**Kanıt:** [`kdvdahil-2`](../../data/esitlik/kdvdahil-2.md) (2026-12-14): ERP'de alınan sipariş (2 satır) ve verilen sipariş Dahil ile; API'de aynısı + dahil düzenleme 400 (iki satır gönderilir, Codex O2) → **ERP = API = Günlük**. İlk koşuda (`kdvdahil-1`) `SEVIYE` farkı (dahilde NULL) çıktı, düzeltildi.

**Sınanmayanlar:** dahil teklif ve dönüşümü, dahil siparişi faturalandırma (6.3), seçenek dahilken `kdvDahil: false`.

## Uygulama (API, 2026-12-14): siparişten fatura (6.3)

**Uç:** ayrı uç yok; `POST /entegrasyon/fatura` satırında **`siparisSatirId`** (`FATURADT.SiparisDT_FID`). Bir faturada siparişli ve siparişsiz satırlar, birden çok siparişin satırları olabilir. Satırın stok, miktar, birim, fiyat, KDV ve indirimleri istemciden gelir (form siparişten doldurur; API kopyalamaz).

**Denetim (aynı transaction, kilitten sonra):**

| Durum | Sonuç |
|---|---|
| Sipariş satırı yok | 404 |
| Alınan sipariş → alış faturası, verilen sipariş → satış faturası, teklif | 400 |
| Sipariş başka carinin, satır başka stok kartının | 400 |
| Siparişin deposu kullanıcının depo yetkisinde değil | 403 |
| Dövizli sipariş; ek miktarlı (`Miktar2/3`) ya da tedarik bağlı (`SiparisDT_FID`) satır | 400 (izlenmedi) |
| Sipariş ya da satır durumu `SP_Bekliyor`, `SP_Hazir`, `SP_Karsilandi` (ya da boş) dışında: iptal, tamamlandı, onay bekliyor | 409 |
| Aynı sipariş satırına bağlı fatura satırlarının ana birim toplamı > izin verilen (tamamen karşılanmış dahil) | 409 (program engellemiyor, SP13) |

İzin verilen ana miktar = (`MIKTARI` − `DevirKarsilanan`) × `REFCARP` − Σ bağlı `FATURADT` (`GIRENMIKTAR` + `CIKANMIKTAR`): SP'nin `KARSILANAN` için topladığı değerin aynısı, kilit altında `FATURADT`'den. Yuvarlanmış `KALAN` kullanılmaz (1 KUTU = 3 Adet'te 2 Adet sonra 1 Adet kapanışı yanlış reddedilirdi) ve programın SP'yi faturadan sonra ayrı oturumdan çağırdığı aralıkta da doğru kalır.

Kilit sırası: cari, stok kartları, sipariş başlıkları (kimlik sırası), sipariş satırları ve bağlı fatura satırları; sipariş uçlarıyla aynı (stok, başlık, satır).

**Sipariş tarafını API yazmaz:** `KARSILANAN`, satır/başlık `DURUMKODU`, rezerv ve `BEKLENENSIPARIS`'i her fatura satırından sonra çağrılan `SP$FaturaAfterInsertTriggerYerine` → `SP$SiparisDurumuAyarla_SiparisSatirinaGore` ve sipariş trigger'ları yazar (SP9).

**Programın siparişten açılan faturası (iz, `siparisfatura-1`):**
- Komut sırası normal faturayla aynı; ek olarak `SiparisDT_FID`.
- Form boş alanları `''` ve `0` ile başlatır (normal faturada NULL): `FATURA.ACIKLAMA`, `ACIKLAMA2`, `ACIKLAMA3`, `TevkifatKodu`, `MagazaMaili` `''`, `TEVKIFAT` 0 (otomatik irsaliyeye de geçer); siparişten gelen satırda `OZELKOD`, `OZELKOD2`, `OZELKOD3`, `EKALAN1`, `EKALAN2`, `EKACIKLAMA` `''` (ölçü-renk ek açıklaması yazılmaz), `Miktar2`, `Miktar3` 0. API aynısını yapar: başlıkta herhangi bir satır siparişten ise, satırda o satır siparişten ise (karışık fatura izlenmedi).
- Birim KUTU → Adet değiştirilince form fiyatı 300'den **100**'e getirdi (sipariş fiyatının çevrimi 30 olurdu; SP12'de 1.000 → 100). Fiyatın kaynağı bilinmiyor [veri karşılaştırması]; vakada elle 30 yazıldı. API istemcinin fiyatını yazar.

**Kanıt:** [`siparisfatura-1`](../../data/esitlik/siparisfatura-1.md) (2026-12-14): ERP'de alınan sipariş (4 Adet × 25) → Faturalandır (tam satış faturası); verilen sipariş (2 KUTU × 300) → Faturalandır, birim Adet, 5 × 30 (kısmi, `KARSILANAN` 0,5, `KALAN` 1,5) → Faturalandır, önerilen kalan 1,5 KUTU (kapanış, `SP_Karsilandi`). API'de aynısı + yetkisiz 403, yanlış yön 400, başka cari 400, başka stok 400, olmayan satır 404, karşılanmışa ikinci fatura 409, kalandan fazla 409, iki satırda kalanı aşma 409. İlk koşuda `''`/0 başlatma ve `SEVIYE` farkları çıktı; düzeltmeden sonra **ERP = API = Günlük** (13 istek): `FATURA`, `FATURADT`, otomatik `IRSALIYE`, `SIPARIS`/`SIPARISDT` durum ve karşılama, `STOKKART` (`GIREN`, `CIKAN`, `BEKLENENSIPARIS`, rezerv), `CARIKART` birebir.

**Varsayılan kararlar:** fazla faturalandırma reddedilir (program izin verir); fiyat/KDV/indirim siparişle karşılaştırılmaz (formda değiştirilebiliyor); KDV durumu siparişten alınmaz (faturanın `kdvDahil`'i ya da firma seçeneği).

**Codex denetimi** ([`siparisfatura-yazma-1`](../../data/denetim/siparisfatura-yazma-1.md), 1 K, 3 Y, 2 O):

| # | Bulgu | Sonuç |
|---|---|---|
| K1 | Yalnız faturanın deposu denetleniyor; yetkisiz depodaki sipariş faturalanabilir | Düzeltildi: sipariş başlığının deposu da depo yetkisinde olmalı, 403 |
| Y1 | Yuvarlanmış `KALAN` ile denetim kesirli çarpanda yanlış ret ya da fazla karşılama | Düzeltildi: kalan bağlı `FATURADT` ana miktarlarından |
| Y2 | ERP faturayı yazıp SP'yi henüz çağırmamışken API eski `KALAN`'ı okur | Düzeltildi: Y1 ile aynı (`FATURADT` kilit altında toplanır) |
| Y3 | Tamamlanmış ya da onay bekleyen satır faturalanabiliyor | Düzeltildi: açık durumlar dışı 409 |
| O1 | Dövizli sipariş TL faturaya bağlanabiliyor | Düzeltildi: 400 |
| O2 | `Miktar2/3` ve tedarik bağı (`SiparisDT_FID2`) aktarılmıyor | Önlem: ek miktarlı ya da tedarik bağlı sipariş satırı 400 (izlenmedi) |

Düzeltmelerden sonra `siparisfatura-1` yeniden geçti (ERP = API = Günlük). Faz 7 ve Faz 1 kodundan sonra ERP adımlarıyla baştan [`siparisfatura-4`](../../data/esitlik/siparisfatura-4.md) (2026-12-14) de geçti. ERP notu: Faturalandır sipariş satırına **sağ tıkla** açılan menüden seçilmeli; shift+F10 menüsündeki Faturalandır formu satırsız açar.

**Sınanmayanlar:** depo yetkisi sınırlı kullanıcı (demoda yok; kod yolu), kesirli çarpanlı kapanış (1 KUTU = 3 Adet), eşzamanlı iki fatura, KDV dahil siparişin faturası, karışık (siparişli + siparişsiz) fatura, iki siparişten tek fatura, dövizli sipariş, `HAZIRMIKTAR` dolu sipariş, devir karşılanmış (`DevirKarsilanan`) satır, nakit kapatmalı siparişten fatura, siparişten kesilen faturanın silinmesi/düzenlenmesi (6.4).

## Denetim (G2, Codex, 2026-12-12)

Codex 20 bulgu verdi (`data/denetim/siparis-1.md`); başlıcaları tanımla doğrulandı:

| # | Bulgu | Doğrulama | Belgedeki sonuç |
|---|---|---|---|
| 9 | `KALAN`, `BEKLEYENMIKTAR` SP'nin yazdığı kolon değil | ✅ hesaplanan kolon (`sys.computed_columns`) | Genel yapı ve API düzeltildi |
| 7 | Teklif ve sipariş ortak sayaç değil | ✅ `SP$GetLastSeriNo` `ISLEMKODU` alıyor | Numara düzeltildi |
| 19 | Fiyat açıklaması tutarsız (30 değil 10) | ✅ `FIYAT` satış 10 KDV dahil | Fiyat düzeltildi |
| 6 | UPDATE trigger türü satırdan alıyor | ✅ | SP4/SP5 düzeltildi |
| 2 | Rezerv hesabı INSERT/DELETE ile UPDATE'te farklı (başlık/satır türü, `KALAN > 0` / `<> 0`, başlık durumu) | ✅ | [ERP raporu SP-1](../inceleme/07-erp-trigger-raporu.md); K13: program gibi |
| 3 | Satırın stok kartı değişince eski kartın `BEKLENENSIPARIS`'i düzeltilmiyor | ✅ | ERP raporu SP-2 |
| 15 | Satır yeniden açılırken başlığın **eski** durumu okunuyor | ✅ (`@siparisDurumKodu` başlık güncellenmeden önce okunuyor); SP7'de doğru sonuç iç içe ikinci tetiklemeden | ERP raporu SP-3 |
| 16 | İki SP'de atanmamış değişkenle `if` (başlangıç ataması hiç çalışmıyor) | ✅ | ERP raporu SP-4; `KARSILANAN` NULL olabilir |
| 4, 5 | Silme denetimi toplamla ve sessiz; satır silmede denetim yok | ✅ | API: 409 + kilit; ERP raporu SP-5 |
| 14 | Başlık trigger'ı iptal/karşılandı durumunu geri çevirebiliyor | ✅ | SP1 adım 2 |
| 1 | 🟧 `__SIPARIS_Delete` (`SP_Tedarik`) aynı plandaki diğer tedarik belgelerini de siliyor | ✅ tanım | tedarik silme API'de ilk sürümde yok |
| 10–13, 17, 18, 20 | Fazla karşılama/iade, `REFCARP` NULL/0, tedarik bağları, arşivde eksik UUID, çok satırlı komut, iki trigger sürümü | tanımla uyumlu; izlenmedi | Henüz izlenmeyenler listesinde |

### İkinci tur (SP8–SP11, Codex `siparis-2`, 14 bulgu)

| # | Bulgu | Doğrulama | Belgedeki sonuç |
|---|---|---|---|
| 1 | Faturadan siparişe güncellemeyi trigger yapmıyor | ✅ program `exec SP$FaturaAfterInsertTriggerYerine` çağırıyor, ayrı oturumdan | SP9, [fatura F1](yazma-fatura.md) ve API düzeltildi |
| 2, 3 | Fazla faturalandırma/iptal eşzamanlılığı; `SiparisDT_FID` bağı stok, cari, yön denetlemiyor | ✅ SP yalnız `SiparisDT_FID` ile topluyor | API: kilit + bağ doğrulaması |
| 4 | `KALAN` 0 olan satırda iptal durumu ezilebilir | ✅ iki `SP_Karsilandi` atamasında iptal koruması yok | SP11 kuralı sınırlandı; [ERP raporu SP-6](../inceleme/07-erp-trigger-raporu.md) |
| 5 | Miktar denetimi hangi birimde | ✅ `KARSILANAN` = ana birim toplamı / sipariş `REFCARP` | API: ana birimde denetim |
| 6 | `REFCARP` değişince `KARSILANAN` yeniden hesaplanmıyor | ✅ yalnız `Miktar2/Miktar3` koşulu | API: faturalı satırda birim değişikliği reddedilir |
| 7, 8, 10, 11 | "Koşulsuz", rezerv NULL genellemesi, iptal tutarları 0/NULL, `SP_Hazir` geçişi | ✅ | metin düzeltildi |
| 9, 12, 13, 14 | Tedarik bağlı verilen sipariş iptali, kesirli çarpan yuvarlaması, kapanışta çift durum `UPDATE`, `FATURADT.SEVIYE` | tanımla uyumlu; izlenmedi | Henüz izlenmeyenler |

## Henüz izlenmeyenler

Alınan teklif, kesirli çarpan (1 KUTU = 3), iki satırlı siparişte kısmi iptal, aynı stokta iki açık siparişten birinin iptali, verilen sipariş iptali, `HAZIRMIKTAR` dolu siparişin faturası, iptalden geri dönüş, kısmen faturalanmış siparişi iptal, sipariş ile faturada farklı birim, iade faturası, birim çevrimli satır (`REFCARP ≠ 1`), satırın stok kartını değiştirme, iki kullanıcının aynı anda numara alması, siparişten irsaliye ("Sevk Et"), sipariş iptali (`SP_IptalEdildi`), satır silme, dövizli sipariş, sipariş onayı, tahsilat işlemleri (form üstü menü), "Karşı Sipariş", "Teklif Oluştur".
