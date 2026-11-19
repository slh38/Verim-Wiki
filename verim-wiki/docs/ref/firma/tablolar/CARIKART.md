# CARIKART

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Cari hesap kartı (müşteri, tedarikçi, personel, masraf carisi) — kimlik/vergi/iletişim bilgileri, fiyat ve cari grubu, risk limiti ve trigger'larla tutulan borç/alacak bakiyesi.

## Açıklama

## Ne işe yarar

Tüm cari hesapların kartı. Ek adresler **ADRES**, banka hesapları **CARIBANKA**, kişiler **CARIBIRIM**, uyarılar **CARIUYARI**, görüşmeler **CARIGORUSME**, teminatlar **TEMINAT**, cariye özel fiyatlar **FIYAT** (CariKart_FID) tablolarındadır. Hareket dökümü (ekstre) **CARIEXTR** view'ı / `FN$CariHesapExtresi` ile alınır.

## Bakiye nasıl tutulur

`BORC/ALACAK/TLBORC/TLALACAK` alanları belge trigger'larıyla **artımlı** güncellenir: FATURA, KASAISLEM, BANKAISLEM, DEKONTISL, CEKBORDRO, POSTAHSIL ve TAKSITPLANI tablolarının INSERT/UPDATE/DELETE trigger'ları (cari ekstresinin 7 kaynağıyla aynı). `BAKIYE*` kolonları bunlardan **hesaplanır**. Bakiye bozulursa doğru değer `SP$BakimCariKartToplamlari` / `SP$BakimCariKartToplamlariTEK` ile hareketlerden yeniden hesaplanır (GeraPOSWeb bunu her cari okumasında çağırıyor).

## Yazarken tetiklenen yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| UPDATE | `TGR_CARIKART_After_Update` | Masraf carisi (CRK_Masraf) bakiyesi işlenmiyorsa (SECENEK.MASRAFCARILERI=0) BORC/ALACAK'ı NULL'lar; masraf carisinden başka türe geçince bakiyeyi yeniden hesaplar; WebCarisi değişimini WEBAKTIFPASIF'e yazar |
| DELETE | `TGR_CARIKART_After_Delete` | Cariye özel FIYAT ve ADRES kayıtlarını siler, rpr_DELETEDRECORDS |

## Dikkat edilecekler (API için)

1. Bakiye alanlarını yazmayın; belge oluşturun, trigger'lar işler.
2. Silme için `__CariSil` (20+ tabloda kullanım kontrolü yapar).
3. Kod/ad değişince `SP$CariKoduVeyaAdiDegistir` ile belgelerdeki kopyaları güncelleyin.
4. `IL`/`ILCE` serbest metin ve tutarsız ('Kayseri', 'KAYSERİ', 'kayseri'); il-ilçe sözlüğü `__ILLER`, `__CITYS`, `__DISTRICT`.
5. Kişisel veri yoğun tablo (TC, telefon, adres, doğum tarihi). API'de alan bazlı yetki ve maskeleme gerekir.

## Açık sorular

- [veri karşılaştırması] CiltNo: iki yedek arasında değeri değişen carilerde hangi işlem yapılmış?
- Sipariş firmasında OZELKOD (DOGUSEVK/BATISEVK) ve OZELKOD2 (MIH01…) gerçekten sevk bölgesi/rota mı?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CariKart_ID` 🔑 identity | int |  | Birincil anahtar (identity). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `HESAPKODU` | varchar(20) | ✓ | Cari kodu. Belgelere (FATURA.HESAPKODU, FATURADT.CARIKODU…) kopyalanır; değişince SP$CariKoduVeyaAdiDegistir ile eşitlenmeli.<br>**eticaret:** 'PR' + 14 hane (pazar yeri müşterisi), 'TRENDYOL00001' gibi kanal carileri.<br>**restoran:** '00001' = perakende müşteri. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `Plasiyer_FID` | int | ✓ | Carinin satış temsilcisi → PLASIYER.<br>→ [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | · | · | **88.1** | · | 0.2 | 10.3 | 0.4 | · | 16.6 | · | · |
| 4 | `OZELKOD` | varchar(50) | ✓ | Metin özel kod.<br>**eticaret:** 'GERAPOS' — kartı GeraPOS açmış.<br>**restoran:** 'GERAPOS'.<br>**siparis:** **Sevk bölgesi** (DOGUSEVK, BATISEVK, firma adı). | **80.8** | **100.0** | **71.7** | **50.0** | · | 1.1 | 3.0 | **99.1** | · | 1.9 | · |
| 5 | `CARITURU` | varchar(12) | ✓ | Cari türünün metin karşılığı ('Perakende', 'Alıcı/Satıcı'…; bazı kayıtlarda kod: 'CRK_Alici'). | 16.5 | **100.0** | **81.6** | **100.0** | 0.7 | 31.3 | 33.1 | 0.3 | 9.2 | **98.1** | 23.3 |
| 6 | `ILGILIA` | varchar(50) | ✓ | İlgili kişi adı. | **82.5** | **100.0** | 23.9 | **100.0** | **79.6** | **73.3** | 19.7 | **99.6** | 33.8 | 9.2 | 5.6 |
| 7 | `ILGILIB` | varchar(50) | ✓ | İkinci ilgili kişi. | · | · | · | · | · | 0.2 | 0.1 | · | 4.1 | 0.9 | · |
| 8 | `ADRES` | varchar(100) | ✓ | Adres (kısa; ayrıntılı adresler ADRES tablosunda). | **71.6** | · | **83.2** | · | 0.7 | **87.8** | 47.7 | **99.6** | **57.3** | **58.0** | 29.9 |
| 9 | `IL` | varchar(20) | ✓ | İl (serbest metin; büyük/küçük harf tutarsız). | **75.4** | **96.1** | **84.9** | · | 0.5 | **90.4** | 47.1 | **99.9** | **56.8** | **73.7** | 42.6 |
| 10 | `ILCE` | varchar(20) | ✓ | İlçe. | **69.7** | · | **83.2** | · | 0.5 | **79.7** | 46.0 | **99.6** | **50.1** | 46.0 | 21.9 |
| 11 | `VDAIRESI` | varchar(50) | ✓ | Vergi dairesi ('TC' = bireysel). | **68.4** | · | **82.6** | · | 1.0 | **81.9** | 46.2 | **99.6** | **51.6** | 47.9 | 28.8 |
| 12 | `VNO` | varchar(20) | ✓ | Vergi no (10 hane) ya da TC kimlik no (11 hane). | **68.3** | · | **84.6** | · | 1.4 | **89.6** | 48.6 | **99.6** | **51.9** | **51.6** | 28.7 |
| 13 | `TELEFON_1` | varchar(20) | ✓ | Telefon 1. | 4.1 | · | **80.4** | · | 2.4 | 33.9 | 23.0 | 0.3 | **56.3** | 39.4 | 7.6 |
| 14 | `TELEFON_2` | varchar(20) | ✓ | Telefon 2. | 0.7 | · | 4.9 | · | 0.2 | 10.0 | 17.1 | · | 18.5 | 8.5 | 0.2 |
| 15 | `VADEGUNU` | smallint | ✓ | Vade gün sayısı — GeraPOS web satışında VADESI = tarih + VADEGUNU. | · | · | · | · | 0.2 | 3.6 | 1.8 | · | 11.8 | · | 0.1 |
| 16 | `MAIL` | varchar(50) | ✓ | E-posta. | **83.3** | · | 6.1 | · | 0.5 | 25.0 | 18.3 | **99.3** | 32.0 | 11.0 | 5.7 |
| 17 | `CARIDOVIZI` | varchar(5) | ✓ | Carinin hesap dövizi (TL, $, €, £). | **100.0** | **100.0** | **100.0** | **100.0** | **98.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 18 | `VRSFIYAT` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 19 | `NOTLAR` | text | ✓ | Serbest not. | · | · | 0.3 | · | · | · | 3.4 | · | 7.5 | 0.2 | · |
| 20 | `BORC` | decimal(18,6) | ✓ | **Cari dövizi cinsinden toplam borç.** Fatura/kasa/banka/dekont/çek trigger'ları artımlı tutar. | 10.5 | 46.1 | 0.4 | **50.0** | 1.4 | 38.2 | **94.5** | 0.4 | 35.5 | 45.8 | 41.0 |
| 21 | `ALACAK` | decimal(18,6) | ✓ | Cari dövizi cinsinden toplam alacak (trigger'larla). | 10.0 | 22.4 | 0.2 | **50.0** | 3.8 | 37.7 | **90.3** | 0.4 | 34.0 | 43.0 | 40.0 |
| 22 | `OZELKOD2` | varchar(50) | ✓ | Metin özel kod 2.<br>**siparis:** **Rota/bölge kodu** (MIH01, PAZ015…) — %72 dolu. | · | · | **72.0** | · | · | · | · | · | · | · | · |
| 23 | `OZELKOD3` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 24 | `SATICIADI` | varchar(30) | ✓ | Satıcı adı (eski). | · | · | 0.1 | · | 0.2 | 2.4 | · | · | 1.9 | · | · |
| 25 | `SONISLEMTRH` | datetime | ✓ | Son fatura tarihi (fatura trigger'ları günceller). | **91.7** | **100.0** | **67.8** | **50.0** | **66.5** | **74.4** | **83.4** | **91.9** | **91.9** | **68.3** | **89.6** |
| 26 | `KREDIBORC` | decimal(18,6) | ✓ | Kredi kartı/taksit borcu. | · | · | · | · | · | · | · | · | · | · | · |
| 27 | `KREDIALACAK` | decimal(18,6) | ✓ | Kredi kartı/taksit alacağı. | · | · | · | · | · | · | · | · | · | · | · |
| 28 | `RISKLIMITI` | decimal(18,6) | ✓ | Kredi/risk limiti. Risk toplamı View_CariRiskToplamlari'nda. | · | · | 0.3 | · | 4.5 | · | 0.1 | · | 9.6 | 0.2 | · |
| 29 | `FAXNO` | varchar(20) | ✓ | Faks. | 0.1 | · | 1.1 | · | · | 5.4 | 3.0 | · | 4.5 | 2.8 | 0.6 |
| 30 | `CEP` | varchar(20) | ✓ | Cep telefonu. | 15.7 | · | **63.8** | · | 5.5 | 9.2 | 7.1 | · | 17.3 | 8.5 | 0.5 |
| 31 | `SECIM` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 32 | `HESAPADI` | varchar(75) | ✓ | Cari ünvanı / adı soyadı (kopyalanır). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 33 | `TLBORC` | decimal(18,6) | ✓ | TL toplam borç (trigger'larla). | 10.5 | 46.1 | 0.4 | **50.0** | 1.4 | 38.3 | **96.0** | 0.4 | 35.5 | 46.2 | 41.2 |
| 34 | `TLALACAK` | decimal(18,6) | ✓ | TL toplam alacak (trigger'larla). | 10.0 | 22.4 | 0.2 | **50.0** | 4.5 | 37.8 | **90.5** | 0.4 | 33.8 | 44.1 | 40.1 |
| 35 | `TLBAKIYEBORC` hesaplanan | decimal(19,6) | ✓ | HESAPLANAN TL borç bakiyesi. | 1.5 | 30.3 | 0.4 | · | 0.7 | 12.4 | 20.3 | 0.1 | 19.8 | 24.2 | 16.8 |
| 36 | `TLBAKIYEALACAK` hesaplanan | decimal(19,6) | ✓ | HESAPLANAN TL alacak bakiyesi. | 1.0 | 1.3 | 0.1 | **50.0** | 4.0 | 7.3 | 16.6 | 0.2 | 15.8 | 13.4 | 11.7 |
| 37 | `MUHKODUALICI` | varchar(25) | ✓ | Muhasebe alıcı hesap kodu (120…). | · | · | · | · | · | · | · | · | · | · | · |
| 38 | `MUHKODUSATICI` | varchar(25) | ✓ | Muhasebe satıcı hesap kodu (320…). | · | · | · | · | · | · | · | · | · | · | · |
| 39 | `DURUMU` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 40 | `OZELKOD4` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 41 | `CEP2` | varchar(20) | ✓ | Cep 2. | 0.2 | · | 0.4 | · | · | 3.0 | 0.6 | · | 6.2 | 1.2 | · |
| 42 | `FTRADRESI` | varchar(100) | ✓ | Fatura adresi (farklıysa). | · | · | 0.1 | · | 0.2 | 1.1 | 23.9 | · | 13.1 | 0.2 | 0.2 |
| 43 | `FTRUNVANI` | varchar(75) | ✓ | Faturada görünecek ünvan (HESAPADI'dan farklıysa). | · | · | 0.3 | · | 1.0 | 1.8 | **94.0** | · | 8.5 | · | 0.1 |
| 44 | `FTGNADRES` | varchar(20) | ✓ |  | · | · | 0.1 | · | · | · | · | · | 0.1 | · | 0.2 |
| 45 | `IslemKodu` | varchar(25) | ✓ | Cari türü (VerimSQL.ISLEMKODU): CRK_Perakende, CRK_Alici, CRK_Satici, CRK_AliciSatici, CRK_Personel, CRK_Masraf, CRK_Ortak, CRK_Ozel. | **100.0** | **100.0** | **100.0** | **100.0** | **98.8** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 46 | `KREDIBAKIYEBORC` hesaplanan | decimal(19,6) | ✓ | HESAPLANAN kredi borç bakiyesi. | · | · | · | · | · | · | · | · | · | · | · |
| 47 | `KREDIBAKIYEALACAK` hesaplanan | decimal(19,6) | ✓ | HESAPLANAN kredi alacak bakiyesi. | · | · | · | · | · | · | · | · | · | · | · |
| 48 | `FiyatGrubu_FID` | int | ✓ | Carinin varsayılan satış fiyat listesi → FIYATGRUBU. FN$FiyatGetir'de fiyat grubu verilmezse bu kullanılır.<br>→ [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | 23.3 | **100.0** | 8.6 | **100.0** | **99.8** | 31.3 | 2.5 | 0.3 | 19.1 | **98.1** | 0.2 |
| 49 | `OzelKod1_FID` | int | ✓ | Özel kod 1 → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | **87.0** | · | · | 0.1 | · | · | 19.0 | 1.9 | · |
| 50 | `OzelKod2_FID` | int | ✓ | Özel kod 2 → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | **87.5** | · | · | · | · | · | 12.7 | · | · |
| 51 | `OzelKod3_FID` | int | ✓ | Özel kod 3 → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | 1.3 | 0.1 | · | · | · | · | · | 3.6 | · | · |
| 52 | `OZelKod4_FID` | int | ✓ | Özel kod 4 → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | 1.5 | · | · |
| 53 | `Upt_Flg` | smallint | ✓ | Aktarım bayrağı. | **99.6** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.8** | **100.0** | **100.0** |
| 54 | `WebPass` | varchar(65) | ✓ | Web/B2B giriş parolası — profil sırasında okunmadı; API'de asla döndürülmemeli. |  |  |  |  |  |  |  |  |  |  |  |
| 55 | `WebCarisi` | bit | ✓ | B2B/web sitesi carisi. 1 ise carinin fiyatları değişince __AKTARIM'a 'proticaret' işi düşer. | 7.4 | · | **99.3** | · | **97.1** | · | · | · | 0.1 | · | · |
| 56 | `WebCariKart_ID` | bigint | ✓ | Web sitesindeki müşteri ID'si. | 14.8 | · | · | · | · | · | · | · | · | · | · |
| 57 | `CariGrubu_FID` | int | ✓ | Cari grubu → OZELLIST (TURU='CariKart_CariGrubu_FID'). Fiyat çözümlemesinde cari grubuna özel fiyat/indirim için kullanılır.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **88.5** | **100.0** | 15.1 | **50.0** | · | 1.1 | 3.5 | **99.4** | 31.0 | · | · |
| 58 | `DurumKodu` | varchar(25) | ✓ | 'Aktif' / 'Pasif'. | **100.0** | **100.0** | **100.0** | **100.0** | **98.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 59 | `KaraListe` | bit | ✓ | Kara listede. | · | · | · | · | · | · | · | · | · | · | · |
| 60 | `ONAY` | varchar(1) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 61 | `_ALACAK` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | 12.5 | · | · | · | · |
| 62 | `_BORC` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | 20.4 | · | · | · | · |
| 63 | `FiyatGrubu2_FID` | int | ✓ | İkinci fiyat grubu (alış fiyatı listesi olarak).<br>→ [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | 16.1 | **100.0** | 8.3 | **100.0** | · | 31.3 | 2.5 | · | 5.2 | · | 0.2 |
| 64 | `Aktif` | bit | ✓ |  | 0.2 | · | · | · | · | · | · | · | · | · | · |
| 65 | `MUHASEBEKODU` | varchar(25) | ✓ | Muhasebe hesap kodu. | · | · | · | · | · | · | · | · | · | · | · |
| 66 | `GorusmeTarihi` | datetime | ✓ | Son görüşme tarihi (CARIGORUSME). | · | · | 0.1 | · | · | · | · | · | 1.0 | · | · |
| 67 | `HesapPlani_FID` | int | ✓ | Hesap planı → HESAPPLANI.<br>→ [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · | · | · | · | · | 0.1 | 14.7 | · | 0.1 | · | 0.1 |
| 68 | `VadeFarkiOrani` | decimal(18,6) | ✓ | Vade farkı oranı. | · | · | · | · | 0.2 | 0.4 | · | · | · | · | · |
| 69 | `ULKESI` | varchar(64) | ✓ | Ülke. | **75.4** | **96.1** | **51.7** | · | 0.2 | 5.0 | 29.1 | **99.6** | 29.2 | 1.2 | 34.2 |
| 70 | `TCNo` | varchar(20) | ✓ | TC kimlik no (ayrı alan).<br>**eticaret:** Bireysel pazar yeri müşterilerinde %52 dolu. | **52.5** | · | · | · | · | · | 0.1 | **99.1** | 0.1 | · | 0.1 |
| 71 | `BabaAdi` | varchar(20) | ✓ | Baba adı (bireysel/müstahsil). | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 72 | `DogumYeri` | varchar(20) | ✓ | Doğum yeri. | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 73 | `DogumTarihi` | datetime | ✓ | Doğum tarihi. | 7.1 | · | · | · | · | · | · | · | 0.1 | · | · |
| 74 | `VadeUygula` | bit | ✓ | Vade farkı uygulanır. | · | · | · | · | 0.2 | · | · | · | · | · | · |
| 75 | `MobilOnay` | varchar(120) | ✓ | Mobilden açılan kartın onay durumu. | · | · | · | · | · | · | · | · | · | · | · |
| 76 | `MobilCari` | bit | ✓ | Mobil uygulamada (sipariş/plasiyer) görünür. | 0.2 | 1.3 | **99.6** | · | **99.8** | · | · | · | 0.1 | · | **99.3** |
| 77 | `CiltNo` | varchar(10) | ✓ | **Anlamı bilinmiyor** (proje sahibi de bilmiyor). Adı nüfus cilt no'yu çağrıştırıyor ama değerler küçük sabit sayılar ('2', '3', '4') — muhtemelen başka amaçla kullanılan bir sayaç/tip alanı. Güncel veri karşılaştırmasıyla çıkarılacak; API'de şimdilik kullanılmamalı. | **82.2** | **50.0** | 11.2 | **50.0** | 0.7 | · | 3.4 | **99.5** | 19.9 | 0.2 | 3.3 |
| 78 | `DigerBilgilerI` | varchar(50) | ✓ | Diğer bilgiler 1. | **63.6** | · | · | · | · | · | · | **99.1** | 0.1 | · | · |
| 79 | `DigerBilgilerII` | varchar(50) | ✓ | Diğer bilgiler 2. | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 80 | `SatirVerNo` | timestamp | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 81 | `GRUBU` | varchar(50) | ✓ |  | 0.2 | · | · | · | · | · | 0.1 | 0.3 | · | · | · |
| 82 | `EArsivMail` | varchar(150) | ✓ | e-Arşiv faturanın gönderileceği e-posta. | · | · | 3.4 | · | 0.2 | 0.1 | 1.7 | · | 8.9 | · | · |
| 83 | `EFaturaPK` | varchar(150) | ✓ | e-Fatura posta kutusu etiketi (GİB alias). E-ticarette e-posta benzeri değerler görülüyor (veri kalitesi). | **66.9** | · | · | · | · | 0.5 | · | **99.1** | 8.5 | · | 9.6 |
| 84 | `SiparisMail` | varchar(64) | ✓ | Sipariş bildirim e-postası. | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 85 | `KapiNo` | varchar(10) | ✓ | Kapı no (e-fatura adres şeması için). | · | · | · | · | 0.2 | 1.2 | 1.3 | · | 0.2 | 0.2 | 0.1 |
| 86 | `BinaNo` | varchar(10) | ✓ | Bina no. | · | · | · | · | · | 0.7 | 0.4 | · | · | 0.2 | · |
| 87 | `Konum` | varchar(50) | ✓ | Konum (enlem/boylam) — rota/plasiyer. | · | · | · | · | · | · | · | · | · | · | · |
| 88 | `VadeSonrakiAy` | bit | ✓ | Vade bir sonraki aydan başlar. | · | · | · | · | 0.2 | 0.8 | · | · | 8.1 | · | · |
| 89 | `BAKIYEBORC` hesaplanan | decimal(19,6) | ✓ | HESAPLANAN: BORC − ALACAK (&gt; 0.01 ise). | 1.5 | 30.3 | 0.4 | · | 1.0 | 12.4 | 18.3 | 0.1 | 18.6 | 20.0 | 16.6 |
| 90 | `BAKIYEALACAK` hesaplanan | decimal(19,6) | ✓ | HESAPLANAN: ALACAK − BORC (&gt; 0.01 ise). | 1.0 | 1.3 | 0.1 | **50.0** | 3.3 | 7.2 | 16.4 | 0.1 | 15.8 | 13.4 | 11.4 |
| 91 | `WebCariKodu` | varchar(30) | ✓ | Web müşteri kodu. | · | · | · | · | · | · | · | · | · | · | · |
| 92 | `Aktarim` | bit | ✓ | Aktarıldı biti. | · | · | · | · | · | · | · | · | 13.7 | · | 6.4 |
| 93 | `PostaKodu` | varchar(5) | ✓ | Posta kodu. | · | · | 0.1 | · | 0.2 | 0.5 | 6.6 | · | 4.3 | 0.7 | 0.2 |
| 94 | `WebUyelikBitis` | datetime | ✓ | Web üyelik bitiş tarihi. | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 95 | `KamuVergiNo` | varchar(20) | ✓ | Kamu kurumu vergi no. | · | · | · | · | · | · | · | · | · | · | · |
| 96 | `UtsFirmaKodu` | varchar(20) | ✓ | ÜTS firma kodu. | · | · | · | · | · | · | · | · | · | · | · |
| 97 | `Kargo_FID` | int | ✓ | Tercih edilen kargo firması.<br>→ [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 98 | `MerkezCariKart_FID` | int | ✓ | Merkez/ana cari (şube carileri için) → CARIKART.<br>→ [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 99 | `TaksitSayisi` | int | ✓ | Varsayılan taksit sayısı. | · | · | · | · | · | · | · | · | · | · | · |
| 100 | `OdemeAraligi` | int | ✓ | Ödeme aralığı (gün). | · | · | · | · | · | · | · | · | · | · | · |
| 101 | `RiskIstisnasi` | bit | ✓ | Risk kontrolünden muaf. | · | · | 0.2 | · | · | · | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `OzelKod1_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OZelKod4_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `CariGrubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `FiyatGrubu2_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `HesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `Kargo_FID` → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_
- `MerkezCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (98):**

