# Trigger'lar — Firma Veritabanı (Verim_N)

Toplam **228** nesne. Satır sayıları her veritabanı için ayrı verilmiştir.

## Cari Hesap / Adres / Plasiyer / Risk (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_ADRES_After_Update](../triggerlar/TGR_ADRES_After_Update.md) | ADRES güncellenince Upt_Flg aktarım bayrağını yönetir (1→2 geçişinde 1'e döndürür, aksi halde 2 yapar). |
| ✏️ | 🟦 | [TGR_CARIKART_After_Delete](../triggerlar/TGR_CARIKART_After_Delete.md) | Cari silinince cariye özel FIYAT ve ADRES kayıtlarını siler, rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_CARIKART_After_Update](../triggerlar/TGR_CARIKART_After_Update.md) | Cari güncellenince masraf carisi bakiye kuralını uygular, cari türü masraftan çıkınca bakiyeyi yeniden hesaplar ve web carisi durum değişimi |

## Depo / Lokasyon / Sayım / Transfer / Lot / Seri (15)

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

## Fatura (17)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FaturaDTAfterDelete](../triggerlar/FaturaDTAfterDelete.md) | Silinen fatura satırını DEGISENSATIR kuyruğuna yazar (sonradan toplu stok yeniden hesaplama için). |
| ✏️ | 🟦 | [FaturaDTAfterUpdate](../triggerlar/FaturaDTAfterUpdate.md) | Fatura satırında stok kartı veya sipariş satırı değişince satırı DEGISENSATIR kuyruğuna yazar (sonradan toplu stok yeniden hesaplama için). |
| ✏️ | 🟦 | [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md) | Silinen fatura satırının stok, sipariş, tedarik, İndirim-Masraf-Hizmet ve konsinye etkilerini geri alır; satırı FATURADT_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_FaturaDT_After_Insert](../triggerlar/TGR_FaturaDT_After_Insert.md) | Fatura satırı eklenince faturanın otomatik irsaliyesini oluşturur/bağlar, stok kartı toplamlarını ve İndirim-Masraf-Hizmet bakiyesini güncel |
| ✏️ | 🟦 | [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md) | Fatura satırı güncellenince sipariş durumunu, irsaliye-fatura bağını, stok kartı toplamlarını, son alış/satış fiyatlarını, alt stok ve konsi |
| ✏️ | 🟦 | [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md) | Fatura satırı silinmeden önce ona bağlı alt stok, seri, lot, e-fatura vergi, ihracat ve muhasebe kayıtlarını siler; sonra satırı siler. |
| ✏️ | 🟦 | [TGR_FaturaDT_InsteadOf_Update](../triggerlar/TGR_FaturaDT_InsteadOf_Update.md) | FATURADT'ye yapılan her UPDATE'i satır satır, sabit bir kolon listesiyle yeniden uygular — listede olmayan kolonlardaki değişiklikler sessiz |
| ✏️ | 🟦 | [TGR_FATURASTOKDETAY_After_Insert](../triggerlar/TGR_FATURASTOKDETAY_After_Insert.md) | FATURASTOKDETAY'a FaturaDT_FID'siz eklenen kayıtları FaturaDT_UUID üzerinden ilgili fatura satırına bağlar. |
| ✏️ | 🟦 | [TGR_Fatura_After_Delete](../triggerlar/TGR_Fatura_After_Delete.md) | Silinen faturayı cari bakiyeden düşer, FATURA_DEL'e arşivler, muhasebe/proje kayıtlarını siler ve satırsız kalan irsaliyeleri temizler. |
| ✏️ | 🟦 | [TGR_FATURA_After_Insert](../triggerlar/TGR_FATURA_After_Insert.md) | Yeni faturanın borç/alacak tutarlarını carinin bakiyesine ekler ve son işlem tarihini günceller. |
| ✏️ | 🟦 | [TGR_Fatura_After_Update](../triggerlar/TGR_Fatura_After_Update.md) | Fatura güncellenince cari bakiyesini, bağlı irsaliyeyi, proje dağılımını ve aktarım bayrağını eşitler; iptalde lot/seri hareketlerini siler. |
| ✏️ | 🟦 | [TGR_Fatura_InsteadOf_Delete](../triggerlar/TGR_Fatura_InsteadOf_Delete.md) | Fatura silinirken satırlarını siler ya da (irsaliyeden gelmişse) irsaliyeye geri döndürür, bağlı ihracat/puan/sevkiyat kayıtlarını temizler, |
| ✏️ | 🟦 | [TGR_PerFatura_InsteadOf_Delete](../triggerlar/TGR_PerFatura_InsteadOf_Delete.md) | Periyodik fatura şablonu silinirken önce satırlarını (PERFATURADT) siler. |
| ✏️ | 🟧 | [__FATURA_INSERT](../triggerlar/__FATURA_INSERT.md) | Yeni faturanın ACIKLAMA3 değerini, ilk satırının geldiği siparişin ACIKLAMA3 alanına kopyalar. |
| ✏️ | 🟧 | [__FATURA_UPDATE](../triggerlar/__FATURA_UPDATE.md) | ACIKLAMA3'ü siparişe kopyalamak için yazılmış ama koşul hatası yüzünden HİÇ ÇALIŞMAYAN güncelleme trigger'ı. |
| ✏️ | 🟧 | [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md) | Silinen fatura satırına bağlı müstahsil lokasyon/stok fişlerini, takım detaylarını, sipariş rezervlerini ve sevkiyat barkodlarını temizler. |
| ✏️ | 🟧 | [__J_FATURA_DELETE](../triggerlar/__J_FATURA_DELETE.md) | Silinen faturaya bağlı stok fişlerini ve satış faturasının otomatik 'Fire Fişi'ni siler. |

## Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur (32)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md) | Banka işlemi silinince banka kartı, cari, taksit, INDMASHIZ toplamlarını geri alır, FATURA ve POSTAHSILDT'yi (hesaba geçme) günceller; karşı |
| ✏️ | 🟦 | [TGR_BANKAISLEM_After_Insert](../triggerlar/TGR_BANKAISLEM_After_Insert.md) | Banka kartı borç/alacak (+masraf), cari (ters yön), virmanda karşı banka kaydı, taksit/kredi carisi, INDMASHIZ. Virman karşılığında SERINO N |
| ✏️ | 🟦 | [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md) | Banka işlemi değişince banka kartı, cari ve karşı kayıt farklarını uygular. |
| ✏️ | 🟦 | [TGR_CEKBORDRODT_After_Delete](../triggerlar/TGR_CEKBORDRODT_After_Delete.md) | Bordro satırı silinince çeki önceki bordro durumuna döndürür; ilk giriş satırıysa CEKKART'ı ve muhasebe hareketini siler; CEKBORDRODT_DEL ar |
| ✏️ | 🟦 | [TGR_CEKBORDRODT_After_Insert](../triggerlar/TGR_CEKBORDRODT_After_Insert.md) | Bordro satırı eklenince CEKKART'ı oluşturur/günceller (durum, devir hesabı) ve tahsil/ödeme türlerinde kasa/banka kaydı yazar. |
| ✏️ | 🟦 | [TGR_CEKBORDRODT_After_Update](../triggerlar/TGR_CEKBORDRODT_After_Update.md) | Bordro satırı değişince CEKKART bilgilerini eşitler. |
| ✏️ | 🟦 | [TGR_CekBordroDT_InsteadOf_Delete](../triggerlar/TGR_CekBordroDT_InsteadOf_Delete.md) | Bordro satırlarını imleçle tek tek siler (After_Delete'in tek satır varsayımı için). |
| ✏️ | 🟦 | [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md) | Bordro silinince satırlarını, kasa/banka kayıtlarını ve proje bağını siler, cariden düşer, CEKBORDRO_DEL arşivi. |
| ✏️ | 🟦 | [TGR_CEKBORDRO_After_Insert](../triggerlar/TGR_CEKBORDRO_After_Insert.md) | Bordro eklenince cari borç/alacak ve kasa/banka tahsil-ödeme türlerinde KASAISLEM/BANKAISLEM kaydı. |
| ✏️ | 🟦 | [TGR_CEKBORDRO_After_Update](../triggerlar/TGR_CEKBORDRO_After_Update.md) | Bordro değişince cari, kasa/banka kayıtları ve BAGLIPROJEDT'yi eşitler. |
| ✏️ | 🟦 | [TGR_CekKart_After_Delete](../triggerlar/TGR_CekKart_After_Delete.md) | Silinen çeki CEKKART_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_CekKart_After_Update](../triggerlar/TGR_CekKart_After_Update.md) | Çekin eski hâlini CEKKART_upt geçmiş tablosuna yazar. |
| ✏️ | 🟦 | [TGR_DEKONTFISI_After_Delete](../triggerlar/TGR_DEKONTFISI_After_Delete.md) | Silinen dekont fişini DEKONTFISI_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_DEKONTISL_After_Delete](../triggerlar/TGR_DEKONTISL_After_Delete.md) | Dekont satırı silinince cari borç/alacağından düşer. |
| ✏️ | 🟦 | [TGR_DekontIsl_After_Insert](../triggerlar/TGR_DekontIsl_After_Insert.md) | Dekont satırının borç/alacağını cariye aynı yönde ekler. |
| ✏️ | 🟦 | [TGR_DEKONTISL_After_Update](../triggerlar/TGR_DEKONTISL_After_Update.md) | Upt_Flg yönetimi; cari değiştiyse eskisinden düşüp yenisine ekler, değişmediyse farkı yazar (NULL↔değer geçişinde eski cari düşülmez). |
| ✏️ | 🟦 | [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md) | Kasa işlemi silinince kasa kartı, cari, taksit ve INDMASHIZ toplamlarını geri alır, FATURA'yı günceller; karşı kasa/banka kaydını, bağlı mas |
| ✏️ | 🟦 | [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md) | Kasa kartı giren/çıkan (yalnız kasa dövizinde), virman/döviz karşılık kaydı, bankaya yatan/çekilende BANKAISLEM, cari (ters yön), taksit/kre |
| ✏️ | 🟦 | [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md) | Kasa işlemi değişince kasa kartı, cari ve karşı kayıt farklarını uygular. |
| ✏️ | 🟦 | [TGR_KASAISLEM_InsteadOf_Delete](../triggerlar/TGR_KASAISLEM_InsteadOf_Delete.md) | Kasa işlemlerini imleçle tek tek siler (çok satır güvenli). |
| ✏️ | 🟦 | [TGR_KASAKART_InsteadOf_Update](../triggerlar/TGR_KASAKART_InsteadOf_Update.md) | Kasa kartı güncellenirken döviz değiştiyse giren/çıkanı yeni dövizdeki hareketlerden yeniden hesaplar; değişmediyse gelen değerleri yazar (N |
| ✏️ | 🟦 | [TGR_KURTBL_After_Insert](../triggerlar/TGR_KURTBL_After_Insert.md) | Serbest kuru NULL olan kur kaydını eklendiği anda siler. |
| ✏️ | 🟦 | [TGR_POSTAHSILDT_After_Delete](../triggerlar/TGR_POSTAHSILDT_After_Delete.md) | Silinen POS taksit satırını POSTAHSILDT_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_POSTAHSIL_After_Delete](../triggerlar/TGR_POSTAHSIL_After_Delete.md) | POS tahsilatı silinince satırlarını siler, cari ve taksitleri geri alır, arşivler. Tek satır varsayar: toplu silmede yalnız bir başlığın sat |
| ✏️ | 🟦 | [TGR_POSTAHSIL_After_Insert](../triggerlar/TGR_POSTAHSIL_After_Insert.md) | POS tahsilatı eklenince cariye ve taksit planına (kredi carisi) yazar. |
| ✏️ | 🟦 | [TGR_POSTAHSIL_After_Update](../triggerlar/TGR_POSTAHSIL_After_Update.md) | POS tahsilatı değişince cari ve taksit farklarını uygular. |
| ✏️ | 🟦 | [TGR_TaksitPlaniDT_After_Update](../triggerlar/TGR_TaksitPlaniDT_After_Update.md) | Taksit satırı değişince başlığın toplam/kalan alanlarını yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_TaksitPlaniDT_InsteadOf_Delete](../triggerlar/TGR_TaksitPlaniDT_InsteadOf_Delete.md) | Taksit satırlarını imleçle tek tek siler. |
| ✏️ | 🟦 | [TGR_TaksitPlani_After_Delete](../triggerlar/TGR_TaksitPlani_After_Delete.md) | Taksit planı silinince cariden düşer ve arşivler. |
| ✏️ | 🟦 | [TGR_TAKSITPLANI_After_Insert](../triggerlar/TGR_TAKSITPLANI_After_Insert.md) | Taksit planı eklenince cariye kredi borç/alacak yazar. |
| ✏️ | 🟦 | [TGR_TAKSITPLANI_After_Update](../triggerlar/TGR_TAKSITPLANI_After_Update.md) | Taksit planı değişince cari farkını uygular. |
| ✏️ | 🟦 | [TGR_TaksitPlani_InsteadOf_Delete](../triggerlar/TGR_TaksitPlani_InsteadOf_Delete.md) | Taksit planını silerken önce satırlarını siler. |

