# Tablolar — Firma Veritabanı (Verim_N)

Toplam **509** nesne. Satır sayıları her veritabanı için ayrı verilmiştir.

## Bakım / Onarım / Servis (4)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BAKIMISLEM](../tablolar/BAKIMISLEM.md) | Çekirdek servis/bakım: yapılan iş, tarih, ücret (V1'de 6 deneme kaydı). | 0 | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BAKIMMALZEME](../tablolar/BAKIMMALZEME.md) | Çekirdek servis/bakım: kullanılan malzeme (stok, miktar, fiyat). V1 19, Elitra 1. | 0 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| ✏️ | 🟦 | [BAKIMONARIM](../tablolar/BAKIMONARIM.md) | Çekirdek servis/bakım fişi: cari, ürün tanımı, şikayet, giriş tarihi, durum (Beklemede/Tamamlandı), plasiyer. Elitra'da 3 satış sonrası serv | 0 | 0 | 11 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 |
| ✏️ | 🟦 | [CARIGORUSME](../tablolar/CARIGORUSME.md) | Çekirdek: cari görüşme/ziyaret kaydı (tarih, görüşen, görüşülen kişi, açıklama, özel kodlar). Yalnız V1'de 19 kayıt (çoğu deneme). | 0 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Cari Hesap / Adres / Plasiyer / Risk (14)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ADRES](../tablolar/ADRES.md) | Carilerin sevk ve fatura adresleri (bir cariye birden çok adres); FATURA/SIPARIS'teki SevkAdres_FID ve FaturaAdres_FID buraya bakar. | 594.823 | 86 | 54 | 0 | 14 | 13 | 300.866 | 239.282 | 146 | 1 | 109 |
| ✏️ | 🟦 | [CARIBANKA](../tablolar/CARIBANKA.md) | Carinin banka hesapları (banka, şube, hesap no, IBAN). | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 83 | 0 | 0 |
| ✏️ | 🟦 | [CARIBIRIM](../tablolar/CARIBIRIM.md) | Cari firmadaki birimler/kişiler (birim adı, ilgili kişi, cep, dahili, e-posta). İncelenen DB'lerde veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [CARIKART](../tablolar/CARIKART.md) | Cari hesap kartı (müşteri, tedarikçi, personel, masraf carisi) — kimlik/vergi/iletişim bilgileri, fiyat ve cari grubu, risk limiti ve trigge | 165.318 | 76 | 3.355 | 2 | 421 | 833 | 770 | 58.334 | 1.755 | 426 | 1.256 |
| ✏️ | 🟦 | [CARIRESM](../tablolar/CARIRESM.md) | Cari kartı resmi/logosu (binary). | 0 | 0 | 8 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [CARISEVKNOTU](../tablolar/CARISEVKNOTU.md) | Cariye ait tarihli sevkiyat notları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [CARIUYARI](../tablolar/CARIUYARI.md) | Cari seçildiğinde ekranda gösterilecek uyarı mesajları (Tipi, Mesaj). | 0 | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [INDMASHIZ](../tablolar/INDMASHIZ.md) | İndirim / Masraf / Hizmet kartları — stok olmayan fatura satırları (hizmet bedeli, komisyon, kira, fiyat farkı, rapor ücreti…) için kart ve  | 56 | 0 | 56 | 0 | 36 | 0 | 124 | 12 | 49 | 26 | 81 |
| ✏️ | 🟦 | [PLASIYER](../tablolar/PLASIYER.md) | Satış temsilcileri / garsonlar / satıcılar — belgelerde Plasiyer_FID ile, satırlarda kısa adıyla (OZELKOD3) izlenir. | 11 | 13 | 29 | 3 | 2 | 2 | 1 | 4 | 4 | 1 | 8 |
| ✏️ | 🟦 | [PLASORANI](../tablolar/PLASORANI.md) | Plasiyer prim oranları (stok grubu / özel kod bazında). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__CITYS](../tablolar/__CITYS.md) | Dünya şehirleri sözlüğü (CityId, CityName, CountryId) — pazar yeri adres eşlemesi için; tüm DB'lerde aynı 4.756 kayıt. | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | – | 4.756 |
| ✏️ | 🟧 | [__DISTRICT](../tablolar/__DISTRICT.md) | İlçe sözlüğü (DistrictId, CityId, DistrictName) — pazar yeri adres eşlemesi; 1.008 kayıt. | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | – | 1.008 |
| ✏️ | 🟧 | [__ILLER](../tablolar/__ILLER.md) | İl/şehir sözlüğü (IlAdi, UlkeKodu); 4.091 kayıt. | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | – | 4.091 |
| ✏️ | 🟧 | [__ULKELER](../tablolar/__ULKELER.md) | Ülke sözlüğü (kısa kod, ad, telefon kodu); 246 kayıt. | 246 | 246 | 246 | 246 | 246 | 246 | 246 | 246 | 246 | – | 246 |

## Depo / Lokasyon / Sayım / Transfer / Lot / Seri (22)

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

## Fatura (9)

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

