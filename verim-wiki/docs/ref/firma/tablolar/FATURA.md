# FATURA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Alış, satış, iade, ihraç kayıtlı, müstahsil ve fiyat farkı faturalarının başlık kaydı; satırları FATURADT'dedir.

## Açıklama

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

## Açık sorular

- Restoranda BELGESERI'ye yazılan sayısal değerler (42, 36, 23…) neyi ifade ediyor?
- RetailFatura_FID (Altıntabak'ta %23 dolu) hangi tabloya bakıyor?
- e-Ticarette ACIKLAMA / ACIKLAMA2 / ACIKLAMA3'teki numaralar hangi pazar yeri alanlarına karşılık geliyor (sipariş no, paket no, kargo takip no)?
- Mezbahada ONAY='+' ve ACIKLAMA3='Sakadat' hangi ekrandan geliyor?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Fatura_ID` 🔑 identity | int |  | Birincil anahtar (identity). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `SevkAdres_FID` | int | ✓ | Sevk adresi → ADRES (SevkAdres tablosu değil!).<br>**eticaret:** Pazar yeri siparişinin teslimat adresi (%72 dolu).<br>→ [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_ | **72.6** | · | · | · | · | · | **75.2** | **89.6** | · | · | · |
| 3 | `PerFatura_FID` | int | ✓ | Periyodik fatura şablonuna referans (→ PERFATURA).<br>**restoran:** **Masa ID'si** (→ __MASALAR). GeraPOS `__FaturaWebIslemleri` buraya @masaId yazar; PERFATURA ile ilgisi yoktur.<br>**mezbaha:** Restoran ekranından kesilen faturalarda masa ID'si (%43).<br>**siparis:** Web/mobil satışlarda masa/terminal ID'si.<br>→ [PERFATURA](../tablolar/PERFATURA.md) _(ad kuralından tahmin)_ | · | **100.0** | **76.3** | **100.0** | 42.9 | 0.1 | · | · | · | · | · |
| 4 | `Plasiyer_FID` | int | ✓ | Satış temsilcisi / garson → PLASIYER.<br>**restoran:** Adisyonu açan garson (KULLANICIVARSAYILAN.Plasiyer_FID'den gelir). Kapatırken değişebiliyor: 12→13 Kasım karşılaştırmasında kapanan 4 adisyonda 12/15 → 13 oldu (kapatan kullanıcının plasiyeri).<br>→ [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | **94.1** | **97.2** | **97.4** | **99.5** | · | 9.3 | **80.1** | **89.9** | 14.4 | · | 2.1 |
| 5 | `CariKart_FID` | int | ✓ | Fatura carisi → CARIKART. İptal edilen faturada NULL yapılır (__FaturaIptal).<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **99.6** | **100.0** | **100.0** | **100.0** | **100.0** | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 6 | `FATURANO` | varchar(20) | ✓ | Belge (fatura) numarası. Seri öneki + sayaç; SP$GetLastSeriNo / __SonSeriNoGetir ile üretilir. e-Faturada GİB numarası formatındadır (3 harf + yıl + 9 hane). | **100.0** | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `ISLEMTIPI` | varchar(25) | ✓ | İşlem tipinin metin açıklaması (VerimSQL.ISLEMKODU.Aciklama, varchar(25) — 'İhraç Kayıtlı Satış Fatur' gibi KESİK değerler olur). Programatik işlemlerde ISLEMKODU kullanın. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 8 | `TARIH` | datetime | ✓ | Fatura tarihi (saat kısmı 00:00; saat ayrı SAAT kolonunda). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 9 | `DONEM` | varchar(10) | ✓ | Ay adı (Türkçe, ör. 'Kasım'). DONEMNO ile birlikte raporlama dönemi. | **100.0** | **100.0** | **100.0** | **100.0** | **57.1** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 10 | `HESAPKODU` | varchar(20) | ✓ | Carinin hesap kodu (CARIKART.HESAPKODU kopyası — denormalize).<br>**eticaret:** Pazar yeri carisi (ör. TRENDYOL00001) ya da müşteri bazlı kod.<br>**restoran:** Genelde tek perakende cari ('00001').<br>**mezbaha:** Üretici/çiftçi cari kodları (AS00003…). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 11 | `BELGESERI` | varchar(5) | ✓ | Belge seri kısa kodu (varchar 5).<br>**restoran:** Sayısal değerler (masaüstü POS); anlamı doğrulanacak.<br>**toptan:** Seri harfleri (TRA, TRF…). | 0.1 | **98.8** | · | **97.7** | 21.4 | 0.7 | · | · | · | 0.1 | · |
| 12 | `BELGENO` | varchar(20) | ✓ | Belge numarası (karşı tarafın belge no'su ya da iç sıra).<br>**restoran:** **Mutfak ekranı sıra numarası**: o güne ait fatura sayısı + 1 (__FaturaIslemleri / __FaturaWebIslemleri). | 24.8 | **100.0** | **92.1** | **100.0** | 42.9 | 0.6 | 0.1 | · | · | · | 1.5 |
| 13 | `OZELKOD` | varchar(20) | ✓ | Serbest özel kod metni; OzelKod_FID'nin metin karşılığı.<br>**eticaret:** **Pazar yeri kısa kodu**: TRD (Trendyol), HB (Hepsiburada), N11, TCMX (Ticimax), IDEFIX, PZRM (Pazarama). | **71.8** | · | · | · | 14.3 | · | **81.5** | **89.6** | · | · | · |
| 14 | `KDV` | decimal(18,6) | ✓ | Toplam KDV tutarı. | **94.1** | **93.8** | **92.1** | **98.9** | **50.0** | **93.3** | **90.7** | **99.5** | 37.6 | 47.5 | 18.9 |
| 15 | `ACIKLAMA` | varchar(100) | ✓ | Serbest açıklama (100).<br>**eticaret:** Pazar yeri sipariş/paket numarası.<br>**restoran:** 'Masa 101 siparişi' gibi masa bilgisi ya da müşteri adı.<br>**siparis:** GeraPOSWeb test açıklamaları. | **73.5** | 0.3 | 34.2 | **92.9** | 21.4 | 30.2 | **81.4** | **89.8** | 11.0 | 5.9 | 31.2 |
| 16 | `MASRAF` | decimal(18,6) | ✓ | Belgeye eklenen masraf tutarı. | 0.1 | · | · | · | · | · | · | · | · | · | · |
| 17 | `INDIRIM` | decimal(18,6) | ✓ | Toplam indirim tutarı (satır + dip iskonto). | 16.0 | **78.8** | 21.1 | **59.5** | 7.1 | 0.1 | 0.8 | 0.5 | 21.7 | 33.0 | 0.3 |
| 18 | `TOPLAM` | decimal(18,6) | ✓ | KDV hariç mal/hizmet toplamı (iskonto öncesi brüt). | **99.9** | **100.0** | **100.0** | **100.0** | **78.6** | **99.8** | **95.0** | **100.0** | **99.1** | **99.8** | **99.4** |
| 19 | `NETBORC` | decimal(18,6) | ✓ | Cariye borç yazılan net tutar (satış faturası). Belge dövizinde. | **96.2** | **93.8** | **81.6** | **98.9** | **71.4** | **67.8** | **82.0** | **96.0** | 32.0 | 43.2 | 16.5 |
| 20 | `NETALACAK` | decimal(18,6) | ✓ | Cariye alacak yazılan net tutar (alış / satış iadesi faturası). | 3.7 | · | 18.4 | · | 7.1 | 32.0 | 18.0 | 4.0 | **67.1** | **56.5** | **82.9** |
| 21 | `PARABIRIMI` | varchar(5) | ✓ | Belge para birimi (TL, $, EUR…). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** |
| 22 | `ISLEMKURU` | decimal(18,6) | ✓ | Belge döviz kuru (dövizli faturada dolu). | 1.1 | · | · | · | 21.4 | 0.1 | 44.9 | 8.9 | 17.6 | 1.4 | 12.8 |
| 23 | `CARIKURU` | decimal(18,6) | ✓ | Cari döviz kuru. | 1.1 | · | · | · | · | · | 11.4 | 8.6 | 7.0 | 1.3 | 10.6 |
| 24 | `TLBORC` | decimal(18,6) | ✓ | NETBORC'un TL karşılığı. Trigger'lar CARIKART.TLBORC'a ekler. | **96.2** | **93.8** | **81.6** | **98.9** | **71.4** | **67.8** | **82.0** | **96.0** | 32.0 | 43.2 | 16.5 |
| 25 | `TLALACAK` | decimal(18,6) | ✓ | NETALACAK'ın TL karşılığı. | 3.7 | · | 18.4 | · | 7.1 | 32.0 | 18.0 | 4.0 | **67.1** | **56.5** | **82.9** |
| 26 | `DOVIZBORC` | decimal(18,6) | ✓ | Cari dövizi cinsinden borç. Trigger'lar CARIKART.BORC'a ekler. | **96.2** | **93.8** | **81.6** | **98.9** | **71.4** | **67.8** | **82.0** | **96.0** | 32.0 | 43.2 | 16.5 |
| 27 | `DOVIZALACAK` | decimal(18,6) | ✓ | Cari dövizi cinsinden alacak. Trigger'lar CARIKART.ALACAK'a ekler. | 3.7 | · | 18.4 | · | 7.1 | 32.0 | 18.0 | 4.0 | **67.1** | **56.5** | **82.9** |
| 28 | `KDVDAHIL` | varchar(5) | ✓ | Eski alan, kullanılmıyor. Yerine KdvDurumKodu. | · | · | · | · | · | · | · | · | · | · | · |
| 29 | `CARIDOVIZI` | varchar(5) | ✓ | Carinin hesap dövizi. | **100.0** | **100.0** | **100.0** | **100.0** | **85.7** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 30 | `KAPATMA` | varchar(20) | ✓ | Faturanın kapatma (ödeme) şekli.<br>**restoran:** **Ödeme şekli / kapanış durumu**: '-' = açık adisyon, 'Nakit', 'Pos Kart', '#Muhtelif' (parçalı ödeme). __PaketServisNakitKapat / KrediKapat / ParcaliKapat yazar.<br>**eticaret:** Hızlı satışlarda ödeme şekli.<br>**toptan:** 'Banka Havalesi', 'Nakit', '-'. | 19.7 | **92.3** | · | **98.8** | 35.7 | 0.2 | · | 2.5 | 5.8 | 12.7 | 17.4 |
| 31 | `VADESI` | datetime | ✓ | Vade tarihi (GeraPOS web satışında CARIKART.VADEGUNU eklenerek hesaplanır). | · | · | **76.3** | · | 7.1 | 16.3 | 0.9 | · | 9.7 | · | 0.1 |
| 32 | `KAPATMANO` | smallint | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 33 | `SAAT` | time | ✓ | Fatura saati. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 34 | `YAZDIRMA` | smallint | ✓ | Yazdırılma sayısı/işareti. | · | · | · | · | · | 15.0 | · | · | 0.1 | 14.3 | 0.2 |
| 35 | `SEVKTARIHI` | datetime | ✓ | Sevk tarihi. | · | · | · | · | · | · | · | · | · | · | · |
| 36 | `SATICI` | varchar(30) | ✓ | Eski satıcı adı alanı (boş). View_FATURA SATICI'yı PLASIYER.KISAADI'dan getirir. | · | · | · | · | · | · | · | · | · | · | · |
| 37 | `ACIKLAMA2` | varchar(100) | ✓ | İkinci açıklama (100). GeraPOS web satışında NULL yazılır.<br>**eticaret:** Pazar yeri ikincil sipariş/paket numarası (%72). | **72.2** | · | · | · | · | · | **73.5** | **89.2** | · | · | · |
| 38 | `ACIKLAMA3` | varchar(100) | ✓ | Üçüncü açıklama — satış kaynağını belirten etiket olarak kullanılır. __FATURA_INSERT trigger'ı bu değeri bağlı siparişin ACIKLAMA3'üne kopyalar.<br>**eticaret:** 16 haneli kargo/paket takip no ya da 'Hızlı Satış'.<br>**restoran:** 'AdisyonFisi'.<br>**siparis:** 'Mobilden gelen fatura' / 'Webden gelen fatura' (GeraPOSWeb).<br>**mezbaha:** 'AdisyonFisi', 'Sakadat' gibi işlem etiketleri. | **96.6** | 47.0 | **92.1** | **63.9** | 42.9 | 0.6 | **71.8** | **89.5** | · | · | · |
| 39 | `ACIKLAMA4` | varchar(100) | ✓ | Dördüncü açıklama — belge alt türü etiketi.<br>**restoran:** **Açık adisyon işareti**: 'AdisyonFisi' + KAPATMA='-' = masada açık hesap. __PaketServis*Kapat ile kapatılınca '' yapılır (masaüstünden kapatılanlarda 'AdisyonFisi' kalabilir; açıklık için KAPATMA'ya da bakılmalı).<br>**mezbaha:** 'AdisyonFisi', 'Fason'.<br>**toptan:** 'AdisyonFisi', 'BekletilenSatis' (bekletilen/askıya alınmış satış). | · | 46.8 | · | **63.9** | 42.9 | 0.1 | · | · | · | · | · |
| 40 | `FATURAMALIYETI` | decimal(18,6) | ✓ | Faturadaki malların toplam maliyeti. | 2.7 | · | 5.3 | · | · | **53.3** | 5.3 | **78.2** | **70.7** | **59.8** | **85.6** |
| 41 | `ARATOPLAM` | decimal(18,6) | ✓ | Ara toplam (KDV hariç, iskonto sonrası). | **99.9** | **93.8** | **100.0** | **98.9** | **78.6** | **99.8** | **95.0** | **100.0** | **99.1** | **99.7** | **99.4** |
| 42 | `OTV` | decimal(18,6) | ✓ | Toplam ÖTV. | · | · | · | · | · | · | · | · | · | · | · |
| 43 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ | Tevkif edilen KDV tutarı. | · | · | · | · | · | · | 0.4 | · | · | · | 0.7 |
| 44 | `TEVKIFAT` | bit | ✓ | Tevkifatlı fatura mı. | · | · | · | · | · | · | 0.4 | · | · | · | 0.8 |
| 45 | `HESAPADI` | varchar(75) | ✓ | Cari ünvanı (CARIKART.HESAPADI kopyası). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 46 | `Depolar_FID` | smallint | ✓ | Çıkış/giriş deposu → DEPOLAR.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 47 | `SATICIPRIMI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 48 | `SECIM` | bit | ✓ | Ekranda toplu seçim işareti (geçici UI alanı). | · | 12.2 | · | · | 28.6 | · | · | · | · | · | · |
| 49 | `ISLEMKODU` | varchar(25) | ✓ | **İşlem kodu** (VerimSQL.ISLEMKODU.ReferansAdi): FT_Satis, FT_Alis, FT_SatisIade, FT_AlisIade, FT_SatisIK, FT_AlisIK, FT_Ihracat, FT_Mustahsil, FT_VerilenFF, FT_AlinanFF. Tüm iş mantığı bu koda göre çalışır. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 50 | `DONEMNO` | varchar(10) | ✓ | 'YYYY_AA' biçiminde dönem (ör. 2026_11). | **100.0** | **100.0** | **100.0** | **100.0** | **57.1** | **100.0** | **99.6** | **100.0** | **100.0** | **100.0** | **100.0** |
| 51 | `STOPAJORANI` | decimal(18,6) | ✓ | Stopaj oranı (müstahsil makbuzu / serbest meslek). | · | · | · | · | · | · | · | · | · | · | · |
| 52 | `STOPAJ` | decimal(18,6) | ✓ | Stopaj tutarı. Müstahsilde ayrıntı MUSTAHSIL tablosundadır. | · | · | · | · | · | · | · | · | · | · | · |
| 53 | `SAYFA` | smallint | ✓ | Yazdırma sayfa/şablon numarası. | · | · | · | · | · | 14.9 | · | · | 0.1 | 14.3 | **96.2** |
| 54 | `ONAY` | varchar(1) | ✓ | Onay işareti ('+' = onaylı).<br>**mezbaha:** Müstahsil makbuzunda '+' = kesim onaylandı. GeraPOSWeb onaylı makbuzun hayvanlarını kesim listesinden çıkarır (KesilmemisHayvanGetir, OnaysizKesimleriGetir). V3 %14. | · | · | · | · | 14.3 | · | · | · | · | 0.2 | · |
| 55 | `KAPANMATRH` | datetime | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 56 | `KdvDurumKodu` | varchar(20) | ✓ | 'Kdv_Dahil' ya da 'Kdv_Haric' — birim fiyatların KDV dahil girilip girilmediği. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 57 | `OzelKod_FID` | int | ✓ | Özel kod → OZELLIST.<br>**eticaret:** Pazar yeri (OZELLIST'teki TRD/HB/... kaydı).<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **72.8** | · | · | · | · | · | **55.8** | **89.3** | · | · | **100.0** |
| 58 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 0.2 | · | · | · | · | · | · | · | · | · | · |
| 59 | `ToplamMiktar` | decimal(18,6) | ✓ | Satır miktarları toplamı. | **100.0** | **100.0** | **100.0** | **100.0** | **92.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 60 | `ToplamReferansMiktar` | decimal(18,6) | ✓ | Ana birime çevrilmiş (REFCARP) miktar toplamı. | **99.8** | **100.0** | **100.0** | **100.0** | **78.6** | **100.0** | **93.4** | **100.0** | **65.2** | **81.4** | 37.8 |
| 61 | `GC_Tipi` | smallint | ✓ | Giriş/Çıkış tipi: 1 = giriş (alış, satış iadesi), 2 = çıkış (satış, alış iadesi). DİKKAT: __FaturaWebIslemleri satışlarda da 1 yazar. | **100.0** | **100.0** | **100.0** | **100.0** | **78.6** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 62 | `FaturaAdres_FID` | int | ✓ | Fatura adresi → ADRES.<br>**eticaret:** Pazar yeri siparişinin fatura adresi.<br>→ [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_ | **72.5** | 0.1 | · | · | · | 0.1 | **75.2** | **89.6** | · | · | · |
| 63 | `Upt_Flg` | smallint | ✓ | Aktarım/senkron durum bayrağı. TGR_Fatura_After_Update yönetir: güncellenen kayıt 2 olur, 1→2 geçişinde tekrar 1'e çekilir. Pratikte hep 1. | **100.0** | **100.0** | **100.0** | **100.0** | **92.9** | **100.0** | **99.2** | **99.3** | **100.0** | **100.0** | **100.0** |
| 64 | `Iptal` | bit | ✓ | İptal edilmiş fatura (__FaturaIptal). İptalde satır miktarları 0'lanır, kasa/banka hareketi silinir, e-fatura alanları temizlenir. | 0.4 | · | · | · | · | 0.2 | · | · | · | · | · |
| 65 | `BakiyeBorc` | decimal(18,6) | ✓ | Kalan (kapatılmamış) borç — kullanılmıyor. | · | · | · | · | · | · | · | · | · | · | · |
| 66 | `BakiyeAlacak` | decimal(18,6) | ✓ | Kalan alacak — kullanılmıyor. | · | · | · | · | · | · | · | · | · | · | · |
| 67 | `Rota` | varchar(30) / varchar(36) | ✓ | Rota (sevkiyat rotası) adı.<br>**restoran:** **Vardiya ID'si** (__VARDIYA.Vardiya_ID). __FaturaIslemleri / __FaturaWebIslemleri açık vardiyayı buraya yazar.<br>**eticaret:** Hızlı satışta vardiya ID'si. | 24.8 | **100.0** | **76.3** | · | 42.9 | 0.6 | · | · | · | · | · |
| 68 | `Muhasebe` | varchar(2) | ✓ | Muhasebeye aktarım işareti. | · | · | · | · | · | · | · | · | · | · | · |
| 69 | `Sube_FID` | int | ✓ | Şube → SUBE.<br>→ [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | 25.8 | **94.1** | · | 35.2 | 28.6 | 0.5 | 29.0 | 7.9 | · | · | · |
| 70 | `DigerGider` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 71 | `FaizTarihi` | datetime | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 72 | `VadeUygula` | bit | ✓ |  | · | · | · | · | · | · | · | 0.2 | · | · | · |
| 73 | `KDVeksiTEVKIFAT` hesaplanan | decimal(19,6) | ✓ | KDV − tevkifat (hesaplanan kolon). | **94.1** | **93.8** | **92.1** | **98.9** | **50.0** | **93.3** | **90.7** | **99.5** | 37.6 | 47.5 | 18.4 |
| 74 | `Tevk_Payi` | decimal(18,6) | ✓ | Tevkifat oranı payı (ör. 2/3 → 2). | **72.6** | · | · | · | · | · | 45.6 | **89.3** | · | · | 0.9 |
| 75 | `Tevk_Paydasi` | decimal(18,6) | ✓ | Tevkifat oranı paydası (ör. 2/3 → 3). | **72.6** | · | · | · | · | · | 45.6 | **89.3** | · | · | 0.9 |
| 76 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 77 | `UUID` | varchar(36) | ✓ | e-Fatura/e-Arşiv ETTN (GİB UUID). İptalde NULL yapılır. | **92.6** | **55.0** | 34.2 | · | · | **66.5** | **89.3** | **92.5** | · | · | 11.0 |
| 78 | `EFaturaNO` | varchar(20) | ✓ | Entegratörden dönen e-belge numarası. e-Belge gönderilince FATURANO da bu numarayla eziliyor (Altın 12→13 Kasım karşılaştırması: 'FTS000000/013087' → GİB biçimli 16 karakter; aynı anda UUID ve EFaturaAltDurumu doldu). Kasım ayı faturalarının 715/1.222'sinde EFaturaNO = FATURANO. | 18.8 | **55.0** | · | · | · | 0.1 | · | · | · | · | · |
| 79 | `EFaturaDurumu` | varchar(40) | ✓ | Entegratördeki durum metni: 'Kuyrukta', 'İşleniyor', 'Onaylandı', 'Onay Bekliyor', 'Cevap Verilmedi', 'UniCloud'… | **72.5** | 12.2 | 34.2 | · | · | **66.4** | **75.2** | **89.0** | · | · | · |
| 80 | `EFaturaAltDurumu` | varchar(100) | ✓ | Entegratör alt durum mesajı ya da belgeye özel kod. Uyumsoft kullanan Altın ve V21'de belge başına 10 karakterlik rastgele kod (e-belge gönderilince doluyor; muhtemelen belge erişim/doğrulama anahtarı, bu yüzden profilde maskeli). V8'de durum metni ('GİB'e iletildi', 'Kuyrukta'). | 2.3 | 25.2 | · | · | · | 8.7 | · | · | · | · | · |
| 81 | `EFaturaGIBCode` | varchar(10) | ✓ | GİB yanıt kodu. | · | · | · | · | · | · | · | · | · | · | · |
| 82 | `VadeFarki` | decimal(18,6) | ✓ | Vade farkı tutarı. | · | · | · | · | · | · | · | · | · | · | · |
| 83 | `DipIsktOrani` | decimal(18,6) | ✓ | Dip iskonto oranı (%). | 0.2 | · | · | · | · | · | 0.1 | · | · | · | · |
| 84 | `KargoGideri` | decimal(18,6) | ✓ | Kargo gideri (pazar yeri). | · | · | · | · | · | · | · | · | · | · | · |
| 85 | `KomisyonOrani` | decimal(18,6) | ✓ | Pazar yeri komisyon oranı. | · | · | · | · | · | · | · | · | · | · | · |
| 86 | `KomisyonGideri` | decimal(18,6) | ✓ | Pazar yeri komisyon tutarı. | · | · | · | · | · | · | · | · | · | · | · |
| 87 | `TevkifatKodu` | varchar(10) | ✓ | GİB tevkifat türü kodu. | · | · | · | · | · | · | 0.4 | · | · | · | 0.9 |
| 88 | `EkVergiler` | decimal(18,6) | ✓ | Ek vergiler toplamı. | · | · | · | · | · | · | · | · | · | · | · |
| 89 | `Borc` | decimal(18,6) | ✓ | Borç tutarı (yeni alan; NETBORC ile aynı değer). | **96.2** | **93.8** | **81.6** | **98.9** | **71.4** | **67.8** | **82.0** | **96.0** | 32.0 | 43.2 | 16.5 |
| 90 | `Alacak` | decimal(18,6) | ✓ | Alacak tutarı (yeni alan; NETALACAK ile aynı değer). | 3.7 | · | 18.4 | · | 7.1 | 32.0 | 18.0 | 4.0 | **67.1** | **56.5** | **82.9** |
| 91 | `SatirVerNo` | timestamp | ✓ | rowversion — eşzamanlılık kontrolü için. |  |  |  |  |  |  |  |  |  |  |  |
| 92 | `EFaturaTipi` | varchar(20) | ✓ | GİB fatura tipi: SATIS, IADE, ISTISNA, IHRACKAYITLI, TEVKIFAT… | **73.9** | · | 2.6 | · | · | **66.5** | **89.3** | **92.5** | · | · | 11.7 |
| 93 | `EFaturaTuru` | varchar(20) | ✓ | GİB profil: TICARIFATURA, TEMELFATURA. | **72.9** | · | 2.6 | · | · | **66.5** | **78.0** | **89.7** | · | · | 0.7 |
| 94 | `EFaturaSenaryo` | varchar(20) | ✓ | Gönderim senaryosu: EFATURA, EARSIV (bazı kurulumlarda 'EArşiv', 'EFatura' yazımı). | **73.9** | · | 34.2 | · | · | **66.4** | **89.3** | **92.5** | · | · | 11.0 |
| 95 | `EFaturaDurumKodu` | varchar(10) | ✓ | Entegratör sayısal durum kodu (100, 200, 1000, 1300…). | **68.6** | · | 34.2 | · | · | **66.4** | **75.0** | **83.1** | · | · | · |
| 96 | `YeniIrsaliyeNO` | varchar(20) | ✓ | Otomatik oluşturulacak irsaliyenin numarası (doluysa TGR_FaturaDT_After_Insert seri üretmeden bunu kullanır). | · | · | · | · | · | · | · | · | · | · | · |
| 97 | `EarsivEmailiGonderildi` | bit | ✓ | e-Arşiv e-postası gönderildi mi. | · | · | · | · | · | · | · | · | · | · | · |
| 98 | `FaturaLog_FID` | int | ✓ | → [FATURALOG](../tablolar/FATURALOG.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 99 | `IrsaliyeNoGonder` | bit | ✓ | e-Faturada irsaliye numarası bilgisi gönderilsin mi. | · | · | · | · | · | 0.6 | · | · | · | · | · |
| 100 | `SevkEdilebilir` | bit | ✓ | Sevkiyat ekranlarında listelenebilir mi. | 27.1 | **100.0** | **100.0** | **100.0** | **64.3** | **100.0** | 18.5 | 7.6 | **100.0** | **100.0** | **100.0** |
| 101 | `FaturaSeriGonder` | bit | ✓ | e-Faturada seri bilgisi gönderilsin mi. | · | · | · | · | · | · | · | · | · | · | · |
| 102 | `Aktarim` | bit | ✓ | Başka sisteme (merkez/şube) aktarıldı mı. | · | · | · | · | · | · | · | · | 7.4 | · | · |
| 103 | `RetailFatura_FID` | int | ✓ | Perakende (retail) fatura bağlantısı.<br>**restoran:** %23 dolu — muhtemelen hızlı satış/perakende fiş referansı (doğrulanacak).<br>→ [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_ | · | 23.5 | · | · | · | · | · | · | · | · | · |
| 104 | `Fatura_UUID` | varchar(36) | ✓ | İç benzersiz kimlik (NEWID). Satırlar FATURADT.Fatura_UUID ile, alt stok ALTSTOK.Fatura_UUID ile bağlanır. e-Fatura UUID'si DEĞİLDİR (o UUID kolonunda). | **95.8** | **100.0** | **100.0** | 41.2 | **78.6** | **100.0** | **84.5** | **80.9** | **100.0** | **100.0** | **100.0** |
| 105 | `MagazaMaili` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 106 | `FaturaDT_Sayisi` | int | ✓ | Satır sayısı (önbellek). | 4.6 | · | 23.7 | · | 35.7 | 21.3 | 40.4 | 8.2 | **100.0** | **100.0** | **96.2** |
| 107 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 108 | `SevkDurumu` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 109 | `MFIndirim` | decimal(18,6) | ✓ | Mal fazlası indirimi. | · | · | · | · | · | · | · | · | · | · | · |
| 110 | `TesvikNo` | varchar(25) | ✓ | Yatırım teşvik belgesi no (e-fatura teşvik). | · | · | · | · | · | · | · | · | · | · | · |
| 111 | `TesvikTarihi` | datetime | ✓ | Teşvik belgesi tarihi. | · | · | · | · | · | · | · | · | · | · | · |

## İlişkiler

**Tanımlı foreign key'ler:**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md).`CariKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `PerFatura_FID` → [PERFATURA](../tablolar/PERFATURA.md) _(ad kuralından tahmin)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `FaturaAdres_FID` → [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `FaturaLog_FID` → [FATURALOG](../tablolar/FATURALOG.md) _(ad kuralından tahmin)_
- `RetailFatura_FID` → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (69):**

- [ALTSTOK](../tablolar/ALTSTOK.md).`Fatura_FID`
- [ANIMSAT](../tablolar/ANIMSAT.md).`Fatura_FID`
- [BAGLIPROJE](../tablolar/BAGLIPROJE.md).`Fatura_FID`
- [BAKIMONARIM](../tablolar/BAKIMONARIM.md).`Fatura_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`Fatura_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`Fatura_FID`
- [BELGEKURU](../tablolar/BELGEKURU.md).`Fatura_FID`
- [BELGENOTU](../tablolar/BELGENOTU.md).`Fatura_FID`
- [BELGETEKNIKDETAY](../tablolar/BELGETEKNIKDETAY.md).`Fatura_FID`
- [DEGISENSATIR](../tablolar/DEGISENSATIR.md).`Fatura_FID`
- [DEGISIMFISI](../tablolar/DEGISIMFISI.md).`IadeFatura_FID`
- [DEGISIMFISI](../tablolar/DEGISIMFISI.md).`KullanilanFatura_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`Fatura_FID`
- [EBELGEBILGISI](../tablolar/EBELGEBILGISI.md).`Fatura_FID`
- [EFATURA](../tablolar/EFATURA.md).`Fatura_FID`
- [EFATURAIADE](../tablolar/EFATURAIADE.md).`AlisFatura_FID`
- [EFATURAIADE](../tablolar/EFATURAIADE.md).`Fatura_FID`
- [EFATURAKDVOTV](../tablolar/EFATURAKDVOTV.md).`Fatura_FID`
- [EFATURAVERGI](../tablolar/EFATURAVERGI.md).`Fatura_FID`
- [EFTESVIKBILGILARI](../tablolar/EFTESVIKBILGILARI.md).`Fatura_FID`
- [FASON](../tablolar/FASON.md).`Fatura_FID`
- [FATURADT](../tablolar/FATURADT.md).`Fatura_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`Fatura_FID`
- [FATURALOG](../tablolar/FATURALOG.md).`Fatura_FID`
- [FATURASTOKDETAY](../tablolar/FATURASTOKDETAY.md).`Fatura_FID`
- [FIFODEGERI](../tablolar/FIFODEGERI.md).`Fis_FID`
- [FIYATBAGLANTISI](../tablolar/FIYATBAGLANTISI.md).`Fatura_FID`
- [IHRACATEVRAK](../tablolar/IHRACATEVRAK.md).`Fatura_FID`
- [IHRACATSTOK](../tablolar/IHRACATSTOK.md).`Fatura_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md).`Fatura_FID`
- [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md).`Fatura_FID`
- [KALITEKONTROL](../tablolar/KALITEKONTROL.md).`Fatura_FID`
- [KALITEKONTROLHAREKET](../tablolar/KALITEKONTROLHAREKET.md).`Fatura_FID`
- [KARGOBILGISI](../tablolar/KARGOBILGISI.md).`Fatura_FID`
- [KARGOPAKET](../tablolar/KARGOPAKET.md).`Fatura_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`Fatura_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`Fatura_FID2`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`Fatura_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`Fatura_FID2`
- [KDVMATRAH](../tablolar/KDVMATRAH.md).`Fatura_FID`
- [KDVMUAFIYETI](../tablolar/KDVMUAFIYETI.md).`Fatura_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`Fatura_FID`
- [MUSTAHSIL](../tablolar/MUSTAHSIL.md).`Fatura_FID`
- [ODEMEPLANIDT](../tablolar/ODEMEPLANIDT.md).`Fatura_FID`
- [OTVMUAFIYETI](../tablolar/OTVMUAFIYETI.md).`Fatura_FID`
- [POMPARPR](../tablolar/POMPARPR.md).`Fatura_FID`
- [POSHAREKET](../tablolar/POSHAREKET.md).`Fatura_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`Fatura_FID`
- [POSTAHSIL_DEL](../tablolar/POSTAHSIL_DEL.md).`Fatura_FID`
- [PUANHAREKET](../tablolar/PUANHAREKET.md).`Fatura_FID`
- [ROTADT](../tablolar/ROTADT.md).`Fatura_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md).`Fatura_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`Fatura_FID`
- [SEVKKONTROL](../tablolar/SEVKKONTROL.md).`Fatura_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`Fatura_FID`
- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md).`Fatura_FID`
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md).`Fatura_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`Fatura_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`Fatura_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`Fatura_FID`
- [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md).`Fatura_FID`
- [TABLODEGKISI](../tablolar/TABLODEGKISI.md).`Tablo_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md).`Fatura_FID`
- [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md).`Fatura_FID`
- [__FASON](../tablolar/__FASON.md).`Fatura_FID`
- [__FATURATAKIMDT](../tablolar/__FATURATAKIMDT.md).`Fatura_FID`
- [__KARGODETAY](../tablolar/__KARGODETAY.md).`Fatura_FID`
- [__REZERVASYON](../tablolar/__REZERVASYON.md).`Fatura_FID`
- [__YAZARKASABANKAISLEMLERI](../tablolar/__YAZARKASABANKAISLEMLERI.md).`Fatura_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_Fatura_After_Delete](../triggerlar/TGR_Fatura_After_Delete.md) | DELETE |  |
| [TGR_FATURA_After_Insert](../triggerlar/TGR_FATURA_After_Insert.md) | INSERT |  |
| [TGR_Fatura_After_Update](../triggerlar/TGR_Fatura_After_Update.md) | UPDATE |  |
| [TGR_Fatura_InsteadOf_Delete](../triggerlar/TGR_Fatura_InsteadOf_Delete.md) | DELETE | ✓ |
| [__FATURA_INSERT](../triggerlar/__FATURA_INSERT.md) | INSERT |  |
| [__FATURA_UPDATE](../triggerlar/__FATURA_UPDATE.md) | UPDATE |  |
| [__J_FATURA_DELETE](../triggerlar/__J_FATURA_DELETE.md) | DELETE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (3):** [__FATURA_INSERT](../triggerlar/__FATURA_INSERT.md), [__FATURA_UPDATE](../triggerlar/__FATURA_UPDATE.md), [__J_FATURA_DELETE](../triggerlar/__J_FATURA_DELETE.md)
- **Tabloya yazan `__` SP/fonksiyonlar (14):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaDelete](../prosedurler/__FaturaDelete.md), [__FaturaInsert](../prosedurler/__FaturaInsert.md), [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](../prosedurler/__FaturaIptalKaldir.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaUpdate](../prosedurler/__FaturaUpdate.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSTetikleme](../prosedurler/__GeraPOSTetikleme.md), [__Hayvan_Onliste_HayvanFaturaYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaYaz.md), [__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md), [__PaketServisNakitKapat](../prosedurler/__PaketServisNakitKapat.md), [__PaketServisParcaliKapat](../prosedurler/__PaketServisParcaliKapat.md), [__TabloSil](../prosedurler/__TabloSil.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (26):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [SP$SGeleniparisIptalEdildi](../prosedurler/SP$SGeleniparisIptalEdildi.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_Fatura_After_Update](../triggerlar/TGR_Fatura_After_Update.md), [TGR_Fatura_InsteadOf_Delete](../triggerlar/TGR_Fatura_InsteadOf_Delete.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_SevkKontrol_After_Delete](../triggerlar/TGR_SevkKontrol_After_Delete.md), [TGR_SevkKontrol_After_Insert](../triggerlar/TGR_SevkKontrol_After_Insert.md), [TGR_SevkKontrol_After_Update](../triggerlar/TGR_SevkKontrol_After_Update.md), [TGR_TaksitPlani_After_Delete](../triggerlar/TGR_TaksitPlani_After_Delete.md), [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaDelete](../prosedurler/__FaturaDelete.md), [__FaturaInsert](../prosedurler/__FaturaInsert.md), [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](../prosedurler/__FaturaIptalKaldir.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaUpdate](../prosedurler/__FaturaUpdate.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSTetikleme](../prosedurler/__GeraPOSTetikleme.md), [__Hayvan_Onliste_HayvanFaturaYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaYaz.md), [__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md), [__PaketServisNakitKapat](../prosedurler/__PaketServisNakitKapat.md), [__PaketServisParcaliKapat](../prosedurler/__PaketServisParcaliKapat.md), [__TabloSil](../prosedurler/__TabloSil.md)

**Okuyanlar (50):** [CARIEXTR](../viewler/CARIEXTR.md), [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md), [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md), [FATURA](../tablolar/FATURA.md), [FN$AltStokHareketleri](../fonksiyonlar/FN$AltStokHareketleri.md), [FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md), [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md), [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md), [FN$CarininSevkToplamlari](../fonksiyonlar/FN$CarininSevkToplamlari.md), [FN$DigerKartHareketleri](../fonksiyonlar/FN$DigerKartHareketleri.md), [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md), [FN$SonAlisSatisKdvsi](../fonksiyonlar/FN$SonAlisSatisKdvsi.md), [FN$StokHareketleri](../fonksiyonlar/FN$StokHareketleri.md), [SP$BakimGiderKartToplamlari](../prosedurler/SP$BakimGiderKartToplamlari.md), [SP$FaturaAltStokBilgileriniYaz](../prosedurler/SP$FaturaAltStokBilgileriniYaz.md), [SP$FaturaIrsaliyesiOlustur](../prosedurler/SP$FaturaIrsaliyesiOlustur.md), [SP$FaturaTempTablosuOlustur](../prosedurler/SP$FaturaTempTablosuOlustur.md), [StokHareketleri](../fonksiyonlar/StokHareketleri.md), [Stok_Fifo](../fonksiyonlar/Stok_Fifo.md), [TGR_FaturaDT_After_Insert](../triggerlar/TGR_FaturaDT_After_Insert.md), [TGR_Fatura_After_Delete](../triggerlar/TGR_Fatura_After_Delete.md), [TGR_FATURA_After_Insert](../triggerlar/TGR_FATURA_After_Insert.md), [View_BAGLIPROJEDT](../viewler/View_BAGLIPROJEDT.md), [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md), [View_FATURA](../viewler/View_FATURA.md), [View_FaturaDokum](../viewler/View_FaturaDokum.md), [View_FaturaDTDokum](../viewler/View_FaturaDTDokum.md), [View_Muhasebe_Faturadt_Aktar](../viewler/View_Muhasebe_Faturadt_Aktar.md), [View_ROTADT](../viewler/View_ROTADT.md), [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [View_TumHareketler](../viewler/View_TumHareketler.md), [__BankaIslemAl](../prosedurler/__BankaIslemAl.md), [__BankaIslemInsert](../prosedurler/__BankaIslemInsert.md), [__CariSil](../prosedurler/__CariSil.md), [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md), [__FaturaDTIslemleri](../prosedurler/__FaturaDTIslemleri.md), [__FaturaDTUpdate](../prosedurler/__FaturaDTUpdate.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__Hayvan_BuyukBasStokFisiCikisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md), [__Hayvan_BuyukBasStokFisiGirisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md), [__Hayvan_StokFisiCikis](../prosedurler/__Hayvan_StokFisiCikis.md), [__Hayvan_StokFisiGiris](../prosedurler/__Hayvan_StokFisiGiris.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md), [__KasaIslemAl](../prosedurler/__KasaIslemAl.md), [__KasaIslemInsert](../prosedurler/__KasaIslemInsert.md), [__MasaGetir](../prosedurler/__MasaGetir.md), [__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md), [__ViewMASALAR](../viewler/__ViewMASALAR.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FATURA | CLUSTERED | ✓ | ✓ | Fatura_ID |  |
| PK_FATURA_CariKart_FID | NONCLUSTERED |  |  | CariKart_FID,TARIH,SAAT |  |
| PK_FATURA_ISLEMKODU | NONCLUSTERED |  |  | ISLEMKODU,TARIH,SAAT |  |
| PK_FATURA_TARIH | NONCLUSTERED |  |  | TARIH,SAAT,ISLEMKODU |  |
| primary key | NONCLUSTERED |  | ✓ | Fatura_ID |  |
| PK__FATURA__28BE751966603565 | CLUSTERED | ✓ | ✓ | Fatura_ID |  |
| IX_FATURA_CariKart_FID6 | NONCLUSTERED |  |  | CariKart_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Fatura_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `3` · max `80110` |
    | Rest·Altın | 100.0% | 5000 | min `186385` · max `225609` |
    | Sip·V1 | 100.0% | 38 | min `15397` · max `15434` |
    | Rest·V2 | 100.0% | 5000 | min `206802` · max `228003` |
    | Mezb·V3 | 100.0% | 14 | min `8084` · max `8097` |
    | Topt·V8 | 100.0% | 3521 | min `1` · max `8712` |
    | eTic·Adım | 100.0% | 5000 | min `1` · max `21414` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `36261` |
    | Ürt·Elitra | 100.0% | 4180 | min `1` · max `4319` |
    | Ürt·Zelmira | 100.0% | 1753 | min `1` · max `4785` |
    | Ürt·Brango | 100.0% | 5000 | min `2` · max `6392` |

??? abstract "SevkAdres_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.6% | 3922 | min `1099572` · max `1218234` |
    | eTic·Adım | 75.2% | 3680 | min `14047` · max `308254` |
    | eTic·DBMob | 89.6% | 4466 | min `215568` · max `274382` |

??? abstract "PerFatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 45 | min `1` · max `141` |
    | Sip·V1 | 76.3% | 1 | min `-1` · max `-1` |
    | Rest·V2 | 100.0% | 45 | min `55` · max `141` |
    | Mezb·V3 | 42.9% | 5 | min `-1` · max `4` |
    | Topt·V8 | 0.1% | 2 | min `2` · max `8` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 94.1% | 9 | min `-1` · max `4061` |
    | Rest·Altın | 97.2% | 9 | min `1` · max `16` |
    | Sip·V1 | 97.4% | 3 | min `1` · max `6` |
    | Rest·V2 | 99.5% | 2 | min `3` · max `5` |
    | Topt·V8 | 9.3% | 2 | min `1` · max `2` |
    | eTic·Adım | 80.1% | 2 | min `-1` · max `1` |
    | eTic·DBMob | 89.9% | 2 | min `1` · max `5` |
    | Ürt·Elitra | 14.4% | 5 | min `1` · max `5` |
    | Ürt·Brango | 2.1% | 5 | min `5` · max `9` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 686 | min `2` · max `833542` |
    | Rest·Altın | 100.0% | 28 | min `1` · max `95` |
    | Sip·V1 | 100.0% | 15 | min `6` · max `4856` |
    | Rest·V2 | 100.0% | 1 | min `20` · max `20` |
    | Mezb·V3 | 100.0% | 6 | min `10` · max `70` |
    | Topt·V8 | 99.8% | 282 | min `1` · max `14859` |
    | eTic·Adım | 100.0% | 234 | min `1` · max `5124` |
    | eTic·DBMob | 100.0% | 90 | min `26` · max `68674` |
    | Ürt·Elitra | 100.0% | 399 | min `1` · max `13887` |
    | Ürt·Zelmira | 100.0% | 164 | min `1` · max `3681` |
    | Ürt·Brango | 100.0% | 364 | min `529` · max `3894` |

??? abstract "FATURANO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | `ISE[13 hane]` (3879); `[16 hane]` (452); `CNB[13 hane]` (357); `TS[14 hane]` (100); `YF[14 hane]` (84); `ISF[13 hane]` (35); `DDF[13 hane]` (18); `RMF[13 hane]` (14) |
    | Rest·Altın | 99.9% | 4841 | `MN[14 hane]` (2569); `[16 hane]` (287); `VGU[13 hane]` (195); `OSQ[13 hane]` (122); `ALF[13 hane]` (8); `FTS000000/013139` (1); `FTS000000/013138` (1); `FTS000000/013137` (1) |
    | Sip·V1 | 100.0% | 29 | `CGD[13 hane]` (9); `FİS[7 hane]/00002` (4); `FİS[7 hane]/00001` (3); `FİS[7 hane]/00005` (2); `FİS[7 hane]/00004` (2); `FİS[7 hane]/00003` (2); `EAS2026` (2); `FİS[7 hane]/00017` (1) |
    | Rest·V2 | 100.0% | 4558 | `FTS000000/015045` (2); `FTS000000/015043` (2); `FTS000000/015041` (2); `FTS000000/014999` (2); `FTS000000/014989` (2); `FTS000000/014987` (2); `FTS000000/014986` (2); `FTS000000/014981` (2) |
    | Mezb·V3 | 100.0% | 11 | `00003` (2); `00001` (2); `00002` (2); `FİS[7 hane]/00002` (1); `121126-2` (1); `121126-1` (1); `FTS000000/000004` (1); `FTS000000/000003` (1) |
    | Topt·V8 | 100.0% | 3464 | `TRF[13 hane]` (2294); `GIB[13 hane]` (277); `YRS[13 hane]` (69); `GHE[13 hane]` (67); `SMK[13 hane]` (61); `TRE[13 hane]` (61); `TEF[13 hane]` (50); `KHM[13 hane]` (49) |
    | eTic·Adım | 100.0% | 4999 | `ARA[13 hane]` (3628); `ARF[13 hane]` (197); `DDF[13 hane]` (161); `BG[14 hane]` (125); `PLS[13 hane]` (57); `BRL[13 hane]` (54); `YYP[13 hane]` (53); `SHZ[13 hane]` (49) |
    | eTic·DBMob | 100.0% | 5000 | `OZA[13 hane]` (4262); `OZK[13 hane]` (213); `DDF[13 hane]` (82); `HD[14 hane]` (55); `DCF[13 hane]` (14); `FTR**…` (9); `DPE[13 hane]` (5); `E[15 hane]` (3) |
    | Ürt·Elitra | 100.0% | 3538 | `KC[14 hane]` (320); `EGG[13 hane]` (185); `FBA[13 hane]` (143); `BYL[13 hane]` (134); `KT[14 hane]` (67); `3MF[13 hane]` (62); `ISB[13 hane]` (56); `CZM[13 hane]` (52) |
    | Ürt·Zelmira | 100.0% | 1693 | `RAM[13 hane]` (376); `HAS[13 hane]` (257); `SAR[13 hane]` (209); `GHF[13 hane]` (118); `ZMF[13 hane]` (117); `BJM[13 hane]` (65); `PLS[13 hane]` (55); `2H[14 hane]` (54) |
    | Ürt·Brango | 100.0% | 4802 | `[16 hane]` (1726); `BRF[13 hane]` (121); `KYT[13 hane]` (68); `GRL[13 hane]` (58); `EY[14 hane]` (46); `AHF[13 hane]` (37); `GDE[13 hane]` (36); `EGG[13 hane]` (35) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `Satış Faturası` (4876); `Satış İade Faturası` (73); `Alış Faturası` (49); `Alış İade Faturası` (2) |
    | Rest·Altın | 100.0% | 1 | `Satış Faturası` (5000) |
    | Sip·V1 | 100.0% | 4 | `Satış Faturası` (29); `Alış Faturası` (5); `Alış İade Faturası` (2); `Satış İade Faturası` (2) |
    | Rest·V2 | 100.0% | 1 | `Satış Faturası` (5000) |
    | Mezb·V3 | 100.0% | 3 | `Satış Faturası` (10); `Müstahsil Makbuzu` (3); `Alış Faturası` (1) |
    | Topt·V8 | 100.0% | 5 | `Satış Faturası` (2280); `Alış Faturası` (1118); `İhraç Kayıtlı Satış Fatur` (110); `Alış İade Faturası` (10); `Satış İade Faturası` (3) |
    | eTic·Adım | 100.0% | 3 | `Satış Faturası` (3997); `Alış Faturası` (998); `Satış İade Faturası` (5) |
    | eTic·DBMob | 100.0% | 4 | `Satış Faturası` (4753); `Alış Faturası` (222); `Satış İade Faturası` (18); `Alış İade Faturası` (7) |
    | Ürt·Elitra | 100.0% | 4 | `Alış Faturası` (2816); `Satış Faturası` (1299); `Alış İade Faturası` (43); `Satış İade Faturası` (22) |
    | Ürt·Zelmira | 100.0% | 4 | `Alış Faturası` (991); `Satış Faturası` (755); `Alış İade Faturası` (6); `Satış İade Faturası` (1) |
    | Ürt·Brango | 100.0% | 6 | `Alış Faturası` (4155); `Satış Faturası` (763); `İhracat Faturası` (42); `İhraç Kayıtlı Satış Fatur` (28); `Satış İade Faturası` (7); `Alış İade Faturası` (5) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 20 | min `2025-12-31T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 100.0% | 47 | min `2026-08-02T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 100.0% | 7 | min `2026-09-14T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 100.0% | 53 | min `2025-12-12T00:00:00` · max `2026-06-08T00:00:00` |
    | Mezb·V3 | 100.0% | 4 | min `2026-11-10T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 100.0% | 321 | min `2024-01-02T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 100.0% | 99 | min `2025-12-30T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 84 | min `2025-12-21T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 100.0% | 289 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 287 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 268 | min `2026-01-01T00:00:00` · max `2026-12-31T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Kasım` (4995); `Ekim` (4); `Eylül` (1) |
    | Rest·Altın | 100.0% | 3 | `Ekim` (3413); `Kasım` (1222); `Eylül` (365) |
    | Sip·V1 | 100.0% | 3 | `Eylül` (19); `Kasım` (14); `Ekim` (5) |
    | Rest·V2 | 100.0% | 3 | `Mayıs` (3064); `Nisan` (1918); `Haziran` (18) |
    | Mezb·V3 | 57.1% | 1 | `Kasım` (8) |
    | Topt·V8 | 100.0% | 12 | `Aralık` (374); `Mayıs` (359); `Ekim` (338); `Kasım` (313); `Ocak` (305); `Şubat` (302); `Ağustos` (299); `Eylül` (299) |
    | eTic·Adım | 100.0% | 5 | `Ekim` (1452); `Eylül` (1442); `Ağustos` (1157); `Kasım` (948); `Temmuz` (1) |
    | eTic·DBMob | 100.0% | 4 | `Ekim` (1775); `Eylül` (1604); `Kasım` (1007); `Ağustos` (614) |
    | Ürt·Elitra | 100.0% | 11 | `Mart` (431); `Ekim` (427); `Ocak` (424); `Temmuz` (411); `Haziran` (408); `Eylül` (404); `Ağustos` (404); `Nisan` (393) |
    | Ürt·Zelmira | 100.0% | 11 | `Ağustos` (209); `Temmuz` (202); `Eylül` (197); `Ekim` (182); `Haziran` (181); `Nisan` (168); `Ocak` (156); `Şubat` (135) |
    | Ürt·Brango | 100.0% | 11 | `Temmuz` (709); `Nisan` (668); `Ağustos` (640); `Eylül` (629); `Haziran` (612); `Ekim` (607); `Mayıs` (535); `Mart` (353) |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 688 | `TRENDYOL00001` (3056); `H01442` (837); `PR[14 hane]` (596); `AS[14 hane]` (195); `PM1` (112); `C0002` (47); `TICIMAX00001` (22); `770.00017` (18) |
    | Rest·Altın | 100.0% | 28 | `00001` (4881); `PR[14 hane]` (119) |
    | Sip·V1 | 100.0% | 15 | `120.01.008` (15); `120.01.015` (7); `120.01.019` (2); `120.01.011` (2); `120.01.002` (2); `00015` (1); `120.23.050` (1); `120.55.039` (1) |
    | Rest·V2 | 100.0% | 1 | `00001` (5000) |
    | Mezb·V3 | 100.0% | 6 | `AS00003` (6); `AS00024` (3); `AS00050` (2); `AS00063` (1); `AS00027` (1); `AS00018` (1) |
    | Topt·V8 | 100.0% | 283 | `319` (335); `332` (181); `188` (98); `030` (79); `004` (78); `603` (76); `321` (74); `665` (72) |
    | eTic·Adım | 100.0% | 235 | `120.120.001` (2497); `TRENDYOL00002` (735); `120.34.20` (285); `335.01.05` (184); `TRENDYOL00005` (174); `335.80.900` (77); `N00001` (73); `330.38.157` (67) |
    | eTic·DBMob | 100.0% | 90 | `TRENDYOL00001` (2913); `120.HB.0001` (1293); `PAZARAMA00001` (228); `320.01.007` (98); `1` (84); `N00001` (58); `320.01.001` (55); `120.HB.02249` (36) |
    | Ürt·Elitra | 100.0% | 399 | `320.38.161` (321); `320.38.403` (187); `320.38.07` (144); `320.16.149` (138); `320.38.193` (111); `C-00064` (83); `C-00105` (77); `320.16.104` (77) |
    | Ürt·Zelmira | 100.0% | 164 | `320.01.001` (146); `120.38.012` (106); `320.01.019` (88); `320.01.010` (70); `120.46.001` (68); `320.01.003` (58); `120.04.005` (55); `120.38.063` (54) |
    | Ürt·Brango | 100.0% | 364 | `136.01.004` (893); `320.04.001` (173); `335.02.013` (148); `335.02.009` (142); `335.02.010` (140); `335.02.017` (129); `320.04.002` (124); `320.01.184` (123) |

??? abstract "BELGESERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 1 | `199` (4) |
    | Rest·Altın | 98.8% | 146 | `42` (48); `36` (48); `23` (48); `43` (47); `40` (47); `38` (47); `37` (47); `35` (47) |
    | Rest·V2 | 97.7% | 188 | `10` (51); `9` (51); `57` (51); `56` (51); `55` (51); `54` (51); `51` (51); `50` (51) |
    | Mezb·V3 | 21.4% | 2 | `1` (2); `2` (1) |
    | Topt·V8 | 0.7% | 4 | `TRA` (16); `3` (5); `TRF` (2); `TEF` (2) |
    | Ürt·Zelmira | 0.1% | 1 | `4052` (1) |
    | Ürt·Brango | 0.0% | 2 | `,` (2); `3` (1) |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 24.8% | 540 | `217` (7); `213` (6); `263` (5); `261` (5); `248` (5); `227` (5); `216` (5); `212` (5) |
    | Rest·Altın | 100.0% | 146 | `48` (48); `42` (48); `36` (48); `30` (48); `23` (48); `6` (48); `58` (47); `56` (47) |
    | Sip·V1 | 92.1% | 15 | `4` (8); `1` (6); `3` (3); `2` (3); `14` (2); `13` (2); `12` (2); `11` (2) |
    | Rest·V2 | 100.0% | 191 | `6` (52); `5` (52); `4` (52); `3` (52); `2` (52); `1` (52); `55` (52); `12` (51) |
    | Mezb·V3 | 42.9% | 4 | `1` (3); `4` (1); `3` (1); `2` (1) |
    | Topt·V8 | 0.6% | 17 | `18` (2); `17` (2); `3` (2); `2` (2); `1` (2); `19` (1); `24` (1); `16` (1) |
    | Ürt·Brango | 1.5% | 93 | `BRF[13 hane]` (73); `BRF[14 hane]` (11); `01-02` (2); `07-08` (1); `29-30` (1); `13-15-16` (1); `18-26` (1); `17-23` (1) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 71.8% | 4 | `TRD` (3054); `HB` (831); `N11` (5); `PZRM` (1) |
    | Mezb·V3 | 14.3% | 1 | `1` (2) |
    | eTic·Adım | 81.5% | 7 | `TRD` (2990); `1` (669); `HB` (248); `N11` (79); `IDEFIX` (29); `EPTT` (24); `PZRM` (7) |
    | eTic·DBMob | 89.6% | 5 | `TRD` (2895); `HB` (1286); `PZRM` (226); `N11` (56); `1` (13) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 94.1% | 1490 | `15.82` (671); `15.85` (310); `31.82` (114); `88.33` (111); `50` (60); `21.98` (57); `31.63` (54); `28.33` (49) |
    | Rest·Altın | 93.8% | 1233 | `17.27` (126); `29.09` (106); `19.54` (78); `31.36` (63); `58.18` (60); `134.54` (48); `59.09` (47); `31.82` (47) |
    | Sip·V1 | 92.1% | 15 | `202` (8); `180` (5); `283.2` (4); `163.64` (3); `315.5` (3); `598.7` (2); `200` (2); `40` (1) |
    | Rest·V2 | 98.9% | 1766 | `131.82` (63); `127.27` (54); `140.91` (50); `134.09` (49); `145.46` (48); `129.55` (44); `133.64` (42); `136.36` (40) |
    | Mezb·V3 | 50.0% | 6 | `0.18` (2); `252` (1); `0.08` (1); `4.95` (1); `7.92` (1); `168.22` (1) |
    | Topt·V8 | 93.3% | 2675 | `1933.33` (60); `3963.33` (28); `0.17` (18); `4253.33` (16); `300` (14); `1740` (14); `100` (13); `600` (12) |
    | eTic·Adım | 90.7% | 1838 | `108.64` (177); `108` (60); `454.36` (51); `98.09` (47); `104.03` (47); `102.82` (44); `108.91` (43); `227.09` (42) |
    | eTic·DBMob | 99.5% | 2227 | `14.85` (116); `14.83` (80); `16.5` (73); `14.02` (69); `12.61` (66); `10.29` (47); `7.77` (46); `6.88` (44) |
    | Ürt·Elitra | 37.6% | 1210 | `40` (43); `34` (28); `80` (27); `32` (22); `35` (18); `70` (16); `120` (15); `102` (11) |
    | Ürt·Zelmira | 47.5% | 752 | `277.2` (8); `295.45` (8); `13.83` (7); `534` (4); `45.41` (4); `548` (3); `1650` (3); `28333.33` (3) |
    | Ürt·Brango | 18.9% | 753 | `14166.67` (9); `6696` (9); `73125` (7); `390` (7); `28258.56` (7); `585` (5); `28333.2` (5); `600` (4) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 73.5% | 3940 | `[11 hane]` (3056); `[10 haneli numara]` (837); `AZ-[10 haneli numara]-[7 hane]` (21); `[kod]` (6); `[12 hane]` (5); `[9 hane]` (1); `K K İLE TAHSİL` (1); `nakit tahsil` (1) |
    | Rest·Altın | 0.3% | 6 | `Masa 101 siparişi - Ramazan Yalçın` (3); `MUSTAFA KARACA` (2); `Masa 102 siparişi - Ramazan Yalçın` (1); `Masa 101 siparişi - Kasa` (1); `18.05 DE HAZIR OLSUN` (1); `100 GRAM PASTIRMA` (1) |
    | Sip·V1 | 34.2% | 12 | `WEB TEST - silinebilir` (2); `WEB TEST mobil-gibi siparisten fatura - silinebilir` (1); `WEB TEST mobil-gibi alis - silinebilir` (1); `WEB TEST yeni cari ft_alis - silinebilir` (1); `WEB TEST indirimli siparis faturasi - silinebilir` (1); `WEB TEST ft_alisiade duzeltme - silinebilir` (1); `WEB TEST ft_alis duzeltme - silinebilir` (1); `WEB TEST ft_alisiade - silinebilir` (1) |
    | Rest·V2 | 92.9% | 101 | `Masa SALON - 2 siparişi - GARSON` (404); `Masa SALON - 4 siparişi - GARSON` (383); `Masa SALON - 3 siparişi - GARSON` (354); `Masa SALON - 8 siparişi - GARSON` (332); `Masa SALON - 6 siparişi - GARSON` (314); `Masa SALON - 7 siparişi - GARSON` (312); `Masa SALON - 1 siparişi - GARSON` (289); `Masa SALON - 12 siparişi - GARSON` (166) |
    | Mezb·V3 | 21.4% | 3 | `00002 nolu mustahsil için fason kesim hizmet faturası` (1); `00001 nolu mustahsil için fason sakadat alım faturası` (1); `00001 nolu mustahsil için fason kesim hizmet faturası` (1) |
    | Topt·V8 | 30.2% | 828 | `3065 SAYILI KDV KANUNUN 17/4-G MADDESİNE İSTİNADEN KDV HESAP…` (20); `GÜRKAN` (18); `FORMET` (17); `BC` (16); `PALET DARASI:20 KG` (10); `bc` (10); `palet darası düşülmüştür.` (9); `ADANA` (7) |
    | eTic·Adım | 81.4% | 3900 | `[11 hane]` (3232); `[10 hane]` (285); `[12 hane]` (105); `[9 hane]` (7); `safir kol siyah` (5); `safir kol cappucino` (3); `SİP NO:[10 hane]` (3); `safir ikili oturum siyah` (3) |
    | eTic·DBMob | 89.8% | 4474 | `[11 hane]` (2902); `[10 hane]` (1290); `[9 hane]` (226); `[12 hane]` (58); `mikrofon` (1); `a9 pulas` (1); `mersin` (1); `5 sm 5 ipone` (1) |
    | Ürt·Elitra | 11.0% | 326 | `KONTROL ET` (25); `orçun-yunanistan-otoban` (16); `NUMUNE` (13); `FİYAT HATALI` (10); `KDV` (9); `orçun-yunanistan-yemek` (7); `orçun-yunanistan- yemek` (7); `kontrol et` (6) |
    | Ürt·Zelmira | 5.9% | 80 | `ELBİSTAN` (13); `MOBIL ASSISTANCE SERVİS HİZMETLERİ DENETİM DANIŞMANLIK TİCAR…` (7); `YÜCELLER` (4); `TEMPERLİ FÜME CAM` (2); `3 KAPAKLI DOLAP-KARYOLA-ÇALIŞMA-ŞİFONYER-KOMODİN-KİTAPLIK` (2); `RENGA TURİZM OTELCİLİK SANAYİ VE TİCARET LTD.ŞTİ.` (2); `VATAN BİLGİSAYAR SANAYİ VE TİCARET ANONİM ŞİRKETİ` (1); `KOMODİN EKSİK` (1) |
    | Ürt·Brango | 31.2% | 694 | `2026 YILI MART AYI MAAŞ TAHAKKUKU` (83); `2026 YILI ŞUBAT AYI MAAŞ TAHAKKUKU` (82); `2026 YILI TEMMUZ AYI MAAŞ TAHAKKUKU` (81); `2026 YILI EYLÜL AYI MAAŞ TAHAKKUKU` (80); `2026 YILI EKİM AYI MAAŞ TAHAKKUKU` (79); `2026 YILI HAZİRAN AYI MAAŞ TAHAKKUKU` (79); `2026 YILI MAYIS AYI MAAŞ TAHAKKUKU` (78); `2026 YILI NİSAN AYI MAAŞ TAHAKKUKU` (75) |

??? abstract "MASRAF"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 0 | min `0` · max `83600` |

??? abstract "INDIRIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.0% | 493 | `436.36` (26); `454.54` (12); `109.09` (9); `52.5` (7); `236.36` (7); `363.63` (7); `400` (6); `345.45` (6) |
    | Rest·Altın | 78.8% | 231 | `0.01` (1148); `22.74` (586); `45.47` (383); `22.73` (379); `45.46` (295); `54.56` (232); `54.55` (120); `27.74` (49) |
    | Sip·V1 | 21.1% | 2 | `200` (5); `181.82` (3) |
    | Rest·V2 | 59.5% | 160 | `22.73` (950); `45.45` (925); `68.18` (372); `45.46` (321); `90.91` (171); `68.19` (80); `113.64` (41); `90.92` (35) |
    | Mezb·V3 | 7.1% | 1 | `242.47` (1) |
    | Topt·V8 | 0.1% | 5 | `2667.5` (1); `2008.86` (1); `1289.45` (1); `1005.74` (1); `271.47` (1) |
    | eTic·Adım | 0.8% | 60 | `900` (2); `293.08` (2); `312.51` (2); `21175` (1); `1240` (1); `7999.99` (1); `11600` (1); `3500` (1) |
    | eTic·DBMob | 0.5% | 36 | `255.06` (1); `50.42` (1); `2485.98` (1); `369.51` (1); `145.6` (1); `1326.23` (1); `597.87` (1); `62.5` (1) |
    | Ürt·Elitra | 21.7% | 727 | `10455` (25); `9750` (14); `6300` (8); `5400` (8); `9990` (7); `7800` (7); `10080` (6); `7875` (6) |
    | Ürt·Zelmira | 33.0% | 499 | `22000` (10); `11155` (5); `7700` (5); `9350` (4); `28088.75` (4); `23000` (4); `13200` (4); `38830` (4) |
    | Ürt·Brango | 0.3% | 11 | `217.8` (1); `118.8` (1); `19540.5` (1); `11995.2` (1); `19.75` (1); `12.4` (1); `292590.25` (1); `20` (1) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1774 | `158.17` (671); `158.55` (310); `318.17` (114); `441.66` (110); `1224.99` (59); `109.93` (57); `316.35` (54); `249.99` (49) |
    | Rest·Altın | 100.0% | 1418 | `195.46` (99); `313.64` (76); `172.73` (62); `313.65` (58); `1390.93` (51); `627.29` (43); `627.28` (42); `695.47` (40) |
    | Sip·V1 | 100.0% | 16 | `1010` (8); `2000` (5); `2832` (4); `1818.18` (3); `3155` (3); `100` (3); `5987` (2); `1000` (2) |
    | Rest·V2 | 100.0% | 1921 | `1318.18` (79); `1454.54` (54); `1381.81` (47); `1363.63` (46); `1340.91` (42); `1386.36` (42); `659.09` (39); `1409.09` (38) |
    | Mezb·V3 | 78.6% | 10 | `1` (2); `2550` (1); `30` (1); `2162` (1); `45` (1); `7.92` (1); `495.05` (1); `792.08` (1) |
    | Topt·V8 | 99.8% | 2838 | `9666.67` (60); `19816.67` (28); `0.83` (18); `21266.67` (16); `1500` (15); `25520` (15); `8700` (14); `3000` (13) |
    | eTic·Adım | 95.0% | 2052 | `1086.35` (177); `1080` (60); `4543.64` (49); `980.9` (47); `1040.25` (47); `1028.17` (44); `999.23` (38); `1089.08` (33) |
    | eTic·DBMob | 100.0% | 2362 | `74.25` (116); `74.17` (80); `82.5` (72); `70.13` (69); `63.04` (66); `51.46` (47); `38.87` (46); `34.41` (43) |
    | Ürt·Elitra | 99.1% | 2941 | `200` (46); `400` (34); `800` (31); `600` (30); `170` (28); `65000` (24); `69700` (24); `1000` (24) |
    | Ürt·Zelmira | 99.8% | 1334 | `750` (23); `40000` (16); `1500` (14); `3000` (12); `4000` (10); `500` (9); `6000` (9); `1386` (8) |
    | Ürt·Brango | 99.4% | 3473 | `4000` (38); `3000` (33); `5000` (28); `35000` (26); `500` (25); `3480` (23); `10000` (23); `75000` (22) |

??? abstract "NETBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.2% | 1628 | `173.99` (671); `174.4` (310); `349.99` (143); `529.99` (110); `1224.99` (60); `131.91` (57); `347.98` (54); `299.99` (50) |
    | Rest·Altın | 93.8% | 675 | `190` (125); `320` (101); `215` (76); `345` (62); `640` (57); `1480` (54); `380` (54); `650` (50) |
    | Sip·V1 | 81.6% | 16 | `1212` (7); `3115.2` (4); `1980` (3); `6585.7` (2); `3470.5` (2); `100` (2); `1200` (2); `240` (1) |
    | Rest·V2 | 98.9% | 853 | `1475` (88); `1450` (87); `1500` (85); `1400` (83); `1550` (82); `1425` (78); `1600` (63); `1470` (57) |
    | Mezb·V3 | 71.4% | 9 | `1.18` (2); `2802` (1); `30` (1); `45` (1); `8` (1); `500` (1); `800` (1); `2300` (1) |
    | Topt·V8 | 67.8% | 2097 | `1` (15); `1749.6` (8); `73200` (6); `27000` (6); `3780` (5); `3600` (5); `113088` (5); `24516` (5) |
    | eTic·Adım | 82.0% | 1500 | `1194.99` (177); `1188` (59); `4998` (49); `1078.99` (47); `1144.28` (47); `1130.99` (44); `1099.15` (38); `1197.99` (33) |
    | eTic·DBMob | 96.0% | 2156 | `89.1` (116); `89` (80); `99` (72); `84.15` (69); `75.65` (66); `61.75` (47); `46.64` (46); `41.29` (43) |
    | Ürt·Elitra | 32.0% | 1075 | `59245` (21); `55250` (13); `30600` (10); `2000` (9); `2400` (9); `50000` (8); `57200` (7); `600` (6) |
    | Ürt·Zelmira | 43.2% | 632 | `3000` (12); `18000` (10); `1500` (8); `7500` (6); `6000` (6); `6300` (5); `8245` (4); `17000` (4) |
    | Ürt·Brango | 16.5% | 686 | `2280000` (9); `840000` (6); `1312698` (5); `900000` (5); `15000` (4); `10800` (4); `1080000` (4); `5000` (4) |

??? abstract "NETALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.7% | 112 | `1919.99` (4); `26.38` (3); `835.99` (2); `196.68` (2); `1759.99` (2); `499` (2); `9601.62` (2); `559.99` (1) |
    | Sip·V1 | 18.4% | 5 | `1800` (2); `1980` (2); `3470.5` (1); `1212` (1); `120` (1) |
    | Mezb·V3 | 7.1% | 1 | `2162` (1) |
    | Topt·V8 | 32.0% | 783 | `11600` (70); `25520` (31); `23780` (28); `12180` (21); `1800` (15); `10440` (13); `2400` (12); `600` (10) |
    | eTic·Adım | 18.0% | 729 | `1000` (25); `3000` (21); `150` (21); `600` (16); `120` (14); `1200` (9); `2000` (7); `300` (7) |
    | eTic·DBMob | 4.0% | 216 | `50` (12); `100` (4); `180` (3); `15` (3); `120` (3); `200` (3); `17.5` (2); `59.99` (2) |
    | Ürt·Elitra | 67.1% | 2153 | `240` (43); `480` (29); `204` (28); `192` (22); `210` (19); `800` (19); `420` (18); `1000` (15) |
    | Ürt·Zelmira | 56.5% | 799 | `750` (23); `4000` (10); `3000` (9); `1500` (9); `500` (9); `1663.2` (8); `350` (8); `2000` (7) |
    | Ürt·Brango | 82.9% | 2942 | `4000` (33); `3000` (30); `35000` (24); `3480` (23); `500` (23); `75000` (22); `5000` (21); `90000` (20) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (38) |
    | Rest·V2 | 100.0% | 1 | `TL` (5000) |
    | Mezb·V3 | 100.0% | 1 | `TL` (14) |
    | Topt·V8 | 100.0% | 2 | `TL` (3518); `$` (3) |
    | eTic·Adım | 99.8% | 3 | `TL` (4921); `$` (34); `€` (3) |
    | eTic·DBMob | 100.0% | 2 | `TL` (4784); `$` (216) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (3445); `$` (586); `€` (149) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (1729); `$` (14); `€` (10) |
    | Ürt·Brango | 100.0% | 3 | `TL` (4851); `$` (125); `€` (24) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.1% | 1 | `1` (23) |
    | Mezb·V3 | 21.4% | 1 | `1` (3) |
    | Topt·V8 | 0.1% | 3 | `34.2248` (1); `33.9473` (1); `34.15091` (1) |
    | eTic·Adım | 44.9% | 28 | `1` (1308); `48.6654` (4); `49.3929` (3); `48.1157` (3); `56.2524` (2); `49.216` (2); `48.2943` (2); `50.283` (1) |
    | eTic·DBMob | 8.9% | 59 | `1` (224); `49.7892` (14); `48.5178` (11); `49.4463` (9); `49.216` (9); `48.4336` (9); `49.8644` (8); `50.2282` (7) |
    | Ürt·Elitra | 17.6% | 389 | `46.9966` (9); `48.6992` (7); `44.8908` (7); `50.0724` (6); `49.6281` (6); `48.4336` (6); `48.0982` (6); `49.7892` (5) |
    | Ürt·Zelmira | 1.4% | 24 | `50` (1); `56.182` (1); `49.6` (1); `45.5` (1); `43.1` (1); `55.56` (1); `49.2` (1); `49.3` (1) |
    | Ürt·Brango | 12.8% | 105 | `1` (456); `47.0517` (7); `47.9662` (4); `49.7892` (3); `55.7542` (3); `49.4463` (3); `49.4204` (3); `47.9329` (3) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.1% | 1 | `1` (23) |
    | eTic·Adım | 11.4% | 12 | `1` (651); `48.6654` (4); `50.0743` (1); `49.4204` (1); `49.0623` (1); `48.9514` (1); `49.216` (1); `49.1976` (1) |
    | eTic·DBMob | 8.6% | 59 | `1` (211); `49.7892` (14); `48.5178` (11); `49.4463` (9); `49.216` (9); `48.4336` (9); `49.8644` (8); `50.2282` (7) |
    | Ürt·Elitra | 7.0% | 228 | `1` (6); `52.9771` (5); `49.7892` (3); `49.6281` (3); `47.7717` (3); `53.3728` (3); `52.8631` (3); `51.1069` (3) |
    | Ürt·Zelmira | 1.3% | 22 | `49.6` (1); `45.5` (1); `43.1` (1); `55.56` (1); `49.2` (1); `49.3` (1); `48.8` (1); `56.2` (1) |
    | Ürt·Brango | 10.6% | 33 | `1` (456); `48.0982` (2); `47.9329` (2); `47.9662` (2); `47.897` (2); `45.0661` (2); `55.7542` (1); `49.654` (1) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.2% | 1628 | `173.99` (671); `174.4` (310); `349.99` (143); `529.99` (110); `1224.99` (60); `131.91` (57); `347.98` (54); `299.99` (50) |
    | Rest·Altın | 93.8% | 675 | `190` (125); `320` (101); `215` (76); `345` (62); `640` (57); `1480` (54); `380` (54); `650` (50) |
    | Sip·V1 | 81.6% | 16 | `1212` (7); `3115.2` (4); `1980` (3); `6585.7` (2); `3470.5` (2); `100` (2); `1200` (2); `240` (1) |
    | Rest·V2 | 98.9% | 853 | `1475` (88); `1450` (87); `1500` (85); `1400` (83); `1550` (82); `1425` (78); `1600` (63); `1470` (57) |
    | Mezb·V3 | 71.4% | 9 | `1.18` (2); `2802` (1); `30` (1); `45` (1); `8` (1); `500` (1); `800` (1); `2300` (1) |
    | Topt·V8 | 67.8% | 2097 | `1` (15); `1749.6` (8); `73200` (6); `27000` (6); `3780` (5); `3600` (5); `113088` (5); `24516` (5) |
    | eTic·Adım | 82.0% | 1501 | `1194.99` (177); `1188` (59); `4998` (49); `1078.99` (47); `1144.28` (47); `1130.99` (44); `1099.15` (38); `1197.99` (33) |
    | eTic·DBMob | 96.0% | 2229 | `89.1` (116); `89` (80); `99` (72); `84.15` (69); `75.65` (66); `61.75` (47); `46.64` (46); `41.29` (43) |
    | Ürt·Elitra | 32.0% | 1093 | `59245` (21); `55250` (13); `30600` (10); `2000` (9); `2400` (8); `50000` (8); `57200` (7); `600` (6) |
    | Ürt·Zelmira | 43.2% | 635 | `3000` (12); `18000` (10); `1500` (8); `7500` (6); `6000` (6); `6300` (5); `8245` (4); `17000` (4) |
    | Ürt·Brango | 16.5% | 692 | `2280000` (9); `840000` (6); `1312698` (5); `900000` (5); `15000` (4); `10800` (4); `1080000` (4); `6500` (3) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.7% | 112 | `1919.99` (4); `26.38` (3); `835.99` (2); `196.68` (2); `1759.99` (2); `499` (2); `9601.62` (2); `559.99` (1) |
    | Sip·V1 | 18.4% | 5 | `1800` (2); `1980` (2); `3470.5` (1); `1212` (1); `120` (1) |
    | Mezb·V3 | 7.1% | 1 | `2162` (1) |
    | Topt·V8 | 32.0% | 784 | `11600` (70); `25520` (31); `23780` (28); `12180` (21); `1800` (15); `10440` (13); `2400` (12); `600` (10) |
    | eTic·Adım | 18.0% | 729 | `1000` (25); `3000` (21); `150` (21); `600` (16); `120` (14); `1200` (9); `2000` (7); `300` (7) |
    | eTic·DBMob | 4.0% | 222 | `50` (12); `100` (4); `120` (3); `180` (2); `59.99` (2); `4850` (1); `62.85` (1); `6831.04` (1) |
    | Ürt·Elitra | 67.1% | 2170 | `240` (43); `480` (28); `204` (28); `192` (22); `210` (19); `800` (19); `420` (18); `1000` (15) |
    | Ürt·Zelmira | 56.5% | 799 | `750` (23); `4000` (10); `3000` (9); `1500` (9); `500` (9); `1663.2` (8); `350` (8); `2000` (7) |
    | Ürt·Brango | 82.9% | 2968 | `4000` (33); `3000` (29); `35000` (24); `3480` (23); `500` (23); `75000` (22); `90000` (20); `5000` (20) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.2% | 1628 | `173.99` (671); `174.4` (310); `349.99` (143); `529.99` (110); `1224.99` (60); `131.91` (57); `347.98` (54); `299.99` (50) |
    | Rest·Altın | 93.8% | 675 | `190` (125); `320` (101); `215` (76); `345` (62); `640` (57); `1480` (54); `380` (54); `650` (50) |
    | Sip·V1 | 81.6% | 16 | `1212` (7); `3115.2` (4); `1980` (3); `6585.7` (2); `3470.5` (2); `100` (2); `1200` (2); `240` (1) |
    | Rest·V2 | 98.9% | 853 | `1475` (88); `1450` (87); `1500` (85); `1400` (83); `1550` (82); `1425` (78); `1600` (63); `1470` (57) |
    | Mezb·V3 | 71.4% | 9 | `1.18` (2); `2802` (1); `30` (1); `45` (1); `8` (1); `500` (1); `800` (1); `2300` (1) |
    | Topt·V8 | 67.8% | 2097 | `1` (15); `1749.6` (8); `73200` (6); `27000` (6); `3780` (5); `3600` (5); `113088` (5); `24516` (5) |
    | eTic·Adım | 82.0% | 1501 | `1194.99` (177); `1188` (59); `4998` (49); `1078.99` (47); `1144.28` (47); `1130.99` (44); `1099.15` (38); `1197.99` (33) |
    | eTic·DBMob | 96.0% | 2156 | `89.1` (116); `89` (80); `99` (72); `84.15` (69); `75.65` (66); `61.75` (47); `46.64` (46); `41.29` (43) |
    | Ürt·Elitra | 32.0% | 1082 | `59245` (21); `55250` (13); `30600` (10); `2000` (8); `2400` (8); `50000` (8); `57200` (7); `600` (6) |
    | Ürt·Zelmira | 43.2% | 632 | `3000` (12); `18000` (10); `1500` (8); `7500` (6); `6000` (6); `6300` (5); `8245` (4); `17000` (4) |
    | Ürt·Brango | 16.5% | 692 | `2280000` (9); `840000` (6); `1312698` (5); `900000` (5); `15000` (4); `10800` (4); `1080000` (4); `6500` (3) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.7% | 112 | `1919.99` (4); `26.38` (3); `835.99` (2); `196.68` (2); `1759.99` (2); `499` (2); `9601.62` (2); `559.99` (1) |
    | Sip·V1 | 18.4% | 5 | `1800` (2); `1980` (2); `3470.5` (1); `1212` (1); `120` (1) |
    | Mezb·V3 | 7.1% | 1 | `2162` (1) |
    | Topt·V8 | 32.0% | 784 | `11600` (70); `25520` (31); `23780` (28); `12180` (21); `1800` (15); `10440` (13); `2400` (12); `600` (10) |
    | eTic·Adım | 18.0% | 729 | `1000` (25); `3000` (21); `150` (21); `600` (16); `120` (14); `1200` (9); `2000` (7); `300` (7) |
    | eTic·DBMob | 4.0% | 216 | `50` (12); `100` (4); `180` (3); `15` (3); `120` (3); `200` (3); `17.5` (2); `59.99` (2) |
    | Ürt·Elitra | 67.1% | 2168 | `240` (43); `480` (28); `204` (28); `192` (22); `210` (19); `800` (19); `420` (18); `1000` (15) |
    | Ürt·Zelmira | 56.5% | 799 | `750` (23); `4000` (10); `3000` (9); `1500` (9); `500` (9); `1663.2` (8); `350` (8); `2000` (7) |
    | Ürt·Brango | 82.9% | 2967 | `4000` (33); `3000` (29); `35000` (24); `3480` (23); `500` (23); `75000` (22); `90000` (20); `5000` (20) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (38) |
    | Rest·V2 | 100.0% | 1 | `TL` (5000) |
    | Mezb·V3 | 85.7% | 1 | `TL` (12) |
    | Topt·V8 | 100.0% | 1 | `TL` (3521) |
    | eTic·Adım | 100.0% | 1 | `TL` (5000) |
    | eTic·DBMob | 100.0% | 2 | `TL` (4784); `$` (216) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (3891); `$` (171); `€` (118) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (1731); `$` (13); `€` (9) |
    | Ürt·Brango | 100.0% | 2 | `TL` (4964); `$` (36) |

??? abstract "KAPATMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 19.7% | 4 | `Pos Kart` (716); `Nakit` (90); `#Muhtelif` (23); `Banka Havalesi` (2) |
    | Rest·Altın | 92.3% | 5 | `Pos Kart` (2880); `Nakit` (1552); `#Muhtelif` (231); `-` (6); `Banka Havalesi` (1) |
    | Rest·V2 | 98.8% | 4 | `Pos Kart` (4137); `Nakit` (465); `#Muhtelif` (341); `-` (7) |
    | Mezb·V3 | 35.7% | 2 | `-` (4); `Nakit` (1) |
    | Topt·V8 | 0.2% | 3 | `Banka Havalesi` (3); `-` (3); `Nakit` (2) |
    | eTic·Adım | 0.0% | 2 | `Pos Kart` (1); `Banka Havalesi` (1) |
    | eTic·DBMob | 2.5% | 1 | `Nakit` (119) |
    | Ürt·Elitra | 5.8% | 2 | `Banka Havalesi` (214); `Nakit` (27) |
    | Ürt·Zelmira | 12.7% | 3 | `Pos Kart` (174); `Nakit` (43); `Banka Havalesi` (5) |
    | Ürt·Brango | 17.4% | 2 | `Banka Havalesi` (706); `Nakit` (184) |

??? abstract "VADESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.0% | 0 | min `2026-09-08T00:00:00` · max `2026-09-08T00:00:00` |
    | Sip·V1 | 76.3% | 6 | min `2026-09-14T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 0.0% | 0 | min `2026-04-03T00:00:00` · max `2026-04-03T00:00:00` |
    | Mezb·V3 | 7.1% | 1 | min `2026-11-14T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 16.3% | 152 | min `2024-02-16T00:00:00` · max `2025-05-01T00:00:00` |
    | eTic·Adım | 0.9% | 27 | min `2026-02-01T00:00:00` · max `2027-01-15T00:00:00` |
    | Ürt·Elitra | 9.7% | 122 | min `2026-01-15T00:00:00` · max `2026-12-12T00:00:00` |
    | Ürt·Brango | 0.1% | 7 | min `2026-05-03T00:00:00` · max `2026-11-29T00:00:00` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4237 | min `00:00:00` · max `23:59:59` |
    | Rest·Altın | 100.0% | 862 | min `05:42:00` · max `22:14:00` |
    | Sip·V1 | 100.0% | 36 | min `11:07:15` · max `20:17:52` |
    | Rest·V2 | 100.0% | 4601 | min `00:00:05` · max `23:59:32` |
    | Mezb·V3 | 100.0% | 9 | min `08:54:28` · max `18:12:18` |
    | Topt·V8 | 100.0% | 3344 | min `08:04:37` · max `21:58:44` |
    | eTic·Adım | 100.0% | 4504 | min `00:00:00` · max `23:59:59` |
    | eTic·DBMob | 100.0% | 4219 | min `00:00:00` · max `23:59:59` |
    | Ürt·Elitra | 100.0% | 3931 | min `07:33:47` · max `18:28:57` |
    | Ürt·Zelmira | 100.0% | 1699 | min `07:33:49` · max `17:30:11` |
    | Ürt·Brango | 100.0% | 4624 | min `00:07:15` · max `23:49:52` |

??? abstract "YAZDIRMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `1` · max `1` |
    | Topt·V8 | 15.0% | 1 | `1` (527) |
    | eTic·DBMob | 0.0% | 1 | `1` (1) |
    | Ürt·Elitra | 0.1% | 1 | `1` (5) |
    | Ürt·Zelmira | 14.3% | 1 | `1` (250) |
    | Ürt·Brango | 0.2% | 1 | `1` (10) |

??? abstract "ACIKLAMA2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.2% | 3918 | `[10 haneli numara]` (3886); `19***` (22); `[8 haneli numara]` (6); `Ha*** Cö***` (1); `c7***` (1); `22*** /*** 16***` (1); `AB*** YI***` (1) |
    | eTic·Adım | 73.5% | 3530 | `[1*** ha***` (3232); `[8*** ha***` (34); `E-*** AV***` (28); `Ko*** Ye***` (4); `Nu*** çe***` (2); `CE*** KI***` (2); `Ay*** DO***` (2); `ca*** ka***` (2) |
    | eTic·DBMob | 89.2% | 4408 | `[1*** ha***` (4191); `d0***` (1); `83***` (1); `d8***` (1); `6f***` (1); `a2***` (1); `ea***` (1); `c2***` (1) |
    | Ürt·Brango | 0.0% | 1 | `YU*** KA*** /*** [1***` (1) |

??? abstract "ACIKLAMA3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.6% | 3893 | `[16 haneli numara]` (3055); `Hı*** Sa***` (1006); `[14 haneli numara]` (831); `[15 haneli numara]` (5); `PZ***` (1) |
    | Rest·Altın | 47.0% | 1 | `Ad***` (2514) |
    | Sip·V1 | 92.1% | 3 | `Mo*** ge*** fa***` (20); `We*** ge*** fa***` (9); `We*** ge*** al*** fa***` (6) |
    | Rest·V2 | 63.9% | 1 | `Ad***` (3554) |
    | Mezb·V3 | 42.9% | 3 | `Ad***` (4); `Mo*** ge*** fa***` (1); `Sa***` (1) |
    | Topt·V8 | 0.6% | 2 | `Hı*** Sa***` (18); `Ad***` (2) |
    | eTic·Adım | 71.8% | 3253 | `[1*** ha***` (3234); `.***` (364); `PZ*** ha***` (7); `PT***` (4) |
    | eTic·DBMob | 89.5% | 4463 | `[1*** ha***` (4247); `PZ*** ha***` (226) |
    | Ürt·Brango | 0.0% | 1 | `27*** C*** 88*** /***` (1) |

??? abstract "ACIKLAMA4"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 46.8% | 1 | `AdisyonFisi` (2480) |
    | Rest·V2 | 63.9% | 1 | `AdisyonFisi` (3554) |
    | Mezb·V3 | 42.9% | 2 | `AdisyonFisi` (4); `Fason` (2) |
    | Topt·V8 | 0.1% | 2 | `AdisyonFisi` (2); `BekletilenSatis` (1) |

??? abstract "FATURAMALIYETI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.7% | 79 | `2200` (6); `123.22` (6); `1068.18` (3); `246.44` (3); `1148.54` (2); `845.45` (2); `53.51` (2); `8728.74` (2) |
    | Sip·V1 | 5.3% | 2 | `1010` (1); `100` (1) |
    | Topt·V8 | 53.3% | 1379 | `9666.67` (60); `19816.67` (28); `21266.67` (16); `25520` (15); `8700` (13); `11600` (13); `1500` (12); `12180` (12) |
    | eTic·Adım | 5.3% | 169 | `8900` (13); `3300` (10); `19800` (6); `17800` (6); `267000` (3); `6600` (3); `53400` (3); `26700` (3) |
    | eTic·DBMob | 78.2% | 577 | `1761.57` (42); `19.007295` (13); `16.65` (8); `12.5` (8); `18.43604` (8); `18.449417` (7); `45.314269` (7); `33.3` (6) |
    | Ürt·Elitra | 70.7% | 2255 | `200` (45); `400` (33); `800` (28); `170` (28); `600` (24); `160` (22); `1000` (20); `175` (19) |
    | Ürt·Zelmira | 59.8% | 844 | `750` (23); `4000` (16); `1500` (8); `69.17` (8); `1386` (8); `2704.55` (8); `5000` (8); `350` (8) |
    | Ürt·Brango | 85.6% | 2929 | `3000` (50); `4000` (33); `268825.6` (27); `35000` (24); `3480` (23); `500` (23); `75000` (22); `5000` (22) |

??? abstract "ARATOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1806 | `158.17` (671); `158.55` (310); `318.17` (114); `441.66` (110); `1224.99` (59); `109.93` (57); `316.35` (54); `249.99` (49) |
    | Rest·Altın | 93.8% | 1381 | `172.73` (125); `290.91` (101); `195.46` (76); `313.64` (62); `581.82` (56); `1345.46` (47); `590.91` (45); `318.18` (42) |
    | Sip·V1 | 100.0% | 16 | `1010` (8); `1800` (5); `2832` (4); `1636.36` (3); `3155` (3); `100` (3); `5987` (2); `1000` (2) |
    | Rest·V2 | 98.9% | 1792 | `1318.18` (63); `1272.73` (54); `1409.09` (50); `1340.91` (49); `1454.54` (47); `1295.45` (43); `1336.36` (42); `1363.64` (40) |
    | Mezb·V3 | 78.6% | 10 | `1` (2); `2550` (1); `30` (1); `2162` (1); `45` (1); `7.92` (1); `495.05` (1); `792.08` (1) |
    | Topt·V8 | 99.8% | 2838 | `9666.67` (60); `19816.67` (28); `0.83` (18); `21266.67` (16); `1500` (15); `25520` (15); `8700` (14); `3000` (13) |
    | eTic·Adım | 95.0% | 2051 | `1086.35` (177); `1080` (60); `4543.64` (49); `980.9` (47); `1040.25` (47); `1028.17` (44); `999.23` (38); `1089.08` (33) |
    | eTic·DBMob | 100.0% | 2359 | `74.25` (116); `74.17` (80); `82.5` (72); `70.13` (69); `63.04` (66); `51.46` (47); `38.87` (46); `34.41` (43) |
    | Ürt·Elitra | 99.1% | 3089 | `200` (46); `400` (34); `800` (31); `600` (30); `170` (28); `1000` (24); `2000` (23); `1600` (23) |
    | Ürt·Zelmira | 99.7% | 1406 | `750` (23); `1500` (14); `3000` (12); `18000` (11); `4000` (10); `6000` (9); `1386` (8); `2704.55` (8) |
    | Ürt·Brango | 99.4% | 3469 | `4000` (38); `3000` (33); `5000` (28); `35000` (26); `500` (25); `3480` (23); `10000` (23); `75000` (22) |

??? abstract "OTV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.0% | 4 | `3858.14` (1); `134.44` (1); `46.04` (1); `759.78` (1) |

??? abstract "TEVKIFAT_KDVSI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `0` · max `956.36` |
    | eTic·Adım | 0.4% | 17 | `12380.72` (1); `322.04` (1); `1308.09` (1); `240.38` (1); `1784` (1); `213.38` (1); `238.36` (1); `243.8` (1) |
    | Ürt·Elitra | 0.0% | 1 | `315` (1) |
    | Ürt·Brango | 0.7% | 30 | `109360` (1); `118608` (1); `320812` (1); `215200` (1); `302528` (1); `323040` (1); `293312` (1); `304576` (1) |

??? abstract "TEVKIFAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.4% | 1 | `1` (17) |
    | Ürt·Elitra | 0.0% | 1 | `1` (1) |
    | Ürt·Brango | 0.8% | 1 | `1` (31) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 686 | `TR***` (3056); `HE***` (837); `ME*** NA*** SA***` (112); `YA*** PE*** NA*** SA***` (47); `TI***` (22); `DS*** Gr*** Da*** İl***` (18); `Sp*** Ay*** Sa*** ve***` (8); `ID***` (6) |
    | Rest·Altın | 100.0% | 28 | `PE*** SA***` (4881); `Mu*** Ka***` (29); `İh*** Sa***` (25); `Ke*** Al***` (11); `Ha*** He***` (6); `Ha*** Bi***` (5); `Mu*** Ah*** Ün***` (5); `Ha*** be***` (4) |
    | Sip·V1 | 100.0% | 15 | `Zİ*** EV*** GE***` (15); `KI*** MO*** -*** AD***` (7); `AB*** KE*** TE*** SA***` (2); `ÜÇ*** MO*** VE*** DA***` (2); `AB*** AY***` (2); `YI*** Tİ*** YI***` (2); `WE*** TE*** CA*** AL***` (1); `AC*** MO*** -*** NU***` (1) |
    | Rest·V2 | 100.0% | 1 | `PE***` (5000) |
    | Mezb·V3 | 100.0% | 6 | `Sİ*** AY***` (6); `AL*** KA***` (3); `AH*** AÇ*** ET***` (2); `İB*** KO***` (1); `AH*** CA***` (1); `AR*** CA*** ER***` (1) |
    | Topt·V8 | 100.0% | 282 | `ŞE*** AR*** NA***` (335); `EN*** AM*** GI*** İN***` (181); `PL*** Kİ*** MA*** VE***` (98); `GL*** HI*** SA***` (79); `Sİ*** KA*** SA*** VE***` (78); `TÜ*** DI*** Tİ*** Lİ***` (76); `EM*** MA*** AM*** İM***` (74); `YA*** AM*** KA*** BO***` (72) |
    | eTic·Adım | 100.0% | 244 | `TR***` (3232); `HE***` (285); `TE*** YA*** US***` (184); `DS*** Gr*** Da*** İl***` (173); `BO*** SE*** SI*** FA***` (77); `N1***` (73); `BO*** GR*** MA*** PA***` (66); `SE*** IN*** UR*** SA***` (48) |
    | eTic·DBMob | 100.0% | 92 | `TR***` (2913); `HE***` (1294); `PA***` (228); `ME*** PE*** SA***` (84); `DS*** GR*** DA*** SA***` (59); `N1***` (58); `D-*** EL*** Hİ*** VE***` (55); `DS*** Gr*** Da*** İl***` (38) |
    | Ürt·Elitra | 100.0% | 401 | `ÇO*** YA*** NA*** LO***` (321); `GÖ*** İH*** MA*** GI***` (187); `FE*** EL*** EN*** MO***` (144); `BY*** TE*** İN*** İT***` (138); `ŞA*** BE*** İS***` (111); `MA*** PA***` (83); `MA*** GE*** Gİ***` (77); `KA*** TE*** TU*** YA***` (77) |
    | Ürt·Zelmira | 100.0% | 164 | `LA*** OR*** A.***` (146); `Mİ*** BE*** MU*** BE***` (106); `İL*** Bİ***` (88); `PE*** AM*** KA*** OL***` (70); `Sİ*** DT*** LT***` (68); `GÜ*** HI*** GÜ***` (58); `AH*** Kİ***` (55); `MO*** HO*** /*** Ha***` (54) |
    | Ürt·Brango | 100.0% | 382 | `MU*** SA***` (893); `FA*** İŞ*** HA*** KA***` (361); `TA*** AH*** VE*** ÇE***` (173); `FA*** İŞ*** HA*** MO***` (152); `FA*** İŞ*** ME*** İB***` (142); `TA*** AH*** NA***` (124); `GÜ*** GÜ*** MÜ*** LT***` (123); `VE*** DA*** AL*** BR***` (91) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `1` · max `2` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `2` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 1 | min `1` · max `1` |

??? abstract "SECIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 12.2% | 1 | `1` (317) |
    | Mezb·V3 | 28.6% | 1 | `1` (4) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `FT_Satis` (4876); `FT_SatisIade` (73); `FT_Alis` (49); `FT_AlisIade` (2) |
    | Rest·Altın | 100.0% | 1 | `FT_Satis` (5000) |
    | Sip·V1 | 100.0% | 4 | `FT_Satis` (29); `FT_Alis` (5); `FT_AlisIade` (2); `FT_SatisIade` (2) |
    | Rest·V2 | 100.0% | 1 | `FT_Satis` (5000) |
    | Mezb·V3 | 100.0% | 3 | `FT_Satis` (10); `FT_Mustahsil` (3); `FT_Alis` (1) |
    | Topt·V8 | 100.0% | 5 | `FT_Satis` (2271); `FT_Alis` (1125); `FT_SatisIK` (112); `FT_AlisIade` (10); `FT_SatisIade` (3) |
    | eTic·Adım | 100.0% | 3 | `FT_Satis` (3997); `FT_Alis` (998); `FT_SatisIade` (5) |
    | eTic·DBMob | 100.0% | 4 | `FT_Satis` (4753); `FT_Alis` (222); `FT_SatisIade` (18); `FT_AlisIade` (7) |
    | Ürt·Elitra | 100.0% | 4 | `FT_Alis` (2816); `FT_Satis` (1299); `FT_AlisIade` (43); `FT_SatisIade` (22) |
    | Ürt·Zelmira | 100.0% | 4 | `FT_Alis` (991); `FT_Satis` (755); `FT_AlisIade` (6); `FT_SatisIade` (1) |
    | Ürt·Brango | 100.0% | 6 | `FT_Alis` (4155); `FT_Satis` (763); `FT_Ihracat` (42); `FT_SatisIK` (28); `FT_SatisIade` (7); `FT_AlisIade` (5) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `2026_11` (4995); `2026_10` (4); `2026_09` (1) |
    | Rest·Altın | 100.0% | 3 | `2026_10` (3413); `2026_11` (1222); `2026_09` (365) |
    | Sip·V1 | 100.0% | 3 | `2026_09` (19); `2026_11` (14); `2026_10` (5) |
    | Rest·V2 | 100.0% | 3 | `2026_05` (3064); `2026_04` (1918); `2026_06` (18) |
    | Mezb·V3 | 57.1% | 1 | `2026_11` (8) |
    | Topt·V8 | 100.0% | 14 | `2024_12` (374); `2024_05` (340); `2024_10` (338); `2024_11` (313); `2024_01` (305); `2024_02` (302); `2024_08` (299); `2024_09` (299) |
    | eTic·Adım | 99.6% | 7 | `2026_09` (1409); `2026_10` (1401); `2026_08` (1126); `2026_11` (904); `2026_9` (104); `2026_8` (51); `2026_07` (1) |
    | eTic·DBMob | 100.0% | 6 | `2026_10` (1780); `2026_09` (1598); `2026_11` (993); `2026_08` (622); `2026_8` (6); `2026_9` (1) |
    | Ürt·Elitra | 100.0% | 11 | `2026_03` (431); `2026_10` (427); `2026_01` (424); `2026_07` (411); `2026_06` (408); `2026_09` (404); `2026_08` (404); `2026_04` (393) |
    | Ürt·Zelmira | 100.0% | 11 | `2026_08` (209); `2026_07` (202); `2026_09` (197); `2026_10` (182); `2026_06` (181); `2026_04` (168); `2026_01` (156); `2026_02` (135) |
    | Ürt·Brango | 100.0% | 11 | `2026_07` (709); `2026_04` (668); `2026_08` (640); `2026_09` (629); `2026_06` (612); `2026_10` (607); `2026_05` (535); `2026_03` (353) |

??? abstract "SAYFA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `1` · max `68` |
    | Topt·V8 | 14.9% | 2 | `1` (521); `2` (3) |
    | eTic·DBMob | 0.0% | 1 | `1` (1) |
    | Ürt·Elitra | 0.1% | 1 | `1` (5) |
    | Ürt·Zelmira | 14.3% | 1 | `1` (250) |
    | Ürt·Brango | 96.2% | 2 | `1` (4751); `2` (12) |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 14.3% | 1 | `+` (2) |
    | eTic·DBMob | 0.0% | 1 | `+` (1) |
    | Ürt·Zelmira | 0.2% | 1 | `+` (3) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Kdv_Dahil` (4947); `Kdv_Haric` (53) |
    | Rest·Altın | 100.0% | 1 | `Kdv_Dahil` (5000) |
    | Sip·V1 | 100.0% | 2 | `Kdv_Dahil` (36); `Kdv_Haric` (2) |
    | Rest·V2 | 100.0% | 1 | `Kdv_Dahil` (5000) |
    | Mezb·V3 | 100.0% | 2 | `Kdv_Haric` (9); `Kdv_Dahil` (5) |
    | Topt·V8 | 100.0% | 2 | `Kdv_Haric` (3059); `Kdv_Dahil` (462) |
    | eTic·Adım | 100.0% | 2 | `Kdv_Dahil` (3858); `Kdv_Haric` (1142) |
    | eTic·DBMob | 100.0% | 2 | `Kdv_Dahil` (4820); `Kdv_Haric` (180) |
    | Ürt·Elitra | 100.0% | 2 | `Kdv_Haric` (4093); `Kdv_Dahil` (87) |
    | Ürt·Zelmira | 100.0% | 2 | `Kdv_Dahil` (1169); `Kdv_Haric` (584) |
    | Ürt·Brango | 100.0% | 2 | `Kdv_Haric` (4999); `Kdv_Dahil` (1) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.8% | 9 | min `31796` · max `42300` |
    | eTic·Adım | 55.8% | 10 | min `146` · max `214` |
    | eTic·DBMob | 89.3% | 4 | min `201` · max `232` |
    | Ürt·Brango | 100.0% | 9 | min `574` · max `633` |

??? abstract "OzelKod2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.2% | 3 | min `1626` · max `39886` |
    | eTic·Adım | 0.0% | 0 | min `180` · max `208` |

??? abstract "ToplamMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 32 | `1` (3830); `2` (707); `3` (206); `4` (93); `5` (46); `6` (43); `7` (15); `8` (10) |
    | Rest·Altın | 100.0% | 35 | `5` (764); `4` (735); `2` (570); `6` (553); `7` (519); `3` (510); `8` (359); `1` (304) |
    | Sip·V1 | 100.0% | 4 | `1` (32); `2` (4); `4` (1); `3` (1) |
    | Rest·V2 | 100.0% | 57 | `6` (1337); `9` (465); `7` (422); `5` (369); `4` (342); `8` (324); `12` (284); `3` (248) |
    | Mezb·V3 | 92.9% | 8 | `1` (4); `2` (2); `1081` (2); `3` (1); `99` (1); `0.01` (1); `4` (1); `8` (1) |
    | Topt·V8 | 100.0% | 1593 | `1` (685); `1000` (56); `500` (47); `3000` (42); `2000` (39); `5000` (37); `2500` (32); `2` (31) |
    | eTic·Adım | 100.0% | 424 | `1` (3780); `2` (282); `3` (71); `4` (59); `5` (47); `10` (41); `6` (27); `30` (12) |
    | eTic·DBMob | 100.0% | 108 | `1` (3656); `2` (562); `3` (162); `10` (115); `4` (97); `5` (84); `6` (47); `7` (33) |
    | Ürt·Elitra | 100.0% | 818 | `1` (1622); `2` (325); `3` (199); `4` (151); `6` (100); `5` (93); `10` (88); `8` (81) |
    | Ürt·Zelmira | 100.0% | 365 | `1` (497); `2` (167); `3` (107); `4` (97); `5` (68); `6` (46); `7` (29); `8` (29) |
    | Ürt·Brango | 100.0% | 878 | `1` (1891); `2` (536); `3` (81); `100` (74); `200` (51); `6` (47); `160` (45); `4` (41) |

??? abstract "ToplamReferansMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 32 | `1` (3830); `2` (707); `3` (206); `4` (93); `5` (46); `6` (42); `7` (15); `8` (10) |
    | Rest·Altın | 100.0% | 35 | `5` (764); `4` (735); `2` (570); `6` (553); `7` (519); `3` (510); `8` (359); `1` (304) |
    | Sip·V1 | 100.0% | 4 | `1` (32); `2` (4); `4` (1); `3` (1) |
    | Rest·V2 | 100.0% | 57 | `6` (1337); `9` (465); `7` (422); `5` (369); `4` (342); `8` (324); `12` (284); `3` (248) |
    | Mezb·V3 | 78.6% | 7 | `1` (4); `1081` (2); `2` (1); `99` (1); `0.01` (1); `4` (1); `8` (1) |
    | Topt·V8 | 100.0% | 1593 | `1` (685); `1000` (56); `500` (47); `3000` (42); `2000` (39); `5000` (37); `2500` (32); `2` (31) |
    | eTic·Adım | 93.4% | 133 | `1` (3861); `2` (315); `3` (86); `4` (83); `5` (35); `6` (26); `7` (20); `10` (12) |
    | eTic·DBMob | 100.0% | 105 | `1` (3663); `2` (561); `3` (161); `4` (114); `10` (97); `5` (91); `6` (47); `7` (32) |
    | Ürt·Elitra | 65.2% | 814 | `1` (440); `2` (241); `3` (154); `4` (120); `6` (81); `10` (80); `5` (73); `8` (64) |
    | Ürt·Zelmira | 81.4% | 338 | `1` (253); `2` (140); `3` (107); `4` (85); `5` (66); `6` (44); `8` (28); `7` (27) |
    | Ürt·Brango | 37.8% | 541 | `1` (220); `2` (75); `100` (57); `200` (41); `160` (36); `3` (35); `4` (28); `500` (26) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `2` (4878); `1` (122) |
    | Rest·Altın | 100.0% | 1 | `2` (5000) |
    | Sip·V1 | 100.0% | 2 | `1` (31); `2` (7) |
    | Rest·V2 | 100.0% | 1 | `2` (5000) |
    | Mezb·V3 | 78.6% | 2 | `2` (7); `1` (4) |
    | Topt·V8 | 100.0% | 2 | `2` (2393); `1` (1128) |
    | eTic·Adım | 100.0% | 2 | `2` (3997); `1` (1003) |
    | eTic·DBMob | 100.0% | 2 | `2` (4760); `1` (240) |
    | Ürt·Elitra | 100.0% | 2 | `1` (2838); `2` (1342) |
    | Ürt·Zelmira | 100.0% | 2 | `1` (992); `2` (761) |
    | Ürt·Brango | 100.0% | 2 | `1` (4162); `2` (838) |

??? abstract "FaturaAdres_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.5% | 3922 | min `0` · max `1218233` |
    | Rest·Altın | 0.1% | 7 | min `1012` · max `2084` |
    | Topt·V8 | 0.1% | 2 | min `11` · max `13` |
    | eTic·Adım | 75.2% | 3680 | min `14046` · max `308253` |
    | eTic·DBMob | 89.6% | 4466 | min `215567` · max `274381` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5000) |
    | Rest·Altın | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (38) |
    | Rest·V2 | 100.0% | 1 | `1` (5000) |
    | Mezb·V3 | 92.9% | 1 | `1` (13) |
    | Topt·V8 | 100.0% | 1 | `1` (3521) |
    | eTic·Adım | 99.2% | 1 | `1` (4976) |
    | eTic·DBMob | 99.3% | 1 | `1` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `1` (4180) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1753) |
    | Ürt·Brango | 100.0% | 1 | `1` (5000) |

??? abstract "Iptal"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.4% | 1 | `1` (12) |
    | Rest·Altın | 0.0% | 1 | `1` (1) |
    | Rest·V2 | 0.0% | 1 | `1` (2) |
    | Topt·V8 | 0.2% | 1 | `1` (6) |

??? abstract "Rota"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 24.8% | 25 | `1627` (82); `1642` (70); `1641` (67); `1624` (59); `1626` (54); `1640` (53); `1639` (53); `1625` (52) |
    | Rest·Altın | 100.0% | 50 | `36156` (215); `34136` (146); `34137` (144); `36152` (128); `33124` (127); `33128` (122); `33125` (121); `38158` (119) |
    | Sip·V1 | 76.3% | 1 | `3` (29) |
    | Rest·V2 | 0.0% | 1 | `1` (7) |
    | Mezb·V3 | 42.9% | 1 | `1` (6) |
    | Topt·V8 | 0.6% | 1 | `1` (22) |

??? abstract "Sube_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 25.8% | 7 | min `1` · max `17` |
    | Rest·Altın | 94.1% | 1 | min `1` · max `1` |
    | Rest·V2 | 35.2% | 1 | min `2` · max `2` |
    | Mezb·V3 | 28.6% | 1 | min `1` · max `1` |
    | Topt·V8 | 0.5% | 2 | min `1` · max `2` |
    | eTic·Adım | 29.0% | 4 | min `2` · max `6` |
    | eTic·DBMob | 7.9% | 4 | min `1` · max `6` |

??? abstract "VadeUygula"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 0.2% | 1 | `1` (4) |

??? abstract "KDVeksiTEVKIFAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 94.1% | 1490 | `15.82` (671); `15.85` (310); `31.82` (114); `88.33` (111); `50` (60); `21.98` (57); `31.63` (54); `28.33` (49) |
    | Rest·Altın | 93.8% | 1233 | `17.27` (126); `29.09` (106); `19.54` (78); `31.36` (63); `58.18` (60); `134.54` (48); `59.09` (47); `31.82` (47) |
    | Sip·V1 | 92.1% | 15 | `202` (8); `180` (5); `283.2` (4); `163.64` (3); `315.5` (3); `598.7` (2); `200` (2); `40` (1) |
    | Rest·V2 | 98.9% | 1766 | `131.82` (63); `127.27` (54); `140.91` (50); `134.09` (49); `145.46` (48); `129.55` (44); `133.64` (42); `136.36` (40) |
    | Mezb·V3 | 50.0% | 6 | `0.18` (2); `252` (1); `0.08` (1); `4.95` (1); `7.92` (1); `168.22` (1) |
    | Topt·V8 | 93.3% | 2675 | `1933.33` (60); `3963.33` (28); `0.17` (18); `4253.33` (16); `300` (14); `1740` (14); `100` (13); `600` (12) |
    | eTic·Adım | 90.7% | 1825 | `108.64` (177); `108` (60); `454.36` (51); `98.09` (47); `104.03` (47); `102.82` (44); `108.91` (43); `227.09` (42) |
    | eTic·DBMob | 99.5% | 2227 | `14.85` (116); `14.83` (80); `16.5` (73); `14.02` (69); `12.61` (66); `10.29` (47); `7.77` (46); `6.88` (44) |
    | Ürt·Elitra | 37.6% | 1210 | `40` (43); `34` (28); `80` (27); `32` (22); `35` (18); `70` (16); `120` (15); `102` (11) |
    | Ürt·Zelmira | 47.5% | 752 | `277.2` (8); `295.45` (8); `13.83` (7); `534` (4); `45.41` (4); `548` (3); `1650` (3); `28333.33` (3) |
    | Ürt·Brango | 18.4% | 725 | `14166.67` (9); `0.01` (9); `6696` (9); `73125` (7); `390` (7); `28258.56` (7); `585` (5); `28333.2` (5) |

??? abstract "Tevk_Payi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.6% | 1 | `2` (3922) |
    | eTic·Adım | 45.6% | 2 | `2` (3353); `5` (17) |
    | eTic·DBMob | 89.3% | 1 | `2` (4462) |
    | Ürt·Elitra | 0.0% | 1 | `5` (1) |
    | Ürt·Brango | 0.9% | 1 | `5` (42) |

??? abstract "Tevk_Paydasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.6% | 1 | `3` (3922) |
    | eTic·Adım | 45.6% | 2 | `3` (3353); `10` (17) |
    | eTic·DBMob | 89.3% | 1 | `3` (4462) |
    | Ürt·Elitra | 0.0% | 1 | `10` (1) |
    | Ürt·Brango | 0.9% | 1 | `10` (42) |

??? abstract "UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 92.6% | 4750 | `01a1ee71-04a3-7446-9aa6-e48e9e356f42` (1); `01a1ee6a-777b-70a8-a33d-c83a76d24642` (1); `01a1ee63-9cfc-7b10-a12a-a18b442b5f4e` (1); `01a1ee59-7ad9-7434-a840-8172c3718abe` (1); `01a1ee49-fc29-7e76-a264-96130b0cee70` (1); `01a1ee48-bbfe-77dc-9d82-a4ca25ead198` (1); `84b1be3d-1d89-44e6-93da-3554bb46ef1c` (1); `8820fdbd-3b7a-493f-b68c-3166c789bf77` (1) |
    | Rest·Altın | 55.0% | 2893 | `01a1d533-11e6-7c09-9ca3-[9 hane]a5e` (1); `01a1d514-beb4-78a1-b7d3-23e287df8aef` (1); `01a1d520-cb2b-7a57-bb5d-17be67eb590b` (1); `01a1d523-4605-779b-99cf-13b7898b17b3` (1); `01a1d512-836a-711d-81c9-[8 hane]f8a6` (1); `01a1d4c6-87ee-7741-8d55-edcc7f5cf548` (1); `01a1d4b1-ea00-7499-9e91-cedc96567bad` (1); `01a1d4b2-f198-7deb-a3fb-bd[7 hane]f7f` (1) |
    | Sip·V1 | 34.2% | 13 | `e023951b-a53b-405e-a172-d6f7f71a4fff` (1); `337a5feb-8b01-49e4-94e3-da5d3d66120d` (1); `a07fdfa4-02e8-4e30-b357-2f6f6ca61f0e` (1); `9e344478-44bb-4808-ba43-094c72cbd818` (1); `[8 hane]-61fd-49b0-84cb-45ed979529db` (1); `9e1b3ace-8bf5-4116-ada8-a2468b01f3c0` (1); `faa5eb0a-4bf4-400e-ab5e-8ae3210f743a` (1); `[8 hane]-d51b-4fc9-8e19-73547c12cf5a` (1) |
    | Topt·V8 | 66.5% | 2340 | `019e3f1c-9b00-7f1c-b0bd-abd4fa1d2d56` (1); `00eec041-da2a-4c80-81c5-162a98a84beb` (1); `52c7fa1b-4525-4edc-8cc1-264dbb58df98` (1); `38066db4-e54c-4b65-a055-baac518218df` (1); `8aab0e32-1bbd-4c32-bdac-78595dad4fe1` (1); `add1f721-9f58-4225-9a06-ef622d60a349` (1); `2ad9de80-d72d-4d4f-b9c1-62a4d65c26dd` (1); `8e7339c1-9468-42d6-9c38-6d904b330624` (1) |
    | eTic·Adım | 89.3% | 4479 | `005056B0-091F-1FD1-AFA4-63D[7 hane]C7` (2); `7de3e445-8562-4fd3-8a2d-4553b222a638` (1); `b64aa92a-bbfa-436b-9272-9c028d72d869` (1); `3e16d16c-bdbb-4dbb-8332-c23729f047fa` (1); `afef1452-a1d8-4668-ab8e-17ceedf4e193` (1); `[7 hane]e-1248-40ae-b2f9-[7 hane]fff95` (1); `e027538a-301e-4c73-8d86-829c02d9ebe3` (1); `76b065ab-6b67-45d0-a30c-86e8c90f03de` (1) |
    | eTic·DBMob | 92.5% | 4651 | `eeaa9c56-057c-41d5-bbf7-6c89c82e99bb` (1); `bc7db83a-46be-4d70-820c-8c449d7e03b8` (1); `6e6f4279-441b-4458-b07e-7943f8e89709` (1); `e2355d73-9e14-4ea5-9417-f830bc618471` (1); `6cb0b51c-81c1-4cec-bbba-ac351d40f55c` (1); `4a5ba71f-0b37-480a-a1fc-b90d3c5cef2f` (1); `[8 hane]-6827-4cee-85b1-10b7bef20241` (1); `9d6767e2-efb6-42a7-a4a0-e0723d7f8630` (1) |
    | Ürt·Elitra | 0.0% | 1 | `c14447a7-480d-45cf-846d-98e66b804b0f` (1) |
    | Ürt·Brango | 11.0% | 521 | `a05cc5a5-1edc-4cd1-855a-95b6da277b27` (1); `db1a8015-2d46-42d6-a7c8-a[7 hane]f05e` (1); `6EFA24DA-97CD-436D-B46E-D5E[8 hane]B` (1); `5AF3726D-69AB-4FDA-97CD-395BDE40D1E9` (1); `6F2935CF-D56F-4B29-8A79-49E031FED2CC` (1); `8DEBC32B-81A6-4EF4-986C-8FE4FAF79434` (1); `1E45C095-BF2C-44EE-8555-0D0E02C77127` (1); `B3116FD9-338B-476B-BAB3-71D2C109B072` (1) |

??? abstract "EFaturaNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 18.8% | 823 | `[16 hane]` (452); `CNB[13 hane]` (357); `RMF[13 hane]` (14) |
    | Rest·Altın | 55.0% | 2894 | `MN[14 hane]` (2569); `VGU[13 hane]` (195); `OSQ[13 hane]` (122); `ALF[13 hane]` (8) |
    | Topt·V8 | 0.1% | 3 | `EEY[13 hane]` (2); `FYF[13 hane]` (1) |

??? abstract "EFaturaDurumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.5% | 2 | `Kuyrukta` (3875); `Onaylandı` (3) |
    | Rest·Altın | 12.2% | 1 | `UniCloud` (317) |
    | Sip·V1 | 34.2% | 1 | `Kuyrukta` (13) |
    | Topt·V8 | 66.4% | 3 | `İşleniyor` (2245); `Onaylandı` (61); `Cevap Verilmedi` (33) |
    | eTic·Adım | 75.2% | 2 | `Kuyrukta` (3819); `Approved` (3) |
    | eTic·DBMob | 89.0% | 3 | `Kuyrukta` (4423); `Onaylandı` (2); `Reddedildi` (1) |
    | Ürt·Elitra | 0.0% | 1 | `Kuyrukta` (1) |

??? abstract "EFaturaAltDurumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.3% | 819 | `[kod]` (764); `oxec69goh1` (1); `gxec69ergj` (1); `bxec69dnjm` (1); `oxec69d4dz` (1); `GYQ568WAW8` (1); `WYQ568VHHU` (1); `ixec68yuco` (1) |
    | Rest·Altın | 25.2% | 2576 | `[kod]` (8) |
    | Topt·V8 | 8.7% | 5 | `GİB'e iletildi.` (200); `BAŞARI İLE TAMAMLANDI` (65); `İşleniyor` (18); `HEDEFTEN SISTEM YANITI GELMEDI` (14); `Kuyrukta` (11) |

??? abstract "DipIsktOrani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.2% | 1 | `2.0376` (1) |
    | eTic·Adım | 0.1% | 3 | `5.0279` (1); `4.5643` (1); `10` (1) |
    | eTic·DBMob | 0.0% | 1 | `3.8462` (1) |

??? abstract "TevkifatKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.4% | 1 | `627` (17) |
    | Ürt·Elitra | 0.0% | 1 | `627` (1) |
    | Ürt·Brango | 0.9% | 1 | `627` (42) |

??? abstract "EkVergiler"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.0% | 1 | `31.53` (1) |

??? abstract "Borc"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.2% | 1612 | `173.99` (671); `174.4` (310); `349.99` (143); `529.99` (110); `1224.99` (60); `131.91` (57); `347.98` (54); `299.99` (51) |
    | Rest·Altın | 93.8% | 675 | `190` (125); `320` (101); `215` (76); `345` (62); `640` (57); `1480` (54); `380` (54); `650` (50) |
    | Sip·V1 | 81.6% | 16 | `1212` (7); `3115.2` (4); `1980` (3); `6585.7` (2); `3470.5` (2); `100` (2); `1200` (2); `240` (1) |
    | Rest·V2 | 98.9% | 853 | `1475` (88); `1450` (87); `1500` (85); `1400` (83); `1550` (82); `1425` (78); `1600` (63); `1470` (57) |
    | Mezb·V3 | 71.4% | 9 | `1.18` (2); `2802` (1); `30` (1); `45` (1); `8` (1); `500` (1); `800` (1); `2300` (1) |
    | Topt·V8 | 67.8% | 2097 | `1` (15); `1749.6` (8); `73200` (6); `27000` (6); `3780` (5); `3600` (5); `113088` (5); `24516` (5) |
    | eTic·Adım | 82.0% | 1500 | `1194.99` (177); `1188` (59); `4998` (49); `1078.99` (47); `1144.28` (47); `1130.99` (44); `1099.15` (38); `1197.99` (33) |
    | eTic·DBMob | 96.0% | 2160 | `89.1` (116); `89` (80); `99` (72); `84.15` (70); `75.65` (66); `61.75` (47); `46.64` (46); `41.29` (43) |
    | Ürt·Elitra | 32.0% | 1075 | `59245` (21); `55250` (13); `30600` (10); `2000` (9); `2400` (9); `50000` (8); `57200` (7); `600` (6) |
    | Ürt·Zelmira | 43.2% | 634 | `3000` (12); `18000` (10); `1500` (8); `7500` (6); `6000` (6); `6300` (5); `8245` (4); `17000` (4) |
    | Ürt·Brango | 16.5% | 686 | `2280000` (9); `840000` (6); `1312698` (5); `900000` (5); `15000` (4); `10800` (4); `1080000` (4); `5000` (4) |

??? abstract "Alacak"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.7% | 112 | `1919.99` (4); `26.38` (3); `835.99` (2); `196.68` (2); `1759.99` (2); `499` (2); `9601.616` (2); `559.99` (1) |
    | Sip·V1 | 18.4% | 5 | `1800` (2); `1980` (2); `3470.5` (1); `1212` (1); `120` (1) |
    | Mezb·V3 | 7.1% | 1 | `2162` (1) |
    | Topt·V8 | 32.0% | 783 | `11600` (70); `25520` (31); `23780` (28); `12180` (21); `1800` (15); `10440` (13); `2400` (12); `600` (10) |
    | eTic·Adım | 18.0% | 729 | `1000` (25); `3000` (21); `150` (21); `600` (16); `120` (14); `1200` (9); `2000` (7); `300` (7) |
    | eTic·DBMob | 4.0% | 216 | `50` (12); `100` (4); `180` (3); `15` (3); `120` (3); `200` (3); `17.5` (2); `59.99` (2) |
    | Ürt·Elitra | 67.1% | 2153 | `240` (43); `480` (29); `204` (28); `192` (22); `210` (19); `800` (19); `420` (18); `1000` (15) |
    | Ürt·Zelmira | 56.5% | 799 | `750` (23); `4000` (10); `3000` (9); `1500` (9); `500` (9); `1663.2` (8); `350` (8); `2000` (7) |
    | Ürt·Brango | 82.9% | 2947 | `4000` (33); `3000` (30); `35000` (24); `3480` (23); `500` (23); `75000` (22); `5000` (21); `90000` (20) |

??? abstract "EFaturaTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 73.9% | 3 | `SATIS` (3392); `ISTISNA` (539); `IADE` (1) |
    | Sip·V1 | 2.6% | 1 | `SATIS` (1) |
    | Topt·V8 | 66.5% | 4 | `SATIS` (2199); `IHRACKAYITLI` (112); `ISTISNA` (21); `IADE` (9) |
    | eTic·Adım | 89.3% | 4 | `SATIS` (4422); `ISTISNA` (35); `TEVKIFAT` (17); `IADE` (5) |
    | eTic·DBMob | 92.5% | 2 | `SATIS` (4628); `ISTISNA` (26) |
    | Ürt·Elitra | 0.0% | 1 | `IADE` (1) |
    | Ürt·Brango | 11.7% | 3 | `SATIS` (492); `ISTISNA` (42); `TEVKIFAT` (29) |

??? abstract "EFaturaTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.9% | 2 | `TICARIFATURA` (3911); `TEMELFATURA` (2) |
    | Sip·V1 | 2.6% | 1 | `TICARIFATURA` (1) |
    | Topt·V8 | 66.5% | 2 | `TICARIFATURA` (2332); `TEMELFATURA` (9) |
    | eTic·Adım | 78.0% | 1 | `TICARIFATURA` (3825) |
    | eTic·DBMob | 89.7% | 1 | `TICARIFATURA` (4479) |
    | Ürt·Elitra | 0.0% | 1 | `TEMELFATURA` (1) |
    | Ürt·Brango | 0.7% | 1 | `IHRACAT` (42) |

??? abstract "EFaturaSenaryo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 73.9% | 3 | `EArşiv` (3878); `EFatura` (34); `TEMELFATUR` (19) |
    | Sip·V1 | 34.2% | 1 | `EArşiv` (13) |
    | Topt·V8 | 66.4% | 2 | `EFATURA` (2278); `EARSIV` (61) |
    | eTic·Adım | 89.3% | 4 | `EArşiv` (3628); `TEMELFATUR` (523); `EFatura` (197); `TICARIFATU` (131) |
    | eTic·DBMob | 92.5% | 4 | `EArşiv` (4262); `EFatura` (214); `TEMELFATUR` (164); `TICARIFATU` (11) |
    | Ürt·Brango | 11.0% | 2 | `TICARIFATU` (459); `TEMELFATUR` (62) |

??? abstract "EFaturaDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 68.6% | 3 | `100` (3822); `200` (34); `1000` (3) |
    | Sip·V1 | 34.2% | 1 | `100` (13) |
    | Topt·V8 | 66.4% | 6 | `0` (2031); `1000` (200); `1300` (33); `14000` (32); `10000` (29); `1220` (14) |
    | eTic·Adım | 75.0% | 3 | `100` (3560); `200` (3); `1000` (3) |
    | eTic·DBMob | 83.1% | 4 | `100` (4186); `200` (50); `1000` (2); `1200` (1) |
    | Ürt·Elitra | 0.0% | 1 | `100` (1) |

??? abstract "IrsaliyeNoGonder"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.6% | 1 | `1` (20) |

??? abstract "SevkEdilebilir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 27.1% | 1 | `1` (1109) |
    | Rest·Altın | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (38) |
    | Rest·V2 | 100.0% | 1 | `1` (5000) |
    | Mezb·V3 | 64.3% | 1 | `1` (9) |
    | Topt·V8 | 100.0% | 1 | `1` (3521) |
    | eTic·Adım | 18.5% | 1 | `1` (954) |
    | eTic·DBMob | 7.6% | 1 | `1` (525) |
    | Ürt·Elitra | 100.0% | 1 | `1` (4180) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1753) |
    | Ürt·Brango | 100.0% | 1 | `1` (5000) |

??? abstract "FaturaSeriGonder"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 0.0% | 1 | `1` (1) |

??? abstract "Aktarim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 7.4% | 1 | `1` (308) |

??? abstract "RetailFatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 23.5% | 670 | min `152444` · max `922419` |

??? abstract "Fatura_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.8% | 5000 | `2F0F1FE3-CC58-45F6-9FB9-581B285EBDFD` (1); `CDD01BB4-2A27-4FCF-92A9-FC983AB03E71` (1); `3C141C4C-0F7B-4D34-B49B-0F01A[7 hane]` (1); `2B9CC8BA-6FB2-472B-846A-61D1C2CB20F9` (1); `A1E3FCED-9054-4E5A-A889-A59A71D0B94D` (1); `610FB09A-6A96-4962-967A-0B3428BC5744` (1); `FF4AB501-9253-4404-BA84-E41FAE6B4D12` (1); `D483D1DC-786A-461B-8CF7-EA8FAB6610FA` (1) |
    | Rest·Altın | 100.0% | 5000 | `876C320A-8FD2-431A-BDF1-F8D56A8D0882` (1); `1C56F995-995E-4EF1-A08B-473FA56BCF27` (1); `0BE6ACD9-A87F-4A73-BD7B-7FD139192C3D` (1); `E2AD2289-BF6C-4958-AFB6-1A712F61DC90` (1); `BF94CD3D-FD1B-4457-8CF4-286FCD7C5E34` (1); `96594A86-DA39-445D-AEE7-EC69531A430B` (1); `4A39ADA7-C3A7-4F1A-ABF7-934DF2CA3147` (1); `B592B133-8C31-4962-AABC-FB5C1233E243` (1) |
    | Sip·V1 | 100.0% | 38 | `2C03713F-5994-4FFD-A3B2-A698E1D3EC05` (1); `AE301A9C-B00F-456A-ABFE-542F34C3836C` (1); `D047EC76-CE78-4808-8DCE-B8BDA[7 hane]` (1); `16CDD9FE-B651-453C-A384-5507E6115BA6` (1); `D4E1B92E-DD17-4CA0-A070-4BE4ED66B832` (1); `5907AA62-0577-4DA1-BB22-68AB[7 hane]C` (1); `15A67B09-6F93-4943-9FD2-97EFB42C51ED` (1); `5356E021-FDAE-4DC4-ABC4-B67C1BB902EC` (1) |
    | Rest·V2 | 41.2% | 5000 | `EDCB2A67-EE96-41D5-9B0C-21AF15D599D3` (1); `DF5D83E2-DE01-4EE2-A681-4BA30514E732` (1); `79DE8769-01AC-4DE7-BAF9-E543817C5C52` (1); `[8 hane]-F9E6-45FB-9F9E-737034A41C38` (1); `DCF43E72-FDE9-4C91-991B-4050B2D97460` (1); `02E7831A-3EDD-4D5F-8287-95543FD7B7E8` (1); `BDC93F3B-F438-466C-B9B3-CDF2AD322C15` (1); `6E4CA42A-0BD8-4898-967E-55CE64F3E6A6` (1) |
    | Mezb·V3 | 78.6% | 11 | `A90196CA-5005-4010-8CE6-63CB40D0F0C6` (1); `D1A91368-4527-4141-ABB3-692F56547D34` (1); `4F435FD2-F415-4DE8-9733-[8 hane]DE35` (1); `04030CF5-6D3A-4C4B-8865-1BAEC582B072` (1); `fcdd090e-a055-4c64-a1a3-1b9baa714aab` (1); `[7 hane]d-cf4d-4895-9661-a1bd3716c74d` (1); `A9116D03-BB8D-4CF3-B490-4F676A14A822` (1); `5F212A64-8FF1-40B8-9BB8-A5ED6437D392` (1) |
    | Topt·V8 | 100.0% | 3521 | `09BD6DDA-88C3-465D-BA86-6942C47D96F4` (1); `80E72AEF-5340-4AEF-92C5-EE9DEBCE0FFF` (1); `4427BCAB-0F05-4D1E-BC99-162B76DED8E3` (1); `451C70BD-F8D3-4BF7-BFFE-0D5307D118EE` (1); `89170CB1-264D-482D-8208-A9CA4B20F27C` (1); `44B3928C-EB14-4B54-ADE1-B93A67F37F57` (1); `30093C62-5059-45DA-A5E9-9B[9 hane]C` (1); `7A2FE756-CD4A-4A61-A3D4-DC3DB64C228E` (1) |
    | eTic·Adım | 84.5% | 5000 | `c2c4f353-5bdd-466e-b90c-a2190bdf2d06` (1); `9ec86af4-e890-4afe-8bf3-ee1a1bea80ac` (1); `4b4acb50-cdb1-4f6d-8d94-cf671aef29b3` (1); `d16d64f2-4a2b-4868-8e00-0c48cc083c51` (1); `e6f56ffa-3017-474e-acea-503ce1a89830` (1); `8fdf9fb0-3f90-4298-a0d8-2b556b43ae7a` (1); `97d136d9-b880-452f-bab0-bca7cec33d68` (1); `92a2fa7b-5414-47b3-957f-3fb[8 hane]c` (1) |
    | eTic·DBMob | 80.9% | 5000 | `3212cd92-673e-416e-8d9b-a9b3acadf4ad` (1); `6985d55c-2257-4343-9b9a-eaa0e7338b11` (1); `E8FA3CAD-CB55-40C9-B39B-5B995BADB265` (1); `c1bfb4b8-3464-4e44-bf6e-45f653b6be8b` (1); `6e0a8f4e-6add-4bfd-bd4b-[9 hane]f85` (1); `[8 hane]-80c1-44c5-97a4-21f9d1e0df1b` (1); `0aca28c3-066e-4080-98c0-53c00c8b9ac3` (1); `3dc92366-72ed-4184-89f5-160842d27fc9` (1) |
    | Ürt·Elitra | 100.0% | 4180 | `AB2761B8-8360-49BD-8497-B4FA4D108F3B` (1); `F0E19A37-1F90-4588-A691-DEDEEC2D73DF` (1); `732089CC-FDC0-4B1E-98F4-CE369561A758` (1); `C1DA610D-727B-4278-9487-E687DD9BFFBC` (1); `591FFF19-9CC9-47AF-B1A5-[8 hane]FB6B` (1); `40B74CFE-183E-4ABD-A298-41CA04F04C51` (1); `A9283B23-334B-4012-B1F8-C44565EE4F6D` (1); `70C63D1F-1A8A-4389-90FF-9B5E[8 hane]` (1) |
    | Ürt·Zelmira | 100.0% | 1753 | `64A43EEB-AE74-410E-A428-7C08E5F39CFD` (1); `CF5DF3C3-ECA4-47F0-ACCC-5BA25BAC9647` (1); `3FF130E6-9070-4ABE-B253-471921D7127A` (1); `9B24A5F5-15EC-4BBE-A062-E0D3AFC18AC0` (1); `E66FA2FF-32C2-4C18-AFB0-4D5327C6FC20` (1); `918535C9-19FA-4454-9013-E7FF6CD8AC3C` (1); `9949E1C2-6EE2-4CF5-A98C-1ADC4A1C7D3E` (1); `62E1C976-ED88-4F68-A77C-35F918A1BAE2` (1) |
    | Ürt·Brango | 100.0% | 5000 | `38AF4990-3B82-430D-88CA-9BC901FEC99C` (1); `033BC7A1-CBAE-4F62-B5E5-425C56AC54E6` (1); `6644E6B8-C033-480D-A213-CD04012CADB5` (1); `CFF46202-4CD4-45BF-A97C-434AEA622160` (1); `E55A4087-FE7D-49B2-A189-1BF7A3B37F4A` (1); `636045C5-CDBE-4628-AF38-1F7DFA335FEE` (1); `945A857D-C7F5-48D9-822F-B9BBA933EA14` (1); `87382B5B-53B8-4C0F-92AE-561C01EFFBE5` (1) |

??? abstract "FaturaDT_Sayisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.6% | 13 | `1` (120); `2` (17); `3` (5); `4` (5); `8` (4); `5` (3); `6` (3); `15` (2) |
    | Sip·V1 | 23.7% | 1 | `1` (9) |
    | Mezb·V3 | 35.7% | 4 | `1` (2); `2` (1); `3` (1); `4` (1) |
    | Topt·V8 | 21.3% | 14 | `1` (540); `2` (132); `3` (31); `4` (19); `5` (9); `6` (4); `8` (3); `11` (3) |
    | eTic·Adım | 40.4% | 18 | `1` (784); `2` (83); `3` (33); `4` (23); `5` (16); `7` (8); `8` (6); `6` (5) |
    | eTic·DBMob | 8.2% | 27 | `1` (152); `2` (51); `4` (27); `3` (27); `5` (16); `8` (13); `10` (12); `7` (11) |
    | Ürt·Elitra | 100.0% | 30 | `1` (2604); `2` (621); `3` (315); `4` (193); `5` (118); `6` (74); `7` (49); `8` (36) |
    | Ürt·Zelmira | 100.0% | 26 | `1` (872); `2` (352); `3` (147); `4` (97); `5` (61); `6` (45); `8` (22); `7` (21) |
    | Ürt·Brango | 96.2% | 21 | `1` (2622); `2` (1016); `3` (382); `4` (259); `5` (191); `6` (82); `7` (59); `8` (39) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 76.634 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 14.721 | 2026-11-04 17:03:28 |
| Sip·V1 | siparis | 38 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 15.527 | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | 14 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 3.521 | 2026-10-13 12:32:41 |
| eTic·Adım | eticaret | 20.947 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 21.377 | 2026-08-24 14:52:13 |
| Ürt·Elitra | uretim | 4.180 | 2026-09-22 12:28:50 |
| Ürt·Zelmira | uretim | 1.753 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 6.255 | 2026-11-11 10:37:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FATURA.md`</small>