## Muhasebe / e-Defter / Bilanço (6)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_MuhFisiDT_After_Delete](../triggerlar/TGR_MuhFisiDT_After_Delete.md) | MUHFISIDT silinince HESAPPLANI'de kodun her kırılımından borç/alacağı düşer ve satırı MUHFISIDT_DEL'e arşivler. Tek satır varsayar (InsteadO |
| ✏️ | 🟦 | [TGR_MuhFisiDT_After_Insert](../triggerlar/TGR_MuhFisiDT_After_Insert.md) | MUHFISIDT eklenince borç/alacağı HESAPPLANI'de hesap kodunun her kırılımına ekler. Tek satır varsayar. |
| ✏️ | 🟦 | [TGR_MuhFisiDT_After_Update](../triggerlar/TGR_MuhFisiDT_After_Update.md) | Hesap kodu değişirse eski kodun kırılımlarından düşüp yenisine ekler; kod aynıysa farkı (yeni − eski) ekler. Hesap kodu NULL'dan değere ya d |
| ✏️ | 🟦 | [TGR_MuhFisiDT_InsteadOf_Delete](../triggerlar/TGR_MuhFisiDT_InsteadOf_Delete.md) | Silinen MUHFISIDT satırlarını imleçle tek tek siler, böylece After_Delete her satır için çalışır. |
| ✏️ | 🟦 | [TGR_MuhFisi_After_Delete](../triggerlar/TGR_MuhFisi_After_Delete.md) | Silinen muhasebe fişi başlığını MUHFISI_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_MuhFisi_InsteadOf_Delete](../triggerlar/TGR_MuhFisi_InsteadOf_Delete.md) | Fiş silinince önce satırlarını, sonra başlığı siler. Tek satır varsayar: toplu silmede yalnız bir fiş silinir (diğerleri sessizce kalır). Aç |

## Pazar Yeri / E-Ticaret Entegrasyonları (23)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__AMAZON_STOKKART_INSERT](../triggerlar/__AMAZON_STOKKART_INSERT.md) | 🟧 __AMAZONSTOK eklenince aktifse __AKTARIM'a (0, 'insert', 'AMAZON') yazar. |
| ✏️ | 🟧 | [__AMAZON_STOKKART_UPDATE](../triggerlar/__AMAZON_STOKKART_UPDATE.md) | 🟧 __AMAZONSTOK değişince __AKTARIM'a 'AMAZON' insert/update işi düşürür. |
| ✏️ | 🟧 | [__EPTT_STOK_INSERT](../triggerlar/__EPTT_STOK_INSERT.md) | 🟧 __EPTT_STOK eklenince aktifse (aktiflik UrunDurumu kolonundan okunur) __AKTARIM'a (0, 'insert', 'EPTT') yazar. |
| ✏️ | 🟧 | [__EPTT_STOK_UPDATE](../triggerlar/__EPTT_STOK_UPDATE.md) | 🟧 __EPTT_STOK değişince __AKTARIM'a 'EPTT' insert/update işi düşürür (Trendyol trigger'ı ile aynı kalıp). |
| ✏️ | 🟧 | [__GG_STOKKART_INSERT](../triggerlar/__GG_STOKKART_INSERT.md) | 🟧 __GG_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'GG') yazar (platform kapalı; ölü yol). |
| ✏️ | 🟧 | [__GG_STOKKART_UPDATE](../triggerlar/__GG_STOKKART_UPDATE.md) | 🟧 __GG_STOK değişince __AKTARIM'a GittiGidiyor işi düşürür (ölü yol). |
| ✏️ | 🟧 | [__HB_STOK_INSERT](../triggerlar/__HB_STOK_INSERT.md) | 🟧 __HB_STOK eklenince hbAktif=1 ise __AKTARIM'a (0, 'insert', 'HB') yazar. |
| ✏️ | 🟧 | [__HB_STOK_UPDATE](../triggerlar/__HB_STOK_UPDATE.md) | 🟧 Ölü trigger: yeni aktiflik değerini yanlış değişkene okuduğu için (@HB_Aktif hep NULL) hiçbir zaman kuyruğa iş düşürmez. HB'de aktif/pasif |
| ✏️ | 🟧 | [__IDEFIX_STOKKART_INSERT](../triggerlar/__IDEFIX_STOKKART_INSERT.md) | 🟧 __IDEFIX_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'IDEFIX') yazar. |
| ✏️ | 🟧 | [__IDEFIX_STOKKART_UPDATE](../triggerlar/__IDEFIX_STOKKART_UPDATE.md) | 🟧 __IDEFIX_STOK değişince __AKTARIM'a 'IDEFIX' insert/update işi düşürür. |
| ✏️ | 🟧 | [__MARKA_Delete2](../triggerlar/__MARKA_Delete2.md) | 🟧 __MARKA satırı silinince aynı OzelList_Id'li tüm satırları siler (yinelenen temizliği; tek satır varsayar). |
| ✏️ | 🟧 | [__MN_STOKKART_UPDATE](../triggerlar/__MN_STOKKART_UPDATE.md) | 🟧 __MODANISA_STOK değişince __AKTARIM'a 'MODANISA' insert/update işi düşürür. |
| ✏️ | 🟧 | [__N11_STOKKART_INSERT](../triggerlar/__N11_STOKKART_INSERT.md) | 🟧 __N11_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'n11') yazar. |
| ✏️ | 🟧 | [__N11_STOKKART_UPDATE](../triggerlar/__N11_STOKKART_UPDATE.md) | 🟧 __N11_STOK değişince __AKTARIM'a 'n11' insert/update işi düşürür. Yalnız 1. mağazanın aktifliğine (N11_Aktif) bakar; N11_Aktif_2 değişikli |
| ✏️ | 🟧 | [__NN_STOKKART_INSERT](../triggerlar/__NN_STOKKART_INSERT.md) | 🟧 __MODANISA_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'MODANISA') yazar (adı 'NN' — yazım hatası, Modanisa trigger'ı). |
| ✏️ | 🟧 | [__PZRM_STOKKART_INSERT](../triggerlar/__PZRM_STOKKART_INSERT.md) | 🟧 __PAZARAMA_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'PAZARAMA') yazar. |
| ✏️ | 🟧 | [__PZRM_STOKKART_UPDATE](../triggerlar/__PZRM_STOKKART_UPDATE.md) | 🟧 __PAZARAMA_STOK değişince __AKTARIM'a 'PAZARAMA' insert/update işi düşürür. |
| ✏️ | 🟧 | [__SM_STOKKART_INSERT](../triggerlar/__SM_STOKKART_INSERT.md) | 🟧 __SEFAMERVE_STOK eklenince aktifse __AKTARIM'a (0, 'insert', 'SFMRV') yazar. |
| ✏️ | 🟧 | [__SM_STOKKART_UPDATE](../triggerlar/__SM_STOKKART_UPDATE.md) | 🟧 __SEFAMERVE_STOK değişince __AKTARIM'a 'SFMRV' insert/update işi düşürür. |
| ✏️ | 🟧 | [__TY_STOKKART_INSERT](../triggerlar/__TY_STOKKART_INSERT.md) | 🟧 __TY_STOK eklenince Aktif=1 ise __AKTARIM'a (0, 'insert', 'TRENDYOL') yazar. |
| ✏️ | 🟧 | [__TY_STOKKART_UPDATE](../triggerlar/__TY_STOKKART_UPDATE.md) | 🟧 __TY_STOK değişince (Aktif=1 ya da 1→0): insert gönderildiyse 'update' işi ekler, hiç insert yoksa insert ekler, ikisi de gönderildiyse up |
| ✏️ | 🟧 | [__WOO_STOKKART_INSERT](../triggerlar/__WOO_STOKKART_INSERT.md) | 🟧 __WOO_STOK eklenince aktifse __AKTARIM'a 'woo' işi yazar. |
| ✏️ | 🟧 | [__WOO_STOKKART_UPDATE](../triggerlar/__WOO_STOKKART_UPDATE.md) | 🟧 __WOO_STOK değişince __AKTARIM'a 'woo' işi düşürür. Pasife alma koşulu `@WOO_Aktif = 9` yazılmış (bit 9 olamaz) → WooCommerce'te ürünü pas |

