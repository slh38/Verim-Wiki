# SECENEK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Verim çekirdeğinin firma geneli seçenekleri; her DB'de tek satır (Secenek_ID = 1): varsayılan KDV, sistem dövizi, fatura KDV dahil/hariç, maliyet yöntemi, fiyat grupları, barkod üretimi, yedekleme, POS çalışma şekli, sipariş durumu, risk limiti.

## Açıklama

## Not

`SECENEK` çekirdek ve firma geneli. 🟧 `__SECENEKLER` kullanıcı/terminal başına, 🟧 `__FIRMASECENEKLER` ise yerel firma ayarlarını tutuyor (TürkVet kullanıcısı, kulak numarası önekleri). **API için:** Fiyatın KDV dahil mi hariç mi girildiği (`SATISFTRKDV`) ve maliyet yöntemi (`MALIYETTURU`) buradan okunmalı; sektöre göre farklı.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Secenek_ID` 🔑 identity | int |  | Hep 1. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `KDVORANI` | float | ✓ | Varsayılan KDV oranı (V21/Altın/V2 10, V1/V8 20, V3 1). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | · | **100.0** | **100.0** |
| 3 | `SISTEMDOVIZI` | varchar(5) | ✓ | 'TL'. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `DBGRID1` | float | ✓ | Izgara renkleri (Delphi renk kodu); DBGRID2/3 benzer. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 5 | `DBGRID2` | float | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 6 | `FATURACHAR` | smallint | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `BUGUNRAPOR` | bit | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 8 | `BIRIMFIYATFRM` | varchar(10) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 9 | `ALISFTRKDV` | varchar(20) | ✓ | Alış faturası fiyat girişi: 'Kdv_Haric' (her yerde). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 10 | `SATISFTRKDV` | varchar(20) | ✓ | Satış faturası fiyat girişi: 'Kdv_Dahil' (V21, Altın, V1, V2) / 'Kdv_Haric' (V3, V8).<br>**restoran:** KDV dahil fiyat.<br>**eticaret:** KDV dahil fiyat.<br>**siparis:** KDV dahil fiyat.<br>**mezbaha:** KDV hariç fiyat.<br>**toptan:** KDV hariç fiyat. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 11 | `SERINOCHAR` | smallint | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 12 | `MALIYETTURU` | varchar(20) | ✓ | Maliyet yöntemi: 'Fifo' (V21, V3), 'Son Alış Fiyatı' (Altın, V2), 'Alışların Ortalaması' (V1). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 13 | `KASATARIH` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 14 | `STOKSEVIYE` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 15 | `DEPOKONTROL` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 16 | `URETIMFSKDV` | varchar(20) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 17 | `DBGRID3` | float | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | · | · |
| 18 | `STOKKDVDURUMU` | varchar(20) | ✓ | Stok kartı fiyatlarının KDV durumu (V1 dahil, diğerleri hariç). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 19 | `ALISHESAPLAMA` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 20 | `TOPLAMLAR` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 21 | `TEVK_PAYI` | float | ✓ | Varsayılan tevkifat payı (2). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 22 | `TEVK_PAYDASI` | float | ✓ | Varsayılan tevkifat paydası (3) → 2/3. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 23 | `OZELKODKULLAN` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 24 | `ALISFIYATIUYARISI` | bit | ✓ |  | · | · | · | · | · | · | · | **100.0** | · | · | · |
| 25 | `MASRAFCARILERI` | bit | ✓ | Masraf carilerinin bakiyesi işlensin mi. Değişince TGR_SECENEK_After_Update tüm CRK_Masraf carilerin toplamını yeniden hesaplar. | · | · | · | · | · | · | · | · | · | · | · |
| 26 | `STOPAJ` | float | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 27 | `SSDF` | float | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 28 | `BAGKUR` | float | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 29 | `BORSA` | float | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 30 | `SMSKULLAN` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 31 | `SMSSIFRE` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `SMSBAYIKODU` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 33 | `DBGRID1FONT` | float | ✓ |  | **100.0** | · | · | · | · | · | · | · | **100.0** | · | · |
| 34 | `DBGRID2FONT` | float | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 35 | `RISKLIMITI` | bit | ✓ | Faturada cari risk limiti kontrolü (V1). | · | · | **100.0** | · | · | · | · | · | · | · | · |
| 36 | `YEDEKSURESI` | smallint | ✓ | Yedekleme aralığı. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 37 | `BARKODSAYACI` | smallint | ✓ | Otomatik barkod sayacı. | **100.0** | · | **100.0** | · | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | · | · |
| 38 | `BARKODBASI` | varchar(9) | ✓ | Otomatik barkod öneki (9 hane; firma GS1 numarası). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 39 | `YEDEKYERI` | varchar(100) | ✓ | Yedek klasörü ('C:\VerimSQLYedek', 'C:\FornextYedek'). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | · | **100.0** | **100.0** |
| 40 | `YEDEKONAYI` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 41 | `KURCEK` | bit | ✓ |  | **100.0** | · | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 42 | `URTCARPANI` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 43 | `FATURAYIYAZDIR` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 44 | `FATURADOVIZI` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 45 | `FATURASATIRAC` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 46 | `BIRIMKATSAYISI` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 47 | `FASONHAMBORCU` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 48 | `BARKODACIKLAMA` | varchar(20) | ✓ | Etikette ne yazsın ('Stok Adı + Barkod'). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 49 | `FATURASATIRSAY` | smallint | ✓ |  | · | · | · | · | · | · | · | · | · | · | **100.0** |
| 50 | `TARIH_AL` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 51 | `BAKIM` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 52 | `WebFiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 53 | `FiyatGrubu_FID` | int | ✓ | Varsayılan satış fiyat grubu.<br>→ [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | · | **100.0** | **100.0** | · | **100.0** | **100.0** |
| 54 | `FiyatGrubu2_FID` | int | ✓ | İkinci fiyat grubu.<br>→ [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 55 | `GuestFiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 56 | `MaliyetFiyatGrubu_FID` | int | ✓ | Maliyet için fiyat grubu.<br>→ [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 57 | `VarsayilanBirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 58 | `MaksAlternatifStokSeviyesi` | tinyint | ✓ | Alternatif stok arama derinliği. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 59 | `SIPARISTESILME` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 60 | `UretimSonAsamaBekle` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 61 | `CokluUretimdeMiktarGirisi` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 62 | `WebSiparisSilme` | bit | ✓ | Web siparişleri silinebilir mi (V21). | **100.0** | · | · | · | · | · | · | · | · | · | · |
| 63 | `BarkodBulunamadiUyarisi` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 64 | `GirisFisindeSerino` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 65 | `CikisFisindeSerino` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 66 | `PosCalismaSekli` | varchar(30) | ✓ | 'Nakit' / 'Kredili' (V8): POS satışının varsayılan ödeme biçimi. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 67 | `VarsRiskLimiti` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 68 | `SiparisDurumKodu` | varchar(25) | ✓ | Yeni sipariş durumu ('SP_Bekliyor'). | · | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 69 | `YaziciSecmeEkrani` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 70 | `UretimPartiNoTekrari` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 71 | `MaliyettenDusukSatir` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 72 | `HammaddeMevcudu` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 73 | `AlisFiyatiMesaji` | bit | ✓ |  | · | **100.0** | **100.0** | **100.0** | · | **100.0** | **100.0** | **100.0** | · | **100.0** | **100.0** |
| 74 | `AlisFiyatiTipi` | varchar(20) | ✓ | Alış fiyatı önerisi ('SonAlis'). | · | **100.0** | **100.0** | **100.0** | · | **100.0** | **100.0** | **100.0** | · | **100.0** | **100.0** |
| 75 | `FiyatSor` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 76 | `RetailFaturaGiris` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 77 | `FaturadaSiparisKuru` | bit | ✓ | Siparişten faturaya geçişte sipariş kurunu kullan. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 78 | `UreticiKoduYaz` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 79 | `SiparisteSabitKur` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 80 | `CariIcinFiyatSor` | bit | ✓ |  | · | · | · | **100.0** | · | · | · | **100.0** | · | · | · |
| 81 | `OncekiGunKuru` | bit | ✓ |  | · | · | · | · | · | · | **100.0** | · | **100.0** | · | · |
| 82 | `HammaddeCikisi` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 83 | `IcerirAramaOnceki` | bit | ✓ |  | · | **100.0** | · | **100.0** | · | · | **100.0** | **100.0** | · | · | · |
| 84 | `LotOlcusu` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 85 | `LotMevcutUyarisi` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 86 | `M_BankKurTipi` | varchar(10) | ✓ |  | · | **100.0** | · | **100.0** | · | · | **100.0** | **100.0** | **100.0** | · | · |
| 87 | `StokEtiket_1` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 88 | `StokEtiket_2` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 89 | `BarkodluSevkiyat` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 90 | `RezerveMevcutUyar` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 91 | `UretimFisleriOlustur` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 92 | `SMSFIRMAADI` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 93 | `TeraziMarkasi` | varchar(10) | ✓ | Terazi markası ('Digi', V21). | **100.0** | · | · | · | · | · | · | · | · | · | · |
| 94 | `KASAEKRANI` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 95 | `Miktar2Formul` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | **100.0** |
| 96 | `FKapatmaAciklama` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 97 | `SabitKurUygula` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 98 | `UretimMaliyetiKdv` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 99 | `AlisFiyatlariWebeGonderilsin` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 100 | `EFaturaNoAlani` | varchar(10) | ✓ | e-Fatura numarasının yazıldığı alan ('BELGENO', V21). | **100.0** | · | · | · | · | · | · | · | · | · | · |
| 101 | `SonSatisGelsin` | bit | ✓ |  | · | **100.0** | **100.0** | **100.0** | **100.0** | · | **100.0** | **100.0** | · | **100.0** | **100.0** |
| 102 | `YKasaFisLimiti` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 103 | `SiparisKdvDurumu` | varchar(20) | ✓ | Sipariş fiyatı KDV durumu. | · | **100.0** | **100.0** | **100.0** | · | · | **100.0** | **100.0** | · | **100.0** | **100.0** |
| 104 | `SMSRedKodu` | varchar(25) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 105 | `TeraziPortNo` | smallint | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 106 | `PasifStokKullan` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 107 | `RetailBarkodBirlestir` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 108 | `UretimAltReceteFiyatla` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 109 | `NakitTahsilLimiti` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 110 | `TevkifatLimiti` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 111 | `SonLokasyonGelsin` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 112 | `EFaturaDegistirme` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 113 | `RISKLIMITISIPARIS` | bit | ✓ | Siparişte risk limiti kontrolü (V1). | · | · | **100.0** | · | · | · | · | · | · | · | · |
| 114 | `RiskGunSayisi` | int | ✓ |  | · | · | · | · | · | · | · | · | · | – | · |
| 115 | `YKasaLimitideGonder` | bit | ✓ |  | – | · | – | – | – | – | – | – | – | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `WebFiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `FiyatGrubu2_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `GuestFiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `MaliyetFiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `VarsayilanBirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SECENEK"] -->|WebFiyatGrubu_FID| n1["FIYATGRUBU"]
    n0["SECENEK"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n0["SECENEK"] -->|FiyatGrubu2_FID| n1["FIYATGRUBU"]
    n0["SECENEK"] -->|GuestFiyatGrubu_FID| n1["FIYATGRUBU"]
    n0["SECENEK"] -->|MaliyetFiyatGrubu_FID| n1["FIYATGRUBU"]
    n0["SECENEK"] -->|VarsayilanBirimTanim_FID| n2["BIRIMTANIM"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SECENEK_After_Update](../triggerlar/TGR_SECENEK_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (16):** [FN$AlternatifStoklar](../fonksiyonlar/FN$AlternatifStoklar.md), [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md), [Perkon_FiyatGor](../viewler/Perkon_FiyatGor.md), [Perkon_FiyatGor2](../viewler/Perkon_FiyatGor2.md), [TGR_CARIKART_After_Update](../triggerlar/TGR_CARIKART_After_Update.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md), [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSKategoriyeGoreStoklariGetir](../prosedurler/__GeraPOSKategoriyeGoreStoklariGetir.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__maliyetAl](../prosedurler/__maliyetAl.md), [__MaliyetHesapla](../prosedurler/__MaliyetHesapla.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md), [__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md), [__TakimStoklariniGetir](../prosedurler/__TakimStoklariniGetir.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SECENEK | CLUSTERED | ✓ | ✓ | Secenek_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Secenek_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 1 | min `1` · max `1` |

??? abstract "KDVORANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `10.0` (1) |
    | Rest·Altın | 100.0% | 1 | `10.0` (1) |
    | Sip·V1 | 100.0% | 1 | `20.0` (1) |
    | Rest·V2 | 100.0% | 1 | `10.0` (1) |
    | Mezb·V3 | 100.0% | 1 | `1.0` (1) |
    | Topt·V8 | 100.0% | 1 | `20.0` (1) |
    | eTic·Adım | 100.0% | 1 | `10.0` (1) |
    | eTic·DBMob | 100.0% | 1 | `20.0` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `10.0` (1) |
    | Ürt·Brango | 100.0% | 1 | `20.0` (1) |

??? abstract "SISTEMDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (1) |
    | Rest·Altın | 100.0% | 1 | `TL` (1) |
    | Sip·V1 | 100.0% | 1 | `TL` (1) |
    | Rest·V2 | 100.0% | 1 | `TL` (1) |
    | Mezb·V3 | 100.0% | 1 | `TL` (1) |
    | Topt·V8 | 100.0% | 1 | `TL` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (1) |
    | eTic·DBMob | 100.0% | 1 | `TL` (1) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (1) |
    | Ürt·Brango | 100.0% | 1 | `TL` (1) |

??? abstract "DBGRID1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `33023.0` (1) |
    | Rest·Altın | 100.0% | 1 | `4963313.0` (1) |
    | Sip·V1 | 100.0% | 1 | `8454016.0` (1) |
    | Rest·V2 | 100.0% | 1 | `4963313.0` (1) |
    | Mezb·V3 | 100.0% | 1 | `4963313.0` (1) |
    | Topt·V8 | 100.0% | 1 | `4963313.0` (1) |
    | eTic·Adım | 100.0% | 1 | `4963313.0` (1) |
    | eTic·DBMob | 100.0% | 1 | `4963313.0` (1) |
    | Ürt·Elitra | 100.0% | 1 | `9752811.0` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `4963313.0` (1) |
    | Ürt·Brango | 100.0% | 1 | `32768.0` (1) |

??? abstract "DBGRID2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `33023.0` (1) |
    | Rest·Altın | 100.0% | 1 | `10211319.0` (1) |
    | Sip·V1 | 100.0% | 1 | `16777088.0` (1) |
    | Rest·V2 | 100.0% | 1 | `10211319.0` (1) |
    | Mezb·V3 | 100.0% | 1 | `10211319.0` (1) |
    | Topt·V8 | 100.0% | 1 | `10211319.0` (1) |
    | eTic·Adım | 100.0% | 1 | `10211319.0` (1) |
    | eTic·DBMob | 100.0% | 1 | `10211319.0` (1) |
    | Ürt·Elitra | 100.0% | 1 | `10211319.0` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `10211319.0` (1) |
    | Ürt·Brango | 100.0% | 1 | `255.0` (1) |

??? abstract "FATURACHAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `16` (1) |
    | Rest·Altın | 100.0% | 1 | `16` (1) |
    | Sip·V1 | 100.0% | 1 | `16` (1) |
    | Rest·V2 | 100.0% | 1 | `16` (1) |
    | Mezb·V3 | 100.0% | 1 | `16` (1) |
    | Topt·V8 | 100.0% | 1 | `16` (1) |
    | eTic·Adım | 100.0% | 1 | `16` (1) |
    | eTic·DBMob | 100.0% | 1 | `16` (1) |
    | Ürt·Elitra | 100.0% | 1 | `16` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `16` (1) |
    | Ürt·Brango | 100.0% | 1 | `16` (1) |

??? abstract "BUGUNRAPOR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (1) |
    | Rest·Altın | 100.0% | 1 | `1` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Rest·V2 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (1) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 100.0% | 1 | `1` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1) |
    | Ürt·Brango | 100.0% | 1 | `1` (1) |

??? abstract "BIRIMFIYATFRM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `#,#0.00` (1) |
    | Rest·Altın | 100.0% | 1 | `#,#0.00` (1) |
    | Sip·V1 | 100.0% | 1 | `#,##.00` (1) |
    | Rest·V2 | 100.0% | 1 | `#,#0.00` (1) |
    | Mezb·V3 | 100.0% | 1 | `#,#0.00` (1) |
    | Topt·V8 | 100.0% | 1 | `#,#0.0000` (1) |
    | eTic·Adım | 100.0% | 1 | `#,#0.00` (1) |
    | eTic·DBMob | 100.0% | 1 | `#,#0.00` (1) |
    | Ürt·Elitra | 100.0% | 1 | `#,##.00` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `#,#0.0000` (1) |
    | Ürt·Brango | 100.0% | 1 | `#,#0.0000` (1) |

??? abstract "ALISFTRKDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Rest·Altın | 100.0% | 1 | `Kdv_Haric` (1) |
    | Sip·V1 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Rest·V2 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Topt·V8 | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·Adım | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·DBMob | 100.0% | 1 | `Kdv_Haric` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Kdv_Haric` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Ürt·Brango | 100.0% | 1 | `Kdv_Haric` (1) |

??? abstract "SATISFTRKDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Rest·Altın | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Sip·V1 | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Rest·V2 | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Topt·V8 | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·Adım | 100.0% | 1 | `Kdv_Dahil` (1) |
    | eTic·DBMob | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Kdv_Haric` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Ürt·Brango | 100.0% | 1 | `Kdv_Haric` (1) |

??? abstract "SERINOCHAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `16` (1) |
    | Rest·Altın | 100.0% | 1 | `16` (1) |
    | Sip·V1 | 100.0% | 1 | `16` (1) |
    | Rest·V2 | 100.0% | 1 | `16` (1) |
    | Mezb·V3 | 100.0% | 1 | `16` (1) |
    | Topt·V8 | 100.0% | 1 | `16` (1) |
    | eTic·Adım | 100.0% | 1 | `16` (1) |
    | eTic·DBMob | 100.0% | 1 | `16` (1) |
    | Ürt·Elitra | 100.0% | 1 | `16` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `6` (1) |
    | Ürt·Brango | 100.0% | 1 | `6` (1) |

??? abstract "MALIYETTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Fifo` (1) |
    | Rest·Altın | 100.0% | 1 | `Son Alış Fiyatı` (1) |
    | Sip·V1 | 100.0% | 1 | `Alışların Ortalaması` (1) |
    | Rest·V2 | 100.0% | 1 | `Son Alış Fiyatı` (1) |
    | Mezb·V3 | 100.0% | 1 | `Fifo` (1) |
    | Topt·V8 | 100.0% | 1 | `Son Alış Fiyatı` (1) |
    | eTic·Adım | 100.0% | 1 | `Son Alış Fiyatı` (1) |
    | eTic·DBMob | 100.0% | 1 | `Son Alış Fiyatı` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Kullanıcı Tanımlı` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Son Alış Fiyatı` (1) |
    | Ürt·Brango | 100.0% | 1 | `Son Alış Fiyatı` (1) |

??? abstract "URETIMFSKDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Rest·Altın | 100.0% | 1 | `Kdv_Haric` (1) |
    | Sip·V1 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Rest·V2 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Topt·V8 | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·Adım | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·DBMob | 100.0% | 1 | `Kdv_Haric` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Kdv_Haric` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Ürt·Brango | 100.0% | 1 | `Kdv_Haric` (1) |

??? abstract "DBGRID3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `773453.0` (1) |
    | Rest·Altın | 100.0% | 1 | `874780.0` (1) |
    | Sip·V1 | 100.0% | 1 | `876015.0` (1) |
    | Rest·V2 | 100.0% | 1 | `841378.0` (1) |
    | Mezb·V3 | 100.0% | 1 | `856616.0` (1) |
    | Topt·V8 | 100.0% | 1 | `833341.0` (1) |
    | eTic·Adım | 100.0% | 1 | `872918.0` (1) |
    | eTic·DBMob | 100.0% | 1 | `854526.0` (1) |
    | Ürt·Elitra | 100.0% | 1 | `807900.0` (1) |

??? abstract "STOKKDVDURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Rest·Altın | 100.0% | 1 | `Kdv_Haric` (1) |
    | Sip·V1 | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Rest·V2 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Topt·V8 | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·Adım | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·DBMob | 100.0% | 1 | `Kdv_Haric` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Kdv_Haric` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Ürt·Brango | 100.0% | 1 | `Kdv_Haric` (1) |

??? abstract "TEVK_PAYI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `2.0` (1) |
    | Rest·Altın | 100.0% | 1 | `2.0` (1) |
    | Sip·V1 | 100.0% | 1 | `2.0` (1) |
    | Rest·V2 | 100.0% | 1 | `2.0` (1) |
    | Mezb·V3 | 100.0% | 1 | `2.0` (1) |
    | Topt·V8 | 100.0% | 1 | `2.0` (1) |
    | eTic·Adım | 100.0% | 1 | `2.0` (1) |
    | eTic·DBMob | 100.0% | 1 | `2.0` (1) |
    | Ürt·Elitra | 100.0% | 1 | `2.0` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `2.0` (1) |
    | Ürt·Brango | 100.0% | 1 | `2.0` (1) |

??? abstract "TEVK_PAYDASI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `3.0` (1) |
    | Rest·Altın | 100.0% | 1 | `3.0` (1) |
    | Sip·V1 | 100.0% | 1 | `3.0` (1) |
    | Rest·V2 | 100.0% | 1 | `3.0` (1) |
    | Mezb·V3 | 100.0% | 1 | `3.0` (1) |
    | Topt·V8 | 100.0% | 1 | `3.0` (1) |
    | eTic·Adım | 100.0% | 1 | `3.0` (1) |
    | eTic·DBMob | 100.0% | 1 | `3.0` (1) |
    | Ürt·Elitra | 100.0% | 1 | `3.0` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `3.0` (1) |
    | Ürt·Brango | 100.0% | 1 | `3.0` (1) |

??? abstract "ALISFIYATIUYARISI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 1 | `1` (1) |

??? abstract "DBGRID1FONT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `-1.0` (1) |
    | Ürt·Elitra | 100.0% | 1 | `4194432.0` (1) |

??? abstract "RISKLIMITI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |

??? abstract "YEDEKSURESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `2` (1) |
    | Rest·Altın | 100.0% | 1 | `2` (1) |
    | Sip·V1 | 100.0% | 1 | `2` (1) |
    | Rest·V2 | 100.0% | 1 | `2` (1) |
    | Mezb·V3 | 100.0% | 1 | `2` (1) |
    | Topt·V8 | 100.0% | 1 | `3` (1) |
    | eTic·Adım | 100.0% | 1 | `2` (1) |
    | eTic·DBMob | 100.0% | 1 | `2` (1) |
    | Ürt·Elitra | 100.0% | 1 | `2` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `2` (1) |
    | Ürt·Brango | 100.0% | 1 | `2` (1) |

??? abstract "BARKODSAYACI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `812` (1) |
    | Sip·V1 | 100.0% | 1 | `4` (1) |
    | Mezb·V3 | 100.0% | 1 | `5` (1) |
    | Topt·V8 | 100.0% | 1 | `5` (1) |
    | eTic·Adım | 100.0% | 1 | `8` (1) |
    | eTic·DBMob | 100.0% | 1 | `50` (1) |
    | Ürt·Elitra | 100.0% | 1 | `8` (1) |

??? abstract "BARKODBASI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `[9 hane]` (1) |
    | Rest·Altın | 100.0% | 1 | `[9 hane]` (1) |
    | Sip·V1 | 100.0% | 1 | `[9 hane]` (1) |
    | Rest·V2 | 100.0% | 1 | `[9 hane]` (1) |
    | Mezb·V3 | 100.0% | 1 | `[9 hane]` (1) |
    | Topt·V8 | 100.0% | 1 | `[9 hane]` (1) |
    | eTic·Adım | 100.0% | 1 | `[9 hane]` (1) |
    | eTic·DBMob | 100.0% | 1 | `[9 hane]` (1) |
    | Ürt·Elitra | 100.0% | 1 | `[9 hane]` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `[9 hane]` (1) |
    | Ürt·Brango | 100.0% | 1 | `[9 hane]` (1) |

??? abstract "YEDEKYERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `C:\VerimSQLYedek` (1) |
    | Rest·Altın | 100.0% | 1 | `C:\FornextYedek` (1) |
    | Sip·V1 | 100.0% | 1 | `C:\FornextYedek` (1) |
    | Rest·V2 | 100.0% | 1 | `C:\FornextYedek` (1) |
    | Mezb·V3 | 100.0% | 1 | `D:\` (1) |
    | Topt·V8 | 100.0% | 1 | `C:\VerimSQLYedek` (1) |
    | eTic·Adım | 100.0% | 1 | `C:\FornextYedek` (1) |
    | eTic·DBMob | 100.0% | 1 | `C:\FornextYedek` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `C:\FornextYedek` (1) |
    | Ürt·Brango | 100.0% | 1 | `C:\FornextYedek` (1) |

??? abstract "KURCEK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Rest·V2 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (1) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 100.0% | 1 | `1` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1) |
    | Ürt·Brango | 100.0% | 1 | `1` (1) |

??? abstract "BARKODACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Stok Adı + Barkod` (1) |
    | Rest·Altın | 100.0% | 1 | `Stok Adı + Barkod` (1) |
    | Sip·V1 | 100.0% | 1 | `Stok Adı` (1) |
    | Rest·V2 | 100.0% | 1 | `Stok Adı + Barkod` (1) |
    | Mezb·V3 | 100.0% | 1 | `Stok Adı + Barkod` (1) |
    | Topt·V8 | 100.0% | 1 | `Stok Adı` (1) |
    | eTic·Adım | 100.0% | 1 | `Stok Adı + Barkod` (1) |
    | eTic·DBMob | 100.0% | 1 | `Stok Adı` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Stok Adı + Barkod` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Stok Adı` (1) |
    | Ürt·Brango | 100.0% | 1 | `Stok Adı` (1) |

??? abstract "FATURASATIRSAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 1 | `16` (1) |

??? abstract "FiyatGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Zelmira | 100.0% | 1 | min `2` · max `2` |
    | Ürt·Brango | 100.0% | 1 | min `2` · max `2` |

??? abstract "FiyatGrubu2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `6` · max `6` |
    | Rest·Altın | 100.0% | 1 | min `3` · max `3` |
    | Sip·V1 | 100.0% | 1 | min `-4` · max `-4` |
    | Rest·V2 | 100.0% | 1 | min `3` · max `3` |
    | Mezb·V3 | 100.0% | 1 | min `-4` · max `-4` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `2` · max `2` |
    | eTic·DBMob | 100.0% | 1 | min `3` · max `3` |
    | Ürt·Elitra | 100.0% | 1 | min `5` · max `5` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 1 | min `1` · max `1` |

??? abstract "MaliyetFiyatGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `-4` · max `-4` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `5` · max `5` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 1 | min `1` · max `1` |

??? abstract "VarsayilanBirimTanim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `2` · max `2` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `3` · max `3` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 1 | min `1` · max `1` |

??? abstract "MaksAlternatifStokSeviyesi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (1) |
    | Rest·Altın | 100.0% | 1 | `2` (1) |
    | Sip·V1 | 100.0% | 1 | `2` (1) |
    | Rest·V2 | 100.0% | 1 | `2` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (1) |
    | Topt·V8 | 100.0% | 1 | `2` (1) |
    | eTic·Adım | 100.0% | 1 | `2` (1) |
    | eTic·DBMob | 100.0% | 1 | `2` (1) |
    | Ürt·Elitra | 100.0% | 1 | `1` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `2` (1) |
    | Ürt·Brango | 100.0% | 1 | `2` (1) |

??? abstract "WebSiparisSilme"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (1) |

??? abstract "PosCalismaSekli"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Nakit` (1) |
    | Rest·Altın | 100.0% | 1 | `Nakit` (1) |
    | Sip·V1 | 100.0% | 1 | `Nakit` (1) |
    | Rest·V2 | 100.0% | 1 | `Nakit` (1) |
    | Mezb·V3 | 100.0% | 1 | `Nakit` (1) |
    | Topt·V8 | 100.0% | 1 | `Kredili` (1) |
    | eTic·Adım | 100.0% | 1 | `Nakit` (1) |
    | eTic·DBMob | 100.0% | 1 | `Nakit` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Nakit` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Nakit` (1) |
    | Ürt·Brango | 100.0% | 1 | `Nakit` (1) |

??? abstract "SiparisDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `SP_Bekliyor` (1) |
    | Sip·V1 | 100.0% | 1 | `SP_Bekliyor` (1) |
    | Rest·V2 | 100.0% | 1 | `SP_Bekliyor` (1) |
    | Mezb·V3 | 100.0% | 1 | `SP_Bekliyor` (1) |
    | Topt·V8 | 100.0% | 1 | `SP_Bekliyor` (1) |
    | eTic·Adım | 100.0% | 1 | `SP_Bekliyor` (1) |
    | eTic·DBMob | 100.0% | 1 | `SP_Bekliyor` (1) |
    | Ürt·Elitra | 100.0% | 1 | `SP_Bekliyor` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `SP_Bekliyor` (1) |
    | Ürt·Brango | 100.0% | 1 | `SP_Bekliyor` (1) |

??? abstract "AlisFiyatiMesaji"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `1` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Rest·V2 | 100.0% | 1 | `1` (1) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1) |
    | Ürt·Brango | 100.0% | 1 | `1` (1) |

??? abstract "AlisFiyatiTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `SonAlis` (1) |
    | Sip·V1 | 100.0% | 1 | `SonAlis` (1) |
    | Rest·V2 | 100.0% | 1 | `SonAlis` (1) |
    | Topt·V8 | 100.0% | 1 | `SonAlis` (1) |
    | eTic·Adım | 100.0% | 1 | `SonAlis` (1) |
    | eTic·DBMob | 100.0% | 1 | `SonAlis` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `SonAlis` (1) |
    | Ürt·Brango | 100.0% | 1 | `SonAlis` (1) |

??? abstract "FaturadaSiparisKuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (1) |
    | Rest·Altın | 100.0% | 1 | `1` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Rest·V2 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (1) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 100.0% | 1 | `1` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1) |
    | Ürt·Brango | 100.0% | 1 | `1` (1) |

??? abstract "CariIcinFiyatSor"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·V2 | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (1) |

??? abstract "OncekiGunKuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 100.0% | 1 | `1` (1) |

??? abstract "IcerirAramaOnceki"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `1` (1) |
    | Rest·V2 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (1) |

??? abstract "M_BankKurTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `Satis` (1) |
    | Rest·V2 | 100.0% | 1 | `Satis` (1) |
    | eTic·Adım | 100.0% | 1 | `Satis` (1) |
    | eTic·DBMob | 100.0% | 1 | `Satis` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Satis` (1) |

??? abstract "TeraziMarkasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Digi` (1) |

??? abstract "Miktar2Formul"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 1 | `Miktar2+Miktar3` (1) |

??? abstract "EFaturaNoAlani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `BELGENO` (1) |

??? abstract "SonSatisGelsin"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `1` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Rest·V2 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | eTic·DBMob | 100.0% | 1 | `1` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1) |
    | Ürt·Brango | 100.0% | 1 | `1` (1) |

??? abstract "SiparisKdvDurumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `Kdv_Haric` (1) |
    | Sip·V1 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Rest·V2 | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·Adım | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·DBMob | 100.0% | 1 | `Kdv_Haric` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Kdv_Dahil` (1) |
    | Ürt·Brango | 100.0% | 1 | `Kdv_Haric` (1) |

??? abstract "RISKLIMITISIPARIS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1 | 2026-10-20 07:34:44 |
| Rest·Altın | restoran | 1 | 2026-11-04 15:32:11 |
| Sip·V1 | siparis | 1 | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | 1 | 2026-10-05 18:21:56 |
| Mezb·V3 | mezbaha | 1 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 1 | 2026-10-05 18:24:40 |
| eTic·Adım | eticaret | 1 | 2026-09-11 16:50:26 |
| eTic·DBMob | eticaret | 1 | 2026-08-24 14:51:16 |
| Ürt·Elitra | uretim | 1 | 2026-09-22 10:04:17 |
| Ürt·Zelmira | uretim | 1 | 2026-03-30 09:30:02 |
| Ürt·Brango | uretim | 1 | 2026-11-11 10:36:47 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SECENEK.md`</small>
