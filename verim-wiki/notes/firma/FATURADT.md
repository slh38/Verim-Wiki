---
ozet: Fatura VE irsaliye satırları (stok hareket satırları) — Verim'deki alış/satış stok hareketlerinin ana tablosu.
durum: taslak
kolonlar:
  FaturaDT_ID:
    genel: Birincil anahtar (identity).
  FaturaDT_FID:
    genel: Üst satır (alt satır/takım bileşeni ise). Kullanılmıyor.
  Fatura_FID:
    genel: Bağlı fatura → FATURA. NULL ise satır sadece irsaliyeye aittir (faturalanmamış irsaliye satırı).
  Irsaliye_FID:
    genel: Bağlı irsaliye → IRSALIYE. Fatura satırında da doludur; TGR_FaturaDT_After_Insert faturanın otomatik irsaliyesini oluşturup buraya yazar.
  IS_IRSALIYEDEN:
    genel: "1 = satır önce irsaliye olarak girilmiş, sonra faturaya bağlanmış. Fatura silinince bu satırlar SİLİNMEZ, faturadan ayrılıp tekrar irsaliye satırı olur (ISLEMKODU FT_* → IR_*)."
  StokKart_FID:
    genel: Stok kartı → STOKKART. TURU='Hizmet'/'Masraf'/'Iskonto' satırlarında farklı kart tiplerine bakabilir.
  CariKart_FID:
    genel: Cari → CARIKART (başlıktaki cari ile aynı; denormalize).
  SiparisDT_FID:
    genel: Siparişten aktarılan satırın sipariş satırı → SIPARISDT. Değişince sipariş durumu (SP$SiparisDurumuAyarla_SiparisSatirinaGore) yeniden hesaplanır.
    sektor:
      eticaret: Pazar yeri siparişinden faturalanan satırlarda dolu (%54).
  SiparisDT_FID2:
    genel: İkinci sipariş satırı bağlantısı (tedarik siparişi). SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore tetikler.
  FFFaturaDT_FID:
    genel: Fiyat farkı faturasının bağlandığı asıl fatura satırı.
  IndMasHiz_FID:
    genel: İndirim/Masraf/Hizmet kartı → INDMASHIZ (TURU Stok değilse). Trigger INDMASHIZ.BORC/ALACAK'ı günceller.
  FasonDT_FID:
    genel: Fason satırı → FASONDT.
  Depolar_FID:
    genel: Depo → DEPOLAR.
  Depolar_FID2:
    genel: Karşı depo (transfer). Kullanılmıyor.
  Seriler_FID:
    genel: Seri numarası → SERILER.
  TMP_Serino:
    genel: Geçici sıra numarası; masaüstü kayıt anında negatif sayaç yazar. Anlamsız kabul edilebilir.
  ISLEMTARIHI:
    genel: Satır tarihi (fatura tarihi).
  DONEM:
    genel: Ay adı.
  TURU:
    genel: "Satır türü: 'Stok', 'Hizmet', 'Masraf', 'Iskonto'."
  CARIKODU:
    genel: Cari hesap kodu (kopya).
  CARIADI:
    genel: Cari ünvanı (kopya).
  ACIKLAMA:
    genel: Satır açıklaması = stok adı (fatura üzerinde görünen ürün adı).
    sektor:
      restoran: Ürün adı; GeraPOS'ta seçilen fatura şablonu (opsiyon) varsa 'Ürün - opsiyon1- opsiyon2' biçiminde birleştirilir. İadeler 'Küçük Su (İADE)' gibi.
      mezbaha: Hayvan türü (KUZU, DANA, İNEK, DÜVE…) ya da işlem (KESİM BEDELİ, SAKATAT ALIMI).
  GIRENMIKTAR:
    genel: Stoğa giren miktar (ana birim = MIKTARI × REFCARP). Alış, satış iadesi.
  CIKANMIKTAR:
    genel: Stoktan çıkan miktar (ana birim). Satış, alış iadesi.
  MIKTARI:
    genel: Belgedeki birim (BIRIMI) cinsinden miktar.
  BIRIMI:
    genel: Satır birimi (Adet, Kg, Mt, Koli…).
  REFBIRIMI:
    genel: Stoğun ana (referans) birimi.
  REFCARP:
    genel: BIRIMI → REFBIRIMI çarpanı.
  BIRIMFIYAT:
    genel: Birim fiyat (KdvDurumKodu'na göre KDV dahil/hariç).
  ANABIRIMFIYAT:
    genel: Ana birim cinsinden birim fiyat (BIRIMFIYAT / REFCARP).
  DVZBIRIMFIYAT:
    genel: Döviz birim fiyatı.
  PARABIRIMI:
    genel: Satır para birimi.
  STOKDOVIZI:
    genel: Stoğun döviz cinsi.
  STOKDOVIZEDERI:
    genel: Satırın stok dövizi cinsinden toplam değeri. INDMASHIZ bakiyesine bu yazılır.
  TOPLAM:
    genel: Satır brüt tutarı.
  KDVSIZTOPLAM:
    genel: "KDV hariç satır toplamı, iskonto ÖNCESİ, belge dövizinde. TL ve iskonto sonrası tutar için SatirEderiTL kullanın (TL faturada SatirEderiTL = KDVSIZTOPLAM − INDTL; Verim_21 satış satırlarının %97'sinde birebir, dövizli müşterilerde farklı)."
  SATIRTUTARI:
    genel: İskontolar düşülmüş KDV hariç satır tutarı.
  SatirEderiTL:
    genel: "Satırın TL değeri (KDV hariç, iskonto sonrası). Satış raporunun tutar kolonu. Bir faturanın satırlarındaki toplamı FATURA.ARATOPLAM'a eşit (Verim_21: 73.386 satış faturasının 72.561'inde; kalan 825'te toplam 11.662 TL fark, 483'ü kuruş yuvarlaması). Satış satırlarında hemen hep dolu (7 müşteride boş olan 1 satır)."
  SatirBirimEderiTL:
    genel: Birim TL değer.
  KDV:
    genel: KDV oranı (%).
  KDVTL:
    genel: KDV tutarı (TL).
  KdvEderiTL:
    genel: KDV tutarı (TL) — yeni alan, KDVTL ile aynı.
  IND:
    genel: Satır iskonto oranı (%). 100 = ikram/tam iskonto.
    sektor:
      restoran: 100 = ikram.
  INDTL:
    genel: Satır iskonto tutarı.
  IND2:
    genel: 2. kademe iskonto (%).
  IND3:
    genel: 3. kademe iskonto (%).
  IND4:
    genel: 4. kademe iskonto (%).
  IND5:
    genel: 5. kademe iskonto (%). DİKKAT — bazı kurulumlarda UPDATE ile değiştirilemez (bkz. TGR_FaturaDT_InsteadOf_Update).
  ALTIND:
    genel: Dip iskontodan satıra dağıtılan pay.
  MASRAF:
    genel: Satıra dağıtılan masraf.
  BIRIMMALIYET:
    genel: Birim maliyet (satış anındaki STOKKART.ORTMALIYET).
  TOPLAMMALIYET:
    genel: Satır maliyeti.
  DVZBIRIMMALIYETI:
    genel: Döviz birim maliyet.
  DVZTOPLAMMALIYET:
    genel: Döviz toplam maliyet. Alış/müstahsilde STOKKART.DovizToplamMaliyet'e eklenir.
  SATIRKARI:
    genel: "Satır kârı (satır tutarı − maliyet). Alış iadesinde program maliyeti 0, kârı satır tutarının tamamı yazar; satış iadesinde NULL (iadefatura-1)."
  SATIRKARORANI:
    genel: Kâr oranı (%).
  KarDurum:
    genel: "Kâr hesap durumu (-1, -2: maliyet bulunamadı vb.)."
  OncekiAlis:
    genel: Önceki alış fiyatı (karşılaştırma için).
  FATURANO:
    genel: Fatura no (kopya).
  IRSALIYENO:
    genel: İrsaliye no (kopya). DİKKAT — bazı kurulumlarda UPDATE ile değiştirilemez.
    sektor:
      mezbaha: "Müstahsil satırında irsaliye no değil, ön listedeki **hayvan sahibinin TC kimlik no**'su (__Hayvan_Onliste_HayvanFaturaDetayYaz, SIPARISDT.EKALAN2'den). Kişisel veri; API'de irsaliye no olarak kullanılmamalı."
  IRSALIYETARIHI:
    genel: İrsaliye tarihi.
  SEVKTARIHI:
    genel: Sevk tarihi.
  KODU:
    genel: Stok kodu (STOKKART.STOKKODU kopyası).
  BARKOD:
    genel: Satılan barkod.
    sektor:
      eticaret: Pazar yeri barkodu (Trendyol TYB… ya da EAN-13).
  SATIR:
    genel: "Satır sıra metni ('0-00001')."
  IR_SATIR:
    genel: İrsaliyedeki satır sırası.
  OZELKOD:
    genel: Serbest satır özel kodu.
    sektor:
      eticaret: Pazar yeri kısa kodu (TRD, HB, TCMX…).
      mezbaha: "Müstahsil satırında kesim tartımını kaydeden kullanıcının ID'si (GeraPOSWeb KarkasiFaturayaYazSirali)."
  OZELKOD2:
    genel: İkinci satır özel kodu.
    sektor:
      restoran: GeraPOS'ta LOKASYON değerinin '_' sonrası kısmı.
  OZELKOD3:
    genel: Üçüncü satır özel kodu — satışı yapan kişi.
    sektor:
      restoran: "**Garson/plasiyer kısa adı** (PLASIYER.KISAADI). %90 dolu."
      eticaret: Hızlı satışta satıcı/müşteri adı.
      siparis: Plasiyer adı.
      mezbaha: "Müstahsil satırında **kesim sırası**. Büyükbaşta günlük sıra no ('1','2'…; GeraPOSWeb KarkasiFaturayaYazSirali, aynı tarihli 'B' satırlarının en büyüğü + 1). Küçükbaşta 'sıra-içsıra' ('3-1'; __Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle); GeraPOSWeb '-' içerenleri aynı faturanın bir kesim grubu sayar."
  OzelKod_FID:
    genel: Özel kod → OZELLIST.
  OzelKod2_FID:
    genel: Özel kod 2 → OZELLIST.
  OzelKod3_FID:
    genel: Özel kod 3 → OZELLIST.
    sektor:
      restoran: OZELKOD3'ün (garson) OZELLIST karşılığı, %99 dolu.
  EKACIKLAMA:
    genel: Ek açıklama (60).
    sektor:
      eticaret: "Varyant bilgisi ('Beden - 4yaş')."
      restoran: "İade nedeni/işlemi ('Iade - İmha Et -')."
      mezbaha: "Müstahsil satırında **hayvan türü kodu**: 'B' = büyükbaş (GeraPOSWeb KarkasiFaturayaYazSirali 'B' ile filtreler; __Hayvan_Onliste_HayvanSiparisDetayYaz @hayvanTuru). Diğer satırlarda serbest not ('ödeme alındı')."
  EKALAN:
    genel: Ek alan (eski).
  EKALAN1:
    genel: Ek alan 1.
    sektor:
      eticaret: Pazar yeri sipariş/paket numarası (10 hane) ya da seri aralığı.
      restoran: GeraPOS hep '1' yazar (anlamsız sabit).
      mezbaha: "Müstahsil satırında hayvan sahibinin adı (__Hayvan_Onliste_HayvanSiparisDetayYaz @hayvanSahibi; ön listeden kopyalanır). Kişisel veri."
  EKALAN2:
    genel: Ek alan 2.
    sektor:
      eticaret: Pazar yeri satır/ürün kodu (HBV…, mağaza SKU).
      restoran: "**Satır işlemi: 'Iade' veya 'Ikram'.**"
      mezbaha: "'Kesim Bitti' = hayvanın kesimi tamamlandı (__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle). GeraPOSWeb kesilmemiş hayvan listesini bununla süzer."
  EKFIYAT1:
    genel: Ek fiyat 1 (kullanılmıyor).
  EKFIYAT2:
    genel: Ek fiyat 2 (kullanılmıyor).
  LOKASYON:
    genel: Depo içi lokasyon (raf/göz).
    sektor:
      restoran: "'İmha Et' — iade edilen ürünün imha lokasyonu."
      mezbaha: Hayvan/parti lokasyon kodu (ör. WBKN…, OBBKK…). Müstahsil satırı silinince bu lokasyona ait STOKFISI/LOKASYON da silinir (__J_FATURADT_DELETE).
  KARSILOKASYON:
    genel: Karşı lokasyon (transfer).
  ISLEMKODU:
    genel: "İşlem kodu: FT_* (fatura satırı) ya da IR_* (irsaliye satırı). Konsinye/emanet: IR_KonsinyeGiris, IR_KonsinyeCikis, IR_EmanetGiris, IR_EmanetCikis."
  ISLEMTIPI:
    genel: İşlem açıklaması (sadece GeraPOS web yazar; masaüstü boş bırakır).
  GC_Tipi:
    genel: 1 = giriş, 2 = çıkış.
  TOTALSTOK:
    genel: Satır anındaki toplam stok / miktar.
  TEVKIFAT:
    genel: Satırda tevkifat var mı. DİKKAT — bazı kurulumlarda UPDATE ile değiştirilemez.
  TEVKIFAT_KDVSI:
    genel: Tevkif edilen KDV.
  TevkifatYuzde:
    genel: Tevkifat yüzdesi.
  TevkifatEderiTL:
    genel: Tevkifat TL tutarı.
  OTV:
    genel: ÖTV oranı.
  OTVTUTARI:
    genel: ÖTV tutarı.
  EkVergiler:
    genel: Ek vergiler.
  MatrahEkVergi:
    genel: Ek vergi matrahı.
  TakimUrun:
    genel: Satır bir takım (set) ürün mü. Siliminde bağlı STOKFISI de silinir.
  TakimiBozma:
    genel: Takım bozulmadan mı satıldı.
  SEVIYE:
    genel: Takım/reçete seviyesi.
  HazirMiktar:
    genel: Hazırlanmış (toplanmış) miktar.
    sektor:
      restoran: Mutfakta hazırlanan adet.
  BekleyenMiktar:
    genel: Bekleyen (hazırlanmamış) miktar.
  URETICIKODU:
    genel: Üretici kodu; GeraPOS'ta '1' = satır güncelleme işareti.
    sektor:
      mezbaha: "Müstahsil satırında 'Analiz Takip' = hayvan 36 aylık (1080 gün) veya daha yaşlı (__Hayvan_Onliste_HayvanSiparisDetayYaz, doğum tarihine göre). GeraPOSWeb bu alanı 'Inisiyatif' adıyla okur."
  Miktar2:
    genel: İkinci miktar.
    sektor:
      mezbaha: "Müstahsil satırında dara/kanca ağırlığı (GeraPOSWeb KarkasiFaturayaYazSirali 'dara'; __Hayvan_Faturadt_stokfisiDtCikis_Guncelle @kAgirlik 'kanca')."
  Miktar3:
    genel: Üçüncü miktar.
    sektor:
      mezbaha: "Müstahsil satırında **ilk ölçüm** (kancalı tartım; GeraPOSWeb KarkasiFaturayaYazSirali 'ilkOlcum'). MIKTARI/GIRENMIKTAR karkas kg'ına güncellenir."
  Miktar4:
    genel: Dördüncü miktar.
    sektor:
      mezbaha: "Müstahsil satırında **canlı ağırlık** (kg; GeraPOSWeb KarkasiFaturayaYazSirali 'canliKg')."
  KRS_KONSINYE:
    genel: Konsinye satırının karşılanan miktarı.
  KonsinyeFaturaDT_FID:
    genel: Konsinye/emanet çıkışı satırının bağlandığı asıl satır → FATURADT (kendine referans).
  Kalite:
    genel: Kalite puanı (emanet girişlerinde ağırlıklı ortalama STOKKART.Kalite'ye yazılır).
  SECIM:
    genel: Ekran seçim işareti.
  Upt_Flg:
    genel: Aktarım bayrağı.
  InsertTriggerProcCalisti:
    genel: "2 = insert trigger'ı irsaliye bağlantısını yaptı."
  DeleteDateTime:
    genel: Ad yanıltıcı — satır kayıt/işlem zamanı damgası olarak dolu görünür (doğrulanacak).
  KimlikTmp:
    genel: Geçici kimlik (negatif). Kayıt sırasında satır eşleştirme için.
  FaturaDT_UUID:
    genel: Satırın iç benzersiz kimliği (NEWID).
  Fatura_UUID:
    genel: Bağlı faturanın Fatura_UUID'si.
  Irsaliye_UUID:
    genel: Bağlı irsaliyenin UUID'si.
  MFMiktari:
    genel: Mal fazlası miktarı.
  MFIndOrani:
    genel: Mal fazlası indirim oranı.
  MFIndirim:
    genel: Mal fazlası indirim tutarı.
  Depozito:
    genel: Depozitolu ürün işareti.
  DigerDoviz:
    genel: İkinci döviz cinsi.
  DigerDovizFiyat:
    genel: İkinci döviz fiyatı.
  KdvFarki:
    genel: KDV yuvarlama farkı.
  FiyatBagla_FID:
    genel: Fiyat bağlantısı → FIYATBAGLA.
  FiyatBaglaDT_FID:
    genel: Fiyat bağlantısı satırı → FIYATBAGLADT.
  EkMaliyet:
    genel: Ek maliyet.
  SATICIPRIMORANI:
    genel: Satıcı prim oranı.
  SATICIPRIMI:
    genel: Satıcı prim tutarı.
  KALAN:
    genel: Kalan miktar (kullanılmıyor).
  KALANTUTAR:
    genel: Kalan tutar.
  FFTUTARI:
    genel: Fiyat farkı tutarı.
  BAGLIMASRAF:
    genel: Bağlı masraf.
sorular:
  - Mezbahada LOKASYON (WBKN…, OBBKK…) ve Miktar3 tam olarak neyi tutuyor? (küpe no / parti / karkas ağırlığı?)
  - DeleteDateTime kolonunu hangi uygulama dolduruyor ve anlamı ne?
  - e-Ticarette EKALAN1 ve EKALAN2 hangi pazar yeri alanlarına karşılık geliyor?
kaynaklar:
  - "API doğrulaması 2026-11-19: SatirEderiTL ↔ FATURA.ARATOPLAM ve KDVSIZTOPLAM − INDTL karşılaştırması (docs/api/stok.md §3)"
  - TGR_FaturaDT_After_Insert / After_Update / After_Delete / InsteadOf_Delete / InsteadOf_Update
  - __FaturaWebIslemleri, __FaturaIslemleri, __J_FATURADT_DELETE
  - Profil verisi (6 firma DB)
  - "GeraPOSWeb HayvanTumIslemlerRepository (KarkasiFaturayaYazSirali, KesilmemisHayvanGetir): mezbaha müstahsil satırı kolonları"
---

## Ne işe yarar

`FATURADT` adı yanıltıcıdır: hem **fatura satırlarını** hem **irsaliye satırlarını** tutar. Bir satır:

- Sadece irsaliyeye bağlı (`Irsaliye_FID` dolu, `Fatura_FID` NULL, `ISLEMKODU` IR_*),
- İrsaliyeden faturaya bağlanmış (`IS_IRSALIYEDEN = 1`, ikisi de dolu),
- Doğrudan faturadan girilmiş olabilir (`IS_IRSALIYEDEN = 0`; trigger otomatik irsaliye açıp `Irsaliye_FID`'yi doldurur).

Stok miktarları (`STOKKART.GIREN/CIKAN`), konsinye/emanet bakiyeleri, son alış/satış fiyatları ve INDMASHIZ bakiyesi bu tablonun trigger'larıyla güncellenir. Stok hareket raporlarının (`View_STOKHAREKETLERI`, `FN$StokHareketleri`) ana kaynağı FATURADT + STOKFISIDT'dir.

## Yazarken tetiklenen yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_FaturaDT_After_Insert` | Faturanın irsaliyesi yoksa **IRSALIYE oluşturur** (numara SP$GetLastSeriNo ile), satırı ona bağlar; STOKKART GIREN/CIKAN/AlisMiktari/DovizToplamMaliyet/konsinye/kalite günceller; INDMASHIZ bakiyesi |
| UPDATE | `TGR_FaturaDT_InsteadOf_Update` (Altın, V1, V2, V8) | UPDATE'i satır satır, **sabit bir kolon listesiyle** yeniden yazar — listede olmayan kolonlar sessizce güncellenmez |
| UPDATE | `TGR_FaturaDT_After_Update` | Sipariş durumunu yeniden hesaplar; IRSALIYE.Fatura_FID/DRM eşitler; stok veya miktar değiştiyse STOKKART farkını uygular, son satış/alış fiyatını günceller; ALTSTOK'u eşitler; konsinye karşılamalarını düzeltir |
| UPDATE | `FaturaDTAfterUpdate` | Stok veya sipariş satırı değiştiyse DEGISENSATIR'a yazar (toplu stok yeniden hesaplama kuyruğu) |
| DELETE | `TGR_FaturaDT_InsteadOf_Delete` | Önce bağlı ALTSTOK, SERIHRKT, FATURASTOKDETAY, LOTHAREKET, EFATURAVERGI, IHRACATSTOK, (takımsa) STOKFISI, MUHHAREKET silinir; sonra satır |
| DELETE | `TGR_FaturaDT_After_Delete` | STOKKART düşer, sipariş durumu/tedarik miktarı yeniden hesaplanır, INDMASHIZ, konsinye; FATURADT_DEL ve rpr_DELETEDRECORDS'a yazar |
| DELETE | `FaturaDTAfterDelete` | DEGISENSATIR'a yazar |
| DELETE | `__J_FATURADT_DELETE` | Müstahsil satırında lokasyona bağlı STOKFISI/LOKASYON'u siler; alış/iade satırında STOKFISIDT ve __FATURATAKIMDT siler; sipariş rezervini (__REZERVSTOK) geri alır; sevkiyat barkodlarını siler |

## Dikkat edilecekler (API için)

1. **UPDATE ile değiştirilemeyen kolonlar.** `TGR_FaturaDT_InsteadOf_Update` olan kurulumlarda aşağıdaki kolonlara yapılan UPDATE **hata vermeden yok sayılır**:
    - Altın / V1 / V2 sürümü: `IRSALIYENO, IND5, TEVKIFAT, BekleyenMiktar, DeleteDateTime, TevkifatYuzde, KimlikTmp, TevkifatEderiTL, EkMaliyet, FaturaDT_UUID, Fatura_UUID, Irsaliye_UUID, SatirBirimEderiTL, MFMiktari, MFIndirim, MFIndOrani`
    - V8 sürümü: `IRSALIYENO, BekleyenMiktar, DeleteDateTime, SiparisDT_FID2, TevkifatYuzde, KimlikTmp, EkMaliyet, FaturaDT_UUID, Fatura_UUID, Irsaliye_UUID, SatirBirimEderiTL, MFMiktari, MFIndOrani, MFIndirim`
    - V21 ve V3'te bu trigger yok.
2. **Tek satır varsayımı.** After trigger'ları `inserted`/`deleted`'tan tek satır okur; satırlar tek tek yazılmalı. (InsteadOf trigger'ları cursor ile çok satırı işler.)
3. **Stok toplamı çift sayılabilir.** Bazı SP'ler (ör. `__FaturaDTIslemleri`) STOKKART.GIREN/CIKAN'ı kendisi de hesaplayıp yazar; trigger da çalışır. Toplamlar bozulursa `SP$FaturaStokToplamlari` / `SP$DegisenFaturaStokToplamlari` / `SP$BakimStokKartToplamlari` ile düzeltilir.
4. **Satış miktarı:** satışta `CIKANMIKTAR = MIKTARI × REFCARP`, `GIRENMIKTAR = NULL`; alışta tersi. İptalde ikisi de 0 yapılır (`__FaturaIptal`).
5. `ISLEMTIPI` masaüstünde boş bırakılır; tür için `ISLEMKODU` kullanın.

## Örnek sorgu — satış satırları (SQL 2014 uyumlu)

```sql
SELECT F.FATURANO, F.TARIH, D.KODU, D.ACIKLAMA, D.MIKTARI, D.BIRIMI,
       D.BIRIMFIYAT, D.SatirEderiTL, D.KdvEderiTL
FROM FATURA F
INNER JOIN FATURADT D ON D.Fatura_FID = F.Fatura_ID
WHERE F.ISLEMKODU = 'FT_Satis' AND ISNULL(F.Iptal, 0) = 0
  AND F.TARIH >= @bas AND F.TARIH < @bit
  AND D.TURU = 'Stok';
```
