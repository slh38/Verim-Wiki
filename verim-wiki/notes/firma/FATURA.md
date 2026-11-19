---
ozet: Alış, satış, iade, ihraç kayıtlı, müstahsil ve fiyat farkı faturalarının başlık kaydı; satırları FATURADT'dedir.
durum: taslak
kolonlar:
  Fatura_ID:
    genel: Birincil anahtar (identity).
  SevkAdres_FID:
    genel: Sevk adresi → ADRES (SevkAdres tablosu değil!).
    sektor:
      eticaret: Pazar yeri siparişinin teslimat adresi (%72 dolu).
  FaturaAdres_FID:
    genel: Fatura adresi → ADRES.
    sektor:
      eticaret: Pazar yeri siparişinin fatura adresi.
  PerFatura_FID:
    genel: Periyodik fatura şablonuna referans (→ PERFATURA).
    sektor:
      restoran: "**Masa ID'si** (→ __MASALAR). GeraPOS `__FaturaWebIslemleri` buraya @masaId yazar; PERFATURA ile ilgisi yoktur."
      mezbaha: Restoran ekranından kesilen faturalarda masa ID'si (%43).
      siparis: Web/mobil satışlarda masa/terminal ID'si.
  Plasiyer_FID:
    genel: Satış temsilcisi / garson → PLASIYER.
    sektor:
      restoran: "Adisyonu açan garson (KULLANICIVARSAYILAN.Plasiyer_FID'den gelir). Kapatırken değişebiliyor: 12→13 Kasım karşılaştırmasında kapanan 4 adisyonda 12/15 → 13 oldu (kapatan kullanıcının plasiyeri)."
  CariKart_FID:
    genel: Fatura carisi → CARIKART. İptal edilen faturada NULL yapılır (__FaturaIptal).
  FATURANO:
    genel: Belge (fatura) numarası. Seri öneki + sayaç; SP$GetLastSeriNo / __SonSeriNoGetir ile üretilir. e-Faturada GİB numarası formatındadır (3 harf + yıl + 9 hane).
  ISLEMTIPI:
    genel: İşlem tipinin metin açıklaması (VerimSQL.ISLEMKODU.Aciklama, varchar(25) — 'İhraç Kayıtlı Satış Fatur' gibi KESİK değerler olur). Programatik işlemlerde ISLEMKODU kullanın.
  TARIH:
    genel: Fatura tarihi (saat kısmı 00:00; saat ayrı SAAT kolonunda).
  DONEM:
    genel: Ay adı (Türkçe, ör. 'Kasım'). DONEMNO ile birlikte raporlama dönemi.
  HESAPKODU:
    genel: Carinin hesap kodu (CARIKART.HESAPKODU kopyası — denormalize).
    sektor:
      eticaret: Pazar yeri carisi (ör. TRENDYOL00001) ya da müşteri bazlı kod.
      restoran: Genelde tek perakende cari ('00001').
      mezbaha: Üretici/çiftçi cari kodları (AS00003…).
  BELGESERI:
    genel: Belge seri kısa kodu (varchar 5).
    sektor:
      restoran: Sayısal değerler (masaüstü POS); anlamı doğrulanacak.
      toptan: Seri harfleri (TRA, TRF…).
  BELGENO:
    genel: Belge numarası (karşı tarafın belge no'su ya da iç sıra).
    sektor:
      restoran: "**Mutfak ekranı sıra numarası**: o güne ait fatura sayısı + 1 (__FaturaIslemleri / __FaturaWebIslemleri)."
  OZELKOD:
    genel: Serbest özel kod metni; OzelKod_FID'nin metin karşılığı.
    sektor:
      eticaret: "**Pazar yeri kısa kodu**: TRD (Trendyol), HB (Hepsiburada), N11, TCMX (Ticimax), IDEFIX, PZRM (Pazarama)."
  KDV:
    genel: Toplam KDV tutarı.
  ACIKLAMA:
    genel: Serbest açıklama (100).
    sektor:
      eticaret: Pazar yeri sipariş/paket numarası.
      restoran: "'Masa 101 siparişi' gibi masa bilgisi ya da müşteri adı."
      siparis: GeraPOSWeb test açıklamaları.
  ACIKLAMA2:
    genel: İkinci açıklama (100). GeraPOS web satışında NULL yazılır.
    sektor:
      eticaret: Pazar yeri ikincil sipariş/paket numarası (%72).
  ACIKLAMA3:
    genel: Üçüncü açıklama — satış kaynağını belirten etiket olarak kullanılır. __FATURA_INSERT trigger'ı bu değeri bağlı siparişin ACIKLAMA3'üne kopyalar.
    sektor:
      eticaret: 16 haneli kargo/paket takip no ya da 'Hızlı Satış'.
      restoran: "'AdisyonFisi'."
      siparis: "'Mobilden gelen fatura' / 'Webden gelen fatura' (GeraPOSWeb)."
      mezbaha: "'AdisyonFisi', 'Sakadat' gibi işlem etiketleri."
  ACIKLAMA4:
    genel: Dördüncü açıklama — belge alt türü etiketi.
    sektor:
      restoran: "**Açık adisyon işareti**: 'AdisyonFisi' + KAPATMA='-' = masada açık hesap. __PaketServis*Kapat ile kapatılınca '' yapılır (masaüstünden kapatılanlarda 'AdisyonFisi' kalabilir; açıklık için KAPATMA'ya da bakılmalı)."
      mezbaha: "'AdisyonFisi', 'Fason'."
      toptan: "'AdisyonFisi', 'BekletilenSatis' (bekletilen/askıya alınmış satış)."
  MASRAF:
    genel: Belgeye eklenen masraf tutarı.
  INDIRIM:
    genel: Toplam indirim tutarı (satır + dip iskonto).
  TOPLAM:
    genel: KDV hariç mal/hizmet toplamı (iskonto öncesi brüt).
  ARATOPLAM:
    genel: Ara toplam (KDV hariç, iskonto sonrası).
  NETBORC:
    genel: Cariye borç yazılan net tutar (satış faturası). Belge dövizinde.
  NETALACAK:
    genel: Cariye alacak yazılan net tutar (alış / satış iadesi faturası).
  TLBORC:
    genel: NETBORC'un TL karşılığı. Trigger'lar CARIKART.TLBORC'a ekler.
  TLALACAK:
    genel: NETALACAK'ın TL karşılığı.
  DOVIZBORC:
    genel: Cari dövizi cinsinden borç. Trigger'lar CARIKART.BORC'a ekler.
  DOVIZALACAK:
    genel: Cari dövizi cinsinden alacak. Trigger'lar CARIKART.ALACAK'a ekler.
  Borc:
    genel: Borç tutarı (yeni alan; NETBORC ile aynı değer).
  Alacak:
    genel: Alacak tutarı (yeni alan; NETALACAK ile aynı değer).
  PARABIRIMI:
    genel: Belge para birimi (TL, $, EUR…).
  ISLEMKURU:
    genel: Belge döviz kuru (dövizli faturada dolu).
  CARIKURU:
    genel: Cari döviz kuru.
  CARIDOVIZI:
    genel: Carinin hesap dövizi.
  KDVDAHIL:
    genel: Eski alan, kullanılmıyor. Yerine KdvDurumKodu.
  KdvDurumKodu:
    genel: "'Kdv_Dahil' ya da 'Kdv_Haric' — birim fiyatların KDV dahil girilip girilmediği."
  KAPATMA:
    genel: Faturanın kapatma (ödeme) şekli.
    sektor:
      restoran: "**Ödeme şekli / kapanış durumu**: '-' = açık adisyon, 'Nakit', 'Pos Kart', '#Muhtelif' (parçalı ödeme). __PaketServisNakitKapat / KrediKapat / ParcaliKapat yazar."
      eticaret: Hızlı satışlarda ödeme şekli.
      toptan: "'Banka Havalesi', 'Nakit', '-'."
  VADESI:
    genel: Vade tarihi (GeraPOS web satışında CARIKART.VADEGUNU eklenerek hesaplanır).
  SAAT:
    genel: Fatura saati.
  YAZDIRMA:
    genel: Yazdırılma sayısı/işareti.
  SAYFA:
    genel: Yazdırma sayfa/şablon numarası.
  SEVKTARIHI:
    genel: Sevk tarihi.
  SATICI:
    genel: Eski satıcı adı alanı (boş). View_FATURA SATICI'yı PLASIYER.KISAADI'dan getirir.
  FATURAMALIYETI:
    genel: Faturadaki malların toplam maliyeti.
  OTV:
    genel: Toplam ÖTV.
  TEVKIFAT:
    genel: Tevkifatlı fatura mı.
  TEVKIFAT_KDVSI:
    genel: Tevkif edilen KDV tutarı.
  KDVeksiTEVKIFAT:
    genel: KDV − tevkifat (hesaplanan kolon).
  Tevk_Payi:
    genel: Tevkifat oranı payı (ör. 2/3 → 2).
  Tevk_Paydasi:
    genel: Tevkifat oranı paydası (ör. 2/3 → 3).
  TevkifatKodu:
    genel: GİB tevkifat türü kodu.
  HESAPADI:
    genel: Cari ünvanı (CARIKART.HESAPADI kopyası).
  Depolar_FID:
    genel: Çıkış/giriş deposu → DEPOLAR.
  SECIM:
    genel: Ekranda toplu seçim işareti (geçici UI alanı).
  ISLEMKODU:
    genel: "**İşlem kodu** (VerimSQL.ISLEMKODU.ReferansAdi): FT_Satis, FT_Alis, FT_SatisIade, FT_AlisIade, FT_SatisIK, FT_AlisIK, FT_Ihracat, FT_Mustahsil, FT_VerilenFF, FT_AlinanFF. Tüm iş mantığı bu koda göre çalışır."
  DONEMNO:
    genel: "'YYYY_AA' biçiminde dönem (ör. 2026_11)."
  STOPAJORANI:
    genel: Stopaj oranı (müstahsil makbuzu / serbest meslek).
  STOPAJ:
    genel: Stopaj tutarı. Müstahsilde ayrıntı MUSTAHSIL tablosundadır.
  ONAY:
    genel: "Onay işareti ('+' = onaylı)."
    sektor:
      mezbaha: "Müstahsil makbuzunda '+' = kesim onaylandı. GeraPOSWeb onaylı makbuzun hayvanlarını kesim listesinden çıkarır (KesilmemisHayvanGetir, OnaysizKesimleriGetir). V3 %14."
  OzelKod_FID:
    genel: Özel kod → OZELLIST.
    sektor:
      eticaret: Pazar yeri (OZELLIST'teki TRD/HB/... kaydı).
  ToplamMiktar:
    genel: Satır miktarları toplamı.
  ToplamReferansMiktar:
    genel: Ana birime çevrilmiş (REFCARP) miktar toplamı.
  GC_Tipi:
    genel: "Giriş/Çıkış tipi: 1 = giriş (alış, satış iadesi), 2 = çıkış (satış, alış iadesi). DİKKAT: __FaturaWebIslemleri satışlarda da 1 yazar."
  Upt_Flg:
    genel: "Aktarım/senkron durum bayrağı. TGR_Fatura_After_Update yönetir: güncellenen kayıt 2 olur, 1→2 geçişinde tekrar 1'e çekilir. Pratikte hep 1."
  Iptal:
    genel: İptal edilmiş fatura (__FaturaIptal). İptalde satır miktarları 0'lanır, kasa/banka hareketi silinir, e-fatura alanları temizlenir.
  BakiyeBorc:
    genel: Kalan (kapatılmamış) borç — kullanılmıyor.
  BakiyeAlacak:
    genel: Kalan alacak — kullanılmıyor.
  Rota:
    genel: Rota (sevkiyat rotası) adı.
    sektor:
      restoran: "**Vardiya ID'si** (__VARDIYA.Vardiya_ID). __FaturaIslemleri / __FaturaWebIslemleri açık vardiyayı buraya yazar."
      eticaret: Hızlı satışta vardiya ID'si.
  Muhasebe:
    genel: Muhasebeye aktarım işareti.
  Sube_FID:
    genel: Şube → SUBE.
  UUID:
    genel: e-Fatura/e-Arşiv ETTN (GİB UUID). İptalde NULL yapılır.
  EFaturaNO:
    genel: "Entegratörden dönen e-belge numarası. e-Belge gönderilince FATURANO da bu numarayla eziliyor (Altın 12→13 Kasım karşılaştırması: 'FTS000000/013087' → GİB biçimli 16 karakter; aynı anda UUID ve EFaturaAltDurumu doldu). Kasım ayı faturalarının 715/1.222'sinde EFaturaNO = FATURANO."
  EFaturaDurumu:
    genel: "Entegratördeki durum metni: 'Kuyrukta', 'İşleniyor', 'Onaylandı', 'Onay Bekliyor', 'Cevap Verilmedi', 'UniCloud'…"
  EFaturaAltDurumu:
    genel: "Entegratör alt durum mesajı ya da belgeye özel kod. Uyumsoft kullanan Altın ve V21'de belge başına 10 karakterlik rastgele kod (e-belge gönderilince doluyor; muhtemelen belge erişim/doğrulama anahtarı, bu yüzden profilde maskeli). V8'de durum metni ('GİB'e iletildi', 'Kuyrukta')."
  EFaturaDurumKodu:
    genel: Entegratör sayısal durum kodu (100, 200, 1000, 1300…).
  EFaturaGIBCode:
    genel: GİB yanıt kodu.
  EFaturaTipi:
    genel: "GİB fatura tipi: SATIS, IADE, ISTISNA, IHRACKAYITLI, TEVKIFAT…"
  EFaturaTuru:
    genel: "GİB profil: TICARIFATURA, TEMELFATURA."
  EFaturaSenaryo:
    genel: "Gönderim senaryosu: EFATURA, EARSIV (bazı kurulumlarda 'EArşiv', 'EFatura' yazımı)."
  EarsivEmailiGonderildi:
    genel: e-Arşiv e-postası gönderildi mi.
  IrsaliyeNoGonder:
    genel: e-Faturada irsaliye numarası bilgisi gönderilsin mi.
  FaturaSeriGonder:
    genel: e-Faturada seri bilgisi gönderilsin mi.
  YeniIrsaliyeNO:
    genel: Otomatik oluşturulacak irsaliyenin numarası (doluysa TGR_FaturaDT_After_Insert seri üretmeden bunu kullanır).
  SevkEdilebilir:
    genel: Sevkiyat ekranlarında listelenebilir mi.
  Aktarim:
    genel: Başka sisteme (merkez/şube) aktarıldı mı.
  RetailFatura_FID:
    genel: Perakende (retail) fatura bağlantısı.
    sektor:
      restoran: "%23 dolu — muhtemelen hızlı satış/perakende fiş referansı (doğrulanacak)."
  Fatura_UUID:
    genel: İç benzersiz kimlik (NEWID). Satırlar FATURADT.Fatura_UUID ile, alt stok ALTSTOK.Fatura_UUID ile bağlanır. e-Fatura UUID'si DEĞİLDİR (o UUID kolonunda).
  FaturaDT_Sayisi:
    genel: Satır sayısı (önbellek).
  DipIsktOrani:
    genel: Dip iskonto oranı (%).
  VadeFarki:
    genel: Vade farkı tutarı.
  KargoGideri:
    genel: Kargo gideri (pazar yeri).
  KomisyonOrani:
    genel: Pazar yeri komisyon oranı.
  KomisyonGideri:
    genel: Pazar yeri komisyon tutarı.
  EkVergiler:
    genel: Ek vergiler toplamı.
  MFIndirim:
    genel: Mal fazlası indirimi.
  TesvikNo:
    genel: Yatırım teşvik belgesi no (e-fatura teşvik).
  TesvikTarihi:
    genel: Teşvik belgesi tarihi.
  SatirVerNo:
    genel: rowversion — eşzamanlılık kontrolü için.
sorular:
  - Restoranda BELGESERI'ye yazılan sayısal değerler (42, 36, 23…) neyi ifade ediyor?
  - RetailFatura_FID (Altıntabak'ta %23 dolu) hangi tabloya bakıyor?
  - e-Ticarette ACIKLAMA / ACIKLAMA2 / ACIKLAMA3'teki numaralar hangi pazar yeri alanlarına karşılık geliyor (sipariş no, paket no, kargo takip no)?
  - Mezbahada ONAY='+' ve ACIKLAMA3='Sakadat' hangi ekrandan geliyor?
kaynaklar:
  - "zaman karşılaştırması: data/compare/altin-20261112-20261113.json (KAPATMA '-'→ödeme şekli, FATURANO→e-belge no, Plasiyer_FID)"
  - TGR_FATURA_After_Insert, TGR_Fatura_After_Update, TGR_Fatura_After_Delete, TGR_Fatura_InsteadOf_Delete
  - __FaturaWebIslemleri, __FaturaIslemleri, __FaturaIptal
  - VerimSQL.ISLEMKODU
  - Profil verisi (6 firma DB)
---

## Ne işe yarar

Verim'deki **tüm fatura türlerinin** başlık kaydıdır. Türü `ISLEMKODU` belirler (bkz. [Fatura işlem kodları](../../../akislar/fatura.md#islem-kodlari)). Satırlar [FATURADT](FATURADT.md)'dedir. Faturanın stok hareketi için **otomatik bir IRSALIYE** de oluşturulur (FATURADT trigger'ı).

## Yazarken tetiklenen yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_FATURA_After_Insert` | CARIKART.BORC/ALACAK/TLBORC/TLALACAK'a fatura tutarlarını **ekler**, SONISLEMTRH'yi günceller |
| INSERT | `__FATURA_INSERT` | ACIKLAMA3 doluysa, ilk satırın bağlı olduğu SIPARIS'in ACIKLAMA3'üne kopyalar |
| UPDATE | `TGR_Fatura_After_Update` | Upt_Flg yönetimi; bağlı tek IRSALIYE'yi başlık alanlarıyla eşitler; cari değiştiyse eski cariden düşer yeniye ekler, tutar değiştiyse farkı uygular; BAGLIPROJEDT oranlarını günceller; `Iptal=1` ise LOTHAREKET/SERIHRKT siler |
| UPDATE | `__FATURA_UPDATE` | **Etkisiz** — koşulu (`<> '' AND IS NULL`) asla doğru olmaz |
| DELETE | `TGR_Fatura_InsteadOf_Delete` | İrsaliyeden gelmeyen satırları siler; irsaliyeden gelenlerin bağını koparır (Fatura_FID=NULL, ISLEMKODU=IR_*); STOKFISI/STOKFISIDT/SPSEVKIYAT bağlarını kaldırır; PUANHAREKET, IHRACATEVRAK, IHRACATSTOK siler; sonra faturayı siler |
| DELETE | `TGR_Fatura_After_Delete` | Cari bakiyelerden düşer; FATURA_DEL'e kopyalar; MUHHAREKET ve BAGLIPROJEDT siler; rpr_DELETEDRECORDS'a yazar; **satırı kalmamış TÜM irsaliyeleri siler** |
| DELETE | `__J_FATURA_DELETE` | Faturaya bağlı STOKFISI'leri ve satış faturasının "Fire Fişi"ni siler |

## Dikkat edilecekler (API için)

1. **Trigger'lar tek satır varsayar.** `SELECT @x = kolon FROM inserted` kalıbı kullanıldığından çok satırlı INSERT/UPDATE/DELETE'te sadece bir satır işlenir. **Faturalar her zaman tek tek yazılmalı.**
2. **Cari bakiyesi trigger ile tutulur.** CARIKART.BORC/ALACAK'ı elle güncellemeyin; fatura tutar alanlarını doğru doldurmak yeterli. Bozulursa `SP$BakimCariKartToplamlari*` ile yeniden hesaplanır.
3. **`Context_Info 0x55555`** oturumda ayarlıysa FATURA ve FATURADT update trigger'ları çalışmaz (Verim'in "trigger'ı atla" bayrağı).
4. `TGR_Fatura_After_Delete` içindeki `DELETE FROM IRSALIYE WHERE NOT EXISTS (… FATURADT …)` silinen faturayla sınırlı değildir; satırsız bütün irsaliyeleri temizler.
5. Fatura numarası `SP$GetLastSeriNo` / `__SonSeriNoGetir` ile üretilir; aynı anda iki kayıtta çakışma kontrolü yoktur.
6. `ISLEMTIPI` kesik olabilir; sorgularda `ISLEMKODU` kullanın.
7. İptal ≠ silme: iptal edilen fatura kalır, `Iptal=1`, `CariKart_FID=NULL`, satır miktarları 0.

## Sektöre göre kullanım özeti

| Sektör | Ayırt edici kullanım |
|---|---|
| E-ticaret (V21) | OZELKOD/OzelKod_FID = pazar yeri, ACIKLAMA/ACIKLAMA2 = sipariş/paket no, sevk ve fatura adresi dolu, e-Arşiv yoğun |
| Restoran (Altın, V2) | PerFatura_FID = masa, Rota = vardiya, BELGENO = mutfak sıra no, KAPATMA = ödeme şekli, ACIKLAMA3/4 = 'AdisyonFisi' |
| Mezbaha (V3) | FT_Mustahsil (müstahsil makbuzu), ONAY, 'Sakadat'/'Fason' etiketleri |
| Toptan/üretim (V8) | Dövizli fatura (ISLEMKURU), ihraç kayıtlı (FT_SatisIK), FATURAMALIYETI, VADESI, e-Fatura ağırlıklı |
