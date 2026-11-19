# __URETIMRCT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Üretim reçetesi (ürün ağacı) başlığı: hangi mamul, hangi süreç (aşama şablonu), parametrik ölçüler (DEGER1-15), maliyet. Çekirdek URETIMRCT yerine kullanılıyor. Elitra 55.387 (2.828 'Orjinal' ana reçete, gerisi sipariş satırına özel kopya), Brango 19.930, adım 392; mezbahada karkas parçalama reçeteleri.

## Açıklama

## Not

Elitra (özel ölçü mobilya) her sipariş satırı için ana reçeteyi kopyalayıp üzerinde kumaş, ölçü ve ek parça gibi değişiklikleri yapıyor. Bu yüzden reçete sayısı üretim emri sayısının yaklaşık 1,6 katı. Dağılım:
- 2.828 'Orjinal' ana reçete;
- 40.731 kopya, `OZELKOD` = '<SiparisDT_ID>.<SATIR>';
- 11.826 kopya, `OZELKOD` = yalnız SiparisDT_ID. Bunların 3.557'si bu yılın siparişlerinde bulunuyor; gerisi muhtemelen önceki yıl veritabanlarının siparişleri (reçeteler yıl devriyle taşınmış). Brango'da (çelik kapı) reçeteler parametrik: satır miktarları kapı ölçülerinden formülle hesaplanıyor, alt reçetelerin ölçüleri `__URETIMRCTHESAPSABLONU` ile ana reçeteden türetiliyor.

