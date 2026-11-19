# Stored Procedure'ler — Firma Veritabanı (Verim_N)

Toplam **194** nesne. Satır sayıları her veritabanı için ayrı verilmiştir.

## Cari Hesap / Adres / Plasiyer / Risk (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md) | Cari kodu/adı değişince belgelerdeki kopyalarını (fatura, irsaliye, sipariş, kasa, banka, dekont, çek, taksit, periyodik fatura) günceller. |
| ✏️ | 🟧 | [__CariSil](../prosedurler/__CariSil.md) | Cari kartı güvenli silme SP'si — carinin 20'den fazla hareket tablosunda kullanılıp kullanılmadığını kontrol eder, kullanılmıyorsa siler ve  |

## Depo / Lokasyon / Sayım / Transfer / Lot / Seri (4)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$CheckSeriNo](../prosedurler/SP$CheckSeriNo.md) | Verilen tablo/alanda belge numarasının (ör. FATURANO) başka kayıtta kullanılıp kullanılmadığını döndürür; lot/seri ile ilgisi yok. Dinamik S |
| ✏️ | 🟦 | [SP$DepoTransferiLotGirisi](../prosedurler/SP$DepoTransferiLotGirisi.md) | Depo transferi fişinde kaynak lot hareketlerinin hedef depo karşılığını (ayna LOTHAREKET, LotHareket_FID) yazar/günceller. |
| ✏️ | 🟦 | [SP$DepoTransferiSatirlari](../prosedurler/SP$DepoTransferiSatirlari.md) | Depo transferi fişinin ayna satırlarını (StokFisiDT_FID dolu, Depolar_FID = hedef, giren/çıkan yer değiştirmiş, LOKASYON↔KARSILOKASYON) asıl |
| ✏️ | 🟧 | [__DepoSayimTekrarlanan](../prosedurler/__DepoSayimTekrarlanan.md) | 🟧 Sayımın kopyasını açar; aynı stoğun tekrar okutulmuş satırlarını SUM(SAYILAN) ile birleştirir ve yeni DepoSay_ID döndürür. Eski sayım kalı |

## Diğer / Sınıflandırılmamış (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md) | 🟧 Alış irsaliyesinde takım ürün satırları için bileşenlerin üretim çıkışı/girişi stok fişlerini (ST_UretimCikis/Giris) oluşturur (takım → pa |
| ✏️ | 🟧 | [__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md) | 🟧 SP$GetLastSeriNo'nun yerel sürümü: tablo/alan/ön ek/işlem kodu için son seri numarasını bulur (FATURA, IRSALIYE, SIPARIS, CARIKART); __Fat |

## Fatura (20)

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

## Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur (10)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$BakimCekDevirDurumlariniYazTOPLU](../prosedurler/SP$BakimCekDevirDurumlariniYazTOPLU.md) | Bakım — tüm çeklerin durum ve son devir bilgilerini bordro satırlarından yeniden yazar (imleçle). |
| ✏️ | 🟦 | [SP$SilmiCekBordro](../prosedurler/SP$SilmiCekBordro.md) | Bordro silinebilir mi (CanDelete) kontrolü. Hatalı: imleç filtresiz tüm CEKBORDRODT'yi dolaşır, sonuç yalnız bir satırın bayrağına dayanır. |
| ✏️ | 🟦 | [SP$TaksitOdemeleriniDagit](../prosedurler/SP$TaksitOdemeleriniDagit.md) | Bir carinin taksit ödemelerini vadeye göre açık taksit satırlarına dağıtır (eski yöntem; trigger'larda yorum satırında, yerine SP$BakimTaksi |
| ✏️ | 🟦 | [SP$TaksitTahsilatlariniDagit](../prosedurler/SP$TaksitTahsilatlariniDagit.md) | Bir carinin taksit tahsilatlarını vadeye göre açık taksit satırlarına dağıtır (eski yöntem). |
| ✏️ | 🟧 | [__BankaIslemAl](../prosedurler/__BankaIslemAl.md) | 🟧 GeraPOS: faturanın kartlı ödemesini BANKAISLEM'e yazar (fatura bilgilerini kopyalar, ISLEMTIPI faturadan türetilir), TABLODEGKISI'ne kulla |
| ✏️ | 🟧 | [__BankaIslemInsert](../prosedurler/__BankaIslemInsert.md) | 🟧 BANKAISLEM'e tüm kolonları parametre alarak tek satır ekler (GeraPOS'un genel banka işlemi kaydı). |
| ✏️ | 🟧 | [__KasadanBankaya](../prosedurler/__KasadanBankaya.md) | 🟧 Kasadan bankaya yatırma / bankadan kasaya çekme: yalnız KASAISLEM yazar (KS_BankayaYatan / KS_BankadanCekilen); banka tarafını KASAISLEM t |
| ✏️ | 🟧 | [__KasaIslemAl](../prosedurler/__KasaIslemAl.md) | 🟧 GeraPOS: faturanın nakit ödemesini KASAISLEM'e yazar; Rota (vardiya), şube, plasiyer faturadan kopyalanır; ISLEMTIPI 'Tahsil'/'Odeme' (çek |
| ✏️ | 🟧 | [__KasaIslemInsert](../prosedurler/__KasaIslemInsert.md) | 🟧 KASAISLEM'e tüm kolonları parametre alarak tek satır ekler. |
| ✏️ | 🟧 | [__KasaKartSil](../prosedurler/__KasaKartSil.md) | 🟧 Kasa kartını, taksit planı/plasiyer/kasa işlemi/kasa fişi/çek bordrosu/banka işleminde kullanılmıyorsa siler; kullanılıyorsa hangi tabloda |