## Proje (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_BAGLIPROJEDT_After_Delete](../triggerlar/TGR_BAGLIPROJEDT_After_Delete.md) | Silinen proje dağılımını PROJE toplamından düşer. |
| ✏️ | 🟦 | [TGR_BAGLIPROJEDT_After_Insert](../triggerlar/TGR_BAGLIPROJEDT_After_Insert.md) | Proje dağılımını PROJE toplamına ekler. |
| ✏️ | 🟦 | [TGR_BAGLIPROJEDT_After_Update](../triggerlar/TGR_BAGLIPROJEDT_After_Update.md) | Proje dağılımı değişince PROJE toplamını düzeltir. |

## Restoran / POS / Yazarkasa (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__DEPARTMANSIL](../triggerlar/__DEPARTMANSIL.md) | Departman silinince kullanıcıların o departman yetkilerini siler. |
| ✏️ | 🟧 | [__SEPETDETAY_DELETE](../triggerlar/__SEPETDETAY_DELETE.md) | Silinen sepet opsiyonlarını __SEPETDETAY_DEL'e kopyalar. |
| ✏️ | 🟧 | [__SEPET_DELETE](../triggerlar/__SEPET_DELETE.md) | Silinen sepet satırlarını __SEPET_DEL'e kopyalar (sepet arşivi). |

## Sevkiyat / Ürün Toplama / Kargo / Rota (14)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_SevkiyatBarkod_After_Delete](../triggerlar/TGR_SevkiyatBarkod_After_Delete.md) | Silinen sevkiyat barkodu için bağlı sipariş satırının hazır miktarını günceller. |
| ✏️ | 🟦 | [TGR_SevkiyatBarkod_After_Insert](../triggerlar/TGR_SevkiyatBarkod_After_Insert.md) | Eklenen sevkiyat barkodu için bağlı sipariş satırının hazır miktarını/durumunu günceller. |
| ✏️ | 🟦 | [TGR_SevkiyatPlaniDT_After_Delete](../triggerlar/TGR_SevkiyatPlaniDT_After_Delete.md) | Sevkiyat satırı silinince ilgili sipariş satırının sevk durumunu günceller. |
| ✏️ | 🟦 | [TGR_SevkiyatPlaniDT_After_Insert](../triggerlar/TGR_SevkiyatPlaniDT_After_Insert.md) | Sevkiyat satırı eklenince ilgili sipariş satırının sevk durumunu günceller. |
| ✏️ | 🟦 | [TGR_SevkKontrol_After_Delete](../triggerlar/TGR_SevkKontrol_After_Delete.md) | Sevk kontrol kaydı silinince FATURA.SevkDurumu'nu yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_SevkKontrol_After_Insert](../triggerlar/TGR_SevkKontrol_After_Insert.md) | Sevk kontrol kaydı eklenince fatura miktarının tamamı sevk edildiyse FATURA.SevkDurumu=1 yapar. |
| ✏️ | 🟦 | [TGR_SevkKontrol_After_Update](../triggerlar/TGR_SevkKontrol_After_Update.md) | Sevk kontrol kaydı değişince FATURA.SevkDurumu'nu yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_SPSEVKIYATPLANIDT_After_Delete](../triggerlar/TGR_SPSEVKIYATPLANIDT_After_Delete.md) | Sevkiyat planı satırı silinince ilgili toplamları günceller. |
| ✏️ | 🟦 | [TGR_SPSEVKIYATPLANIDT_After_Update](../triggerlar/TGR_SPSEVKIYATPLANIDT_After_Update.md) | Sevkiyat planı satırı değişince ilgili toplamları günceller. |
| ✏️ | 🟦 | [TGR_SPSEVKIYATPLANI_After_Delete](../triggerlar/TGR_SPSEVKIYATPLANI_After_Delete.md) | Sevkiyat planı silinince satırlarını temizler. |
| ✏️ | 🟧 | [__SEVKIYATBARKOD_UPDATE](../triggerlar/__SEVKIYATBARKOD_UPDATE.md) | Sevkiyat barkodu güncellenince bağlı kayıtları eşitler. |
| ✏️ | 🟧 | [__SEVKIYATONAYDTDELETE](../triggerlar/__SEVKIYATONAYDTDELETE.md) | Sevkiyat onay satırı silinince sipariş satırının onay durumunu geri alır. |
| ✏️ | 🟧 | [__TABLOSEVKIYATBARKOD_INSERT](../triggerlar/__TABLOSEVKIYATBARKOD_INSERT.md) | Okutulan sevkiyat barkodu için SERILER ve SERIHRKT kayıtları oluşturur (barkod = seri no). |
| ✏️ | 🟧 | [__URUNTOPLAMAONAYDTDELETE](../triggerlar/__URUNTOPLAMAONAYDTDELETE.md) | Ürün toplama onay satırı silinince sipariş satırının UrunToplamaOnay işaretini geri alır. |