## Geçici / Teknik Tablolar (17)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BUGUN](../tablolar/BUGUN.md) | Açılış panosu ('Bugün') kalemlerinin firma kopyası. Boş; VerimSQL.BUGUN kullanılıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EDITTEMP](../tablolar/EDITTEMP.md) | Belge kilidi: hangi kullanıcı hangi tabloda hangi belgeyi düzenliyor (TabloAdi, Belge_FID, Kullanici_FID). Yazan nesne veritabanında yok; mu | 6.791 | 37 | 4.022 | 0 | 933 | 3.680 | 2.796 | 2.784 | 4.319 | 1.791 | 6.231 |
| ✏️ | 🟦 | [GECICI](../tablolar/GECICI.md) | Kolonsuz/boş geçici tablo. | – | 0 | 0 | 0 | – | 0 | – | – | – | – | – |
| ✏️ | 🟦 | [MemTab](../tablolar/MemTab.md) | Geçici ızgara tablosu. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MEMTABLE](../tablolar/MEMTABLE.md) | Beden/renk (alt stok) asorti ızgarası için geçici tablo (BOYUT_X, Y01-Y20). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MEMTABLE2](../tablolar/MEMTABLE2.md) | MEMTABLE'ın ikinci kopyası. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TMP](../tablolar/TMP.md) | Sayaç tablosu: 🟧 __FaturaIslemleri ve __BAKIMONARIMFATURALANDIR yeni belge için 'INSERT INTO TMP (Belge)' yapıp SCOPE_IDENTITY() ile benzers | 174.763 | 849.208 | 26.070 | 518.308 | 60 | 396 | 43.646 | 43.094 | 213 | 4.684 | 1.030 |
| ✏️ | 🟦 | [ViewProcGuncel](../tablolar/ViewProcGuncel.md) | Sürüm güncellemesinde çalıştırılacak view/prosedür tanımları (VerimSQL'deki ile aynı yapı). Boş. | – | – | 0 | – | – | 0 | – | – | – | – | – |
| ✏️ | 🟧 | [__AspNetRoleClaims](../tablolar/__AspNetRoleClaims.md) | 🟧 GeraPOSWeb API'nin ASP.NET Identity tablosu (rol yetkileri). Boş. | – | 0 | 0 | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__AspNetRoles](../tablolar/__AspNetRoles.md) | 🟧 ASP.NET Identity rolleri. Boş. | – | 0 | 0 | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__AspNetUserClaims](../tablolar/__AspNetUserClaims.md) | 🟧 ASP.NET Identity kullanıcı yetkileri. Boş. | – | 0 | 0 | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__AspNetUserLogins](../tablolar/__AspNetUserLogins.md) | 🟧 ASP.NET Identity dış giriş sağlayıcıları. Boş. | – | 0 | 0 | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__AspNetUserRoles](../tablolar/__AspNetUserRoles.md) | 🟧 ASP.NET Identity kullanıcı ↔ rol. Boş. | – | 0 | 0 | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__AspNetUsers](../tablolar/__AspNetUsers.md) | 🟧 GeraPOSWeb API kullanıcıları (ASP.NET Identity; parola özeti burada). Altın, V1, V2'de 1'er kullanıcı. Kurulum betiği: sqldata 'api user a | – | 1 | 1 | 1 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__AspNetUserTokens](../tablolar/__AspNetUserTokens.md) | 🟧 ASP.NET Identity tokenları. Boş. | – | 0 | 0 | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__EFMigrationsHistory](../tablolar/__EFMigrationsHistory.md) | 🟧 GeraPOSWeb Entity Framework migration geçmişi (Altın, V1, V2'de 3). | – | 3 | 3 | 3 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__TeST](../tablolar/__TeST.md) | 🟧 Deneme tablosu (yalnız Altın, 221 stok adı). İş verisi değil. | – | 221 | – | – | – | – | – | – | – | – | – |

## Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur (28)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BANKAFISI](../tablolar/BANKAFISI.md) | Toplu banka fişi başlığı (birden çok banka işlemini gruplar). Yalnız V1'de (56). | 0 | 0 | 56 | 0 | 0 | 0 | 0 | 0 | 23 | 0 | 0 |
| ✏️ | 🟦 | [BANKAISLEM](../tablolar/BANKAISLEM.md) | Banka hareketleri — POS tahsilatı, gelen/gönderilen havale, kasadan yatan/kasaya aktarılan, bankalar arası virman, açılış. BORC = bankaya gi | 15.320 | 8.966 | 40 | 15.819 | 0 | 1.510 | 1.452 | 125 | 3.939 | 314 | 5.033 |
| ✏️ | 🟦 | [BANKAKART](../tablolar/BANKAKART.md) | Banka hesabı / POS kartı — hesap no, IBAN, döviz, POS bilgisi, borç/alacak (BANKAISLEM trigger'ı) ve bakiye. Restoranda banka hesabı değil ö | 24 | 3 | 8 | 3 | 2 | 10 | 8 | 8 | 88 | 13 | 54 |
| ✏️ | 🟦 | [BANKAKREDI](../tablolar/BANKAKREDI.md) | Banka kredisi tanımı (anapara, taksit, faiz). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BANKAKREDIDT](../tablolar/BANKAKREDIDT.md) | Banka kredisi taksit satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BNKMUHKD](../tablolar/BNKMUHKD.md) | Banka işlem türü ↔ muhasebe hesap kodu eşlemesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [CEKBORDRO](../tablolar/CEKBORDRO.md) | Çek bordrosu (başlık) — bir seferde yapılan çek giriş/çıkış işlemi: müşteriden çek alma, cariye ciro, bankaya tahsile verme, iade. Satırları | 79 | 0 | 1 | 0 | 15 | 278 | 75 | 0 | 128 | 52 | 216 |
| ✏️ | 🟦 | [CEKBORDRODT](../tablolar/CEKBORDRODT.md) | Çek bordrosu satırı — bordrodaki her çek için bir satır (çek bilgisi, devir hesabı: cari/banka/kasa, CanDelete). Insert trigger'ı CEKKART'ı  | 469 | 0 | 1 | 0 | 15 | 1.635 | 78 | 0 | 333 | 805 | 1.047 |
| ✏️ | 🟦 | [CEKKART](../tablolar/CEKKART.md) | Çek / senet kartı — bir çekin tüm hayatı (portföyde, tahsilde, ciro edildi, iade, kendi çekimiz). Kartı program bordro kaydında açar (giriş  | 469 | 0 | 1 | 0 | 15 | 1.397 | 46 | 0 | 187 | 758 | 796 |
| ✏️ | 🟦 | [DEKONTFISI](../tablolar/DEKONTFISI.md) | Toplu dekont/virman fişi başlığı (toplam borç = toplam alacak). V1'de 272 fiş ('FİŞ…' seri; maaş/prim dağıtımı açıklamaları), V21'de 1 fiş ( | 1 | 0 | 272 | 0 | 6 | 6 | 1.467 | 16 | 751 | 505 | 115 |
| ✏️ | 🟦 | [DEKONTISL](../tablolar/DEKONTISL.md) | Cari dekont satırları — borç/alacak dekontu, cari virman, açılış (devir) kartı. Kasa/banka olmadan cariye doğrudan borç/alacak yazar (aynı y | 21.198 | 0 | 0 | 0 | 7 | 208 | 5.914 | 198 | 2.748 | 1.296 | 991 |
| ✏️ | 🟦 | [KASAFISI](../tablolar/KASAFISI.md) | Toplu kasa fişi başlığı (KS_TahsilFisi / KS_OdemeFisi; açıklamalar maaş/prim ödemesi). Yalnız V1'de (47). | 0 | 0 | 47 | 0 | 0 | 0 | 0 | 0 | 24 | 0 | 0 |
| ✏️ | 🟦 | [KASAISLEM](../tablolar/KASAISLEM.md) | Kasa hareketleri — tahsilat, ödeme, bankaya yatan/bankadan çekilen, kasalar arası virman, döviz alış/satış, açılış (devir). BORC = kasaya gi | 4.357 | 5.430 | 25 | 1.975 | 5 | 112 | 811 | 1.143 | 1.091 | 140 | 1.798 |
| ✏️ | 🟦 | [KASAKART](../tablolar/KASAKART.md) | Kasa kartı — kasa kodu/adı, dövizi, toplam giren/çıkan (KASAISLEM trigger'ı artımlı tutar) ve bakiye (hesaplanan). | 5 | 1 | 4 | 1 | 2 | 3 | 1 | 3 | 3 | 3 | 3 |
| ✏️ | 🟦 | [KURTBL](../tablolar/KURTBL.md) | Günlük döviz kurları (USD, EUR, GBP) — tarih başına serbest kur ve Merkez Bankası kuru. Kur boş (NULL) eklenirse trigger kaydı siler. Döviz  | 945 | 72 | 468 | 18 | 63 | 1.083 | 767 | 969 | 846 | 146 | 834 |
| ✏️ | 🟦 | [NAKITAKIM](../tablolar/NAKITAKIM.md) | Nakit akım planı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [PARASAY](../tablolar/PARASAY.md) | Kasa para sayımı başlığı (gün sonu sayım). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [PARASAYDT](../tablolar/PARASAYDT.md) | Para sayımı satırları (kupür × adet). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSHAREKET](../tablolar/POSHAREKET.md) | POS hareketi (çekirdek). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSPLAN](../tablolar/POSPLAN.md) | POS hesabının taksit → hesaba geçme günü planı (BankaKart_FID, TAKSITNO, GUN). V1'de 60 satır. | 0 | 0 | 60 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSTAHSIL](../tablolar/POSTAHSIL.md) | POS tahsilatı başlığı (kart, cari, tutar, taksit). Insert trigger'ı cariye ve taksit planına yazar. Hiçbir veritabanında başlık kalmamış; V1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSTAHSILDT](../tablolar/POSTAHSILDT.md) | POS tahsilatının taksit satırları — taksit başına tutar, gün ve bankaya yatma (hesaba geçme) tarihi. Başlık POSTAHSIL. V1'de 132.920 satır v | 1 | 0 | 132.920 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| ✏️ | 🟦 | [PUANHAREKET](../tablolar/PUANHAREKET.md) | Sadakat puanı hareketi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKSITPLANI](../tablolar/TAKSITPLANI.md) | Taksitli satış/alış planı başlığı (anapara, taksit sayısı, ilk taksit tarihi, kalan). V21'de 4 kayıt (2021, pazar yeri siparişine bağlı 'Tak | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) | Taksit satırları (vade, tutar, ödenen FISEAITTOPLAM, KALAN_BORC/KALAN_ALACAK) — kasa/banka/POS taksit tahsilatları trigger'la düşer. | 12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKSITSABLON](../tablolar/TAKSITSABLON.md) | Taksit şablonu (taksit sayısı/aralığı). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TEMINAT](../tablolar/TEMINAT.md) | Cari teminatları (alınan/verilen; açık kredi, banka teminat mektubu, teminat senedi, ipotek; tutar, vade). Vadesi geçmemiş teminatlar cari r | 0 | 0 | 3.902 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__BANKALAR](../tablolar/__BANKALAR.md) | 🟧 Banka listesi (ad/kod). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## Log / Silinen / Gölge Tablolar (36)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md) | Silinen banka işlemlerinin arşivi (TGR_BANKAISLEM_After_Delete). V2 993, V1 315, V21 245. | 252 | 57 | 315 | 993 | 0 | 63 | 31 | 2 | 95 | 2 | 102 |
| ✏️ | 🟦 | [CEKBORDRODT_DEL](../tablolar/CEKBORDRODT_DEL.md) | Silinen çek bordrosu satırları arşivi. V1 16.319 (çok yoğun silme), Altın 144, V8 72. | 0 | 144 | 16.319 | 0 | 0 | 72 | 3 | 0 | 23 | 11 | 200 |
| ✏️ | 🟦 | [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md) | Silinen çek bordrosu başlıkları arşivi. V1 1.373. | 0 | 64 | 1.373 | 0 | 0 | 20 | 3 | 0 | 11 | 4 | 22 |
| ✏️ | 🟦 | [CEKKART_del](../tablolar/CEKKART_del.md) | Silinen çek kartları arşivi. V1 8.361. | 0 | 81 | 8.361 | 0 | 0 | 25 | 3 | 0 | 5 | 8 | 118 |
| ✏️ | 🟦 | [CEKKART_upt](../tablolar/CEKKART_upt.md) | Çek kartının her güncellemesinde eski hâli (TGR_CEKKART_After_Update). Çek durum geçmişi buradan izlenir. V1'de 491.900 satır (silinen 8.361 | 336 | 472 | 491.900 | 0 | 32 | 1.606 | 180 | 0 | 792 | 312 | 2.902 |
| ✏️ | 🟦 | [DEGISENFIYAT](../tablolar/DEGISENFIYAT.md) | Fiyat değişikliği geçmişi: stok, fiyat grubu, yeni fiyat, tarih/saat, birim. V21 26.309, V3 25. Yazan nesne veritabanında yok (masaüstü uygu | 26.438 | 0 | 0 | 0 | 25 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [DEGISENSATIR](../tablolar/DEGISENSATIR.md) | Değişen/silinen hareket satırları kuyruğu — StokFisiDTAfter* trigger'ları yazar; stok toplamlarının sonradan yeniden hesaplanması için. | 0 | 1 | 0 | 94 | 2 | 157 | 0 | 0 | 0 | 518 | 0 |
| ✏️ | 🟦 | [DEKONTFISI_DEL](../tablolar/DEKONTFISI_DEL.md) | Silinen toplu dekont fişi başlıkları arşivi. | 0 | 1 | 23 | 0 | 15 | 3 | 33 | 0 | 5 | 3 | 3 |
| ✏️ | 🟦 | [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md) | Silinen dekont satırları arşivi. | 52 | 22 | 86 | 0 | 41 | 14 | 820 | 1 | 36 | 31 | 110 |
| ✏️ | 🟦 | [FATURADT_DEL](../tablolar/FATURADT_DEL.md) | Silinen fatura satırlarının tam kopyası (TGR_FaturaDT_After_Delete). V21 21.281, Altın 10.752. 🟧 __TabloSil buradan silinen stokları bulup t | 21.789 | 10.752 | 2.294 | 3.335 | 2.591 | 386 | 936 | 460 | 310 | 257 | 363 |
| ✏️ | 🟦 | [FATURALOG](../tablolar/FATURALOG.md) | Fatura tutar günlüğü (fatura, no, iki tutar). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FATURA_DEL](../tablolar/FATURA_DEL.md) | Silinen fatura başlıkları arşivi. V21 801, V8 204, Altın 166. | 831 | 166 | 0 | 9 | 0 | 204 | 425 | 193 | 139 | 38 | 135 |
| ✏️ | 🟦 | [FIYAT_DEL](../tablolar/FIYAT_DEL.md) | Silinen fiyat satırları arşivi. V1 17.027, V21 5.792. | 8.633 | 1 | 17.027 | 0 | 0 | 0 | 0 | 6.482 | 10 | 0 | 0 |
| ✏️ | 🟦 | [FIYAT_UPT](../tablolar/FIYAT_UPT.md) | Fiyat satırının her güncellemede eski hâli. V21 15.700. | 15.905 | 243 | 272 | 131 | 1 | 0 | 0 | 1.425 | 572 | 0 | 0 |
| ✏️ | 🟦 | [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md) | Silinen irsaliyelerin arşivi (TGR_Irsaliye_After_Delete). | 829 | 176 | 0 | 9 | 1 | 206 | 340 | 167 | 139 | 35 | 137 |
| ✏️ | 🟦 | [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md) | Silinen kasa işlemleri arşivi. | 349 | 277 | 181 | 261 | 12 | 5 | 48 | 18 | 21 | 5 | 74 |
| ✏️ | 🟦 | [MUHFISIDT_DEL](../tablolar/MUHFISIDT_DEL.md) | Silinen muhasebe fişi satırları arşivi (boş; muhasebe kullanılmıyor). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHFISI_DEL](../tablolar/MUHFISI_DEL.md) | Silinen muhasebe fişi başlıkları arşivi (boş). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSTAHSILDT_DEL](../tablolar/POSTAHSILDT_DEL.md) | Silinen POS taksit satırları arşivi. V1'de yalnız 1.189 (14.412 başlık silinmesine rağmen; trigger tek satır varsayıyor, bkz. Finans). | 0 | 0 | 1.189 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSTAHSIL_DEL](../tablolar/POSTAHSIL_DEL.md) | Silinen POS tahsilat başlıkları arşivi. V1 14.412. | 0 | 0 | 14.412 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_DELETEDRECORDS](../tablolar/rpr_DELETEDRECORDS.md) | Silinen kayıt günlüğü: tablo adı, silinen kaydın ID'si, silinme zamanı. Çekirdek silme trigger'ları yazar (FATURA, FATURADT, FIYAT, DEKONTIS | 25.531 | 24.172 | 21.526 | 8.229 | 3.348 | 1.119 | 2.558 | 11.503 | 1.110 | 473 | 1.170 |
| ✏️ | 🟦 | [SILINEN](../tablolar/SILINEN.md) | Kim sildi günlüğü: belge adı, belge ID, silen kullanıcı, tarih/saat, işlem kodu, tutar, açıklama (V21'de pazar yeri sipariş no). V21 1.459,  | 1.498 | 1 | 0 | 2 | 1 | 286 | 1.472 | 1.640 | 6.874 | 142 | 2.181 |
| ✏️ | 🟦 | [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md) | Silinen sipariş satırları arşivi. | 234 | 0 | 0 | 0 | 7 | 103 | 343 | 828 | 505 | 0 | 70 |
| ✏️ | 🟦 | [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md) | Silinen sipariş başlıkları arşivi. | 64 | 0 | 0 | 0 | 3 | 6 | 333 | 4 | 92 | 0 | 29 |
| ✏️ | 🟦 | [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md) | Silinen stok fişi satırlarının arşivi. | 4.007 | 0 | 0 | 0 | 0 | 157 | 969 | 0 | 89 | 319 | 1 |
| ✏️ | 🟦 | [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md) | Silinen stok fişlerinin arşivi. | 96 | 0 | 0 | 0 | 0 | 14 | 195 | 0 | 34 | 151 | 0 |
| ✏️ | 🟦 | [TABLODEGKISI](../tablolar/TABLODEGKISI.md) | Kayıt düzeyinde ekleme/değiştirme izi: hangi tablo (DOSYAADI), hangi kayıt (Tablo_FID), ekleyen kullanıcı ve zaman, son değiştiren kullanıcı | 110.544 | 118.641 | 196 | 111.113 | 59 | 6.568 | 28.084 | 6.789 | 73.019 | 6.009 | 25.672 |
| ✏️ | 🟦 | [TAKSITPLANIDT_DEL](../tablolar/TAKSITPLANIDT_DEL.md) | Silinen taksit planı satırları arşivi (Altın 60). | 0 | 60 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md) | Silinen taksit planları arşivi (Altın 6). | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__APILogs](../tablolar/__APILogs.md) | 🟧 GeraPOSWeb API'sinin Serilog günlüğü (MSSqlServer sink; appsettings.json tableName = '__APILogs'): mesaj, şablon, seviye, zaman, istisna,  | – | 719 | 24 | 25 | 75 | – | – | – | – | – | – |
| ✏️ | 🟧 | [__HB_LOG](../tablolar/__HB_LOG.md) | 🟧 Hepsiburada toplu işlem takibi (oluşturma tarihi, ID listesi, yeniden deneme sayısı). V21'de 1 satır. | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KULLANILIYOR](../tablolar/__KULLANILIYOR.md) | 🟧 Kayıt kilidi: hangi kullanıcı hangi ekranda (SevkiyatPlanlama, HAYVANGIRISON) hangi kaydı açtı, giriş/çıkış zamanı, aktif. İki kullanıcını | 0 | 0 | 92 | 0 | 2.784 | 0 | 0 | 0 | 9.720 | – | 0 |
| ✏️ | 🟧 | [__REZERVSTOK_DEL](../tablolar/__REZERVSTOK_DEL.md) | 🟧 Silinen stok rezervleri arşivi (__REZERVDELETE). V1 6.725. | 0 | 0 | 6.725 | 0 | 0 | 1 | 1 | 0 | 1.638 | – | 1.193 |
| ✏️ | 🟧 | [__SILINENKAYITLAR](../tablolar/__SILINENKAYITLAR.md) | 🟧 Kart silme günlüğü: tablo (CARIKART, STOKKART, KASAKART), silinen kayıt, silen kullanıcı, tarih/saat. 🟧 __CARISIL, __STOKSIL, __KASAKARTSI | 13 | 129 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SQLHATALARI](../tablolar/__SQLHATALARI.md) | 🟧 Yerel prosedürlerin CATCH bloklarında yakalanan SQL hataları (kod, şiddet, prosedür, satır, mesaj, tarih). Hatayı çağırana iletmek yerine  | 8.363.088 | 220.224 | 5 | 1 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SQLLOG](../tablolar/__SQLLOG.md) | 🟧 Yerel prosedürlerin adım adım metin günlüğü (sorgu adı, mesaj, zaman). Neredeyse tamamı __FaturaIslemleri'nden: her POS satışı birkaç satı | 269.644 | 7.584.648 | 128 | 48 | 154 | 534 | 0 | 0 | 0 | – | 0 |

