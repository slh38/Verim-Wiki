# Fonksiyonlar — Firma Veritabanı (Verim_N)

Toplam **106** nesne. Satır sayıları her veritabanı için ayrı verilmiştir.

## Cari Hesap / Adres / Plasiyer / Risk (12)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md) | Tek carinin hesap ekstresi (FN$CariHesapExtresi'nin eski/adı farklı kopyası). |
| ✏️ | 🟦 | [FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md) | Tek carinin hareketlerini (7 kaynak) sadece tutar alanlarıyla döndürür — bakiye hesabı için hafif ekstre. |
| ✏️ | 🟦 | [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md) | Tek carinin hesap ekstresi (fatura, kasa, banka, dekont, çek bordrosu… birleşik) — GeraPOSWeb CariHesapExtresi ekranının kaynağı. |
| ✏️ | 🟦 | [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md) | FN$CariHesapExtresi'nin plasiyer/özel kod adlarıyla birleştirilmiş sürümü. |
| ✏️ | 🟦 | [FN$CariHesapOzeti](../fonksiyonlar/FN$CariHesapOzeti.md) | Bir carinin seçilen yıl için aylık borç/alacak ve bakiye özeti (CARIEXTR + çek bordrosu). |
| ✏️ | 🟦 | [FN$CariTaksitDetay](../fonksiyonlar/FN$CariTaksitDetay.md) | Carinin taksit planı satırları ve bunlara karşılık kasa/banka tahsilatları. |
| ✏️ | 🟦 | [FN$CariTaksitOdemeTahsil](../fonksiyonlar/FN$CariTaksitOdemeTahsil.md) | Carinin taksitli ödeme/tahsilat hareketleri (kasa, banka, POS tahsilat). |
| ✏️ | 🟦 | [FN$CariValor](../fonksiyonlar/FN$CariValor.md) | Carinin vade/valör analizi — borç, alacak, geciken bakiye, geciken gün ve ortalama gecikme (CARIEXTR'den). |
| ✏️ | 🟦 | [FN$CariValorAlacak](../fonksiyonlar/FN$CariValorAlacak.md) | FN$CariValor'un alacak (tedarikçi) yönlü sürümü. |
| ✏️ | 🟦 | [FN$CariValorOzel](../fonksiyonlar/FN$CariValorOzel.md) | FN$CariValor'un özel hesaplama sürümü (farklı vade kuralı). |
| ✏️ | 🟦 | [FN$CariValorTarih](../fonksiyonlar/FN$CariValorTarih.md) | FN$CariValor'un belirli bir vade tarihine göre hesaplayan sürümü. |
| ✏️ | 🟦 | [FN$DigerKartHareketleri](../fonksiyonlar/FN$DigerKartHareketleri.md) | Bir İndirim/Masraf/Hizmet kartının fatura ve stok fişi satırlarındaki hareketleri. |

## Depo / Lokasyon / Sayım / Transfer / Lot / Seri (14)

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

## Diğer / Sınıflandırılmamış (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$AlternatifStoklar](../fonksiyonlar/FN$AlternatifStoklar.md) | Bir stokun alternatiflerini ALTERNATIFSTOK'tan, SECENEK.MaksAlternatifStokSeviyesi derinliğine kadar zincirleme döner. |
| ✏️ | 🟦 | [FN$TarihliStokGenelMevcudu](../fonksiyonlar/FN$TarihliStokGenelMevcudu.md) | Bir stokun tarihe kadar giren/çıkan toplamı: FATURADT ve STOKFISIDT toplamlarını iki satır olarak döner. Hatalı: UNION ALL yerine UNION kull |

## Fatura (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$FaturaDetayi](../fonksiyonlar/FN$FaturaDetayi.md) | Verilen faturanın satırlarını (FATURADT kolonları + işlem açıklaması) döndüren inline tablo fonksiyonu. |

## Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur (9)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md) | Bir gider/masraf kartının (INDMASHIZ) tüm hareketleri — fatura, dekont, kasa, banka, çek bordrosu, POS tahsil birleşimi (satır ID'li UNION). |
| ✏️ | 🟦 | [FN$KasaBakiyeHesapla](../fonksiyonlar/FN$KasaBakiyeHesapla.md) | Bir kasanın döviz bazında toplam giren/çıkan/bakiyesi (View_KasaBakiyeleri). |
| ✏️ | 🟦 | [FN$KurBilgisi](../fonksiyonlar/FN$KurBilgisi.md) | Verilen tarih ve döviz için KURTBL.SERBESTKURU. Yalnız tam tarih eşleşmesi — o gün kur yoksa NULL döner. |
| ✏️ | 🟦 | [FN$KurBilgisi3](../fonksiyonlar/FN$KurBilgisi3.md) | FN$KurBilgisi'nin varyantı (aynı tam tarih eşleşmesi). |
| ✏️ | 🟦 | [FN$MasrafHareketOzeti](../fonksiyonlar/FN$MasrafHareketOzeti.md) | Bir kartın yıl içinde aylık alış/satış/iade miktar ve tutar özeti. |
| ✏️ | 🟦 | [FN$ParayiYaziyaCevir](../fonksiyonlar/FN$ParayiYaziyaCevir.md) | Tutarı Türkçe yazıya çevirir (fatura/çek baskısı). |
| ✏️ | 🟦 | [FN$ParayiYaziyaCevirEng](../fonksiyonlar/FN$ParayiYaziyaCevirEng.md) | Tutarı İngilizce yazıya çevirir. |
| ✏️ | 🟧 | [__ToDoviz](../fonksiyonlar/__ToDoviz.md) | 🟧 TL tutarı verilen döviz simgesine KURTBL kuruyla çevirir. |
| ✏️ | 🟧 | [__ToTL](../fonksiyonlar/__ToTL.md) | 🟧 Döviz tutarını KURTBL kuruyla TL'ye çevirir. |

## Muhasebe / e-Defter / Bilanço (7)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$DonemselBilanco](../fonksiyonlar/FN$DonemselBilanco.md) | Ay numarasına kadar (MONTH(TARIH) &lt;= @Ay) MUHFISIDT toplamlarını 3 haneli ana hesaba göre bilanço tablosu olarak döner (TABLODURUMU 'B' → |
| ✏️ | 🟦 | [FN$EDefterDokumu](../fonksiyonlar/FN$EDefterDokumu.md) | Tarih aralığındaki muhasebe fişi satırlarını e-Defter (XBRL-GL) alan adlarıyla döner: EntryNumber = YEVMIYENO, DocumentType ('invoice', 'rec |
| ✏️ | 🟦 | [FN$HesapNoKirilimlari](../fonksiyonlar/FN$HesapNoKirilimlari.md) | Hesap kodunu noktalardan bölüp her kırılımı sırasıyla döner ('120.01.005' → 120 / 120.01 / 120.01.005, kirilimNo 1-3). MUHFISIDT trigger'lar |
| ✏️ | 🟦 | [FN$HesapOzeti](../fonksiyonlar/FN$HesapOzeti.md) | Bir hesabın (ön ek eşleşmesi) açılış satırı ve 12 ay için aylık borç/alacak ile yürüyen bakiyesi. Hatalı: @Yil yalnız ay adında kullanılır,  |
| ✏️ | 🟦 | [FN$HizliEDefterDokumu](../fonksiyonlar/FN$HizliEDefterDokumu.md) | FN$EDefterDokumu'nun büyük harf alan adlı, dönem tarihi ve VKN parametresi olmayan sürümü (DocumentReference = BELGENO). |
| ✏️ | 🟦 | [FN$IkıTarihArasiBilanco](../fonksiyonlar/FN$IkıTarihArasiBilanco.md) | İki tarih arası bilanço (FN$DonemselBilanco'nun tarih aralıklı hâli). Adında Türkçe 'ı' var ('Ikı'); çağırırken ada dikkat. |
| ✏️ | 🟦 | [FN$IkiTarihArasiMizan](../fonksiyonlar/FN$IkiTarihArasiMizan.md) | İki tarih arası mizan: HESAPPLANI'deki her hesap için MUHFISIDT'de kodu o hesapla başlayan satırların borç/alacak toplamı (imleçle). @kapani |

## Restoran / POS / Yazarkasa (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__VardiyaAl](../fonksiyonlar/__VardiyaAl.md) | Açık (bitişi olmayan) en son vardiyanın ID'sini döndürür. |

## Sevkiyat / Ürün Toplama / Kargo / Rota (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$CarininSevkToplamlari](../fonksiyonlar/FN$CarininSevkToplamlari.md) | Bir carinin sevk edilen miktar toplamları. |
| ✏️ | 🟦 | [FN$SevkToplamlari](../fonksiyonlar/FN$SevkToplamlari.md) | Stok bazında sevk toplamları. |

## Sipariş / Teklif / Rezerv (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$CariSiparisleri](../fonksiyonlar/FN$CariSiparisleri.md) | Bir carinin siparişleri ve satırları. |
| ✏️ | 🟦 | [FN$SiparisDetayi](../fonksiyonlar/FN$SiparisDetayi.md) | Bir siparişin satırlarını işlem açıklamasıyla döndürür. |

## Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar (6)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [fn_GenerateIndexScript](../fonksiyonlar/fn_GenerateIndexScript.md) | İndekslerin CREATE INDEX betiğini üretir (yönetim aracı). |
| ✏️ | 🟦 | [STRING_SPLIT_2014](../fonksiyonlar/STRING_SPLIT_2014.md) | SQL 2014 için STRING_SPLIT yerine geçen tablo fonksiyonu (virgülle böler). |
| ✏️ | 🟦 | [UpperFirstCharacter](../fonksiyonlar/UpperFirstCharacter.md) | Kelimelerin ilk harfini büyütür. |
| ✏️ | 🟧 | [__SPLITSTRING](../fonksiyonlar/__SPLITSTRING.md) | 🟧 Metni ayraçla bölen tablo fonksiyonu. |
| ✏️ | 🟧 | [__StripHTML](../fonksiyonlar/__StripHTML.md) | 🟧 Metinden HTML etiketlerini temizler (pazar yeri ürün açıklamaları için). |
| ✏️ | 🟧 | [__TurkceKarakterVeBoslukKaldir](../fonksiyonlar/__TurkceKarakterVeBoslukKaldir.md) | 🟧 Türkçe karakterleri Latin karşılığına çevirip boşlukları kaldırır (URL/kod üretimi). |

## Stok Fişi (sayım, fire, üretim, transfer, devir fişleri) (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$StokFisiStokKontrol](../fonksiyonlar/FN$StokFisiStokKontrol.md) | Fişin sevk kontrol (SEVKKONTROL) toplamlarını döndürür. |

## Stok Kartı / Varyant / Barkod / Fiyat / Kategori (33)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$AltStokHareketleri](../fonksiyonlar/FN$AltStokHareketleri.md) | Bir stoğun varyant hareketleri (boyut adları ve belge bilgileriyle). |
| ✏️ | 🟦 | [FN$AltStokToplamlariniGetir](../fonksiyonlar/FN$AltStokToplamlariniGetir.md) | Bir stoğun varyant mevcutlarını (isteğe göre depo ve bekleyen sipariş düşülerek) matris olarak döndürür. |
| ✏️ | 🟦 | [FN$AylikAlis](../fonksiyonlar/FN$AylikAlis.md) | Seçilen yıl için aylık alış miktar/tutar ve ödeme dağılımı (nakit, çek/senet, havale, POS) özeti. |
| ✏️ | 🟦 | [FN$AylikKarlilik](../fonksiyonlar/FN$AylikKarlilik.md) | Seçilen yıl için aylık satış miktarı, tutar, maliyet, kâr ve tahsilat dağılımı. |
| ✏️ | 🟦 | [FN$BirimSeti](../fonksiyonlar/FN$BirimSeti.md) | Bir birim setinin birimlerini eski üç birim (A/B/C) biçiminde döndürür. |
| ✏️ | 🟦 | [FN$BirimSetiOzeti](../fonksiyonlar/FN$BirimSetiOzeti.md) | Tüm birim setlerinin 'Birim=çarpan;' biçiminde metin özeti. |
| ✏️ | 🟦 | [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md) | Bir stok için cari, birim ve fiyat grubuna göre geçerli fiyatı ve uygulanacak indirimleri kademeli öncelik kuralıyla çözen ana fiyat fonksiy |
| ✏️ | 🟦 | [FN$FiyatListele](../fonksiyonlar/FN$FiyatListele.md) | Bir stok/cari/birim için bütün geçerli fiyatları (her fiyat grubundan) listeler. |
| ✏️ | 🟦 | [FN$GunlukKarlilik](../fonksiyonlar/FN$GunlukKarlilik.md) | İki tarih arası (isteğe göre plasiyer) günlük satış, indirim, KDV, maliyet ve kâr özeti. |
| ✏️ | 🟦 | [FN$GurubunaGoreHareketGoren](../fonksiyonlar/FN$GurubunaGoreHareketGoren.md) | Tarih aralığında belirli stok grubunda ve depoda satışı olan stoklar ve satış miktarları. |
| ✏️ | 🟦 | [FN$KategoriAgaci](../fonksiyonlar/FN$KategoriAgaci.md) | Bir kategorinin kök'e kadar yolunu ('Ana.Alt…') döndürür. |
| ✏️ | 🟦 | [FN$OrtMaliyetAl](../fonksiyonlar/FN$OrtMaliyetAl.md) | Bir stoğun hareketlerden hesaplanan ortalama maliyeti (toplam maliyet / giren miktar). |
| ✏️ | 🟦 | [FN$SonAlisMaliyeti](../fonksiyonlar/FN$SonAlisMaliyeti.md) | Bir stoğun son alış birim maliyeti (FATURADT alış + STOKFISIDT giriş; son tarihteki ağırlıklı ortalama). |
| ✏️ | 🟦 | [FN$SonAlisMaliyetiTarihli](../fonksiyonlar/FN$SonAlisMaliyetiTarihli.md) | Belirli bir tarihe kadarki son alış maliyeti. |
| ✏️ | 🟦 | [FN$SonAlisSatisKdvsi](../fonksiyonlar/FN$SonAlisSatisKdvsi.md) | Bir stoğun son alış ya da son satış fiyatı ve KDV durumu/oranı (@Tip = 'Satis'/'Alis'). |
| ✏️ | 🟦 | [FN$SonSatisFiyati](../fonksiyonlar/FN$SonSatisFiyati.md) | Bir stoğun son satış fiyatı ve tarihi (FT_Satis, FT_Ihracat, FT_SatisIK). |
| ✏️ | 🟦 | [FN$StokBirimGetir](../fonksiyonlar/FN$StokBirimGetir.md) | Bir stoğun kullanabileceği birimler, çarpanlar ve e-Fatura birim kodları (BIRIMCARPAN istisnaları dahil). |
| ✏️ | 🟦 | [FN$StokGrubunaHareketOzeti](../fonksiyonlar/FN$StokGrubunaHareketOzeti.md) | Bir stok grubunun seçilen yıl için aylık alış/satış/iade miktar ve tutar özeti. |
| ✏️ | 🟦 | [FN$StokHareketleri](../fonksiyonlar/FN$StokHareketleri.md) | Bir stoğun tüm hareketleri (fatura/irsaliye ve stok fişi satırları birleşik, cari ve plasiyerle). |
| ✏️ | 🟦 | [FN$StokHareketOzeti](../fonksiyonlar/FN$StokHareketOzeti.md) | Bir stoğun seçilen yıl için aylık alış/satış/iade özeti. |
| ✏️ | 🟦 | [FN$StokHH](../fonksiyonlar/FN$StokHH.md) | Bir depodaki tüm stokların mevcudu (View_STOKOZET'ten). |
| ✏️ | 🟦 | [FN$StokIDleriGetir](../fonksiyonlar/FN$StokIDleriGetir.md) | Tüm stok ID'lerini parçalı virgüllü metin olarak döndürür (eski toplu işlem yardımcısı). |
| ✏️ | 🟦 | [FN$StokKategorisi](../fonksiyonlar/FN$StokKategorisi.md) | Bir stoğun kategori yolu. |
| ✏️ | 🟦 | [FN$StoklarKategoriListesi](../fonksiyonlar/FN$StoklarKategoriListesi.md) | Tüm stokların kategori yolları. |
| ✏️ | 🟦 | [FN$StokMevcut](../fonksiyonlar/FN$StokMevcut.md) | Bir stoğun belirli depodaki mevcudu (FATURADT + STOKFISIDT giren − çıkan). |
| ✏️ | 🟦 | [FN$StokSonHareket](../fonksiyonlar/FN$StokSonHareket.md) | Bir stoğun alış/giriş hareketleri ve birim maliyetleri (son hareket bulmak için). |
| ✏️ | 🟦 | [FN$TakimUrunFiyatHesapla](../fonksiyonlar/FN$TakimUrunFiyatHesapla.md) | Takım ürünün bileşen fiyatları × miktarlarından toplam fiyatını hesaplar. |
| ✏️ | 🟦 | [FN$VaryantToplamlari](../fonksiyonlar/FN$VaryantToplamlari.md) | Belirli bir rowversion'dan sonra değişen stokların varyant mevcutları ve barkodları (pazar yerine artımlı stok gönderimi için). |
| ✏️ | 🟦 | [FN$YeniFiyatGetir](../fonksiyonlar/FN$YeniFiyatGetir.md) | FN$FiyatGetir'in CTE tabanlı, daha hızlı yeni sürümü (stok/cari/birim/fiyat grubu için fiyat). |
| ✏️ | 🟦 | [StokHareketleri](../fonksiyonlar/StokHareketleri.md) | FN$StokHareketleri'nin eski/adı farklı kopyası (sadece Altıntabak). |
| ✏️ | 🟦 | [Stok_Fifo](../fonksiyonlar/Stok_Fifo.md) | Belirli tarih itibarıyla FIFO yöntemine göre stok kalanı ve maliyeti. |
| ✏️ | 🟧 | [__AltStokMevcutlariniGetir](../fonksiyonlar/__AltStokMevcutlariniGetir.md) | Bir stoğun her depo için varyant (boyut1 × boyut2) mevcutlarını barkodlarıyla döndürür. |
| ✏️ | 🟧 | [__SonHareketEderiAl](../fonksiyonlar/__SonHareketEderiAl.md) | Bir stoğun son hareket birim değeri (birim çarpanına ve KDV durumuna göre). |

## Üretim / Reçete / Fason / Kalite (13)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$AltReceteListesi](../fonksiyonlar/FN$AltReceteListesi.md) | Çekirdek reçetenin alt reçetelerini özyinelemeli listeler (URETIMRCT; boş). |
| ✏️ | 🟦 | [FN$UretimAltReceteler](../fonksiyonlar/FN$UretimAltReceteler.md) | Çekirdek reçetenin alt reçeteleri (URETIMRCT; boş). |
| ✏️ | 🟧 | [__AsamaSureTekil](../fonksiyonlar/__AsamaSureTekil.md) | 🟧 Bir sipariş satırının (ya da takım satırının) reçetelerine göre aşama başına toplam süre (__ASAMAURTRCT.Sure × miktar). Termin hesabı için |
| ✏️ | 🟧 | [__AsamaSureToplu](../fonksiyonlar/__AsamaSureToplu.md) | 🟧 Sipariş listesi (__ID_Varchar_List tablo parametresi) için aşama başına toplam süre. |
| ✏️ | 🟧 | [__AsamaSureTopluIcFiltre](../fonksiyonlar/__AsamaSureTopluIcFiltre.md) | 🟧 __AsamaSureToplu'nun teslim tarihi filtresiyle (__TESLIMTARIHI) içeriden seçen hâli. |
| ✏️ | 🟧 | [__CalismaSuresiKalan](../fonksiyonlar/__CalismaSuresiKalan.md) | 🟧 Aşamanın çalışma takviminden kalan süre ve bitiş tarihi (__CALISMASURESI). |
| ✏️ | 🟧 | [__CM](../fonksiyonlar/__CM.md) | Üretim aşaması çıkış toplamları (miktar, Miktar2, Miktar3) — üretim aşama takibi için. |
| ✏️ | 🟧 | [__G](../fonksiyonlar/__G.md) | Üretim aşaması giriş toplamları (Uretim_FID bazında GIREN, Miktar2, Miktar3). |
| ✏️ | 🟧 | [__UretimDetayli](../fonksiyonlar/__UretimDetayli.md) | 🟧 Bir emir/aşama için aşama hareketleri ayrıntısı (başlama/bitiş, operatör, süre); __URTASAMAHAREKETI ve __ASAMAURT'tan. |
| ✏️ | 🟧 | [__UretimDetayliOperatorBazli](../fonksiyonlar/__UretimDetayliOperatorBazli.md) | 🟧 Operatöre göre aşama hareketleri. |
| ✏️ | 🟧 | [__UretimDetayliTumListe](../fonksiyonlar/__UretimDetayliTumListe.md) | 🟧 Tüm emirlerin aşama ayrıntısı (bitmemiş aşamalar). |
| ✏️ | 🟧 | [__UretimeAitSiparisAdi](../fonksiyonlar/__UretimeAitSiparisAdi.md) | 🟧 OZELKOD'dan ('&lt;SiparisDT_ID&gt;.&lt;SATIR&gt;') sipariş/takım satırının ürün adını döner. |
| ✏️ | 🟧 | [__UretimlereAitAsamaFiltreleri](../fonksiyonlar/__UretimlereAitAsamaFiltreleri.md) | 🟧 Emrin reçete satırlarından aşamada gösterilecek satırlar (GosterilecekAsama). |

## İrsaliye (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$CarininIrsaliyeSevkToplami](../fonksiyonlar/FN$CarininIrsaliyeSevkToplami.md) | Bir carinin irsaliyelerinin sevk kontrol (SEVKKONTROL) toplamları. |
| ✏️ | 🟦 | [FN$IrsaliyeDetayi](../fonksiyonlar/FN$IrsaliyeDetayi.md) | Bir irsaliyenin satırlarını (FATURADT.Irsaliye_FID) işlem açıklamasıyla döndürür. |
| ✏️ | 🟦 | [FN$SevkIrsaliyeToplamlari](../fonksiyonlar/FN$SevkIrsaliyeToplamlari.md) | Bir irsaliyenin sevk kontrol toplamları (SEVKKONTROL). |