## Sipariş / Teklif / Rezerv (26)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_After_Delete](../triggerlar/TGR_ALTSTOKSIPARIS_After_Delete.md) | Varyant sipariş satırı silinince ilgili toplamları günceller. |
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_After_Insert](../triggerlar/TGR_ALTSTOKSIPARIS_After_Insert.md) | Varyant sipariş satırındaki geçici (negatif) sipariş/satır ID'lerini gerçek ID'lere çevirir. |
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_After_Update](../triggerlar/TGR_ALTSTOKSIPARIS_After_Update.md) | Varyant sipariş satırı değişince kalan/bekleyen miktarları günceller. |
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_InsteadOf_Delete](../triggerlar/TGR_ALTSTOKSIPARIS_InsteadOf_Delete.md) | Varyant sipariş satırlarını satır satır siler. |
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_InsteadOf_Update](../triggerlar/TGR_ALTSTOKSIPARIS_InsteadOf_Update.md) | Varyant sipariş satırı UPDATE'ini satır satır sabit kolon listesiyle uygular. |
| ✏️ | 🟦 | [TGR_SIPARISDETAY_After_Insert](../triggerlar/TGR_SIPARISDETAY_After_Insert.md) | SIPARISDETAY geçici ID düzeltmesi. |
| ✏️ | 🟦 | [TGR_SiparisDT_After_Delete](../triggerlar/TGR_SiparisDT_After_Delete.md) | Silinen sipariş satırı için stok rezerv/beklenen toplamlarını ve başlık durumunu yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_SiparisDT_After_Insert](../triggerlar/TGR_SiparisDT_After_Insert.md) | Yeni sipariş satırı için stoğun REZERVMIKAR / BEKLENENSIPARIS toplamlarını yeniden hesaplar ve satır durumunu ayarlar. |
| ✏️ | 🟦 | [TGR_SiparisDT_After_Update](../triggerlar/TGR_SiparisDT_After_Update.md) | Sipariş satırı değişince başlık durumunu (Karşılandı/Bekliyor/Kısmi/Sipariş Edildi) ve stok rezerv/beklenen toplamlarını günceller. |
| ✏️ | 🟦 | [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md) | Sipariş satırı silinmeden önce varyant, stok detayı, lot, takım, sevkiyat barkodu ve sevkiyat satırlarını siler. |
| ✏️ | 🟦 | [TGR_SIPARISSTOKDETAY_After_Insert](../triggerlar/TGR_SIPARISSTOKDETAY_After_Insert.md) | SIPARISSTOKDETAY kaydını UUID üzerinden sipariş/satır ID'lerine bağlar. |
| ✏️ | 🟦 | [TGR_SIPARISTAKIMDT_After_Insert](../triggerlar/TGR_SIPARISTAKIMDT_After_Insert.md) | Takım bileşen satırını UUID/geçici ID üzerinden sipariş satırına bağlar. |
| ✏️ | 🟦 | [TGR_Siparis_After_Delete](../triggerlar/TGR_Siparis_After_Delete.md) | Silinen siparişi SIPARIS_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_Siparis_After_Update](../triggerlar/TGR_Siparis_After_Update.md) | Upt_Flg yönetimi; satırlar uygun değilse iptal/karşılandı durumuna geçişi geri alır. |
| ✏️ | 🟦 | [TGR_Siparis_InsteadOf_Delete](../triggerlar/TGR_Siparis_InsteadOf_Delete.md) | Sipariş silinirken önce satırlarını siler. |
| ✏️ | 🟧 | [__BUTIKDELETE](../triggerlar/__BUTIKDELETE.md) | Siparişe özel reçete satırı silinince ilgili toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKINSERT](../triggerlar/__BUTIKINSERT.md) | Siparişe özel reçete satırı eklenince ilgili toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKTAKIMDELETE](../triggerlar/__BUTIKTAKIMDELETE.md) | Takım sipariş reçetesi satırı silinince toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKTAKIMINSERT](../triggerlar/__BUTIKTAKIMINSERT.md) | Takım sipariş reçetesi satırı eklenince toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKTAKIMUPDATE](../triggerlar/__BUTIKTAKIMUPDATE.md) | Takım sipariş reçetesi satırı değişince toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKUPDATE](../triggerlar/__BUTIKUPDATE.md) | Siparişe özel reçete satırı değişince ilgili toplamları günceller. |
| ✏️ | 🟧 | [__REZERVDELETE](../triggerlar/__REZERVDELETE.md) | Rezerv silinince sipariş satırını 'Bekliyor' yapar ve rezervi __REZERVSTOK_DEL'e arşivler. |
| ✏️ | 🟧 | [__REZERVINSERT](../triggerlar/__REZERVINSERT.md) | Rezerv eklenince rezerv tamamsa sipariş satırını 'SP_Hazir' (WebTeklif_ID=1), değilse 'SP_Bekliyor' yapar. |
| ✏️ | 🟧 | [__REZERVUPDATE](../triggerlar/__REZERVUPDATE.md) | Rezerv değişince sipariş satırının Hazır/Bekliyor durumunu yeniden ayarlar. |
| ✏️ | 🟧 | [__SIPARISDT_DEL](../triggerlar/__SIPARISDT_DEL.md) | Verilen sipariş satırı silinince __REZERVSTOK bekleyen miktarını geri alır ve bağlı toplu üretim kaydını siler. |
| ✏️ | 🟧 | [__SIPARIS_Delete](../triggerlar/__SIPARIS_Delete.md) | Tedarik talebi silinince tedarik planını ve ondan üretilmiş verilen siparişleri temizler. |

## Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_SECENEK_After_Update](../triggerlar/TGR_SECENEK_After_Update.md) | SECENEK.MASRAFCARILERI değişirse tüm CRK_Masraf carilerin toplamını SP$BakimCariKartToplamlariTEK ile yeniden hesaplar. |