## Mezbaha / Hayvan (3)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [MUSTAHSIL](../tablolar/MUSTAHSIL.md) | Çekirdek: müstahsil makbuzu kesintileri (stopaj, SSDF, Bağ-Kur, borsa oranları ve tutarları, matrah); fatura başına bir satır. V3'te 2.230 s | 0 | 1 | 0 | 0 | 2.230 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUSTAHSILPM](../tablolar/MUSTAHSILPM.md) | Çekirdek: müstahsil makbuzu kişi kaydı (TC no, baba adı, doğum yeri/tarihi, cins, miktar, stopaj/borsa/Bağ-Kur kesintileri). Bütün kaynaklar | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__DARALAR](../tablolar/__DARALAR.md) | 🟧 Dara tanımları (ad, miktar, aktif, sıra). Bütün kaynaklarda boş; GeraPOSWeb kullanmıyor. Kesimde dara ağırlığı tartımdan (FATURADT.Miktar2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## Muhasebe / e-Defter / Bilanço (16)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [HESAPPLANI](../tablolar/HESAPPLANI.md) | Muhasebe hesap planı (Tekdüzen). Altın, V1 ve V8'de aynı 308 satırlık standart plan var (yalnız 3 haneli ana hesaplar: 100 KASA … 9xx); V21, | 0 | 308 | 308 | 0 | 0 | 308 | 308 | 308 | 310 | 308 | 308 |
| ✏️ | 🟦 | [HESAPSABLONU](../tablolar/HESAPSABLONU.md) | Muhasebe hesap şablonu başlığı (kod, açıklama, tür) — belge türüne göre otomatik muhasebeleştirme şablonu. Tüm DB'lerde boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [HESAPSABLONUDT](../tablolar/HESAPSABLONUDT.md) | Hesap şablonu satırı: hangi hesap (MUHASEBEKODU) borç/alacak (HESAPDURUMU) tarafında, indeks ve uygunluk koşulu. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [IHRACATEVRAK](../tablolar/IHRACATEVRAK.md) | İhracat faturası başlık ek bilgisi (IBAN/SWIFT, ödeme şekli/kanalı, teslim şartı, gönderim şekli, kap, navlun, sigorta, CIF). GeraPOSWeb Uyu | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [IHRACATSTOK](../tablolar/IHRACATSTOK.md) | İhracat faturası satır ek bilgisi (GTİP no, kap cinsi/markası/no, teslim adresi, ülke, brüt/net kg, navlun, sigorta). Yalnız V8'de 1 satır.  | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KDVMATRAH](../tablolar/KDVMATRAH.md) | Fatura başına KDV oranına göre matrah, KDV tutarı, girilen KDV farkı, tevkifat ve ÖTV dökümü. Tüm DB'lerde boş (oran bazlı toplam her seferi | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KDVMUAFIYETI](../tablolar/KDVMUAFIYETI.md) | Fatura (satır) başına KDV muafiyet/istisna kodu ve sebebi; e-Fatura XML'inde TaxExemptionReasonCode/Reason olarak gönderilir. V21'de 5.064 s | 5.315 | 0 | 0 | 0 | 0 | 31 | 2 | 13 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KDVORAN](../tablolar/KDVORAN.md) | KDV oranı seçim listesi (0, 1, 10, 20; eski 8, 18). V21'de kullanıcı hatası olarak girilmiş 122 ve 1225 değerleri de var; API oran doğrulama | 10 | 4 | 7 | 4 | 5 | 1 | 6 | 6 | 13 | 5 | 6 |
| ✏️ | 🟦 | [MUHBAGLANTISI](../tablolar/MUHBAGLANTISI.md) | Muhasebe bağlantı kuralları: belge kodu/grubu, marka, depo, KDV oranı ve cari hesap koduna göre hangi muhasebe hesabının kullanılacağı (MUHH | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHDTOZELKOD](../tablolar/MUHDTOZELKOD.md) | MUHFISIDT.OZELKOD2-12 kolonlarının ekran başlıkları (alan adı ↔ özel kod). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHENVDEFTERI](../tablolar/MUHENVDEFTERI.md) | Envanter defteri dökümü için geçici tablo (aktif/pasif tarafı sıra no, hesap kodu/adı, tutar). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHFISI](../tablolar/MUHFISI.md) | Muhasebe (yevmiye) fişi başlığı: tür (MH_AcilisFisi, MH_MahsupFisi, MH_TahsilFisi, MH_TediyeFisi, MH_KapanisFisi), fiş/yevmiye no, toplam bo | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHFISIDT](../tablolar/MUHFISIDT.md) | Muhasebe (yevmiye) fişi satırı: hesap kodu, borç/alacak, kaynak belge (BelgeIslemKodu, Belge_FID, BelgeDT_FID). Insert/update/delete trigger | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MUHHAREKET](../tablolar/MUHHAREKET.md) | Muhasebeye aktarılmayı bekleyen belge hareketleri: her finans/fatura belgesi için yevmiye karşılığı borç/alacak satırları (Kasa, Banka, Cari | 0 | 16 | 131 | 0 | 0 | 10 | 0 | 0 | 50 | 0 | 24 |
| ✏️ | 🟦 | [OTVMUAFIYETI](../tablolar/OTVMUAFIYETI.md) | Fatura (satır) başına ÖTV muafiyet kodu ve sebebi (KDVMUAFIYETI'nin ÖTV karşılığı). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__HIZMETESLESTIR](../tablolar/__HIZMETESLESTIR.md) | 🟧 Gelen fatura satırı adı → masraf/hizmet kartı (INDMASHIZ) eşleme sözlüğü. Pazar yeri komisyon, kargo, reklam faturaları ve gider faturalar | 1.332 | 0 | 0 | 0 | 0 | 0 | 1.593 | 551 | 0 | – | 66 |

## Pazar Yeri / E-Ticaret Entegrasyonları (86)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [GELENRESIM](../tablolar/GELENRESIM.md) | Verim çekirdek web siparişi aktarımı — gelen ürün görseli. Hiçbir veritabanında kullanılmıyor (pazar yeri entegrasyonu 🟧 __ tablolarla ve do | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GELENSIPARIS](../tablolar/GELENSIPARIS.md) | Verim çekirdek web siparişi aktarım başlığı (cari bilgisi, tutar, Siparis_FID'e dönüşüm, SiparisKaynagi; WebPass kolonu açık metin şifre). H | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GELENSIPARISDT](../tablolar/GELENSIPARISDT.md) | Çekirdek web siparişi aktarım satırları. Kullanılmıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GELENSTOK](../tablolar/GELENSTOK.md) | Çekirdek web'den gelen stok kartı aktarımı. Kullanılmıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GELENTAHSIL](../tablolar/GELENTAHSIL.md) | Çekirdek web siparişi tahsilat aktarımı. Kullanılmıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TRENDYOLKATEGORI](../tablolar/TRENDYOLKATEGORI.md) | Çekirdek Trendyol kategori listesi. Boş — yerine 🟧 __TY_KATEGORI kullanılıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TRENDYOLMARKA](../tablolar/TRENDYOLMARKA.md) | Çekirdek Trendyol marka listesi. Boş — yerine 🟧 __TY_BRAND kullanılıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBAKTIFPASIF](../tablolar/WEBAKTIFPASIF.md) | Cari başına web (B2B portal) erişimi aktif/pasif bayrağı (CariKart_FID, WebAktifPasif). V1 ve V3'te birer-üçer kayıt. | 0 | 0 | 1 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBMARKAKATEGORI](../tablolar/WEBMARKAKATEGORI.md) | Çekirdek web marka-kategori eşleşmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBSECENEK](../tablolar/WEBSECENEK.md) | Çekirdek web mağaza ayarı (mağaza adı, fiyat grupları, depo). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBSTOKACIKLAMA](../tablolar/WEBSTOKACIKLAMA.md) | Çekirdek web stok açıklaması. Boş (yerine STOKNOT ve 🟧 __STOKKARTSEO). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBSTOKDETAY](../tablolar/WEBSTOKDETAY.md) | Çekirdek web stok detayı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [WEBSTOKKATEGORI](../tablolar/WEBSTOKKATEGORI.md) | Çekirdek web stok-kategori eşleşmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__AKAKCESECENEKLER](../tablolar/__AKAKCESECENEKLER.md) | 🟧 Akakçe (fiyat karşılaştırma) bağlantı ayarları — kullanıcı, şifre (açık metin), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__ALTERNATIFSTOK_PRODUCTALTERNATIVES](../tablolar/__ALTERNATIFSTOK_PRODUCTALTERNATIVES.md) | 🟧 Verim alternatif stok ↔ eski web sitesi ürün alternatifi ID eşleşmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__ALTSTOKSBLN_PRODUCTSIZEOPTNS](../tablolar/__ALTSTOKSBLN_PRODUCTSIZEOPTNS.md) | 🟧 Verim varyant şablonu (ALTSTOKSABLONU) ↔ eski web sitesi beden seçeneği ID eşleşmesi (V21 363 satır). | 363 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__AMAZONSECENEKLER](../tablolar/__AMAZONSECENEKLER.md) | 🟧 Amazon SP-API bağlantı ayarları (refresh token, client id/secret, seller id — açık metin), cari hesap kodu öneki, mağaza adı. | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__AMAZONSTOK](../tablolar/__AMAZONSTOK.md) | 🟧 Amazon'a gönderilecek stok kartları (StokKart_FID, Aktif). V21'de 98 ürün. | 98 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__BOYUT1_PRODUCTSIZEOPTIONVALUE](../tablolar/__BOYUT1_PRODUCTSIZEOPTIONVALUE.md) | 🟧 Verim varyant boyut 1 değeri ↔ eski web sitesi beden değeri ID eşleşmesi (V21 797). | 797 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__BOYUT2_PRODUCTSIZEOPTIONVALUE](../tablolar/__BOYUT2_PRODUCTSIZEOPTIONVALUE.md) | 🟧 Verim varyant boyut 2 değeri ↔ eski web sitesi seçenek değeri ID eşleşmesi (V21 2.014). | 2.014 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__CICEKSEPETIATTRIBUTES](../tablolar/__CICEKSEPETIATTRIBUTES.md) | 🟧 Çiçeksepeti ürün özellikleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__CICEKSEPETISECENEKLER](../tablolar/__CICEKSEPETISECENEKLER.md) | 🟧 Çiçeksepeti bağlantı ayarları (API key açık metin, tedarikçi ID, hesap kodu öneki). | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__CICEKSEPETISTOK](../tablolar/__CICEKSEPETISTOK.md) | 🟧 Çiçeksepeti ürün eşleştirmesi (kategori, teslimat tipi/aralığı, Çiçeksepeti kodu, onay durumu, deneme sayısı). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__EPTTSECENEKLER](../tablolar/__EPTTSECENEKLER.md) | 🟧 PTT AVM bağlantı ayarları (mağaza ID, kullanıcı, şifre açık metin, hesap kodu öneki). | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__EPTT_KATEGORI](../tablolar/__EPTT_KATEGORI.md) | 🟧 PTT AVM kategori ağacı (üst/alt kategori ID, ad) — V21 3.735 kayıt. | 3.735 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__EPTT_STOK](../tablolar/__EPTT_STOK.md) | 🟧 PTT AVM ürün bilgisi (kategori, ölçüler, desi, garanti, KDV'li/KDV'siz fiyat, mevcut, açıklamalar). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__ETICARETSECENEKLER](../tablolar/__ETICARETSECENEKLER.md) | 🟧 E-ticaret sitesi genel ayarları: site adresi/IP, FTP kullanıcı/şifre, e-posta sunucusu ve şifresi, site veritabanı bağlantısı (DataSource, | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | – | 1 |
| ✏️ | 🟧 | [__GETIRCARSISECENEKLER](../tablolar/__GETIRCARSISECENEKLER.md) | Getir Çarşı (market/pazar yeri) bağlantı ayarları — kullanıcı adı, şifre (açık metin), tekil işletme ID. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__GETIRCARSISTOK](../tablolar/__GETIRCARSISTOK.md) | Verim stok kartı ↔ Getir Çarşı ürün ID eşleştirmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__GGSECENEKLER](../tablolar/__GGSECENEKLER.md) | 🟧 GittiGidiyor bağlantı ayarları (rol, API key/secret açık metin), varsayılan kargo ayarları. GittiGidiyor 2022'de kapandı — kullanılmıyor. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_AYAR](../tablolar/__GG_AYAR.md) | 🟧 GittiGidiyor ek ayarları. Boş (platform kapalı). | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_KARGO](../tablolar/__GG_KARGO.md) | 🟧 GittiGidiyor kargo listesi. Boş. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_KATEGORI](../tablolar/__GG_KATEGORI.md) | 🟧 GittiGidiyor kategori listesi. Boş. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_STOK](../tablolar/__GG_STOK.md) | 🟧 GittiGidiyor ürün eşleştirmesi (ürün ID, kategori, listeleme gün sayısı, ücretsiz kargo, yayında). Boş. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__GG_VARIANTS](../tablolar/__GG_VARIANTS.md) | 🟧 GittiGidiyor varyantları. Boş. | – | 0 | – | 0 | – | – | – | – | – | – | – |
| ✏️ | 🟧 | [__HBRakipFiyat](../tablolar/__HBRakipFiyat.md) | 🟧 Hepsiburada'da izlenen rakiplerin fiyat geçmişi (piyasa, satış, sepet fiyatı, indirim oranı, tarih). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBRakipler](../tablolar/__HBRakipler.md) | 🟧 Hepsiburada'da izlenen rakip mağazalar (V21 63). | 63 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBSECENEKLER](../tablolar/__HBSECENEKLER.md) | 🟧 Hepsiburada bağlantı ayarları (kullanıcı, şifre açık metin, merchant ID; ayrıca test ortamı kimlikleri), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBUrunBilgisi](../tablolar/__HBUrunBilgisi.md) | 🟧 Hepsiburada fiyat takibi yapılan ürünler (ürün adresi, min/max hedef fiyat, değişim miktarı, sepet/mağaza indirimi ayarları). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBUrunFiyat](../tablolar/__HBUrunFiyat.md) | 🟧 Hepsiburada otomatik fiyat değişikliği kaydı: ürün, rakip, rakip fiyatı ve kendi fiyatı (Fiyat/OncekiFiyat). V21 75.826 satır — fiyat taki | 75.826 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__HBUrunRakipDurumu](../tablolar/__HBUrunRakipDurumu.md) | 🟧 Ürün başına izlenen HB rakibi ve aktiflik (V21 81). | 81 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | – | 0 |
| ✏️ | 🟧 | [__HB_ALTSTOK](../tablolar/__HB_ALTSTOK.md) | 🟧 Varyant (boyut1 × boyut2) ↔ Hepsiburada SKU ve barkod eşleştirmesi (V21 27.159, SKU %100). | 27.174 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__HB_STOK](../tablolar/__HB_STOK.md) | 🟧 Hepsiburada ürün eşleştirmesi — stok kartı ↔ HB SKU, aktiflik, en fazla alınabilir adet, kargoya veriliş süresi. Varyant SKU'ları __HB_ALT | 45.227 | 0 | 0 | 0 | 0 | 0 | 0 | 1.316 | 0 | – | 0 |
| ✏️ | 🟧 | [__IDEFIXSECENEKLER](../tablolar/__IDEFIXSECENEKLER.md) | 🟧 idefix bağlantı ayarları (vendor ID, API key/secret açık metin), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__IDEFIX_STOK](../tablolar/__IDEFIX_STOK.md) | 🟧 idefix'e gönderilecek stok kartları (StokKart_FID, Aktif). V21 241. | 241 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KATEGORI](../tablolar/__KATEGORI.md) | 🟧 Verim stok kategorisinin (STOKKATEGORI) web/POS karşılığı: başlık, SEO, gösterim sırası, Ticimax/Woo kategori ID'si, yazar kasa departman  | 209 | 10 | 16 | 22 | 9 | 1 | 1 | 20 | 0 | – | 0 |
| ✏️ | 🟧 | [__KOCTASSECENEKLER](../tablolar/__KOCTASSECENEKLER.md) | 🟧 Koçtaş pazar yeri bağlantı ayarları (API key açık metin). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__MARKA](../tablolar/__MARKA.md) | 🟧 Marka kartı (web/pazar yeri için) — Verim'deki marka özel kodunun (OZELLIST, STOKKART.Markasi_FID) web karşılığı: açıklama, SEO, görsel, T | 454 | 0 | 15 | 0 | 2 | 0 | 2 | 84 | 1 | – | 0 |
| ✏️ | 🟧 | [__MODANISASECENEKLER](../tablolar/__MODANISASECENEKLER.md) | 🟧 Modanisa bağlantı ayarları (kullanıcı, şifre açık metin, firma adı). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__MODANISA_STOK](../tablolar/__MODANISA_STOK.md) | 🟧 Modanisa ürün eşleştirmesi (marka, kategori, menşe ülke, sezon). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11SECENEKLER](../tablolar/__N11SECENEKLER.md) | 🟧 N11 bağlantı ayarları (app key/secret açık metin, kargo), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_ATTRIBUTES](../tablolar/__N11_ATTRIBUTES.md) | 🟧 N11 kategori özellik seçenekleri (AttrId, AttrOption) — V21 976. | 976 | 0 | 0 | 0 | 0 | 0 | 0 | 8.372 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_AYAR](../tablolar/__N11_AYAR.md) | 🟧 N11 ek ayarları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 377 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_BARKOD](../tablolar/__N11_BARKOD.md) | 🟧 N11'e gönderilen barkodlar (V21 19). | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 218 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_KATEGORI](../tablolar/__N11_KATEGORI.md) | 🟧 N11 kategori listesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__N11_STOK](../tablolar/__N11_STOK.md) | 🟧 N11 ürün eşleştirmesi — iki mağaza için ayrı kolonlar (N11_Aktif/N11_Aktif_2, N11_ID/N11_ID_2, Kargo/Kargo_2, indirim değeri/tipi/tarihler | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 233 | 0 | – | 0 |
| ✏️ | 🟧 | [__ODUYOSECENEKLER](../tablolar/__ODUYOSECENEKLER.md) | 🟧 Oduyo (kargo entegratörü, muhtemelen) bağlantı ayarları (URL, kullanıcı, API key/şifre). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__PAZARAMASECENEKLER](../tablolar/__PAZARAMASECENEKLER.md) | 🟧 Pazarama bağlantı ayarları (client id/secret açık metin), hesap kodu öneki. | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__PAZARAMA_STOK](../tablolar/__PAZARAMA_STOK.md) | 🟧 Pazarama'ya gönderilecek stok kartları (Aktif, StokKart_FID). V21 250. | 250 | 0 | 0 | 0 | 0 | 0 | 0 | 1.181 | 0 | – | 0 |
| ✏️ | 🟧 | [__PRODUCT_PRODUCTSIZE](../tablolar/__PRODUCT_PRODUCTSIZE.md) | 🟧 Eski web sitesi ürün ↔ beden (ProductId, ProductSizeId) eşleşmesi — V21 17.386. | 17.386 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEFAMERVESECENEKLER](../tablolar/__SEFAMERVESECENEKLER.md) | 🟧 Sefamerve bağlantı ayarları (merchant ID, token açık metin). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEFAMERVE_STOK](../tablolar/__SEFAMERVE_STOK.md) | 🟧 Sefamerve ürün eşleştirmesi (marka, kategori). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SENKRON](../tablolar/__SENKRON.md) | 🟧 Dosya senkron tanımları (XML, Görsel, AltStok, marka görselleri): yerel ağ klasörü → site FTP klasörü. V21 6 kayıt. | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKARTSEO](../tablolar/__STOKKARTSEO.md) | 🟧 Stok kartı SEO bilgisi (başlık, açıklama, anahtar kelimeler, meta etiketler) — __TICIMAX ve __Products okur. V21 1.721, V1 11. | 1.736 | 0 | 11 | 0 | 1 | 0 | 4 | 1 | 16 | – | 258 |
| ✏️ | 🟧 | [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) | 🟧 Stok kartının e-ticaret ek bilgileri — rozetler (hızlı kargo, aynı gün teslim, indirimli, yeni ürün…), desi/kg, stokta yoksa sat, site öze | 39.735 | 0 | 181 | 0 | 2 | 0 | 425 | 135 | 687 | – | 1.529 |
| ✏️ | 🟧 | [__STOKRESIM_PRODUCTIMAGES](../tablolar/__STOKRESIM_PRODUCTIMAGES.md) | 🟧 Verim stok resmi ↔ eski web sitesi görsel ID eşleşmesi (V21 27.438). | 27.438 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TICIMAXSECENEKLER](../tablolar/__TICIMAXSECENEKLER.md) | 🟧 Ticimax bağlantı ayarları (site, üye kodu = API anahtarı), hesap kodu öneki, 'SadeceSiparis' (yalnız sipariş çek, ürün gönderme). | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TICIMAXSTOK](../tablolar/__TICIMAXSTOK.md) | 🟧 Verim stok kartı / varyantı ↔ Ticimax (e-ticaret sitesi) ürün ve varyant ID'si eşleştirmesi. Siteye gönderilen veri __TICIMAX görünümünden | 30.759 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRRakipFiyat](../tablolar/__TRRakipFiyat.md) | 🟧 Trendyol rakip fiyat geçmişi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRRakipler](../tablolar/__TRRakipler.md) | 🟧 Trendyol'da izlenen rakip mağazalar (Platform_Id, RakipAdi) — V21 281. | 281 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRUrunBilgisi](../tablolar/__TRUrunBilgisi.md) | 🟧 Trendyol fiyat takibi yapılan ürünler (ürün adresi, min/max hedef fiyat, değişim miktarı) — V21 9. | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRUrunFiyat](../tablolar/__TRUrunFiyat.md) | 🟧 Trendyol otomatik fiyat değişikliği kaydı (ürün, rakip, fiyat, önceki fiyat). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TRUrunRakipDurumu](../tablolar/__TRUrunRakipDurumu.md) | 🟧 Ürün başına izlenen Trendyol rakibi, aktiflik ve barkod (V21 320). | 320 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TYSECENEKLER](../tablolar/__TYSECENEKLER.md) | 🟧 Trendyol mağaza bağlantı ayarları (satıcı ID, API kullanıcı/şifre, varsayılan kargo, iade/sevk adresi, cari hesap kodu öneki). Diğer pazar | 2 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | – | 0 |
| ✏️ | 🟧 | [__TY_ATTRIBUTE](../tablolar/__TY_ATTRIBUTE.md) | 🟧 Stok kartı başına Trendyol kategori özellikleri ve seçilen değerler (Beden, Renk, Yaş Grubu…; zorunlu/varyant/özel değer bayrakları, Verim | 142.331 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TY_BRAND](../tablolar/__TY_BRAND.md) | 🟧 Trendyol marka listesinin yerel kopyası (TYBrand_ID, ad) — V21 595.498 satır. | 595.498 | 0 | 0 | 0 | 0 | 0 | 0 | 717.726 | 0 | – | 0 |
| ✏️ | 🟧 | [__TY_KATEGORI](../tablolar/__TY_KATEGORI.md) | 🟧 Trendyol kategori ağacının yerel kopyası (ID, üst ID, ad) — V21 3.878. | 3.878 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TY_STOK](../tablolar/__TY_STOK.md) | 🟧 Trendyol'a gönderilecek ürün listesi ve eşleştirmesi — stok kartı başına başlık, Trendyol marka/kategori ID'si, kargo, aktif bayrağı. Satı | 11.550 | 0 | 0 | 0 | 0 | 0 | 2 | 2.853 | 0 | – | 0 |
| ✏️ | 🟧 | [__WOOSECENEKLER](../tablolar/__WOOSECENEKLER.md) | 🟧 WooCommerce bağlantı ayarları (site, consumer key/secret açık metin). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__WOO_STOK](../tablolar/__WOO_STOK.md) | 🟧 WooCommerce'e gönderilecek stok kartları (WooAktif, WooProductId). V21 15, V1 39. | 15 | 0 | 39 | 0 | 0 | 0 | 3 | 34 | 47 | – | 1 |
| ✏️ | 🟧 | [__WPSECENEKLER](../tablolar/__WPSECENEKLER.md) | 🟧 WhatsApp mesaj şablonu (Mesaj) — V1'de 1 kayıt. | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XML](../tablolar/__XML.md) | 🟧 XML entegrasyon tanımları: tedarikçi XML'i alma ('Al', ör. ürün çekme URL'si, süre) ya da ürün XML'i verme ('Ver', filtre ör. 'OzelKod5_FI | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XMLAlan](../tablolar/__XMLAlan.md) | 🟧 XML alanı ↔ Verim tablo.alan eşleşmesi (ör. 'UrunAdi-0' → STOKKART.ACIKLAMA, fiyat → FIYAT.BirimFiyati, resim → STOKRESIM.DosyaAdi) ve ala | 43 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XMLDisBaglanti](../tablolar/__XMLDisBaglanti.md) | 🟧 XML alanının Verim'de başka tabloya (OZELLIST, BIRIMTANIMDT) kod ile bağlanma kuralı (marka/birim çözümleme). | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XMLTablo](../tablolar/__XMLTablo.md) | 🟧 XML tanımında kullanılan Verim tabloları, anahtarları ve ana tablo eşleşme alanı (STOKKART.STOKKODU). | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__XMLZorunluAlan](../tablolar/__XMLZorunluAlan.md) | 🟧 XML tanımı için zorunlu alan listesi (V21 28). | 28 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## Proje (3)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BAGLIPROJE](../tablolar/BAGLIPROJE.md) | Çekirdek: bir belgenin (kasa, banka, dekont, fatura, irsaliye, sipariş, stok fişi, çek) bağlı olduğu proje. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) | Çekirdek: belgenin projelere oran/tutar dağılımı (borç/alacak, TL). Finans ve fatura trigger'ları güncel tutar; boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [PROJE](../tablolar/PROJE.md) | Çekirdek proje kartı (ad, durum, toplam borç/alacak/bakiye; BAGLIPROJEDT trigger'ları artımlı tutar). Hiçbir müşteride kullanılmıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Restoran / POS / Yazarkasa (30)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [POMPALAR](../tablolar/POMPALAR.md) | Akaryakıt pompa tanımları (akaryakıt istasyonu POS'u için, eski). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POMPARPR](../tablolar/POMPARPR.md) | Pompa raporu çalışma tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [RTLGRUP](../tablolar/RTLGRUP.md) | Perakende (retail) POS ekranı buton grupları — grup adı ve ızgara boyutu (satır × sütun). Sadece V21'de. | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__ARAYANLAR](../tablolar/__ARAYANLAR.md) | Paket servis çağrı kaydı (arayan numara / caller ID). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPARTMANLAR](../tablolar/__DEPARTMANLAR.md) | Restoran bölümleri (salon, kat, bahçe, paket) — masalar bir departmana bağlıdır. | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FATURASTOKDETAYI](../tablolar/__FATURASTOKDETAYI.md) | Restoran fatura satırına (FATURADT) eklenen ürün opsiyonları ve notlar — 'Soğansız', 'Acılı', 'Kaşarlı' gibi seçimler, ek/indirimli fiyatlar | 0 | 78.589 | 10 | 8.748 | 0 | 2 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FATURASTOKDETAYSABLONDT](../tablolar/__FATURASTOKDETAYSABLONDT.md) | Opsiyon şablonunun seçenekleri ('Soğansız', 'Acılı', 'Kaşarlı'…) ve varsayılan ek fiyatları. | 0 | 84 | 0 | 16 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FATURASTOKDETAYSABLONU](../tablolar/__FATURASTOKDETAYSABLONU.md) | Ürün opsiyon şablonları (ör. 'Yemek Arkası', 'Kaşarlı', 'Kilo', içecek seçimi). | 0 | 27 | 0 | 16 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__HUGINBANKALISTESI](../tablolar/__HUGINBANKALISTESI.md) | Hugin yazarkasa POS'unun banka kodu listesi (48 banka) ve Verim BANKAKART eşleşmesi (__GeraPOSHuginBankaEsitle doldurur). | 48 | 48 | 48 | 48 | 0 | 0 | 0 | 0 | 0 | – | 48 |
| ✏️ | 🟧 | [__KULLANICIDEPARTMANYETKISI](../tablolar/__KULLANICIDEPARTMANYETKISI.md) | Kullanıcının (garson/kasiyer) hangi restoran bölümlerinin masalarını görebileceği. | 0 | 68 | 3 | 6 | 1 | 2 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KULLANICIKATEGORI](../tablolar/__KULLANICIKATEGORI.md) | Kullanıcının POS'ta hangi stok kategorilerini görebileceği/satabileceği (Yetki bit). | 0 | 270 | 40 | 350 | 0 | 1 | 1 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__MASALAR](../tablolar/__MASALAR.md) | Restoran masaları (ve paket servis 'masaları') — departmana (salon/kat/paket) bağlı; masanın dolu olup olmadığı bu tabloda değil, açık adisy | 0 | 66 | 25 | 60 | 4 | 10 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__OPERATOR](../tablolar/__OPERATOR.md) | POS operatörleri (ad, admin) — sadece V1'de. | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__PAVOSECENEKLER](../tablolar/__PAVOSECENEKLER.md) | Pavo (Android ÖKC / yazarkasa POS) entegrasyon ayarları. | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__PAVOSEYYAR](../tablolar/__PAVOSEYYAR.md) | Eşleştirilmiş Pavo cihazları — seri no, pairing ID/kodu, cihaz parmak izi. | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__REZERVASYON](../tablolar/__REZERVASYON.md) | Masa rezervasyonları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SECIMYAZDIR](../tablolar/__SECIMYAZDIR.md) | Seçilen sipariş satırlarının toplu yazdırma işi (başlık, tarih). | 0 | 0 | 1 | 0 | 6 | 0 | 0 | 0 | 1 | – | 1 |
| ✏️ | 🟧 | [__SECIMYAZDIRDT](../tablolar/__SECIMYAZDIRDT.md) | Toplu yazdırma işinin sipariş satırları (SiparisDT_FID). | 0 | 0 | 1 | 0 | 90 | 0 | 0 | 0 | 3 | – | 5 |
| ✏️ | 🟧 | [__SEPET](../tablolar/__SEPET.md) | Aktif sepet — kullanıcının (ve masa varsa masanın) faturaya dönüşmemiş ürünleri. Fatura/sipariş kesilince satırlar silinir ve __SEPET_DEL'e  | 0 | 0 | 935 | 0 | 38 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEPETDETAY](../tablolar/__SEPETDETAY.md) | Sepet satırının seçilen opsiyonları (StokDetay_FID → __STOKFATURASABLONU / __FATURASTOKDETAYSABLONDT, opsiyon fiyatı). Silinince __SEPETDETA | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEPETDETAY_DEL](../tablolar/__SEPETDETAY_DEL.md) | Kapanmış sepet satırlarının opsiyon arşivi — fatura satırı açıklaması ve __FATURASTOKDETAYI buradan üretilir. | 0 | 57 | 0 | 818 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEPET_DEL](../tablolar/__SEPET_DEL.md) | Kapanmış (faturaya dönüşmüş ya da silinmiş) sepet satırlarının arşivi — __FaturaWebIslemleri opsiyonları buradan (Sepet_FID ile) okuyup fatu | 0 | 242 | 56 | 65.455 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKFATURASABLONU](../tablolar/__STOKFATURASABLONU.md) | Ürün × opsiyon bağlantısı — bir üründe hangi opsiyonların seçilebileceği ve ürüne özel opsiyon fiyatı (Altıntabak'ta 1.685). | 0 | 1.685 | 0 | 30 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKTETIKLEME](../tablolar/__STOKTETIKLEME.md) | Süreye bağlı ek ücret kuralları — stok, süre (dakika), ek birim fiyat, tek seferlik mi; __GeraPOSTetikleme açık adisyonlara uygular. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__VARDIYA](../tablolar/__VARDIYA.md) | Kasa/POS vardiyaları (gün sonu dönemleri) — açılış/kapanış zamanı ve vardiya no; satış faturaları FATURA.Rota ile vardiyaya bağlanır. | 648 | 1.212 | 3 | 1 | 1 | 1 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__VARDIYALISTE](../tablolar/__VARDIYALISTE.md) | Vardiya listesi/rapor çalışma tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YAZARKASABANKAISLEMLERI](../tablolar/__YAZARKASABANKAISLEMLERI.md) | Yazarkasa (ÖKC) banka/POS işlemleri aktarım tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YAZARKASADEPARTMAN](../tablolar/__YAZARKASADEPARTMAN.md) | Ürünlerin yazarkasa departman ve PLU eşleşmesi (__GeraPOSStokGetir döndürür). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YAZARKASAKDV](../tablolar/__YAZARKASAKDV.md) | Yazarkasa KDV grubu eşleşmesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YAZDIRMAAYARLARI](../tablolar/__YAZDIRMAAYARLARI.md) | POS yazdırma yönlendirmesi — hangi kullanıcı/firma için hangi belge türünün (adisyon, hesap, mutfak fişi, Z raporu, etiket) hangi yazıcıya h | 8 | 1.162 | 6 | 226 | 1 | 0 | 0 | 0 | 0 | – | 0 |

