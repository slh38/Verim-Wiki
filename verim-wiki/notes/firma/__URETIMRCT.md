---
ozet: "🟧 Üretim reçetesi (ürün ağacı) başlığı: hangi mamul, hangi süreç (aşama şablonu), parametrik ölçüler (DEGER1-15), maliyet. Çekirdek URETIMRCT yerine kullanılıyor. Elitra 55.387 (2.828 'Orjinal' ana reçete, gerisi sipariş satırına özel kopya), Brango 19.930, adım 392; mezbahada karkas parçalama reçeteleri."
durum: taslak
kolonlar:
  UretimRct_ID:
    genel: Birincil anahtar.
  RCTKODU:
    genel: Reçete kodu.
  RCTADI:
    genel: Reçete adı.
  StokKart_FID:
    genel: Ana mamul.
  ANAMAMULKODU:
    genel: Ana mamul kodu (kopya).
  ANAMAMULADI:
    genel: Ana mamul adı (kopya).
  ISLEMKODU:
    genel: "'Orjinal' = ana (şablon) reçete; boş = kopya."
    sektor:
      uretim: "Brango'da 1.095 reçetede serbest metin: kapı modeli + müşteri/proje adı (örnek verilmez)."
  OZELKOD:
    genel: "Kopyanın bağlı olduğu sipariş satırı: '<SiparisDT_ID>.<SATIR>' ya da yalnız SiparisDT_ID."
    sektor:
      mezbaha: "'Parcalama' (karkas parçalama reçetesi)."
  MIKTAR:
    genel: "Reçetenin ürettiği miktar (çoğunlukla 1; mezbahada kg)."
  UretimSureci_FID:
    genel: "Aşama şablonu (__URETIMSURECI); reçetenin aşamaları __ASAMAURTRCT'ye bundan kopyalanır."
  DurumKodu:
    genel: "'Aktif' / 'Pasif'."
  DEGER1ISIM:
    genel: "Parametrik ölçü adları (DEGER1-15ISIM); değerler DEGER1-15, ekranda gösterim DEGERnGOSTER."
    sektor:
      uretim: "Brango: Kanat_En, Kasa_Boy, İç/Dış Pervaz, Büyük/Yavru Kanat En… — satır miktarları bu adlarla formülde kullanılır (__URETIMRCTDT.HESAPSABLONU)."
      mezbaha: "DEGER5-8ISIM 'Kanca 1-4' (askı kancası)."
  EKALAN1:
    genel: Ek alan.
    sektor:
      mezbaha: "'Büyükbaş' / 'Küçükbaş'."
  OlcuTipi_FID:
    genel: Ölçü tipi şablonu (__URETIMOLCUTIPISABLON, Brango).
  TOPLAM:
    genel: Reçete maliyeti (KDV'siz).
  NETTUTAR:
    genel: KDV dahil maliyet.
  AraASamaYazdir:
    genel: Ara aşamada etiket yazdır.
  YazdirmaSablonu:
    genel: Etiket şablonu ('Ürün_Paketleme').
kaynaklar:
  - "__UretimIcinCikisDTInsert, __TGR_UretimRct_InsteadOf_Delete, __AsamaSureTekil/Toplu, __DIGERTABLOLARDASTOKKODUVEADIDEGISTIR"
  - "elitra_Verim_25 / brango_Verim_34 salt okuma sorguları: ISLEMKODU ve OZELKOD dağılımı"
---

## Not

Elitra (özel ölçü mobilya) her sipariş satırı için ana reçeteyi kopyalayıp üzerinde kumaş, ölçü ve ek parça gibi değişiklikleri yapıyor. Bu yüzden reçete sayısı üretim emri sayısının yaklaşık 1,6 katı. Dağılım:
- 2.828 'Orjinal' ana reçete;
- 40.731 kopya, `OZELKOD` = '<SiparisDT_ID>.<SATIR>';
- 11.826 kopya, `OZELKOD` = yalnız SiparisDT_ID. Bunların 3.557'si bu yılın siparişlerinde bulunuyor; gerisi muhtemelen önceki yıl veritabanlarının siparişleri (reçeteler yıl devriyle taşınmış). Brango'da (çelik kapı) reçeteler parametrik: satır miktarları kapı ölçülerinden formülle hesaplanıyor, alt reçetelerin ölçüleri `__URETIMRCTHESAPSABLONU` ile ana reçeteden türetiliyor.

**API için:** Ana reçeteyi `ISLEMKODU = 'Orjinal'` ile ayırın; maliyet geçmişi `__RECETEMALIYET`'te.
