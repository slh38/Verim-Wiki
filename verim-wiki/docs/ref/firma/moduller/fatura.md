# Modül: Fatura

!!! info "Modül özeti"
    Alış/satış/iade/ihraç/müstahsil/fiyat farkı faturaları. Başlık **FATURA**, satırlar **FATURADT** (FATURADT irsaliye satırlarını da tutar). Fatura eklenince trigger otomatik irsaliye açar, cari ve stok bakiyelerini günceller.
    Uçtan uca anlatım, işlem kodları ve sektör farkları: **[Fatura akışı](../../../akislar/fatura.md)**.


## Tablolar (9)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BAGLIBELGE](../tablolar/BAGLIBELGE.md) | Bir karta (cari, stok, belge) bağlanan dış belge/dosya kaydı — belge adı, açıklama ve barkod. | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 2 |
| ✏️ | 🟦 | [BELGEKURU](../tablolar/BELGEKURU.md) | Bir belgede (fatura, irsaliye, sipariş, stok fişi, üretim) kullanılan döviz kurlarını döviz türü bazında saklar — çok dövizli belgeler için. | 2 | 6 | 0 | 0 | 0 | 34 | 154 | 22.186 | 1.435 | 24 | 189 |
| ✏️ | 🟦 | [BELGENOTU](../tablolar/BELGENOTU.md) | Fatura, sipariş, irsaliye veya stok fişine eklenen uzun serbest not. | 0 | 0 | 1 | 0 | 0 | 206 | 0 | 0 | 4 | 0 | 0 |
| ✏️ | 🟦 | [FATURA](../tablolar/FATURA.md) | Alış, satış, iade, ihraç kayıtlı, müstahsil ve fiyat farkı faturalarının başlık kaydı; satırları FATURADT'dedir. | 76.634 | 14.721 | 38 | 15.527 | 14 | 3.521 | 20.947 | 21.377 | 4.180 | 1.753 | 6.255 |
| ✏️ | 🟦 | [FATURADT](../tablolar/FATURADT.md) | Fatura VE irsaliye satırları (stok hareket satırları) — Verim'deki alış/satış stok hareketlerinin ana tablosu. | 110.886 | 82.780 | 82 | 76.289 | 28 | 5.327 | 29.805 | 29.881 | 9.574 | 5.272 | 14.136 |
| ✏️ | 🟦 | [FATURASTOKDETAY](../tablolar/FATURASTOKDETAY.md) | Fatura satırına bağlı ek bilgi/konu satırları (ör. ürün teknik detayı); UUID üzerinden satıra otomatik bağlanır. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [PERFATURA](../tablolar/PERFATURA.md) | Periyodik (tekrarlayan) fatura şablonu — belirli bir cariye belirli aralıklarla kesilecek faturanın planı (kira, abonelik, bakım ücreti vb.) | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [PERFATURADT](../tablolar/PERFATURADT.md) | Periyodik fatura şablonunun satırları (stok/hizmet, miktar, birim fiyat, KDV, iskonto). | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__FATURATAKIMDT](../tablolar/__FATURATAKIMDT.md) | Takım (set) ürün içeren fatura satırının bileşenleri — hangi alt ürünlerden hangi miktarda çıkıldığı. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3.827 | – | 0 |