## Mezbaha / Hayvan (17)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__HayvanCikisStokFisiDTKaydet](../prosedurler/__HayvanCikisStokFisiDTKaydet.md) | 🟧 Kesim çıkış fişine 0 miktarlı canlı hayvan satırı ekler (KG, açıklama müstahsil satırından, KODU = stok kodu). Giriş eşinden farklı olarak |
| ✏️ | 🟧 | [__HayvanGirisStokFisiDTKaydet](../prosedurler/__HayvanGirisStokFisiDTKaydet.md) | 🟧 Kesim giriş fişine 0 miktarlı bir parça satırı ekler (KG, LOKASYON = kulak no, FATURA_FID/FFFaturaDT_FID = müstahsil satırı); ağırlık sonr |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiCikisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md) | 🟧 Büyükbaş kesimde canlı hayvanın stoktan çıkışını yazar: çıkış fişine tek STOKFISIDT satırı (hayvanın stoğu, CIKANMIKTAR = @cikisMiktar, LO |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiCikisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisYaz.md) | 🟧 Büyükbaş kesim çıkış fişi başlığı (STOKFISI 'ST_UretimCikis', GC 2); giriş başlığıyla aynı alanlar. GeraPOSWeb 'api/Hayvan/HayvanBuyukBasS |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiDtGuncelle](../prosedurler/__Hayvan_BuyukBasStokFisiDtGuncelle.md) | 🟧 Kesim fişinde bir parçanın tartımını günceller: GIRENMIKTAR, MIKTARI, Miktar2, Miktar3, URETICIKODU (cins), depo. @ozelkod2 &gt; 0 ise yal |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiGirisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md) | 🟧 Büyükbaş kesimde parça girişlerini yazar: hayvanın stoğuna ait parçalama reçetesinin (__URETIMRCT 'Parcalama') her satırı için kesim giriş |
| ✏️ | 🟧 | [__Hayvan_BuyukBasStokFisiGirisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisYaz.md) | 🟧 Büyükbaş kesim giriş fişi başlığı (STOKFISI 'ST_UretimGiris', GC 1): IRSALIYENO = kulak no, FATURA_FID = müstahsil makbuzu, ACIKLAMA2 = ra |
| ✏️ | 🟧 | [__Hayvan_Faturadt_stokfisiDtCikis_Guncelle](../prosedurler/__Hayvan_Faturadt_stokfisiDtCikis_Guncelle.md) | 🟧 Kulak numarasına göre ağırlık günceller: FATURADT GIRENMIKTAR/MIKTARI = birim ağırlık, Miktar2 = kanca ağırlığı; çıkış fişi satırında CIKA |
| ✏️ | 🟧 | [__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle](../prosedurler/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md) | 🟧 Kesimi bitirir: kulak numaralı FATURADT satırlarında OZELKOD3 = 'sıra-içsıra', EKALAN2 = 'Kesim Bitti', MIKTARI = GIRENMIKTAR = birim ağır |
| ✏️ | 🟧 | [__Hayvan_Kucukbas_DetaylariGuncelle](../prosedurler/__Hayvan_Kucukbas_DetaylariGuncelle.md) | 🟧 Küçükbaş tartımı: verilen giriş fişi satırıyla aynı kulak no + stoktaki giriş satırlarına kancasız ağırlık, birim kanca (Miktar2), kancalı |
| ✏️ | 🟧 | [__Hayvan_Kucukbas_StokDegistir](../prosedurler/__Hayvan_Kucukbas_StokDegistir.md) | 🟧 Küçükbaş hayvanın stok kartını değiştirir (ör. tür düzeltme): kulak numaralı bütün FATURADT satırlarında ve eski stoklu çıkış fişi satırın |
| ✏️ | 🟧 | [__Hayvan_Onliste_HayvanFaturaDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md) | 🟧 Mezbaha ön listesini müstahsil makbuzuna aktarır: siparişin 'SP_Bekliyor' satırlarını FATURADT'ye kopyalar (miktar 0; ağırlık kesimde yazı |
| ✏️ | 🟧 | [__Hayvan_Onliste_HayvanFaturaYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaYaz.md) | 🟧 Ön listeden müstahsil makbuzu başlığı açar (FATURA, 'FT_Mustahsil', 'Müstahsil Makbuzu', bugünün tarihi). İki sürüm: A (V21, V1, V2, V8, d |
| ✏️ | 🟧 | [__Hayvan_Onliste_HayvanSiparisDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisDetayYaz.md) | 🟧 Ön listeye bir hayvan satırı ekler (SIPARISDT, 1 ADET / KG): LOKASYON = kulak no, TESLIMTARIHI = doğum tarihi, EKACIKLAMA = hayvan türü, E |
| ✏️ | 🟧 | [__Hayvan_Onliste_HayvanSiparisYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisYaz.md) | 🟧 Mezbaha ön listesinin başlığını açar: SIPARIS (ISLEMKODU 'FT_Mustahsil', ISLEMTIPI 'Müstahsil Makbuzu', DURUMKODU 'SP_Bekliyor'). OZELKOD  |
| ✏️ | 🟧 | [__Hayvan_StokFisiCikis](../prosedurler/__Hayvan_StokFisiCikis.md) | 🟧 Kesim çıkış fişi başlığı (eski/küçükbaş yolu): __Hayvan_StokFisiGiris'in 'ST_UretimCikis' (GC 2) karşılığı, Fason_FID yok. ID döndürür. Ge |
| ✏️ | 🟧 | [__Hayvan_StokFisiGiris](../prosedurler/__Hayvan_StokFisiGiris.md) | 🟧 Kesim giriş fişi başlığı (eski/küçükbaş yolu): bugünün tarihiyle STOKFISI 'ST_UretimGiris'; IRSALIYENO = kulak no, Fatura_FID = kulak numa |

## Pazar Yeri / E-Ticaret Entegrasyonları (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md) | 🟧 Bir stok kartı için Hepsiburada toplu ürün yükleme Excel satırlarını üretir (varyant başına satır, barkod, marka, desi, KDV, garanti, 5 re |
| ✏️ | 🟧 | [__PiyasaDurumAnalizi](../prosedurler/__PiyasaDurumAnalizi.md) | 🟧 Rakip fiyat analizi: HB ve Trendyol'da izlenen ürünler için en düşük/en yüksek hedef fiyat, kendi güncel fiyatı ('Hepsiburada Fiyatı' / 'T |
| ✏️ | 🟧 | [__TrendyolBarkodUret](../prosedurler/__TrendyolBarkodUret.md) | 🟧 Varyantlı stok için tüm boyut1 × boyut2 kombinasyonlarının BARKOD tablosundaki barkodlarını listeler. Şablonda yalnız boyut1 varsa (boyut2 |

## Proje (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$BakimProjeToplamlari](../prosedurler/SP$BakimProjeToplamlari.md) | PROJE toplamlarını BAGLIPROJEDT'den yeniden hesaplar. |

## Restoran / POS / Yazarkasa (12)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__GeraPOSBagliUretimSil](../prosedurler/__GeraPOSBagliUretimSil.md) | Bir fatura satırına bağlı hızlı üretim kaydının giriş/çıkış stok fişlerini ve satır ID'siyle (BELGENO) açılmış diğer stok fişlerini siler. |
| ✏️ | 🟧 | [__GeraPOSHuginBankaEsitle](../prosedurler/__GeraPOSHuginBankaEsitle.md) | Hugin POS banka listesindeki bankalar için BANKAKART (POS'lu) kayıtları açar ve __HUGINBANKALISTESI.BankaKart_FID ile eşler. |
| ✏️ | 🟧 | [__GeraPOSKategoriyeGoreStoklariGetir](../prosedurler/__GeraPOSKategoriyeGoreStoklariGetir.md) | POS'ta kategori butonuna basınca o kategorinin ürünlerini varsayılan satış fiyatıyla listeler (SECENEK.FiyatGrubu_FID). |
| ✏️ | 🟧 | [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md) | POS'un ürün bilgisi SP'si — stok ID'si ya da barkoddan ürünü; fiyatını, birimlerini, KDV'sini, depo mevcudunu, varyant/takım/reçete/opsiyon  |
| ✏️ | 🟧 | [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md) | __GeraPOSStokGetir'in alış fiyatı döndüren kopyası (alış/iade ekranları). |
| ✏️ | 🟧 | [__GeraPOSTetikleme](../prosedurler/__GeraPOSTetikleme.md) | Süreye bağlı ek ücret — açık adisyonlardaki satırlar __STOKTETIKLEME'de tanımlı süreyi aşınca satır fiyatına ek ücret ekler (ör. oturum/saat |
| ✏️ | 🟧 | [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md) | Satırın OZELKOD'unda tutulan üretim emri ID'sinden üretim giriş/çıkış stok fişlerini oluşturur (__UretimGirisCikisYap + STOKFISI/STOKFISIDT) |
| ✏️ | 🟧 | [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md) | POS'ta satış anında reçeteli ürün için __URETIM / __URETIMDT kaydı ve giriş/çıkış stok fişlerini TVP (__GeraPOSUretim, __GeraPOSUretimDT) il |
| ✏️ | 🟧 | [__MasaGetir](../prosedurler/__MasaGetir.md) | POS masa ekranı — (isteğe göre bir departmandaki) masaları, açık adisyon faturası, tarihi, kalan borcu ve son sipariş zamanıyla listeler. |
| ✏️ | 🟧 | [__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md) | Adisyonu kredi kartı ile kapatır — BANKAISLEM 'Pos Kart Tahsil' kaydı açar, FATURA.KAPATMA='Pos Kart', ACIKLAMA4='' yapar. |
| ✏️ | 🟧 | [__PaketServisNakitKapat](../prosedurler/__PaketServisNakitKapat.md) | Adisyonu/paket siparişi nakit kapatır — fatura tutarı (ya da verilen tutar) için KASAISLEM 'Tahsil' kaydı açar ve faturayı KAPATMA='Nakit' o |
| ✏️ | 🟧 | [__PaketServisParcaliKapat](../prosedurler/__PaketServisParcaliKapat.md) | Adisyonu nakit + kart parçalı kapatır — iki kapatma SP'sini sırayla çağırır, sonra KAPATMA='#Muhtelif' yapar. |

## Sevkiyat / Ürün Toplama / Kargo / Rota (9)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__SevkiyatBarkodGuncelle](../prosedurler/__SevkiyatBarkodGuncelle.md) | Sevkiyat barkodunu günceller. |
| ✏️ | 🟧 | [__SevkiyatBarkodInsert](../prosedurler/__SevkiyatBarkodInsert.md) | Sipariş satırı için bir sevkiyat (koli) barkodu kaydı oluşturur (sipariş, satır, takım satırı, stok, açıklama, barkod, miktar tipi, paket sı |
| ✏️ | 🟧 | [__SevkiyatBarkodSilGuncelle](../prosedurler/__SevkiyatBarkodSilGuncelle.md) | Sevkiyat barkodlarını siler/siparişten ayırır. |
| ✏️ | 🟧 | [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md) | Sipariş satırına sevkiyat onayı verir — rezerv kontrolü yapar, gerekli koli barkod sayısını hesaplayıp eksikse üretir, satırı 'SP_Hazirlaniy |
| ✏️ | 🟧 | [__SevkiyatPlanlamaGuncelleme](../prosedurler/__SevkiyatPlanlamaGuncelleme.md) | Sevkiyat planlama ekranı güncellemesi (__KULLANILIYOR kilidiyle birlikte çalışır). |
| ✏️ | 🟧 | [__SPSevkiyatDtInsert](../prosedurler/__SPSevkiyatDtInsert.md) | Sevkiyat satırı ekler. |
| ✏️ | 🟧 | [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md) | Takım ürün sipariş satırı için bileşen bazında sevkiyat barkodlarını toplu üretir. |
| ✏️ | 🟧 | [__UrunToplamaOnayiVer](../prosedurler/__UrunToplamaOnayiVer.md) | Sipariş satırına ürün toplama onayı verir — rezerv tamamsa satırı UrunToplamaOnay=1 yapar, sevk edilmemiş barkodları siparişten ayırır. |
| ✏️ | 🟧 | [__UrunToplamaSevk](../prosedurler/__UrunToplamaSevk.md) | Toplanan barkod listesinden (TVP __IDList) cariye SPSEVKIYAT + SPSEVKIYATDT kaydı oluşturur ('Urun Toplamadan Oluşturuldu'). |

## Sipariş / Teklif / Rezerv (17)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$GelenSiparisIptalKontrol](../prosedurler/SP$GelenSiparisIptalKontrol.md) | Web/pazar yerinden gelen siparişin iptal edilip edilemeyeceğini kontrol eder. |
| ✏️ | 🟦 | [SP$SGeleniparisIptalEdildi](../prosedurler/SP$SGeleniparisIptalEdildi.md) | Gelen (web) siparişi iptal durumuna alır (adındaki yazım hatası koddadır). |
| ✏️ | 🟦 | [SP$SiparisDTKalanToplamlari](../prosedurler/SP$SiparisDTKalanToplamlari.md) | Bir siparişin tüm satırlarının karşılanan/kalan miktarlarını ve satır/başlık durumlarını FATURADT ve tedarik siparişlerinden yeniden hesapla |
| ✏️ | 🟦 | [SP$SiparisDTRezerveBekleyenToplamlari](../prosedurler/SP$SiparisDTRezerveBekleyenToplamlari.md) | Sipariş satırlarının rezerve/bekleyen miktar toplamlarını STOKKART'a yansıtır. |
| ✏️ | 🟦 | [SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md) | Tek sipariş satırının KARSILANAN miktarını faturalanmış FATURADT satırlarından hesaplar (tedarik talebi bağlantısı dahil) — FATURADT trigger |
| ✏️ | 🟦 | [SP$SiparisFisDurumunuYaz](../prosedurler/SP$SiparisFisDurumunuYaz.md) | Siparişin ve bağlı tedarik taleplerinin başlık DURUMKODU'nu satırlardan hesaplar (Karşılandı / Kısmi Sipariş / Sipariş Edildi / Bekliyor). |
| ✏️ | 🟦 | [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md) | Tedarik talebi satırı ile ona bağlı verilen sipariş satırının tedarik miktarlarını eşitler. |
| ✏️ | 🟧 | [__HazirSiparisleriSiraliGetir](../prosedurler/__HazirSiparisleriSiraliGetir.md) | Satırları 'SP_Hazir' olan siparişleri (stoğa göre sıralı) sevkiyat ekranı için listeler. |
| ✏️ | 🟧 | [__KarsilanmisSiparislerinSevkBarkodlari](../prosedurler/__KarsilanmisSiparislerinSevkBarkodlari.md) | Karşılanmış/iptal siparişlerin sevk edilmemiş sevkiyat barkodlarını siler ya da siparişten ayırır (barkod havuzunu temizler). |
| ✏️ | 🟧 | [__NormalSiparisIcinTopluSevkiyatBarkod](../prosedurler/__NormalSiparisIcinTopluSevkiyatBarkod.md) | Normal (takım olmayan) sipariş satırı için miktar ve koli adedine göre sevkiyat barkodlarını (__SevkiyatBarkodInsert) toplu üretir. |
| ✏️ | 🟧 | [__SiparisGuncelle](../prosedurler/__SiparisGuncelle.md) | SIPARIS başlığını parametrelerle güncelleyen ince sarmalayıcı. |
| ✏️ | 🟧 | [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md) | Sipariş satırının HAZIRMIKTAR ve PaketAdedi değerlerini sevkiyat barkodlarından hesaplar (barkodun 13–19. karakterleri miktar olarak okunur) |
| ✏️ | 🟧 | [__SiparisInsert](../prosedurler/__SiparisInsert.md) | SIPARIS başlığını parametrelerle ekleyen ince sarmalayıcı (masaüstü/GeraPOS). |
| ✏️ | 🟧 | [__SiparisKoliAdetBul](../prosedurler/__SiparisKoliAdetBul.md) | Bir sipariş satırının kaç koli/paketten oluştuğunu (STOKKOLI) ve okutulan barkod sayısıyla tamamlanıp tamamlanmadığını bulur — GeraPOSWeb ir |
| ✏️ | 🟧 | [__SiparisRezervKontrol](../prosedurler/__SiparisRezervKontrol.md) | Sipariş satırının rezervinin (__REZERVSTOK stoktan + üretimden) tamamlanıp tamamlanmadığını OUTPUT olarak döndürür. |
| ✏️ | 🟧 | [__SiparisRezervKontrolUrunToplama](../prosedurler/__SiparisRezervKontrolUrunToplama.md) | Ürün toplama onayı için rezerv kontrolü (takım bileşenleri dahil). |
| ✏️ | 🟧 | [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md) | GeraPOSWeb'in sipariş/teklif kaydettiği SP — başlık, satır, takım ve stok detayı TVP'leriyle siparişi oluşturur/günceller; web'den gelenler  |

## Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar (35)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$BakimAltStokSiparisToplamlari](../prosedurler/SP$BakimAltStokSiparisToplamlari.md) | ALTSTOKSIPARIS toplamlarını sipariş satırlarından yeniden hesaplar. |
| ✏️ | 🟦 | [SP$BakimBankaKartToplamlari](../prosedurler/SP$BakimBankaKartToplamlari.md) | Tüm BANKAKART borç/alacak toplamlarını BANKAISLEM'den yeniden hesaplar. |
| ✏️ | 🟦 | [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md) | Bir carinin kodu/adı değişince kopya kolonları (HESAPKODU, HESAPADI) bütün belge tablolarında günceller: BANKAISLEM, CEKBORDRODT, CEKKART, D |
| ✏️ | 🟦 | [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md) | SP$BakimCariKartHesapKoduDegisimleriTek'in tüm cariler için hâli. |
| ✏️ | 🟦 | [SP$BakimCariKartToplamlari](../prosedurler/SP$BakimCariKartToplamlari.md) | Her cari için (imleçle) BORC/ALACAK/TLBORC/TLALACAK'ı FN$CariHesapExtreOzeti'nden, KREDIBORC/KREDIALACAK'ı taksit planlarından yeniden hesap |
| ✏️ | 🟦 | [SP$BakimCariKartToplamlariTEK](../prosedurler/SP$BakimCariKartToplamlariTEK.md) | SP$BakimCariKartToplamlari'nın tek cari hâli (@cariKart_ID); TGR_SECENEK_After_Update ve bazı yerel prosedürler çağırır. |
| ✏️ | 🟦 | [SP$BakimDigerKartKoduUpdateTek](../prosedurler/SP$BakimDigerKartKoduUpdateTek.md) | Bir masraf/hizmet kartının kodu değişince FATURADT, SIPARISDT, STOKFISIDT, URETIMDT, URETIMRCTDT'deki kopya kodu günceller. |
| ✏️ | 🟦 | [SP$BakimGiderKartToplamlari](../prosedurler/SP$BakimGiderKartToplamlari.md) | INDMASHIZ (gider kartı) borç/alacak toplamlarını yeniden hesaplar. |
| ✏️ | 🟦 | [SP$BakimHesapPlaniToplamlari](../prosedurler/SP$BakimHesapPlaniToplamlari.md) | HESAPPLANI BORC/ALACAK'ı sıfırlayıp MUHFISIDT satırlarından (imleçle, hesap kodunun her kırılımına) yeniden kurar. Muhasebe fişi olmadığında |
| ✏️ | 🟦 | [SP$BakimIndMasHizKartToplamlari](../prosedurler/SP$BakimIndMasHizKartToplamlari.md) | INDMASHIZ toplamlarını yeniden hesaplar (Gider sürümünün genel hâli). |
| ✏️ | 🟦 | [SP$BakimKasaKartToplamlari](../prosedurler/SP$BakimKasaKartToplamlari.md) | Tüm KASAKART giren/çıkan toplamlarını KASAISLEM'den yeniden hesaplar. |
| ✏️ | 🟦 | [SP$BakimSiparisBeklenenTopla](../prosedurler/SP$BakimSiparisBeklenenTopla.md) | STOKKART'taki beklenen (verilen sipariş) miktarını açık sipariş satırlarından yeniden toplar. |
| ✏️ | 🟦 | [SP$BakimSiparisKalanlariniAyarla](../prosedurler/SP$BakimSiparisKalanlariniAyarla.md) | Sipariş satırlarının kalan miktarlarını faturalanan/sevk edilenlere göre yeniden ayarlar. |
| ✏️ | 🟦 | [SP$BakimSiparisKalanveDurumYaz](../prosedurler/SP$BakimSiparisKalanveDurumYaz.md) | Sipariş satırı kalanlarını ve sipariş başlığı durumunu (bekliyor/kısmi/tamamlandı) yeniden yazar. |
| ✏️ | 🟦 | [SP$BakimSiparisRezerveTopla](../prosedurler/SP$BakimSiparisRezerveTopla.md) | STOKKART rezerve (alınan sipariş) miktarını yeniden toplar. |
| ✏️ | 🟦 | [SP$BakimStokKartRezervToplamlari](../prosedurler/SP$BakimStokKartRezervToplamlari.md) | STOKKART rezerv toplamlarını yeniden hesaplar. |
| ✏️ | 🟦 | [SP$BakimStokKartToplamlari](../prosedurler/SP$BakimStokKartToplamlari.md) | Tüm stoklar için GIREN/CIKAN (View_StokToplamlari), konsinye, alış miktarı, son alış/satış fiyatı, döviz toplam maliyet ve son hareket tarih |
| ✏️ | 🟦 | [SP$BakimStokKartToplamlariTek](../prosedurler/SP$BakimStokKartToplamlariTek.md) | SP$BakimStokKartToplamlari'nın tek stok hâli; fatura silme (__TabloSil) ve yerel prosedürler çağırır. |
| ✏️ | 🟦 | [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md) | Stok kodu değişince kopya kodu FASONDT, FATURADT, SIPARISDT, STOKFISIDT, TAKIMURUN ve üretim tablolarında günceller. |
| ✏️ | 🟦 | [SP$BakimStokResimToplamlari](../prosedurler/SP$BakimStokResimToplamlari.md) | STOKKART'taki resim sayısı/işaretini STOKRESIM'den yeniden yazar. |
| ✏️ | 🟦 | [SP$BakimTaksitToplamlari](../prosedurler/SP$BakimTaksitToplamlari.md) | Tüm cariler için SP$BakimTaksitToplamlariWithID'yi çağırır. |
| ✏️ | 🟦 | [SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md) | Bir carinin taksit planı toplamlarını yeniden hesaplar; ödeme ve tahsilatları taksitlere yeniden dağıtır (SP$TaksitOdemeleriniDagit, SP$Taks |
| ✏️ | 🟦 | [SP$DegisenStokFisiStokToplamlari](../prosedurler/SP$DegisenStokFisiStokToplamlari.md) | DEGISENSATIR kuyruğundaki stoklar için stok fişi kaynaklı toplamları yeniden yazar ve kuyruğu siler. |
| ✏️ | 🟦 | [SP$DegisenStokToplamlari](../prosedurler/SP$DegisenStokToplamlari.md) | DEGISENSATIR kuyruğundaki stokların toplamlarını FATURADT + STOKFISIDT'den (depo transferi hariç) toplu hesaplar, STOKKART'a yazar, kuyruğu  |
| ✏️ | 🟦 | [SP$DisableAllTriggers](../prosedurler/SP$DisableAllTriggers.md) | Trigger'ı olan her tabloda 'ALTER TABLE … DISABLE TRIGGER ALL' çalıştırır (toplu veri aktarımı için). Çalıştırılırsa bütün bakiye/arşiv meka |
| ✏️ | 🟦 | [SP$EnableAllTriggers](../prosedurler/SP$EnableAllTriggers.md) | SP$DisableAllTriggers'ın tersi. |
| ✏️ | 🟦 | [SP$FindnonNumericPartOfSeriNo](../prosedurler/SP$FindnonNumericPartOfSeriNo.md) | Seri numarasının sayısal olmayan önekini döner ('FTS000123' → 'FTS'). |
| ✏️ | 🟦 | [SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md) | Bir belgenin (fatura/stok fişi) stoklarının toplamlarını belge tipine göre günceller; depo transferinde SP$DepoTransferiSatirlari'nı çağırır |
| ✏️ | 🟦 | [SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md) | Verilen tablo/alan/ön ek/işlem kodu için son seri numarasını dinamik SQL ile bulur (belge no üretimi). |
| ✏️ | 🟦 | [SP$SeriNoArttir](../prosedurler/SP$SeriNoArttir.md) | Seri numarasının sondaki sayısal kısmını 1 artırır ('FTS000123' → 'FTS000124'); nokta, virgül, tire ve artı ayraç sayılır. |
| ✏️ | 🟦 | [SP$VarmiTablodaArananID](../prosedurler/SP$VarmiTablodaArananID.md) | Tablonun kümelenmiş anahtarını sistem kataloğundan bulup verilen ID'nin var olup olmadığını dinamik SQL ile döner. |
| ✏️ | 🟧 | [__BelgeSerisiOlustur](../prosedurler/__BelgeSerisiOlustur.md) | 🟧 Bir kullanıcı × firma için tüm belge türlerinin VerimSQL.BELGESERISI kayıtlarını açar (uzun, tür tür INSERT; VerimSQL'deki __GeraBelgeSeri |
| ✏️ | 🟧 | [__MailAdresleriniGetir](../prosedurler/__MailAdresleriniGetir.md) | 🟧 Kullanıcının varsayılan (__SECENEKLER.VarsayilanMailAdresi) ve ek e-posta adreslerini döner. |
| ✏️ | 🟧 | [__TablolardaVeriAra](../prosedurler/__TablolardaVeriAra.md) | 🟧 Adı verilen ön ekle başlayan kolonu olan bütün tablolarda bir değeri arar (dinamik SQL; ör. bir kartın kullanılıp kullanılmadığını, siline |
| ✏️ | 🟧 | [__TabloSil](../prosedurler/__TabloSil.md) | 🟧 Fatura/irsaliye silme: satırları WHILE(COUNT &gt; 0) + READPAST döngüsüyle siler (kilitli satırda sonsuz döngü riski), sonra başlığı siler |

## Stok Fişi (sayım, fire, üretim, transfer, devir fişleri) (9)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$StokFisiAltStokBilgileriniYaz](../prosedurler/SP$StokFisiAltStokBilgileriniYaz.md) | Stok fişinin varyant (ALTSTOK) satırlarını UUID üzerinden STOKFISIDT'ye bağlar ve giren/çıkan miktarı düzeltir. SP$FisStokToplamlari çağırır |
| ✏️ | 🟦 | [SP$StokFisiStokToplamlari](../prosedurler/SP$StokFisiStokToplamlari.md) | Fişteki stokların GIREN/CIKAN, alış miktarı, döviz maliyeti, konsinye ve kalite toplamlarını tüm FATURADT + STOKFISIDT hareketlerinden yenid |
| ✏️ | 🟧 | [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md) | Faturanın sevkiyat barkodlarından takım bileşenlerinin çıkış satırlarını yazar ve __REZERVSTOK'u günceller. |
| ✏️ | 🟧 | [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md) | Fatura/irsaliyeye bağlı üretim çıkış stok fişi başlığı açar. |
| ✏️ | 🟧 | [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md) | Üretim giriş fişine sipariş satırının takım ürününü giriş satırı olarak yazar. |
| ✏️ | 🟧 | [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md) | Fatura/irsaliyeye bağlı (takım ürün) üretim giriş stok fişi başlığı açar. |
| ✏️ | 🟧 | [__StokFisiDTDelete](../prosedurler/__StokFisiDTDelete.md) | Bir stok fişinin tüm satırlarını ve fişi siler. |
| ✏️ | 🟧 | [__StokFisiDTInsertUpdate](../prosedurler/__StokFisiDTInsertUpdate.md) | STOKFISIDT satırını parametrelerle ekler ya da günceller (ID verilirse günceller). |
| ✏️ | 🟧 | [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md) | Sevkiyatı olmayan takım ürün satırı için bileşenlerin çıkış satırlarını (TAKIMURUN oranlarıyla) yazar. |

## Stok Kartı / Varyant / Barkod / Fiyat / Kategori (27)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md) | Bir stoğun varyant mevcut matrisini rpr_ALTSTOKTOPLAMLARI'na yazar (V1, V8 ve sonrası). |
| ✏️ | 🟦 | [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md) | Bir stoğun varyant mevcutlarını satır bazlı rpr_ALTSTOKTOPLAMLARI2'ye yazar. |
| ✏️ | 🟦 | [SP$AltStokToplamlariniHesaplaWithSiparis](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis.md) | Varyant mevcut matrisini bekleyen siparişler düşülerek hesaplar. |
| ✏️ | 🟦 | [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md) | Varyant mevcutlarını bekleyen siparişler düşülerek satır bazlı hesaplar. |
| ✏️ | 🟦 | [SP$StokAlternatifleriniYenidenYaz](../prosedurler/SP$StokAlternatifleriniYenidenYaz.md) | rpr_STOKALTERNATIFLERI'ni ve miAlternatifiVar bitlerini ALTERNATIFSTOK'tan sıfırdan yeniden oluşturur. |
| ✏️ | 🟦 | [SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md) | Stok kodu/adı değişince belge satırlarındaki kopyaları (fatura, sipariş, üretim, reçete, periyodik fatura) günceller. |
| ✏️ | 🟦 | [SP$StokUretimdekiMiktarToplami](../prosedurler/SP$StokUretimdekiMiktarToplami.md) | Stoğun üretimi süren miktarını (STOKKART.UretimiSuren) hesaplar. |
| ✏️ | 🟧 | [__AltStokIslemleri](../prosedurler/__AltStokIslemleri.md) | Bir belge satırının varyant kırılımını TVP (__GeraAltStok) ile ALTSTOK'a yazar (GeraPOS). |
| ✏️ | 🟧 | [__AltStokMiktarHesapla](../prosedurler/__AltStokMiktarHesapla.md) | Bir stoğun varyant bazında mevcut, sipariş ve barkod bilgisini döndürür (GeraPOS). |
| ✏️ | 🟧 | [__BarkodAltStokEslesmesiKontrol](../prosedurler/__BarkodAltStokEslesmesiKontrol.md) | Okutulan barkodun bağlı olduğu varyant boyutlarının stoğun şablonuyla tutarlı olup olmadığını kontrol eder. |
| ✏️ | 🟧 | [__BarkodFiyatlariOlustur](../prosedurler/__BarkodFiyatlariOlustur.md) | Bir barkod için __FIYATGRUPLARI'ndaki her fiyat grubunda __BARKODFIYAT kaydı oluşturur. |
| ✏️ | 🟧 | [__BarkodFiyatOlustur](../prosedurler/__BarkodFiyatOlustur.md) | Bir stok/fiyat grubu/birim için barkod bazında fiyat listesi üretir (etiket yazdırma). |
| ✏️ | 🟧 | [__BarkodlaAltStokKaydi](../prosedurler/__BarkodlaAltStokKaydi.md) | Barkod okutularak eklenen fatura satırı için ilgili varyantın ALTSTOK kaydını oluşturur. |
| ✏️ | 🟧 | [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md) | Stok kodu/adı değişince sipariş, takım ve reçete tablolarındaki kopyaları günceller (GeraPOS). |
| ✏️ | 🟧 | [__fiyatDonustur](../prosedurler/__fiyatDonustur.md) | Bir fiyatı stoğun dövizine ve istenen KDV durumuna (dahil/hariç) çevirir (KURTBL kuru ile). |
| ✏️ | 🟧 | [__maliyetAl](../prosedurler/__maliyetAl.md) | Bir stoğun maliyetini KDV durumuna ve kura göre döndürür (fatura/üretim maliyet hesabı). |
| ✏️ | 🟧 | [__MaliyetHesapla](../prosedurler/__MaliyetHesapla.md) | SECENEK'teki maliyet tipine (son alış, ortalama, fiyat listesi…) göre bir stoğun birim maliyetini hesaplar (döviz kuru dahil). |
| ✏️ | 🟧 | [__sonHareketAl](../prosedurler/__sonHareketAl.md) | Bir stoğun son hareketindeki birim maliyeti KDV dahil/hariç döndürür. |
| ✏️ | 🟧 | [__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md) | Bir stoğun hangi kanallarda aktif olduğuna bakıp __AKTARIM'a gerekli insert/update işlerini açar (elle senkron tetikleme). |
| ✏️ | 🟧 | [__StokListesi](../prosedurler/__StokListesi.md) | GeraPOS stok listesi (dinamik SQL; mevcut, fiyat, KDV, kategori) — DurumKodu filtresiyle. |
| ✏️ | 🟧 | [__StokListesiFiltreli](../prosedurler/__StokListesiFiltreli.md) | GeraPOS stok listesi — stok adına göre filtreli (GeraPOSWeb StokListesiGetir kullanıyor). |
| ✏️ | 🟧 | [__StokListesiFiltreliId](../prosedurler/__StokListesiFiltreliId.md) | GeraPOS stok listesi — tek stok ID'si için. |
| ✏️ | 🟧 | [__StokSil](../prosedurler/__StokSil.md) | Stok kartı güvenli silme SP'si — stoğun üretim, reçete, fatura, sipariş, stok fişi, alt stok vb. 30'dan fazla tabloda kullanılıp kullanılmad |
| ✏️ | 🟧 | [__TakimStoklariniGetir](../prosedurler/__TakimStoklariniGetir.md) | Bir takım ürünün bileşenlerini cariye göre fiyatlarıyla döndürür (sipariş/satış ekranı). |
| ✏️ | 🟧 | [__TopluBarkodFiyatiListesi](../prosedurler/__TopluBarkodFiyatiListesi.md) | Seçilen fiyat grubu ve stok filtrelerine (grup, özel kod 1–4, marka) göre barkod-fiyat listesi. |
| ✏️ | 🟧 | [__TopluFiyatGuncelleme](../prosedurler/__TopluFiyatGuncelleme.md) | TVP (__TopluFiyatBilgileri) ile çok sayıda stoğun fiyatını FIYAT tablosunda ekler/günceller. |
| ✏️ | 🟧 | [__TopluFiyatStokListesi](../prosedurler/__TopluFiyatStokListesi.md) | Toplu fiyat güncelleme ekranı için filtreli stok listesi ve her fiyat grubundaki fiyatlar. |

## Üretim / Reçete / Fason / Kalite (18)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$UretimHarcananRezerve](../prosedurler/SP$UretimHarcananRezerve.md) | Çekirdek: üretim satırı için harcanan rezerve miktarı ST_UretimRezerve stok fişi satırlarına yazar. |
| ✏️ | 🟧 | [__HizliUretim](../prosedurler/__HizliUretim.md) | 🟧 Restoran/GeraPOS 'günün ürünü' hızlı üretimi: satılan reçeteli ürün için üretim stok fişi (giriş + hammadde çıkışı) açar, alt reçetelerde  |
| ✏️ | 🟧 | [__UretimDelete](../prosedurler/__UretimDelete.md) | 🟧 __URETIM emrini siler (silme trigger'ı stok fişlerini de siler). |
| ✏️ | 🟧 | [__UretimDTDelete](../prosedurler/__UretimDTDelete.md) | 🟧 __URETIMDT satırını siler (uygulama katmanı yardımcısı). |
| ✏️ | 🟧 | [__UretimDTInsert](../prosedurler/__UretimDTInsert.md) | 🟧 __URETIMDT satırı ekler (tüm kolonlar parametre). |
| ✏️ | 🟧 | [__UretimDTUpdate](../prosedurler/__UretimDTUpdate.md) | 🟧 __URETIMDT satırını günceller. |
| ✏️ | 🟧 | [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md) | 🟧 Üretim bildirimi: bir iş emri (__URETIM) için üretilen miktarı stoğa işler. Emrin giriş fişine mamul girişi (ST_UretimGiris), çıkış fişine |
| ✏️ | 🟧 | [__UretimGirisCikisYapAltUretimli](../prosedurler/__UretimGirisCikisYapAltUretimli.md) | 🟧 GeraPOSWeb 'UretimAsamaIlerlet' giriş noktası: emri (ve izin varsa alt üretimleri) __UretimGirisCikisYap ile bildirir. |
| ✏️ | 🟧 | [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md) | 🟧 Bir __URETIMDT satırı için hammadde çıkışı STOKFISIDT satırı yazar: miktar = MIKTARI ÷ URETIMCARPANI × bildirilen; stok yoksa masraf/hizme |
| ✏️ | 🟧 | [__UretimInsert](../prosedurler/__UretimInsert.md) | 🟧 __URETIM emri ekler (tüm kolonlar parametre). |
| ✏️ | 🟧 | [__UretimRCTDelete](../prosedurler/__UretimRCTDelete.md) | 🟧 Reçeteyi siler. |
| ✏️ | 🟧 | [__UretimRCTDTDelete](../prosedurler/__UretimRCTDTDelete.md) | 🟧 Reçete satırını siler. |
| ✏️ | 🟧 | [__UretimRCTDTInsert](../prosedurler/__UretimRCTDTInsert.md) | 🟧 Reçete satırı ekler. |
| ✏️ | 🟧 | [__UretimRCTDTUpdate](../prosedurler/__UretimRCTDTUpdate.md) | 🟧 Reçete satırını günceller. |
| ✏️ | 🟧 | [__UretimRCTInsert](../prosedurler/__UretimRCTInsert.md) | 🟧 Reçete ekler. |
| ✏️ | 🟧 | [__UretimRCTUpdate](../prosedurler/__UretimRCTUpdate.md) | 🟧 Reçeteyi günceller. |
| ✏️ | 🟧 | [__UretimUpdate](../prosedurler/__UretimUpdate.md) | 🟧 __URETIM emrini günceller. |
| ✏️ | 🟧 | [__UrtAsamaHareketiKaydet](../prosedurler/__UrtAsamaHareketiKaydet.md) | 🟧 Aşama başlat/bitir olayını __URTASAMAHAREKETI'ne yazar (önceki olayın durumuna göre). |

## İrsaliye (8)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$IrsaliyeAltStokBilgileriniYaz](../prosedurler/SP$IrsaliyeAltStokBilgileriniYaz.md) | İrsaliyenin varyant (ALTSTOK) satırlarını UUID üzerinden FATURADT'ye bağlar, giren/çıkan miktarı düzeltir ve varyant sipariş satırlarının (A |
| ✏️ | 🟦 | [SP$IrsaliyeStokToplamlari](../prosedurler/SP$IrsaliyeStokToplamlari.md) | İrsaliyedeki stokların GIREN/CIKAN, alış miktarı, döviz maliyeti, konsinye, kalite, son satış/alış tarihi ve fiyatını FATURADT + STOKFISIDT  |
| ✏️ | 🟧 | [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md) | Sevkiyatı olan irsaliyede okutulan koli barkodlarından takım bileşenlerinin çıkış satırlarını (koli sayısı / STOKKOLI adedi) maliyetle yazar |
| ✏️ | 🟧 | [__irsaliyeCikisStokFisiKaydet](../prosedurler/__irsaliyeCikisStokFisiKaydet.md) | İrsaliyeye bağlı üretim çıkış stok fişi başlığı açar. |
| ✏️ | 🟧 | [__irsaliyeGirisCikislariniYap](../prosedurler/__irsaliyeGirisCikislariniYap.md) | İrsaliye kesildikten sonra sipariş tarafını kapatır — takım ürün varsa üretim giriş (ST_UretimGiris) ve çıkış (ST_UretimCikis) stok fişleri  |
| ✏️ | 🟧 | [__irsaliyeGirisStokFisiKaydet](../prosedurler/__irsaliyeGirisStokFisiKaydet.md) | İrsaliyeye bağlı üretim giriş stok fişi başlığı açar ('Sipariş ID … - Sipariş DT ID …'); depo olarak DEPOLAR'ın ilk kaydını alır. |
| ✏️ | 🟧 | [__IrsaliyeInsert](../prosedurler/__IrsaliyeInsert.md) | IRSALIYE başlığını tüm kolonlarıyla ekler; numara verilmemişse __SonSeriNoGetir ile üretir, yeni ID'yi döndürür. İki sürüm (restoran/mezbaha |
| ✏️ | 🟧 | [__IrsaliyeUpdate](../prosedurler/__IrsaliyeUpdate.md) | IRSALIYE başlığını tüm kolonlarıyla günceller. |
