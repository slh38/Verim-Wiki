# Modül: VerimSQL (Sistem)

!!! info "Modül özeti"
    Bütün firma veritabanlarının ortak sistem veritabanı: firmalar (**firma = şirket × mali yıl = ayrı `Verim_<Firma_ID>` veritabanı; aynı yılda birden çok firma olabilir**), kullanıcılar, yetkiler (firma, depo, şube, ekran), belge serileri, işlem kodu sözlüğü (`ISLEMKODU`, firma DB'lerinden çapraz okunur), arayüz çevirileri, rapor ve döküm tasarımları, muhasebe şablonları. **Kullanıcı ve entegrasyon parolaları açık metin.** 🟧 GeraPOS girişi ve şube aktarımı prosedürleri.
    Ayrıntı: **[Sistem veritabanı: firma, kullanıcı, yetki](../../../akislar/verimsql.md)**.


## Tablolar (100)

| | Köken | Ad | Özet | SQL·tipis | SQL·test |
|---|---|---|---|---:|---:|
| ✏️ | 🟦 | [ADRESLER](../tablolar/ADRESLER.md) | Genel adres defteri (ad, şirket, telefon, e-posta). Boş. | 0 | 0 |
| ✏️ | 🟦 | [AKTARIM](../tablolar/AKTARIM.md) | Eski (DOS dönemi) Verim dosyalarından aktarım için alan düzeni: dosya adı (STOKKART, CARIKART, DEKNTISL, KASAISL…), alan, uzunluk, ondalık.  | 147 | 0 |
| ✏️ | 🟦 | [AKTARIM2](../tablolar/AKTARIM2.md) | AKTARIM'ın ikinci sürümü (151 satır, aynı yapı). | 151 | 0 |
| ✏️ | 🟦 | [ALANADI](../tablolar/ALANADI.md) | Kolon adı → ekran başlığı çevirisi (Türkçe, İngilizce, Kürtçe…). 1.591 satır; masaüstü arayüz için. | 1.591 | 1.591 |
| ✏️ | 🟦 | [ALTTOPLA](../tablolar/ALTTOPLA.md) | Listelerde alt toplam alınacak alanlar (tablo, alan, SUM/COUNT). Yerel 31, test 2. | 31 | 2 |
| ✏️ | 🟦 | [ALTTOPLA2](../tablolar/ALTTOPLA2.md) | Hareket listeleri için alt toplam alanları (FATURADT, CARIEXTR, KASAISLEM…). Yalnız yerelde (22). | 22 | 0 |
| ✏️ | 🟦 | [ANIMSAT](../tablolar/ANIMSAT.md) | Hatırlatma/görev tablosunun sistem kopyası (firma DB'deki ANIMSAT ile aynı yapı). Boş. | 0 | 0 |
| ✏️ | 🟦 | [A_ODEME](../tablolar/A_ODEME.md) | El terminali/hızlı satış ara tablosu: ödemeler (Pos Tahsilat, Tahsilat). Yerelde 4 deneme kaydı. | 4 | 0 |
| ✏️ | 🟦 | [A_SATIS](../tablolar/A_SATIS.md) | El terminali/hızlı satış ara tablosu (barkod, miktar, fiyat, plasiyer, fiş no). Boş. | 0 | 0 |
| ✏️ | 🟦 | [BASLIK](../tablolar/BASLIK.md) | Masaüstü uygulamanın (Delphi + DevExpress) form bileşen başlıkları ve çevirileri: FormAdi, ComponentAdi, ComponentTipi (TLabel, TdxBarButton | 3.898 | 3.898 |
| ✏️ | 🟦 | [BELGESERISI](../tablolar/BELGESERISI.md) | Belge seri numarası tanımı: firma × kullanıcı × işlem kodu başına bir seri öneki (SeriTipi, ör. 'FTS000002/'). Belge no bunun sonuna sayaç e | 11.355 | 2.671 |
| ✏️ | 🟦 | [BILANCOSABLON](../tablolar/BILANCOSABLON.md) | Bilanço şablonu: aktif ve pasif satırları, açıklama, işaret (+/−) ve satıra giren hesap kodu listeleri (HesapAA/AE/PA/PE, tırnaklı virgüllü  | 119 | 119 |
| ✏️ | 🟦 | [BIRIMLER](../tablolar/BIRIMLER.md) | Birim seçim listesi (Metre, Adet). 2 satır; asıl birimler firma DB'de. | 2 | 2 |
| ✏️ | 🟦 | [BOSOLAMAZ](../tablolar/BOSOLAMAZ.md) | Firma/kullanıcı bazında zorunlu alan tanımları (tablo, alan, büyük/küçük harf tipi). Boş. | 0 | 0 |
| ✏️ | 🟦 | [BUGUN](../tablolar/BUGUN.md) | Açılış ekranındaki 'Bugün' panosu kalemleri: grup (Stok, Kasa, Web, Faturalar…), açıklama ('Eksi olan stoklar', 'En çok satılanlar'), sayaç/ | 13 | 13 |
| ✏️ | 🟦 | [CEVIRI](../tablolar/CEVIRI.md) | Menü ve modül adı çevirileri (169 satır). | 169 | 169 |
| ✏️ | 🟦 | [CHARLIST](../tablolar/CHARLIST.md) | Kullanıcı tanımlı grafik/sorgu listesi (yalnız testte, 6). | 0 | 6 |
| ✏️ | 🟦 | [CHARSERI](../tablolar/CHARSERI.md) | CHARLIST grafiklerinin seri SQL'leri ve tarih alanı (yalnız testte, 6). | 0 | 6 |
| ✏️ | 🟦 | [DataDiff](../tablolar/DataDiff.md) | Veri karşılaştırma aracı için tablo adı listesi. Boş. | 0 | 0 |
| ✏️ | 🟦 | [DataDiff3](../tablolar/DataDiff3.md) | DataDiff'in kopyası. Boş. | 0 | 0 |
| ✏️ | 🟦 | [DEPARTMAN](../tablolar/DEPARTMAN.md) | Terazi/yazar kasa departman tanımı (SÜT, ET, TEMİZLİK; tartılı/tartısız, KDV). Yalnız yerelde (12). | 12 | 0 |
| ✏️ | 🟦 | [DEPOYETKISI](../tablolar/DEPOYETKISI.md) | Kullanıcı × firma × depo erişim yetkisi. Yerel 319, test 81. | 319 | 81 |
| ✏️ | 🟦 | [DIL](../tablolar/DIL.md) | Arayüz dilleri (Türkçe, İngilizce, Almanca, Flemenkçe, Kürtçe). | 5 | 5 |
| ✏️ | 🟦 | [DISPLAYFORMAT](../tablolar/DISPLAYFORMAT.md) | Tablo × alan sayı gösterim biçimi ('#,##.00'). Yerel 10, test 73. | 10 | 73 |
| ✏️ | 🟦 | [DISPLAYLABEL](../tablolar/DISPLAYLABEL.md) | Alan başlığı özelleştirme. Boş. | 0 | 0 |
| ✏️ | 🟦 | [DOKUMTSR](../tablolar/DOKUMTSR.md) | Döküm (yazdırma) tasarımları: FastReport dosyası (.frx), açıklama, hangi belge türü (TABLOADI: FT_Satis, J_FT_Satis, J_GeraPOS_Ozel, S_BARKO | 168 | 179 |
| ✏️ | 🟦 | [DOVIZLER](../tablolar/DOVIZLER.md) | Döviz listesi (simge, kuruş adı, açıklama). 162 satır; içinde 'aaa' deneme kaydı ve eski YTL var. KULLAN yalnız 1 satırda işaretli. | 162 | 162 |
| ✏️ | 🟦 | [DOVIZLER2](../tablolar/DOVIZLER2.md) | ISO 4217 döviz listesi şablonu. Boş. | 0 | 0 |
| ✏️ | 🟦 | [EFATURABIRIM](../tablolar/EFATURABIRIM.md) | Birim adı → e-Fatura (UN/ECE Rec 20) birim kodu sözlüğü (102 kayıt; C62 adet, KGM kg, MTR metre…). | 102 | 102 |
| ✏️ | 🟦 | [EFaturaMukList](../tablolar/EFaturaMukList.md) | e-Fatura mükellef listesi önbelleği (ünvan, VKN, posta kutusu alias'ı, alias türü ve tarihleri) — GİB kullanıcı listesinden çekilir. Boş. | 0 | 0 |
| ✏️ | 🟦 | [EFATURAOTVTIPI](../tablolar/EFATURAOTVTIPI.md) | ÖTV tipleri ve GİB ÖTV kodları (7 kayıt). | 7 | 7 |
| ✏️ | 🟦 | [ETicaretEntegrasyon](../tablolar/ETicaretEntegrasyon.md) | Firma başına e-ticaret satıcı ID'si ve API anahtar/gizli anahtarı (kimlik bilgisi). Boş. | 0 | 0 |
| ✏️ | 🟦 | [ETicaretVersiyon](../tablolar/ETicaretVersiyon.md) | Firma başına e-ticaret entegrasyon sürümü. Boş. | 0 | 0 |
| ✏️ | 🟦 | [ETIKET](../tablolar/ETIKET.md) | Lisans paketleri: paket kodu (MDL: DEMO, BASICFULLL, BASICPROTK…), etiket ('Verim Full', 'Pro + Taksit', 'Pro + Üretim') ve 41 sayısal kod ( | 72 | 73 |
| ✏️ | 🟦 | [FILTREYETKI](../tablolar/FILTREYETKI.md) | Kullanıcı bazında liste filtresi: tablo/view, SQL filtre ifadesi ((OzelKod_FID='…'), (SUBESI='SANAL POS')), tür ('Varsayilan' ya da 'Yetki'  | 32 | 2 |
| ✏️ | 🟦 | [FIRMA](../tablolar/FIRMA.md) | Firma kartı: şirket × mali yıl. Her satır bir firma veritabanıdır (Verim_&lt;Firma_ID&gt;). Her yeni yıl yeni bir ID ile açılıyor; aynı yıl  | 17 | 8 |
| ✏️ | 🟦 | [FIRMAYETKISI](../tablolar/FIRMAYETKISI.md) | Kullanıcı × firma erişim yetkisi (Yetkisi bit). Girişte kullanıcının ilk yetkili firması buradan seçilir. Yerel 167, test 57. | 167 | 57 |
| ✏️ | 🟦 | [FORMBOYUTU](../tablolar/FORMBOYUTU.md) | Kullanıcı başına form genişlik/yüksekliği (arayüz tercihi). | 37 | 13 |
| ✏️ | 🟦 | [FTPUSER](../tablolar/FTPUSER.md) | FTP yükleme kullanıcısı (kullanıcı adı, parola, ekstre/sipariş/yedek yükleme aralığı). Boş. | 0 | 0 |
| ✏️ | 🟦 | [GELIRTABLOSU](../tablolar/GELIRTABLOSU.md) | Gelir tablosu şablonu: satır, hesap kodu, bağlı hesaplar ve fark hesapları listesi (tırnaklı virgüllü). 53 satır. | 53 | 53 |
| ✏️ | 🟦 | [GRIDBOY](../tablolar/GRIDBOY.md) | Kullanıcı başına modül ekranı bölücü yüksekliği (arayüz tercihi). | 69 | 24 |
| ✏️ | 🟦 | [GRIDSEC](../tablolar/GRIDSEC.md) | Izgara görünüm ayarları (çizgi, satır yüksekliği, yazı tipi). | 2 | 1 |
| ✏️ | 🟦 | [GRUPADI](../tablolar/GRUPADI.md) | Kullanıcı grubu adları. Boş. | 0 | 0 |
| ✏️ | 🟦 | [G_ODEME](../tablolar/G_ODEME.md) | A_ODEME ile aynı yapı (el terminali/hızlı satış ödemeleri ara tablosu). Yerelde 2 deneme kaydı. | 2 | 0 |
| ✏️ | 🟦 | [G_SATIS](../tablolar/G_SATIS.md) | A_SATIS ile aynı yapı (hızlı satış satırları ara tablosu). Yerelde 3 deneme kaydı (ürün adları 'Delphi', 'C Sharp', 'Elma'). | 3 | 0 |
| ✏️ | 🟦 | [HESAPPLANISABLON](../tablolar/HESAPPLANISABLON.md) | Yeni firmaya kopyalanan standart Tekdüzen hesap planı (308 ana hesap, TABLODURUMU A/B dolu). Firma DB'deki HESAPPLANI bundan oluşturulur. | 308 | 308 |
| ✏️ | 🟦 | [Ih_EsyaGonderimSekli](../tablolar/Ih_EsyaGonderimSekli.md) | İhracat e-faturası — eşya gönderim şekli (taşıma modu) kodları. | 10 | 10 |
| ✏️ | 🟦 | [Ih_KapKodu](../tablolar/Ih_KapKodu.md) | İhracat e-faturası — kap/paket cinsi kodları (378 kayıt). | 378 | 378 |
| ✏️ | 🟦 | [Ih_OdemeKanali](../tablolar/Ih_OdemeKanali.md) | İhracat e-faturası — ödeme kanalı kodları. | 16 | 16 |
| ✏️ | 🟦 | [Ih_OdemeSekli](../tablolar/Ih_OdemeSekli.md) | İhracat e-faturası — ödeme şekli kodları. | 7 | 7 |
| ✏️ | 🟦 | [Ih_TeslimSarti](../tablolar/Ih_TeslimSarti.md) | İhracat e-faturası — teslim şartı (Incoterms — EXW, FOB, CIF…) kodları. | 13 | 13 |
| ✏️ | 🟦 | [Ih_UlkeKodu](../tablolar/Ih_UlkeKodu.md) | İhracat e-faturası — ülke kodları (257 kayıt; ad, no, ISO kod, İngilizce ad). | 257 | 257 |
| ✏️ | 🟦 | [ILCELERLIST](../tablolar/ILCELERLIST.md) | İlçe listesi. Boş. | 0 | 0 |
| ✏️ | 🟦 | [ILLERLIST](../tablolar/ILLERLIST.md) | İl listesi. Boş. | 0 | 0 |
| ✏️ | 🟦 | [ISLEMKODU](../tablolar/ISLEMKODU.md) | İşlem kodu sözlüğü (200 kod): her belge türünün kodu (FT_Satis, KS_Tahsil, CK_CekGiris, MH_MahsupFisi…), Türkçe açıklaması ve grubu. Firma v | 200 | 200 |
| ✏️ | 🟦 | [KANTAR](../tablolar/KANTAR.md) | Kantar tartım kaydı (plaka, dorse, 1. ve 2. tartım, net ağırlık, randıman, cari, stok, irsaliye). Boş (mezbaha/hububat için tasarlanmış). | 0 | 0 |
| ✏️ | 🟦 | [KDVTANIM](../tablolar/KDVTANIM.md) | KDV oran tanımları. | 8 | 8 |
| ✏️ | 🟦 | [KISMIISTISNAKODU](../tablolar/KISMIISTISNAKODU.md) | GİB kısmi KDV istisna kodları (kod, ad; 40 kayıt). | 40 | 40 |
| ✏️ | 🟦 | [KOSULLUBICIM](../tablolar/KOSULLUBICIM.md) | Listelerde koşullu renklendirme (liste, alan, koşul, değer, renk). Yalnız yerelde (24). | 24 | 0 |
| ✏️ | 🟦 | [KULLANICI](../tablolar/KULLANICI.md) | Program kullanıcıları (tüm firmalar için ortak). Parola açık metin, en çok 10 karakter. GeraPOS/GeraPOSWeb girişi kullanıcı adı olmadan yaln | 13 | 16 |
| ✏️ | 🟦 | [KULLANICIGRUBU](../tablolar/KULLANICIGRUBU.md) | Kullanıcı ↔ grup ilişkisi. Boş. | 0 | 0 |
| ✏️ | 🟦 | [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md) | Kullanıcı × firma varsayılanları: kasa, depo, plasiyer, şube, perakende cari, yazıcı, fatura yazdırma. Girişte (__ParoladanFirmaVeKullaniciI | 99 | 26 |
| ✏️ | 🟦 | [KULLANICIYETKI](../tablolar/KULLANICIYETKI.md) | Kullanıcı × firma × yetki satırı (YETKISABLONU'ndaki her yetki için bir satır, Yetki bit). Yerel 78.767, test 28.246 satır. Yeni yetkiler şa | 78.767 | 28.246 |
| ✏️ | 🟦 | [KULLANICIZAMANI](../tablolar/KULLANICIZAMANI.md) | Kullanıcı oturum süresi kaydı (bilgisayar adı, başlama/bitiş, çalışma süresi). Yerel VerimSQL'de 🟧 __ZAMANINSERT / __ZAMANUPDATE INSTEAD OF  | 3 | 32 |
| ✏️ | 🟦 | [KULLANICIZAMANI2](../tablolar/KULLANICIZAMANI2.md) | KULLANICIZAMANI'nın eski kopyası (yerelde 13 oturum kaydı). | 13 | 0 |
| ✏️ | 🟦 | [MESAJBOX](../tablolar/MESAJBOX.md) | Uygulama mesaj metinleri ve çevirileri (822 satır). | 822 | 810 |
| ✏️ | 🟦 | [MRKZKURU](../tablolar/MRKZKURU.md) | Merkez Bankası kurları (12 döviz, alış/satış metin olarak). Eski ve güncellenmeyen değerler; güncel kurlar firma DB'deki KURTBL'de. | 12 | 12 |
| ✏️ | 🟦 | [MUHBAGGRUBU](../tablolar/MUHBAGGRUBU.md) | Muhasebe bağlantı grupları (KesilenCekler, BagKur, Stopaj…) — firma DB'deki MUHBAGLANTISI kurallarının şablonu. 96 satır. | 96 | 95 |
| ✏️ | 🟦 | [MUHRAPORU](../tablolar/MUHRAPORU.md) | Muhasebe raporu ara tablosu (belge adı, seri no, tarih). Boş. | 0 | 0 |
| ✏️ | 🟦 | [MUHSABLON](../tablolar/MUHSABLON.md) | Muhasebe şablonu: kart türü (Stok, Banka) başına hesap adları ve indeks. 33 satır. | 33 | 33 |
| ✏️ | 🟦 | [MUSTERI](../tablolar/MUSTERI.md) | Lisans müşterisi kaydı (paket, kullanıcı sayısı, destek/yedekleme üyelik tarihi, iletişim, sürüm). Yalnız testte, boş. | – | 0 |
| ✏️ | 🟦 | [object_name](../tablolar/object_name.md) | ViewProcGuncel ile aynı yapı (nesne tanımı, güncelleme tipi, öncelik). Yalnız testte, boş. | – | 0 |
| ✏️ | 🟦 | [OTVISTISNAKODU](../tablolar/OTVISTISNAKODU.md) | GİB ÖTV istisna kodları (9 kayıt). | 9 | 9 |
| ✏️ | 🟦 | [OZELMATRAHKODU](../tablolar/OZELMATRAHKODU.md) | GİB özel matrah kodları. Boş. | 11 | 0 |
| ✏️ | 🟦 | [RAPORDEGISKENDEGER](../tablolar/RAPORDEGISKENDEGER.md) | Rapor değişkeni kayıtlı değerleri. Yalnız testte, boş. | – | 0 |
| ✏️ | 🟦 | [RAPORLAR](../tablolar/RAPORLAR.md) | Kullanıcı tanımlı SQL raporları (ad, SQL metni RAPORA/RAPORB, grup): 'Çiftlemiş barkodlar', 'Bu yıl hareket görmeyenler', 'İşi biten cari gü | 7 | 16 |
| ✏️ | 🟦 | [RAPORMENU](../tablolar/RAPORMENU.md) | Hazır rapor menüsü: grup (Stok, Cari, Muhasebe, Fatura…), rapor adı, FastReport dosyası (.fr3). 150 satır. | 150 | 149 |
| ✏️ | 🟦 | [RAPORYETKI](../tablolar/RAPORYETKI.md) | Kullanıcı × rapor yetkisi. Boş. | 0 | 0 |
| ✏️ | 🟦 | [RPRDEGISKENI](../tablolar/RPRDEGISKENI.md) | RAPORLAR'ın parametreleri (tanım, tip Tarih/Metin, hazır değer '=Bugün'). | 22 | 19 |
| ✏️ | 🟦 | [RTBASLIK](../tablolar/RTBASLIK.md) | BASLIK'ın başka sürüm/yerleşim için kopyası (yalnız yerelde, 1.736). | 1.736 | 0 |
| ✏️ | 🟦 | [RTLGRUP](../tablolar/RTLGRUP.md) | Ekran düzeni grubu (GENEL, 8×2). Yalnız yerelde. | 1 | 0 |
| ✏️ | 🟦 | [STRBRLT](../tablolar/STRBRLT.md) | Barkod/terazi okuma ara tablosu. Boş. | 0 | 0 |
| ✏️ | 🟦 | [SUBEYETKI](../tablolar/SUBEYETKI.md) | Kullanıcı × firma × şube erişim yetkisi. Yerel 849, test 5. | 849 | 5 |
| ✏️ | 🟦 | [SUZPLAN](../tablolar/SUZPLAN.md) | Kayıtlı süzgeç (filtre) planları: liste grubu, en çok 4 koşul (alan S1-4, işleç 'eşit/büyük/ile başlar', değer, ve/veya). Ör. 'e-Fatura yoll | 44 | 61 |
| ✏️ | 🟦 | [TAMISTISNAKODU](../tablolar/TAMISTISNAKODU.md) | GİB tam KDV istisna kodları (kod, ad; 44 kayıt) — ISTISNA tipi e-faturada kullanılır. | 44 | 44 |
| ✏️ | 🟦 | [TEMARENGI](../tablolar/TEMARENGI.md) | Arayüz bileşen renkleri (Edit, DBGrid, ToolBar; Delphi renk kodu). | 3 | 3 |
| ✏️ | 🟦 | [TERCIHLER](../tablolar/TERCIHLER.md) | Kullanıcı tercih bayrakları (yerelde 1 satır, FaturaStokSeviye). | 1 | 0 |
| ✏️ | 🟦 | [TESVIKHARCAMATIPI](../tablolar/TESVIKHARCAMATIPI.md) | Yatırım teşvik harcama tipi kodları (4 kayıt). | 4 | 4 |
| ✏️ | 🟦 | [TEVKIFATKODU](../tablolar/TEVKIFATKODU.md) | GİB KDV tevkifat kodları, oranları ve pay/payda (32 kayıt) — FATURA.TevkifatKodu, Tevk_Payi/Paydasi bunlardan gelir. | 32 | 32 |
| ✏️ | 🟦 | [TOPLAM](../tablolar/TOPLAM.md) | Eski toplam/sayaç tablosu (firma, tür, no). Boş. | 0 | 0 |
| ✏️ | 🟦 | [ULKELIST](../tablolar/ULKELIST.md) | Ülke listesi. Boş. | 0 | 0 |
| ✏️ | 🟦 | [USERS](../tablolar/USERS.md) | Eski (DOS dönemi) kullanıcı ve modül yetki tablosu (kullanıcı adı, parola alanları, modül bayrakları). Boş. | 0 | 0 |
| ✏️ | 🟦 | [VERGIKODU](../tablolar/VERGIKODU.md) | GİB vergi türü kodları (ör. 0003 gelir vergisi stopajı, 0061 KKDF, 0071/0073/0074 ÖTV listeleri; kısaltma, KDV'ye etkisi, toplamdan düşülür  | 26 | 26 |
| ✏️ | 🟦 | [ViewProcGuncel](../tablolar/ViewProcGuncel.md) | Sürüm güncellemesinde çalıştırılacak view/prosedür tanımları (definition, tür, öncelik). Yalnız testte, boş. | – | 0 |
| ✏️ | 🟦 | [YETKI](../tablolar/YETKI.md) | Eski yetki tablosu: modül başına üç bayrak (KASAKART, KASAKART1, KASAKART2… muhtemelen görme/ekleme/silme). Yerelde 2 satır; yerini KULLANIC | 2 | 0 |
| ✏️ | 🟦 | [YETKISABLONU](../tablolar/YETKISABLONU.md) | Yetki ağacının şablonu: YetkiSirasi ('96.13.07'), kod, grup, ekrandaki işlem (Silme, Değiştirme, Ekleme, İzleme, OnayKaldir). Yerel 730, tes | 730 | 906 |
| ✏️ | 🟧 | [__ASAMAYETKI](../tablolar/__ASAMAYETKI.md) | 🟧 Kullanıcı × firma × aşama yetkisi (sipariş/üretim aşamaları). Yalnız testte (17). | 0 | 17 |
| ✏️ | 🟧 | [__BELGESERISISABLON](../tablolar/__BELGESERISISABLON.md) | 🟧 __GeraBelgeSerisiOlustur'un seri açacağı 121 grup × işlem kodu listesi. | 121 | 121 |
| ✏️ | 🟧 | [__SUBEBILGI](../tablolar/__SUBEBILGI.md) | 🟧 Şube aktarım kuyruğu: şube, tablo adı, merkez/şube kayıt ID'si, işlem kodu, durum (0 = aktarılmadı). Boş. | 0 | – |
| ✏️ | 🟧 | [__SUBELER](../tablolar/__SUBELER.md) | 🟧 Şube tanımı (IP, port, SQL kullanıcı/parola, merkez mi) — merkez ↔ şube veri aktarımı için tasarlanmış. Yeni şube eklenince __SubeAfterIns | 0 | – |

## View'lar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_ISTISNAKODLARI](../viewler/View_ISTISNAKODLARI.md) | Tam istisna, kısmi istisna ve ÖTV istisna kodlarını tek listede birleştirir (kod, ad, 'kod - ad', tip). |

## Stored Procedure'ler (7)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$YetkiGuncelle](../prosedurler/SP$YetkiGuncelle.md) | YETKISABLONU'ndaki her yetkiyi, yetkisi olan her kullanıcı × firmaya eksikse 'True' (izinli) olarak ekler. Üç iç içe imleç; yeni yetkiler he |
| ✏️ | 🟧 | [__COKLAMISYETKITEMIZLE](../prosedurler/__COKLAMISYETKITEMIZLE.md) | 🟧 Bir firmada her kullanıcının çift yetki satırlarını siler; her çalıştırmada grup başına yalnız bir kopya (en büyük ID) silinir. |
| ✏️ | 🟧 | [__GeraBelgeSerisiOlustur](../prosedurler/__GeraBelgeSerisiOlustur.md) | 🟧 Kullanıcı × firma için __BELGESERISISABLON'daki her türe BELGESERISI yoksa açar; seri = işlem kodunun büyük harfleri + sıfır dolgu + '/' ( |
| ✏️ | 🟧 | [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md) | 🟧 Hepsiburada toplu ürün Excel'i satırı (stok adı, barkod, marka, desi, KDV, garanti, 5 resim URL'si; varyantlıysa boyut). STOKKART/BARKOD g |
| ✏️ | 🟧 | [__KullaniciYetkileriniDuzenle](../prosedurler/__KullaniciYetkileriniDuzenle.md) | 🟧 Tek kullanıcı × firma için eksik yetkileri şablondan Yetki = 1 ile ekler (SP$YetkiGuncelle'nin hedefli hâli). |
| ✏️ | 🟧 | [__ParoladanFirmaVeKullaniciIDGetir](../prosedurler/__ParoladanFirmaVeKullaniciIDGetir.md) | 🟧 GeraPOS girişi: parola ile kullanıcıyı bulup ilk yetkili firmasını ve varsayılanlarını döner; @HangiBolum ile tema/perakende cari okur ya  |
| ✏️ | 🟧 | [__YeniSubeAktarimOlustur](../prosedurler/__YeniSubeAktarimOlustur.md) | 🟧 İlk şubenin __SUBEBILGI satırlarını yeni şube için Durumu = 0 olarak kopyalar. |

## Trigger'lar (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__SubeAfterInsert](../triggerlar/__SubeAfterInsert.md) | 🟧 __SUBELER'e şube eklenince __YeniSubeAktarimOlustur'u çağırır (tek satır varsayar). |
| ✏️ | 🟧 | [__ZAMANINSERT](../triggerlar/__ZAMANINSERT.md) | 🟧 KULLANICIZAMANI INSTEAD OF INSERT: eklemeyi yutar (yerine etkisiz bir UPDATE çalışır). Oturum süresi kaydını kapatıyor. |
| ✏️ | 🟧 | [__ZAMANUPDATE](../triggerlar/__ZAMANUPDATE.md) | 🟧 KULLANICIZAMANI INSTEAD OF UPDATE: güncellemeyi yutar. |

## Fonksiyonlar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__BuyukHarfler](../fonksiyonlar/__BuyukHarfler.md) | 🟧 Metindeki yalnız A-Z büyük harflerini döner ('MH_TahsilFisi' → 'MHTF'); Türkçe harfleri (Ç, Ş, İ…) atar. master..spt_values ile özyineleme |