## Sevkiyat / Ürün Toplama / Kargo / Rota (28)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ARACLAR](../tablolar/ARACLAR.md) | Araç tanımları (sevkiyat/rota). | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KARGO](../tablolar/KARGO.md) | Kargo firması tanımları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KARGOBILGISI](../tablolar/KARGOBILGISI.md) | Belgenin kargo gönderi bilgisi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KARGOPAKET](../tablolar/KARGOPAKET.md) | Kargo paket tanımları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KARGOUCRETI](../tablolar/KARGOUCRETI.md) | Kargo ücret tarifesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ROTA](../tablolar/ROTA.md) | Dağıtım rotası başlığı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ROTADT](../tablolar/ROTADT.md) | Rota durakları (cariler). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ROTADTKA](../tablolar/ROTADTKA.md) | Rota durağı ziyaret kayıtları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ROTAKART](../tablolar/ROTAKART.md) | Rota kartı tanımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SEVKADRES](../tablolar/SEVKADRES.md) | Eski sevk adresi tablosu — kullanılmıyor; SevkAdres_FID kolonları ADRES'e bakar. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) | Sevkiyat (koli/paket) barkodları — sipariş satırının her kolisine üretilen etiket; okutularak ürün toplama ve sevkiyat yapılır. Barkod içind | 0 | 0 | 0 | 0 | 0 | 31 | 36.860 | 0 | 17.823 | 0 | 45 |
| ✏️ | 🟦 | [SEVKIYATPLANI](../tablolar/SEVKIYATPLANI.md) | Eski sevkiyat planı tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SEVKKONTROL](../tablolar/SEVKKONTROL.md) | Fatura satırlarının sevk kontrolü (sevk edilen miktar); değişince FATURA.SevkDurumu (tamamı sevk edildi mi) güncellenir. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) | Sevkiyat başlığı — bir cariye yapılan toplu sevk (tarih, açıklama 'Mobil' / 'Urun Toplamadan Oluşturuldu'), oluşturulan fatura/irsaliye/stok | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 1.080 | 0 | 0 |
| ✏️ | 🟦 | [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md) | Sevkiyat satırları — okutulan sevkiyat barkodu, sipariş satırı, stok, kullanıcı, paket adedi. | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 11.154 | 0 | 0 |
| ✏️ | 🟦 | [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md) | Sevkiyat planı başlığı (planlanan sevk). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md) | Sevkiyat planı satırları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TASIYICI](../tablolar/TASIYICI.md) | Taşıyıcı firmalar/şoförler (tür FIRMA/SAHIS, ünvan, VKN, ad-soyad, plaka, adres) — e-İrsaliye taşıyıcı bilgisi. | 4 | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 2 | 0 | 0 |
| ✏️ | 🟦 | [TOPLUBARKODYAZ](../tablolar/TOPLUBARKODYAZ.md) | Toplu barkod etiketi yazdırma kuyruğu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__KARGODETAY](../tablolar/__KARGODETAY.md) | Kargo gönderi detayı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KARGOFIRMALARI](../tablolar/__KARGOFIRMALARI.md) | Kargo firmaları listesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__LOKASYONSEVKIYATBARKOD](../tablolar/__LOKASYONSEVKIYATBARKOD.md) | Sevkiyat barkodunun depo lokasyonu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEVKIYATONAY](../tablolar/__SEVKIYATONAY.md) | Sevkiyat onayı başlığı (tarih, araç plakası, konteyner no, cari). | 0 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 1.054 | – | 0 |
| ✏️ | 🟧 | [__SEVKIYATONAYDT](../tablolar/__SEVKIYATONAYDT.md) | Sevkiyat onayına giren sipariş satırları. | 0 | 0 | 23 | 0 | 0 | 0 | 0 | 0 | 3.227 | – | 0 |
| ✏️ | 🟧 | [__SEVKIYATURUNTOPLAMADETAY](../tablolar/__SEVKIYATURUNTOPLAMADETAY.md) | Toplanan her koli barkodu — cari, sevk barkodu, parça açıklaması, araç plakası, konteyner, toplama oturumu (UUID). | 0 | 0 | 1.243 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TABLOSEVKBARKOD](../tablolar/__TABLOSEVKBARKOD.md) | Sevkiyat barkodunun hangi belge satırına (TabloAdi='FATURA', TabloDT_FID) hangi operatörce okutulduğu; eklenince barkod için seri/seri harek | 0 | 0 | 0 | 0 | 0 | 27 | 15.620 | 0 | 11.456 | – | 0 |
| ✏️ | 🟧 | [__URUNTOPLAMAONAY](../tablolar/__URUNTOPLAMAONAY.md) | Ürün toplama (picking) onayı başlığı — tarih, araç plakası, konteyner no, cari. V1'de 2.583. | 0 | 0 | 2.583 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URUNTOPLAMAONAYDT](../tablolar/__URUNTOPLAMAONAYDT.md) | Ürün toplama onayına giren sipariş satırları (V1'de 27.811). | 0 | 0 | 27.811 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## Sipariş / Teklif / Rezerv (19)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) | Sipariş satırının varyant (renk/beden) kırılımı — miktar, karşılanan, kalan, bekleyen. | 2.877 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ODEMEPLANI](../tablolar/ODEMEPLANI.md) | Siparişe bağlı ödeme planı başlığı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ODEMEPLANIDT](../tablolar/ODEMEPLANIDT.md) | Ödeme planı taksitleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SIPARIS](../tablolar/SIPARIS.md) | Sipariş ve teklif başlığı — alınan/verilen sipariş, alınan/verilen teklif ve tedarik talebi; satırları SIPARISDT'de, durumu satırların karşı | 57.486 | 0 | 16 | 0 | 2 | 323 | 17.322 | 20.094 | 2.484 | 3 | 1.094 |
| ✏️ | 🟦 | [SIPARISDETAY](../tablolar/SIPARISDETAY.md) | Eski sipariş detay tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟦 | [SIPARISDT](../tablolar/SIPARISDT.md) | Sipariş/teklif satırları — miktar, karşılanan/kalan/bekleyen miktarlar, satır durumu; faturalanınca FATURADT.SiparisDT_FID ile karşılanır ve | 61.714 | 0 | 21 | 0 | 2 | 1.062 | 18.200 | 21.310 | 6.808 | 24 | 2.052 |
| ✏️ | 🟦 | [SIPARISIHRACATEVRAK](../tablolar/SIPARISIHRACATEVRAK.md) | İhracat siparişinin evrak bilgileri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SIPARISIHRACATSTOK](../tablolar/SIPARISIHRACATSTOK.md) | İhracat siparişinin stok/gümrük bilgileri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md) | Sipariş satırına özel teknik seçimler (konu/açıklama — ör. Ayak=Krom, Renk=…) — mobilya gibi kişiye özel ürünler için. | 0 | 0 | 59 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) | Takım ürün sipariş satırının bileşenleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 108.640 | 0 | 5.313 | 69 | 0 |
| ✏️ | 🟧 | [__REZERVSTOK](../tablolar/__REZERVSTOK.md) | Sipariş satırı rezervi — stoktan mı üretimden mi karşılanacağı, sipariş/stok sevk/üretim sevk/sevk edilen miktarları; değişince SIPARISDT du | 0 | 0 | 0 | 0 | 0 | 1 | 9.059 | 0 | 29.164 | – | 5.012 |
| ✏️ | 🟧 | [__SiparisDTRct](../tablolar/__SiparisDTRct.md) | Sipariş satırına özel üretim reçetesi (butik/kişiye özel ürün). Değişince trigger'lar reçete toplamlarını günceller. | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 39.627 | – | 15.295 |
| ✏️ | 🟧 | [__SiparisDTTakimRct](../tablolar/__SiparisDTTakimRct.md) | Takım sipariş satırı bileşenlerine özel reçete. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 9.004 | 0 | 115.939 | – | 0 |
| ✏️ | 🟧 | [__SiparisDT_Tedarik](../tablolar/__SiparisDT_Tedarik.md) | Sipariş satırı ↔ tedarik siparişi / üretim bağlantısı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SIPARISREZERVLOKASYON](../tablolar/__SIPARISREZERVLOKASYON.md) | Rezervin depo lokasyonu kırılımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 6.091 | – | 0 |
| ✏️ | 🟧 | [__SIPARISURETIM](../tablolar/__SIPARISURETIM.md) | Sipariş satırı ↔ üretim emri bağlantısı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TEDARIKPLAN](../tablolar/__TEDARIKPLAN.md) | Tedarik planlama çalışma tablosu (sıra, tedarik siparişi, sipariş satırı, üretim). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TESLIMTARIHI](../tablolar/__TESLIMTARIHI.md) | Teslim tarihi değişiklik geçmişi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__VERILENSIPARISKONTROL](../tablolar/__VERILENSIPARISKONTROL.md) | Verilen siparişlerin mal kabul kontrolü. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar (20)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [AKTARIMKONTROL](../tablolar/AKTARIMKONTROL.md) | Aktarım (senkron) için tablo başına son değişiklik damgası (Tablo, SonDegisen). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [AKTARIMSECENEK](../tablolar/AKTARIMSECENEK.md) | Mobil/retail aktarım ayarları: aralık, kayıt sayısı, geriye dönük kontrol, hangi belgelerin (alış/satış faturası, kasa, banka, stok fişi) gö | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ANIMSAT](../tablolar/ANIMSAT.md) | Hatırlatma/görev (tarih-saat, hatırlatıcı, görev sahibi, tamamlandı, cari, tutar, durum). Altın 1, V1 10, V3 2 satır. | 0 | 1 | 10 | 0 | 2 | 0 | 1 | 0 | 1 | 0 | 0 |
| ✏️ | 🟦 | [CEVIRIALAN](../tablolar/CEVIRIALAN.md) | Kayıt düzeyinde alan çevirisi (tablo, alan, kayıt ID, Türkçe/İngilizce/Almanca/…/Kürtçe). V2'de 1 satır. | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [CEVIRITABLO](../tablolar/CEVIRITABLO.md) | Tablo alanı başlık çevirileri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [DEGISIMFISI](../tablolar/DEGISIMFISI.md) | Değişim fişi: iade faturası ile yerine kullanılan fatura arasındaki tutar/hak sahibi bağlantısı (perakende ürün değişimi). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FILTREYETKI](../tablolar/FILTREYETKI.md) | VerimSQL'deki FILTREYETKI'nin firma kopyası (kullanıcı başına liste filtresi). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KSLBICIM](../tablolar/KSLBICIM.md) | Listelerde koşullu biçimlendirme (en çok 5 koşul ve renk). Boş; VerimSQL.KOSULLUBICIM kullanılıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md) | VerimSQL.KULLANICIVARSAYILAN'ın firma kopyası (kasa, depo, yazıcı, plasiyer, şube, perakende cari). Yalnız Altın'da 2 satır; prosedürler Ver | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MODULADI](../tablolar/MODULADI.md) | Modül adı ve lisanslama kodu. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SECENEK](../tablolar/SECENEK.md) | Verim çekirdeğinin firma geneli seçenekleri; her DB'de tek satır (Secenek_ID = 1): varsayılan KDV, sistem dövizi, fatura KDV dahil/hariç, ma | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| ✏️ | 🟦 | [SHOWROOM](../tablolar/SHOWROOM.md) | Showroom (teşhir yeri) tanımı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SHOWROOMDURUM](../tablolar/SHOWROOMDURUM.md) | Showroomda teşhirdeki stok miktarı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SMSAYARLAR](../tablolar/SMSAYARLAR.md) | SMS sağlayıcı ayarları (kullanıcı, parola, bayi kodu, API anahtarı; kimlik bilgisi, açık metin). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SUBE](../tablolar/SUBE.md) | Şube kartı — pratikte **satış kanalı / belge grubu** olarak kullanılıyor (restoranda 'Paket'/'Adisyon', e-ticarette pazar yeri adları, sipar | 17 | 2 | 3 | 2 | 1 | 3 | 6 | 6 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__AKTARIM](../tablolar/__AKTARIM.md) | 🟧 Pazar yeri / web senkron kuyruğu: kart (stok) ID'si, kanal (TRENDYOL, HB, ticimax, woo, proticaret…), işlem (insert/update/delete), önceli | 65.019 | 60 | 55 | 62 | 22 | 2 | 6 | 14.211 | 1 | – | 0 |
| ✏️ | 🟧 | [__FIRMASECENEKLER](../tablolar/__FIRMASECENEKLER.md) | 🟧 Yerel firma ayarları: son işlenen stok fişi/fatura satırı ID'leri, TürkVet kullanıcı/parola (kimlik bilgisi), belediye entegrasyonu, küçük | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 | – | 0 |
| ✏️ | 🟧 | [__KULLANICIMAILADRESLERI](../tablolar/__KULLANICIMAILADRESLERI.md) | 🟧 Kullanıcının ek e-posta adresleri (__MailAdresleriniGetir). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KULLANICIRAPOR](../tablolar/__KULLANICIRAPOR.md) | 🟧 Kullanıcıya açık rapor adları (V1, V2'de 1 satır). | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SECENEKLER](../tablolar/__SECENEKLER.md) | 🟧 Kullanıcı (kasa/terminal) başına GeraPOS ve cihaz ayarları: ÖKC/POS cihazı (Pavo, Hugin, Inpos IP/seri no/port), terazi ve yazıcılar, buto | 6 | 20 | 30 | 14 | 8 | 2 | 4 | 0 | 12 | – | 7 |

## Stok Fişi (sayım, fire, üretim, transfer, devir fişleri) (2)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [STOKFISI](../tablolar/STOKFISI.md) | Stok fişi başlığı — cari içermeyen stok hareketleri (devir, sayım, depo transferi, fire, sarf, üretim giriş/çıkış, sair giriş/çıkış); satırl | 848 | 0 | 2 | 0 | 23 | 9 | 22.896 | 1.961 | 67.124 | 4.822 | 21 |
| ✏️ | 🟦 | [STOKFISIDT](../tablolar/STOKFISIDT.md) | Stok fişi satırları — giren/çıkan miktar, maliyet, depo/lokasyon; eklenince STOKKART giren/çıkan ve maliyetini artımlı günceller, depo trans | 25.751 | 0 | 0 | 0 | 53 | 26 | 77.148 | 5.381 | 505.652 | 10.319 | 2.870 |

## Stok Kartı / Varyant / Barkod / Fiyat / Kategori (77)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ALTERNATIFSTOK](../tablolar/ALTERNATIFSTOK.md) | Stokların alternatifleri (muadil ürünler); ekleme/silmede rpr_STOKALTERNATIFLERI ve STOKKART.miAlternatifiVar trigger'la güncellenir. | 804 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOK](../tablolar/ALTSTOK.md) | Varyant (renk × beden) bazında stok hareketleri — fatura/irsaliye/stok fişi satırlarının varyant kırılımı; varyant mevcudu bu tablodan hesap | 31.468 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKBEDENTANIMI](../tablolar/ALTSTOKBEDENTANIMI.md) | Varyant beden tanımları (beden grubuna bağlı). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) | Varyant şablonunun 1. boyut değerleri (ör. beden ya da renk listesi); ALTSTOK/BARKOD.BOYUT1_FID buraya bakar. | 601 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) | Varyant şablonunun 2. boyut değerleri; ALTSTOK/BARKOD.BOYUT2_FID buraya bakar. | 2.436 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md) | Depo talep satırlarının varyant kırılımı (talep, onay, karşılanan, bekleyen miktarlar). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKDIKEY](../tablolar/ALTSTOKDIKEY.md) | Eski varyant dikey boyut tanımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKRENKTANIMI](../tablolar/ALTSTOKRENKTANIMI.md) | Varyant renk tanımları (renk grubuna bağlı). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) | Varyant şablonu (ör. 'Renk-Beden', marka-sezon beden seti); STOKKART.AltStokSablonu_FID buraya bakar, boyut değerleri ALTSTOKBOYUT1/2'de. | 532 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKYATAY](../tablolar/ALTSTOKYATAY.md) | Eski varyant yatay boyut tanımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ASORTI](../tablolar/ASORTI.md) | Asorti (beden seti/seri) başlığı — bir varyant şablonunda birlikte satılan beden dağılımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ASORTIDT](../tablolar/ASORTIDT.md) | Asorti satırları (boyut × miktar). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md) | Avantajlı ürün kampanya senaryoları (X alana Y indirim). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BARKOD](../tablolar/BARKOD.md) | Stok barkodları — bir stoğun birden fazla barkodu olabilir; barkod birim ve (varyantlı üründe) renk/beden boyutuna bağlıdır, tartılı ürün ba | 94.893 | 1 | 239 | 2 | 16 | 2 | 1.570 | 4.512 | 7 | 319 | 1.345 |
| ✏️ | 🟦 | [BEDENGRUBU](../tablolar/BEDENGRUBU.md) | Beden grupları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BEDENTANIMI](../tablolar/BEDENTANIMI.md) | Beden tanımları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md) | Stoğa özel birim çarpanı istisnaları; değişince FIYAT.AnaBirimCarpani güncellenir. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BIRIMTANIM](../tablolar/BIRIMTANIM.md) | Birim seti başlığı (ör. 'Adet', 'Kg', 'Koli-Adet') — bir stoğun kullanabileceği birimlerin grubu; birimler ve çarpanları BIRIMTANIMDT'de. | 9 | 2 | 4 | 2 | 3 | 7 | 15 | 6 | 11 | 12 | 23 |
| ✏️ | 🟦 | [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) | Birim setindeki birimler, ana birime çarpanları ve e-Fatura (UN/ECE) birim kodları. | 11 | 2 | 8 | 2 | 5 | 11 | 84 | 8 | 491 | 12 | 30 |
| ✏️ | 🟦 | [ETIKETBASLIK](../tablolar/ETIKETBASLIK.md) | Ekran etiketlerinin (form/nesne başlıkları) kullanıcı tarafından yeniden adlandırılması. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIFODEGERI](../tablolar/FIFODEGERI.md) | FIFO maliyet hesaplama sonuçları (hareket bazında kalan miktar, FIFO değeri, hareketli ortalama). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIYAT](../tablolar/FIYAT.md) | Fiyat listesi satırları — stok × fiyat grubu × birim (ve isteğe bağlı cari / cari grubu / stok grubu) için birim fiyat, indirim/zam yüzdesi  | 232.950 | 127 | 2.701 | 372 | 32 | 619 | 3 | 12.206 | 7.796 | 11 | 0 |
| ✏️ | 🟦 | [FIYATBAGLA](../tablolar/FIYATBAGLA.md) | Fiyat bağlantısı (anlaşma/kontrat) başlığı — cariyle belirli dönem/miktar/tutar için sabit fiyat anlaşması. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md) | Fiyat bağlantısı satırları (stok / stok grubu ve anlaşma fiyatı). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIYATBAGLANTISI](../tablolar/FIYATBAGLANTISI.md) | Fatura satırlarının hangi fiyat bağlantısından karşılandığı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FIYATGRUBU](../tablolar/FIYATGRUBU.md) | Fiyat listeleri (satış fiyatı, alış fiyatı, kanal fiyatları, KDV dahil/hariç listeler) — FIYAT satırları bir fiyat grubuna aittir. | 18 | 2 | 4 | 3 | 2 | 11 | 6 | 9 | 8 | 11 | 3 |
| ✏️ | 🟦 | [FIYATLST](../tablolar/FIYATLST.md) | Geçici fiyat listesi çalışma tablosu. Veri yok. | – | 0 | 0 | 0 | – | 0 | – | – | – | – | – |
| ✏️ | 🟦 | [GRPFIYAT](../tablolar/GRPFIYAT.md) | Eski grup fiyat hesaplama tablosu (cari grubu, çarpan, iskonto, yuvarlama). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GUNLUKFIYAT](../tablolar/GUNLUKFIYAT.md) | Günlük piyasa fiyatı ve uygulanacak fiyat (ör. et/sebze gibi günlük değişen ürünler). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [GUNLUKFIYATAYARLA](../tablolar/GUNLUKFIYATAYARLA.md) | Bir stoğun fiyatını başka stoğun günlük fiyatından formülle türetme tanımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [HEDIYEURUN](../tablolar/HEDIYEURUN.md) | Hediye ürün kampanya senaryoları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [INACTIVALTSTOK](../tablolar/INACTIVALTSTOK.md) | Pasif (satışa kapalı) varyant kombinasyonları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KTGRSTK](../tablolar/KTGRSTK.md) | Eski kategori ağacı tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MALIYET](../tablolar/MALIYET.md) | Maliyet raporu çalışma tablosu (alış-satış eşleştirme). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [MEMSTOKMIKTAR](../tablolar/MEMSTOKMIKTAR.md) | Bellek içi stok miktarı çalışma tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [OZELLIST](../tablolar/OZELLIST.md) | Genel amaçlı sözlük/lookup tablosu — stok grubu, marka, özel kodlar, cari grubu, belge özel kodları gibi bütün "seçmeli kod" değerleri TURU  | 1.391 | 23 | 430 | 3 | 92 | 12 | 213 | 236 | 492 | 61 | 632 |
| ✏️ | 🟦 | [PROMOSYON](../tablolar/PROMOSYON.md) | Promosyon tanımları (şart miktarı/tutarı, hediye ürün, N al M öde, n. ürün indirimi). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [RENKGRUBU](../tablolar/RENKGRUBU.md) | Renk grupları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [RENKTANIMI](../tablolar/RENKTANIMI.md) | Renk tanımları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_ALTSTOKTOPLAMLARI](../tablolar/rpr_ALTSTOKTOPLAMLARI.md) | Varyant mevcutlarının matris raporu (satır = boyut1, Y01..Yn = boyut2) — SP$AltStokToplamlariniHesapla doldurur. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_ALTSTOKTOPLAMLARI2](../tablolar/rpr_ALTSTOKTOPLAMLARI2.md) | Varyant mevcutlarının satır bazlı raporu (boyut1, boyut2, mevcut, birim, web'e gönderildi mi) — SP$AltStokToplamlariniHesapla2 doldurur. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS.md) | rpr_ALTSTOKTOPLAMLARI'nın bekleyen sipariş düşülmüş sürümü. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md) | rpr_ALTSTOKTOPLAMLARI2'nin bekleyen sipariş düşülmüş sürümü. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [Rpr_STOKALTERNATIFLERI](../tablolar/Rpr_STOKALTERNATIFLERI.md) | Alternatif stok ilişkilerinin seviyeli düzleştirilmiş rapor tablosu (ALTERNATIFSTOK trigger'ları doldurur). V1'deki adı rpr_STOKALTERNATIFLE | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SABLONETIKETDEGER](../tablolar/SABLONETIKETDEGER.md) | Stok etiket şablonu alanlarının seçenek değerleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STALTDTY](../tablolar/STALTDTY.md) | Eski stok-varyant eşleşme tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKBOYUT](../tablolar/STOKBOYUT.md) | Stoğun fiziksel ölçüleri (en, boy, yükseklik, ağırlık, alan, hacim, birim) — toptanda ebatlı ürünler, kargo/desi hesabı. | 1 | 0 | 7 | 0 | 3 | 241 | 31 | 0 | 58 | 0 | 71 |
| ✏️ | 🟦 | [STOKDETAYSABLON](../tablolar/STOKDETAYSABLON.md) | Stoğa özel teknik detay konu/açıklama çiftleri (ör. AYAKLIK=METAL). | 0 | 0 | 9 | 0 | 0 | 0 | 0 | 0 | 370 | 0 | 0 |
| ✏️ | 🟦 | [STOKETIKETSABLON](../tablolar/STOKETIKETSABLON.md) | Stok özellik (etiket) şablonu başlığı — ürün özellik setleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKETIKETSABLONDT](../tablolar/STOKETIKETSABLONDT.md) | Etiket şablonu alanları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [StokGrupDurum](../tablolar/StokGrupDurum.md) | Stok grubu satış durumu rapor tablosu (son satış günü, satış miktarı). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKKART](../tablolar/STOKKART.md) | Stok (ürün/hizmet malzeme) kartı — ürünün kimliği, birimi, KDV'si, kategorisi, özel kodları ve trigger'larla tutulan toplam giriş/çıkış ve m | 35.699 | 124 | 2.044 | 232 | 107 | 934 | 1.277 | 2.651 | 7.269 | 1.272 | 7.562 |
| ✏️ | 🟦 | [STOKKARTETIKETDEGER](../tablolar/STOKKARTETIKETDEGER.md) | Stokların etiket şablonu alan değerleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKKATEGORI](../tablolar/STOKKATEGORI.md) | Hiyerarşik stok kategori ağacı (web kategorisi / POS menü grubu); STOKKART.StokKategori_FID, StokKategori2_FID, StokKategori3_FID buraya bak | 209 | 10 | 15 | 22 | 9 | 1 | 1 | 20 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKKOLI](../tablolar/STOKKOLI.md) | Stoğun koli/paket parçaları (ör. mobilyada SOL/SAĞ parça) ve ölçüleri — sevkiyatta koli barkodu için. | 0 | 0 | 564 | 0 | 0 | 0 | 0 | 0 | 471 | 0 | 0 |
| ✏️ | 🟦 | [STOKMALFAZLASI](../tablolar/STOKMALFAZLASI.md) | Mal fazlası kuralları (X alana Y bedava). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟦 | [STOKMFMIKTAR](../tablolar/STOKMFMIKTAR.md) | Stok bazında mal fazlası miktarları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 | – |
| ✏️ | 🟦 | [STOKMUHKOD](../tablolar/STOKMUHKOD.md) | Stoğa özel muhasebe hesap kodları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKNOT](../tablolar/STOKNOT.md) | Stoğa ait uzun notlar. | 39 | 0 | 4 | 0 | 0 | 0 | 7 | 0 | 8 | 0 | 0 |
| ✏️ | 🟦 | [STOKRES](../tablolar/STOKRES.md) | Eski stok resmi tablosu (binary). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKRESIM](../tablolar/STOKRESIM.md) | Ürün (ve kategori) resimleri — dosya adı ve klasör bilgisi; vitrin resmi, varyant (renk) resmi ve web yayın durumu. | 84.265 | 0 | 2 | 0 | 0 | 0 | 0 | 139 | 545 | 3 | 1.474 |
| ✏️ | 🟦 | [STOKURETICIKODU](../tablolar/STOKURETICIKODU.md) | Tedarikçiye göre üretici/tedarikçi ürün kodları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [STOKUYARI](../tablolar/STOKUYARI.md) | Stok seçildiğinde gösterilecek uyarı mesajları. | 0 | 0 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKIMURUN](../tablolar/TAKIMURUN.md) | Takım (set/paket) ürün bileşenleri — bir takım stoğunun hangi alt stoklardan, hangi miktarda ve birim fiyatla oluştuğu. | 0 | 0 | 3 | 0 | 0 | 0 | 4.287 | 0 | 2.539 | 191 | 0 |
| ✏️ | 🟦 | [YENIFIYAT](../tablolar/YENIFIYAT.md) | Toplu fiyat güncelleme ekranının çalışma tablosu (önceki/yeni alış, son satış, ortalama maliyet, yeni fiyat). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__ALTSTOKSABLONTANIM](../tablolar/__ALTSTOKSABLONTANIM.md) | Varyant şablon türleri sözlüğü (5 sabit kayıt, tüm DB'lerde aynı). | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | – | 5 |
| ✏️ | 🟧 | [__BARKODFIYAT](../tablolar/__BARKODFIYAT.md) | Barkoda özel fiyatlar (barkod × fiyat grubu). | 42 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__BARKODYAZDIR](../tablolar/__BARKODYAZDIR.md) | Barkod etiketi yazdırma kuyruğu (stok, barkod, tür, adet). | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) | Verim fiyat grubu ↔ web sitesi/pazar yeri fiyat alanı eşlemesi (VerimFiyat → ProFiyat, ör. 'AmazonFiyati'). | 15 | 0 | 0 | 0 | 0 | 0 | 5 | 5 | 0 | – | 0 |
| ✏️ | 🟧 | [__SABLONETIKETDEGER_WIZARDLOOKUPS](../tablolar/__SABLONETIKETDEGER_WIZARDLOOKUPS.md) | Etiket değerlerinin pazar yeri ürün sihirbazı seçenekleriyle eşlemesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKETIKETDT_WIZARDITEMS](../tablolar/__STOKETIKETDT_WIZARDITEMS.md) | Etiket alanlarının pazar yeri sihirbaz alanlarıyla eşlemesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKETIKETSABLON_WIZARDGROUPS](../tablolar/__STOKETIKETSABLON_WIZARDGROUPS.md) | Etiket şablonlarının pazar yeri sihirbaz gruplarıyla eşlemesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKARTETIKETDEGER_WIZARDVALUES](../tablolar/__STOKKARTETIKETDEGER_WIZARDVALUES.md) | Stok etiket değerlerinin pazar yeri sihirbaz değerleriyle eşlemesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKARTTAKIMALTERNATIF](../tablolar/__STOKKARTTAKIMALTERNATIF.md) | Takım ürün bileşenleri için alternatif stoklar. | 0 | 0 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKOLIDETAY](../tablolar/__STOKKOLIDETAY.md) | Koli içeriği (koli × stok × miktar). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKOLI_ICERIK](../tablolar/__STOKKOLI_ICERIK.md) | Koli içerik listesi (stok kodu/adı, miktar, barkod). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKKOLI_PAKETLEME](../tablolar/__STOKKOLI_PAKETLEME.md) | Üretimde koli paketleme takibi (paketlenen/paketlenecek/kalan). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7.050 | – | 0 |