**API için:** Ana reçeteyi `ISLEMKODU = 'Orjinal'` ile ayırın; maliyet geçmişi `__RECETEMALIYET`'te.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimRct_ID` 🔑 identity | int |  | Birincil anahtar. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `RCTKODU` | varchar(30) | ✓ | Reçete kodu. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `RCTADI` | varchar(100) / varchar(75) | ✓ | Reçete adı. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 4 | `StokKart_FID` | int | ✓ | Ana mamul.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 5 | `ANAMAMULKODU` | varchar(30) | ✓ | Ana mamul kodu (kopya). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 6 | `MAMULBARKODU` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 7 | `ANAMAMULADI` | varchar(100) | ✓ | Ana mamul adı (kopya). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 8 | `OZELKOD` | varchar(20) | ✓ | Kopyanın bağlı olduğu sipariş satırı: '&lt;SiparisDT_ID&gt;.&lt;SATIR&gt;' ya da yalnız SiparisDT_ID.<br>**mezbaha:** 'Parcalama' (karkas parçalama reçetesi). |  |  | · |  | **90.9** | **50.0** | 1.0 |  | **94.9** | – | **82.2** |
| 9 | `ACIKLAMA` | varchar(250) | ✓ |  |  |  | · |  | · | · | · |  | 8.7 | – | 13.1 |
| 10 | `MIKTAR` | decimal(18,6) | ✓ | Reçetenin ürettiği miktar (çoğunlukla 1; mezbahada kg). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 11 | `BIRIMI` | varchar(10) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 12 | `KDVDAHIL` | varchar(10) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 13 | `TOPLAM` | decimal(18,6) | ✓ | Reçete maliyeti (KDV'siz). |  |  | · |  | · | **50.0** | 4.8 |  | **85.1** | – | **60.8** |
| 14 | `KDV` | decimal(18,6) | ✓ |  |  |  | · |  | · | **50.0** | 4.8 |  | **80.4** | – | 43.4 |
| 15 | `NETTUTAR` | decimal(18,6) | ✓ | KDV dahil maliyet. |  |  | · |  | · | **50.0** | 4.8 |  | **85.1** | – | **60.8** |
| 16 | `TOPLAMMIKTAR` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 17 | `MASRAF` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 18 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 19 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 20 | `CARPANFIRESI` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 21 | `FIREYUVARLA` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 22 | `EN` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **98.8** |
| 23 | `BOY` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **98.8** |
| 24 | `YUKSEKLIK` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **63.9** |
| 25 | `AGIRLIK` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **63.8** |
| 26 | `N_MAMUL` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 27 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 28 | `KdvDurumKodu` | varchar(20) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 29 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  | · |  | · | · | · |  | 42.0 | – | **100.0** |
| 30 | `ONAY` | varchar(1) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 31 | `UretimSureci_FID` | int | ✓ | Aşama şablonu (__URETIMSURECI); reçetenin aşamaları __ASAMAURTRCT'ye bundan kopyalanır.<br>→ [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  | 36.4 | **100.0** | **77.3** |  | **95.4** | – | **100.0** |
| 32 | `ISLEMKODU` | varchar(100) | ✓ | 'Orjinal' = ana (şablon) reçete; boş = kopya.<br>**uretim:** Brango'da 1.095 reçetede serbest metin: kapı modeli + müşteri/proje adı (örnek verilmez). |  |  | **100.0** |  | **100.0** | **50.0** | **99.7** |  | 5.1 | – | 5.9 |
| 33 | `DurumKodu` | varchar(25) | ✓ | 'Aktif' / 'Pasif'. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 34 | `REFCARPAN` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 35 | `SECIM` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 35 | `DEGER4ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 36 | `Adet` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 36 | `DEGER1GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **100.0** |
| 37 | `SureSaat` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 37 | `DEGER2GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **100.0** |
| 38 | `SureDakika` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 38 | `DEGER3GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.6** |
| 39 | `SureSaniye` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 39 | `DEGER4GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.5** |
| 40 | `Talimatlar` | text | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 40 | `DEGER1ISIM` | varchar(30) | ✓ | Parametrik ölçü adları (DEGER1-15ISIM); değerler DEGER1-15, ekranda gösterim DEGERnGOSTER.<br>**uretim:** Brango: Kanat_En, Kasa_Boy, İç/Dış Pervaz, Büyük/Yavru Kanat En… — satır miktarları bu adlarla formülde kullanılır (__URETIMRCTDT.HESAPSABLONU).<br>**mezbaha:** DEGER5-8ISIM 'Kanca 1-4' (askı kancası). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 41 | `DEGER2ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 42 | `DEGER3ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 43 | `DEGER5ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 44 | `DEGER5GOSTER` | bit | ✓ |  |  |  | · |  | **54.5** | · | · |  | · | – | **64.6** |
| 45 | `DEGER5` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.2** |
| 46 | `DEGER6ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 47 | `DEGER6GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.6** |
| 48 | `DEGER6` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.2** |
| 49 | `DEGER7ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 50 | `DEGER7GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.6** |
| 51 | `DEGER7` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.2** |
| 52 | `DEGER8ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 53 | `DEGER8GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.6** |
| 54 | `DEGER8` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.2** |
| 55 | `DEGER9ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 56 | `DEGER9GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.6** |
| 57 | `DEGER9` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.2** |
| 58 | `DEGER10ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 59 | `DEGER10GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | 32.1 |
| 60 | `DEGER10` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | 32.0 |
| 61 | `OlcuTipi_FID` | int | ✓ | Ölçü tipi şablonu (__URETIMOLCUTIPISABLON, Brango). |  |  | · |  | · | · | · |  | · | – | 32.1 |
| 62 | `SeciliOlcuTipi` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | 31.9 |
| 63 | `EKALAN1` | varchar(50) | ✓ | Ek alan.<br>**mezbaha:** 'Büyükbaş' / 'Küçükbaş'. |  |  | · |  | **81.8** | · | · |  | · | – | · |
| 64 | `EKALAN1ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 65 | `EKALAN1GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | 0.6 | – | 4.2 |
| 66 | `EKALAN2` | varchar(50) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 67 | `EKALAN2ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 68 | `EKALAN2GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | 4.2 |
| 70 | `YazdirmaSablonu` | varchar(250) | ✓ | Etiket şablonu ('Ürün_Paketleme'). |  |  | · |  | · | · | · |  | 1.3 | – | · |
| 71 | `DEGER11GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | 3.1 |
| 72 | `DEGER11` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | 2.9 |
| 73 | `DEGER12GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | 0.1 |
| 74 | `DEGER12` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | 0.1 |
| 75 | `DEGER13GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | 0.2 |
| 76 | `DEGER13` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | 0.2 |
| 77 | `DEGER14GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 78 | `DEGER14` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 79 | `DEGER15GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 80 | `DEGER15` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 81 | `DEGER11ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 82 | `DEGER12ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 83 | `DEGER13ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 84 | `DEGER14ISIM` | varchar(30) | ✓ |  |  |  | 33.3 |  | **90.9** | **100.0** | **83.9** |  | **97.4** | – | **99.0** |
| 85 | `DEGER15ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 86 | `AraASamaYazdir` | bit | ✓ | Ara aşamada etiket yazdır. |  |  | · |  | · | · | · |  | **96.6** | – | **99.1** |
| 87 | `ARATOPLAM` | decimal(18,6) | ✓ |  |  |  | · |  | · | **100.0** | 4.8 |  | **87.7** | – | **89.2** |
| 88 | `EKMALIYETYUZDE` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 89 | `EKMALIYET` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 90 | `ONAYTARIHI` | datetime | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 96 | `DEGER16ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 97 | `DEGER16GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 98 | `DEGER16` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 99 | `DEGER17ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 100 | `DEGER17GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 101 | `DEGER17` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 102 | `DEGER18ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 103 | `DEGER18GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 104 | `DEGER18` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 105 | `DEGER19ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 106 | `DEGER19GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 107 | `DEGER19` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 108 | `DEGER20ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 109 | `DEGER20GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 110 | `DEGER20` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 111 | `DEGER21ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 112 | `DEGER21GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 113 | `DEGER21` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 114 | `DEGER22ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 115 | `DEGER22GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 116 | `DEGER22` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 117 | `DEGER23ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 118 | `DEGER23GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 119 | `DEGER23` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 120 | `DEGER24ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 121 | `DEGER24GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 122 | `DEGER24` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 123 | `DEGER25ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 124 | `DEGER25GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 125 | `DEGER25` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 126 | `DEGER26ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 127 | `DEGER26GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 128 | `DEGER26` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 129 | `DEGER27ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 130 | `DEGER27GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 131 | `DEGER27` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 132 | `DEGER28ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 133 | `DEGER28GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 134 | `DEGER28` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 135 | `DEGER29ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 136 | `DEGER29GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 137 | `DEGER29` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 138 | `DEGER30ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 139 | `DEGER30GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 140 | `DEGER30` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 141 | `DEGER31ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 142 | `DEGER31GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 143 | `DEGER31` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 144 | `DEGER32ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 145 | `DEGER32GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 146 | `DEGER32` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 147 | `DEGER33ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 148 | `DEGER33GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 149 | `DEGER33` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 150 | `DEGER34ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 151 | `DEGER34GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 152 | `DEGER34` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 153 | `DEGER35ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 154 | `DEGER35GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 155 | `DEGER35` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 156 | `DEGER36ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 157 | `DEGER36GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 158 | `DEGER36` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 159 | `DEGER37ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 160 | `DEGER37GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 161 | `DEGER37` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 162 | `DEGER38ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 163 | `DEGER38GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 164 | `DEGER38` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 165 | `DEGER39ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 166 | `DEGER39GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 167 | `DEGER39` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 168 | `DEGER40ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 169 | `DEGER40GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 170 | `DEGER40` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 171 | `DEGER41ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 172 | `DEGER41GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 173 | `DEGER41` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 174 | `DEGER42ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 175 | `DEGER42GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 176 | `DEGER42` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 177 | `DEGER43ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 178 | `DEGER43GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 179 | `DEGER43` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 180 | `DEGER44ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 181 | `DEGER44GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 182 | `DEGER44` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 183 | `DEGER45ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 184 | `DEGER45GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 185 | `DEGER45` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 186 | `DEGER46ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 187 | `DEGER46GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 188 | `DEGER46` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 189 | `DEGER47ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 190 | `DEGER47GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 191 | `DEGER47` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 192 | `DEGER48ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 193 | `DEGER48GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 194 | `DEGER48` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 195 | `DEGER49ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 196 | `DEGER49GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 197 | `DEGER49` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 198 | `DEGER50ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 199 | `DEGER50GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 200 | `DEGER50` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 201 | `DEGER51ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 202 | `DEGER51GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 203 | `DEGER51` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 204 | `DEGER52ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 205 | `DEGER52GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 206 | `DEGER52` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 207 | `DEGER53ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 208 | `DEGER53GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 209 | `DEGER53` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 210 | `DEGER54ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 211 | `DEGER54GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 212 | `DEGER54` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 213 | `DEGER55ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 214 | `DEGER55GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 215 | `DEGER55` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 216 | `DEGER56ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 217 | `DEGER56GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 218 | `DEGER56` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 219 | `DEGER57ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 220 | `DEGER57GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 221 | `DEGER57` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 222 | `DEGER58ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 223 | `DEGER58GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 224 | `DEGER58` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 225 | `DEGER59ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 226 | `DEGER59GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 227 | `DEGER59` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 228 | `DEGER60ISIM` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 229 | `DEGER60GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 230 | `DEGER60` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 231 | `KKSablon_FID` | int | ✓ |  | – | – | – | – | – | – | · | – | – | – | – |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `UretimSureci_FID` → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_
- `OlcuTipi_FID` → ❓ _hedef bulunamadı_
- `KKSablon_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIMRCT"] -->|StokKart_FID| n1["STOKKART"]
    n0["__URETIMRCT"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["__URETIMRCT"] -->|OzelKod_FID| n3["OZELLIST"]
    n0["__URETIMRCT"] -->|UretimSureci_FID| n4["URETIMSURECI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__TGR_UretimRct_InsteadOf_Delete](../triggerlar/__TGR_UretimRct_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (6):** [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md), [__J_STOK_UPDATE](../triggerlar/__J_STOK_UPDATE.md), [__TGR_UretimRct_InsteadOf_Delete](../triggerlar/__TGR_UretimRct_InsteadOf_Delete.md), [__UretimRCTDelete](../prosedurler/__UretimRCTDelete.md), [__UretimRCTInsert](../prosedurler/__UretimRCTInsert.md), [__UretimRCTUpdate](../prosedurler/__UretimRCTUpdate.md)

**Okuyanlar (13):** [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__Hayvan_BuyukBasStokFisiCikisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md), [__Hayvan_BuyukBasStokFisiGirisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md), [__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle](../prosedurler/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md), [__Hayvan_Onliste_HayvanFaturaDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__StokSil](../prosedurler/__StokSil.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETRCT__ID__ | CLUSTERED | ✓ | ✓ | UretimRct_ID |  |
| IX___URETIMRCT_ISLEMKODUINC3 | NONCLUSTERED |  |  | ISLEMKODU | StokKart_FID |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimRct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 11 | min `1` · max `1012` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 392 | min `2` · max `397` |
    | Ürt·Elitra | 100.0% | 5000 | min `304` · max `127486` |
    | Ürt·Brango | 100.0% | 5000 | min `1108` · max `28058` |

??? abstract "RCTKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `00002` (1); `00001` (1); `00000` (1) |
    | Mezb·V3 | 100.0% | 11 | `00011` (1); `00010` (1); `00009` (1); `00008` (1); `00007` (1); `00006` (1); `00005` (1); `00003` (1) |
    | Topt·V8 | 100.0% | 1 | `00000` (2) |
    | eTic·Adım | 100.0% | 102 | `00052` (6); `00026` (5); `00025` (5); `00024` (5); `00023` (5); `00022` (5); `00021` (5); `00020` (5) |
    | Ürt·Elitra | 100.0% | 90 | `0040` (158); `0035` (148); `0083` (145); `0043` (145); `0041` (126); `0039` (121); `0037` (118); `0062` (116) |
    | Ürt·Brango | 100.0% | 47 | `00073` (669); `00074` (645); `00075` (632); `00081` (623); `00097` (433); `00015` (416); `00042` (213); `00043` (192) |

??? abstract "RCTADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `YATAK ÜRETİM` (1); `BAZA ÜRETİM` (1); `BAŞLIK ÜRETİM` (1) |
    | Mezb·V3 | 100.0% | 11 | `YENİ DANA KESİM ALT DETAY` (1); `KARKAS DANA ÇEYREKLEME` (1); `KÖFTE` (1); `KUZU ALTDETAYLI` (1); `DANA ALT DETAYLI` (1); `KUZU` (1); `KEÇİ` (1); `İNEK` (1) |
    | Topt·V8 | 100.0% | 1 | `YEŞİL BOBİN 180GR` (2) |
    | eTic·Adım | 100.0% | 388 | `X MASA PROFİL SİYAH` (2); `DİKEY ÇİÇEKLİK RAF SİYAH 19X17` (2); `DİKEY ÇİÇEKLİK RAF CEVİZ 19X17` (2); `DİKEY ÇİÇEKLİK RAF BEYAZ 19X17` (2); `X MASA PROFİL CAPPUCINO` (1); `SAFİR-İNCİ TEKLİ OTURUM  CAPPUCİNNO` (1); `SAFİR-İNCİ İKİLİ OTURUM  CAPPUCİNO` (1); `SAFİR KOL  CAPPUCİNO` (1) |
    | Ürt·Elitra | 100.0% | 588 | `MABEL 3'LÜ KANEPE` (117); `LİVA 3'LÜ KANEPE` (96); `LİVA KÖŞE MODÜLÜ (C)` (92); `VESTA TEKLİ` (81); `BİGA KOLLU TEKLİ RODOS CEVİZ MALZEME KUTUSU` (81); `MABEL BERJER DÖNER AYAKLI` (76); `BİGA TEKLİ` (74); `VESTA TEKLİ PLATİN MALZEME KUTUSU` (73) |
    | Ürt·Brango | 100.0% | 54 | `KANAT EKONOMİK*` (669); `KASA EKONOMİK*` (645); `ÇELİK KAPI TEK KANAT EKONOMİK*` (632); `KASA KÖRÜKLÜ AYARLI*` (623); `YANGIN KANAT BELGELİ*` (433); `YANGIN KAPISI TEK KANAT BELGELİ*` (416); `ÇELİK KAPI TEK KANAT*` (162); `ÇELİK KAPI TEK KANAT TOKİ*` (135) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `2871` · max `3664` |
    | Mezb·V3 | 100.0% | 11 | min `1` · max `5105` |
    | Topt·V8 | 100.0% | 1 | min `4394` · max `4394` |
    | eTic·Adım | 100.0% | 390 | min `115` · max `1329` |
    | Ürt·Elitra | 100.0% | 588 | min `19` · max `17129` |
    | Ürt·Brango | 100.0% | 51 | min `2` · max `14527` |

??? abstract "ANAMAMULKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `SYC273` (1); `SYA025` (1); `SYB249` (1) |
    | Mezb·V3 | 100.0% | 11 | `00029` (1); `00010` (1); `00022` (1); `00021` (1); `00020` (1); `00005` (1); `00006` (1); `00003` (1) |
    | Topt·V8 | 100.0% | 1 | `TRK7525` (2) |
    | eTic·Adım | 100.0% | 390 | `151.17.003` (2); `150.13.004` (2); `151.17.010` (1); `151.07.018` (1); `151.07.017` (1); `151.05.025` (1); `151.05.018` (1); `151.05.015` (1) |
    | Ürt·Elitra | 100.0% | 588 | `S-006273` (117); `S-005973` (96); `S-006547` (92); `S-007031` (81); `S-006860` (81); `S-006495` (76); `S-006849` (74); `S-007033` (73) |
    | Ürt·Brango | 100.0% | 51 | `151.01.046` (669); `151.02.054` (645); `152.01.001` (632); `151.02.052` (623); `151.01.049` (433); `152.36.001` (416); `152.01.004` (162); `152.01.058` (135) |

??? abstract "ANAMAMULADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `YATAK ÜRETİM` (1); `BAZA ÜRETİM` (1); `BAŞLIK ÜRETİM` (1) |
    | Mezb·V3 | 100.0% | 11 | `YENİ DANA KESİM ALT DETAY` (1); `KARKAS DANA` (1); `KÖFTE` (1); `KUZU ALTDETAYLI` (1); `DANA ALT DETAYLI` (1); `KUZU` (1); `KEÇİ` (1); `İNEK` (1) |
    | Topt·V8 | 100.0% | 1 | `YEŞİL BOBİN 180GR` (2) |
    | eTic·Adım | 100.0% | 330 | `-` (61); `X MASA PROFİL SİYAH` (2); `SAFİR 2 Lİ OTURUM - HAM` (2); `X MASA PROFİL CAPPUCINO` (1); `SAFİR-İNCİ TEKLİ OTURUM  CAPPUCİNNO` (1); `SAFİR-İNCİ İKİLİ OTURUM  CAPPUCİNO` (1); `SAFİR KOL  CAPPUCİNO` (1); `1 Lİ TAKIM ASPİRİN NAYLON` (1) |
    | Ürt·Elitra | 100.0% | 582 | `MABEL 3'LÜ KANEPE` (117); `LİVA 3'LÜ KANEPE` (96); `LİVA KÖŞE MODÜLÜ (C)` (92); `VESTA TEKLİ` (81); `BİGA KOLLU TEKLİ RODOS CEVİZ MALZEME KUTUSU` (81); `MABEL BERJER DÖNER AYAKLI` (76); `BİGA TEKLİ` (74); `VESTA TEKLİ PLATİN MALZEME KUTUSU` (73) |
    | Ürt·Brango | 100.0% | 51 | `KANAT EKONOMİK*` (669); `KASA EKONOMİK*` (645); `ÇELİK KAPI TEK KANAT EKONOMİK*` (632); `KASA KÖRÜKLÜ AYARLI*` (623); `YANGIN KANAT BELGELİ*` (433); `YANGIN KAPISI TEK KANAT BELGELİ*` (416); `ÇELİK KAPI TEK KANAT*` (162); `ÇELİK KAPI TEK KANAT TOKİ*` (135) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 90.9% | 1 | `Parcalama` (10) |
    | Topt·V8 | 50.0% | 1 | `5164` (1) |
    | eTic·Adım | 1.0% | 2 | `Fason` (3); `33642` (1) |
    | Ürt·Elitra | 94.9% | 2714 | `93902` (6); `94632.2-0003` (4); `94632.2-0002` (4); `94632.2-0001` (4); `93904.6-0004` (4); `93904.6-0003` (4); `93904.6-0002` (4); `93904.6-0001` (4) |
    | Ürt·Brango | 82.2% | 1260 | `4729` (7); `4730` (6); `5729` (5); `5149` (5); `5982` (4); `5943` (4); `5876` (4); `5874` (4) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 8.7% | 185 | `26.05.2025 GÜNCELLENDİ` (58); `DİKKAT LOGOSUZ BARKOD VE ALT ASTAR/KIRLENTLER JİHAN ETİKETLİ…` (39); ` 1  KIRLENTDE EL KASIM ETİKETİ OLACAK /ALT BEZİ LOGOSUZ OLCA…` (29); `3LÜ KANEPE 5 KIRLENT 2 KIRLENTDE EL KASIM ETİKETİ OLACAK KIR…` (24); `DİKKAT LOGOSUZ ALT BEZİ OLACAK VE NEM GİDERİCİ ATILICAK HER …` (19); `ALT BEZİ LOGOSUZ OLCAK` (16); `DİKKAT OTURUM YARMASIZ/LOGOSUZ BARKOD VE ALT ASTAR/KIRLENTLE…` (11); `DİKKAT LOGOSUZ BARKOD VE ALT ASTAR/KIRLENT JİHAN ETİKETLİ OL…` (10) |
    | Ürt·Brango | 13.1% | 238 | ` DIŞ KASA BOMBELİ / DIŞ KASAYA U VURULMAYACAK` (38); `TAM SAC / 1,5cm ZEMNİ VE KANAT MESAFE ARASI /  ALUMİNYUM KAP…` (26); `ÇİFT KARTON VE ŞİLTE` (24); `ÇİFT KARTON` (21); `ALT VE ÜST MASTER ANAHTAR OLACAKTIR....` (16); `ÇEKME KOLA * SOFT MOKKA* AHŞAP İTİLECEKTİR.... RAMPA SACI OL…` (16); `KANAT VE YAVRU KANAT İÇERİSİNE TAM ARASACI..` (15); `TAM SAC - TAK TAK VAR` (12) |

??? abstract "MIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (3) |
    | Mezb·V3 | 100.0% | 5 | `4` (6); `3` (2); `2` (1); `301` (1); `100` (1) |
    | Topt·V8 | 100.0% | 1 | `1` (2) |
    | eTic·Adım | 100.0% | 1 | `1` (392) |
    | Ürt·Elitra | 100.0% | 1 | `1` (4999) |
    | Ürt·Brango | 100.0% | 1 | `1` (5000) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ADET` (3) |
    | Mezb·V3 | 100.0% | 1 | `Kg` (11) |
    | Topt·V8 | 100.0% | 1 | `Kg` (2) |
    | eTic·Adım | 100.0% | 2 | `Adet` (383); `M2` (9) |
    | Ürt·Elitra | 100.0% | 2 | `ADET` (4946); `TAKIM` (53) |
    | Ürt·Brango | 100.0% | 2 | `Adet` (4981); `Metre` (19) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 50.0% | 1 | `35` (1) |
    | eTic·Adım | 4.8% | 12 | `1` (5); `5` (3); `15` (2); `645.8` (1); `287.55` (1); `89.46` (1); `37` (1); `4` (1) |
    | Ürt·Elitra | 85.1% | 380 | `500` (95); `1980` (90); `370.36` (83); `480` (83); `316.667` (79); `28` (76); `494` (72); `358.088` (70) |
    | Ürt·Brango | 60.8% | 481 | `38.3704` (267); `29.3553` (190); `21.2544` (149); `27` (138); `290` (96); `435` (80); `432` (80); `12` (66) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 50.0% | 1 | `7` (1) |
    | eTic·Adım | 4.8% | 12 | `0.1` (5); `0.5` (3); `3` (2); `116.66` (1); `28.76` (1); `8.95` (1); `3.7` (1); `0.4` (1) |
    | Ürt·Elitra | 80.4% | 379 | `100` (95); `396` (90); `96` (84); `74.072` (82); `63.333` (79); `5.6` (76); `98.8` (72); `71.618` (70) |
    | Ürt·Brango | 43.4% | 201 | `7.6741` (267); `5.5` (192); `22.096` (184); `4.2509` (149); `5.4` (144); `7.596` (114); `7.92` (99); `20` (57) |

??? abstract "NETTUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 50.0% | 1 | `42` (1) |
    | eTic·Adım | 4.8% | 12 | `1.1` (5); `5.5` (3); `18` (2); `762.46` (1); `316.3` (1); `98.4` (1); `40.7` (1); `4.4` (1) |
    | Ürt·Elitra | 85.1% | 380 | `600` (95); `2376` (90); `576` (83); `444.432` (82); `380` (79); `33.6` (76); `592.8` (72); `429.706` (70) |
    | Ürt·Brango | 60.8% | 503 | `38.3704` (267); `29.3553` (190); `21.2544` (149); `27` (134); `290` (96); `435` (80); `432` (80); `12` (66) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Brango | 100.0% | 2 | min `2` · max `3` |

??? abstract "FIREMIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.0% | 0 | min `5` · max `5` |

??? abstract "EN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 98.8% | 162 | `89` (1214); `90` (842); `87.5` (601); `88.5` (449); `93` (281); `95` (192); `91.5` (144); `93.5` (94) |

??? abstract "BOY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 98.8% | 123 | `199` (1136); `200` (724); `196` (604); `205` (335); `197` (316); `203` (291); `202` (241); `210` (207) |

??? abstract "YUKSEKLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 63.9% | 38 | `25` (1872); `10` (196); `20` (184); `27` (168); `30` (161); `24` (100); `22` (84); `15` (82) |

??? abstract "AGIRLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 63.8% | 10 | `9` (1478); `8` (1265); `1` (182); `8.5` (163); `5` (88); `7` (28); `10` (24); `4` (10) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (3) |
    | Mezb·V3 | 100.0% | 1 | `TL` (11) |
    | Topt·V8 | 100.0% | 1 | `TL` (2) |
    | eTic·Adım | 100.0% | 1 | `TL` (392) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (4999) |
    | Ürt·Brango | 100.0% | 1 | `TL` (5000) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Kdv_Haric` (3) |
    | Mezb·V3 | 100.0% | 2 | `Kdv_Haric` (7); `Kdv_Dahil` (4) |
    | Topt·V8 | 100.0% | 1 | `Kdv_Haric` (2) |
    | eTic·Adım | 100.0% | 1 | `Kdv_Haric` (392) |
    | Ürt·Elitra | 100.0% | 2 | `Kdv_Dahil` (4834); `Kdv_Haric` (165) |
    | Ürt·Brango | 100.0% | 1 | `Kdv_Haric` (5000) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 42.0% | 77 | min `54` · max `1532` |
    | Ürt·Brango | 100.0% | 7 | min `485` · max `621` |

??? abstract "UretimSureci_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 36.4% | 3 | min `1` · max `4` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 77.3% | 6 | min `1` · max `7` |
    | Ürt·Elitra | 95.4% | 2 | min `6` · max `14` |
    | Ürt·Brango | 100.0% | 4 | min `3` · max `6` |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Orjinal` (3) |
    | Mezb·V3 | 100.0% | 1 | `Orjinal` (11) |
    | Topt·V8 | 50.0% | 1 | `Orjinal` (1) |
    | eTic·Adım | 99.7% | 1 | `Orjinal` (391) |
    | Ürt·Elitra | 5.1% | 1 | `Orjinal` (225) |
    | Ürt·Brango | 5.9% | 360 | `ÇELİK KAPI TEK KANAT EKONOMİK* BRG-1713` (2); `ÇELİK KAPI TEK KANAT EKONOMİK* BRANGO FAS BRG3156 BELİNZONA …` (2); `YANGIN KAPISI TEK KANAT BELGELİ* TUXUBİ CO. Irak Kilitli Yan…` (2); `ÇELİK KAPI TEK KANAT TOKİ**ADIM SOLD.VALİLİK` (2); `ÇELİK KAPI TEK KANAT EKONOMİK* BRG-1709` (2); `ÇELİK KAPI ÇİFT KANAT EKONOMİK* ALİ OSSAİLİ 140X210 ANTRASİT…` (2); `YANGIN KAPISI ÇİFT KANAT BELGELİ*ANTRASİT* MENFEZLİ ÇİFT KAN…` (2); `ÇELİK KAPI TEK KANAT TOKİ**DURMAZ*YENİ PROJE` (2) |

??? abstract "DurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Aktif` (3) |
    | Mezb·V3 | 100.0% | 1 | `Aktif` (11) |
    | Topt·V8 | 100.0% | 1 | `Aktif` (2) |
    | eTic·Adım | 100.0% | 2 | `Aktif` (391); `Pasif` (1) |
    | Ürt·Elitra | 100.0% | 2 | `Aktif` (4997); `Pasif` (2) |
    | Ürt·Brango | 100.0% | 1 | `Aktif` (5000) |

??? abstract "DEGER4ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Ağırlık` (3) |
    | Mezb·V3 | 100.0% | 1 | `Ağırlık` (11) |
    | Topt·V8 | 100.0% | 1 | `Ağırlık` (2) |
    | eTic·Adım | 100.0% | 1 | `Ağırlık` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Ağırlık` (4999) |
    | Ürt·Brango | 100.0% | 2 | `İç Pervaz Sağ` (3244); `Ağırlık` (1756) |

??? abstract "DEGER1GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 1 | `1` (5000) |

??? abstract "DEGER2GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 1 | `1` (5000) |

??? abstract "DEGER3GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.6% | 1 | `1` (3244) |

??? abstract "DEGER4GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.5% | 1 | `1` (3244) |

??? abstract "DEGER1ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `En` (3) |
    | Mezb·V3 | 100.0% | 1 | `En` (11) |
    | Topt·V8 | 100.0% | 1 | `En` (2) |
    | eTic·Adım | 100.0% | 1 | `En` (392) |
    | Ürt·Elitra | 100.0% | 1 | `En` (4999) |
    | Ürt·Brango | 100.0% | 5 | `Kanat_En` (1695); `Kasa_En` (1634); `Kapı_En` (1610); `Y_Kanat_En` (31); `Modül_En` (30) |

??? abstract "DEGER2ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Boy` (3) |
    | Mezb·V3 | 100.0% | 1 | `Boy` (11) |
    | Topt·V8 | 100.0% | 1 | `Boy` (2) |
    | eTic·Adım | 100.0% | 1 | `Boy` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Boy` (4999) |
    | Ürt·Brango | 100.0% | 5 | `Kanat_Boy` (1695); `Kasa_Boy` (1634); `Kapı_Boy` (1610); `Y_Kanat_Boy` (31); `Modül_Boy` (30) |

??? abstract "DEGER3ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Kalınlık` (3) |
    | Mezb·V3 | 100.0% | 1 | `Kalınlık` (11) |
    | Topt·V8 | 100.0% | 1 | `Kalınlık` (2) |
    | eTic·Adım | 100.0% | 1 | `Kalınlık` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Kalınlık` (4999) |
    | Ürt·Brango | 100.0% | 3 | `Kalınlık` (1756); `Duvar Kal` (1634); `Duval Kal` (1610) |

??? abstract "DEGER5ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger5` (3) |
    | Mezb·V3 | 100.0% | 4 | `Kanca 1:` (4); `B.BAŞ KANCA 8 KG` (4); `KUZU KANCA` (2); `Deger5` (1) |
    | Topt·V8 | 100.0% | 1 | `Deger5` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger5` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger5` (4999) |
    | Ürt·Brango | 100.0% | 2 | `İç Pervaz Sol` (3244); `Deger5` (1756) |

??? abstract "DEGER5GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 54.5% | 1 | `1` (6) |
    | Ürt·Brango | 64.6% | 1 | `1` (3244) |

??? abstract "DEGER5"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.2% | 10 | `9` (1470); `8` (1265); `1` (182); `8.5` (163); `5` (96); `7` (28); `10` (24); `4` (10) |

??? abstract "DEGER6ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger6` (3) |
    | Mezb·V3 | 100.0% | 2 | `Kanca 2:` (10); `Deger6` (1) |
    | Topt·V8 | 100.0% | 1 | `Deger6` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger6` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger6` (4999) |
    | Ürt·Brango | 100.0% | 2 | `İç Pervaz Üst` (3244); `Deger6` (1756) |

??? abstract "DEGER6GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.6% | 1 | `1` (3244) |

??? abstract "DEGER6"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.2% | 10 | `9` (1476); `8` (1265); `1` (182); `8.5` (163); `5` (90); `7` (28); `10` (24); `4` (10) |

??? abstract "DEGER7ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger7` (3) |
    | Mezb·V3 | 100.0% | 2 | `Kanca 3:` (10); `Deger7` (1) |
    | Topt·V8 | 100.0% | 1 | `Deger7` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger7` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger7` (4999) |
    | Ürt·Brango | 100.0% | 2 | `Dış Pervaz Sağ` (3244); `Deger7` (1756) |

??? abstract "DEGER7GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.6% | 1 | `1` (3244) |

??? abstract "DEGER7"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.2% | 22 | `10` (2566); `5` (226); `9` (160); `9.5` (140); `7` (36); `8` (34); `25` (14); `20` (10) |

??? abstract "DEGER8ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger8` (3) |
    | Mezb·V3 | 100.0% | 2 | `Kanca 4:` (10); `Deger8` (1) |
    | Topt·V8 | 100.0% | 1 | `Deger8` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger8` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger8` (4999) |
    | Ürt·Brango | 100.0% | 2 | `Dış Pervaz Sol` (3244); `Deger8` (1756) |

??? abstract "DEGER8GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.6% | 1 | `1` (3244) |

??? abstract "DEGER8"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.2% | 20 | `10` (2568); `5` (222); `9` (160); `9.5` (136); `7` (36); `8` (34); `25` (16); `18` (11) |

??? abstract "DEGER9ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger9` (3) |
    | Mezb·V3 | 100.0% | 1 | `Deger9` (11) |
    | Topt·V8 | 100.0% | 1 | `Deger9` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger9` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger9` (4999) |
    | Ürt·Brango | 100.0% | 2 | `Dış Pervaz Üst` (3244); `Deger9` (1756) |

??? abstract "DEGER9GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.6% | 1 | `1` (3244) |

??? abstract "DEGER9"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.2% | 21 | `10` (2587); `5` (224); `9.5` (127); `9` (112); `20` (61); `7` (26); `25` (22); `19.5` (11) |

??? abstract "DEGER10ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger10` (3) |
    | Mezb·V3 | 100.0% | 1 | `Deger10` (11) |
    | Topt·V8 | 100.0% | 1 | `Deger10` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger10` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger10` (4999) |
    | Ürt·Brango | 100.0% | 2 | `Deger10` (3390); `Alt Boşluk` (1610) |

??? abstract "DEGER10GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 32.1% | 1 | `1` (1610) |

??? abstract "DEGER10"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 32.0% | 4 | `2.5` (1446); `0.5` (92); `1.5` (44); `2.8` (28) |

??? abstract "OlcuTipi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 32.1% | 1 | min `1` · max `1` |

??? abstract "SeciliOlcuTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 31.9% | 4 | `5` (1468); `1` (99); `9` (34); `10` (9) |

??? abstract "EKALAN1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 81.8% | 2 | `Büyükbaş` (6); `Küçükbaş` (3) |

??? abstract "EKALAN1ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Ek Alan 1:` (3) |
    | Mezb·V3 | 100.0% | 2 | `Ek Alan 1` (10); `Ek Alan 1:` (1) |
    | Topt·V8 | 100.0% | 1 | `Ek Alan 1:` (2) |
    | eTic·Adım | 100.0% | 1 | `Ek Alan 1:` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Ek Alan 1:` (4999) |
    | Ürt·Brango | 100.0% | 1 | `Ek Alan 1:` (5000) |

??? abstract "EKALAN1GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.6% | 1 | `1` (44) |
    | Ürt·Brango | 4.2% | 1 | `1` (209) |

??? abstract "EKALAN2ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Ek Alan 2:` (3) |
    | Mezb·V3 | 100.0% | 2 | `Ek Alan 2` (10); `Ek Alan 2:` (1) |
    | Topt·V8 | 100.0% | 1 | `Ek Alan 2:` (2) |
    | eTic·Adım | 100.0% | 1 | `Ek Alan 2:` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Ek Alan 2:` (4999) |
    | Ürt·Brango | 100.0% | 1 | `Ek Alan 2:` (5000) |

??? abstract "EKALAN2GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 4.2% | 1 | `1` (209) |

??? abstract "YazdirmaSablonu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.3% | 3 | `Ürün_Paketleme\Barkod_120x90_ELKASIM.frx` (186); `Ürün_Paketleme\ENG_Logosuz_Barkod_120x90.frx` (65); `Ürün_Paketleme\Logosuz_Barkod_120x90.frx` (55) |

??? abstract "DEGER11GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 3.1% | 1 | `1` (132) |

??? abstract "DEGER11"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 2.9% | 34 | `88.5` (32); `87` (17); `94` (15); `95` (10); `99` (8); `93.5` (5); `88` (4); `80` (3) |

??? abstract "DEGER12GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 0.1% | 1 | `1` (4) |

??? abstract "DEGER12"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 0.1% | 2 | `30` (2); `95` (2) |

??? abstract "DEGER13GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 0.2% | 1 | `1` (10) |

??? abstract "DEGER13"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 0.2% | 6 | `26` (2); `46` (2); `51` (2); `16` (2); `25` (1); `58` (1) |

??? abstract "DEGER11ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger11` (3) |
    | Mezb·V3 | 100.0% | 1 | `Deger11` (11) |
    | Topt·V8 | 100.0% | 1 | `Deger11` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger11` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger11` (4999) |
    | Ürt·Brango | 100.0% | 2 | `Deger11` (4868); `Büyük Knt En` (132) |

??? abstract "DEGER12ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger12` (3) |
    | Mezb·V3 | 100.0% | 1 | `Deger12` (11) |
    | Topt·V8 | 100.0% | 1 | `Deger12` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger12` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger12` (4999) |
    | Ürt·Brango | 100.0% | 2 | `Deger12` (4978); `Yavru Knt En` (22) |

??? abstract "DEGER13ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger13` (3) |
    | Mezb·V3 | 100.0% | 1 | `Deger13` (11) |
    | Topt·V8 | 100.0% | 1 | `Deger13` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger13` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger13` (4999) |
    | Ürt·Brango | 100.0% | 2 | `Deger13` (4978); `Üst Modül Yük` (22) |

??? abstract "DEGER14ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 33.3% | 1 | `Deger14` (1) |
    | Mezb·V3 | 90.9% | 1 | `Deger14` (10) |
    | Topt·V8 | 100.0% | 1 | `Deger14` (2) |
    | eTic·Adım | 83.9% | 1 | `Deger14` (329) |
    | Ürt·Elitra | 97.4% | 1 | `Deger14` (4414) |
    | Ürt·Brango | 99.0% | 1 | `Deger14` (4946) |

??? abstract "DEGER15ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Deger15` (3) |
    | Mezb·V3 | 100.0% | 1 | `Deger15` (11) |
    | Topt·V8 | 100.0% | 1 | `Deger15` (2) |
    | eTic·Adım | 100.0% | 1 | `Deger15` (392) |
    | Ürt·Elitra | 100.0% | 1 | `Deger15` (4999) |
    | Ürt·Brango | 100.0% | 1 | `Deger15` (5000) |

??? abstract "AraASamaYazdir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 96.6% | 1 | `1` (4869) |
    | Ürt·Brango | 99.1% | 1 | `1` (4943) |

??? abstract "ARATOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `42` (2) |
    | eTic·Adım | 4.8% | 12 | `1.1` (5); `5.5` (3); `18` (2); `762.46` (1); `316.3` (1); `98.4` (1); `40.7` (1); `4.4` (1) |
    | Ürt·Elitra | 87.7% | 458 | `576` (93); `4947.49` (93); `444.43` (83); `592.8` (79); `33.6` (79); `380` (79); `340` (77); `3069.81` (74) |
    | Ürt·Brango | 89.2% | 138 | `1373.84` (794); `1037.3` (617); `432` (539); `27.62` (450); `22.56` (409); `0.48` (154); `2036.04` (147); `14.66` (145) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:29 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | 3 | 2026-10-13 12:32:20 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:43 |
| Mezb·V3 | mezbaha | 11 | 2026-11-13 08:52:08 |
| Topt·V8 | toptan | 2 | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | 392 | 2026-10-31 10:09:06 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:15 |
| Ürt·Elitra | uretim | 55.387 | 2026-09-22 12:28:50 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 19.930 | 2026-10-06 23:35:40 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMRCT.md`</small>
