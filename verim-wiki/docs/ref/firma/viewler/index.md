# View'lar — Firma Veritabanı (Verim_N)

Toplam **136** nesne. Satır sayıları her veritabanı için ayrı verilmiştir.

## Bakım / Onarım / Servis (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_BAKIMMALZEME](../viewler/View_BAKIMMALZEME.md) | BAKIMMALZEME listesi. |
| ✏️ | 🟦 | [View_BAKIMONARIM](../viewler/View_BAKIMONARIM.md) | BAKIMONARIM listesi. |
| ✏️ | 🟦 | [View_CARIGORUSME](../viewler/View_CARIGORUSME.md) | Cari görüşmeleri adres ve özel kod adlarıyla listeler. |

## Cari Hesap / Adres / Plasiyer / Risk (8)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [CARIEXTR](../viewler/CARIEXTR.md) | Tüm carilerin hesap hareketlerini (fatura, kasa, banka, dekont, çek/senet bordrosu, POS tahsilat, taksit) tek listede birleştiren cari ekstr |
| ✏️ | 🟦 | [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md) | CARIEXTR'nin plasiyer, özel kod ve şube adlarıyla birleştirilmiş (join'li) sürümü. |
| ✏️ | 🟦 | [View_BABS](../viewler/View_BABS.md) | Ba-Bs formu için cari bazında fatura toplamları (vergi no, KDV hariç tutar, müstahsil stopajı). |
| ✏️ | 🟦 | [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md) | Web/B2B portalı için cari ekstre (CARIEXTR'nin web sürümü, aynı 7 kaynak). |
| ✏️ | 🟦 | [View_CARIKART](../viewler/View_CARIKART.md) | Cari listesi ekranı view'ı — CARIKART + fiyat grubu, özel kodlar, plasiyer, hesap planı ve cari türü açıklaması. |
| ✏️ | 🟦 | [View_CariRiskToplamlari](../viewler/View_CariRiskToplamlari.md) | Cari risk toplamı — teminatlar, tahsil edilecek/ödenecek çek ve senetler, faturalanmamış irsaliyeler; risk limiti kontrolü için. |
| ✏️ | 🟦 | [View_INDMASHIZ](../viewler/View_INDMASHIZ.md) | İndirim/masraf/hizmet kartları listesi — muhasebe hesap planı bağlantıları ve grup adlarıyla. |
| ✏️ | 🟧 | [__CARIKART](../viewler/__CARIKART.md) | Cari seçim listesi — kod, ad, bakiye, risk limiti ve View_CariRiskToplamlari'ndan risk toplamı. |

## Depo / Lokasyon / Sayım / Transfer / Lot / Seri (10)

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

## Diğer / Sınıflandırılmamış (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_AltStokToplamlari](../viewler/View_AltStokToplamlari.md) | Alt stok (beden/renk) kombinasyonlarının toplamları (ALTSTOK + boyut adları). |
| ✏️ | 🟧 | [__users](../viewler/__users.md) | 🟧 Web carisi işaretli carileri (WebCarisi = 1) bir e-ticaret/B2B portalının kullanıcı tablosu biçiminde sunar: e-posta, ad, telefon, adres,  |
| ✏️ | 🟧 | [__View_URETIMSURECIDT](../viewler/__View_URETIMSURECIDT.md) | 🟧 Üretim süreci aşamaları + aşama adları listesi. |

## Fatura (6)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_FATURA](../viewler/View_FATURA.md) | Fatura listesi ekranının view'ı — FATURA başlığını özel kod, plasiyer kısa adı ve işlem kodu açıklamasıyla birleştirir; iptal/aktarım/kapatm |
| ✏️ | 🟦 | [View_FaturaDokum](../viewler/View_FaturaDokum.md) | Fatura dökümü/yazdırma ve fatura raporlarının view'ı — başlığı cari il/ilçe, özel kodlar, grup ve KDV oranlarına göre ayrılmış KDV toplamlar |
| ✏️ | 🟦 | [View_FaturaDt](../viewler/View_FaturaDt.md) | FATURADT'nin bütün kolonlarını, işlem kodunun açıklamasıyla (VerimSQL.ISLEMKODU) birlikte döndüren satır listesi view'ı. |
| ✏️ | 🟦 | [View_FaturaDTDokum](../viewler/View_FaturaDTDokum.md) | Fatura satır dökümü/raporlarının view'ı — FATURADT satırlarını fatura başlığı, stok kartı ve özel kod bilgileriyle birleştirir. |
| ✏️ | 🟦 | [View_Muhasebe_Faturadt_Aktar](../viewler/View_Muhasebe_Faturadt_Aktar.md) | Muhasebe fişi satırlarını kaynak fatura satırlarıyla eşleştirir (KDV'siz tutar, KDV oranı, stok kodu/adı, tevkifat kodu, borç/alacak miktarı |
| ✏️ | 🟦 | [View_PERFATURA](../viewler/View_PERFATURA.md) | Periyodik fatura şablonlarını grup ve özel kod adlarıyla birlikte listeler. |

## Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur (11)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_BANKAISLEM](../viewler/View_BANKAISLEM.md) | Banka işlemleri listesi (kart, cari, işlem türü açıklamasıyla). |
| ✏️ | 🟦 | [View_BANKAKART](../viewler/View_BANKAKART.md) | Banka kartları listesi (bakiye ile). |
| ✏️ | 🟦 | [View_BANKAKREDIDT](../viewler/View_BANKAKREDIDT.md) | Banka kredisi taksitleri listesi. |
| ✏️ | 🟦 | [View_CEKBORDRO](../viewler/View_CEKBORDRO.md) | Çek bordroları listesi. |
| ✏️ | 🟦 | [View_CekBordroDT](../viewler/View_CekBordroDT.md) | Bordro satırları listesi. |
| ✏️ | 🟦 | [View_CEKKART](../viewler/View_CEKKART.md) | Çek kartları listesi (durum, devir hesabı). |
| ✏️ | 🟦 | [View_DEKONTISL](../viewler/View_DEKONTISL.md) | Dekont satırları listesi. |
| ✏️ | 🟦 | [View_KasaBakiyeleri](../viewler/View_KasaBakiyeleri.md) | Kasa × döviz bazında toplam giriş (BORC), çıkış (ALACAK) ve bakiye — KASAISLEM'den hesaplanır; KASAKART toplamlarının doğrulama kaynağı. |
| ✏️ | 🟦 | [View_KASAISLEM](../viewler/View_KASAISLEM.md) | Kasa işlemleri listesi. |
| ✏️ | 🟦 | [View_NAKITHAREKET](../viewler/View_NAKITHAREKET.md) | Kasa + banka hareketleri tek listede (Belge_ID, tablo adı, KIMLIK = '3'+ID / … ; plasiyer, şube, faiz günü). Nakit akış raporu kaynağı. |
| ✏️ | 🟦 | [View_POSTAHSIL](../viewler/View_POSTAHSIL.md) | POS tahsilatları ve taksit satırları listesi. |

## Muhasebe / e-Defter / Bilanço (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_BilancoListesi](../viewler/View_BilancoListesi.md) | HESAPPLANI'den bilanço listesi: TABLODURUMU 'B' hesaplarda BORCBAKIYE, 'A' hesaplarda ALACAKBAKIYE (TABLOTUTARI). TABLODURUMU NULL olan hesa |
| ✏️ | 🟦 | [View_GMSS_Aktar](../viewler/View_GMSS_Aktar.md) | Muhasebe fişlerini dış muhasebe programına aktarım biçiminde döner (Türkçe büyük harf kolonlar: FIS_TIPI 1 tahsil / 2 tediye / 3 mahsup, car |
| ✏️ | 🟦 | [View_MUHFISI](../viewler/View_MUHFISI.md) | MUHFISI listesi: işlem kodu açıklaması (VerimSQL.ISLEMKODU), özel kod, kaynak belge türü adı ve 'YYYY-A' dönem metni ile. |

## Pazar Yeri / E-Ticaret Entegrasyonları (31)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_Fiyat_4Web](../viewler/View_Fiyat_4Web.md) | Web için fiyat listesi: FIYAT'ın tamamı UNION cariye özel fiyatlar — ikinci parça birincinin alt kümesi olduğundan UNION onu tekilleştirir;  |
| ✏️ | 🟦 | [View_STOKKART_4Web](../viewler/View_STOKKART_4Web.md) | Web için stok kartı — STOKKART alanları, CEVIRIALAN'dan İngilizce/Almanca ad ve açıklama (yoksa Türkçe), özel kod adları, stok türü (VerimSQ |
| ✏️ | 🟦 | [View_STOKRESIM_4Web](../viewler/View_STOKRESIM_4Web.md) | Web için stok resim listesi (STOKRESIM). |
| ✏️ | 🟧 | [__AKAKCE](../viewler/__AKAKCE.md) | 🟧 Akakçe ürün XML'i: kategori yolu ('A&gt;B&gt;C'), resim URL'si, HTML'i temizlenmiş açıklama, 5 fiyat seviyesi, teslim süresi; stok OZELKOD |
| ✏️ | 🟧 | [__Categories](../viewler/__Categories.md) | 🟧 Eski web sitesi kategori biçiminde STOKKATEGORI + __KATEGORI. |
| ✏️ | 🟧 | [__GETIRCARSI](../viewler/__GETIRCARSI.md) | Getir Çarşı'ya gönderilecek stok/fiyat listesi — Getir ID, NetMiktar (stok), fiyat ve piyasa fiyatı. Fiyat grubu adlarına sabit bağlı ('Geti |
| ✏️ | 🟧 | [__GG](../viewler/__GG.md) | 🟧 GittiGidiyor ürün listesi (fiyat grupları 'GGAliciOder' / 'GGUcretsizKargo'). Platform kapalı. |
| ✏️ | 🟧 | [__HB](../viewler/__HB.md) | 🟧 Hepsiburada ürün listesi: HB fiyat grubu (INNER JOIN — fiyatı olmayan ürün çıkmaz), kategori 1–3, desi, garanti, Mevcut = NetMiktar − MINS |
| ✏️ | 🟧 | [__IDEFIX](../viewler/__IDEFIX.md) | 🟧 idefix ürün listesi (fiyat grubu 'IdefixFiyati', stok NetMiktar). |
| ✏️ | 🟧 | [__MODANISA](../viewler/__MODANISA.md) | 🟧 Modanisa ürün listesi (fiyat grubu 'ModanisaFiyati', STOKNOT açıklaması). |
| ✏️ | 🟧 | [__N11](../viewler/__N11.md) | 🟧 N11 ürün listesi — iki fiyat grubu ('N11AliciOder' alıcı öder kargo, 'N11UcretsizKargo'), stok NetMiktar. |
| ✏️ | 🟧 | [__ProductAlternatives](../viewler/__ProductAlternatives.md) | 🟧 Eski web sitesi biçiminde alternatif ürünler (ALTERNATIFSTOK). |
| ✏️ | 🟧 | [__ProductCategories](../viewler/__ProductCategories.md) | 🟧 Eski web sitesi biçiminde ürün-kategori ilişkisi. |
| ✏️ | 🟧 | [__ProductImages](../viewler/__ProductImages.md) | 🟧 Eski web sitesi biçiminde ürün görselleri (STOKRESIM). |
| ✏️ | 🟧 | [__ProductMarks](../viewler/__ProductMarks.md) | 🟧 Eski web sitesi biçiminde markalar (__MARKA). |
| ✏️ | 🟧 | [__Products](../viewler/__Products.md) | 🟧 Eski web sitesi (Products şeması) biçiminde ürün listesi: WebStokKart_ID, SEO, rozetler, stok (MEVCUT − REZERVMIKAR). KDV kimliği 18→1, 8→ |
| ✏️ | 🟧 | [__ProductSizeOptions](../viewler/__ProductSizeOptions.md) | 🟧 Eski web sitesi biçiminde beden seçenekleri (varyant şablonları). |
| ✏️ | 🟧 | [__ProductSizeOptionsValues](../viewler/__ProductSizeOptionsValues.md) | 🟧 Eski web sitesi biçiminde beden seçenek değerleri. |
| ✏️ | 🟧 | [__ProductSizes](../viewler/__ProductSizes.md) | 🟧 Eski web sitesi biçiminde ürün bedenleri (__BOYUT). |
| ✏️ | 🟧 | [__ProductUnits](../viewler/__ProductUnits.md) | 🟧 Eski web sitesi biçiminde satış birimleri. |
| ✏️ | 🟧 | [__ProductUnits_FytBrmLst](../viewler/__ProductUnits_FytBrmLst.md) | 🟧 Eski web sitesi biçiminde birim listesi (BIRIMTANIM). |
| ✏️ | 🟧 | [__ProductWizardGroups](../viewler/__ProductWizardGroups.md) | 🟧 Eski web sitesi ürün sihirbazı grupları (STOKETIKETSABLON). |
| ✏️ | 🟧 | [__ProductWizardItems](../viewler/__ProductWizardItems.md) | 🟧 Eski web sitesi ürün sihirbazı öğeleri. |
| ✏️ | 🟧 | [__ProductWizardLookups](../viewler/__ProductWizardLookups.md) | 🟧 Eski web sitesi ürün sihirbazı seçenek listeleri. |
| ✏️ | 🟧 | [__ProductWizardValues](../viewler/__ProductWizardValues.md) | 🟧 Eski web sitesi ürün sihirbazı değerleri. |
| ✏️ | 🟧 | [__PZRM](../viewler/__PZRM.md) | 🟧 Pazarama ürün listesi (fiyat grubu 'PazaramaFiyati'; takım ürün stoğu bileşenlerden). |
| ✏️ | 🟧 | [__SEFAMERVE](../viewler/__SEFAMERVE.md) | 🟧 Sefamerve ürün listesi (fiyat grubu 'SefamerveFiyati'). |
| ✏️ | 🟧 | [__TICIMAX](../viewler/__TICIMAX.md) | 🟧 Ticimax'a gönderilecek ürünler (WebteYayinla=1): fiyat 'SatisFiyati1', piyasa fiyatı (yoksa satış+10), Akakçe fiyatı, SEO, rozetler. OZELK |
| ✏️ | 🟧 | [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md) | 🟧 Ticimax varyant listesi (boyut1 × boyut2, varyant barkodu, Ticimax varyant ID'si, stok, piyasa fiyatı). |
| ✏️ | 🟧 | [__TY](../viewler/__TY.md) | 🟧 Trendyol'a gönderilecek ürünler: barcode/productMainId/stockCode = stok ID'si, quantity = NetMiktar − MINSTOK, salePrice = 'TrendyolFiyati |
| ✏️ | 🟧 | [__WOO](../viewler/__WOO.md) | 🟧 WooCommerce ürün listesi (fiyat grubu 'WooFiyati', stok NetMiktar, Woo marka ID'si). |

## Proje (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_BAGLIPROJEDT](../viewler/View_BAGLIPROJEDT.md) | Proje dağılımlarını kaynak belgeyle (fatura, kasa, banka, dekont, çek, cari ekstre) ve işlem kodu açıklamasıyla listeler. |

## Restoran / POS / Yazarkasa (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_RTLSTOKLIST](../viewler/View_RTLSTOKLIST.md) | Perakende POS ekranı için buton grubuna göre stok listesi. |
| ✏️ | 🟧 | [__ViewMASALAR](../viewler/__ViewMASALAR.md) | Masalar + açık adisyon faturası (KAPATMA='-', ACIKLAMA4='AdisyonFisi') + e-belge durumları + son satır zamanı — masa ekranı view'ı. |

## Sevkiyat / Ürün Toplama / Kargo / Rota (8)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_ROTA](../viewler/View_ROTA.md) | Rota listesi. |
| ✏️ | 🟦 | [View_ROTADT](../viewler/View_ROTADT.md) | Rota durakları. |
| ✏️ | 🟦 | [View_ROTADTKA](../viewler/View_ROTADTKA.md) | Rota ziyaretleri. |
| ✏️ | 🟦 | [View_ROTAKART](../viewler/View_ROTAKART.md) | Rota kartları. |
| ✏️ | 🟦 | [View_SEVKIYAT](../viewler/View_SEVKIYAT.md) | Sevkiyat listesi. |
| ✏️ | 🟦 | [View_SEVKIYATDT](../viewler/View_SEVKIYATDT.md) | Sevkiyat satırları. |
| ✏️ | 🟦 | [View_SPSEVKIYATPLANI](../viewler/View_SPSEVKIYATPLANI.md) | Sevkiyat planları. |
| ✏️ | 🟦 | [View_SPSEVKIYATPLANIDT](../viewler/View_SPSEVKIYATPLANIDT.md) | Sevkiyat planı satırları. |

## Sipariş / Teklif / Rezerv (8)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_AlinanSiparisToplamlari](../viewler/View_AlinanSiparisToplamlari.md) | Stok bazında açık alınan sipariş toplamları. |
| ✏️ | 🟦 | [View_KarsilananSiparisToplamlari](../viewler/View_KarsilananSiparisToplamlari.md) | Stok bazında karşılanan sipariş toplamları. |
| ✏️ | 🟦 | [View_SIPARIS](../viewler/View_SIPARIS.md) | Sipariş listesi ekranı — SIPARIS + özel kod, plasiyer, işlem açıklaması. |
| ✏️ | 🟦 | [View_SIPARISDT](../viewler/View_SIPARISDT.md) | Sipariş satırları + işlem açıklaması. |
| ✏️ | 🟦 | [View_Siparis_UretimRecete](../viewler/View_Siparis_UretimRecete.md) | Sipariş satırlarının üretim reçetesi ihtiyaçları (hangi siparişin hangi reçete bileşenlerini gerektirdiği). |
| ✏️ | 🟦 | [View_VerilenSiparisToplamlari](../viewler/View_VerilenSiparisToplamlari.md) | Stok bazında açık verilen sipariş toplamları. |
| ✏️ | 🟧 | [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md) | Takım ürün içeren sipariş satırlarını bileşenleriyle açılmış (düzleştirilmiş) olarak listeler — sevkiyat/üretim için. |
| ✏️ | 🟧 | [__REZERVDURUMLARI](../viewler/__REZERVDURUMLARI.md) | Sipariş satırlarının rezerv durumu (stoktan, üretimden, üretilecek, sevk edilen) özeti. |

## Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_ANIMSAT](../viewler/View_ANIMSAT.md) | ANIMSAT listesi; görev sahibi/ekleyen adlarını VerimSQL.KULLANICI'dan okur. |
| ✏️ | 🟦 | [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md) | TABLODEGKISI + kaydın ilgili adı, tutarı ve işlem tipi (DOSYAADI'na göre CASE ile FATURA, CARIKART, KASAISLEM… alt sorguları). Kayıt başına  |

## Stok Fişi (sayım, fire, üretim, transfer, devir fişleri) (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_STOKFISI](../viewler/View_STOKFISI.md) | Stok fişi listesi — STOKFISI + özel kod, işlem açıklaması, üretim. |
| ✏️ | 🟦 | [View_STOKFISIDT](../viewler/View_STOKFISIDT.md) | Stok fişi satırları. |

## Stok Kartı / Varyant / Barkod / Fiyat / Kategori (26)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [Perkon_FiyatGor](../viewler/Perkon_FiyatGor.md) | Perkon fiyat gör cihazı/terminali için barkod → ürün adı ve satış fiyatı listesi (sadece V21). |
| ✏️ | 🟦 | [Perkon_FiyatGor2](../viewler/Perkon_FiyatGor2.md) | Perkon fiyat gör listesinin ikinci sürümü (sadece V21). |
| ✏️ | 🟦 | [View_BARKOD](../viewler/View_BARKOD.md) | Barkod listesi — barkod + stok kodu/adı + barkod grubu adı. |
| ✏️ | 🟦 | [View_BasitFiyatliAltStokluStokListesi](../viewler/View_BasitFiyatliAltStokluStokListesi.md) | Varyant mevcutları ve fiyatlarıyla sade stok listesi (web/mobil için; V1, V2 ve sonrası). |
| ✏️ | 🟦 | [View_BasitFiyatliStokListesi](../viewler/View_BasitFiyatliStokListesi.md) | Fiyatlarıyla sade stok listesi (web/mobil için; V1, V2 ve sonrası). |
| ✏️ | 🟦 | [View_BIRIMCARPANLISTESI](../viewler/View_BIRIMCARPANLISTESI.md) | Her stoğun kullanabileceği birimler ve çarpanları (STOKKART × BIRIMTANIMDT). |
| ✏️ | 🟦 | [View_FIYAT](../viewler/View_FIYAT.md) | Fiyat listesi ekranı — FIYAT + stok, cari, fiyat grubu ve özel kod adları. |
| ✏️ | 🟦 | [View_FIYATBAG](../viewler/View_FIYATBAG.md) | Fiyat bağlantıları (anlaşmalar) listesi ve gerçekleşen toplamları. |
| ✏️ | 🟦 | [View_FiyatBagla](../viewler/View_FiyatBagla.md) | Fiyat bağlantısı satırları — stok, grup ve gerçekleşen toplamlarla. |
| ✏️ | 🟦 | [View_FiyatBaglantisi](../viewler/View_FiyatBaglantisi.md) | Fiyat bağlantısı satırları + başlık bilgileri. |
| ✏️ | 🟦 | [View_FiyatBagToplam](../viewler/View_FiyatBagToplam.md) | Fiyat bağlantısı satırı bazında gerçekleşen giren/çıkan miktar ve tutarlar. |
| ✏️ | 🟦 | [View_FiyatBagTopOzet](../viewler/View_FiyatBagTopOzet.md) | Fiyat bağlantısı bazında gerçekleşen alış/satış miktar ve tutar özeti (FATURADT'den). |
| ✏️ | 🟦 | [View_SonAlisFiyatlari](../viewler/View_SonAlisFiyatlari.md) | Her stoğun son alış fiyatı ve tarihi (FATURADT FT_Alis). |
| ✏️ | 🟦 | [View_StokBakim](../viewler/View_StokBakim.md) | Stok bakım ekranı — kart toplamları ile hareketlerden hesaplanan toplamları yan yana gösterir (tutarsızlık tespiti). |
| ✏️ | 🟦 | [View_STOKBIRIMLERI](../viewler/View_STOKBIRIMLERI.md) | Stok birimleri (çarpan istisnaları BIRIMCARPAN dahil) — satış/fatura ekranında birim seçimi için. |
| ✏️ | 🟦 | [View_StokDevir](../viewler/View_StokDevir.md) | Depo × lokasyon × stok bazında giren/çıkan toplamları (dönem devri için). |
| ✏️ | 🟦 | [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md) | Tüm stok hareketleri — fatura/irsaliye satırları (FATURADT) ile stok fişi satırları (STOKFISIDT) birleşik; cari, plasiyer, özel kod ve işlem |
| ✏️ | 🟦 | [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md) | Stok hareketlerinin hafif sürümü (FATURADT ∪ STOKFISIDT; stok, depo, işlem kodu, giren/çıkan). |
| ✏️ | 🟦 | [View_STOKKART](../viewler/View_STOKKART.md) | Stok kartı listesi ekranı — STOKKART + kategori, grup, özel kod, marka adları, ana barkod ve fiyat. |
| ✏️ | 🟦 | [View_StokKategorisi](../viewler/View_StokKategorisi.md) | Her stoğun 5 seviyeye kadar kategori yolu ('Ana.Alt.AltAlt'). |
| ✏️ | 🟦 | [View_STOKLIST](../viewler/View_STOKLIST.md) | Sade stok listesi (kod, ad, barkod, mevcut, ortalama maliyet, rezerv, net miktar, grup adları). |
| ✏️ | 🟦 | [View_STOKOZELLIST](../viewler/View_STOKOZELLIST.md) | Stoğun tüm OZELLIST bağlantılarının (özel kod 1–5, marka, grup) adları. |
| ✏️ | 🟦 | [View_STOKOZET](../viewler/View_STOKOZET.md) | Depo bazında stok hareket özeti (FATURADT ∪ STOKFISIDT; stok, depo, giren, çıkan). |
| ✏️ | 🟦 | [View_StokToplamlari](../viewler/View_StokToplamlari.md) | Stok bazında toplam giren/çıkan (depo transferleri hariç). |
| ✏️ | 🟦 | [View_TedarikciStoklar](../viewler/View_TedarikciStoklar.md) | Tedarikçiden (XML/dış kaynak) gelen ürünler ve resim sayıları (GELENSTOK, GELENRESIM). |
| ✏️ | 🟦 | [View_TumHareketler](../viewler/View_TumHareketler.md) | Tüm cari hareketleri (CARIEXTR benzeri, fatura/kasa/banka/dekont/çek birleşik) — genel hareket raporu. |

## Yemek Platformları (Yemeksepeti, Trendyol Yemek, Getir) (5)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__GETIR](../viewler/__GETIR.md) | Eşleştirme ekranı — tüm stoklar ve varsa Getir Yemek ürünü (ID, ad, açıklama, onay, fiyat). |
| ✏️ | 🟧 | [__GETIRALTOZELLIK](../viewler/__GETIRALTOZELLIK.md) | Eşleştirme ekranı — ürün opsiyonları ve varsa Getir option ID'si. |
| ✏️ | 🟧 | [__TYYEMEK](../viewler/__TYYEMEK.md) | Eşleştirme ekranı — tüm stoklar ve varsa Trendyol Yemek ürün/restoran ID'si. |
| ✏️ | 🟧 | [__View_YEMEKSEPETISTOKKART](../viewler/__View_YEMEKSEPETISTOKKART.md) | Eşleştirme ekranı — tüm stoklar ve varsa Yemeksepeti ürün ID'si. |
| ✏️ | 🟧 | [__YEMEKSEPETIOZELLIKALTOZELLIK](../viewler/__YEMEKSEPETIOZELLIKALTOZELLIK.md) | Eşleştirme ekranı — ürün opsiyonları (__STOKFATURASABLONU + seçenek adı) ve varsa Yemeksepeti option ID'si. |

## Üretim / Reçete / Fason / Kalite (6)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_URETIM](../viewler/View_URETIM.md) | Çekirdek URETIM listesi (özel kod, sipariş, bant). Çekirdek tablo boş olduğu için boş döner. |
| ✏️ | 🟦 | [View_URETIMASAMAOZET](../viewler/View_URETIMASAMAOZET.md) | Çekirdek aşama özeti (boş tablolardan). |
| ✏️ | 🟦 | [View_URETIMPLAN](../viewler/View_URETIMPLAN.md) | Çekirdek üretim planı listesi (boş). |
| ✏️ | 🟦 | [View_URETIMRCT](../viewler/View_URETIMRCT.md) | Çekirdek reçete listesi. |
| ✏️ | 🟦 | [View_URETIMSURECIDT](../viewler/View_URETIMSURECIDT.md) | Çekirdek süreç aşamaları listesi (boş). |
| ✏️ | 🟦 | [View_URETIMSURELERI](../viewler/View_URETIMSURELERI.md) | Çekirdek aşama süreleri (boş). |

## İrsaliye (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_IRSALIYE](../viewler/View_IRSALIYE.md) | İrsaliye listesi ekranı — IRSALIYE + özel kod, plasiyer, işlem açıklaması, kalite kontrol. |