## Yemek Platformları (Yemeksepeti, Trendyol Yemek, Getir) (9)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟧 | [__GETIROZELLIK](../tablolar/__GETIROZELLIK.md) | Restoran ürün opsiyonu ↔ Getir Yemek option ID eşleştirmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__GETIRSECENEKLER](../tablolar/__GETIRSECENEKLER.md) | Getir Yemek ayarları — aktif, uygulama ve restoran gizli anahtarları (açık metin), yeni müşteri carilerinin hesap kodu öneki. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__GETIRSTOK](../tablolar/__GETIRSTOK.md) | Getir Yemek menü ürünleri ve Verim stok eşleştirmesi (Getir ürün ID, ad, açıklama, onay durumu, fiyat). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TYYEMEKSECENEKLER](../tablolar/__TYYEMEKSECENEKLER.md) | Trendyol Yemek ayarları — satıcı ID, API key, API secret (açık metin), teslim süresi (dk). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TYYEMEKSTOK](../tablolar/__TYYEMEKSTOK.md) | Verim stok kartı ↔ Trendyol Yemek ürünü eşleştirmesi (ürün ID, restoran ID). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YEMEKSEPETIOZELLIK](../tablolar/__YEMEKSEPETIOZELLIK.md) | Restoran ürün opsiyonu (__STOKFATURASABLONU) ↔ Yemeksepeti 'option' ID eşleştirmesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YEMEKSEPETISECENEKLER](../tablolar/__YEMEKSEPETISECENEKLER.md) | Yemeksepeti (eski entegrasyon, v1) bağlantı ayarları — kullanıcı adı, şifre, katalog adı, kategori ID. Şifre açık metin. İncelenen DB'lerde  | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YEMEKSEPETISTOKKART](../tablolar/__YEMEKSEPETISTOKKART.md) | Verim stok kartı ↔ Yemeksepeti menü ürünü eşleştirmesi (Yemeksepeti ürün ID'si ve adı). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YEMEKSEPETIV2SECENEKLER](../tablolar/__YEMEKSEPETIV2SECENEKLER.md) | Yemeksepeti v2 (Delivery Hero POS entegrasyonu) ayarları — kullanıcı adı, şifre, RemoteId (restoran ID'si), Secret, ChainCode. Kimlik bilgil | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## e-Fatura / e-Arşiv / e-İrsaliye (18)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BELGETEKNIKDETAY](../tablolar/BELGETEKNIKDETAY.md) | Sipariş/irsaliye/fatura satırına ait teknik detay metni (e-belgede satır açıklaması olarak); UUID ile satıra bağlanır. | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟦 | [EBELGEBILGISI](../tablolar/EBELGEBILGISI.md) | Belgeye özel e-belge alıcı bilgisi (cari kartından farklı ünvan, VKN, adres, e-posta, e-fatura posta kutusu) — perakende/tek seferlik alıcıl | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟦 | [EFAKTARAYAR](../tablolar/EFAKTARAYAR.md) | Gelen e-faturaları Verim'e aktarma ayarları (tedarikçi VKN bazında ürün eşleştirme kıstası, stok açılsın mı, birim). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURA](../tablolar/EFATURA.md) | Gelen (alış) e-faturaların başlık aktarım tablosu — entegratörden çekilen faturanın Verim faturasına dönüştürülmeden önceki hali. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURADT](../tablolar/EFATURADT.md) | Gelen e-fatura satırları ve stok eşleştirmesi (StokVar, Kistas, StokAc). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAEKVERGI](../tablolar/EFATURAEKVERGI.md) | Gelen e-faturanın ek vergileri (ÖTV, ÖİV, damga…). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAIADE](../tablolar/EFATURAIADE.md) | İade faturasının referans aldığı orijinal fatura(lar) — GİB iade faturasında 'BillingReference' için (fatura no, tarih). V21'de 74 kayıt. | 76 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAKDVOTV](../tablolar/EFATURAKDVOTV.md) | Satır bazında KDV muafiyet sebebi ve ÖTV türü/kodu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAMAIL](../tablolar/EFATURAMAIL.md) | Carinin birden çok e-fatura posta kutusu (alias) / e-posta adresi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAOTVTIPI](../tablolar/EFATURAOTVTIPI.md) | ÖTV tipleri ve GİB kodları (firma DB kopyası; asıl liste VerimSQL.EFATURAOTVTIPI). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFATURAVERGI](../tablolar/EFATURAVERGI.md) | Fatura satırı bazında ek vergi/muafiyet kayıtları (vergi türü, oran, tutar, muafiyet kodu, KDV'ye etkisi). Satır silinince silinir. Veri yok | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| ✏️ | 🟦 | [EFatura_Ayarlari](../tablolar/EFatura_Ayarlari.md) | e-Fatura modülü ayar anahtarları (alan adı / açıklama). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EFTESVIKBILGILARI](../tablolar/EFTESVIKBILGILARI.md) | Yatırım teşvik belgeli e-fatura satır bilgileri (harcama tipi kodu, makine adı/ID, teçhizat sıra no). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [EIRSALIYEBILGILERI](../tablolar/EIRSALIYEBILGILERI.md) | e-İrsaliye taşıma bilgileri — taşıyıcı türü (FIRMA/SAHIS), taşıyıcı ünvan/VKN, şoför ad-soyad, plaka, dorse plakası, boş/dolu kg, senaryo (T | 87 | 0 | 16 | 0 | 0 | 0 | 38 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [E_SERI](../tablolar/E_SERI.md) | e-belge seri tanımları — tür (E-Fatura, E-Arsiv, E-Irsaliye), 3 harfli seri, varsayılan. | 1 | 0 | 0 | 0 | 0 | 5 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__EFATURAESLESTIR](../tablolar/__EFATURAESLESTIR.md) | Gelen e-faturadaki ürün adı ↔ Verim stok kartı eşleştirme hafızası (bir kez eşleştirilen ad bir sonraki aktarımda otomatik eşlenir). V21'de  | 438 | 2 | 0 | 0 | 0 | 0 | 833 | 436 | 0 | – | 2.836 |
| ✏️ | 🟧 | [__EFATURAIPTAL](../tablolar/__EFATURAIPTAL.md) | İptal edilen e-faturaların/e-arşivlerin UUID listesi (V21'de 71). | 71 | 0 | 0 | 0 | 0 | 0 | 30 | 847 | 0 | – | 16 |
| ✏️ | 🟧 | [__EFATURAKAYIT](../tablolar/__EFATURAKAYIT.md) | Hangi faturanın hangi uygulamadan e-belgeye gönderildiği/kaydedildiği ('GeraPOS'). | 0 | 3 | 0 | 94 | 0 | 1 | 0 | 0 | 0 | – | 0 |

## Üretim / Reçete / Fason / Kalite (67)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ALTSTOKMAMUL](../tablolar/ALTSTOKMAMUL.md) | Çekirdek: alt stoklu (beden/renk) mamulün üretim satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md) | Çekirdek: reçete satırının alt stok (beden/renk) kırılımı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md) | Çekirdek: üretim satırının alt stok kırılımı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ASAMARCT](../tablolar/ASAMARCT.md) | Çekirdek: reçetenin aşamaları. Boş; yerine 🟧 __ASAMAURTRCT. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ASAMAURT](../tablolar/ASAMAURT.md) | Çekirdek: üretim emrinin aşamaları. Boş; yerine 🟧 __ASAMAURT. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FASON](../tablolar/FASON.md) | Çekirdek: fason (dışarıya yaptırılan iş) başlığı. Boş; yerine 🟧 __FASON. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [FASONDT](../tablolar/FASONDT.md) | Çekirdek: fason satırları; silinince TGR_FasonDT_After_Delete bağlı dekont ve stok fişini siler. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KALITEHATAKOD](../tablolar/KALITEHATAKOD.md) | Çekirdek: kalite hata kodları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KALITEKONTROL](../tablolar/KALITEKONTROL.md) | Çekirdek: kalite kontrol kaydı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KALITEKONTROLHAREKET](../tablolar/KALITEKONTROLHAREKET.md) | Çekirdek: kalite kontrol hareketleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [KALITEKONTROLRESIM](../tablolar/KALITEKONTROLRESIM.md) | Çekirdek: kalite kontrol fotoğrafları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIM](../tablolar/URETIM.md) | Çekirdek üretim emri. Hiçbir müşteride kullanılmıyor (0 satır); üretim 🟧 __URETIM ile yürüyor. Trigger'ları (TGR_Uretim_*) sipariş satırının | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMASAMA](../tablolar/URETIMASAMA.md) | Çekirdek: üretim aşama hareketi. Boş; yerine 🟧 __URETIMASAMA. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) | Çekirdek: aşama adları. Boş; yerine 🟧 __URETIMASAMAADI. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMBANDI](../tablolar/URETIMBANDI.md) | Çekirdek: üretim bandı/hattı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMDT](../tablolar/URETIMDT.md) | Çekirdek: üretim emri satırları. Boş; yerine 🟧 __URETIMDT. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMGOREVSIRA](../tablolar/URETIMGOREVSIRA.md) | Çekirdek: üretim görev sırası. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md) | Çekirdek: üretimde kullanılan lotlar; trigger'ları LOT/LOTHAREKET'i günceller. Boş (lot takibi hiçbir müşteride yok). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMMAMUL](../tablolar/URETIMMAMUL.md) | Çekirdek: üretimin çoklu mamul çıktıları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMPLAN](../tablolar/URETIMPLAN.md) | Çekirdek: üretim planı başlığı. Boş; Elitra 🟧 __URETIMPLANLAMA kullanıyor. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMPLANDT](../tablolar/URETIMPLANDT.md) | Çekirdek: üretim planı satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMPLANMAMUL](../tablolar/URETIMPLANMAMUL.md) | Çekirdek: planın mamulleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCT](../tablolar/URETIMRCT.md) | Çekirdek üretim reçetesi. Yalnız Elitra'da 308 satır (eski kullanım); asıl reçeteler 🟧 __URETIMRCT'de. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 308 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCTDT](../tablolar/URETIMRCTDT.md) | Çekirdek reçete satırları. Yalnız Elitra'da 334 satır. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 334 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md) | Çekirdek: reçete satırının alt satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCTMAMUL](../tablolar/URETIMRCTMAMUL.md) | Çekirdek: reçetenin yan ürünleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMRCTSURECLER](../tablolar/URETIMRCTSURECLER.md) | Çekirdek: reçete süreçleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSIPARIS](../tablolar/URETIMSIPARIS.md) | Çekirdek: üretim ↔ sipariş bağlantısı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSIRASI](../tablolar/URETIMSIRASI.md) | Çekirdek: üretim sırası. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSTOKDETAY](../tablolar/URETIMSTOKDETAY.md) | Çekirdek: üretim stok detayı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSURECI](../tablolar/URETIMSURECI.md) | Çekirdek: üretim süreci şablonu. Boş; yerine 🟧 __URETIMSURECI. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URETIMSURECIDT](../tablolar/URETIMSURECIDT.md) | Çekirdek: süreç aşamaları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [URTASAMAHAREKETI](../tablolar/URTASAMAHAREKETI.md) | Çekirdek: aşama başlangıç/bitiş hareketi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__ASAMADT](../tablolar/__ASAMADT.md) | 🟧 Aşama detayı (Elitra 7, Brango 5 satır). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7 | – | 5 |
| ✏️ | 🟧 | [__ASAMAURT](../tablolar/__ASAMAURT.md) | 🟧 İş emrinin aşamaları (aşama adı, sıra, süre); emir açılınca reçetenin __ASAMAURTRCT satırlarından kopyalanır. Tamamlanınca __URETIM_INSERT | 0 | 0 | 0 | 0 | 0 | 1 | 47 | 0 | 17.458 | – | 6.357 |
| ✏️ | 🟧 | [__ASAMAURTRCT](../tablolar/__ASAMAURTRCT.md) | 🟧 Reçetenin aşamaları (aşama adı, sıra, birim süre). Elitra 86.911, Brango 46.971. Mezbahada aşama adı operatör adı olarak kullanılmış. | 0 | 0 | 6 | 0 | 2 | 2 | 197 | 0 | 86.911 | – | 46.971 |
| ✏️ | 🟧 | [__CALISMASURESI](../tablolar/__CALISMASURESI.md) | 🟧 Aşama başına çalışma takvimi/süre (__CalismaSuresiKalan okur). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPOTALEPURETIM](../tablolar/__DEPOTALEPURETIM.md) | 🟧 Üretim için depo talebi bağlantısı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FASON](../tablolar/__FASON.md) | 🟧 Fason fişi: verilen (UR_VerilenFason: hammaddeyi fasoncuya gönder) / alınan (UR_AlınanFason); cari, mamul, miktar, fason ücreti, hizmet ka | 0 | 0 | 0 | 0 | 0 | 0 | 1.252 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FASONATAMA](../tablolar/__FASONATAMA.md) | 🟧 Fason fişi ↔ üretim emri ataması. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md) | 🟧 Fasoncudan geri çekilen mamul (giriş stok fişi satırı, fatura satırı, fason ücreti). Insert trigger'ı emrin GERCEKLESENURT'unu, sipariş re | 0 | 0 | 0 | 0 | 0 | 0 | 1.251 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md) | 🟧 Fasoncuya verilen hammadde satırları (stok, miktar, birim fiyat). adım 4.660. | 0 | 0 | 0 | 0 | 0 | 0 | 4.660 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KALITEKONTROLSABLON](../tablolar/__KALITEKONTROLSABLON.md) | 🟧 Kalite kontrol şablonu. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KALITEKONTROLSABLONDT](../tablolar/__KALITEKONTROLSABLONDT.md) | 🟧 Kalite kontrol şablonu maddeleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KALITEKONTROLSABLONDTVERI](../tablolar/__KALITEKONTROLSABLONDTVERI.md) | 🟧 Kalite kontrol maddesi seçenekleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KALITEKONTROLSONUC](../tablolar/__KALITEKONTROLSONUC.md) | 🟧 Kalite kontrol sonuçları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__RECETEMALIYET](../tablolar/__RECETEMALIYET.md) | 🟧 Reçete maliyet geçmişi (reçete, tarih, maliyet). Elitra 1.670, adım 257, Brango 71. | 0 | 0 | 0 | 0 | 0 | 0 | 257 | 0 | 1.670 | – | 71 |
| ✏️ | 🟧 | [__TOPLUURETIM](../tablolar/__TOPLUURETIM.md) | 🟧 Toplu üretim partisi: sipariş (takım) satırı ↔ parti no. Elitra 6.765 ('8-3' hafta-sıra), Brango 449 ('27-HAFTA'). Emir silinince __TGR_Ur | 0 | 0 | 5 | 0 | 0 | 1 | 0 | 0 | 6.765 | – | 449 |
| ✏️ | 🟧 | [__URETIM](../tablolar/__URETIM.md) | 🟧 Üretim emri (iş emri) başlığı: hangi reçeteyle hangi mamulden ne kadar üretilecek, ne kadarı gerçekleşti, hangi sipariş satırı için, hangi | 0 | 0 | 1 | 0 | 4 | 1 | 160 | 0 | 33.866 | – | 1.477 |
| ✏️ | 🟧 | [__URETIMASAMA](../tablolar/__URETIMASAMA.md) | 🟧 Üretim aşama hareketi: bir iş emrinin bir aşamada ne kadar işlendiği, operatör, başlangıç/bitiş zamanı. __UretimGirisCikisYap 'GCFIS' satı | 0 | 0 | 0 | 0 | 0 | 1 | 48 | 0 | 31.138 | – | 1.518 |
| ✏️ | 🟧 | [__URETIMASAMAADI](../tablolar/__URETIMASAMAADI.md) | 🟧 Aşama (iş istasyonu) sözlüğü: KUMAŞ KESİM, MONTAJ, BOYAHANE, KASA KAPLAMA… Elitra 16, Brango 8; mezbahada PARÇALAMA ve operatör adları. | 0 | 0 | 6 | 0 | 5 | 1 | 5 | 0 | 16 | – | 8 |
| ✏️ | 🟧 | [__URETIMBANDI](../tablolar/__URETIMBANDI.md) | 🟧 Üretim bandı (Brango 1). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 1 |
| ✏️ | 🟧 | [__URETIMBITTI](../tablolar/__URETIMBITTI.md) | 🟧 Tamamlanan emir × aşama (Uretim_FID, Asama_FID). __URETIM_INSERT/UPDATE yazar (sevkiyat türü 'Tartılı Sevkiyat' değilse ve gerçekleşen ≥ p | 0 | 0 | 5 | 0 | 0 | 0 | 40 | 0 | 16.861 | – | 30 |
| ✏️ | 🟧 | [__URETIMDT](../tablolar/__URETIMDT.md) | 🟧 İş emrinin hammadde satırları (emir açılınca reçeteden kopyalanır): stok/hizmet/alt reçete, miktar, birim, fiyat, ölçü değerleri. __Uretim | 0 | 0 | 0 | 0 | 0 | 1 | 882 | 0 | 465.395 | – | 13.678 |
| ✏️ | 🟧 | [__URETIMKONTROL](../tablolar/__URETIMKONTROL.md) | 🟧 Üretim kontrol kaydı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URETIMLOKASYON](../tablolar/__URETIMLOKASYON.md) | 🟧 Üretim lokasyonları (yalnız mezbaha V3, 4). | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URETIMOLCUTIPISABLON](../tablolar/__URETIMOLCUTIPISABLON.md) | 🟧 Ölçü tipi şablonu (pervaz ölçü tipleri; Elitra 1, Brango 1). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | – | 1 |
| ✏️ | 🟧 | [__URETIMOLCUTIPISABLONDT](../tablolar/__URETIMOLCUTIPISABLONDT.md) | 🟧 Ölçü tipi şablonu satırları ('DIŞ PERVAZDAN…'). | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | – | 5 |
| ✏️ | 🟧 | [__URETIMPLANLAMA](../tablolar/__URETIMPLANLAMA.md) | 🟧 Üretim planlaması: sipariş satırı, sıra, üretim parti no, satın alma onayı ve tarihi. Elitra 7.364. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7.364 | – | 7 |
| ✏️ | 🟧 | [__URETIMRCT](../tablolar/__URETIMRCT.md) | 🟧 Üretim reçetesi (ürün ağacı) başlığı: hangi mamul, hangi süreç (aşama şablonu), parametrik ölçüler (DEGER1-15), maliyet. Çekirdek URETIMRC | 0 | 0 | 3 | 0 | 11 | 2 | 392 | 0 | 55.387 | – | 19.930 |
| ✏️ | 🟧 | [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md) | 🟧 Reçete satırı: hammadde (stok), masraf/hizmet ya da alt reçete; miktar, birim, fiyat, ölçü formülü. Elitra 460.038, Brango 212.837. İş emr | 0 | 0 | 3 | 0 | 33 | 3 | 1.246 | 0 | 460.038 | – | 212.837 |
| ✏️ | 🟧 | [__URETIMRCTDTDT](../tablolar/__URETIMRCTDTDT.md) | 🟧 Reçete satırının alt satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URETIMRCTHESAPSABLONU](../tablolar/__URETIMRCTHESAPSABLONU.md) | 🟧 Ana reçete → alt reçete ölçü formülleri (Deger1-15Sablon: '[Kapı_En]-[…]', '[İç Pervaz Sağ]'). Yalnız Brango (7.565): alt parçaların ölçül | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 7.565 |
| ✏️ | 🟧 | [__URETIMRCTSURECLER](../tablolar/__URETIMRCTSURECLER.md) | 🟧 Reçete süreçleri. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__URETIMSURECI](../tablolar/__URETIMSURECI.md) | 🟧 Üretim süreci (aşama dizisi şablonu): kod, ad ('ÇELİK KAPI', 'KIRLENT ÜRETİM'). Reçetenin UretimSureci_FID'i. | 0 | 0 | 3 | 0 | 4 | 1 | 7 | 0 | 11 | – | 4 |
| ✏️ | 🟧 | [__URETIMSURECIDT](../tablolar/__URETIMSURECIDT.md) | 🟧 Sürecin sıralı aşamaları (SiraNo, aşama). | 0 | 0 | 6 | 0 | 7 | 1 | 5 | 0 | 20 | – | 20 |
| ✏️ | 🟧 | [__URTASAMAHAREKETI](../tablolar/__URTASAMAHAREKETI.md) | 🟧 Aşama başlama/bitiş olayları (emir, aşama, sıra, zaman, önceki zaman, durum, miktar); __UrtAsamaHareketiKaydet yazar, __UretimDetayli okur | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | – | 0 |

## İrsaliye (1)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [IRSALIYE](../tablolar/IRSALIYE.md) | İrsaliye başlığı — satırı ayrı tabloda değil FATURADT'dedir (FATURADT.Irsaliye_FID). Faturalı satışta fatura trigger'ı otomatik açar; tek ba | 76.950 | 13.985 | 69 | 14.345 | 13 | 3.524 | 17.190 | 10.101 | 3.973 | 1.756 | 6.267 |