## View'lar (6)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_FATURA](../viewler/View_FATURA.md) | Fatura listesi ekranının view'ı — FATURA başlığını özel kod, plasiyer kısa adı ve işlem kodu açıklamasıyla birleştirir; iptal/aktarım/kapatm |
| ✏️ | 🟦 | [View_FaturaDokum](../viewler/View_FaturaDokum.md) | Fatura dökümü/yazdırma ve fatura raporlarının view'ı — başlığı cari il/ilçe, özel kodlar, grup ve KDV oranlarına göre ayrılmış KDV toplamlar |
| ✏️ | 🟦 | [View_FaturaDt](../viewler/View_FaturaDt.md) | FATURADT'nin bütün kolonlarını, işlem kodunun açıklamasıyla (VerimSQL.ISLEMKODU) birlikte döndüren satır listesi view'ı. |
| ✏️ | 🟦 | [View_FaturaDTDokum](../viewler/View_FaturaDTDokum.md) | Fatura satır dökümü/raporlarının view'ı — FATURADT satırlarını fatura başlığı, stok kartı ve özel kod bilgileriyle birleştirir. |
| ✏️ | 🟦 | [View_Muhasebe_Faturadt_Aktar](../viewler/View_Muhasebe_Faturadt_Aktar.md) | Muhasebe fişi satırlarını kaynak fatura satırlarıyla eşleştirir (KDV'siz tutar, KDV oranı, stok kodu/adı, tevkifat kodu, borç/alacak miktarı |
| ✏️ | 🟦 | [View_PERFATURA](../viewler/View_PERFATURA.md) | Periyodik fatura şablonlarını grup ve özel kod adlarıyla birlikte listeler. |

## Stored Procedure'ler (20)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$DegisenFaturaStokToplamlari](../prosedurler/SP$DegisenFaturaStokToplamlari.md) | DEGISENSATIR kuyruğundaki tüm stokların toplamlarını FATURADT + STOKFISIDT hareketlerinden yeniden hesaplayıp STOKKART'a yazar, sonra kuyruğ |
| ✏️ | 🟦 | [SP$FaturaAfterInsertTriggerYerine](../prosedurler/SP$FaturaAfterInsertTriggerYerine.md) | TGR_FaturaDT_After_Insert'in SP sürümü — trigger atlanarak (Context_Info) toplu yazılmış bir fatura satırı için irsaliye bağlama, stok, sipa |
| ✏️ | 🟦 | [SP$FaturaAltStokBilgileriniYaz](../prosedurler/SP$FaturaAltStokBilgileriniYaz.md) | Fatura UUID'si ile önceden yazılmış alt stok (varyant) kayıtlarını faturaya ve satırlarına bağlar, giriş/çıkış miktarlarını hesaplar. |
| ✏️ | 🟦 | [SP$FaturaIrsaliyesiOlustur](../prosedurler/SP$FaturaIrsaliyesiOlustur.md) | Bir faturanın otomatik irsaliyesi yoksa oluşturur (SP$GetLastSeriNo ile numara verir) ve satırlarını ona bağlar. |
| ✏️ | 🟦 | [SP$FaturaStokToplamlari](../prosedurler/SP$FaturaStokToplamlari.md) | Bir faturadaki stokların toplamlarını (giren, çıkan, alış miktarı, döviz maliyeti, konsinye, kalite, son alış/satış tarihi ve fiyatı) FATURA |
| ✏️ | 🟦 | [SP$FaturaTempTablosuOlustur](../prosedurler/SP$FaturaTempTablosuOlustur.md) | Belge UUID'si adına global geçici tablo (##&lt;tip&gt;_&lt;uuid&gt;) oluşturup belge satırlarının toplam alanlarını içine kopyalar — ekranda |
| ✏️ | 🟧 | [__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md) | Alış faturasındaki ürünler için üretim/ayrıştırma giriş-çıkış stok fişlerini ve maliyetlerini oluşturur. |
| ✏️ | 🟧 | [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md) | Bir bakım-onarım (servis) kaydını, kullanılan malzemeler ve işçilikle birlikte satış faturasına dönüştürür. |
| ✏️ | 🟧 | [__FaturaDelete](../prosedurler/__FaturaDelete.md) | Tek bir faturayı siler; bütün temizlik işi FATURA trigger'larına bırakılır. |
| ✏️ | 🟧 | [__FaturaDTDelete](../prosedurler/__FaturaDTDelete.md) | Tek bir fatura satırını ve ona bağlı alt stok, hızlı üretim kaydı, stok fişleri ve fatura stok detaylarını siler. |
| ✏️ | 🟧 | [__FaturaDTInsert](../prosedurler/__FaturaDTInsert.md) | FATURADT'ye tek satır ekleyen ince sarmalayıcı SP; satırın tüm kolonlarını parametre olarak alır. |
| ✏️ | 🟧 | [__FaturaDTIslemleri](../prosedurler/__FaturaDTIslemleri.md) | Fatura/irsaliye satırlarını TVP (__GeraFaturaDT) ile toplu ekler veya günceller; stok kartı giren/çıkan toplamlarını ve alt stok toplamların |
| ✏️ | 🟧 | [__FaturaDTUpdate](../prosedurler/__FaturaDTUpdate.md) | FATURADT satırının tüm kolonlarını parametrelerle güncelleyen SP; değiştiren kullanıcıyı TABLODEGKISI'ne yazar. |
| ✏️ | 🟧 | [__faturaGirisCikislariniYap](../prosedurler/__faturaGirisCikislariniYap.md) | Bir satış faturasındaki reçeteli ürünler için üretim çıkış ve üretim giriş stok fişlerini oluşturur (satış anında hammaddeyi düşüp mamulü ür |
| ✏️ | 🟧 | [__FaturaInsert](../prosedurler/__FaturaInsert.md) | FATURA'ya tek bir başlık kaydı ekleyen ince sarmalayıcı SP; tüm kolonları parametre olarak alır ve yeni Fatura_ID'yi döndürür. |
| ✏️ | 🟧 | [__FaturaIptal](../prosedurler/__FaturaIptal.md) | Faturayı silmeden iptal eder — satır miktarlarını sıfırlar, cariyi ve e-fatura bilgilerini temizler, bağlı kasa/banka tahsilatını siler, sto |
| ✏️ | 🟧 | [__FaturaIptalKaldir](../prosedurler/__FaturaIptalKaldir.md) | İptal edilmiş faturayı geri açar — carisini HESAPKODU'ndan bulup bağlar ve işlem tipine göre satır giriş/çıkış miktarlarını yeniden doldurur |
| ✏️ | 🟧 | [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md) | GeraPOS masaüstü/POS'un ana fatura kaydetme SP'si — başlık parametreleri + satır TVP'si (__GeraFaturaDT) ile fatura, irsaliye, satır, alt st |
| ✏️ | 🟧 | [__FaturaUpdate](../prosedurler/__FaturaUpdate.md) | FATURA başlığının bütün kolonlarını parametrelerle güncelleyen ince sarmalayıcı SP (FATURANO korunur). |
| ✏️ | 🟧 | [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md) | GeraPOSWeb API'sinin fatura/irsaliye kaydettiği SP — başlık + satırları TVP ile alır, tek transaction'da belge, satır, stok, fire fişi ve lo |

## Trigger'lar (17)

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

## Fonksiyonlar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$FaturaDetayi](../fonksiyonlar/FN$FaturaDetayi.md) | Verilen faturanın satırlarını (FATURADT kolonları + işlem açıklaması) döndüren inline tablo fonksiyonu. |
