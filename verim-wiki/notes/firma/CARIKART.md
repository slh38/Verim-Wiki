---
ozet: Cari hesap kartı (müşteri, tedarikçi, personel, masraf carisi) — kimlik/vergi/iletişim bilgileri, fiyat ve cari grubu, risk limiti ve trigger'larla tutulan borç/alacak bakiyesi.
durum: taslak
kolonlar:
  CariKart_ID:
    genel: Birincil anahtar (identity).
  HESAPKODU:
    genel: Cari kodu. Belgelere (FATURA.HESAPKODU, FATURADT.CARIKODU…) kopyalanır; değişince SP$CariKoduVeyaAdiDegistir ile eşitlenmeli.
    sektor:
      eticaret: "'PR' + 14 hane (pazar yeri müşterisi), 'TRENDYOL00001' gibi kanal carileri."
      restoran: "'00001' = perakende müşteri."
  HESAPADI:
    genel: Cari ünvanı / adı soyadı (kopyalanır).
  IslemKodu:
    genel: "Cari türü (VerimSQL.ISLEMKODU): CRK_Perakende, CRK_Alici, CRK_Satici, CRK_AliciSatici, CRK_Personel, CRK_Masraf, CRK_Ortak, CRK_Ozel."
  CARITURU:
    genel: "Cari türünün metin karşılığı ('Perakende', 'Alıcı/Satıcı'…; bazı kayıtlarda kod: 'CRK_Alici')."
  DurumKodu:
    genel: "'Aktif' / 'Pasif'."
  OZELKOD:
    genel: Metin özel kod.
    sektor:
      eticaret: "'GERAPOS' — kartı GeraPOS açmış."
      restoran: "'GERAPOS'."
      siparis: "**Sevk bölgesi** (DOGUSEVK, BATISEVK, firma adı)."
  OZELKOD2:
    genel: Metin özel kod 2.
    sektor:
      siparis: "**Rota/bölge kodu** (MIH01, PAZ015…) — %72 dolu."
  CariGrubu_FID:
    genel: "Cari grubu → OZELLIST (TURU='CariKart_CariGrubu_FID'). Fiyat çözümlemesinde cari grubuna özel fiyat/indirim için kullanılır."
  OzelKod1_FID:
    genel: Özel kod 1 → OZELLIST.
  OzelKod2_FID:
    genel: Özel kod 2 → OZELLIST.
  OzelKod3_FID:
    genel: Özel kod 3 → OZELLIST.
  OZelKod4_FID:
    genel: Özel kod 4 → OZELLIST.
  FiyatGrubu_FID:
    genel: Carinin varsayılan satış fiyat listesi → FIYATGRUBU. FN$FiyatGetir'de fiyat grubu verilmezse bu kullanılır.
  FiyatGrubu2_FID:
    genel: İkinci fiyat grubu (alış fiyatı listesi olarak).
  Plasiyer_FID:
    genel: Carinin satış temsilcisi → PLASIYER.
  ILGILIA:
    genel: İlgili kişi adı.
  ILGILIB:
    genel: İkinci ilgili kişi.
  ADRES:
    genel: Adres (kısa; ayrıntılı adresler ADRES tablosunda).
  IL:
    genel: İl (serbest metin; büyük/küçük harf tutarsız).
  ILCE:
    genel: İlçe.
  ULKESI:
    genel: Ülke.
  PostaKodu:
    genel: Posta kodu.
  KapiNo:
    genel: Kapı no (e-fatura adres şeması için).
  BinaNo:
    genel: Bina no.
  VDAIRESI:
    genel: Vergi dairesi ('TC' = bireysel).
  VNO:
    genel: Vergi no (10 hane) ya da TC kimlik no (11 hane).
  TCNo:
    genel: TC kimlik no (ayrı alan).
    sektor:
      eticaret: Bireysel pazar yeri müşterilerinde %52 dolu.
  KamuVergiNo:
    genel: Kamu kurumu vergi no.
  TELEFON_1:
    genel: Telefon 1.
  TELEFON_2:
    genel: Telefon 2.
  CEP:
    genel: Cep telefonu.
  CEP2:
    genel: Cep 2.
  FAXNO:
    genel: Faks.
  MAIL:
    genel: E-posta.
  EArsivMail:
    genel: e-Arşiv faturanın gönderileceği e-posta.
  EFaturaPK:
    genel: e-Fatura posta kutusu etiketi (GİB alias). E-ticarette e-posta benzeri değerler görülüyor (veri kalitesi).
  SiparisMail:
    genel: Sipariş bildirim e-postası.
  FTRUNVANI:
    genel: Faturada görünecek ünvan (HESAPADI'dan farklıysa).
  FTRADRESI:
    genel: Fatura adresi (farklıysa).
  VADEGUNU:
    genel: Vade gün sayısı — GeraPOS web satışında VADESI = tarih + VADEGUNU.
  VadeUygula:
    genel: Vade farkı uygulanır.
  VadeFarkiOrani:
    genel: Vade farkı oranı.
  VadeSonrakiAy:
    genel: Vade bir sonraki aydan başlar.
  RISKLIMITI:
    genel: Kredi/risk limiti. Risk toplamı View_CariRiskToplamlari'nda.
  RiskIstisnasi:
    genel: Risk kontrolünden muaf.
  KaraListe:
    genel: Kara listede.
  BORC:
    genel: "**Cari dövizi cinsinden toplam borç.** Fatura/kasa/banka/dekont/çek trigger'ları artımlı tutar."
  ALACAK:
    genel: Cari dövizi cinsinden toplam alacak (trigger'larla).
  TLBORC:
    genel: TL toplam borç (trigger'larla).
  TLALACAK:
    genel: TL toplam alacak (trigger'larla).
  KREDIBORC:
    genel: Kredi kartı/taksit borcu.
  KREDIALACAK:
    genel: Kredi kartı/taksit alacağı.
  BAKIYEBORC:
    genel: "HESAPLANAN: BORC − ALACAK (> 0.01 ise)."
  BAKIYEALACAK:
    genel: "HESAPLANAN: ALACAK − BORC (> 0.01 ise)."
  TLBAKIYEBORC:
    genel: HESAPLANAN TL borç bakiyesi.
  TLBAKIYEALACAK:
    genel: HESAPLANAN TL alacak bakiyesi.
  KREDIBAKIYEBORC:
    genel: HESAPLANAN kredi borç bakiyesi.
  KREDIBAKIYEALACAK:
    genel: HESAPLANAN kredi alacak bakiyesi.
  SONISLEMTRH:
    genel: Son fatura tarihi (fatura trigger'ları günceller).
  CARIDOVIZI:
    genel: Carinin hesap dövizi (TL, $, €, £).
  MUHKODUALICI:
    genel: Muhasebe alıcı hesap kodu (120…).
  MUHKODUSATICI:
    genel: Muhasebe satıcı hesap kodu (320…).
  MUHASEBEKODU:
    genel: Muhasebe hesap kodu.
  HesapPlani_FID:
    genel: Hesap planı → HESAPPLANI.
  WebCarisi:
    genel: B2B/web sitesi carisi. 1 ise carinin fiyatları değişince __AKTARIM'a 'proticaret' işi düşer.
  WebCariKart_ID:
    genel: Web sitesindeki müşteri ID'si.
  WebCariKodu:
    genel: Web müşteri kodu.
  WebPass:
    genel: Web/B2B giriş parolası — profil sırasında okunmadı; API'de asla döndürülmemeli.
  WebUyelikBitis:
    genel: Web üyelik bitiş tarihi.
  MobilCari:
    genel: Mobil uygulamada (sipariş/plasiyer) görünür.
  MobilOnay:
    genel: Mobilden açılan kartın onay durumu.
  CiltNo:
    genel: "**Anlamı bilinmiyor** (proje sahibi de bilmiyor). Adı nüfus cilt no'yu çağrıştırıyor ama değerler küçük sabit sayılar ('2', '3', '4') — muhtemelen başka amaçla kullanılan bir sayaç/tip alanı. Güncel veri karşılaştırmasıyla çıkarılacak; API'de şimdilik kullanılmamalı."
  BabaAdi:
    genel: Baba adı (bireysel/müstahsil).
  DogumYeri:
    genel: Doğum yeri.
  DogumTarihi:
    genel: Doğum tarihi.
  DigerBilgilerI:
    genel: Diğer bilgiler 1.
  DigerBilgilerII:
    genel: Diğer bilgiler 2.
  NOTLAR:
    genel: Serbest not.
  SATICIADI:
    genel: Satıcı adı (eski).
  GorusmeTarihi:
    genel: Son görüşme tarihi (CARIGORUSME).
  Kargo_FID:
    genel: Tercih edilen kargo firması.
  MerkezCariKart_FID:
    genel: Merkez/ana cari (şube carileri için) → CARIKART.
  TaksitSayisi:
    genel: Varsayılan taksit sayısı.
  OdemeAraligi:
    genel: Ödeme aralığı (gün).
  UtsFirmaKodu:
    genel: ÜTS firma kodu.
  Konum:
    genel: Konum (enlem/boylam) — rota/plasiyer.
  Upt_Flg:
    genel: Aktarım bayrağı.
  Aktarim:
    genel: Aktarıldı biti.
sorular:
  - "[veri karşılaştırması] CiltNo: iki yedek arasında değeri değişen carilerde hangi işlem yapılmış?"
  - Sipariş firmasında OZELKOD (DOGUSEVK/BATISEVK) ve OZELKOD2 (MIH01…) gerçekten sevk bölgesi/rota mı?
kaynaklar:
  - TGR_CARIKART_After_Update / TGR_CARIKART_After_Delete
  - TGR_FATURA_After_Insert/Update/Delete (bakiye)
  - FN$FiyatGetir (FiyatGrubu_FID, CariGrubu_FID)
  - Hesaplanan kolon tanımları
---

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