## Stok Fişi (sayım, fire, üretim, transfer, devir fişleri) (13)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [StokFisiDTAfterDelete](../triggerlar/StokFisiDTAfterDelete.md) | Silinen satırı DEGISENSATIR kuyruğuna yazar. |
| ✏️ | 🟦 | [StokFisiDTAfterUpdate](../triggerlar/StokFisiDTAfterUpdate.md) | Stoğu değişen satırın eski stoğunu DEGISENSATIR kuyruğuna yazar. |
| ✏️ | 🟦 | [TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md) | Silinen satırın etkisini STOKKART ve bağlı toplamlardan geri alır; ayna satırı siler; STOKFISIDT_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md) | Depo transferinde karşı depoya ayna satır yazar; diğer fişlerde STOKKART giren/çıkan/maliyet, depo talebi gerçekleşen, üretim harcanan, indi |
| ✏️ | 🟦 | [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md) | Satır değişince STOKKART ve bağlı toplamlara farkı uygular; transferde ayna satırı eşitler. |
| ✏️ | 🟦 | [TGR_STOKFISIDT_InsteadOf_Delete](../triggerlar/TGR_STOKFISIDT_InsteadOf_Delete.md) | Satır silinmeden önce ALTSTOK, SERIHRKT ve LOTHAREKET kayıtlarını siler (çok satır güvenli). |
| ✏️ | 🟦 | [TGR_StokFisi_After_Delete](../triggerlar/TGR_StokFisi_After_Delete.md) | Silinen stok fişini STOKFISI_DEL'e arşivler; üretim fişiyse URETIM'deki giriş/çıkış/rezerv fiş bağlarını ve gerçekleşen üretim miktarını düz |
| ✏️ | 🟦 | [TGR_STOKFISI_After_Insert](../triggerlar/TGR_STOKFISI_After_Insert.md) | ST_UretimRezerve fişi eklenince URETIM.RezerveStokFisi_FID'yi doldurur. |
| ✏️ | 🟦 | [TGR_StokFisi_InsteadOf_Delete](../triggerlar/TGR_StokFisi_InsteadOf_Delete.md) | Stok fişi silinirken önce satırlarını siler. |
| ✏️ | 🟧 | [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md) | Silinen üretim giriş satırının etkisini __URETIM, __URETIMASAMA, __SIPARISURETIM ve __REZERVSTOK'tan geri alır (__SECENEKLER.SevkiyatTuru'na |
| ✏️ | 🟧 | [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md) | İrsaliyeye bağlı olmayan üretim giriş fişinde üretilen miktarı sipariş üretimlerine (__SIPARISURETIM) dağıtır, __REZERVSTOK ve SIPARISDT üre |
| ✏️ | 🟧 | [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md) | Miktar farkını sipariş üretimlerine ve rezerve aynı mantıkla yansıtır. |
| ✏️ | 🟧 | [__STOKFISI_DELETE](../triggerlar/__STOKFISI_DELETE.md) | Silinen üretim fişinin __URETIM bağını ve ilgili sevkiyat barkodlarını, sair fişin __DEPOTRANSFER bağını temizler. |

