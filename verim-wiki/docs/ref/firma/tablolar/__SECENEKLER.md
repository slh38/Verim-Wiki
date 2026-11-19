# __SECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kullanıcı (kasa/terminal) başına GeraPOS ve cihaz ayarları: ÖKC/POS cihazı (Pavo, Hugin, Inpos IP/seri no/port), terazi ve yazıcılar, buton boyutları, vardiya biçimi, sevkiyat türü, mezbaha aşaması. Kullanici_FID başına bir satır. Altın 20, V1 30, V2 14, V3 8, V21 6, V8 2.

## Açıklama

## Not

Kolonların yaklaşık yarısı GeraPOS ekranındaki buton genişlik/yükseklik/yazı boyutu ayarları (`GeraPOS*ButonEn/Boy/Font`, `MusteriEkrani*`, `Parcali*Boyut`); tablo burada yalnız ayar anlamı taşıyan kolonları listeler.

**POS API için:** ÖKC entegrasyonunun cihaz bilgisi kullanıcı bazında buradan okunur. Pavo için IP, seri no ve sıra no gerekiyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `HayvanKesimTeraziMarkasi` | nvarchar(50) | ✓ | Mezbaha kesim terazisi (Baykon BX-25, Baster…). | · | · | · | · | **75.0** | · | · |  | · | – | · |
| 3 | `FaturaTeraziMarkasi` | nvarchar(50) | ✓ | Fatura ekranı terazisi. | · | · | · | · | **75.0** | · | · |  | · | – | · |
| 4 | `HizliSatisTeraziMarkasi` | nvarchar(50) | ✓ | Hızlı satış terazisi (Digi-Ds700). | · | 5.0 | · | · | 12.5 | · | · |  | · | – | · |
| 5 | `HizliSatisTeraziComPort` | nvarchar(50) | ✓ |  | · | · | · | · | 25.0 | · | · |  | · | – | · |
| 6 | `EBKGosterGosterme` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 7 | `SevkiyatTeraziMarkasi` | nvarchar(50) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 8 | `SevkiyatTeraziComPort` | nvarchar(50) | ✓ | Sevkiyat terazisi COM portu. | · | · | · | · | **62.5** | · | · |  | · | – | · |
| 9 | `SevkiyatYazici` | nvarchar(150) | ✓ | Sevkiyat etiket yazıcısı. | · | · | 26.7 | · | **100.0** | · | · |  | **50.0** | – | 28.6 |
| 10 | `SevkiyatYazdirmaSablon` | nvarchar(150) | ✓ | Sevkiyat döküm şablonu (DOKUMTSR yolu). | · | · | 26.7 | · | **100.0** | · | · |  | **58.3** | – | 28.6 |
| 11 | `SevkiyatYazdirmaAdet` | int | ✓ |  | · | · | 23.3 | · | **100.0** | · | · |  | **58.3** | – | 28.6 |
| 12 | `SevkiyatYazdir` | bit | ✓ |  | · | · | 23.3 | · | **100.0** | · | · |  | **50.0** | – | 28.6 |
| 13 | `IhlalliStokGrubu_FID` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 14 | `FaturaCiroUyarisi` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 15 | `FaturaCiroMiktari` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 16 | `SevkiyatTuru` | nvarchar(50) | ✓ | 'Normal Sevkiyat' / 'Tartılı Sevkiyat' (mezbaha, toptan). | 16.7 | · | **100.0** | · | 37.5 | **50.0** | **75.0** |  | **91.7** | – | **85.7** |
| 17 | `ButikArayuz` | nvarchar(50) | ✓ |  | · | · | 3.3 | · | 12.5 | · | · |  | **75.0** | – | **71.4** |
| 18 | `UretimGirisSevkBarkod` | bit | ✓ | Üretim girişinde sevk barkodu bas. | · | · | 3.3 | · | 25.0 | **50.0** | **75.0** |  | 25.0 | – | **85.7** |
| 19 | `Kullanici_FID` | int | ✓ | Ayarın ait olduğu kullanıcı (VerimSQL.KULLANICI). Her POS terminali ayrı kullanıcıyla çalışıyor. | **100.0** | **90.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 20 | `GeraPosCalismaSekli` | bit | ✓ | GeraPOS çalışma biçimi (restoranlarda 1; muhtemelen masa/restoran modu). | · | **85.0** | · | **100.0** | · | · | **50.0** |  | · | – | · |
| 21 | `VarsayilanAsama` | int | ✓ | Mezbaha üretim aşaması varsayılanı (-3, -4). | · | · | · | · | 25.0 | · | · |  | 25.0 | – | 28.6 |
| 22 | `VarsayilanBand` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 23 | `UrunPaketlemeSevkBarkod` | bit | ✓ |  | · | · | 3.3 | · | · | · | · |  | **66.7** | – | · |
| 24 | `SiparisTakimDTBarkodFiltresi` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 25 | `CariKartZorunluAlanKontrolu` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 26 | `SiparisZorunluAlanKontrolu` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 27 | `SiparisDepoMEvcutlari` | bit | ✓ |  | · | · | · | · | 12.5 | · | · |  | · | – | · |
| 28 | `VarsayilanCariTuru` | varchar(50) | ✓ |  | · | · | · | · | 12.5 | · | · |  | · | – | · |
| 29 | `VarsayilanCariMuhKodu` | varchar(50) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 30 | `DetaysizPaketleme` | bit | ✓ |  | · | · | 3.3 | · | · | · | · |  | **75.0** | – | · |
| 31 | `FaturaZorunluAlanKontrolu` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 32 | `TakimFiyatlariToplansinMi` | bit | ✓ |  | · | · | 3.3 | · | · | · | · |  | 16.7 | – | · |
| 33 | `HFiyatGoster` | bit | ✓ |  | · | · | · | · | · | · | 25.0 |  | · | – | · |
| 34 | `HResimGoster` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 35 | `HMiktarGoster` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 36 | `AFiyatGoster` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 37 | `AResimGoster` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 38 | `AMiktarGoster` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 39 | `GeraPOSLogoGoster` | bit | ✓ |  | · | 5.0 | · | · | · | · | 25.0 |  | · | – | · |
| 40 | `GeraPOSButonBoyut` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 41 | `GeraPOSButonTipi` | varchar(10) | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 42 | `YemekSepetiBaslat` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 43 | `RestoranDurum` | nvarchar(10) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 44 | `GetirBaslat` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 45 | `BarkodTipi` | nvarchar(10) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 46 | `MutfagaGonder` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 47 | `GeraPOSKButonBoyut` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 48 | `GeraPOSKButonTipi` | varchar(10) | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 49 | `GeraPOSAKButonBoyut` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 50 | `GeraPOSAKButonTipi` | varchar(10) | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 51 | `GeraPOSOButonBoyut` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 52 | `GeraPOSOButonTipi` | varchar(10) | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 53 | `GeraPOSGenelButonEn` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 54 | `GeraPOSGenelButonBoy` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 55 | `GeraPOSGenelButonFont` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 56 | `GeraPOSGenelYaziTipi` | varchar(10) | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 57 | `GeraPOSKategoriButonEn` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 58 | `GeraPOSKategoriButonBoy` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 59 | `GeraPOSKategoriButonFont` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 60 | `GeraPOSKategoriYaziTipi` | varchar(10) | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 61 | `GeraPOSAKategoriButonEn` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 62 | `GeraPOSAKategoriButonBoy` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 63 | `GeraPOSAKategoriButonFont` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 64 | `GeraPOSAKategoriYaziTipi` | varchar(10) | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 65 | `GeraPOSOdemeButonEn` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 66 | `GeraPOSOdemeButonBoy` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 67 | `GeraPOSOdemeButonFont` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 68 | `GeraPOSOdemeYaziTipi` | varchar(10) | ✓ |  | 16.7 | 45.0 | · | · | · | · | · |  | · | – | · |
| 69 | `GeraPOSMasaButonEn` | int | ✓ |  | 16.7 | **55.0** | · | · | · | · | · |  | · | – | · |
| 70 | `GeraPOSMasaButonBoy` | int | ✓ |  | 16.7 | **55.0** | · | · | · | · | · |  | · | – | · |
| 71 | `GeraPOSMasaButonFont` | int | ✓ |  | 16.7 | **55.0** | · | · | · | · | · |  | · | – | · |
| 72 | `GeraPOSMasaYaziTipi` | varchar(10) | ✓ |  | 16.7 | 45.0 | · | · | · | · | · |  | · | – | · |
| 73 | `NakitGoster` | bit | ✓ |  | 33.3 | · | · | · | · | · | · |  | · | – | · |
| 74 | `FaturaTakimCikislariniSonraYap` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 75 | `MasaCikisiSifreSor` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 76 | `IkinciEkran` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 77 | `GridBaslikYaziBoyutu` | int | ✓ |  | 33.3 | 10.0 | · | 7.1 | · | · | 25.0 |  | · | – | · |
| 78 | `GridBaslikYaziTipi` | varchar(10) | ✓ |  | 33.3 | 10.0 | · | 7.1 | · | · | 25.0 |  | · | – | · |
| 79 | `GridSatirYaziBoyutu` | int | ✓ |  | 33.3 | 10.0 | · | 7.1 | · | · | 25.0 |  | · | – | · |
| 80 | `GridSatirYaziTipi` | varchar(10) | ✓ |  | 33.3 | 10.0 | · | 7.1 | · | · | 25.0 |  | · | – | · |
| 81 | `MasaAdiYaziBoyutu` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 82 | `MasaAdiYaziTipi` | varchar(10) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 83 | `VardiyaliCalis` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 84 | `DaraliCalis` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 85 | `YazicidanTekCiktiAl` | bit | ✓ | Yazıcıdan tek kopya al. | · | **90.0** | 6.7 | **92.9** | · | · | · |  | · | – | · |
| 86 | `SutunFiltreModu` | varchar(20) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 87 | `OperatorKontrolu` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 88 | `OtoRezervBasladi` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 89 | `GeraPOSPTButonEn` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 90 | `GeraPOSPTButonBoy` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 91 | `GeraPOSPTButonFont` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 92 | `GeraPOSCariBakiyeGoster` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 93 | `GeraPOSURCTButonEn` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 94 | `GeraPOSURCTButonBoy` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 95 | `GeraPOSURCTButonFont` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 96 | `GeraPOSURCTGrupButonEn` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 97 | `GeraPOSURCTGrupButonBoy` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 98 | `GeraPOSURCTGrupButonFont` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 99 | `GeraPOSURCTUrunButonEn` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 100 | `GeraPOSURCTUrunButonBoy` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 101 | `GeraPOSURCTUrunButonFont` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 102 | `TakimlariGrupla` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 103 | `OtoRezervBarkodAl` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 104 | `ToplamBoyut` | int | ✓ |  | **83.3** | 20.0 | · | 35.7 | · | **50.0** | 25.0 |  | · | – | · |
| 105 | `IndirimBoyut` | int | ✓ |  | **83.3** | 20.0 | · | 35.7 | · | **50.0** | 25.0 |  | · | – | · |
| 106 | `TahsilEdilmisBoyut` | int | ✓ |  | **83.3** | 20.0 | · | 35.7 | · | **50.0** | 25.0 |  | · | – | · |
| 107 | `NetToplamBoyut` | int | ✓ |  | **83.3** | 20.0 | · | 35.7 | · | **50.0** | 25.0 |  | · | – | · |
| 108 | `StokListeGorunum` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 109 | `KlavyeKisaYollari` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 110 | `FaturaBilgisiGoster` | bit | ✓ |  | **66.7** | · | · | · | · | · | · |  | · | – | · |
| 111 | `CallerIDMarkasi` | varchar(20) | ✓ | Arayan numara cihazı ('gCallerID'), paket servis için. | **66.7** | **70.0** | 6.7 | 7.1 | · | **50.0** | 25.0 |  | · | – | · |
| 112 | `HuginComPort` | varchar(20) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 113 | `HuginFiscalID` | varchar(20) | ✓ | Hugin mali sicil no. | · | 15.0 | · | 7.1 | · | · | · |  | · | – | · |
| 114 | `HuginBaudrate` | varchar(20) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 115 | `HuginTcpPort` | varchar(20) | ✓ | Hugin port (4444). | · | 15.0 | · | 7.1 | · | · | · |  | · | – | · |
| 116 | `HuginIp` | varchar(20) | ✓ | Hugin ÖKC IP'si (Altın, V2). | · | 15.0 | · | 7.1 | · | · | · |  | · | – | · |
| 117 | `YazarKasaKullan` | bit | ✓ | Satışta yazar kasa/ÖKC kullanılsın mı. | 33.3 | **100.0** | 3.3 | 7.1 | · | **50.0** | · |  | · | – | · |
| 118 | `MuhtelifUrunIsimDegistir` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 119 | `YazarKasaId` | int | ✓ | Yazar kasa tipi (6 çoğunlukta; -1 yok). | **66.7** | **70.0** | 6.7 | 7.1 | · | **50.0** | 25.0 |  | · | – | · |
| 120 | `VarsayilanCariBorcIzni` | bit | ✓ |  | · | · | · | 7.1 | · | **50.0** | · |  | · | – | · |
| 121 | `NegatifStokSatis` | bit | ✓ | Eksi stokla satışa izin. | **66.7** | **70.0** | 6.7 | 7.1 | · | **50.0** | 25.0 |  | · | – | · |
| 122 | `IslemSonuAdisyonDagit` | bit | ✓ | İşlem sonunda adisyonu mutfak/bar yazıcılarına dağıt. | **50.0** | **70.0** | 6.7 | 7.1 | · | **50.0** | 25.0 |  | · | – | · |
| 123 | `IkinciEkranGridBaslikYaziBoyutu` | int | ✓ |  | 33.3 | 10.0 | · | 7.1 | · | · | 25.0 |  | · | – | · |
| 124 | `IkinciEkranGridBaslikYaziTipi` | varchar(10) | ✓ |  | 33.3 | 10.0 | · | 7.1 | · | · | 25.0 |  | · | – | · |
| 125 | `IkinciEkranGridSatirYaziBoyutu` | int | ✓ |  | 33.3 | 10.0 | · | 7.1 | · | · | 25.0 |  | · | – | · |
| 126 | `IkinciEkranGridSatirYaziTipi` | varchar(10) | ✓ |  | 33.3 | 10.0 | · | 7.1 | · | · | 25.0 |  | · | – | · |
| 127 | `KalanBoyut` | int | ✓ |  | **83.3** | 20.0 | · | 35.7 | · | **50.0** | 25.0 |  | · | – | · |
| 128 | `YazarKasaBankaId` | int | ✓ | ÖKC kart ödemelerinin yazılacağı BANKAKART. | 33.3 | **70.0** | 6.7 | 7.1 | · | **50.0** | · |  | · | – | · |
| 129 | `AraAsamaBarkodYazdir` | bit | ✓ |  | · | · | · | · | · | · | · |  | 25.0 | – | 14.3 |
| 130 | `AraAsamaYazici` | nvarchar(50) | ✓ |  | · | · | · | · | 12.5 | · | · |  | 33.3 | – | 28.6 |
| 131 | `AraAsamaYazdirmaSablon` | nvarchar(50) | ✓ |  | · | · | · | · | 12.5 | · | · |  | 33.3 | – | 28.6 |
| 132 | `AraAsamaYazdirmaAdet` | int | ✓ |  | · | · | · | · | 12.5 | · | · |  | 33.3 | – | **57.1** |
| 133 | `LokasyonTakibiYap` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 134 | `LokasyonTakibiDetayli` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 135 | `MusteriEkraniHazirlananButonEni` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 136 | `MusteriEkraniHazirlananButonBoyu` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 137 | `MusteriEkraniHazirlananButonYaziBoyutu` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 138 | `MusteriEkraniHazirlananButonYaziTipi` | varchar(10) | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 139 | `MusteriEkraniHazirButonEni` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 140 | `MusteriEkraniHazirButonBoyu` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 141 | `MusteriEkraniHazirButonYaziBoyutu` | int | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 142 | `MusteriEkraniHazirButonYaziTipi` | varchar(10) | ✓ |  | 16.7 | 15.0 | · | · | · | · | · |  | · | – | · |
| 143 | `MutfakEkraniFormEni` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 144 | `MutfakEkraniFormBoyu` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 145 | `MutfakEkraniFormYaziBoyutu` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 146 | `MutfakEkraniFormYaziTipi` | varchar(10) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 147 | `YeniCariyiOtomatikSec` | bit | ✓ |  | **66.7** | · | · | · | · | · | · |  | · | – | · |
| 148 | `CariKartVarsayilanUlke` | int | ✓ |  | · | **70.0** | · | · | · | · | 25.0 |  | · | – | · |
| 149 | `CariKartVarsayilanSehir` | int | ✓ |  | 16.7 | **70.0** | · | · | · | · | 25.0 |  | · | – | · |
| 150 | `YazdirmadanOnceSor` | bit | ✓ |  | 16.7 | · | · | 7.1 | · | · | · |  | · | – | · |
| 151 | `VarsayilanMailAdresi` | nvarchar(100) | ✓ | Kullanıcının gönderici e-posta adresi (__MailAdresleriniGetir). | · | · | · | · | · | · | · |  | · | – | · |
| 152 | `SiparisKaydetOtomatikRezervYapsin` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 153 | `SiparisKaydetOtomatikRezervSonrasiUretimlerOlussun` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 154 | `FaturadaLokasyonlariSevkBarkodOlarakKullan` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 155 | `AltURetimlereZorunluBirak` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 156 | `YazarKasaGondermeOnayi` | bit | ✓ | ÖKC'ye göndermeden önce onay sor. | · | 5.0 | · | 7.1 | · | · | · |  | · | – | · |
| 157 | `ParcaliToplamBoyut` | int | ✓ |  | **66.7** | 5.0 | 3.3 | · | · | · | · |  | · | – | · |
| 158 | `ParcaliOdenenTutarBoyut` | int | ✓ |  | **66.7** | 5.0 | 3.3 | · | · | · | · |  | · | – | · |
| 159 | `ParcaliKalanTutarBoyut` | int | ✓ |  | **66.7** | 5.0 | 3.3 | · | · | · | · |  | · | – | · |
| 160 | `ParcaliSecilenlerBoyut` | int | ✓ |  | **66.7** | 5.0 | 3.3 | · | · | · | · |  | · | – | · |
| 161 | `ParcaliSayiGirisBoyut` | int | ✓ |  | **66.7** | 5.0 | 3.3 | · | · | · | · |  | · | – | · |
| 162 | `UretimAsamaFiltresiTemizle` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 163 | `EFaturaKullanir` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 164 | `MasaCikisiHesapYazdir` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 165 | `CariListesiGuncelle` | bit | ✓ |  | 33.3 | · | · | 7.1 | · | · | · |  | · | – | · |
| 166 | `ParcalidaYazarKasaKullan` | bit | ✓ | Parçalı ödemede de ÖKC kullan. | 33.3 | **70.0** | 3.3 | 7.1 | · | **50.0** | · |  | · | – | · |
| 167 | `IBarkodYazdir` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 167 | `IseBaslaBarkodYazdir` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 168 | `IseBaslaYazici` | nvarchar(50) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 169 | `IseBaslaYazdirmaSablon` | nvarchar(50) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 170 | `IseBaslaYazdirmaAdet` | int | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 171 | `TrendyolYemekBaslat` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 172 | `HuginTaksitSayisi` | int | ✓ | Hugin taksit sayısı. | · | **90.0** | · | 7.1 | · | · | · |  | · | – | · |
| 173 | `PAVOIp` | varchar(50) | ✓ | Pavo ÖKC/POS cihazının yerel ağ IP'si. | 33.3 | **100.0** | 6.7 | 7.1 | · | **50.0** | · |  | · | – | · |
| 174 | `PAVOSN` | varchar(50) | ✓ | Pavo cihaz seri no ('PAV…'). | 33.3 | **100.0** | 6.7 | 7.1 | · | **50.0** | · |  | · | – | · |
| 175 | `PAVOTS` | bigint | ✓ | Pavo işlem sıra numarası (cihaza gönderilen son istek sırası). Zaman karşılaştırmasıyla doğrulandı: Altın'da 12→13 Kasım arasında 20 kullanıcı satırının hepsinde aynı miktar arttı (+207, 87.846→88.053). Sayaç ortak; her istekten sonra bütün satırlara yazılıyor. | 33.3 | **100.0** | 6.7 | · | · | **50.0** | · |  | · | – | · |
| 176 | `ParaCekmecesiComPort` | nvarchar(50) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 177 | `HayvanKesimTeraziComPort` | nvarchar(50) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 178 | `FaturaTeraziComport` | nvarchar(50) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 179 | `YemeksepetiV2Baslat` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 180 | `KullaniciBazliVardiya` | bit | ✓ | 1 = her kullanıcının kendi vardiyası, 0 = ortak vardiya (__FaturaIslemleri FATURA.Rota'yı buna göre seçer). | 33.3 | · | · | · | · | · | · |  | · | – | · |
| 181 | `AlisFiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · |  | · | – | · |
| 182 | `InposAppNo` | varchar(50) | ✓ | Inpos uygulama no. | · | · | 3.3 | 7.1 | · | · | · |  | · | – | · |
| 183 | `InposSicilNo` | varchar(50) | ✓ | Inpos mali sicil no. | · | · | 3.3 | 7.1 | · | · | · |  | · | – | · |
| 184 | `InposIp` | varchar(50) | ✓ | Inpos cihaz IP'si (V1, V2). | · | · | 3.3 | 7.1 | · | · | · |  | · | – | · |
| 185 | `InposPort` | varchar(50) | ✓ | Inpos port (59000). | · | · | 3.3 | 7.1 | · | · | · |  | · | – | · |
| 186 | `ParcaliSevkiyat` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 187 | `FaturaSonrasiIslemler` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 188 | `PosaSadeceAciklamaGonder` | bit | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 189 | `AvansliCalis` | bit | ✓ | Avanslı çalışma (V21). | 16.7 | · | · | · | · | · | · |  | · | – | · |
| 190 | `PAVOYazici` | varchar(50) | ✓ |  | · | · | · | · | · | · | · |  | · | – | · |
| 192 | `EtiketModu` | bit | ✓ |  | · | · | · | · | · | – | · | – | · | – | · |
| 193 | `OdeAlMerchant` | varchar(50) | ✓ |  | – | · | – | – | · | – | · | – | – | – | – |
| 194 | `OdeAlSecret` | varchar(100) | ✓ |  | – |  | – | – |  | – |  | – | – | – | – |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `IhlalliStokGrubu_FID` → ❓ _hedef bulunamadı_
- `Kullanici_FID` → ❓ _hedef bulunamadı_
- `AlisFiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SECENEKLER"] -->|AlisFiyatGrubu_FID| n1["FIYATGRUBU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (14):** [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__KarsilanmisSiparislerinSevkBarkodlari](../prosedurler/__KarsilanmisSiparislerinSevkBarkodlari.md), [__MailAdresleriniGetir](../prosedurler/__MailAdresleriniGetir.md), [__SevkiyatBarkodInsert](../prosedurler/__SevkiyatBarkodInsert.md), [__SevkiyatBarkodSilGuncelle](../prosedurler/__SevkiyatBarkodSilGuncelle.md), [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md), [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md), [__SiparisKoliAdetBul](../prosedurler/__SiparisKoliAdetBul.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md), [__URETIM_INSERT](../triggerlar/__URETIM_INSERT.md), [__URETIM_UPDATE](../triggerlar/__URETIM_UPDATE.md), [__UrunToplamaOnayiVer](../prosedurler/__UrunToplamaOnayiVer.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SECENEKLER | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | min `1` · max `1003` |
    | Rest·Altın | 100.0% | 20 | min `1` · max `20` |
    | Sip·V1 | 100.0% | 30 | min `1` · max `30` |
    | Rest·V2 | 100.0% | 14 | min `1` · max `14` |
    | Mezb·V3 | 100.0% | 8 | min `1` · max `2005` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 4 | min `1` · max `4` |
    | Ürt·Elitra | 100.0% | 12 | min `1` · max `12` |
    | Ürt·Brango | 100.0% | 7 | min `1` · max `7` |

??? abstract "HayvanKesimTeraziMarkasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 75.0% | 3 | `Baykon BX-25` (3); `Baster-Otomatik` (2); `TemBT1TA-Surekli` (1) |

??? abstract "FaturaTeraziMarkasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 75.0% | 3 | `Baykon BX-25` (3); `Baster-Otomatik` (2); `TemBT1TA-Surekli` (1) |

??? abstract "HizliSatisTeraziMarkasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 5.0% | 1 | `Digi-Ds700` (1) |
    | Mezb·V3 | 12.5% | 1 | `Digi-Ds700` (1) |

??? abstract "HizliSatisTeraziComPort"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 25.0% | 1 | `COM1` (2) |

??? abstract "SevkiyatTeraziComPort"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 62.5% | 1 | `COM1` (5) |

??? abstract "SevkiyatYazici"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 26.7% | 6 | `Gainscha GA-2408T` (2); `Argox OS-214 plus series PPLA (17 yönlendirildi)` (2); `Argox OS-214 plus series PPLA (3 yönlendirildi)` (1); `ET0021B74DF589 (21 yönlendirildi)` (1); `Gainscha GS-2406T PLUS` (1); `Gainscha GA-2408T (22 yönlendirildi)` (1) |
    | Mezb·V3 | 100.0% | 3 | `BARKOD` (6); `Microsoft Print to PDF` (1); `Gprinter GP-1125D` (1) |
    | Ürt·Elitra | 50.0% | 4 | `BARKOD` (3); `DEPO_BARKOD` (1); `\\Uretim\barkod` (1); `Godex EZ-1105` (1) |
    | Ürt·Brango | 28.6% | 2 | `Microsoft Print to PDF` (1); `Gainscha GI-2408T_USB` (1) |

??? abstract "SevkiyatYazdirmaSablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 26.7% | 4 | `İrsaliye\İrsaliye_Seribarkod_40x30.frx` (5); `İrsaliye\İrsaliye_Seribarkod_40x30 - Kopya.frx` (1); `İrsaliye\İrsaliye_Seribarkod_40x30 - Kopya 1.frx` (1); `Fatura\Satış_Faturası_Proforma_fiyatsız.frx` (1) |
    | Mezb·V3 | 100.0% | 6 | `Toplu Giriş\Toplu_İslem_Barkodu_Ean.frx` (2); `Barkod_BB_KARKAS10x30_.frx` (2); `BB_Kantar_Barkod\Barkod_BB_KARKAS_25x255.frx` (1); `Kucukbas_Parca_Barkod_25X255.frx` (1); `KB_Kantar_Barkod\Kucukbas_Parca_Barkod_25X255.frx` (1); `BB_Kantar_Barkod\Barkod_BB_TEKLİ_25x255.frx` (1) |
    | Ürt·Elitra | 58.3% | 4 | `Ürün_Paketleme\Barkod_Ürün_Pake_120x90.frx` (4); `Ürün_Paketleme\Logosuz_Barkod_120x90.frx` (1); `475` (1); `Ara Asama\Ara_Asama_Barkod_80x40.frx` (1) |
    | Ürt·Brango | 28.6% | 1 | `Üretim_Barkod\Çelik_Kapı_Barkod_TR.frx` (2) |

??? abstract "SevkiyatYazdirmaAdet"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 23.3% | 1 | `1` (7) |
    | Mezb·V3 | 100.0% | 2 | `1` (5); `2` (3) |
    | Ürt·Elitra | 58.3% | 1 | `1` (7) |
    | Ürt·Brango | 28.6% | 1 | `1` (2) |

??? abstract "SevkiyatYazdir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 23.3% | 1 | `1` (7) |
    | Mezb·V3 | 100.0% | 1 | `1` (8) |
    | Ürt·Elitra | 50.0% | 1 | `1` (6) |
    | Ürt·Brango | 28.6% | 1 | `1` (2) |

??? abstract "SevkiyatTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Normal Sevkiyat` (1) |
    | Sip·V1 | 100.0% | 1 | `Normal Sevkiyat` (30) |
    | Mezb·V3 | 37.5% | 1 | `Tartılı Sevkiyat` (3) |
    | Topt·V8 | 50.0% | 1 | `Tartılı Sevkiyat` (1) |
    | eTic·Adım | 75.0% | 1 | `Normal Sevkiyat` (3) |
    | Ürt·Elitra | 91.7% | 1 | `Normal Sevkiyat` (11) |
    | Ürt·Brango | 85.7% | 1 | `Normal Sevkiyat` (6) |

??? abstract "ButikArayuz"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.3% | 1 | `Tekli` (1) |
    | Mezb·V3 | 12.5% | 1 | `Tekli` (1) |
    | Ürt·Elitra | 75.0% | 1 | `Tekli` (9) |
    | Ürt·Brango | 71.4% | 1 | `Tekli` (5) |

??? abstract "UretimGirisSevkBarkod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.3% | 1 | `1` (1) |
    | Mezb·V3 | 25.0% | 1 | `1` (2) |
    | Topt·V8 | 50.0% | 1 | `1` (1) |
    | eTic·Adım | 75.0% | 1 | `1` (3) |
    | Ürt·Elitra | 25.0% | 1 | `1` (3) |
    | Ürt·Brango | 85.7% | 1 | `1` (6) |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | min `1` · max `13` |
    | Rest·Altın | 90.0% | 18 | min `1` · max `18` |
    | Sip·V1 | 100.0% | 30 | min `1` · max `72` |
    | Rest·V2 | 100.0% | 14 | min `1` · max `14` |
    | Mezb·V3 | 100.0% | 8 | min `1` · max `10` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 4 | min `1` · max `4` |
    | Ürt·Elitra | 100.0% | 12 | min `1` · max `14` |
    | Ürt·Brango | 100.0% | 7 | min `1` · max `1015` |

??? abstract "GeraPosCalismaSekli"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 85.0% | 1 | `1` (17) |
    | Rest·V2 | 100.0% | 1 | `1` (14) |
    | eTic·Adım | 50.0% | 1 | `1` (2) |

??? abstract "VarsayilanAsama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 25.0% | 2 | `-3` (1); `-4` (1) |
    | Ürt·Elitra | 25.0% | 3 | `11` (1); `1` (1); `-2` (1) |
    | Ürt·Brango | 28.6% | 2 | `1` (1); `6` (1) |

??? abstract "UrunPaketlemeSevkBarkod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.3% | 1 | `1` (1) |
    | Ürt·Elitra | 66.7% | 1 | `1` (8) |

??? abstract "SiparisDepoMEvcutlari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 12.5% | 1 | `1` (1) |

??? abstract "VarsayilanCariTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 12.5% | 1 | `Alıcı/Satıcı` (1) |

??? abstract "DetaysizPaketleme"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.3% | 1 | `1` (1) |
    | Ürt·Elitra | 75.0% | 1 | `1` (9) |

??? abstract "TakimFiyatlariToplansinMi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.3% | 1 | `1` (1) |
    | Ürt·Elitra | 16.7% | 1 | `1` (2) |

??? abstract "HFiyatGoster"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 25.0% | 1 | `1` (1) |

??? abstract "GeraPOSLogoGoster"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 5.0% | 1 | `1` (1) |
    | eTic·Adım | 25.0% | 1 | `1` (1) |

??? abstract "GeraPOSButonTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Ozel` (1) |
    | Rest·Altın | 15.0% | 1 | `Ozel` (3) |

??? abstract "GeraPOSKButonTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Ozel` (1) |
    | Rest·Altın | 15.0% | 1 | `Ozel` (3) |

??? abstract "GeraPOSAKButonTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Ozel` (1) |
    | Rest·Altın | 15.0% | 1 | `Ozel` (3) |

??? abstract "GeraPOSOButonTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Ozel` (1) |
    | Rest·Altın | 15.0% | 1 | `Ozel` (3) |

??? abstract "GeraPOSGenelButonEn"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 2 | `90` (2); `85` (1) |

??? abstract "GeraPOSGenelButonBoy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 2 | `90` (2); `85` (1) |

??? abstract "GeraPOSGenelButonFont"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `10` (1) |
    | Rest·Altın | 15.0% | 1 | `10` (3) |

??? abstract "GeraPOSGenelYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Bold` (1) |
    | Rest·Altın | 15.0% | 1 | `Bold` (3) |

??? abstract "GeraPOSKategoriButonEn"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSKategoriButonBoy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSKategoriButonFont"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `15` (1) |
    | Rest·Altın | 15.0% | 1 | `10` (3) |

??? abstract "GeraPOSKategoriYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Bold` (1) |
    | Rest·Altın | 15.0% | 1 | `Bold` (3) |

??? abstract "GeraPOSAKategoriButonEn"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 2 | `90` (2); `110` (1) |

??? abstract "GeraPOSAKategoriButonBoy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 2 | `90` (2); `110` (1) |

??? abstract "GeraPOSAKategoriButonFont"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `18` (1) |
    | Rest·Altın | 15.0% | 1 | `10` (3) |

??? abstract "GeraPOSAKategoriYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Bold` (1) |
    | Rest·Altın | 15.0% | 1 | `Bold` (3) |

??? abstract "GeraPOSOdemeButonEn"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 2 | `90` (2); `110` (1) |

??? abstract "GeraPOSOdemeButonBoy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `60` (1) |
    | Rest·Altın | 15.0% | 2 | `90` (2); `110` (1) |

??? abstract "GeraPOSOdemeButonFont"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `9` (1) |
    | Rest·Altın | 15.0% | 1 | `10` (3) |

??? abstract "GeraPOSOdemeYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Bold` (1) |
    | Rest·Altın | 45.0% | 1 | `Bold` (9) |

??? abstract "GeraPOSMasaButonEn"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 55.0% | 3 | `150` (9); `110` (1); `105` (1) |

??? abstract "GeraPOSMasaButonBoy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 55.0% | 3 | `150` (9); `110` (1); `105` (1) |

??? abstract "GeraPOSMasaButonFont"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `10` (1) |
    | Rest·Altın | 55.0% | 2 | `15` (9); `11` (2) |

??? abstract "GeraPOSMasaYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Bold` (1) |
    | Rest·Altın | 45.0% | 1 | `Bold` (9) |

??? abstract "NakitGoster"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `1` (2) |

??? abstract "GridBaslikYaziBoyutu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 2 | `15` (1); `20` (1) |
    | Rest·Altın | 10.0% | 2 | `10` (1); `11` (1) |
    | Rest·V2 | 7.1% | 1 | `15` (1) |
    | eTic·Adım | 25.0% | 1 | `11` (1) |

??? abstract "GridBaslikYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `Normal` (2) |
    | Rest·Altın | 10.0% | 1 | `Normal` (2) |
    | Rest·V2 | 7.1% | 1 | `Normal` (1) |
    | eTic·Adım | 25.0% | 1 | `Normal` (1) |

??? abstract "GridSatirYaziBoyutu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 2 | `15` (1); `20` (1) |
    | Rest·Altın | 10.0% | 2 | `14` (1); `16` (1) |
    | Rest·V2 | 7.1% | 1 | `17` (1) |
    | eTic·Adım | 25.0% | 1 | `16` (1) |

??? abstract "GridSatirYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `Normal` (2) |
    | Rest·Altın | 10.0% | 1 | `Bold` (2) |
    | Rest·V2 | 7.1% | 1 | `Normal` (1) |
    | eTic·Adım | 25.0% | 1 | `Bold` (1) |

??? abstract "YazicidanTekCiktiAl"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 90.0% | 1 | `1` (18) |
    | Sip·V1 | 6.7% | 1 | `1` (2) |
    | Rest·V2 | 92.9% | 1 | `1` (13) |

??? abstract "GeraPOSPTButonEn"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSPTButonBoy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSPTButonFont"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSURCTButonEn"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSURCTButonBoy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSURCTButonFont"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `10` (1) |
    | Rest·Altın | 15.0% | 1 | `10` (3) |

??? abstract "GeraPOSURCTGrupButonEn"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSURCTGrupButonBoy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSURCTGrupButonFont"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `10` (1) |
    | Rest·Altın | 15.0% | 1 | `10` (3) |

??? abstract "GeraPOSURCTUrunButonEn"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSURCTUrunButonBoy"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "GeraPOSURCTUrunButonFont"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `10` (1) |
    | Rest·Altın | 15.0% | 1 | `10` (3) |

??? abstract "ToplamBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 83.3% | 3 | `12` (3); `28` (1); `20` (1) |
    | Rest·Altın | 20.0% | 1 | `12` (4) |
    | Rest·V2 | 35.7% | 1 | `12` (5) |
    | Topt·V8 | 50.0% | 1 | `12` (1) |
    | eTic·Adım | 25.0% | 1 | `12` (1) |

??? abstract "IndirimBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 83.3% | 3 | `12` (3); `18` (1); `14` (1) |
    | Rest·Altın | 20.0% | 1 | `12` (4) |
    | Rest·V2 | 35.7% | 2 | `12` (4); `11` (1) |
    | Topt·V8 | 50.0% | 1 | `12` (1) |
    | eTic·Adım | 25.0% | 1 | `12` (1) |

??? abstract "TahsilEdilmisBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 83.3% | 2 | `10` (4); `21` (1) |
    | Rest·Altın | 20.0% | 1 | `10` (4) |
    | Rest·V2 | 35.7% | 1 | `10` (5) |
    | Topt·V8 | 50.0% | 1 | `10` (1) |
    | eTic·Adım | 25.0% | 1 | `10` (1) |

??? abstract "NetToplamBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 83.3% | 5 | `27` (1); `20` (1); `30` (1); `26` (1); `32` (1) |
    | Rest·Altın | 20.0% | 4 | `29` (1); `22` (1); `30` (1); `31` (1) |
    | Rest·V2 | 35.7% | 4 | `12` (2); `20` (1); `14` (1); `37` (1) |
    | Topt·V8 | 50.0% | 1 | `12` (1) |
    | eTic·Adım | 25.0% | 1 | `31` (1) |

??? abstract "FaturaBilgisiGoster"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 1 | `1` (4) |

??? abstract "CallerIDMarkasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 1 | `gCallerID` (4) |
    | Rest·Altın | 70.0% | 2 | `gCallerID` (13); `CallerID` (1) |
    | Sip·V1 | 6.7% | 1 | `gCallerID` (2) |
    | Rest·V2 | 7.1% | 1 | `gCallerID` (1) |
    | Topt·V8 | 50.0% | 1 | `gCallerID` (1) |
    | eTic·Adım | 25.0% | 1 | `CallerID` (1) |

??? abstract "HuginFiscalID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 15.0% | 1 | `FT[8 hane]` (3) |
    | Rest·V2 | 7.1% | 1 | `FT[8 hane]` (1) |

??? abstract "HuginTcpPort"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 15.0% | 1 | `4444` (3) |
    | Rest·V2 | 7.1% | 1 | `4444` (1) |

??? abstract "HuginIp"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 15.0% | 1 | `192.168.1.233` (3) |
    | Rest·V2 | 7.1% | 1 | `192.168.1.195` (1) |

??? abstract "YazarKasaKullan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `1` (2) |
    | Rest·Altın | 100.0% | 1 | `1` (20) |
    | Sip·V1 | 3.3% | 1 | `1` (1) |
    | Rest·V2 | 7.1% | 1 | `1` (1) |
    | Topt·V8 | 50.0% | 1 | `1` (1) |

??? abstract "YazarKasaId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 2 | `6` (2); `-1` (2) |
    | Rest·Altın | 70.0% | 1 | `6` (14) |
    | Sip·V1 | 6.7% | 2 | `6` (1); `-1` (1) |
    | Rest·V2 | 7.1% | 1 | `6` (1) |
    | Topt·V8 | 50.0% | 1 | `6` (1) |
    | eTic·Adım | 25.0% | 1 | `-1` (1) |

??? abstract "VarsayilanCariBorcIzni"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·V2 | 7.1% | 1 | `1` (1) |
    | Topt·V8 | 50.0% | 1 | `1` (1) |

??? abstract "NegatifStokSatis"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 1 | `1` (4) |
    | Rest·Altın | 70.0% | 1 | `1` (14) |
    | Sip·V1 | 6.7% | 1 | `1` (2) |
    | Rest·V2 | 7.1% | 1 | `1` (1) |
    | Topt·V8 | 50.0% | 1 | `1` (1) |
    | eTic·Adım | 25.0% | 1 | `1` (1) |

??? abstract "IslemSonuAdisyonDagit"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 50.0% | 1 | `1` (3) |
    | Rest·Altın | 70.0% | 1 | `1` (14) |
    | Sip·V1 | 6.7% | 1 | `1` (2) |
    | Rest·V2 | 7.1% | 1 | `1` (1) |
    | Topt·V8 | 50.0% | 1 | `1` (1) |
    | eTic·Adım | 25.0% | 1 | `1` (1) |

??? abstract "IkinciEkranGridBaslikYaziBoyutu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `10` (2) |
    | Rest·Altın | 10.0% | 1 | `10` (2) |
    | Rest·V2 | 7.1% | 1 | `15` (1) |
    | eTic·Adım | 25.0% | 1 | `10` (1) |

??? abstract "IkinciEkranGridBaslikYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `Normal` (2) |
    | Rest·Altın | 10.0% | 1 | `Normal` (2) |
    | Rest·V2 | 7.1% | 1 | `Normal` (1) |
    | eTic·Adım | 25.0% | 1 | `Normal` (1) |

??? abstract "IkinciEkranGridSatirYaziBoyutu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `10` (2) |
    | Rest·Altın | 10.0% | 1 | `10` (2) |
    | Rest·V2 | 7.1% | 1 | `22` (1) |
    | eTic·Adım | 25.0% | 1 | `10` (1) |

??? abstract "IkinciEkranGridSatirYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `Normal` (2) |
    | Rest·Altın | 10.0% | 1 | `Normal` (2) |
    | Rest·V2 | 7.1% | 1 | `Normal` (1) |
    | eTic·Adım | 25.0% | 1 | `Normal` (1) |

??? abstract "KalanBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 83.3% | 1 | `10` (5) |
    | Rest·Altın | 20.0% | 1 | `10` (4) |
    | Rest·V2 | 35.7% | 1 | `10` (5) |
    | Topt·V8 | 50.0% | 1 | `10` (1) |
    | eTic·Adım | 25.0% | 1 | `10` (1) |

??? abstract "YazarKasaBankaId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 2 | `1029` (1); `1030` (1) |
    | Rest·Altın | 70.0% | 1 | `1` (14) |
    | Sip·V1 | 6.7% | 2 | `2` (1); `5` (1) |
    | Rest·V2 | 7.1% | 1 | `1` (1) |
    | Topt·V8 | 50.0% | 1 | `1` (1) |

??? abstract "AraAsamaBarkodYazdir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 25.0% | 1 | `1` (3) |
    | Ürt·Brango | 14.3% | 1 | `1` (1) |

??? abstract "AraAsamaYazici"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 12.5% | 1 | `Microsoft Print to PDF` (1) |
    | Ürt·Elitra | 33.3% | 3 | `DEPO_BARKOD` (2); `BARKOD` (1); `Microsoft XPS Document Writer` (1) |
    | Ürt·Brango | 28.6% | 2 | `RP4xx Series 200DPI TSC` (1); `Microsoft Print to PDF` (1) |

??? abstract "AraAsamaYazdirmaSablon"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 12.5% | 1 | `URTBARKOD\111-LOGOLU_TR_100x100.frx` (1) |
    | Ürt·Elitra | 33.3% | 3 | `Ara Asama\Ara_Asama_Barkod_80x40.frx` (2); `Ara_Asama_Barkod_90x140.frx` (1); `Ara Asama\Ara_Asama80x40.frx` (1) |
    | Ürt·Brango | 28.6% | 1 | `Üretim_Ara_Asama\ARA_ASAMA_BARKOD.frx` (2) |

??? abstract "AraAsamaYazdirmaAdet"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 12.5% | 1 | `1` (1) |
    | Ürt·Elitra | 33.3% | 1 | `1` (4) |
    | Ürt·Brango | 57.1% | 1 | `1` (4) |

??? abstract "MusteriEkraniHazirlananButonEni"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `250` (1) |
    | Rest·Altın | 15.0% | 1 | `250` (3) |

??? abstract "MusteriEkraniHazirlananButonBoyu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `120` (1) |
    | Rest·Altın | 15.0% | 1 | `120` (3) |

??? abstract "MusteriEkraniHazirlananButonYaziBoyutu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `10` (1) |
    | Rest·Altın | 15.0% | 1 | `10` (3) |

??? abstract "MusteriEkraniHazirlananButonYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Bold` (1) |
    | Rest·Altın | 15.0% | 1 | `Bold` (3) |

??? abstract "MusteriEkraniHazirButonEni"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `250` (1) |
    | Rest·Altın | 15.0% | 1 | `250` (3) |

??? abstract "MusteriEkraniHazirButonBoyu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "MusteriEkraniHazirButonYaziBoyutu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `90` (1) |
    | Rest·Altın | 15.0% | 1 | `90` (3) |

??? abstract "MusteriEkraniHazirButonYaziTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `Bold` (1) |
    | Rest·Altın | 15.0% | 1 | `Bold` (3) |

??? abstract "YeniCariyiOtomatikSec"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 1 | `1` (4) |

??? abstract "CariKartVarsayilanUlke"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 70.0% | 2 | `-1` (13); `223` (1) |
    | eTic·Adım | 25.0% | 1 | `223` (1) |

??? abstract "CariKartVarsayilanSehir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `3711` (1) |
    | Rest·Altın | 70.0% | 2 | `-1` (13); `3711` (1) |
    | eTic·Adım | 25.0% | 1 | `3711` (1) |

??? abstract "YazdirmadanOnceSor"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `1` (1) |
    | Rest·V2 | 7.1% | 1 | `1` (1) |

??? abstract "YazarKasaGondermeOnayi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 5.0% | 1 | `1` (1) |
    | Rest·V2 | 7.1% | 1 | `1` (1) |

??? abstract "ParcaliToplamBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 3 | `12` (2); `20` (1); `22` (1) |
    | Rest·Altın | 5.0% | 1 | `19` (1) |
    | Sip·V1 | 3.3% | 1 | `12` (1) |

??? abstract "ParcaliOdenenTutarBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 3 | `12` (2); `21` (1); `22` (1) |
    | Rest·Altın | 5.0% | 1 | `20` (1) |
    | Sip·V1 | 3.3% | 1 | `12` (1) |

??? abstract "ParcaliKalanTutarBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 3 | `12` (2); `20` (1); `30` (1) |
    | Rest·Altın | 5.0% | 1 | `20` (1) |
    | Sip·V1 | 3.3% | 1 | `12` (1) |

??? abstract "ParcaliSecilenlerBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 2 | `20` (2); `12` (2) |
    | Rest·Altın | 5.0% | 1 | `30` (1) |
    | Sip·V1 | 3.3% | 1 | `12` (1) |

??? abstract "ParcaliSayiGirisBoyut"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 66.7% | 4 | `20` (1); `22` (1); `11` (1); `12` (1) |
    | Rest·Altın | 5.0% | 1 | `10` (1) |
    | Sip·V1 | 3.3% | 1 | `12` (1) |

??? abstract "CariListesiGuncelle"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `1` (2) |
    | Rest·V2 | 7.1% | 1 | `1` (1) |

??? abstract "ParcalidaYazarKasaKullan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `1` (2) |
    | Rest·Altın | 70.0% | 1 | `1` (14) |
    | Sip·V1 | 3.3% | 1 | `1` (1) |
    | Rest·V2 | 7.1% | 1 | `1` (1) |
    | Topt·V8 | 50.0% | 1 | `1` (1) |

??? abstract "HuginTaksitSayisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 90.0% | 1 | `1` (18) |
    | Rest·V2 | 7.1% | 1 | `1` (1) |

??? abstract "PAVOIp"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 2 | `192.168.2.244` (1); `192.168.1.3` (1) |
    | Rest·Altın | 100.0% | 1 | `192.168.1.213` (20) |
    | Sip·V1 | 6.7% | 2 | `192.168.1.215` (1); `192.168.1.187` (1) |
    | Rest·V2 | 7.1% | 1 | `192.168.1.187` (1) |
    | Topt·V8 | 50.0% | 1 | `192.168.1.37` (1) |

??? abstract "PAVOSN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 2 | `PAV[9 hane]` (2) |
    | Rest·Altın | 100.0% | 1 | `PAV[9 hane]` (20) |
    | Sip·V1 | 6.7% | 2 | `PAV[9 hane]` (2) |
    | Rest·V2 | 7.1% | 1 | `PAV[9 hane]` (1) |
    | Topt·V8 | 50.0% | 1 | `PAV[9 hane]` (1) |

??? abstract "PAVOTS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 2 | `49794` (1); `65440` (1) |
    | Rest·Altın | 100.0% | 5 | `88053` (16); `54213` (1); `78352` (1); `88055` (1); `88057` (1) |
    | Sip·V1 | 6.7% | 2 | `708` (1); `71` (1) |
    | Topt·V8 | 50.0% | 1 | `150` (1) |

??? abstract "KullaniciBazliVardiya"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.3% | 1 | `1` (2) |

??? abstract "InposAppNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.3% | 1 | `89592` (1) |
    | Rest·V2 | 7.1% | 1 | `89592` (1) |

??? abstract "InposSicilNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.3% | 1 | `SD[10 hane]` (1) |
    | Rest·V2 | 7.1% | 1 | `SD[10 hane]` (1) |

??? abstract "InposIp"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.3% | 1 | `192.168.1.171` (1) |
    | Rest·V2 | 7.1% | 1 | `192.168.1.95` (1) |

??? abstract "InposPort"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 3.3% | 1 | `59000` (1) |
    | Rest·V2 | 7.1% | 1 | `59000` (1) |

??? abstract "AvansliCalis"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.7% | 1 | `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 6 | 2026-10-20 07:38:24 |
| Rest·Altın | restoran | 20 | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | 30 | 2026-10-13 12:32:17 |
| Rest·V2 | restoran | 14 | 2026-10-13 12:32:40 |
| Mezb·V3 | mezbaha | 8 | 2026-11-13 08:52:08 |
| Topt·V8 | toptan | 2 | 2026-08-25 12:01:59 |
| eTic·Adım | eticaret | 4 | 2026-10-31 10:03:33 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:12 |
| Ürt·Elitra | uretim | 12 | 2026-09-22 10:09:16 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 7 | 2026-10-06 23:35:39 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SECENEKLER.md`</small>
