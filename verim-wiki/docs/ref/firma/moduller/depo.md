# Modül: Depo / Lokasyon / Sayım / Transfer / Lot / Seri

!!! info "Modül özeti"
    Depo kartları, depo bazında mevcut (hareketlerden hesaplanır, tabloda tutulmaz), depo sayımı (DEPOSAY, V21'de yoğun), depolar arası talep (DEPOTALEP, V1/V8), lokasyon ve lot/seri takibi. **Lot ve seri tabloları hiçbir müşteride kullanılmıyor.** LOKASYON mezbahada kulak numarası, üretimde reçete no olarak kullanılıyor. 🟧 Mobil depo transferi tabloları (`__DEPOTRANSFER*`) boş.
    Ayrıntı: **[Depo, sayım, transfer, lot/seri](../../../akislar/depo.md)**.


## Tablolar (22)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [DEPOLAR](../tablolar/DEPOLAR.md) | Depo kartları. Her stok hareketi (FATURADT, STOKFISIDT, SIPARISDT) Depolar_FID ile bir depoya bağlıdır; depo bazında mevcut, hareketlerden h | 3 | 1 | 14 | 2 | 11 | 3 | 11 | 2 | 3 | 3 | 4 |
| ✏️ | 🟦 | [DEPOLOKASYON](../tablolar/DEPOLOKASYON.md) | Stok başına varsayılan depo lokasyonu (Depolar_FID, StokKart_FID, Lokasyon). Hiçbir veritabanında kullanılmıyor; okuyan nesne yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [DEPOSAY](../tablolar/DEPOSAY.md) | Depo sayım başlığı. Sayılan miktarlar DEPOSAYDT'dedir; sayım stoğu kendisi değiştirmez — fark bir ST_MalSayimi stok fişiyle stoğa aktarılır  | 210 | 0 | 1 | 0 | 0 | 0 | 50 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [DEPOSAYDT](../tablolar/DEPOSAYDT.md) | Depo sayım satırları — stok başına sayılan miktar, sayım anındaki mevcut, fark ve değerler. GeraPOSWeb her okutmada satır ekler; aynı stok b | 87.325 | 0 | 1 | 0 | 0 | 0 | 1.445 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [DEPOTALEP](../tablolar/DEPOTALEP.md) | Depolar arası malzeme talebi başlığı (çıkan depo → giren depo). Talep, onay ve gerçekleşen toplamları satır trigger'larıyla tutulur; gerçekl | 0 | 0 | 2 | 0 | 0 | 10 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md) | Depo talep satırları — stok başına talep, onay ve gerçekleşen miktar. Gerceklesen, transfer fişi satırı (STOKFISIDT.DepoTalepDT_FID) yazılın | 0 | 0 | 12 | 0 | 0 | 15 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [LOKASYON](../tablolar/LOKASYON.md) | Depo içi lokasyon (raf/göz) tanımı. Çekirdekte raf kodu; yerel geliştirmede başka amaçla kullanılıyor — mezbahada hayvan kulak numarası, üre | 0 | 0 | 0 | 0 | 7 | 1 | 134 | 0 | 84.611 | 0 | 20.587 |
| ✏️ | 🟦 | [LOKASYONDETAY](../tablolar/LOKASYONDETAY.md) | Lokasyon özellik satırları (Konu, Aciklama). 🟧 __URETIMGIRISCIKISYAP reçete lokasyonu açınca reçetenin ilk 10 hammaddesini yazar. Tüm verita | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 125.343 | 0 | 0 |
| ✏️ | 🟦 | [LOT](../tablolar/LOT.md) | Lot (parti) kartı — lot no, stok, son kullanma/üretim tarihi, toplam giren/çıkan (LOTHAREKET trigger'ları artımlı yazar). Tüm veritabanların | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [LOTHAREKET](../tablolar/LOTHAREKET.md) | Lot hareketi — fatura/irsaliye/stok fişi satırına bağlı lot miktarı (Adedi, Olcusu, Kalite, SonKullanmaTarihi, UTS alanları). Trigger geçici | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SERIHRKT](../tablolar/SERIHRKT.md) | Seri numarası hareketi (fatura/stok fişi satırına bağlı). Insert trigger'ı geçici ID'leri çözer, eski hareketleri MUDAHALE='H' ile kilitler  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SERILER](../tablolar/SERILER.md) | Seri numarası kartı — stok, depo, lokasyon, son durum (DURUM), giriş belgesi. SERIHRKT trigger'ı son hareketi yansıtır. 🟧 __TABLOSEVKIYATBAR | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md) | Sipariş satırına ayrılan lot (rezerv). KarsilananMiktar, LOTHAREKET trigger'ı tarafından faturanın tüm lot hareketlerinin toplamıyla yazılır | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SPSERILER](../tablolar/SPSERILER.md) | Sipariş satırına ayrılan seri numaraları. Tüm veritabanlarında boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__DEPOSICAKLIK](../tablolar/__DEPOSICAKLIK.md) | 🟧 Depo sıcaklık ölçümü (Depolar_FID, Tarih, Saat, SicaklikDegeri) — soğuk hava deposu takibi için. Okuyan/yazan nesne yok; tüm veritabanları | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPOTRANSFER](../tablolar/__DEPOTRANSFER.md) | 🟧 Mobil/sevkiyat depo transferi başlığı (çıkan/giren depo, cari). Çıkış ve giriş ayrı stok fişleridir (ST_SairCikis → CikisFisi_FID, ST_Sair | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPOTRANSFERBARKODDT](../tablolar/__DEPOTRANSFERBARKODDT.md) | 🟧 Transferde okutulan sevkiyat koli barkodları (araç plaka, konteyner no). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPOTRANSFERDT](../tablolar/__DEPOTRANSFERDT.md) | 🟧 Mobil depo transferi satırı — sipariş/takım satırı ve sevkiyat koli barkoduna bağlı, Tamamlandi bayrağı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPOTRANSFERKABUL](../tablolar/__DEPOTRANSFERKABUL.md) | 🟧 Giren depoda kabul edilen koli barkodları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPOTRANSFERONAY](../tablolar/__DEPOTRANSFERONAY.md) | 🟧 Depo transferi onay başlığı (çıkış/giriş depo, araç plaka, konteyner). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPOTRANSFERONAYDT](../tablolar/__DEPOTRANSFERONAYDT.md) | 🟧 Depo transferi onay satırı (sipariş/takım satırı, onay miktarı). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__LOKDATA](../tablolar/__LOKDATA.md) | 🟧 Sıralı metin listesi (LokData, LokDataSira) — lokasyon seçenekleri için, muhtemelen. Okuyan/yazan nesne yok; boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## View'lar (10)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [DEPOTOPLAMI](../viewler/DEPOTOPLAMI.md) | Stok × depo giren/çıkan/mevcut ve maliyet. Yalnız FATURADT'yi okur (stok fişleri — sayım, transfer, üretim — dahil değil) ve miktarı numeric |
| ✏️ | 🟦 | [View_AktifDepoToplamlari](../viewler/View_AktifDepoToplamlari.md) | Stok başına 'satılabilir' mevcut: MevcudaEkleme=0 depolardaki FATURADT + STOKFISIDT hareketleri. UNION'da satır ID'si var ama FaturaDT_ID il |
| ✏️ | 🟦 | [View_DepoMevcutlari](../viewler/View_DepoMevcutlari.md) | Stok × depo giren/çıkan/mevcut (View_STOKHAREKETLERI_KISA üzerinden FATURADT + STOKFISIDT). Transfer ayna satırları dahil olduğundan depo ba |
| ✏️ | 🟦 | [View_DEPOTALEP](../viewler/View_DEPOTALEP.md) | Depo talebi listesi: DEPOTALEP + giren/çıkan depo adları; DepoONAY ('+' = Onaylama=1) ve SUBEONAY ('+' = StokFisi_FID dolu, transfer fişi aç |
| ✏️ | 🟦 | [View_KONSINYETOPLA](../viewler/View_KONSINYETOPLA.md) | Konsinye giriş/çıkış toplamı (stok bazında). |
| ✏️ | 🟦 | [View_KonsinyeToplamlari](../viewler/View_KonsinyeToplamlari.md) | Stok başına konsinye/emanet giren-çıkan toplamı (FATURADT, ISLEMKODU IR_KonsinyeGiris/Cikis ve sözlükte olmayan IR_EmanetGiris/Cikis). SP$Ba |
| ✏️ | 🟦 | [View_LOT](../viewler/View_LOT.md) | Lot kartı listesi (stok bilgisiyle). |
| ✏️ | 🟦 | [View_LOTHAREKET](../viewler/View_LOTHAREKET.md) | Lot hareketi listesi (belge bilgisiyle). |
| ✏️ | 🟦 | [View_LotSonKullanma](../viewler/View_LotSonKullanma.md) | Stok başına mevcudu olan lotların en yakın son kullanma tarihi (MIN(SonKullanmaTarihi), MevcutAdet &gt; 0). |
| ✏️ | 🟦 | [View_LOTTOPLAM](../viewler/View_LOTTOPLAM.md) | Lot bazında giren/çıkan/mevcut toplamı. |

## Stored Procedure'ler (4)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$CheckSeriNo](../prosedurler/SP$CheckSeriNo.md) | Verilen tablo/alanda belge numarasının (ör. FATURANO) başka kayıtta kullanılıp kullanılmadığını döndürür; lot/seri ile ilgisi yok. Dinamik S |
| ✏️ | 🟦 | [SP$DepoTransferiLotGirisi](../prosedurler/SP$DepoTransferiLotGirisi.md) | Depo transferi fişinde kaynak lot hareketlerinin hedef depo karşılığını (ayna LOTHAREKET, LotHareket_FID) yazar/günceller. |
| ✏️ | 🟦 | [SP$DepoTransferiSatirlari](../prosedurler/SP$DepoTransferiSatirlari.md) | Depo transferi fişinin ayna satırlarını (StokFisiDT_FID dolu, Depolar_FID = hedef, giren/çıkan yer değiştirmiş, LOKASYON↔KARSILOKASYON) asıl |
| ✏️ | 🟧 | [__DepoSayimTekrarlanan](../prosedurler/__DepoSayimTekrarlanan.md) | 🟧 Sayımın kopyasını açar; aynı stoğun tekrar okutulmuş satırlarını SUM(SAYILAN) ile birleştirir ve yeni DepoSay_ID döndürür. Eski sayım kalı |

## Trigger'lar (15)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_DEPOSAY_After_Delete](../triggerlar/TGR_DEPOSAY_After_Delete.md) | Sayım silinince satırlarını (DEPOSAYDT) siler. Tek satır varsayar; açıklama yorumu FATURA trigger'ından kopya. |
| ✏️ | 🟦 | [TGR_DEPOTALEPDT_After_Insert](../triggerlar/TGR_DEPOTALEPDT_After_Insert.md) | Talep satırının talep/onay/gerçekleşen miktarını DEPOTALEP toplamına ekler. Tek satır varsayar. |
| ✏️ | 🟦 | [TGR_DEPOTALEPDT_After_Update](../triggerlar/TGR_DEPOTALEPDT_After_Update.md) | Talep satırındaki değişikliğin farkını DEPOTALEP toplamına yansıtır. DELETE karşılığı yok. |
| ✏️ | 🟦 | [TGR_LOTHAREKET_After_Delete](../triggerlar/TGR_LOTHAREKET_After_Delete.md) | Lot hareketi silinince LOT toplamlarını ve sipariş lot karşılanan miktarını düşer. |
| ✏️ | 🟦 | [TGR_LOTHAREKET_After_Insert](../triggerlar/TGR_LOTHAREKET_After_Insert.md) | Lot hareketinin geçici (negatif) ya da gerçek FaturaDT/StokFisiDT ID'sinden fatura, irsaliye, depo, lokasyon, işlem kodunu doldurur; LOT.Top |
| ✏️ | 🟦 | [TGR_LOTHAREKET_After_Update](../triggerlar/TGR_LOTHAREKET_After_Update.md) | Lot hareketi değişince LOT toplamlarını ve sipariş lot karşılanan miktarını düzeltir. |
| ✏️ | 🟦 | [TGR_SERIHRKT_After_Delete](../triggerlar/TGR_SERIHRKT_After_Delete.md) | Seri hareketi silinince SERILER'i önceki hareketin durumuna döndürür. |
| ✏️ | 🟦 | [TGR_SERIHRKT_After_Insert](../triggerlar/TGR_SERIHRKT_After_Insert.md) | Seri hareketinin geçici ID'lerini çözer; aynı seri no'nun önceki hareketlerini MUDAHALE='H' ile silinemez yapar; SERILER'e son durumu, depoy |
| ✏️ | 🟦 | [TGR_SERIHRKT_InsteadOf_Delete](../triggerlar/TGR_SERIHRKT_InsteadOf_Delete.md) | Silinecek seri hareketlerini imleçle tek tek siler (After_Delete'in tek satır varsayımı için). Sipariş güncelleme yorumu var ama kodu yok. |
| ✏️ | 🟦 | [TGR_SERILER_Instead_Of_Delete](../triggerlar/TGR_SERILER_Instead_Of_Delete.md) | Seri numarasının hareketi varsa silmeyi sessizce yok sayar; yoksa siler. Tek satır varsayar. |
| ✏️ | 🟦 | [TGR_SPRLOTHAREKET_After_Delete](../triggerlar/TGR_SPRLOTHAREKET_After_Delete.md) | Sipariş lot satırı silinince ilgili toplamları düzeltir. |
| ✏️ | 🟦 | [TGR_SPRLOTHAREKET_After_Insert](../triggerlar/TGR_SPRLOTHAREKET_After_Insert.md) | Sipariş lot satırının geçici SiparisDT ID'sini çözer, sipariş/stok/işlem kodunu ve GirenAdet/CikanAdet'i doldurur. LOT toplamı güncellemesi  |
| ✏️ | 🟦 | [TGR_SPRLOTHAREKET_After_Update](../triggerlar/TGR_SPRLOTHAREKET_After_Update.md) | Sipariş lot satırı değişince bağlı alanları günceller. |
| ✏️ | 🟧 | [__DEPOTRANSFERONAYDT_DELETE](../triggerlar/__DEPOTRANSFERONAYDT_DELETE.md) | 🟧 Ölü trigger: son onay satırı silinince başlığı silmesi gerekirken @depoTransferId hiç atanmadığı (NULL) için hiçbir şey silmez; başlıklar  |
| ✏️ | 🟧 | [__LOKASYONINSERT](../triggerlar/__LOKASYONINSERT.md) | 🟧 LOKASYON eklenince boş LOKASYON'a 'E'+ID, boş ACIKLAMA'ya LOKASYON değerini yazar. Tek satır varsayar. |

## Fonksiyonlar (14)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$DepolarBarkodLokasyon](../fonksiyonlar/FN$DepolarBarkodLokasyon.md) | Bir stoğun depo × barkod × lokasyon kırılımında giren/çıkan ve açık sipariş (rezerve) miktarı. 🟧 __FaturaWebIslemleri okur. |
| ✏️ | 🟦 | [FN$DepolarinStokMevcudu](../fonksiyonlar/FN$DepolarinStokMevcudu.md) | Bir stoğun (@stokid) depo depo giren/çıkan/mevcudu (FATURADT + STOKFISIDT, UNION ALL). Doğru ve sade; API için önerilen. |
| ✏️ | 🟦 | [FN$DepoStokEderleri](../fonksiyonlar/FN$DepoStokEderleri.md) | Bir deponun stok mevcutları × STOKKART.ALISFIYATI (FN$DepoStokMevcutlari üzerine maliyet). |
| ✏️ | 🟦 | [FN$DepoStokMevcutlari](../fonksiyonlar/FN$DepoStokMevcutlari.md) | Bir deponun (@depoid) stok başına giren/çıkan/mevcudu; FATURADT + STOKFISIDT (UNION, satır ID'li). Depo bazında doğru kaynak. |
| ✏️ | 🟦 | [FN$DepoyaGoreStoklar](../fonksiyonlar/FN$DepoyaGoreStoklar.md) | Bir carinin bekleyen siparişlerindeki stokların verilen depodaki mevcudu (View_STOKOZET). |
| ✏️ | 🟦 | [FN$LokasyonStokMevcudu](../fonksiyonlar/FN$LokasyonStokMevcudu.md) | Bir stoğun bir depodaki lokasyon bazında mevcudu (boş lokasyon hariç). |
| ✏️ | 🟦 | [FN$LotHareketListele](../fonksiyonlar/FN$LotHareketListele.md) | Bir lotun hareketlerini karşı hareketleriyle listeler. Lot kullanılmadığı için veride sonuç yok. |
| ✏️ | 🟦 | [FN$LotHareketListeleParcalanan](../fonksiyonlar/FN$LotHareketListeleParcalanan.md) | Parçalanan (ölçüsü bölünen) lot hareketlerini listeler. |
| ✏️ | 🟦 | [FN$LotHareketListele_TumStoklar](../fonksiyonlar/FN$LotHareketListele_TumStoklar.md) | Tüm stoklar için FN$LotHareketListele. |
| ✏️ | 🟦 | [FN$LotMevcudu](../fonksiyonlar/FN$LotMevcudu.md) | Lot + stok + ölçü + kalite için kalan miktar (imleçle karşı hareketleri düşer). |
| ✏️ | 🟦 | [FN$StokDepoMevcudu](../fonksiyonlar/FN$StokDepoMevcudu.md) | Stok + depo + lokasyon için giren/çıkan. FATURADT ve STOKFISIDT toplamlarını iki satır olarak UNION ile döndürür; iki toplam aynıysa biri dü |
| ✏️ | 🟦 | [FN$StokLotHareketi](../fonksiyonlar/FN$StokLotHareketi.md) | Bir stoğun lot hareketleri. |
| ✏️ | 🟦 | [FN$TarihliStokDepoMevcudu](../fonksiyonlar/FN$TarihliStokDepoMevcudu.md) | FN$StokDepoMevcudu'nun tarih sınırlı hâli (IRSALIYETARIHI &lt;= @tarih); aynı UNION sorunu. |
| ✏️ | 🟧 | [__DepolarinStokMevcuduRezervli](../fonksiyonlar/__DepolarinStokMevcuduRezervli.md) | 🟧 Stok × depo mevcudu − açık sipariş miktarı. GeraPOSWeb (DepolarinStokMevcuduRepository) kullanıyor. Depo transferlerini (ST_DepoTransferi) |