## Stok Kartı / Varyant / Barkod / Fiyat / Kategori (44)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_ALTERNATIFSTOK_After_Delete](../triggerlar/TGR_ALTERNATIFSTOK_After_Delete.md) | Alternatif ilişkisi silinince rpr_STOKALTERNATIFLERI'nden siler, başka alternatifi kalmayan stokların miAlternatifiVar bitini 0 yapar. |
| ✏️ | 🟦 | [TGR_ALTERNATIFSTOK_After_Insert](../triggerlar/TGR_ALTERNATIFSTOK_After_Insert.md) | Alternatif ilişkisi eklenince iki yönlü ve dolaylı (seviyeli) alternatifleri rpr_STOKALTERNATIFLERI'ne yazar, miAlternatifiVar=1 yapar. |
| ✏️ | 🟦 | [TGR_ALTSTOK_After_Delete](../triggerlar/TGR_ALTSTOK_After_Delete.md) | Varyant hareketi silinince bağlı sipariş/depo talep varyant satırlarının karşılanan miktarını geri alır. |
| ✏️ | 🟦 | [TGR_ALTSTOK_After_Insert](../triggerlar/TGR_ALTSTOK_After_Insert.md) | Varyant hareketinde negatif (geçici) satır ID'lerini gerçek FATURADT/STOKFISIDT ID'lerine çevirir, belge bağlarını doldurur; depo transferin |
| ✏️ | 🟦 | [TGR_ALTSTOK_After_Update](../triggerlar/TGR_ALTSTOK_After_Update.md) | Varyant miktarı değişince sipariş/depo talep karşılamalarını ve kendi GIREN/CIKAN miktarlarını yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_AltStok_InsteadOf_Delete](../triggerlar/TGR_AltStok_InsteadOf_Delete.md) | Varyant hareketi silinirken karşı (transfer) kaydını da siler. |
| ✏️ | 🟦 | [TGR_ALTSTOK_InsteadOf_Update](../triggerlar/TGR_ALTSTOK_InsteadOf_Update.md) | ALTSTOK UPDATE'lerini satır satır sabit kolon listesiyle uygular (V21, V1, V2, V3, V8). |
| ✏️ | 🟦 | [TGR_ASORTIDT_After_Insert](../triggerlar/TGR_ASORTIDT_After_Insert.md) | Asorti satırındaki negatif geçici Asorti_FID'yi gerçek ID'ye çevirir, şablon bağını doldurur. |
| ✏️ | 🟦 | [TGR_ASORTI_After_Delete](../triggerlar/TGR_ASORTI_After_Delete.md) | Asorti silinince satırlarını (ASORTIDT) siler. |
| ✏️ | 🟦 | [TGR_ASORTI_After_Insert](../triggerlar/TGR_ASORTI_After_Insert.md) | Asortinin geçici varyant şablonu bağını gerçek ID'ye çevirir. |
| ✏️ | 🟦 | [TGR_BIRIMCARPAN_After_Insert](../triggerlar/TGR_BIRIMCARPAN_After_Insert.md) | Stoğa özel birim çarpanı eklenince o stok/birimin FIYAT.AnaBirimCarpani'nı günceller. |
| ✏️ | 🟦 | [TGR_BIRIMCARPAN_After_Update](../triggerlar/TGR_BIRIMCARPAN_After_Update.md) | Stoğa özel birim çarpanı değişince FIYAT.AnaBirimCarpani'nı günceller. |
| ✏️ | 🟦 | [TGR_FiyatGrubu_After_Update](../triggerlar/TGR_FiyatGrubu_After_Update.md) | Fiyat grubunun SiraNo'su değişince FIYAT.FiyatGrubuSiraNo kopyasını günceller. |
| ✏️ | 🟦 | [TGR_Fiyat_After_Delete](../triggerlar/TGR_Fiyat_After_Delete.md) | Silinen fiyatı FIYAT_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_FIYAT_After_Update](../triggerlar/TGR_FIYAT_After_Update.md) | Fiyat değişince takım ürün bileşen fiyatlarını (TAKIMURUN) günceller ve eski fiyatı FIYAT_UPT'e (fiyat geçmişi) yazar. |
| ✏️ | 🟦 | [TGR_FIYAT_InsteadOf_Delete](../triggerlar/TGR_FIYAT_InsteadOf_Delete.md) | Fiyatları satır satır siler ve rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_Ozellist_InsteadOf_Update](../triggerlar/TGR_Ozellist_InsteadOf_Update.md) | OZELLIST UPDATE'ini satır satır uygular ve Upt_Flg geçişini özel kuralla yönetir (sadece V2). |
| ✏️ | 🟦 | [TGR_SABLONETIKETDEGER_After_Delete](../triggerlar/TGR_SABLONETIKETDEGER_After_Delete.md) | Silinen etiket değerini rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKETIKETSABLONDT_After_Delete](../triggerlar/TGR_STOKETIKETSABLONDT_After_Delete.md) | Silinen etiket şablonu alanını rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKETIKETSABLON_After_Delete](../triggerlar/TGR_STOKETIKETSABLON_After_Delete.md) | Silinen etiket şablonunu rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKKARTETIKETDEGER_After_Delete](../triggerlar/TGR_STOKKARTETIKETDEGER_After_Delete.md) | Silinen stok etiket değerini rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKKART_After_Delete](../triggerlar/TGR_STOKKART_After_Delete.md) | Stok silinince rpr_DELETEDRECORDS'a yazar ve ALTERNATIFSTOK ilişkilerini siler. |
| ✏️ | 🟦 | [TGR_STOKKART_InsteadOf_Delete](../triggerlar/TGR_STOKKART_InsteadOf_Delete.md) | Stok silinmeden önce FIYAT, BARKOD, STOKBOYUT ve TAKIMURUN kayıtlarını siler (cursor, çok satırı destekler). |
| ✏️ | 🟦 | [TGR_STOKRESIM_After_Delete](../triggerlar/TGR_STOKRESIM_After_Delete.md) | Resim silinince STOKKART.ResimSayisi'nı yeniden sayar, rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_STOKRESIM_After_Update](../triggerlar/TGR_STOKRESIM_After_Update.md) | Bir resim vitrin resmi yapılınca aynı stoğun diğer resimlerinin VitrinResim bitini 0 yapar. |
| ✏️ | 🟦 | [TGR_STOKRESIM_InsteadOf_Insert](../triggerlar/TGR_STOKRESIM_InsteadOf_Insert.md) | Resim eklerken kaydı yazar ve STOKKART.ResimSayisi'nı yeniden sayar. |
| ✏️ | 🟦 | [TGR_TAKIMURUN_After_Delete](../triggerlar/TGR_TAKIMURUN_After_Delete.md) | Takım bileşeni silinince otomatik oluşturulmuş (AutoCreated) takım fiyatını siler, rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_TAKIMURUN_After_Insert&Update](../triggerlar/TGR_TAKIMURUN_After_Insert_Update.md) | TGR_TAKIMURUN_After_InsertUpdate'in aynısı (Altıntabak ve V2'de ikisi birlikte var) — takım fiyatını üretir, TakimUrun=1 yapar. |
| ✏️ | 🟦 | [TGR_TAKIMURUN_After_InsertUpdate](../triggerlar/TGR_TAKIMURUN_After_InsertUpdate.md) | Takım bileşeni eklenince/değişince takım stoğu için AutoCreated FIYAT satırını oluşturur/günceller ve STOKKART.TakimUrun=1 yapar. |
| ✏️ | 🟦 | [TGR_TAKIMURUN_InsteadOf_Update](../triggerlar/TGR_TAKIMURUN_InsteadOf_Update.md) | TAKIMURUN UPDATE'lerini satır satır sabit kolon listesiyle uygular. |
| ✏️ | 🟦 | [TRG_BARKOD_After_Insert_Update](../triggerlar/TRG_BARKOD_After_Insert_Update.md) | Barkod değerindeki TAB/CR/LF karakterlerini kırpar (okuyucudan gelen kirli veri temizliği). |
| ✏️ | 🟧 | [__FIYAT_Delete_fiyatModuluicin](../triggerlar/__FIYAT_Delete_fiyatModuluicin.md) | Web/B2B carisine özel fiyat silinince __AKTARIM'a 'proticaret' işi açar (Altıntabak, V2). |
| ✏️ | 🟧 | [__FIYAT_Insert_fiyatModuluicin](../triggerlar/__FIYAT_Insert_fiyatModuluicin.md) | Web/B2B carisine özel fiyat eklenince __AKTARIM'a 'proticaret' işi açar (Altıntabak, V2). |
| ✏️ | 🟧 | [__FIYAT_Update](../triggerlar/__FIYAT_Update.md) | Fiyat değişince stoğun yayında olduğu her kanal (Ticimax, N11, Trendyol, HB, EPTT, …) için __AKTARIM'a fiyat güncelleme işi açar. |
| ✏️ | 🟧 | [__FIYAT_Update_fiyatModuluicin](../triggerlar/__FIYAT_Update_fiyatModuluicin.md) | Web/B2B carisine özel fiyat değişince __AKTARIM'a 'proticaret' işi açar (Altıntabak, V2). |
| ✏️ | 🟧 | [__J_STOK_UPDATE](../triggerlar/__J_STOK_UPDATE.md) | Stok durumu (Aktif/Pasif) değişince üretim reçetesinin durumunu eşitler; Trendyol/HB kuruluysa takım bileşenlerinin Aktarim bitini çevirerek |
| ✏️ | 🟧 | [__KATEGORI_Insert](../triggerlar/__KATEGORI_Insert.md) | Yeni kategori için __AKTARIM'a (Oncelik 2) 'ticimax' ve 'woo' insert işi açar. |
| ✏️ | 🟧 | [__KATEGORI_Update](../triggerlar/__KATEGORI_Update.md) | Kategori değişince __AKTARIM'a 'ticimax' ve 'woo' update işi açar/yeniler. |
| ✏️ | 🟧 | [__MARKA_Delete](../triggerlar/__MARKA_Delete.md) | Marka (OZELLIST TURU='Stokkart_Markasi_FID') silinince bekleyen woo marka işlerini __AKTARIM'dan siler. |
| ✏️ | 🟧 | [__MARKA_Insert](../triggerlar/__MARKA_Insert.md) | Yeni marka için __AKTARIM'a (Oncelik 1) 'ticimax' ve 'woo' insert işi açar. |
| ✏️ | 🟧 | [__MARKA_Update](../triggerlar/__MARKA_Update.md) | Marka değişince __AKTARIM'a 'ticimax' ve 'woo' update işi açar/yeniler. |
| ✏️ | 🟧 | [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md) | Stok silinince __AKTARIM işlerini ve tüm pazar yeri eşleştirme kayıtlarını (__TY_STOK, __HB_STOK, __N11_STOK, __AMAZONSTOK, …) siler. |
| ✏️ | 🟧 | [__STOKKART_Insert](../triggerlar/__STOKKART_Insert.md) | Yeni stok WebteYayinla=1 ise __AKTARIM'a (Oncelik 9) 'ticimax' insert işi açar. |
| ✏️ | 🟧 | [__STOKKART_Update](../triggerlar/__STOKKART_Update.md) | Stok kartı her güncellendiğinde, ürünün aktif olduğu tüm web/pazar yeri kanalları için __AKTARIM kuyruğuna senkron işi açan (küme tabanlı) t |

## e-Fatura / e-Arşiv / e-İrsaliye (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_BELGETEKNIKDETAY_After_Insert](../triggerlar/TGR_BELGETEKNIKDETAY_After_Insert.md) | Teknik detay kaydını SiparisDT_UUID / FaturaDT_UUID üzerinden ilgili satır ID'lerine bağlar. |