- [ADRES](../tablolar/ADRES.md).`CariKart_FID`
- [ADRES](../tablolar/ADRES.md).`Web_CariKart_FID`
- [ANIMSAT](../tablolar/ANIMSAT.md).`CariKart_FID`
- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Hepsi_Icin_CariKart_FID`
- [BAKIMISLEM](../tablolar/BAKIMISLEM.md).`CariKart_FID`
- [BAKIMONARIM](../tablolar/BAKIMONARIM.md).`CariKart_FID`
- [BANKAFISI](../tablolar/BANKAFISI.md).`MasrafCariKart_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`CariKart_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`KrediCariKart_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`MasrafCariKart_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`CariKart_FID`
- [CARIBANKA](../tablolar/CARIBANKA.md).`CariKart_FID`
- [CARIBIRIM](../tablolar/CARIBIRIM.md).`CariKart_FID`
- [CARIGORUSME](../tablolar/CARIGORUSME.md).`CariKart_FID`
- [CARIRESM](../tablolar/CARIRESM.md).`CariKart_FID`
- [CARISEVKNOTU](../tablolar/CARISEVKNOTU.md).`CariKart_FID`
- [CARIUYARI](../tablolar/CARIUYARI.md).`CariKart_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md).`CariKart_FID`
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md).`DevirCariKart_FID`
- [CEKBORDRODT_DEL](../tablolar/CEKBORDRODT_DEL.md).`DevirCariKart_FID`
- [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md).`CariKart_FID`
- [CEKKART](../tablolar/CEKKART.md).`CariKart_FID`
- [CEKKART_del](../tablolar/CEKKART_del.md).`CariKart_FID`
- [CEKKART_upt](../tablolar/CEKKART_upt.md).`CariKart_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`CariKart_FID`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md).`CariKart_FID`
- [EFATURA](../tablolar/EFATURA.md).`CariKart_FID`
- [EFATURAMAIL](../tablolar/EFATURAMAIL.md).`CariKart_FID`
- [FASON](../tablolar/FASON.md).`CariKart_FID`
- [FASONDT](../tablolar/FASONDT.md).`CariKart_FID`
- [FATURA](../tablolar/FATURA.md).`CariKart_FID`
- [FATURADT](../tablolar/FATURADT.md).`CariKart_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`CariKart_FID`
- [FATURA_DEL](../tablolar/FATURA_DEL.md).`CariKart_FID`
- [FIYAT](../tablolar/FIYAT.md).`CariKart_FID`
- [FIYATBAGLA](../tablolar/FIYATBAGLA.md).`CariKart_FID`
- [FIYAT_DEL](../tablolar/FIYAT_DEL.md).`CariKart_FID`
- [FIYAT_UPT](../tablolar/FIYAT_UPT.md).`CariKart_FID`
- [GELENSIPARIS](../tablolar/GELENSIPARIS.md).`CariKart_FID`
- [GELENSTOK](../tablolar/GELENSTOK.md).`CariKart_FID`
- [GELENTAHSIL](../tablolar/GELENTAHSIL.md).`CariKart_FID`
- [GRPFIYAT](../tablolar/GRPFIYAT.md).`CariKart_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Hepsi_Icin_CariKart_FID`
- [IRSALIYE](../tablolar/IRSALIYE.md).`CariKart_FID`
- [IRSALIYE_DEL](../tablolar/IRSALIYE_DEL.md).`CariKart_FID`
- [KARGO](../tablolar/KARGO.md).`CariKart_FID`
- [KASAFISI](../tablolar/KASAFISI.md).`MasrafCariKart_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`CariKart_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`KrediCariKart_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`MasrafCariKart_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`CariKart_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`KrediCariKart_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`MasrafCariKart_FID`
- [KULLANICIVARSAYILAN](../tablolar/KULLANICIVARSAYILAN.md).`PerakendeCariKart_FID`
- [MUSTAHSILPM](../tablolar/MUSTAHSILPM.md).`CariKart_FID`
- [PERFATURA](../tablolar/PERFATURA.md).`CariKart_FID`
- [PLASIYER](../tablolar/PLASIYER.md).`CariKart_FID`
- [POMPARPR](../tablolar/POMPARPR.md).`CariKart_FID`
- [POSHAREKET](../tablolar/POSHAREKET.md).`CariKart_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`CariKart_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`KrediCariKart_FID`
- [POSTAHSILDT](../tablolar/POSTAHSILDT.md).`CariKart_FID`
- [POSTAHSILDT_DEL](../tablolar/POSTAHSILDT_DEL.md).`CariKart_FID`
- [POSTAHSIL_DEL](../tablolar/POSTAHSIL_DEL.md).`CariKart_FID`
- [PUANHAREKET](../tablolar/PUANHAREKET.md).`CariKart_FID`
- [ROTADT](../tablolar/ROTADT.md).`CariKart_FID`
- [ROTADTKA](../tablolar/ROTADTKA.md).`CariKart_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md).`CariKart_FID`
- [SEVKADRES](../tablolar/SEVKADRES.md).`CariKart_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`CariKart_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`CariKart_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`CariKart_FID`
- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md).`CariKart_FID`
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md).`CariKart_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`CariKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`CariKart_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`CariKart_FID`
- [STOKFISI_DEL](../tablolar/STOKFISI_DEL.md).`CariKart_FID`
- [STOKKART](../tablolar/STOKKART.md).`CariKart_FID`
- [STOKURETICIKODU](../tablolar/STOKURETICIKODU.md).`CariKart_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md).`CariKart_FID`
- [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md).`CariKart_FID`
- [TAKSITPLANIDT_DEL](../tablolar/TAKSITPLANIDT_DEL.md).`CariKart_FID`
- [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md).`CariKart_FID`
- [TEMINAT](../tablolar/TEMINAT.md).`CariKart_FID`
- [WEBAKTIFPASIF](../tablolar/WEBAKTIFPASIF.md).`CariKart_FID`
- [YENIFIYAT](../tablolar/YENIFIYAT.md).`FiyatCariKart_FID`
- [__DEPOTRANSFER](../tablolar/__DEPOTRANSFER.md).`CariKart_FID`
- [__FASON](../tablolar/__FASON.md).`CariKart_FID`
- [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md).`CariKart_FID`
- [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md).`CariKart_FID`
- [__REZERVASYON](../tablolar/__REZERVASYON.md).`CariKart_FID`
- [__SEVKIYATONAY](../tablolar/__SEVKIYATONAY.md).`CariKart_FID`
- [__SEVKIYATURUNTOPLAMADETAY](../tablolar/__SEVKIYATURUNTOPLAMADETAY.md).`CariKart_FID`
- [__SiparisDTRct](../tablolar/__SiparisDTRct.md).`CariKart_FID`
- [__SiparisDTTakimRct](../tablolar/__SiparisDTTakimRct.md).`CariKart_FID`
- [__URUNTOPLAMAONAY](../tablolar/__URUNTOPLAMAONAY.md).`CariKart_FID`
- [__VERILENSIPARISKONTROL](../tablolar/__VERILENSIPARISKONTROL.md).`CariKart_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_CARIKART_After_Delete](../triggerlar/TGR_CARIKART_After_Delete.md) | DELETE |  |
| [TGR_CARIKART_After_Update](../triggerlar/TGR_CARIKART_After_Update.md) | UPDATE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__CariSil](../prosedurler/__CariSil.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (25):** [SP$BakimCariKartToplamlari](../prosedurler/SP$BakimCariKartToplamlari.md), [SP$BakimCariKartToplamlariTEK](../prosedurler/SP$BakimCariKartToplamlariTEK.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_BANKAISLEM_After_Insert](../triggerlar/TGR_BANKAISLEM_After_Insert.md), [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md), [TGR_CARIKART_After_Update](../triggerlar/TGR_CARIKART_After_Update.md), [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md), [TGR_CEKBORDRO_After_Insert](../triggerlar/TGR_CEKBORDRO_After_Insert.md), [TGR_CEKBORDRO_After_Update](../triggerlar/TGR_CEKBORDRO_After_Update.md), [TGR_DEKONTISL_After_Delete](../triggerlar/TGR_DEKONTISL_After_Delete.md), [TGR_DekontIsl_After_Insert](../triggerlar/TGR_DekontIsl_After_Insert.md), [TGR_DEKONTISL_After_Update](../triggerlar/TGR_DEKONTISL_After_Update.md), [TGR_Fatura_After_Delete](../triggerlar/TGR_Fatura_After_Delete.md), [TGR_FATURA_After_Insert](../triggerlar/TGR_FATURA_After_Insert.md), [TGR_Fatura_After_Update](../triggerlar/TGR_Fatura_After_Update.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md), [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md), [TGR_POSTAHSIL_After_Delete](../triggerlar/TGR_POSTAHSIL_After_Delete.md), [TGR_POSTAHSIL_After_Insert](../triggerlar/TGR_POSTAHSIL_After_Insert.md), [TGR_POSTAHSIL_After_Update](../triggerlar/TGR_POSTAHSIL_After_Update.md), [TGR_TaksitPlani_After_Delete](../triggerlar/TGR_TaksitPlani_After_Delete.md), [TGR_TAKSITPLANI_After_Insert](../triggerlar/TGR_TAKSITPLANI_After_Insert.md), [TGR_TAKSITPLANI_After_Update](../triggerlar/TGR_TAKSITPLANI_After_Update.md), [__CariSil](../prosedurler/__CariSil.md)

**Okuyanlar (42):** [CARIKART](../tablolar/CARIKART.md), [FN$AylikAlis](../fonksiyonlar/FN$AylikAlis.md), [FN$AylikKarlilik](../fonksiyonlar/FN$AylikKarlilik.md), [FN$CariValor](../fonksiyonlar/FN$CariValor.md), [FN$CariValorAlacak](../fonksiyonlar/FN$CariValorAlacak.md), [FN$CariValorOzel](../fonksiyonlar/FN$CariValorOzel.md), [FN$CariValorTarih](../fonksiyonlar/FN$CariValorTarih.md), [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md), [FN$FiyatListele](../fonksiyonlar/FN$FiyatListele.md), [FN$GunlukKarlilik](../fonksiyonlar/FN$GunlukKarlilik.md), [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$BakimTaksitToplamlari](../prosedurler/SP$BakimTaksitToplamlari.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [TGR_SECENEK_After_Update](../triggerlar/TGR_SECENEK_After_Update.md), [View_BABS](../viewler/View_BABS.md), [View_CARIKART](../viewler/View_CARIKART.md), [View_CariRiskToplamlari](../viewler/View_CariRiskToplamlari.md), [View_FaturaDokum](../viewler/View_FaturaDokum.md), [View_FIYAT](../viewler/View_FIYAT.md), [View_FIYATBAG](../viewler/View_FIYATBAG.md), [View_GMSS_Aktar](../viewler/View_GMSS_Aktar.md), [View_ROTADT](../viewler/View_ROTADT.md), [View_SEVKIYAT](../viewler/View_SEVKIYAT.md), [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [View_TedarikciStoklar](../viewler/View_TedarikciStoklar.md), [__CARIKART](../viewler/__CARIKART.md), [__FaturaIptalKaldir](../prosedurler/__FaturaIptalKaldir.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__FIYAT_Delete_fiyatModuluicin](../triggerlar/__FIYAT_Delete_fiyatModuluicin.md), [__FIYAT_Insert_fiyatModuluicin](../triggerlar/__FIYAT_Insert_fiyatModuluicin.md), [__FIYAT_Update_fiyatModuluicin](../triggerlar/__FIYAT_Update_fiyatModuluicin.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__Hayvan_Onliste_HayvanSiparisDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisDetayYaz.md), [__Hayvan_Onliste_HayvanSiparisYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisYaz.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md), [__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md), [__TakimStoklariniGetir](../prosedurler/__TakimStoklariniGetir.md), [__users](../viewler/__users.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_CARIKART | CLUSTERED | ✓ | ✓ | CariKart_ID |  |
| PK_CARIKART_DurumKodu | NONCLUSTERED |  |  | DurumKodu |  |
| PK_CARIKART_HESAPADI | NONCLUSTERED |  |  | HESAPADI,HESAPKODU | CariKart_ID |
| PK_CARIKART_HESAPKODU | NONCLUSTERED |  |  | HESAPKODU,HESAPADI | CariKart_ID |
| PK_CARIKART_Plasiyer_FID_DurumKodu | NONCLUSTERED |  |  | Plasiyer_FID,DurumKodu |  |
| primary key | NONCLUSTERED |  | ✓ | CariKart_ID |  |
| PK__CARIKRT__83945AAB38996AB5 | CLUSTERED | ✓ | ✓ | CariKart_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CariKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `833542` |
    | Rest·Altın | 100.0% | 76 | min `1` · max `95` |
    | Sip·V1 | 100.0% | 3355 | min `2` · max `4860` |
    | Rest·V2 | 100.0% | 2 | min `20` · max `23` |
    | Mezb·V3 | 100.0% | 421 | min `3` · max `3759` |
    | Topt·V8 | 100.0% | 833 | min `1` · max `14859` |
    | eTic·Adım | 100.0% | 770 | min `1` · max `5124` |
    | eTic·DBMob | 100.0% | 5000 | min `24` · max `68675` |
    | Ürt·Elitra | 100.0% | 1755 | min `1` · max `13889` |
    | Ürt·Zelmira | 100.0% | 426 | min `1` · max `3682` |
    | Ürt·Brango | 100.0% | 1256 | min `2` · max `3896` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | `PR[14 hane]` (4897); `PR[13 hane]` (50); `AS[14 hane]` (14); `PR[15 hane]` (13); `320.00151` (1); ` PR[14 hane]` (1); `320.00150` (1); `320.00149` (1) |
    | Rest·Altın | 100.0% | 76 | `PR[14 hane]` (75); `00001` (1) |
    | Sip·V1 | 100.0% | 3354 | `00006` (2); `00019` (1); `00018` (1); `00017` (1); `00016` (1); `00015` (1); `00014` (1); `00013` (1) |
    | Rest·V2 | 100.0% | 2 | `CRKAS0000/000003` (1); `00001` (1) |
    | Mezb·V3 | 100.0% | 416 | `00001` (6); `00004` (1); `00003` (1); `00002` (1); `AS00721` (1); `AS00718` (1); `AS00713` (1); `AS00711` (1) |
    | Topt·V8 | 100.0% | 833 | `PR[14 hane]` (8); `852` (1); `851` (1); `850` (1); `849` (1); `848` (1); `847` (1); `846` (1) |
    | eTic·Adım | 100.0% | 770 | `320.46.73` (1); `320.46.72` (1); `120.46.71` (1); `335.46.70` (1); `320.66.53` (1); `320.66.52` (1); `320.66.51` (1); `120.66.50` (1) |
    | eTic·DBMob | 100.0% | 5000 | `00488` (1); `00487` (1); `00486` (1); `00485` (1); `00484` (1); `00483` (1); `00482` (1); `00481` (1) |
    | Ürt·Elitra | 100.0% | 1755 | `120.38.506` (1); `120.74.215` (1); `320.35.008` (1); `320.38.459` (1); `120.50.175` (1); `320.38.458` (1); `320.38.456` (1); `C-00570` (1) |
    | Ürt·Zelmira | 100.0% | 426 | `320.01.146` (1); `120.38.079` (1); `120.38.078` (1); `120.38.077` (1); `120.38.076` (1); `120.38.075` (1); `320.01.145` (1); `320.01.144` (1) |
    | Ürt·Brango | 100.0% | 1256 | `120.001.190` (1); `120.001.189` (1); `320.01.234` (1); `320.01.233` (1); `335.01.320` (1); `120.001.188` (1); `320.02.124` (1); `120.001.187` (1) |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 88.1% | 26 | min `1` · max `32` |
    | Mezb·V3 | 0.2% | 1 | min `2` · max `2` |
    | Topt·V8 | 10.3% | 2 | min `1` · max `2` |
    | eTic·Adım | 0.4% | 1 | min `-1` · max `-1` |
    | Ürt·Elitra | 16.6% | 5 | min `1` · max `5` |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.8% | 1 | `GERAPOS` (4940) |
    | Rest·Altın | 100.0% | 1 | `GERAPOS` (76) |
    | Sip·V1 | 71.7% | 25 | `DOGUSEVK` (1305); `BATISEVK` (935); `MIHCIOĞLU` (69); `PRL` (41); `MARDİN-ŞIRNAK` (7); `ŞANLIURFA` (7); `DİYARBAKIR` (7); `G.ANTEP-KARŞIYAKA` (5) |
    | Rest·V2 | 50.0% | 1 | `GERAPOS` (1) |
    | Topt·V8 | 1.1% | 1 | `GERAPOS` (9) |
    | eTic·Adım | 3.0% | 7 | `N11` (6); `TRENDYOL` (5); `EPTT` (4); `HEPSİBURADA` (3); `IDEFIX` (2); `PAZARAMA` (2); `GERAPOS` (1) |
    | eTic·DBMob | 99.1% | 6 | `HB` (3008); `TRD` (1837); `N11` (1); `PAZARAMA` (1); `TRENDYOL` (1); `HEPSİBURADA` (1) |
    | Ürt·Zelmira | 1.9% | 2 | `TDR` (7); `01ERZ` (1) |

??? abstract "CARITURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.5% | 2 | `Perakende` (4939); `Alıcı/Satıcı` (1) |
    | Rest·Altın | 100.0% | 2 | `Perakende` (75); `Alıcı/Satıcı` (1) |
    | Sip·V1 | 81.6% | 4 | `Alıcı/Satıcı` (2726); `Alıcı` (9); `string` (1); `Perakende` (1) |
    | Rest·V2 | 100.0% | 1 | `Alıcı/Satıcı` (2) |
    | Mezb·V3 | 0.7% | 1 | `CRK_Alici` (3) |
    | Topt·V8 | 31.3% | 2 | `Alıcı/Satıcı` (253); `Perakende` (8) |
    | eTic·Adım | 33.1% | 1 | `Alıcı/Satıcı` (255) |
    | Ürt·Elitra | 9.2% | 2 | `Alıcı/Satıcı` (160); `Alıcı` (1) |
    | Ürt·Zelmira | 98.1% | 6 | `Alıcı` (226); `Satıcı` (147); `Personel` (29); `Alıcı/Satıcı` (9); `Masraf` (4); `Ortak` (3) |
    | Ürt·Brango | 23.3% | 1 | `Alıcı/Satıcı` (293) |

??? abstract "ILGILIA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 82.5% | 4929 | `me*** ka***` (15); `ay*** öz***` (10); `se*** ka***` (9); `SE*** KA***` (9); `me*** ba***` (9); `me*** öz***` (9); `ME*** ÖZ***` (9); `me*** ak***` (8) |
    | Rest·Altın | 100.0% | 76 | `Fe*** An***` (2); `Se*** Sa***` (1); `is*** şi***` (1); `Öm*** Bi***` (1); `Le*** Er***` (1); `Ca*** Tu***` (1); `Uz*** Sa***` (1); `Ka*** Gü***` (1) |
    | Sip·V1 | 23.9% | 720 | `ME***` (18); `MU***` (16); `Te*** Ki***` (9); `AH***` (8); `SE***` (7); `Lİ*** Şİ***` (6); `HA***` (5); `Tİ***` (5) |
    | Rest·V2 | 100.0% | 2 | `t*** pi***` (1); `PE***` (1) |
    | Mezb·V3 | 79.6% | 311 | `ŞA***` (3); `em*** ab***` (3); `ER*** KA***` (3); `Hİ***` (2); `OS*** ŞA***` (2); `HA*** İB*** KA*** EN***` (2); `MU*** Fİ*** EN*** ÖZ***` (2); `MU*** DÖ*** EN*** ÖZ***` (2) |
    | Topt·V8 | 73.3% | 607 | `SA*** AM*** SA***` (3); `ÇÖ*** MA*** SA*** VE***` (2); `BE*** MO*** SA*** VE***` (2); `YU*** PL*** VE*** AM***` (2); `SE*** DA*** TÜ*** MA***` (2); `KA*** TE*** SA*** VE***` (2); `İB*** Şİ***` (1); `İR*** Şİ***` (1) |
    | eTic·Adım | 19.7% | 142 | `N1***` (5); `TR***` (4); `EP***` (4); `RE*** TA*** ÇA***` (2); `MU***` (2); `MU*** ÖZ***` (2); `Re*** Gı*** Da*** A.***` (1); `ME*** MI***` (1) |
    | eTic·DBMob | 99.6% | 4722 | `Se*** Ka***` (14); `Me*** Ka***` (14); `Öz*** Gü***` (9); `Se*** Gü***` (9); `Ha*** Gü***` (9); `Mu*** Ka***` (9); `Ça*** ÇE***` (9); `Mu*** Öz***` (8) |
    | Ürt·Elitra | 33.8% | 565 | `MU*** BE***` (7); `04***` (5); `MR***` (4); `MU*** SO***` (3); `ab*** be***` (3); `01***` (3); `25***` (3); `ME*** BU***` (2) |
    | Ürt·Zelmira | 9.2% | 37 | `YU*** KA***` (2); `ME*** AK***` (2); `MU*** BE***` (2); `AL*** AY***` (1); `AL*** TU***` (1); `Hİ*** PO***` (1); `ER*** BE***` (1); `ÖM*** BE***` (1) |
    | Ürt·Brango | 5.6% | 67 | `KA***` (3); `Tİ*** ŞE***` (2); `Sİ***` (2); `MU*** ÖZ***` (1); `BA*** Çİ***` (1); `MB*** AL*** İN*** SA***` (1); `AK*** ST*** BO*** PA***` (1); `ŞA*** KA***` (1) |

??? abstract "ILGILIB"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 9 | `HA*** üY***` (1); `mu*** ün***` (1); `CÜ*** BO***` (1); `GÜ***` (1); `se*** Gü***` (1); `şa*** öc***` (1); `ME*** EK***` (1); `fe*** sö***` (1) |
    | Sip·V1 | 0.0% | 1 | `tu*** ka***` (1) |
    | Topt·V8 | 0.2% | 2 | `EN***` (1); `SH*** BE*** EZ***` (1) |
    | eTic·Adım | 0.1% | 1 | `CE*** KO***` (1) |
    | Ürt·Elitra | 4.1% | 70 | `Ya*** Ça***` (2); `Me*** Be***` (2); `ER*** YI***` (1); `KE*** AV*** Cİ*** ÜN***` (1); `Cİ*** ÜN*** AR***` (1); `İB*** AK***` (1); `AK*** VE*** İS*** BE***` (1); `HA*** BE*** İN*** 53***` (1) |
    | Ürt·Zelmira | 0.9% | 4 | `DU*** AL*** AK***` (1); `ZE*** AK***` (1); `SA*** ER***` (1); `ME*** HA***` (1) |

??? abstract "ADRES"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 71.6% | 1042 | `ME***` (24); `me***` (21); `Me***` (16); `Ko***` (11); `Me*** Ma***` (10); `ko***` (8); `Ta***` (8); `ME*** KA***` (8) |
    | Sip·V1 | 83.2% | 2598 | `SA*** MA*** 60*** CA***` (14); `CU*** MA*** CU*** CA***` (8); `ME*** AK*** ER*** MA***` (6); `PA*** MA*** CU*** CA***` (6); `AT*** CA*** NO***` (6); `KO*** MA*** KA*** CA***` (6); `Te*** Ma*** 2***` (5); `TE*** MA*** NE*** FA***` (5) |
    | Mezb·V3 | 0.7% | 3 | `re*** ad***` (1); `SE*** ME*** İZ***` (1); `..***` (1) |
    | Topt·V8 | 87.8% | 726 | `OY*** MA*** 50*** SO***` (6); `O.*** 6.*** CA*** NO***` (5); `AN*** MA*** DE*** Sİ***` (4); `AN*** MA*** 54*** CA***` (4); `OS*** 4.*** NO***` (4); `O.*** 34*** CA*** NO***` (4); `OS*** 24*** NO***` (4); `O.*** 23*** CA*** NO***` (4) |
    | eTic·Adım | 47.7% | 356 | `OR***` (13); `KA*** MA*** 60*** SO***` (5); `TR***` (4); `N1***` (4); `ŞE*** MA*** 61*** SO***` (3); `EP***` (3); `OS*** 12*** CA*** NO***` (3); `OR*** SA*** BÖ*** 24***` (3) |
    | eTic·DBMob | 99.6% | 4771 | `HA*** MA*** ME*** YA***` (9); `Sa*** ma*** 56*** so***` (6); `Si*** Cd*** Mi*** Si***` (5); `Ku*** Sk*** No*** Ka***` (4); `AĞ*** AD*** SA*** 2.***` (4); `22*** Sk*** No*** Ka***` (4); `Hü*** ma*** ma*** so***` (4); `Ye*** Ma*** 33*** Sk***` (4) |
    | Ürt·Elitra | 57.3% | 975 | `YE*** MA*** AT*** CA***` (4); `GÜ*** MA*** CA***` (4); `OS*** 12*** CA*** NO***` (4); `SA*** MA*** 60*** CA***` (4); `AT*** MA*** MA*** CA***` (3); `ŞE*** MA*** 61*** SK***` (3); `AN*** MA*** OS*** KA***` (3); `SA*** MA*** OS*** KA***` (3) |
    | Ürt·Zelmira | 58.0% | 245 | `O.***` (4); `KA*** MA***` (4); `O.*** NO***` (3); `OY*** MA*** 50*** CA***` (2); `DA*** GA*** MA*** NU***` (2); `ES*** SA*** BÖ*** 60***` (2); `ŞE*** MA*** 61*** SO***` (2); `OY*** MA*** 50*** SO***` (2) |
    | Ürt·Brango | 29.9% | 354 | `OR*** SA*** BÖ*** 19***` (6); `kü*** d*** bl*** 32***` (4); `KA*** MA*** CA*** HA***` (4); `OR*** SA*** BÖ*** 20***` (3); `İK*** OS*** MA*** 18***` (3); `OS*** 43*** CA*** NO***` (3); `OR*** SA*** BÖ*** 17***` (3); `AN*** MA*** 27*** CA***` (2) |

??? abstract "IL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 75.4% | 41 | `Kayseri` (1000); `KAYSERİ` (211); `kayseri` (101); `Yozgat` (8); `Nevsehir` (7); `Sivas` (5); `BURSA` (4); `Nigde` (4) |
    | Rest·Altın | 96.1% | 1 | `Kayseri` (73) |
    | Sip·V1 | 84.9% | 86 | `ANKARA` (360); `GAZİANTEP` (270); `İZMİR` (167); `ANTALYA` (120); `KONYA` (109); `K.MARAŞ` (100); `ADANA` (96); `MERSİN` (83) |
    | Mezb·V3 | 0.5% | 2 | `SAMSUN` (1); `Kayseri` (1) |
    | Topt·V8 | 90.4% | 76 | `KAYSERİ` (479); `İSTANBUL` (44); `ANKARA` (31); `ADANA` (18); `KONYA` (11); `MERSİN` (11); `SİVAS` (10); `KOCAELİ` (9) |
    | eTic·Adım | 47.1% | 64 | `KAYSERİ` (218); `İSTANBUL` (30); `ANKARA` (7); `BURSA` (7); `MERSİN` (6); `Kayseri` (5); `KONYA` (5); `İZMİR` (4) |
    | eTic·DBMob | 99.9% | 108 | `İstanbul` (1277); `Ankara` (483); `İzmir` (377); `Bursa` (213); `Antalya` (182); `Kocaeli` (135); `Konya` (111); `Mersin` (96) |
    | Ürt·Elitra | 56.8% | 149 | `KAYSERİ` (311); `İSTANBUL` (75); `BURSA` (48); `ADANA` (45); `MERSİN` (30); `ANKARA` (29); `KONYA` (23); `İZMİR` (16) |
    | Ürt·Zelmira | 73.7% | 72 | `KAYSERİ` (144); `İSTANBUL` (21); `ANKARA` (10); `SİVAS` (7); `AKSARAY` (6); `BURSA` (6); `KONYA` (5); `MERSİN` (4) |
    | Ürt·Brango | 42.6% | 69 | `KAYSERİ` (216); `İSTANBUL` (83); `ANKARA` (20); `BURSA` (13); `ANTALYA` (13); `KOCAELİ` (11); `GAZİANTEP` (11); `MERSİN` (11) |

??? abstract "ILCE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 69.7% | 103 | `melikgazi` (286); `kocasinan` (185); `Melikgazi` (176); `MELİKGAZİ` (169); `Kocasinan` (165); `KOCASİNAN` (105); `Talas` (69); `talas` (53) |
    | Sip·V1 | 83.2% | 495 | `MERKEZ` (567); `ŞEHİTKAMİL` (64); `MAMAK` (62); `ALTINDAĞ` (58); `ŞAHİNBEY` (55); `KEÇİÖREN` (49); `ÇANKAYA` (38); `SEYHAN` (36) |
    | Mezb·V3 | 0.5% | 2 | `MERKEZ` (1); `Talas` (1) |
    | Topt·V8 | 79.7% | 146 | `MELİKGAZİ` (302); `KOCASİNAN` (61); `HACILAR` (45); `MERKEZ` (25); `SEYHAN` (11); `ÇANKAYA` (7); `SELÇUKLU` (5); `ALTINDAĞ` (5) |
    | eTic·Adım | 46.0% | 109 | `MELİKGAZİ` (123); `KOCASİNAN` (44); `HACILAR` (37); `MERKEZ` (11); `AKDENİZ` (4); `TRENDYOL` (4); `N11` (4); `SARIYER` (4) |
    | eTic·DBMob | 99.6% | 1771 | `Merkez` (202); `CUMHURİYET` (54); `Bağcılar` (45); `MELİKGAZİ` (44); `YENİ` (41); `MERKEZ` (39); `ATATÜRK` (33); `Çankaya` (33) |
    | Ürt·Elitra | 50.1% | 279 | `MELİKGAZİ` (147); `KOCASİNAN` (66); `MERKEZ` (64); `HACILAR` (38); `İNEGÖL` (27); `SEYHAN` (14); `ÇUKUROVA` (13); `merkez` (13) |
    | Ürt·Zelmira | 46.0% | 94 | `MELİKGAZİ` (45); `KOCASİNAN` (20); `MERKEZ` (9); `HACILAR` (9); `İPEKYOLU` (4); `İNEGÖL` (3); `ÜSKÜDAR` (3); `YENİMAHALLE` (3) |
    | Ürt·Brango | 21.9% | 107 | `MELİKGAZİ` (68); `KOCASİNAN` (22); `MERKEZ` (14); `HACILAR` (14); `ÇANKAYA` (9); `ÜMRANİYE` (6); `SULTANBEYLİ` (5); `SEYHAN` (4) |

??? abstract "VDAIRESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 68.4% | 62 | `TC` (930); `tc` (369); `Tc` (16); `Erciyes` (9); `MİMARSİNAN` (8); `mimarsinan` (7); `TC.` (5); `ERCİYES` (4) |
    | Sip·V1 | 82.6% | 723 | `ŞEHİTKAMİL` (75); `DİKİMEVİ` (43); `ŞAHİNBEY` (39); `SUBURCU` (36); `ANTALYA KURUMLAR` (34); `ASLANBEY` (33); `KIZILBEY` (28); `YÜREĞİR` (26) |
    | Mezb·V3 | 1.0% | 4 | `ÖDEMİŞ` (1); `TURGUTLU` (1); `YAMANLAR VD` (1); `TC` (1) |
    | Topt·V8 | 81.9% | 197 | `MİMARSİNAN` (323); `ERCİYES` (50); `MİMARSİNAN V.D.` (15); `GEVHER NESİBE` (14); `GEVHERNESİBE` (9); `ERCİYES V.D.` (8); `MİMARSİNAN VD.` (7); `ŞEHİTKAMİL` (5) |
    | eTic·Adım | 46.2% | 127 | `MİMARSİNAN` (174); `ERCİYES` (13); `GEVHER NESİBE` (11); `tc` (10); `TC` (9); `MİMARSİNAN VERGİ DAİRESİ` (7); `ERCİYES V.D` (3); `ZİNCİRLİKUYU` (3) |
    | eTic·DBMob | 99.6% | 375 | `TC` (4375); `ERCİYES` (18); `MİMARSİNAN` (13); `T.C` (10); `Gaziemir` (7); `MARMARA KURUMLAR` (6); `SELÇUK` (6); `GEVHER NESİBE` (5) |
    | Ürt·Elitra | 51.6% | 359 | `MİMARSİNAN` (199); `İNEGÖL` (25); `GEVHER NESİBE` (21); `Mimarsinan` (19); `ERCİYES` (17); `ZİYAPAŞA` (13); `SEYHAN` (9); `BÜYÜK MÜKELLEFLER` (9) |
    | Ürt·Zelmira | 47.9% | 114 | `MİMARSİNAN` (61); `ERCİYES` (11); `VAN` (3); `AKSARAY` (3); `[10 hane]` (3); `GEVHER NESİBE` (3); `KASTAMONU` (3); `[11 hane]` (2) |
    | Ürt·Brango | 28.8% | 148 | `MİMARSİNAN` (82); `MİMARSİNAN V. D.` (40); `GEVHER NESİBE` (13); `ERCİYES` (13); `MİMARSİNAN V.D.` (9); `SULTANBEYLİ` (7); `İKİTELLİ` (7); `SARIGAZİ` (7) |

??? abstract "VNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 68.3% | 1173 | `[11 haneli numara]` (1342); `[10 haneli numara]` (79); `[9 haneli numara]` (2) |
    | Sip·V1 | 84.6% | 2564 | `[11 haneli numara]` (1521); `[10 haneli numara]` (1299); `[9 haneli numara]` (4); `[12 haneli numara]` (3); `22***` (2); `46***` (1); `21***` (1); `st***` (1) |
    | Mezb·V3 | 1.4% | 6 | `[10 haneli numara]` (3); `[11 haneli numara]` (3) |
    | Topt·V8 | 89.6% | 731 | `[10 haneli numara]` (603); `[11 haneli numara]` (140); `KU***` (1); `[15 haneli numara]` (1); `[8 haneli numara]` (1) |
    | eTic·Adım | 48.6% | 357 | `[10 haneli numara]` (274); `[11 haneli numara]` (86); `Lİ*** 1.***` (3); `Lİ*** 20***` (2); `Lİ*** 12***` (1); `Lİ*** 50***` (1); `Lİ*** 58***` (1); `Lİ*** 10***` (1) |
    | eTic·DBMob | 99.6% | 613 | `[11 haneli numara]` (4557); `[10 haneli numara]` (387) |
    | Ürt·Elitra | 51.9% | 889 | `[10 haneli numara]` (556); `[11 haneli numara]` (342); `[9 haneli numara]` (4); `NL***` (2); `DÜ***` (1); `[14 haneli numara]` (1); `DE***` (1); `RO***` (1) |
    | Ürt·Zelmira | 51.6% | 218 | `[10 haneli numara]` (136); `[11 haneli numara]` (81); `GE*** NE***` (1); `Mİ***` (1); `[9 haneli numara]` (1) |
    | Ürt·Brango | 28.7% | 352 | `[10 haneli numara]` (277); `[11 haneli numara]` (76); `[9 haneli numara]` (7) |

??? abstract "TELEFON_1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.1% | 245 | `[10 haneli numara]` (123); `[11 haneli numara]` (119); `[12 haneli numara]` (2); `[13 haneli numara]` (1) |
    | Sip·V1 | 80.4% | 1126 | `[10 haneli numara]` (900); `[5 haneli numara]` (602); `(3***` (451); `(2***` (295); `(4***` (171); `()***` (119); `[11 haneli numara]` (44); `[12 haneli numara]` (39) |
    | Mezb·V3 | 2.4% | 9 | `[11 haneli numara]` (7); `[10 haneli numara]` (2); `öm***` (1) |
    | Topt·V8 | 33.9% | 280 | `[11 haneli numara]` (214); `[10 haneli numara]` (27); `[12 haneli numara]` (11); `[13 haneli numara]` (3); `[7 haneli numara]` (3); `ey*** be***` (1); `03*** 24*** 11*** 11***` (1); `ER*** ÖD***` (1) |
    | eTic·Adım | 23.0% | 173 | `[11 haneli numara]` (98); `[10 haneli numara]` (28); `[7 haneli numara]` (12); `[14 haneli numara]` (3); `N1***` (3); `05*** HA***` (2); `TR***` (2); `EP***` (2) |
    | eTic·DBMob | 0.3% | 25 | `[11 haneli numara]` (12); `[10 haneli numara]` (11); `[9 haneli numara]` (1); `1***` (1) |
    | Ürt·Elitra | 56.3% | 947 | `[11 haneli numara]` (519); `[10 haneli numara]` (239); `[7 haneli numara]` (69); `[12 haneli numara]` (28); `[14 haneli numara]` (6); `[13 haneli numara]` (6); `[9 haneli numara]` (6); `53***` (5) |
    | Ürt·Zelmira | 39.4% | 164 | `[11 haneli numara]` (111); `[7 haneli numara]` (27); `[10 haneli numara]` (25); `[12 haneli numara]` (1); `0[*** 40*** 49*** 89***` (1); `[13 haneli numara]` (1); `05*** 30*** 60*** 38***` (1); `05*** 34*** 10*** 23***` (1) |
    | Ürt·Brango | 7.6% | 92 | `[11 haneli numara]` (85); `[10 haneli numara]` (8); `TÜ***` (1); `[7 haneli numara]` (1); `[12 haneli numara]` (1) |

??? abstract "TELEFON_2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.7% | 11 | `[10 haneli numara]` (10); `[11 haneli numara]` (1) |
    | Sip·V1 | 4.9% | 164 | `[10 haneli numara]` (53); `01*** d.***` (9); `01*** D.***` (7); `13*** D.***` (4); `15*** d.***` (4); `15*** D.***` (3); `[11 haneli numara]` (3); `08*** D.***` (3) |
    | Mezb·V3 | 0.2% | 1 | `öm***` (1) |
    | Topt·V8 | 10.0% | 82 | `[11 haneli numara]` (37); `[10 haneli numara]` (5); `05*** YA***` (2); `05*** ÖM*** BE***` (1); `Te*** 53***` (1); `GÖ*** SU***` (1); `05*** MU***` (1); `05***` (1) |
    | eTic·Adım | 17.1% | 132 | `[11 haneli numara]` (71); `[10 haneli numara]` (26); `[7 haneli numara]` (8); `05*** MU***` (3); `05*** AZ***` (1); `05*** 20*** 28*** AH***` (1); `05*** 44*** MU***` (1); `05*** MU*** BE***` (1) |
    | Ürt·Elitra | 18.5% | 314 | `[11 haneli numara]` (117); `[10 haneli numara]` (26); `[7 haneli numara]` (12); `53***` (10); `50***` (5); `05***` (5); `[12 haneli numara]` (4); `54***` (3) |
    | Ürt·Zelmira | 8.5% | 36 | `[11 haneli numara]` (20); `[10 haneli numara]` (10); `[7 haneli numara]` (3); `05*** 30*** 68*** 24***` (1); `05*** 20*** 38*** FA***` (1); `05*** 23*** 07*** 01***` (1) |
    | Ürt·Brango | 0.2% | 3 | `TÜ***` (1); `[13 haneli numara]` (1); `[11 haneli numara]` (1) |

??? abstract "VADEGUNU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `120` · max `120` |
    | Mezb·V3 | 0.2% | 1 | `30` (1) |
    | Topt·V8 | 3.6% | 9 | `60` (7); `90` (6); `30` (4); `45` (4); `25` (2); `120` (2); `15` (2); `7` (2) |
    | eTic·Adım | 1.8% | 6 | `30` (8); `60` (2); `90` (1); `7` (1); `1` (1); `40` (1) |
    | eTic·DBMob | 0.0% | 0 | min `20` · max `30` |
    | Ürt·Elitra | 11.8% | 11 | `10` (130); `5` (40); `1` (20); `180` (7); `30` (2); `20` (2); `15` (2); `7` (1) |
    | Ürt·Brango | 0.1% | 1 | `60` (1) |

??? abstract "MAIL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 83.3% | 999 | `***@***` (986); `ba***` (2); `er***` (2); `su***` (1); `co***` (1); `om***` (1); `se***` (1); `ye***` (1) |
    | Sip·V1 | 6.1% | 204 | `***@***` (200); `st***` (1); `11***` (1); `fa***` (1); `il***` (1); `1***` (1); `.***` (1) |
    | Mezb·V3 | 0.5% | 2 | `***@***` (2) |
    | Topt·V8 | 25.0% | 175 | `***@***` (156); `.***` (33); `Al*** Kü*** &lt;a***` (1); `05*** /F***` (1); `mu***` (1); `1***` (1); `Se*** Ka*** &lt;b***` (1); `&lt;i***` (1) |
    | eTic·Adım | 18.3% | 136 | `***@***` (122); `ww***` (4); `EP***` (3); `N1***` (3); `TR***` (2); `et***` (1); `il*** pe***` (1); `ID***` (1) |
    | eTic·DBMob | 99.3% | 4865 | `***@***` (4871) |
    | Ürt·Elitra | 32.0% | 543 | `***@***` (541); `ur***` (4); `in***` (3); `ef***` (2); `sa*** @g***` (2); `E-*** in***` (1); `mu***` (1); `FA*** İS***` (1) |
    | Ürt·Zelmira | 11.0% | 46 | `***@***` (46); `ww***` (1) |
    | Ürt·Brango | 5.7% | 67 | `***@***` (64); `ef***` (4); `ur***` (2); `mz*** @h***` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (76) |
    | Sip·V1 | 100.0% | 3 | `TL` (3331); `$` (21); `€` (3) |
    | Rest·V2 | 100.0% | 1 | `TL` (2) |
    | Mezb·V3 | 98.3% | 1 | `TL` (414) |
    | Topt·V8 | 100.0% | 4 | `TL` (826); `€` (4); `£` (2); `$` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (770) |
    | eTic·DBMob | 100.0% | 2 | `TL` (4959); `$` (41) |
    | Ürt·Elitra | 100.0% | 4 | `TL` (1580); `$` (121); `€` (53); `CAD` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (394); `$` (26); `€` (6) |
    | Ürt·Brango | 100.0% | 3 | `TL` (1213); `$` (34); `€` (9) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.5% | 2980 | `500` (29); `899` (22); `969.99` (21); `999.99` (15); `1000` (14); `1799.99` (13); `899.99` (11); `2000` (11) |
    | Rest·Altın | 46.1% | 34 | `500` (2); `1800` (1); `1730` (1); `2310` (1); `600` (1); `350` (1); `4570` (1); `3770` (1) |
    | Sip·V1 | 0.4% | 14 | `3615.7` (1); `33` (1); `111` (1); `2412` (1); `300` (1); `10156.2` (1); `3115.2` (1); `1200` (1) |
    | Rest·V2 | 50.0% | 1 | `30398590.5` (1) |
    | Mezb·V3 | 1.4% | 5 | `1.18` (2); `30` (1); `3` (1); `45` (1); `18765` (1) |
    | Topt·V8 | 38.2% | 315 | `1` (2); `2` (2); `3000` (2); `6` (1); `14351.4` (1); `184320.9` (1); `161676` (1); `1800` (1) |
    | eTic·Adım | 94.5% | 635 | `4000` (9); `4500` (5); `2000` (5); `5000` (5); `14000` (5); `12000` (4); `8500` (4); `25000` (4) |
    | eTic·DBMob | 0.4% | 87 | `300` (2); `1500` (2); `3000` (2); `231.2` (1); `3280` (1); `25` (1); `4758.6` (1); `4600` (1) |
    | Ürt·Elitra | 35.5% | 597 | `2` (4); `54000` (3); `1` (3); `3` (3); `50000` (2); `50250` (2); `92000` (2); `6000` (2) |
    | Ürt·Zelmira | 45.8% | 194 | `50000` (2); `8075` (1); `208350` (1); `63265` (1); `18430` (1); `40525` (1); `58150` (1); `87000` (1) |
    | Ürt·Brango | 41.0% | 503 | `1` (4); `2` (3); `6000` (2); `16200` (2); `12000` (2); `2700` (2); `45000` (2); `2.5` (2) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.0% | 2987 | `500` (29); `899` (21); `969.99` (20); `999.99` (15); `1000` (15); `1799.99` (13); `3000` (11); `899.99` (11) |
    | Rest·Altın | 22.4% | 17 | `350` (1); `3770` (1); `955` (1); `4200` (1); `1000` (1); `4410` (1); `1200` (1); `1250` (1) |
    | Sip·V1 | 0.2% | 8 | `3470.5` (1); `120` (1); `1000` (1); `1212` (1); `55` (1); `11041.85` (1); `1` (1); `5` (1) |
    | Rest·V2 | 50.0% | 1 | `30469055.5` (1) |
    | Mezb·V3 | 3.8% | 13 | `1` (3); `1000000` (2); `350000` (1); `500000` (1); `250000` (1); `119600` (1); `100000` (1); `250001` (1) |
    | Topt·V8 | 37.7% | 311 | `1800` (2); `10560` (2); `250` (2); `4` (1); `14351.4` (1); `184320.9` (1); `162000` (1); `91982` (1) |
    | eTic·Adım | 90.3% | 606 | `4000` (9); `4500` (5); `5000` (5); `14000` (5); `12000` (4); `13000` (4); `6000` (4); `3600` (4) |
    | eTic·DBMob | 0.4% | 97 | `3000` (2); `249` (2); `3280` (1); `25` (1); `4758.6` (1); `402.5` (1); `6095` (1); `2300` (1) |
    | Ürt·Elitra | 34.0% | 565 | `100000` (5); `500` (4); `90000` (3); `54000` (3); `10000` (3); `1` (3); `3030` (2); `40000` (2) |
    | Ürt·Zelmira | 43.0% | 176 | `5000` (2); `50000` (2); `6000` (2); `69000` (2); `16000` (2); `3000` (2); `85000` (2); `18430` (1) |
    | Ürt·Brango | 40.0% | 491 | `50000` (3); `6000` (2); `30000` (2); `16200` (2); `100000` (2); `45000` (2); `1000000` (2); `2.5` (2) |

??? abstract "OZELKOD2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 72.0% | 25 | `MIH01` (359); `MIH02` (175); `PAZ015` (148); `MIH14` (143); `PAZ017` (137); `PAZ027` (136); `PAZ026` (127); `PAZ022` (125) |

??? abstract "SATICIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.1% | 3 | `29` (1); `27` (1); `26` (1) |
    | Mezb·V3 | 0.2% | 1 | `1` (1) |
    | Topt·V8 | 2.4% | 3 | `AYŞE` (16); `1` (3); `2` (1) |
    | Ürt·Elitra | 1.9% | 6 | `1` (15); `4` (6); `2` (5); `5` (3); `3` (3); `0` (1) |

??? abstract "SONISLEMTRH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 91.7% | 530 | min `2015-01-24T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 100.0% | 64 | min `2023-12-21T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 67.8% | 297 | min `2024-05-10T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 50.0% | 1 | min `2026-06-08T00:00:00` · max `2026-06-08T00:00:00` |
    | Mezb·V3 | 66.5% | 224 | min `2023-05-10T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 74.4% | 391 | min `2020-01-13T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 83.4% | 211 | min `2025-12-31T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 91.9% | 176 | min `2023-02-25T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 91.9% | 979 | min `2016-05-14T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 68.3% | 187 | min `2024-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 89.6% | 527 | min `2023-01-02T00:00:00` · max `2026-11-14T00:00:00` |

??? abstract "KREDIBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `0` · max `324.61` |

??? abstract "RISKLIMITI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.3% | 9 | `25000` (2); `1000` (1); `96000` (1); `97000` (1); `98000` (1); `900000` (1); `99000` (1); `5000` (1) |
    | Mezb·V3 | 4.5% | 4 | `100000` (12); `200000` (5); `60000` (1); `2000` (1) |
    | eTic·Adım | 0.1% | 1 | `200000` (1) |
    | eTic·DBMob | 0.0% | 0 | min `1000` · max `1500` |
    | Ürt·Elitra | 9.6% | 18 | `50000` (33); `100000` (29); `10000` (25); `30000` (21); `20000` (15); `15000` (12); `5000` (9); `40000` (9) |
    | Ürt·Zelmira | 0.2% | 1 | `200000` (1) |

??? abstract "FAXNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 2 | `[10 haneli numara]` (2) |
    | Sip·V1 | 1.1% | 37 | `[10 haneli numara]` (5); `08*** D.***` (2); `01***` (2); `05*** d.***` (2); `01*** d.***` (2); `17*** D.***` (1); `15*** d.***` (1); `14*** D.***` (1) |
    | Topt·V8 | 5.4% | 45 | `[11 haneli numara]` (19); `[10 haneli numara]` (4); `SA***` (2); `ME*** YI***` (1); `ÖM*** Fİ***` (1); `MU*** BE***` (1); `AH*** MU***` (1); `YA*** BE***` (1) |
    | eTic·Adım | 3.0% | 23 | `[11 haneli numara]` (14); `[10 haneli numara]` (5); `-***` (1); `05*** ha***` (1); `AD*** BE***` (1); `[7 haneli numara]` (1) |
    | eTic·DBMob | 0.0% | 10 | `[10 haneli numara]` (5); `[11 haneli numara]` (4); `-***` (1) |
    | Ürt·Elitra | 4.5% | 78 | `[11 haneli numara]` (27); `[10 haneli numara]` (8); `05***` (6); `[7 haneli numara]` (5); `53*** na***` (2); `53***` (2); `AH*** MÜ***` (1); `05*** re***` (1) |
    | Ürt·Zelmira | 2.8% | 12 | `[7 haneli numara]` (10); `[11 haneli numara]` (2) |
    | Ürt·Brango | 0.6% | 7 | `[11 haneli numara]` (5); `[10 haneli numara]` (2) |

??? abstract "CEP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 15.7% | 4679 | `[10 haneli numara]` (4545); `[11 haneli numara]` (191); `[9 haneli numara]` (9); `[12 haneli numara]` (2); `[13 haneli numara]` (2) |
    | Sip·V1 | 63.8% | 2059 | `[10 haneli numara]` (2125); `[11 haneli numara]` (4); `12*** D.*** SÜ***` (1); `01*** d.***` (1); `54*** 49*** 11*** yu***` (1); `06*** D.***` (1); `20*** D.***` (1); `24*** D.***` (1) |
    | Mezb·V3 | 5.5% | 23 | `[10 haneli numara]` (19); `[11 haneli numara]` (3); `[13 haneli numara]` (1) |
    | Topt·V8 | 9.2% | 77 | `[11 haneli numara]` (45); `[10 haneli numara]` (6); `[12 haneli numara]` (2); `***@***` (2); `IŞ***` (1); `me***` (1); `kü*** öd***` (1); `ER*** BE*** ÖD***` (1) |
    | eTic·Adım | 7.1% | 55 | `[11 haneli numara]` (36); `[10 haneli numara]` (7); `05*** 60*** 28*** mu***` (1); `05*** en***` (1); `05*** YU***` (1); `[7 haneli numara]` (1); `0*** 54*** 94*** 87***` (1); `05*** il*** be***` (1) |
    | eTic·DBMob | 0.0% | 1 | `[11 haneli numara]` (1) |
    | Ürt·Elitra | 17.3% | 293 | `[11 haneli numara]` (74); `[10 haneli numara]` (47); `53***` (15); `[12 haneli numara]` (9); `54***` (6); `05*** MU***` (4); `[13 haneli numara]` (3); `55***` (3) |
    | Ürt·Zelmira | 8.5% | 35 | `[11 haneli numara]` (30); `[10 haneli numara]` (4); `[12 haneli numara]` (1); `05*** 77*** 37*** 37***` (1) |
    | Ürt·Brango | 0.5% | 6 | `[11 haneli numara]` (6) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4968 | `me*** ka***` (15); `ay*** öz***` (10); `se*** ka***` (9); `SE*** KA***` (9); `me*** öz***` (9); `ME*** ÖZ***` (9); `me*** ba***` (8); `me*** ak***` (8) |
    | Rest·Altın | 100.0% | 76 | `Fe*** An***` (2); `Se*** Sa***` (1); `is*** şi***` (1); `Öm*** Bi***` (1); `Le*** Er***` (1); `Ca*** Tu***` (1); `Uz*** Sa***` (1); `Ka*** Gü***` (1) |
    | Sip·V1 | 100.0% | 3351 | `KA*** DA*** TA*** VE***` (11); `EV*** MA*** AN*** Şİ***` (8); `KA*** Tİ*** KA***` (8); `ÖZ*** Tİ*** ÖZ***` (7); `MU*** KA***` (6); `KO*** HO*** AV*** EV***` (6); `AL*** DA*** TÜ*** MA***` (5); `FA*** KA***` (5) |
    | Rest·V2 | 100.0% | 2 | `t*** pi***` (1); `PE***` (1) |
    | Mezb·V3 | 100.0% | 392 | `MU*** GÜ***` (3); `ŞA***` (3); `em*** ab***` (3); `be*** v6***` (2); `be*** v5***` (2); `Hİ***` (2); `OS*** ŞA***` (2); `HA*** İB*** KA*** EN***` (2) |
    | Topt·V8 | 100.0% | 829 | `SA*** AM*** SA***` (3); `ÇÖ*** MA*** SA*** VE***` (2); `BE*** MO*** SA*** VE***` (2); `YU*** PL*** VE*** AM***` (2); `SE*** DA*** TÜ*** MA***` (2); `PR*** LO*** VE*** DI***` (2); `KA*** TE*** SA*** VE***` (2); `ME*** MA***` (2) |
    | eTic·Adım | 100.0% | 769 | `N1*** KA***` (4); `CA*** MO***` (2); `TR***` (2); `SA*** MO***` (2); `HE*** MO***` (2); `FE*** KA***` (2); `SA*** AH***` (2); `KA*** EL*** PE*** SA***` (2) |
    | eTic·DBMob | 100.0% | 4787 | `Se*** Ka***` (15); `Me*** Ka***` (14); `Ha*** Gü***` (12); `Se*** Öz***` (10); `Öz*** Gü***` (9); `Se*** Gü***` (9); `Mu*** Öz***` (9); `Ha*** De***` (9) |
    | Ürt·Elitra | 100.0% | 1752 | `SE*** MO***` (5); `AH*** HA***` (4); `MU*** KA***` (4); `MU*** BE***` (3); `MU*** DE***` (3); `AB***` (3); `RO*** KU*** DI*** Tİ***` (3); `KA*** MO*** KA***` (3) |
    | Ürt·Zelmira | 100.0% | 424 | `MU*** SA***` (3); `TU*** YA*** Sİ*** LT***` (2); `SÜ*** SA***` (2); `MO*** PL***` (2); `BÜ*** BÜ*** MO***` (2); `BL*** MO*** İT*** İH***` (2); `IR*** AL***` (1); `ŞI*** MÜ***` (1) |
    | Ürt·Brango | 100.0% | 1246 | `MY*** ÖZ*** ME*** ÇE***` (8); `HA*** HA***` (6); `ÖZ*** YA*** İN*** VE***` (5); `FA*** İŞ*** HA*** MO***` (4); `OK*** AH*** HE***` (4); `AD*** SO*** İŞ*** OR***` (4); `FA*** İŞ*** HA*** KA***` (4); `MU*** AL***` (3) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.5% | 2979 | `500` (29); `899` (22); `969.99` (21); `999.99` (15); `1000` (14); `1799.99` (13); `899.99` (11); `2000` (11) |
    | Rest·Altın | 46.1% | 34 | `500` (2); `1800` (1); `1730` (1); `2310` (1); `600` (1); `350` (1); `4570` (1); `3770` (1) |
    | Sip·V1 | 0.4% | 14 | `3615.7` (1); `33` (1); `111` (1); `2412` (1); `300` (1); `10156.2` (1); `3115.2` (1); `1200` (1) |
    | Rest·V2 | 50.0% | 1 | `30398590.5` (1) |
    | Mezb·V3 | 1.4% | 5 | `1.18` (2); `30` (1); `3` (1); `45` (1); `18765` (1) |
    | Topt·V8 | 38.3% | 315 | `1` (2); `2` (2); `2562365.37` (2); `3000` (2); `6` (1); `14351.4` (1); `184320.9` (1); `161676` (1) |
    | eTic·Adım | 96.0% | 646 | `4000` (9); `4500` (5); `2000` (5); `5000` (5); `14000` (5); `12000` (4); `8500` (4); `25000` (4) |
    | eTic·DBMob | 0.4% | 88 | `1500` (2); `3000` (2); `11576.74` (1); `3280` (1); `1241.35` (1); `4758.6` (1); `4600` (1); `1087.82` (1) |
    | Ürt·Elitra | 35.5% | 598 | `2` (4); `54000` (3); `1` (3); `3` (3); `50000` (2); `110000` (2); `50250` (2); `92000` (2) |
    | Ürt·Zelmira | 46.2% | 195 | `6426907.28` (2); `50000` (2); `1359521.5` (1); `1552296.5` (1); `1947124.5` (1); `44830` (1); `1756009.5` (1); `283542.5` (1) |
    | Ürt·Brango | 41.2% | 504 | `1` (4); `2` (3); `8100` (2); `76550` (2); `16200` (2); `7500007.82` (2); `2700` (2); `45000` (2) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.0% | 2986 | `500` (29); `899` (21); `969.99` (20); `1000` (16); `999.99` (15); `1799.99` (13); `3000` (11); `899.99` (11) |
    | Rest·Altın | 22.4% | 17 | `350` (1); `3770` (1); `955` (1); `4200` (1); `1000` (1); `4410` (1); `1200` (1); `1250` (1) |
    | Sip·V1 | 0.2% | 8 | `3470.5` (1); `120` (1); `1000` (1); `1212` (1); `55` (1); `11041.85` (1); `1` (1); `5` (1) |
    | Rest·V2 | 50.0% | 1 | `30469055.5` (1) |
    | Mezb·V3 | 4.5% | 15 | `1` (3); `1000000` (2); `5` (2); `350000` (1); `500000` (1); `250000` (1); `119600` (1); `100000` (1) |
    | Topt·V8 | 37.8% | 311 | `3153148.46` (2); `1800` (2); `10560` (2); `250` (2); `4` (1); `14351.4` (1); `184320.9` (1); `162000` (1) |
    | eTic·Adım | 90.5% | 606 | `4000` (9); `4500` (5); `5000` (5); `14000` (5); `12000` (4); `13000` (4); `2000` (4); `6000` (4) |
    | eTic·DBMob | 0.4% | 97 | `3000` (2); `249` (2); `3280` (1); `1241.35` (1); `4758.6` (1); `19802.03` (1); `6095` (1); `2300` (1) |
    | Ürt·Elitra | 33.8% | 567 | `100000` (6); `90000` (3); `54000` (3); `10000` (3); `1` (3); `3030` (2); `40000` (2); `9000` (2) |
    | Ürt·Zelmira | 44.1% | 185 | `912650` (2); `821800` (2); `100000` (2); `6671437.89` (1); `1609800` (1); `18430` (1); `1495300` (1); `313058.94` (1) |
    | Ürt·Brango | 40.1% | 493 | `229790` (2); `423196.83` (2); `30000` (2); `75000` (2); `16200` (2); `45000` (2); `2.5` (2); `50000` (2) |

??? abstract "TLBAKIYEBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.5% | 131 | `0.02` (9); `0.49` (6); `0.1` (5); `0.05` (5); `0.16` (4); `0.99` (4); `0.09` (4); `0.11` (4) |
    | Rest·Altın | 30.3% | 23 | `1800` (1); `1730` (1); `2310` (1); `600` (1); `4570` (1); `900` (1); `4390` (1); `33135` (1) |
    | Sip·V1 | 0.4% | 14 | `3615.7` (1); `33` (1); `111` (1); `2412` (1); `300` (1); `10156.2` (1); `3115.2` (1); `1200` (1) |
    | Mezb·V3 | 0.7% | 3 | `2` (1); `1.18` (1); `2410` (1) |
    | Topt·V8 | 12.4% | 99 | `0.2` (3); `1` (2); `2` (2); `655.18` (1); `0.95` (1); `47698.2` (1); `566797.5` (1); `13927.17` (1) |
    | eTic·Adım | 20.3% | 146 | `6000` (3); `20000` (3); `2000` (2); `400` (2); `4920` (2); `5000` (2); `415` (2); `1000` (2) |
    | eTic·DBMob | 0.1% | 25 | `11576.74` (1); `4600` (1); `1087.82` (1); `2393` (1); `700` (1); `300` (1); `8522.11` (1); `1400` (1) |
    | Ürt·Elitra | 19.8% | 326 | `13` (4); `2` (4); `50` (3); `1` (3); `3` (3); `12.33` (2); `33` (2); `39` (2) |
    | Ürt·Zelmira | 24.2% | 102 | `26400` (2); `446871.5` (1); `639646.5` (1); `337324.5` (1); `260709.5` (1); `3336` (1); `1408061.27` (1); `254641.5` (1) |
    | Ürt·Brango | 16.8% | 192 | `30` (7); `25` (3); `10` (3); `1` (3); `2` (3); `1550` (2); `500` (2); `5` (2) |

??? abstract "TLBAKIYEALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 142 | `0.02` (15); `0.1` (9); `0.03` (5); `0.4` (5); `1000` (4); `0.15` (4); `0.99` (4); `0.25` (3) |
    | Rest·Altın | 1.3% | 1 | `550` (1) |
    | Sip·V1 | 0.1% | 4 | `3470.5` (1); `120` (1); `1000` (1); `1212` (1) |
    | Rest·V2 | 50.0% | 1 | `70465` (1) |
    | Mezb·V3 | 4.0% | 15 | `1` (2); `1000000` (2); `350000` (1); `500000` (1); `250000` (1); `119600` (1); `99970` (1); `250011` (1) |
    | Topt·V8 | 7.3% | 60 | `590783.09` (2); `324` (1); `41464.61` (1); `10560` (1); `2618.82` (1); `26880` (1); `2000` (1); `722` (1) |
    | eTic·Adım | 16.6% | 127 | `5000` (2); `659.26` (1); `6230` (1); `75550.02` (1); `22108.05` (1); `136198.98` (1); `3270` (1); `1690.75` (1) |
    | eTic·DBMob | 0.2% | 28 | `249` (2); `179.79` (1); `1089327.9` (1); `49195.58` (1); `16372.99` (1); `2480.01` (1); `573.59` (1); `1262.58` (1) |
    | Ürt·Elitra | 15.8% | 270 | `1` (3); `0.33` (2); `0.02` (2); `15` (2); `0.1` (2); `0.63` (2); `0.83` (2); `46376.67` (1) |
    | Ürt·Zelmira | 13.4% | 57 | `244530.61` (1); `29516.44` (1); `943453` (1); `4881661.84` (1); `51749.27` (1); `686536.25` (1); `109.2` (1); `7.5` (1) |
    | Ürt·Brango | 11.7% | 142 | `30000` (3); `2.5` (2); `0.5` (2); `25` (2); `136320` (1); `3818500` (1); `50000` (1); `114147.08` (1) |

??? abstract "CEP2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.2% | 158 | `[10 haneli numara]` (152); `[11 haneli numara]` (5); `26*** tc***` (1) |
    | Sip·V1 | 0.4% | 12 | `[11 haneli numara]` (2); `[10 haneli numara]` (2); `25*** D.*** SE***` (1); `01*** D.***` (1); `***@***` (1); `14*** D.***` (1); `27*** D.***` (1); `08*** KU***` (1) |
    | Topt·V8 | 3.0% | 25 | `[11 haneli numara]` (6); `***@***` (3); `05*** AY***` (1); `SE*** DE***` (1); `mu***` (1); `sa*** co***` (1); `[12 haneli numara]` (1); `mu*** ke***` (1) |
    | eTic·Adım | 0.6% | 5 | `[11 haneli numara]` (3); `[7 haneli numara]` (1); `05*** 72*** 28*** AH***` (1) |
    | Ürt·Elitra | 6.2% | 100 | `[10 haneli numara]` (11); `[11 haneli numara]` (9); `53***` (7); `20*** NE*** Lİ***` (7); `05***` (4); `54***` (3); `***@***` (3); `[12 haneli numara]` (2) |
    | Ürt·Zelmira | 1.2% | 4 | `05*** 79*** 62*** 55***` (2); `[11 haneli numara]` (1); `05*** 79*** 37*** 37***` (1); `05*** 27*** 21*** 77***` (1) |

??? abstract "FTRADRESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.1% | 4 | `ss***` (1); `te***` (1); `45*** GÜ*** SÜ*** VA***` (1); `YE*** MA*** 75*** CU***` (1) |
    | Mezb·V3 | 0.2% | 1 | `YA*** MA*** KU*** CA***` (1) |
    | Topt·V8 | 1.1% | 9 | `Mi*** Er*** Bl*** 33***` (1); `OS*** KA*** MA*** NO***` (1); `ŞE*** MA*** OS*** KA***` (1); `İV*** OS*** 14*** CA***` (1); `KA*** MA*** 43*** NO***` (1); `MA*** BA*** OS*** MA***` (1); `ED***` (1); `10*** BU*** 12*** NO***` (1) |
    | eTic·Adım | 23.9% | 184 | `OR***` (12); `KA*** MA*** 60*** SO***` (4); `KA*** MA*** 24*** CA***` (3); `OR*** SA*** BÖ*** 24***` (3); `OS*** 29*** CA*** NO***` (2); `KA*** MA*** 2*** CA***` (2); `KA*** OS*** MA*** 12***` (2); `KA*** MA*** 12*** CA***` (2) |
    | Ürt·Elitra | 13.1% | 202 | `TA***` (14); `[11 haneli numara]` (5); `***@***` (4); `%5***` (4); `na*** %3***` (3); `55*** uğ*** re***` (3); `[10 haneli numara]` (3); `OS*** 10*** CA*** NO***` (2) |
    | Ürt·Zelmira | 0.2% | 1 | `BA*** MA*** MA*** CA***` (1) |
    | Ürt·Brango | 0.2% | 3 | `***@***` (3) |

??? abstract "FTRUNVANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | `-***` (1) |
    | Sip·V1 | 0.3% | 10 | `WE*** TE*** CA*** AL***` (2); `WE*** TE*** CA*** SA***` (2); `WE*** TE*** CA*** KA***` (1); `WE*** TE*** CA*** SS***` (1); `WE*** TE*** CA*** TE***` (1); `WE*** TE*** CA*** SI***` (1); `ss***` (1); `te***` (1) |
    | Mezb·V3 | 1.0% | 4 | `AL*** BA***` (1); `YÜ***` (1); `EF*** PA***` (1); `2*** ad*** ci*** te***` (1) |
    | Topt·V8 | 1.8% | 15 | `***@***` (3); `TE***` (1); `KA*** YU***` (1); `LA*** MO***` (1); `İR*** AN***` (1); `Al*** YE*** 0*** 53***` (1); `TO*** Bİ***` (1); `'p***` (1) |
    | eTic·Adım | 94.0% | 712 | `MA***` (9); `HA***` (8); `BA***` (6); `KA***` (5); `AL***` (5); `TA***` (4); `DE***` (4); `BO***` (4) |
    | eTic·DBMob | 0.0% | 1 | `PA***` (1) |
    | Ürt·Elitra | 8.5% | 105 | `%7*** fa***` (16); `NA***` (15); `***@***` (14); `ta*** fa***` (6); `TA*** FA***` (5); `%7*** FA***` (3); `50*** 85*** 59*** 25***` (2); `%7***` (2) |
    | Ürt·Brango | 0.1% | 1 | `***@***` (1) |

??? abstract "FTGNADRES"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.1% | 2 | `ss***` (1); `te***` (1) |
    | Ürt·Elitra | 0.1% | 1 | `Re*** Ad***` (1) |
    | Ürt·Brango | 0.2% | 2 | `Re*** Ad***` (2); `Se*** Ad***` (1) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `CRK_Perakende` (4939); `CRK_AliciSatici` (45); `CRK_Satici` (12); `CRK_Alici` (4) |
    | Rest·Altın | 100.0% | 2 | `CRK_Perakende` (75); `CRK_AliciSatici` (1) |
    | Sip·V1 | 100.0% | 5 | `CRK_AliciSatici` (3072); `CRK_Personel` (271); `CRK_Alici` (9); `CRK_Perakende` (1); `CRK_Ortak` (1) |
    | Rest·V2 | 100.0% | 1 | `CRK_AliciSatici` (2) |
    | Mezb·V3 | 98.8% | 2 | `CRK_AliciSatici` (414); `CRK_Alici` (2) |
    | Topt·V8 | 100.0% | 3 | `CRK_AliciSatici` (821); `CRK_Perakende` (8); `CRK_Satici` (4) |
    | eTic·Adım | 100.0% | 6 | `CRK_AliciSatici` (686); `CRK_Personel` (39); `CRK_Alici` (27); `CRK_Masraf` (11); `CRK_Ozel` (5); `CRK_Satici` (2) |
    | eTic·DBMob | 100.0% | 3 | `CRK_Alici` (4849); `CRK_AliciSatici` (148); `CRK_Satici` (3) |
    | Ürt·Elitra | 100.0% | 8 | `CRK_Alici` (702); `CRK_Satici` (475); `CRK_Personel` (411); `CRK_Perakende` (76); `CRK_AliciSatici` (48); `CRK_Masraf` (38); `CRK_Ozel` (3); `CRK_Ortak` (2) |
    | Ürt·Zelmira | 100.0% | 6 | `CRK_Alici` (229); `CRK_Satici` (145); `CRK_Personel` (29); `CRK_AliciSatici` (16); `CRK_Masraf` (4); `CRK_Ortak` (3) |
    | Ürt·Brango | 100.0% | 5 | `CRK_Alici` (556); `CRK_Personel` (347); `CRK_Satici` (227); `CRK_AliciSatici` (122); `CRK_Ortak` (4) |

??? abstract "KREDIBAKIYEBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `59.9` · max `324.61` |

??? abstract "FiyatGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.3% | 3 | min `1` · max `3` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 8.6% | 4 | min `1` · max `4` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 99.8% | 1 | min `1` · max `1` |
    | Topt·V8 | 31.3% | 2 | min `-1` · max `2` |
    | eTic·Adım | 2.5% | 1 | min `1` · max `1` |
    | eTic·DBMob | 0.3% | 0 | min `1` · max `6` |
    | Ürt·Elitra | 19.1% | 28 | min `1` · max `111` |
    | Ürt·Zelmira | 98.1% | 1 | min `1` · max `1` |
    | Ürt·Brango | 0.2% | 1 | min `2` · max `2` |

??? abstract "OzelKod1_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `0` · max `1626` |
    | Sip·V1 | 87.0% | 24 | min `1266` · max `1315` |
    | Topt·V8 | 0.1% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 19.0% | 66 | min `4` · max `1520` |
    | Ürt·Zelmira | 1.9% | 2 | min `1` · max `3` |

??? abstract "OzelKod2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `0` · max `1626` |
    | Sip·V1 | 87.5% | 28 | min `1267` · max `2439` |
    | Ürt·Elitra | 12.7% | 3 | min `1341` · max `1401` |

??? abstract "OzelKod3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `0` · max `1626` |
    | Rest·Altın | 1.3% | 1 | min `1` · max `1` |
    | Sip·V1 | 0.1% | 2 | min `1339` · max `1346` |
    | Ürt·Elitra | 3.6% | 4 | min `1378` · max `1431` |

??? abstract "OZelKod4_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `466` · max `2642` |
    | Ürt·Elitra | 1.5% | 2 | min `1429` · max `1430` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 1 | `1` (4885) |
    | Rest·Altın | 100.0% | 1 | `1` (76) |
    | Sip·V1 | 100.0% | 1 | `1` (3355) |
    | Rest·V2 | 100.0% | 1 | `1` (2) |
    | Mezb·V3 | 100.0% | 1 | `1` (421) |
    | Topt·V8 | 100.0% | 1 | `1` (833) |
    | eTic·Adım | 100.0% | 1 | `1` (770) |
    | eTic·DBMob | 100.0% | 1 | `1` (4987) |
    | Ürt·Elitra | 99.8% | 1 | `1` (1751) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (426) |
    | Ürt·Brango | 100.0% | 1 | `1` (1256) |

??? abstract "WebCarisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.4% | 1 | `1` (1) |
    | Sip·V1 | 99.3% | 1 | `1` (3332) |
    | Mezb·V3 | 97.1% | 1 | `1` (409) |
    | Ürt·Elitra | 0.1% | 1 | `1` (1) |

??? abstract "WebCariKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.8% | 1 | min `4` · max `27377760` |

??? abstract "CariGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 88.5% | 3 | min `1626` · max `42293` |
    | Rest·Altın | 100.0% | 3 | min `3` · max `5` |
    | Sip·V1 | 15.1% | 67 | min `1` · max `2442` |
    | Rest·V2 | 50.0% | 1 | min `3` · max `3` |
    | Topt·V8 | 1.1% | 2 | min `11` · max `12` |
    | eTic·Adım | 3.5% | 11 | min `5` · max `206` |
    | eTic·DBMob | 99.4% | 7 | min `189` · max `231` |
    | Ürt·Elitra | 31.0% | 12 | min `140` · max `1343` |

??? abstract "DurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Aktif` (5000) |
    | Rest·Altın | 100.0% | 1 | `Aktif` (76) |
    | Sip·V1 | 100.0% | 3 | `Aktif` (3185); `Pasif` (169); `string` (1) |
    | Rest·V2 | 100.0% | 2 | `Pasif` (1); `Aktif` (1) |
    | Mezb·V3 | 98.3% | 2 | `Pasif` (316); `Aktif` (98) |
    | Topt·V8 | 100.0% | 2 | `Aktif` (826); `Pasif` (7) |
    | eTic·Adım | 100.0% | 2 | `Aktif` (767); `Pasif` (3) |
    | eTic·DBMob | 100.0% | 2 | `Pasif` (4845); `Aktif` (155) |
    | Ürt·Elitra | 100.0% | 2 | `Aktif` (945); `Pasif` (810) |
    | Ürt·Zelmira | 100.0% | 1 | `Aktif` (426) |
    | Ürt·Brango | 100.0% | 2 | `Pasif` (773); `Aktif` (483) |

??? abstract "_ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 12.5% | 95 | `2000` (2); `863.35` (1); `1251.98` (1); `1392` (1); `1662.63` (1); `2308.37` (1); `2380` (1); `2519.92` (1) |

??? abstract "_BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 20.4% | 139 | `3000` (14); `3600` (3); `1500` (2); `39000` (2); `100000` (2); `36` (1); `104.4` (1); `180` (1) |

??? abstract "FiyatGrubu2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.1% | 2 | min `-2` · max `6` |
    | Rest·Altın | 100.0% | 2 | min `2` · max `3` |
    | Sip·V1 | 8.3% | 3 | min `-4` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `3` · max `3` |
    | Topt·V8 | 31.3% | 2 | min `-2` · max `1` |
    | eTic·Adım | 2.5% | 1 | min `2` · max `2` |
    | Ürt·Elitra | 5.2% | 2 | min `5` · max `106` |
    | Ürt·Brango | 0.2% | 1 | min `1` · max `1` |

??? abstract "GorusmeTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.1% | 2 | min `2026-06-22T15:45:24` · max `2026-06-22T15:46:13` |
    | Ürt·Elitra | 1.0% | 15 | min `2016-11-16T00:00:00` · max `2023-05-25T00:00:00` |

??? abstract "HesapPlani_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.1% | 1 | min `41` · max `41` |
    | eTic·Adım | 14.7% | 2 | min `11` · max `120` |
    | Ürt·Elitra | 0.1% | 1 | min `1155` · max `1155` |
    | Ürt·Brango | 0.1% | 1 | min `3` · max `3` |

??? abstract "VadeFarkiOrani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 0.2% | 1 | `5` (1) |
    | Topt·V8 | 0.4% | 3 | `7` (1); `30` (1); `90` (1) |
    | eTic·DBMob | 0.0% | 1 | `25` (1) |

??? abstract "ULKESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 75.4% | 4 | `Türkiye` (794); `TÜRKİYE` (48); `türkiye` (26); `TC` (1) |
    | Rest·Altın | 96.1% | 1 | `Türkiye` (73) |
    | Sip·V1 | 51.7% | 4 | `TÜRKİYE` (1729); `ROMANIA` (2); `[10 haneli numara]` (1); `ALMANYA` (1) |
    | Mezb·V3 | 0.2% | 1 | `Türkiye` (1) |
    | Topt·V8 | 5.0% | 22 | `TÜRKİYE` (19); `muhasebe` (2); `İNGİLTERE` (2); `TURKİYE` (1); `MOLDOVA` (1); `GREECE` (1); `MAKEDONYA` (1); `ÇİĞDEM` (1) |
    | eTic·Adım | 29.1% | 12 | `TÜRKİYE` (207); `KAYSERİ` (6); `TÜRKİYR` (2); `FRANSA` (1); `KASYERİ` (1); `TĞRKİYE` (1); `N11` (1); `türkiye` (1) |
    | eTic·DBMob | 99.6% | 5 | `Türkiye` (4844); `TÜRKİYE` (96); `türkiye` (4); `KAYSERİ` (2); `Kuveyt` (1) |
    | Ürt·Elitra | 29.2% | 44 | `TÜRKİYE` (402); `IRAK` (21); `Türkiye` (12); `FRANSA` (7); `ALMANYA` (6); `HOLLANDA` (6); `GÜRCİSTAN` (5); `LİBYA` (4) |
    | Ürt·Zelmira | 1.2% | 2 | `TÜRKİYE` (4); `GÜRCİSTABN` (1) |
    | Ürt·Brango | 34.2% | 4 | `TÜRKİYE` (427); `FAS` (1); `KOSOVA` (1); `GÜRCİSTAN` (1) |

??? abstract "TCNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 1 | `[11 haneli numara]` (1) |
    | eTic·DBMob | 99.1% | 522 | `[11 haneli numara]` (4510); `[10 haneli numara]` (335); `[9 haneli numara]` (1) |
    | Ürt·Elitra | 0.1% | 2 | `[11 haneli numara]` (2) |
    | Ürt·Brango | 0.1% | 1 | `[11 haneli numara]` (1) |

??? abstract "BabaAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 1 | `Zİ***` (1) |

??? abstract "DogumYeri"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 1 | `CE***` (1) |

??? abstract "DogumTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.1% | 1 | min `1900-01-01T00:00:00` · max `2016-03-30T00:00:00` |
    | Ürt·Elitra | 0.1% | 1 | min `1977-01-15T00:00:00` · max `1977-01-15T00:00:00` |

??? abstract "VadeUygula"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 0.2% | 1 | `1` (1) |
    | eTic·DBMob | 0.0% | 1 | `1` (1) |

??? abstract "MobilCari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.2% | 1 | `1` (391) |
    | Rest·Altın | 1.3% | 1 | `1` (1) |
    | Sip·V1 | 99.6% | 1 | `1` (3343) |
    | Mezb·V3 | 99.8% | 1 | `1` (420) |
    | Ürt·Elitra | 0.1% | 1 | `1` (2) |
    | Ürt·Brango | 99.3% | 1 | `1` (1247) |

??? abstract "CiltNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 82.2% | 1 | `4` (1) |
    | Rest·Altın | 50.0% | 1 | `2` (38) |
    | Sip·V1 | 11.2% | 2 | `3` (260); `2` (117) |
    | Rest·V2 | 50.0% | 1 | `2` (1) |
    | Mezb·V3 | 0.7% | 1 | `3` (3) |
    | eTic·Adım | 3.4% | 1 | `3` (26) |
    | eTic·DBMob | 99.5% | 2 | `2` (4853); `3` (4) |
    | Ürt·Elitra | 19.9% | 3 | `3` (239); `2` (109); `0018` (1) |
    | Ürt·Zelmira | 0.2% | 1 | `2` (1) |
    | Ürt·Brango | 3.3% | 2 | `2` (38); `3` (3) |

??? abstract "DigerBilgilerI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.0% | 1 | `yurt dışında yaşıyor.findeks alınmadı` (1) |
    | eTic·DBMob | 99.1% | 4780 | `***@***` (3008); `[8 hane]` (1345); `[9 hane]` (339); `[7 hane]` (147); `31764` (1); `906940` (1); `848508` (1); `995361` (1) |
    | Ürt·Elitra | 0.1% | 1 | `1` (1) |

??? abstract "DigerBilgilerII"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 1 | `2` (1) |

??? abstract "GRUBU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 1 | `3` (1) |

??? abstract "EArsivMail"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.4% | 113 | `***@***` (108); `fa***` (1); `as***` (1); `il***` (1); `1***` (1); `.***` (1) |
    | Mezb·V3 | 0.2% | 1 | `***@***` (1) |
    | Topt·V8 | 0.1% | 1 | `***@***` (1) |
    | eTic·Adım | 1.7% | 8 | `EP***` (3); `N1***` (3); `TR***` (2); `et***` (1); `ID***` (1); `PA***` (1); `HE***` (1); `HE*** E.***` (1) |
    | eTic·DBMob | 0.0% | 2 | `***@***` (2) |
    | Ürt·Elitra | 8.9% | 154 | `***@***` (154); `FA*** İS***` (1); `in*** sa***` (1) |

??? abstract "EFaturaPK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.9% | 969 | `***@***` (958); `cagdaskafkasli38@.com` (1); `balunismail.gmail.com` (1); `suhedasarikaya5838gmail.com` (1); `colakmuhammed38gmail.com` (1); `omertezcan15icloud.com` (1); `batuhannazlidurak@gmailçcom` (1); `sedanurerturalgmail.com` (1) |
    | Sip·V1 | 0.0% | 1 | `[11 hane]` (1) |
    | Topt·V8 | 0.5% | 4 | `***@***` (4) |
    | eTic·DBMob | 99.1% | 4840 | `***@***` (4846) |
    | Ürt·Elitra | 8.5% | 107 | `urn:mail:***@***` (69); `***@***` (42); `eftrgndr.Uyumsoft.SystemUserAlias` (36); `defaultpk` (2); `urn:mail:defaultpk@adranos` (1) |
    | Ürt·Brango | 9.6% | 62 | `urn:mail:***@***` (70); `eftrgndr.Uyumsoft.SystemUserAlias` (51) |

??? abstract "SiparisMail"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 1 | `***@***` (1) |

??? abstract "KapiNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 0.2% | 1 | `ök***` (1) |
    | Topt·V8 | 1.2% | 9 | `31***` (2); `6***` (2); `4***` (1); `27***` (1); `21***` (1); `17***` (1); `1***` (1); `3/***` (1) |
    | eTic·Adım | 1.3% | 10 | `67***` (1); `3***` (1); `42***` (1); `24***` (1); `7***` (1); `16***` (1); `6***` (1); `1/***` (1) |
    | Ürt·Elitra | 0.2% | 3 | `46***` (1); `84***` (1); `16***` (1) |
    | Ürt·Zelmira | 0.2% | 1 | `19***` (1) |
    | Ürt·Brango | 0.1% | 1 | `29***` (1) |

??? abstract "BinaNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.7% | 6 | `1***` (1); `L***` (1); `46***` (1); `62***` (1); `2***` (1); `3/***` (1) |
    | eTic·Adım | 0.4% | 3 | `11***` (1); `2***` (1); `18***` (1) |
    | Ürt·Zelmira | 0.2% | 1 | `A***` (1) |

??? abstract "VadeSonrakiAy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 0.2% | 1 | `1` (1) |
    | Topt·V8 | 0.8% | 1 | `1` (7) |
    | Ürt·Elitra | 8.1% | 1 | `1` (142) |

??? abstract "BAKIYEBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.5% | 130 | `0.02` (9); `0.49` (6); `0.1` (5); `0.05` (5); `0.16` (4); `0.99` (4); `0.09` (4); `0.11` (4) |
    | Rest·Altın | 30.3% | 23 | `1800` (1); `1730` (1); `2310` (1); `600` (1); `4570` (1); `900` (1); `4390` (1); `33135` (1) |
    | Sip·V1 | 0.4% | 14 | `3615.7` (1); `33` (1); `111` (1); `2412` (1); `300` (1); `10156.2` (1); `3115.2` (1); `1200` (1) |
    | Mezb·V3 | 1.0% | 3 | `1.18` (2); `2` (1); `2410` (1) |
    | Topt·V8 | 12.4% | 99 | `0.2` (3); `1` (2); `2` (2); `655.18` (1); `0.95` (1); `47698.2` (1); `566797.5` (1); `13927.17` (1) |
    | eTic·Adım | 18.3% | 133 | `20000` (3); `2000` (2); `6000` (2); `400` (2); `4920` (2); `5000` (2); `415` (2); `150000` (1) |
    | eTic·DBMob | 0.1% | 23 | `231.2` (1); `4600` (1); `22` (1); `700` (1); `300` (1); `189` (1); `1400` (1); `855` (1) |
    | Ürt·Elitra | 18.6% | 305 | `13` (4); `2` (4); `400` (3); `50` (3); `1` (3); `3` (3); `12.33` (2); `2000` (2) |
    | Ürt·Zelmira | 20.0% | 85 | `8075` (1); `208350` (1); `13265` (1); `40525` (1); `3336` (1); `11640.76` (1); `16950` (1); `7257.5` (1) |
    | Ürt·Brango | 16.6% | 190 | `30` (7); `25` (3); `10` (3); `1` (3); `2` (3); `500` (2); `5` (2); `53.33` (2) |

??? abstract "BAKIYEALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 141 | `0.02` (15); `0.1` (9); `0.03` (5); `0.4` (5); `0.15` (4); `0.99` (4); `0.25` (3); `1000` (3) |
    | Rest·Altın | 1.3% | 1 | `550` (1) |
    | Sip·V1 | 0.1% | 4 | `3470.5` (1); `120` (1); `1000` (1); `1212` (1) |
    | Rest·V2 | 50.0% | 1 | `70465` (1) |
    | Mezb·V3 | 3.3% | 12 | `1` (2); `1000000` (2); `350000` (1); `500000` (1); `250000` (1); `119600` (1); `99970` (1); `250001` (1) |
    | Topt·V8 | 7.2% | 60 | `324` (1); `41464.61` (1); `10560` (1); `2618.82` (1); `26880` (1); `2000` (1); `722` (1); `9.3` (1) |
    | eTic·Adım | 16.4% | 125 | `5000` (2); `659.26` (1); `6230` (1); `75550.02` (1); `22108.05` (1); `136198.98` (1); `3270` (1); `1690.75` (1) |
    | eTic·DBMob | 0.1% | 23 | `249` (2); `23919.98` (1); `1188.5` (1); `500` (1); `2480.01` (1); `29.5` (1); `130539.76` (1); `6489.93` (1) |
    | Ürt·Elitra | 15.8% | 264 | `500` (3); `200` (3); `1` (3); `28500` (2); `0.33` (2); `0.02` (2); `15` (2); `0.1` (2) |
    | Ürt·Zelmira | 13.4% | 56 | `3000` (2); `5000` (1); `50000` (1); `167714` (1); `8` (1); `7181.25` (1); `21050` (1); `3672` (1) |
    | Ürt·Brango | 11.4% | 138 | `30000` (3); `2.5` (2); `0.5` (2); `25` (2); `136320` (1); `3818500` (1); `50000` (1); `311000` (1) |

??? abstract "Aktarim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 13.7% | 1 | `1` (241) |
    | Ürt·Brango | 6.4% | 1 | `1` (81) |

??? abstract "PostaKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 6 | `38***` (5); `34***` (2); `51***` (1); `01***` (1) |
    | Sip·V1 | 0.1% | 1 | `38***` (3) |
    | Mezb·V3 | 0.2% | 1 | `mk***` (1) |
    | Topt·V8 | 0.5% | 4 | `38***` (2); `34***` (1); `AZ***` (1) |
    | eTic·Adım | 6.6% | 9 | `38***` (50); `06***` (1) |
    | Ürt·Elitra | 4.3% | 53 | `38***` (21); `34***` (9); `16***` (7); `01***` (6); `06***` (4); `50***` (2); `51***` (2); `42***` (2) |
    | Ürt·Zelmira | 0.7% | 2 | `38***` (3) |
    | Ürt·Brango | 0.2% | 3 | `11***` (1); `08***` (1); `38***` (1) |

??? abstract "WebUyelikBitis"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 1 | min `2023-11-29T00:00:00` · max `2023-11-29T00:00:00` |

??? abstract "RiskIstisnasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.2% | 1 | `1` (6) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 165.318 | 2026-10-20 07:36:22 |
| Rest·Altın | restoran | 76 | 2026-11-04 17:03:33 |
| Sip·V1 | siparis | 3.355 | 2026-10-13 12:29:09 |
| Rest·V2 | restoran | 2 | 2026-10-13 12:30:02 |
| Mezb·V3 | mezbaha | 421 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 833 | 2026-10-13 12:32:40 |
| eTic·Adım | eticaret | 770 | 2026-10-17 12:38:27 |
| eTic·DBMob | eticaret | 58.334 | 2026-08-24 14:52:25 |
| Ürt·Elitra | uretim | 1.755 | 2026-09-22 10:06:59 |
| Ürt·Zelmira | uretim | 426 | 2026-03-30 09:30:36 |
| Ürt·Brango | uretim | 1.256 | 2026-11-11 10:37:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CARIKART.md`</small>
