# Modül: Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar

!!! info "Modül özeti"
    Firma veritabanındaki ayar tabloları (çekirdek `SECENEK` firma geneli; 🟧 `__SECENEKLER` kullanıcı/terminal başına GeraPOS ve ÖKC cihaz ayarları; 🟧 `__FIRMASECENEKLER`), 🟧 senkron kuyruğu `__AKTARIM`, **bakım prosedürleri** (`SP$Bakim*`: artımlı tutulan cari/stok/kasa/banka/sipariş toplamlarını hareketlerden yeniden kurar), seri no üretimi ve genel yardımcı fonksiyonlar.
    Ayrıntı: **[Ayarlar, bakım ve günlükler](../../../akislar/sistem-log.md)**.


## Tablolar (20)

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

## View'lar (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_ANIMSAT](../viewler/View_ANIMSAT.md) | ANIMSAT listesi; görev sahibi/ekleyen adlarını VerimSQL.KULLANICI'dan okur. |
| ✏️ | 🟦 | [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md) | TABLODEGKISI + kaydın ilgili adı, tutarı ve işlem tipi (DOSYAADI'na göre CASE ile FATURA, CARIKART, KASAISLEM… alt sorguları). Kayıt başına  |

## Stored Procedure'ler (35)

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

## Trigger'lar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_SECENEK_After_Update](../triggerlar/TGR_SECENEK_After_Update.md) | SECENEK.MASRAFCARILERI değişirse tüm CRK_Masraf carilerin toplamını SP$BakimCariKartToplamlariTEK ile yeniden hesaplar. |

## Fonksiyonlar (6)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [fn_GenerateIndexScript](../fonksiyonlar/fn_GenerateIndexScript.md) | İndekslerin CREATE INDEX betiğini üretir (yönetim aracı). |
| ✏️ | 🟦 | [STRING_SPLIT_2014](../fonksiyonlar/STRING_SPLIT_2014.md) | SQL 2014 için STRING_SPLIT yerine geçen tablo fonksiyonu (virgülle böler). |
| ✏️ | 🟦 | [UpperFirstCharacter](../fonksiyonlar/UpperFirstCharacter.md) | Kelimelerin ilk harfini büyütür. |
| ✏️ | 🟧 | [__SPLITSTRING](../fonksiyonlar/__SPLITSTRING.md) | 🟧 Metni ayraçla bölen tablo fonksiyonu. |
| ✏️ | 🟧 | [__StripHTML](../fonksiyonlar/__StripHTML.md) | 🟧 Metinden HTML etiketlerini temizler (pazar yeri ürün açıklamaları için). |
| ✏️ | 🟧 | [__TurkceKarakterVeBoslukKaldir](../fonksiyonlar/__TurkceKarakterVeBoslukKaldir.md) | 🟧 Türkçe karakterleri Latin karşılığına çevirip boşlukları kaldırır (URL/kod üretimi). |