## Üretim / Reçete / Fason / Kalite (24)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_ALTSTOKRECETE_After_Insert](../triggerlar/TGR_ALTSTOKRECETE_After_Insert.md) | Çekirdek ALTSTOKRECETE insert trigger'ı (boş tablo). |
| ✏️ | 🟦 | [TGR_ALTSTOKURETIM_After_Insert](../triggerlar/TGR_ALTSTOKURETIM_After_Insert.md) | Çekirdek ALTSTOKURETIM insert trigger'ı (boş tablo). |
| ✏️ | 🟦 | [TGR_FasonDT_After_Delete](../triggerlar/TGR_FasonDT_After_Delete.md) | Çekirdek FASONDT silinince bağlı dekont ve stok fişini siler (boş tablo). |
| ✏️ | 🟦 | [TGR_UretimAsamaAdi_After_Delete](../triggerlar/TGR_UretimAsamaAdi_After_Delete.md) | Çekirdek; aşama silinince bant kaydını temizler. |
| ✏️ | 🟦 | [TGR_UretimDT_After_Delete](../triggerlar/TGR_UretimDT_After_Delete.md) | Çekirdek URETIMDT silme trigger'ı. |
| ✏️ | 🟦 | [TGR_UretimDT_After_Insert](../triggerlar/TGR_UretimDT_After_Insert.md) | Çekirdek URETIMDT ekleme trigger'ı. |
| ✏️ | 🟦 | [TGR_UretimDT_After_Update](../triggerlar/TGR_UretimDT_After_Update.md) | Çekirdek URETIMDT güncelleme trigger'ı. |
| ✏️ | 🟦 | [TGR_URETIMDT_InsteadOf_Delete](../triggerlar/TGR_URETIMDT_InsteadOf_Delete.md) | Çekirdek URETIMDT silmesi; alt stok ve lot hareketlerini de siler. |
| ✏️ | 🟦 | [TGR_URETIMLOTHAREKET_After_Delete](../triggerlar/TGR_URETIMLOTHAREKET_After_Delete.md) | Çekirdek; lot hareketini geri alır. |
| ✏️ | 🟦 | [TGR_URETIMLOTHAREKET_After_Insert](../triggerlar/TGR_URETIMLOTHAREKET_After_Insert.md) | Çekirdek; lot hareketi yazar. |
| ✏️ | 🟦 | [TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/TGR_URETIMRCTDT_InsteadOf_Delete.md) | Çekirdek reçete satırı silme; alt satırları da siler. |
| ✏️ | 🟦 | [TGR_UretimRct_InsteadOf_Delete](../triggerlar/TGR_UretimRct_InsteadOf_Delete.md) | Çekirdek reçete silme; satırlarını da siler. |
| ✏️ | 🟦 | [TGR_Uretim_After_Insert](../triggerlar/TGR_Uretim_After_Insert.md) | Çekirdek URETIM eklenince sipariş satırının üretimdeki miktarını (SP$StokUretimdekiMiktarToplami) ve satırları günceller. Tablo boş. |
| ✏️ | 🟦 | [TGR_Uretim_After_Update](../triggerlar/TGR_Uretim_After_Update.md) | Çekirdek URETIM güncellemesinde sipariş satırını günceller. |
| ✏️ | 🟦 | [TGR_Uretim_InsteadOf_Delete](../triggerlar/TGR_Uretim_InsteadOf_Delete.md) | Çekirdek URETIM silmesi; stok fişlerini, aşamaları, satırları ve lot hareketlerini siler, sipariş satırını günceller. |
| ✏️ | 🟧 | [__FASONDELETE](../triggerlar/__FASONDELETE.md) | 🟧 __FASON silinince emrin FASONMIKTARI'nı düşer, aşama hareketinin GIREN'ini geri artırır. Tek satır varsayar. |
| ✏️ | 🟧 | [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md) | 🟧 Çekilen fason satırı silinince gerçekleşen miktarı, sipariş rezervini ve SIPARISDT.URETIMMIKTARI'nı geri alır; bağlı stok fişi satırı/fişi |
| ✏️ | 🟧 | [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md) | 🟧 Fasondan çekilen miktarı emrin GERCEKLESENURT'una, __SIPARISURETIM.Karsilanan'a, __REZERVSTOK.StokSevkMiktari'na ve SIPARISDT.URETIMMIKTAR |
| ✏️ | 🟧 | [__TGR_URETIMDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMDT_InsteadOf_Delete.md) | 🟧 __URETIMDT silmesi; alt stok ve lot hareketlerini de siler. |
| ✏️ | 🟧 | [__TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMRCTDT_InsteadOf_Delete.md) | 🟧 Reçete satırı silmesi; alt stok reçetesi ve alt satırları da siler. |
| ✏️ | 🟧 | [__TGR_UretimRct_InsteadOf_Delete](../triggerlar/__TGR_UretimRct_InsteadOf_Delete.md) | 🟧 Reçete silinince satırlarını siler. Tek satır varsayar. |
| ✏️ | 🟧 | [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md) | 🟧 Emir silinince giriş/çıkış stok fişlerini (tüm bildirimleriyle), lot hareketlerini, aşamalarını (__ASAMAURT), satırlarını ve aynı stok + p |
| ✏️ | 🟧 | [__URETIM_INSERT](../triggerlar/__URETIM_INSERT.md) | 🟧 Emir eklenince gerçekleşen ≥ planlanan ise (ve sevkiyat türü 'Tartılı Sevkiyat' değilse) emrin tüm aşamalarını __URETIMBITTI'ye yazar. Sev |
| ✏️ | 🟧 | [__URETIM_UPDATE](../triggerlar/__URETIM_UPDATE.md) | 🟧 __URETIM_INSERT'in güncelleme karşılığı; bildirimle tamamlanan emirde aşamaları bitti işaretler. |

## İrsaliye (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_Irsaliye_After_Delete](../triggerlar/TGR_Irsaliye_After_Delete.md) | Silinen irsaliyeyi IRSALIYE_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_Irsaliye_InsteadOf_Delete](../triggerlar/TGR_Irsaliye_InsteadOf_Delete.md) | Faturalanmış satırı yoksa irsaliye satırlarını (FATURADT) siler; irsaliyeyi her durumda siler ve SPSEVKIYAT bağını kaldırır. Faturalı satırl |
| ✏️ | 🟧 | [__J_IRSALIYE_DELETE](../triggerlar/__J_IRSALIYE_DELETE.md) | Silinen irsaliyeye bağlı stok fişlerini satır satır siler (READPAST'li WHILE döngüsü — kilitte sonsuz döngü riski). |
