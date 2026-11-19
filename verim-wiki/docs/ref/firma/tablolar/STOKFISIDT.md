# STOKFISIDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Stok fişi satırları — giren/çıkan miktar, maliyet, depo/lokasyon; eklenince STOKKART giren/çıkan ve maliyetini artımlı günceller, depo transferinde karşı depoya ayna satır yazar.

## Açıklama

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_STOKFISIDT_After_Insert` 🟦 | Depo transferinde karşı depoya ayna satır (`StokFisiDT_FID` = asıl). Transfer dışı: STOKKART GIREN/CIKAN/AlisMiktari/DovizToplamMaliyet artımlı, ALISFIYATI son giriş maliyeti; DEPOTALEPDT.Gerceklesen; URETIMDT.HarcananMiktar (+`SP$UretimHarcananRezerve`); INDMASHIZ borç/alacak; negatif FaturaDT_FID çözümü |
| UPDATE / DELETE | `TGR_STOKFISIDT_After_Update/Delete` 🟦 | Aynı toplamların farkı |
| UPDATE / DELETE | `StokFisiDTAfterUpdate/Delete` 🟦 | `DEGISENSATIR` kuyruğuna yazar (toplam yeniden hesap için) |
| DELETE | `TGR_STOKFISIDT_InsteadOf_Delete` 🟦 | ALTSTOK, SERIHRKT, LOTHAREKET kayıtlarını siler, sonra satırı (imleçle, çok satır güvenli) |
| INSERT/UPDATE/DELETE | `__STOKFISIDT_INSERT/UPDATE/DELETE` 🟧 | Fiş irsaliyeye bağlı değilse: üretim giriş fişinde `__SIPARISURETIM.Karsilanan` ve `__REZERVSTOK` üretim sevk miktarları, `__URETIM.GERCEKLESENURT`, `__URETIMASAMA`; STOKFISI.TARIH'i ezer |

## Bilinen sorunlar

1. **Eski sürüm (V1, hash 5845aa238a) `SP$StokFisiStokToplamlari`:** FATURADT ve STOKFISIDT hareketlerini `UNION` ile birleştirip satır kimliğini almıyor → aynı gün, aynı stok, miktar ve fiyatlı hareketler **tek sayılır**, GIREN/CIKAN eksik çıkar. Ölçek fikri için: V21'de bu SP yok, ama V21 FATURADT'sinde böyle çakışan 9.549 grup / 28.526 fazla satır var — sorun gerçek veride sık görülür. **V8'deki yeni sürüm (c184a1f5c9) kimlik kolonu ekleyerek düzeltmiş** ve depo transferinde `SP$DepoTransferiSatirlari`'nı çağırıyor. Sürüm farkı: müşteriler aynı Verim sürümünde değil.
2. `TGR_STOKFISIDT_After_Insert` `AlisMiktari = GIREN + giren` yazıyor; toplu hesap (`SP$…StokToplamlari`) satış iadesini hariç tutuyor → artımlı ve toplu hesap farklı sonuç verir.
3. Tetikleyiciler tek satır varsayar (`SELECT @x = … FROM inserted`); satırları tek tek yazın.

## Açık sorular

- [veri karşılaştırması] Mezbahada LOKASYON'daki 'PB-…' biçimi neyi tutuyor? OZELKOD2 '1'/'2' sağ/sol yarım karkas mı? ('OBBKK…' = kulak numarası, çözüldü; OZELKOD2 kaynağı: reçete MIKTARTIPI)

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokFisiDT_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `StokFisi_FID` | int | ✓ | Başlık → STOKFISI.<br>→ [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ | **100.0** |  |  |  | **100.0** | **100.0** | **99.4** | **100.0** | **100.0** | **71.2** | **100.0** |
| 3 | `Fatura_FID` | int | ✓ | Bağlı fatura (mezbahada %66).<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | · |  |  |  | **66.0** | · | 5.7 | · | · | **50.5** | · |
| 4 | `StokFisiDT_FID` | int | ✓ | Depo transferinde ayna satırın asıl satırı (asıl satırda NULL/0).<br>→ [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ | 14.8 |  |  |  | 1.9 | 42.3 | · | 23.5 | · | · | · |
| 5 | `StokKart_FID` | int | ✓ | Stok.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **99.9** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** |
| 6 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · | · | · |
| 7 | `SiparisDT_FID` | int | ✓ | 🟧 Bağlı sipariş satırı (üretim/takım fişleri).<br>→ [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ | · |  |  |  | · | · | **82.3** | · | **100.0** | · | 3.8 |
| 8 | `FFFaturaDT_FID` | int | ✓ | Bağlı fatura satırı (mezbaha prosedürlerinin kullandığı ikinci bağ).<br>**mezbaha:** Hayvanın müstahsil makbuzu satırı (FATURADT, kulak numarasıyla bulunur). V3 %66.<br>→ [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_ | · |  |  |  | **66.0** | · | · | · | · | · | · |
| 9 | `IndMasHiz_FID` | int | ✓ | İndirim/masraf/hizmet kartı → INDMASHIZ borç/alacak.<br>→ [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | 0.1 |
| 10 | `FasonDT_FID` | int | ✓ | → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 11 | `Depolar_FID` | int | ✓ | Depo.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **100.0** |  |  |  | **100.0** | **100.0** | **99.4** | **100.0** | **100.0** | **99.2** | **100.0** |
| 12 | `Depolar_FID2` | int | ✓ | Transferde karşı depo.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | 14.8 |  |  |  | 1.9 | 42.3 | · | 23.5 | · | · | · |
| 13 | `TMP_Serino` | int | ✓ |  | 30.3 |  |  |  | · | · | · | · | · | · | · |
| 14 | `ISLEMTARIHI` | datetime | ✓ |  | **100.0** |  |  |  | **86.8** | **69.2** | **99.4** | **100.0** | **100.0** | **99.2** | **100.0** |
| 15 | `DONEM` | varchar(10) | ✓ |  | **100.0** |  |  |  | 3.8 | **69.2** | **93.2** | **59.9** | **100.0** | · | 3.8 |
| 16 | `TURU` | varchar(10) | ✓ | 'Stok' / 'Masraf'. | **100.0** |  |  |  | **98.1** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 17 | `CARIKODU` | varchar(10) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 18 | `ACIKLAMA` | varchar(100) | ✓ | Stok adı (kopya).<br>**mezbaha:** Karkas/parça adı ('DANA', 'DERİ BÜYÜKBAŞ', 'CİGER BÜYÜKBAŞ').<br>**toptan:** 'BEYANNAME'. | **100.0** |  |  |  | **98.1** | **92.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 19 | `GIRENMIKTAR` | decimal(18,6) | ✓ | Giriş miktarı (ana birim). | **75.9** |  |  |  | 43.4 | 42.3 | 16.2 | **71.2** | 7.4 | 6.2 | **96.4** |
| 20 | `CIKANMIKTAR` | decimal(18,6) | ✓ | Çıkış miktarı (ana birim). | 21.6 |  |  |  | 15.1 | **57.7** | **77.6** | 28.6 | **92.4** | 2.7 | 3.6 |
| 21 | `MIKTARI` | decimal(18,6) | ✓ | Satır biriminde miktar. | **97.5** |  |  |  | **58.5** | **100.0** | **99.6** | **99.7** | **99.8** | **100.0** | **100.0** |
| 22 | `REFBIRIMI` | varchar(10) | ✓ |  | **99.9** |  |  |  | **98.1** | **69.2** | **93.7** | **100.0** | **95.6** | 6.2 | **99.9** |
| 23 | `REFCARP` | decimal(18,6) | ✓ | Birim çarpanı. | **99.9** |  |  |  | **98.1** | **100.0** | **94.1** | **100.0** | **100.0** | 8.9 | **100.0** |
| 24 | `BIRIMI` | varchar(10) | ✓ | Birim (mezbahada Kg). | **99.9** |  |  |  | **98.1** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 25 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  | 36.1 |  |  |  | · | · | **56.2** | **99.9** | **98.5** | 3.5 | **94.4** |
| 26 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  |  |  | **98.1** | **69.2** | **93.7** | **100.0** | **100.0** | 6.2 | **100.0** |
| 27 | `TOPLAM` | decimal(18,6) | ✓ |  | 36.0 |  |  |  | · | · | **55.9** | **99.6** | **98.4** | 3.5 | **94.4** |
| 28 | `OZELKOD` | varchar(30) | ✓ |  | · |  |  |  | · | · | 1.3 | · | **98.9** | · | 3.8 |
| 29 | `MASRAF` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 30 | `IND` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 31 | `INDTL` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 32 | `KDV` | decimal(18,6) | ✓ |  | **65.5** |  |  |  | · | 3.8 | 2.9 | **59.9** | **74.6** | · | 1.1 |
| 33 | `KDVTL` | decimal(18,6) | ✓ |  | 22.2 |  |  |  | · | · | **50.2** | **59.5** | **84.9** | · | 0.4 |
| 34 | `FATURANO` | varchar(20) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 35 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  | 33.5 |  |  |  | · | · | **56.2** | **99.9** | **98.5** | 3.5 | **94.4** |
| 36 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  | 23.8 |  |  |  | · | · | **55.9** | **99.6** | **98.4** | 3.5 | **94.4** |
| 37 | `IND2` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 38 | `IND3` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 39 | `IND4` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 40 | `IND5` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 41 | `SEVKTARIHI` | datetime | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 42 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  | 16.4 |  |  |  | · | · | **55.5** | 47.7 | **98.5** | 3.5 | **94.4** |
| 43 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  | 16.4 |  |  |  | · | · | **55.9** | 7.6 | **98.4** | · | 0.8 |
| 44 | `IRSALIYETARIHI` | datetime | ✓ |  | **100.0** |  |  |  | · | 3.8 | **99.4** | **100.0** | **100.0** | **99.2** | **100.0** |
| 45 | `SATICIPRIMORANI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 46 | `SATICIPRIMI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 47 | `KODU` | varchar(30) | ✓ | Stok kodu (kopya). | **99.9** |  |  |  | **98.1** | **88.5** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 48 | `KALAN` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 49 | `ALTIND` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 50 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ | Birim maliyet — giriş fişlerinde STOKKART.ALISFIYATI'nı günceller. | 14.1 |  |  |  | · | · | **56.2** | 47.7 | **98.5** | 3.5 | **94.4** |
| 51 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ | Toplam maliyet → STOKKART.DovizToplamMaliyet. | 14.1 |  |  |  | · | · | **55.9** | 47.7 | **98.4** | 3.5 | **94.4** |
| 52 | `OZELKOD2` | varchar(20) | ✓ | Özel kod 2.<br>**mezbaha:** Kesim giriş satırında reçete satırının MIKTARTIPI'si (__Hayvan_BuyukBasStokFisiGirisDtYaz). Kod yorumuna göre karkas parçasında '1' veya '2', diğer parçalarda boş (muhtemelen sağ/sol yarım karkas). V3'te '1' (%13). GeraPOSWeb imha ederken parçayı 'AD-OZELKOD2' biçiminde arar. | · |  |  |  | 13.2 | · | 1.3 | · | **98.9** | · | 3.8 |
| 53 | `SATIR` | varchar(8) | ✓ |  | 13.2 |  |  |  | · | 11.5 | 1.4 | 0.9 | **98.9** | · | 3.8 |
| 54 | `OTV` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 55 | `OTVTUTARI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 56 | `BARKOD` | varchar(30) | ✓ |  | 24.3 |  |  |  | · | · | · | · | · | · | 0.8 |
| 57 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  | 31.1 |  |  |  | · | · | **55.9** | **59.5** | **98.4** | · | 0.8 |
| 58 | `IR_SATIR` | varchar(8) | ✓ |  | **52.2** |  |  |  | · | 3.8 | **92.1** | 36.3 | 8.2 | · | 0.2 |
| 59 | `TEVKIFAT` | bit | ✓ |  | 34.6 |  |  |  | · | · | 0.3 | 34.3 | · | · | · |
| 60 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 61 | `SEVIYE` | smallint | ✓ |  | · |  |  |  | · | · | 6.1 | 2.6 | · | · | · |
| 62 | `KALANTUTAR` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 63 | `FFTUTARI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 64 | `BAGLIMASRAF` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 65 | `ISLEMTIPI` | varchar(25) | ✓ |  | · |  |  |  | · | 11.5 | **91.5** | · | **100.0** | · | 3.8 |
| 66 | `LOKASYON` | varchar(20) | ✓ | Depo lokasyonu.<br>**mezbaha:** Dolu (%94). 'OBBKK…' = hayvanın kulak (küpe) numarası (proje sahibi). 'PB-091126-1-2' biçimi bilinmiyor (muhtemelen parça/parti kodu). Kesim fişlerinin bütün satırları hayvanın kulak numarasını taşır; mezbaha prosedürleri ve GeraPOSWeb satırları LOKASYON ile bulur. | · |  |  |  | **94.3** | · | 0.3 | · | 7.9 | · | 31.4 |
| 67 | `KARSILOKASYON` | varchar(20) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 68 | `CARIADI` | varchar(75) | ✓ |  | · |  |  |  | · | · | 5.7 | · | · | **93.0** | · |
| 69 | `EKFIYAT1` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 70 | `EKFIYAT2` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 71 | `EKACIKLAMA` | varchar(60) | ✓ |  | · |  |  |  | · | · | 5.7 | · | · | **93.0** | · |
| 72 | `OZELKOD3` | varchar(20) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 73 | `EKALAN` | varchar(5) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 74 | `TOTALSTOK` | decimal(18,6) | ✓ |  | 33.0 |  |  |  | 3.8 | **69.2** | 7.6 | **52.1** | · | · | · |
| 75 | `SATIRTUTARI` | decimal(18,6) | ✓ |  | 0.2 |  |  |  | · | · | · | · | · | · | · |
| 76 | `SATIRKARI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 77 | `STOKDOVIZI` | varchar(10) | ✓ |  | **55.8** |  |  |  | **98.1** | **69.2** | **91.9** | **59.9** | **100.0** | · | 3.8 |
| 78 | `IS_IRSALIYEDEN` | bit | ✓ | İrsaliye/faturadan üretilmiş satır. | 41.1 |  |  |  | **66.0** | 3.8 | **84.3** | 36.3 | **100.0** | · | 3.8 |
| 79 | `Seriler_FID` | int | ✓ | → [SERILER](../tablolar/SERILER.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 80 | `ISLEMKODU` | varchar(25) | ✓ | Fiş türü (başlıktan kopya). V8'de kod yerine metin ('Sair Çıkış') yazılmış satırlar var. | **100.0** |  |  |  | **98.1** | **100.0** | **94.3** | **100.0** | **100.0** | 8.9 | **100.0** |
| 81 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · | · | · |
| 82 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · | · | · |
| 83 | `OzelKod3_FID` | int | ✓ | Özel kod 3 → OZELLIST.<br>**mezbaha:** OZELLIST'e değil **__URETIMRCTDT.UretimRctDT_ID**'ye bakar: kesim giriş satırının geldiği parçalama reçetesi satırı (__Hayvan_BuyukBasStokFisiGirisDtYaz). V3 %53 dolu.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  | **52.8** | · | · | · | · | · | · |
| 84 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  | 22.5 |  |  |  | · | · | **56.2** | **59.8** | **98.5** | · | 0.8 |
| 85 | `GC_Tipi` | smallint | ✓ |  | **65.7** |  |  |  | **69.8** | **69.2** | **98.9** | **59.9** | **100.0** | **93.0** | 3.8 |
| 86 | `UretimMamul_FID` | int | ✓ | → [URETIMMAMUL](../tablolar/URETIMMAMUL.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 87 | `URETICIKODU` | varchar(20) | ✓ | Üretici kodu.<br>**mezbaha:** Parçanın cinsi (__Hayvan_BuyukBasStokFisiDtGuncelle @cins). | · |  |  |  | · | · | · | · | · | · | · |
| 88 | `BakimMalzeme_FID` | int | ✓ | → [BAKIMMALZEME](../tablolar/BAKIMMALZEME.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 89 | `TakimiBozma` | bit | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 90 | `UretimDT_FID` | int | ✓ | Üretim reçete satırı → URETIMDT.HarcananMiktar artar.<br>→ [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 91 | `Miktar2` | decimal(18,6) | ✓ | İkinci miktar.<br>**mezbaha:** Kesim giriş satırında birim kanca ağırlığı (__Hayvan_Kucukbas_DetaylariGuncelle). | · |  |  |  | · | · | 5.7 | · | · | **93.0** | · |
| 92 | `Miktar3` | decimal(18,6) | ✓ | Üçüncü miktar.<br>**mezbaha:** Kancalı ağırlık (V3: 22, 33, 44). | · |  |  |  | 13.2 | · | · | · | · | · | 0.2 |
| 93 | `FaturaDT_FID` | int | ✓ | Bağlı fatura satırı (negatifse geçici; trigger çözer).<br>→ [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ | · |  |  |  | · | · | 6.0 | · | · | **50.5** | · |
| 94 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ | · |  |  |  | · | · | 1.1 | · | · | **50.5** | · |
| 95 | `EkVergiler` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 96 | `MatrahEkVergi` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 97 | `SiparisTakimDT_FID` | int | ✓ | 🟧 Takım bileşeni.<br>→ [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_ | · |  |  |  | · | · | **70.0** | · | 47.2 | · | · |
| 98 | `DigerDoviz` | varchar(5) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 99 | `DigerDovizFiyat` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 100 | `DepoTalepDT_FID` | int | ✓ | Depo talep satırı → DEPOTALEPDT.Gerceklesen yeniden hesaplanır.<br>→ [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md) _(ad kuralından tahmin)_ | · |  |  |  | · | 15.4 | · | · | · | · | · |
| 101 | `StokFisiDT_UUID` | varchar(36) | ✓ |  | **65.5** |  |  |  | **98.1** | **100.0** | **91.8** | **54.9** | **100.0** | **93.8** | 3.8 |
| 102 | `HarcananRezerve` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 103 | `StokFisi_UUID` | varchar(36) | ✓ |  | 47.5 |  |  |  | 30.2 | 3.8 | 0.3 | 36.5 | · | · | · |
| 104 | `MFMiktari` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 105 | `MFIndOrani` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 106 | `MFIndirim` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |

## İlişkiler

**Tanımlı foreign key'ler:**

- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md).`StokFisi_ID` (NO_ACTION)
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md).`StokKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `FFFaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `FasonDT_FID` → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Depolar_FID2` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Seriler_FID` → [SERILER](../tablolar/SERILER.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `UretimMamul_FID` → [URETIMMAMUL](../tablolar/URETIMMAMUL.md) _(ad kuralından tahmin)_
- `BakimMalzeme_FID` → [BAKIMMALZEME](../tablolar/BAKIMMALZEME.md) _(ad kuralından tahmin)_
- `UretimDT_FID` → [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `SiparisTakimDT_FID` → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_
- `DepoTalepDT_FID` → [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (10):**

- [ALTSTOK](../tablolar/ALTSTOK.md).`StokFisiDT_FID`
- [DEGISENSATIR](../tablolar/DEGISENSATIR.md).`StokFisiDT_FID`
- [FASONDT](../tablolar/FASONDT.md).`StokFisiDT_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`StokFisiDT_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md).`StokFisiDT_FID`
- [SERILER](../tablolar/SERILER.md).`GirisStokFisiDT_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`StokFisiDT_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`StokFisiDT_FID`
- [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md).`StokFisiDT_FID`
- [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md).`StokFisiDT_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [StokFisiDTAfterDelete](../triggerlar/StokFisiDTAfterDelete.md) | DELETE |  |
| [StokFisiDTAfterUpdate](../triggerlar/StokFisiDTAfterUpdate.md) | UPDATE |  |
| [TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md) | DELETE |  |
| [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md) | INSERT |  |
| [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md) | UPDATE |  |
| [TGR_STOKFISIDT_InsteadOf_Delete](../triggerlar/TGR_STOKFISIDT_InsteadOf_Delete.md) | DELETE | ✓ |
| [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md) | DELETE |  |
| [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md) | INSERT |  |
| [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md) | UPDATE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (3):** [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md), [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md)
- **Tabloya yazan `__` SP/fonksiyonlar (23):** [__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__HayvanCikisStokFisiDTKaydet](../prosedurler/__HayvanCikisStokFisiDTKaydet.md), [__HayvanGirisStokFisiDTKaydet](../prosedurler/__HayvanGirisStokFisiDTKaydet.md), [__Hayvan_BuyukBasStokFisiCikisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md), [__Hayvan_BuyukBasStokFisiDtGuncelle](../prosedurler/__Hayvan_BuyukBasStokFisiDtGuncelle.md), [__Hayvan_BuyukBasStokFisiGirisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md), [__Hayvan_Faturadt_stokfisiDtCikis_Guncelle](../prosedurler/__Hayvan_Faturadt_stokfisiDtCikis_Guncelle.md), [__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle](../prosedurler/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md), [__Hayvan_Kucukbas_DetaylariGuncelle](../prosedurler/__Hayvan_Kucukbas_DetaylariGuncelle.md), [__Hayvan_Kucukbas_StokDegistir](../prosedurler/__Hayvan_Kucukbas_StokDegistir.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__StokFisiDTDelete](../prosedurler/__StokFisiDTDelete.md), [__StokFisiDTInsertUpdate](../prosedurler/__StokFisiDTInsertUpdate.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (36):** [SP$BakimDigerKartKoduUpdateTek](../prosedurler/SP$BakimDigerKartKoduUpdateTek.md), [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [SP$DepoTransferiSatirlari](../prosedurler/SP$DepoTransferiSatirlari.md), [SP$UretimHarcananRezerve](../prosedurler/SP$UretimHarcananRezerve.md), [TGR_Fatura_InsteadOf_Delete](../triggerlar/TGR_Fatura_InsteadOf_Delete.md), [TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md), [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md), [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md), [TGR_STOKFISIDT_InsteadOf_Delete](../triggerlar/TGR_STOKFISIDT_InsteadOf_Delete.md), [TGR_StokFisi_InsteadOf_Delete](../triggerlar/TGR_StokFisi_InsteadOf_Delete.md), [__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__HayvanCikisStokFisiDTKaydet](../prosedurler/__HayvanCikisStokFisiDTKaydet.md), [__HayvanGirisStokFisiDTKaydet](../prosedurler/__HayvanGirisStokFisiDTKaydet.md), [__Hayvan_BuyukBasStokFisiCikisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md), [__Hayvan_BuyukBasStokFisiDtGuncelle](../prosedurler/__Hayvan_BuyukBasStokFisiDtGuncelle.md), [__Hayvan_BuyukBasStokFisiGirisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md), [__Hayvan_Faturadt_stokfisiDtCikis_Guncelle](../prosedurler/__Hayvan_Faturadt_stokfisiDtCikis_Guncelle.md), [__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle](../prosedurler/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md), [__Hayvan_Kucukbas_DetaylariGuncelle](../prosedurler/__Hayvan_Kucukbas_DetaylariGuncelle.md), [__Hayvan_Kucukbas_StokDegistir](../prosedurler/__Hayvan_Kucukbas_StokDegistir.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md), [__J_IRSALIYE_DELETE](../triggerlar/__J_IRSALIYE_DELETE.md), [__StokFisiDTDelete](../prosedurler/__StokFisiDTDelete.md), [__StokFisiDTInsertUpdate](../prosedurler/__StokFisiDTInsertUpdate.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md)

**Okuyanlar (38):** [FN$DepolarBarkodLokasyon](../fonksiyonlar/FN$DepolarBarkodLokasyon.md), [FN$DepolarinStokMevcudu](../fonksiyonlar/FN$DepolarinStokMevcudu.md), [FN$DepoStokMevcutlari](../fonksiyonlar/FN$DepoStokMevcutlari.md), [FN$DigerKartHareketleri](../fonksiyonlar/FN$DigerKartHareketleri.md), [FN$LokasyonStokMevcudu](../fonksiyonlar/FN$LokasyonStokMevcudu.md), [FN$SonAlisMaliyeti](../fonksiyonlar/FN$SonAlisMaliyeti.md), [FN$SonAlisMaliyetiTarihli](../fonksiyonlar/FN$SonAlisMaliyetiTarihli.md), [FN$StokDepoMevcudu](../fonksiyonlar/FN$StokDepoMevcudu.md), [FN$StokHareketleri](../fonksiyonlar/FN$StokHareketleri.md), [FN$StokMevcut](../fonksiyonlar/FN$StokMevcut.md), [FN$StokSonHareket](../fonksiyonlar/FN$StokSonHareket.md), [FN$TarihliStokDepoMevcudu](../fonksiyonlar/FN$TarihliStokDepoMevcudu.md), [FN$TarihliStokGenelMevcudu](../fonksiyonlar/FN$TarihliStokGenelMevcudu.md), [SP$DegisenFaturaStokToplamlari](../prosedurler/SP$DegisenFaturaStokToplamlari.md), [SP$DegisenStokFisiStokToplamlari](../prosedurler/SP$DegisenStokFisiStokToplamlari.md), [SP$DegisenStokToplamlari](../prosedurler/SP$DegisenStokToplamlari.md), [SP$DepoTransferiLotGirisi](../prosedurler/SP$DepoTransferiLotGirisi.md), [SP$FaturaStokToplamlari](../prosedurler/SP$FaturaStokToplamlari.md), [SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md), [SP$IrsaliyeStokToplamlari](../prosedurler/SP$IrsaliyeStokToplamlari.md), [SP$StokFisiAltStokBilgileriniYaz](../prosedurler/SP$StokFisiAltStokBilgileriniYaz.md), [SP$StokFisiStokToplamlari](../prosedurler/SP$StokFisiStokToplamlari.md), [StokHareketleri](../fonksiyonlar/StokHareketleri.md), [TGR_ALTSTOK_After_Insert](../triggerlar/TGR_ALTSTOK_After_Insert.md), [TGR_LOTHAREKET_After_Delete](../triggerlar/TGR_LOTHAREKET_After_Delete.md), [TGR_LOTHAREKET_After_Insert](../triggerlar/TGR_LOTHAREKET_After_Insert.md), [TGR_LOTHAREKET_After_Update](../triggerlar/TGR_LOTHAREKET_After_Update.md), [TGR_SERIHRKT_After_Insert](../triggerlar/TGR_SERIHRKT_After_Insert.md), [TGR_StokFisi_After_Delete](../triggerlar/TGR_StokFisi_After_Delete.md), [View_AktifDepoToplamlari](../viewler/View_AktifDepoToplamlari.md), [View_STOKFISIDT](../viewler/View_STOKFISIDT.md), [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md), [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md), [View_STOKOZET](../viewler/View_STOKOZET.md), [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md), [__StokSil](../prosedurler/__StokSil.md), [__TABLOSEVKIYATBARKOD_INSERT](../triggerlar/__TABLOSEVKIYATBARKOD_INSERT.md), [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_STOKFISIDT | CLUSTERED | ✓ | ✓ | StokFisiDT_ID |  |
| PK_STOKFISIDT_StokFisi_FID | NONCLUSTERED |  |  | StokFisi_FID |  |
| PK_STOKFISIDT_StokFisiDT_UUID | NONCLUSTERED |  |  | StokFisiDT_UUID | StokFisiDT_ID |
| PK_STOKFISIDT_StokKart_FID | NONCLUSTERED |  |  | StokKart_FID,ISLEMTARIHI |  |
| PK__STOKFISIDT | CLUSTERED | ✓ | ✓ | StokFisiDT_ID |  |
| IX_STOKFISIDT_StokFisi_FID4 | NONCLUSTERED |  |  | StokFisi_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokFisiDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `31754` |
    | Mezb·V3 | 100.0% | 53 | min `149746` · max `149799` |
    | Topt·V8 | 100.0% | 26 | min `158` · max `183` |
    | eTic·Adım | 100.0% | 5000 | min `1` · max `99246` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `12281` |
    | Ürt·Elitra | 100.0% | 5000 | min `206652` · max `506689` |
    | Ürt·Zelmira | 100.0% | 5000 | min `1` · max `11626` |
    | Ürt·Brango | 100.0% | 2870 | min `1` · max `2871` |

??? abstract "StokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 421 | min `1` · max `2941` |
    | Mezb·V3 | 100.0% | 20 | min `31515` · max `31537` |
    | Topt·V8 | 100.0% | 9 | min `15` · max `23` |
    | eTic·Adım | 99.4% | 1656 | min `1` · max `27247` |
    | eTic·DBMob | 100.0% | 1961 | min `1` · max `8895` |
    | Ürt·Elitra | 100.0% | 700 | min `27765` · max `68148` |
    | Ürt·Zelmira | 71.2% | 1661 | min `2` · max `5963` |
    | Ürt·Brango | 100.0% | 21 | min `1` · max `21` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 66.0% | 3 | min `8091` · max `8093` |
    | eTic·Adım | 5.7% | 6 | min `203` · max `20258` |
    | Ürt·Zelmira | 50.5% | 324 | min `1` · max `4784` |

??? abstract "StokFisiDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.8% | 2505 | min `11454` · max `31753` |
    | Mezb·V3 | 1.9% | 1 | min `149798` · max `149798` |
    | Topt·V8 | 42.3% | 11 | min `162` · max `182` |
    | eTic·DBMob | 23.5% | 1267 | min `2161` · max `12184` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1369 | min `8` · max `301842` |
    | Mezb·V3 | 100.0% | 13 | min `1` · max `1063` |
    | Topt·V8 | 100.0% | 6 | min `3240` · max `12690` |
    | eTic·Adım | 100.0% | 350 | min `3` · max `1342` |
    | eTic·DBMob | 100.0% | 1749 | min `16` · max `8803` |
    | Ürt·Elitra | 100.0% | 406 | min `22` · max `17082` |
    | Ürt·Zelmira | 100.0% | 233 | min `2` · max `2394` |
    | Ürt·Brango | 99.9% | 1927 | min `1` · max `15659` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 82.3% | 547 | min `11199` · max `42773` |
    | Ürt·Elitra | 100.0% | 93 | min `88720` · max `94445` |
    | Ürt·Brango | 3.8% | 4 | min `5482` · max `5616` |

??? abstract "FFFaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 66.0% | 7 | min `26878` · max `26884` |

??? abstract "IndMasHiz_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 0.1% | 1 | min `-1` · max `-1` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `3` |
    | Topt·V8 | 100.0% | 3 | min `1` · max `3` |
    | eTic·Adım | 99.4% | 2 | min `1` · max `12` |
    | eTic·DBMob | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Elitra | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Zelmira | 99.2% | 1 | min `1` · max `2` |
    | Ürt·Brango | 100.0% | 3 | min `1` · max `3` |

??? abstract "Depolar_FID2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.8% | 2 | `2` (2180); `1` (292) |
    | Mezb·V3 | 1.9% | 1 | `3` (1) |
    | Topt·V8 | 42.3% | 2 | `2` (10); `3` (1) |
    | eTic·DBMob | 23.5% | 2 | `1` (1107); `2` (160) |

??? abstract "TMP_Serino"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 30.3% | 782 | `-8437754` (2); `-8437753` (2); `-8435749` (2); `-8435112` (2); `-8433347` (2); `-8432552` (2); `-8431167` (2); `-8431158` (2) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 162 | min `2026-01-01T00:00:00` · max `5073-09-30T00:00:00` |
    | Mezb·V3 | 86.8% | 5 | min `2026-11-09T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 69.2% | 2 | min `2026-03-23T00:00:00` · max `2026-03-25T00:00:00` |
    | eTic·Adım | 99.4% | 43 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 217 | min `2026-01-01T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 5 | min `2026-04-21T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 99.2% | 107 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 4 | min `2026-01-05T00:00:00` · max `2026-10-05T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `Nisan` (1622); `Mayıs` (910); `Eylül` (697); `Haziran` (608); `Temmuz` (480); `Ağustos` (451); `Ekim` (153); `Kasım` (70) |
    | Mezb·V3 | 3.8% | 1 | `Kasım` (2) |
    | Topt·V8 | 69.2% | 1 | `Mart` (18) |
    | eTic·Adım | 93.2% | 4 | `Eylül` (2147); `Kasım` (1191); `Ekim` (1147); `Ağustos` (374) |
    | eTic·DBMob | 59.9% | 11 | `Mayıs` (1424); `Nisan` (374); `Ocak` (336); `Mart` (299); `Haziran` (281); `Şubat` (246); `Ekim` (122); `Ağustos` (46) |
    | Ürt·Elitra | 100.0% | 1 | `Kasım` (5000) |
    | Ürt·Brango | 3.8% | 1 | `Ekim` (108) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Stok` (4970); `Masraf` (30) |
    | Mezb·V3 | 98.1% | 1 | `Stok` (52) |
    | Topt·V8 | 100.0% | 1 | `Stok` (26) |
    | eTic·Adım | 100.0% | 1 | `Stok` (5000) |
    | eTic·DBMob | 100.0% | 1 | `Stok` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `Stok` (5000) |
    | Ürt·Zelmira | 100.0% | 1 | `Stok` (5000) |
    | Ürt·Brango | 100.0% | 2 | `Stok` (2866); `Hizmet` (4) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1673 | `Hot Wheels Tekli Araba 5785` (46); `Barkod no bulunamadı` (30); `Luggi Kız Bebek Jakarlı İp Askılı Body Beyaz-Pembe LG-4950` (24); `Luggi Sevimli Dino Yelek LG 8119` (24); `Golden Goat No:3 Keçi Sütü Bazlı Bebek Maması 400 gr` (20); `Luggi K Kol Body Ekru LG 6602` (20); `Slipstop Deniz Ve Havuz Ayakkabısı Dino Yeşil SS[8 hane] BED…` (20); `Minaga 10-14  Büyük Ceketli Likralı Yelekli Gömlekli PapyTk …` (20) |
    | Mezb·V3 | 98.1% | 13 | `DANA` (9); `SAKATAT TAKIM BÜYÜKBAŞ` (7); `DERİ BÜYÜKBAŞ` (7); `CİGER BÜYÜKBAŞ` (7); `KARKAS DANA` (7); `DANA BÜTÜN KEMİKSİZ KG` (3); `DANA KOL KEMİKSİZ` (2); `DANA KOL` (2) |
    | Topt·V8 | 92.3% | 6 | `BEYANNAME ÜCRETİ` (6); `İHRACAT İLAVE ARAÇ` (6); ` Ø77 CM 1000 MM ROLİK` (4); `GÜMRÜK STATÜ BELGESİ` (4); `NAYLON TORBA` (2); `YEŞİL BOBİN 180GR` (2) |
    | eTic·Adım | 100.0% | 368 | `KOL KLAPA    AHŞAP` (278); `FERMUAR BAŞLIĞI` (161); `SAFİR KOL  SİYAH` (148); `ASPİRİN NAYLON 105CM.` (144); `ŞERİT.` (144); `ŞERİT KANCASI` (144); `MİNDER-KIRLENT-PUF FERMUARI.` (130); `KIRLENT   ANTRASİT` (112) |
    | eTic·DBMob | 100.0% | 1730 | `BLUETOOH KULAKLIK A9 PRO ANC-ENC` (23); `Newface MS-2202BT RGB Kablosuz Hoparlör - Siyah` (20); `Joko ZD4 Pro 1.5 inç IPS Ekran IP68 Su Geçirmez Konuşma ve N…` (20); `SH-309 BT/FM/USB Hoparlör` (19); `GLRTECH SY-11 MÜZİK ÇALAR` (18); `V-LİKE MD-U112BT GOLD NOSTALJİ RADYO` (15); `Yesido iPhone 16 Pro PC17 Roza Magsafe Standlı Kapak` (14); `GLRTECH WSTER WS-1965 ARABA MÜZİK KUTUSU` (14) |
    | Ürt·Elitra | 100.0% | 414 | `KAVAK` (501); `22 DNS STD 240*140*2,5` (388); `DURALİT 2MM (130*250) (CM)` (205); `PROFİL 25*25*0.80 (6 metre:1 ad/boy)` (179); `OSB 15 MM 122*244 (CM)` (160); `SUNTA VİDASI 5*50` (139); `GÜRGEN` (110); `KONTRA 14MM 170*220 CM` (105) |
    | Ürt·Zelmira | 100.0% | 233 | `BELLA 4 KAPAKLI DOLAP 4 / 4` (75); `BELLA 4 KAPAKLI DOLAP 4 / 3` (75); `BELLA 4 KAPAKLI DOLAP 4 / 2` (75); `BELLA 4 KAPAKLI DOLAP 4 / 1` (66); `LİNEA 3 KAPAKLI DOLAP 4 / 4` (62); `LİNEA 3 KAPAKLI DOLAP 4 / 3` (62); `LİNEA 3 KAPAKLI DOLAP 4 / 2` (62); `CAPPİ 4 KAPAKLI DOLAP - 4 / 4` (59) |
    | Ürt·Brango | 100.0% | 1883 | `ÇELİK KAPI TEK KANAT EKONOMİK*` (182); `KASA EKONOMİK*` (177); `KANAT EKONOMİK*` (173); `KASA KÖRÜKLÜ AYARLI*` (69); `ÇELİK KAPI TEK KANAT*` (39); `YANGIN KANAT BELGELİ*` (28); `YANGIN KAPISI TEK KANAT BELGELİ*` (28); `KANAT LAMBALI PANEL*` (26) |

??? abstract "GIRENMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 75.9% | 17 | `1` (1949); `4` (210); `2` (109); `3` (92); `5` (49); `6` (46); `12` (18); `7` (8) |
    | Mezb·V3 | 43.4% | 11 | `1` (12); `2` (2); `5` (1); `0.2` (1); `22` (1); `33` (1); `44` (1); `55` (1) |
    | Topt·V8 | 42.3% | 5 | `6` (4); `2` (3); `5` (2); `3` (1); `1` (1) |
    | eTic·Adım | 16.2% | 128 | `1` (493); `2` (37); `4` (25); `5` (20); `100` (9); `3` (8); `72` (7); `40` (7) |
    | eTic·DBMob | 71.2% | 207 | `1` (927); `2` (483); `3` (341); `5` (285); `4` (250); `10` (121); `6` (105); `20` (65) |
    | Ürt·Elitra | 7.4% | 6 | `1` (329); `2` (83); `3` (20); `4` (7); `8` (4); `6` (4) |
    | Ürt·Zelmira | 6.2% | 0 | min `0` · max `2625000` |
    | Ürt·Brango | 96.4% | 608 | `1` (372); `2` (188); `10` (164); `20` (159); `5` (106); `3` (77); `6` (66); `15` (64) |

??? abstract "CIKANMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 21.6% | 17 | `1` (1899); `4` (210); `2` (108); `3` (92); `5` (49); `6` (46); `12` (18); `7` (7) |
    | Mezb·V3 | 15.1% | 8 | `1` (1); `22` (1); `33` (1); `44` (1); `55` (1); `256` (1); `325` (1); `500` (1) |
    | Topt·V8 | 57.7% | 8 | `6` (4); `2` (3); `5` (2); `1` (2); `3` (1); `132` (1); `88.2` (1); `136.36` (1) |
    | eTic·Adım | 77.6% | 470 | `1` (991); `2` (536); `4` (462); `3` (301); `6` (199); `5` (134); `0.02` (100); `5.7` (66) |
    | eTic·DBMob | 28.6% | 135 | `1` (485); `2` (235); `3` (155); `5` (112); `4` (101); `10` (44); `6` (35); `20` (34) |
    | Ürt·Elitra | 92.4% | 828 | `1` (359); `2` (261); `4` (259); `16` (144); `0.2` (127); `8` (98); `0.4` (76); `0.1` (63) |
    | Ürt·Zelmira | 2.7% | 9 | `1` (79); `2` (31); `3` (13); `5` (4); `10` (4); `4` (2); `6` (1); `20` (1) |
    | Ürt·Brango | 3.6% | 45 | `32` (13); `42` (13); `3` (13); `5` (13); `6` (3); `10` (3); `64` (2); `84` (2) |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.5% | 19 | `1` (3847); `4` (420); `2` (216); `3` (184); `5` (98); `6` (92); `12` (36); `7` (15) |
    | Mezb·V3 | 58.5% | 11 | `1` (13); `2` (2); `22` (2); `33` (2); `44` (2); `55` (2); `256` (2); `325` (2) |
    | Topt·V8 | 100.0% | 8 | `6` (8); `2` (6); `5` (4); `1` (3); `3` (2); `132` (1); `88.2` (1); `136.36` (1) |
    | eTic·Adım | 99.6% | 453 | `1` (1506); `2` (688); `4` (393); `3` (318); `6` (211); `5` (170); `400` (127); `570` (68) |
    | eTic·DBMob | 99.7% | 226 | `1` (1412); `2` (718); `3` (495); `5` (397); `4` (351); `10` (165); `6` (140); `20` (97) |
    | Ürt·Elitra | 99.8% | 828 | `1` (688); `2` (344); `4` (266); `16` (144); `0.2` (127); `8` (102); `3` (77); `0.4` (76) |
    | Ürt·Zelmira | 100.0% | 21 | `1` (4088); `2` (390); `3` (126); `5` (95); `4` (71); `10` (59); `15` (37); `6` (28) |
    | Ürt·Brango | 100.0% | 631 | `1` (373); `2` (188); `10` (167); `20` (160); `5` (119); `3` (90); `6` (69); `15` (65) |

??? abstract "REFBIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1 | `Adet` (4970) |
    | Mezb·V3 | 98.1% | 1 | `Kg` (52) |
    | Topt·V8 | 69.2% | 2 | `Adet` (10); `Kg` (8) |
    | eTic·Adım | 93.7% | 11 | `Adet` (3933); `Metre` (370); `Takım` (125); `GRAM` (119); `CM` (119); `Kg` (87); `M3` (60); `Gram` (15) |
    | eTic·DBMob | 100.0% | 1 | `ADET` (5000) |
    | Ürt·Elitra | 95.6% | 7 | `ADET` (3119); `KG` (557); `M3` (502); `MT` (490); `TOP` (64); `TAKIM` (48); `METRE` (4) |
    | Ürt·Brango | 99.9% | 14 | `Adet` (1898); `ADET(UNIT)` (433); `EA` (206); `Kg` (133); `Metre` (76); `Takım` (34); `M2` (33); `Çift` (18) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1 | `1` (4970) |
    | Mezb·V3 | 98.1% | 1 | `1` (52) |
    | Topt·V8 | 100.0% | 1 | `1` (26) |
    | eTic·Adım | 94.1% | 5 | `1` (4378); `0.01` (397); `0.029736` (51); `6` (17); `0.03599` (6) |
    | eTic·DBMob | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Zelmira | 8.9% | 1 | `1` (137) |
    | Ürt·Brango | 100.0% | 1 | `1` (2870) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1 | `Adet` (4970) |
    | Mezb·V3 | 98.1% | 1 | `Kg` (52) |
    | Topt·V8 | 100.0% | 2 | `Adet` (16); `Kg` (10) |
    | eTic·Adım | 100.0% | 11 | `Adet` (4085); `Metre` (391); `Takım` (129); `GRAM` (129); `CM` (129); `Kg` (87); `Gram` (15); `santimetre` (15) |
    | eTic·DBMob | 100.0% | 1 | `ADET` (5000) |
    | Ürt·Elitra | 100.0% | 7 | `ADET` (3349); `KG` (560); `M3` (501); `MT` (474); `TOP` (64); `TAKIM` (48); `METRE` (4) |
    | Ürt·Zelmira | 100.0% | 1 | `Adet` (5000) |
    | Ürt·Brango | 100.0% | 14 | `Adet` (1902); `ADET(UNIT)` (433); `EA` (206); `Kg` (133); `Metre` (76); `Takım` (34); `M2` (33); `Çift` (18) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 36.1% | 698 | `450` (52); `425` (48); `552.73` (46); `79.8` (46); `207.79` (38); `505.82` (30); `1138.094` (28); `423` (26) |
    | eTic·Adım | 56.2% | 322 | `0.6` (160); `203.4` (134); `1.8` (129); `19` (98); `251.369868` (91); `200` (89); `170` (89); `36.2` (88) |
    | eTic·DBMob | 99.9% | 844 | `10` (178); `11` (122); `15` (95); `5` (86); `2.5` (80); `3.5` (79); `9` (77); `3.75` (75) |
    | Ürt·Elitra | 98.5% | 461 | `13000` (501); `265` (382); `1.2` (203); `200` (202); `800` (160); `86.4` (160); `422` (136); `135` (123) |
    | Ürt·Zelmira | 3.5% | 0 | min `0` · max `14500` |
    | Ürt·Brango | 94.4% | 906 | `1680.16` (182); `541.9` (177); `1004.48` (173); `435` (73); `2536.9` (39); `216` (37); `1180` (35); `1100` (29) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Mezb·V3 | 98.1% | 1 | `TL` (52) |
    | Topt·V8 | 69.2% | 1 | `TL` (18) |
    | eTic·Adım | 93.7% | 1 | `TL` (4859) |
    | eTic·DBMob | 100.0% | 3 | `$` (3070); `TL` (1929); `€` (1) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (5000) |
    | Ürt·Brango | 100.0% | 1 | `TL` (2870) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 36.0% | 760 | `450` (48); `425` (48); `79.8` (46); `552.73` (38); `207.79` (38); `505.82` (30); `836` (24); `256.5` (24) |
    | eTic·Adım | 55.9% | 1185 | `36.2` (88); `610.2` (65); `193.3` (62); `46.766` (55); `0.59` (47); `53.6063` (46); `193` (46); `480.3213` (45) |
    | eTic·DBMob | 99.6% | 1568 | `10` (72); `15` (71); `30` (57); `20` (56); `11` (51); `9` (51); `7.5` (50); `27` (50) |
    | Ürt·Elitra | 98.4% | 1795 | `38.4` (90); `758.4` (60); `453.84` (38); `398.4` (38); `14.4` (36); `110.88` (34); `19.14` (28); `76.8` (27) |
    | Ürt·Zelmira | 3.5% | 0 | min `0` · max `41017458.312565` |
    | Ürt·Brango | 94.4% | 1732 | `33603.2` (34); `20089.6` (32); `10838` (32); `16801.6` (26); `5419` (24); `10044.8` (24); `435` (14); `150` (13) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 98.9% | 332 | `160707` (70); `160719` (60); `160710` (52); `160720` (52); `160709` (48); `160713` (48); `160715` (44); `160716` (38) |
    | Ürt·Brango | 3.8% | 6 | `1393` (21); `1390` (21); `1072` (21); `1414` (21); `1415` (12); `1073` (12) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 65.5% | 3 | `10` (3734); `20` (1136); `1` (96) |
    | Topt·V8 | 3.8% | 1 | `20` (1) |
    | eTic·Adım | 2.9% | 2 | `10` (15); `20` (3) |
    | eTic·DBMob | 59.9% | 1 | `20` (3221) |
    | Ürt·Elitra | 74.6% | 4 | `20` (3077); `10` (516); `1` (27); `18` (6) |
    | Ürt·Brango | 1.1% | 2 | `20` (30); `1` (2) |

??? abstract "KDVTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 22.2% | 756 | `42.5` (48); `15.96` (46); `45` (46); `5.5273` (38); `20.779` (38); `50.582` (30); `83.6` (24); `20` (24) |
    | eTic·Adım | 50.2% | 479 | `3.62` (88); `122.04` (65); `19.33` (62); `4.6766` (55); `0.118` (47); `5.36063` (46); `19.3` (46); `48.03213` (45) |
    | eTic·DBMob | 59.5% | 658 | `2.5` (57); `4.5` (49); `1.67` (47); `1.5` (45); `5` (43); `1.83` (42); `1.25` (40); `1` (36) |
    | Ürt·Elitra | 84.9% | 1594 | `6.4` (90); `126.4` (60); `2.4` (39); `75.64` (38); `66.4` (38); `18.48` (34); `1.2` (28); `1.74` (28) |
    | Ürt·Brango | 0.4% | 11 | `41.92` (2); `62.8416` (1); `62.84` (1); `82.4796` (1); `82.48` (1); `25.152` (1); `25.15` (1); `1.9638` (1) |

??? abstract "DVZBIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.5% | 692 | `450` (52); `425` (48); `552.73` (46); `79.8` (46); `207.79` (38); `505.82` (30); `1138.094` (28); `423` (26) |
    | eTic·Adım | 56.2% | 322 | `0.6` (160); `203.4` (134); `1.8` (129); `19` (98); `251.369868` (91); `200` (89); `170` (89); `36.2` (88) |
    | eTic·DBMob | 99.9% | 854 | `10` (178); `11` (122); `15` (95); `5` (86); `2.5` (80); `3.5` (79); `9` (76); `3.75` (74) |
    | Ürt·Elitra | 98.5% | 461 | `13000` (501); `265` (382); `1.2` (203); `200` (202); `800` (160); `86.4` (160); `422` (136); `135` (123) |
    | Ürt·Zelmira | 3.5% | 0 | min `0` · max `14500` |
    | Ürt·Brango | 94.4% | 906 | `1680.16` (182); `541.9` (177); `1004.48` (173); `435` (73); `2536.9` (39); `216` (37); `1180` (35); `1100` (29) |

??? abstract "STOKDOVIZEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.8% | 755 | `450` (48); `425` (48); `79.8` (46); `552.73` (38); `207.79` (38); `505.82` (30); `836` (24); `256.5` (24) |
    | eTic·Adım | 55.9% | 1182 | `36.2` (88); `610.2` (65); `193.3` (62); `46.766` (55); `0.59` (47); `53.6063` (46); `193` (46); `480.3213` (45) |
    | eTic·DBMob | 99.6% | 1570 | `10` (72); `15` (71); `20` (56); `30` (55); `11` (51); `9` (50); `7.5` (50); `27` (50) |
    | Ürt·Elitra | 98.4% | 1789 | `38.4` (96); `758.4` (60); `14.4` (36); `110.88` (34); `907.68` (30); `796.8` (30); `19.14` (28); `76.8` (27) |
    | Ürt·Zelmira | 3.5% | 0 | min `0` · max `41017458.312565` |
    | Ürt·Brango | 94.4% | 1731 | `33603.2` (34); `20089.6` (32); `10838` (32); `16801.6` (26); `5419` (24); `10044.8` (24); `435` (14); `150` (13) |

??? abstract "BIRIMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.4% | 8 | `550` (3); `2900` (1); `597.22` (1); `7263.63` (1); `11666.61` (1); `10999` (1); `5490` (1); `1149.99` (1) |
    | eTic·Adım | 55.5% | 303 | `170` (408); `0.6` (160); `203.4` (134); `19` (98); `251.369868` (91); `36.2` (88); `23.383` (75); `1013.2495` (74) |
    | eTic·DBMob | 47.7% | 714 | `10` (60); `12.5` (45); `7.5` (45); `5` (39); `11.25` (32); `2.5` (31); `15` (29); `1.25` (27) |
    | Ürt·Elitra | 98.5% | 461 | `13000` (501); `265` (382); `1.2` (203); `200` (202); `800` (160); `86.4` (160); `422` (136); `135` (123) |
    | Ürt·Zelmira | 3.5% | 0 | min `0` · max `14500` |
    | Ürt·Brango | 94.4% | 906 | `1680.16` (182); `541.9` (177); `1004.48` (173); `435` (73); `2536.9` (39); `216` (37); `1180` (35); `1100` (29) |

??? abstract "TOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.4% | 8 | `550` (3); `2900` (1); `597.22` (1); `7263.63` (1); `11666.61` (1); `10999` (1); `5490` (1); `8049.93` (1) |
    | eTic·Adım | 55.9% | 754 | `0.6` (160); `1.8` (129); `200` (89); `170` (89); `36.2` (88); `610.2` (65); `193.3` (62); `46.766` (55) |
    | eTic·DBMob | 7.6% | 237 | `10` (10); `9.17` (9); `7.5` (9); `10.83` (7); `15` (7); `5` (7); `30` (7); `12.5` (7) |
    | Ürt·Elitra | 98.4% | 1795 | `38.4` (90); `758.4` (60); `453.84` (38); `398.4` (38); `14.4` (36); `110.88` (34); `19.14` (28); `76.8` (27) |
    | Ürt·Brango | 0.8% | 22 | `125.76` (2); `209.6` (2); `314.21` (1); `384` (1); `199.68` (1); `897.89` (1); `412.4` (1); `504` (1) |

??? abstract "IRSALIYETARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 162 | min `2026-01-01T00:00:00` · max `5073-09-30T00:00:00` |
    | Topt·V8 | 3.8% | 1 | min `2026-03-23T00:00:00` · max `2026-03-23T00:00:00` |
    | eTic·Adım | 99.4% | 43 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 217 | min `2026-01-01T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 4 | min `2026-05-08T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 99.2% | 107 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 2 | min `2026-01-05T00:00:00` · max `2026-10-07T00:00:00` |

??? abstract "KODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1369 | `044228` (46); `037437` (24); `042667` (24); `060406` (24); `037435` (20); `065057` (20); `009406` (18); `047289` (18) |
    | Mezb·V3 | 98.1% | 13 | `00001` (9); `00008` (7); `00007` (7); `00009` (7); `00010` (7); `SE0017` (3); `SE0023` (2); `SE0009` (2) |
    | Topt·V8 | 88.5% | 6 | `05` (6); `03` (6); `PLS7710` (4); `04` (4); `07` (2); `TRK7525` (1) |
    | eTic·Adım | 100.0% | 352 | `151.04.001` (278); `150.07.002` (161); `151.05.003` (148); `150.10.007` (144); `150.03.028` (144); `150.03.027` (144); `150.07.003` (130); `151.03.002` (112) |
    | eTic·DBMob | 100.0% | 1749 | `000540` (23); `8985` (20); `9390` (19); `8468` (18); `7178` (18); `7608` (16); `9819` (14); `8914` (14) |
    | Ürt·Elitra | 100.0% | 406 | `S-000108` (501); `S-001388` (388); `S-000073` (205); `S-000380` (179); `S-005826` (160); `S-003021` (139); `S-001431` (110); `S-000983` (105) |
    | Ürt·Zelmira | 100.0% | 233 | `152.002.1.035` (75); `152.002.1.034` (75); `152.002.1.033` (75); `152.002.1.032` (66); `152.002.1.081` (62); `152.002.1.080` (62); `152.002.1.079` (62); `152.002.1.008` (59) |
    | Ürt·Brango | 100.0% | 1920 | `152.01.001` (182); `151.02.054` (177); `151.01.046` (173); `151.02.052` (69); `152.01.004` (39); `151.01.049` (28); `152.36.001` (28); `151.01.047` (26) |

??? abstract "DVZBIRIMMALIYETI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.1% | 8 | `550` (2); `2900` (1); `597.22` (1); `7263.63` (1); `11666.61` (1); `10999` (1); `5490` (1); `1149.99` (1) |
    | eTic·Adım | 56.2% | 322 | `0.6` (160); `203.4` (134); `1.8` (129); `19` (98); `251.369868` (91); `200` (89); `170` (89); `36.2` (88) |
    | eTic·DBMob | 47.7% | 694 | `10` (60); `12.5` (45); `7.5` (45); `5` (39); `11.25` (32); `2.5` (31); `15` (29); `1.25` (27) |
    | Ürt·Elitra | 98.5% | 461 | `13000` (501); `265` (382); `1.2` (203); `200` (202); `800` (160); `86.4` (160); `422` (136); `135` (123) |
    | Ürt·Zelmira | 3.5% | 0 | min `0` · max `14500` |
    | Ürt·Brango | 94.4% | 906 | `1680.16` (182); `541.9` (177); `1004.48` (173); `435` (73); `2536.9` (39); `216` (37); `1180` (35); `1100` (29) |

??? abstract "DVZTOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.1% | 8 | `550` (2); `2900` (1); `597.22` (1); `7263.63` (1); `11666.61` (1); `10999` (1); `5490` (1); `8049.93` (1) |
    | eTic·Adım | 55.9% | 754 | `0.6` (160); `1.8` (129); `200` (89); `170` (89); `36.2` (88); `610.2` (65); `193.3` (62); `46.766` (55) |
    | eTic·DBMob | 47.7% | 1255 | `25` (26); `22.5` (25); `10` (22); `15` (21); `30` (20); `50` (20); `8.33` (19); `9.17` (19) |
    | Ürt·Elitra | 98.4% | 1795 | `38.4` (90); `758.4` (60); `453.84` (38); `398.4` (38); `14.4` (36); `110.88` (34); `19.14` (28); `76.8` (27) |
    | Ürt·Zelmira | 3.5% | 0 | min `0` · max `41017458.312565` |
    | Ürt·Brango | 94.4% | 1731 | `33603.2` (34); `20089.6` (32); `10838` (32); `16801.6` (26); `5419` (24); `10044.8` (24); `435` (14); `150` (13) |

??? abstract "OZELKOD2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 13.2% | 1 | `1` (7) |
    | Ürt·Elitra | 98.9% | 3 | `11-3` (2881); `11-2` (1202); `11-1` (791) |
    | Ürt·Brango | 3.8% | 2 | `36-HAFTA` (66); `39-HAFTA` (42) |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 13.2% | 107 | `0-00001` (28); `0-00002` (14); `0-00029` (12); `0-00028` (12); `0-00027` (12); `0-00026` (12); `0-00022` (12); `0-00024` (12) |
    | Topt·V8 | 11.5% | 1 | `0-0001` (3) |
    | eTic·DBMob | 0.9% | 1 | `0-00001` (48) |
    | Ürt·Elitra | 98.9% | 68 | `0-0001` (652); `0-0002` (387); `0-0003` (316); `0-0004` (302); `0-0005` (258); `0-0006` (247); `0-0007` (224); `0-0008` (208) |
    | Ürt·Brango | 3.8% | 20 | `0-0001` (12); `0-0011` (6); `0-0010` (6); `0-0009` (6); `0-0008` (6); `0-0007` (6); `0-0006` (6); `0-0005` (6) |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 24.3% | 1421 | `[13 hane]` (3853); `[12 hane]` (126); `[8 hane]` (90); `[13 haneli numara]` (44); `4679` (10); `[14 hane]` (2); `[11 hane]` (2); `7095` (2) |
    | Ürt·Brango | 0.8% | 10 | `90,5x199` (4); `SAC DKP 1,2` (4); `96,5x101` (4); `SAC DKP 1,0` (2); `SAC DKP 1,1` (2); `91,5x200` (2); `SAC DKP 0,5` (2); `100,5x103` (2) |

??? abstract "KDVSIZTOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 31.1% | 760 | `450` (48); `425` (48); `79.8` (46); `552.73` (38); `207.79` (38); `505.82` (30); `836` (24); `256.5` (24) |
    | eTic·Adım | 55.9% | 1182 | `36.2` (88); `610.2` (65); `193.3` (62); `46.766` (55); `0.59` (47); `53.6063` (46); `193` (46); `480.3213` (45) |
    | eTic·DBMob | 59.5% | 615 | `8.3333` (60); `12.5` (57); `22.5` (49); `9.1667` (48); `16.6667` (48); `18.3333` (47); `13.3333` (44); `25` (43) |
    | Ürt·Elitra | 98.4% | 1815 | `38.4` (90); `758.4` (60); `378.2` (38); `332` (38); `14.4` (36); `110.88` (34); `19.14` (28); `76.8` (27) |
    | Ürt·Brango | 0.8% | 24 | `314.21` (1); `384` (1); `199.68` (1); `835.05` (1); `412.4` (1); `504` (1); `262.08` (1); `1096` (1) |

??? abstract "IR_SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 52.2% | 154 | `0-00001` (414); `0-00002` (147); `0-00003` (117); `0-00004` (97); `0-00005` (78); `0-00006` (75); `0-00007` (69); `0-00008` (58) |
    | Topt·V8 | 3.8% | 1 | `0-00001` (1) |
    | eTic·Adım | 92.1% | 5 | `0-00001` (3461); `0-0001` (1392); `0-0004` (2); `0-0003` (2); `0-0002` (2) |
    | eTic·DBMob | 36.3% | 1 | `0-00001` (1954) |
    | Ürt·Elitra | 8.2% | 1 | `0-00001` (546) |
    | Ürt·Brango | 0.2% | 1 | `0-00001` (6) |

??? abstract "TEVKIFAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 34.6% | 1 | `1` (2033) |
    | eTic·DBMob | 34.3% | 1 | `1` (1848) |

??? abstract "SEVIYE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 6.1% | 1 | `-1` (1093) |
    | eTic·DBMob | 2.6% | 2 | `-1` (139); `-2` (1) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 11.5% | 2 | `Sair Çıkış` (2); `ST_SairCikis` (1) |
    | eTic·Adım | 91.5% | 2 | `Üretim Çıkış` (3993); `Üretim Giriş` (833) |
    | Ürt·Elitra | 100.0% | 2 | `Üretim Çıkış` (4553); `Üretim Giriş` (447) |
    | Ürt·Brango | 3.8% | 2 | `Üretim Çıkış` (102); `Üretim Giriş` (6) |

??? abstract "LOKASYON"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 94.3% | 20 | `OBBKK[8 hane]` (20); `WBKN[8 hane]` (15); `PB-091126-1-2` (2); `PB-091126-1-1` (2); `PB-091126-2-4` (1); `PB-091126-2-3` (1); `PB-091126-4-3` (1); `PB-091126-3-4` (1) |
    | Ürt·Elitra | 7.9% | 328 | `106346` (8); `106344` (8); `107428` (8); `126387` (8); `107426` (7); `102082` (7); `102076` (7); `102077` (7) |
    | Ürt·Brango | 31.4% | 902 | `26125` (1); `26128` (1); `25513` (1); `25510` (1); `25509` (1); `25512` (1); `2897` (1); `3263` (1) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 5.7% | 6 | `EV*** Dİ*** TA*** DA***` (76); `Ke*** Kı*** İl***` (25); `İK*** MO***` (18); `SA*** ME***` (11); `ÖM*** MO*** MO***` (7); `ER*** GÜ*** KA***` (1) |
    | Ürt·Zelmira | 93.0% | 62 | `Mİ*** BE*** MU*** BE***` (755); `Sİ*** DT*** LT***` (530); `RA*** MO*** ÇO*** GE***` (507); `KA*** MO*** VE*** ZÜ***` (224); `AC*** Vİ*** MO***` (182); `AH*** Kİ***` (180); `CA*** BA*** SH***` (179); `CA*** HA*** MO*** SA***` (136) |

??? abstract "EKACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 5.7% | 6 | `F:FİS[7 hane]/02509-EVREN DİZAYN TAS. DAN.REK.MOB.SAN.TİC.A.Ş` (76); `F:FİS[7 hane]/02514-Kemal Kıvırcıoğlu İlkokulu` (25); `F:FİS[7 hane]/02676-İKRA MOBİLYA` (18); `F:FİS[7 hane]/02485-SAYKAR METAL` (11); `F:FİS[7 hane]/02394-ÖMER MODA  MOBİLYA` (7); `F:FİS[7 hane]/02543-ERCİYES GÜVENLİK  KAMERA` (1) |
    | Ürt·Zelmira | 93.0% | 297 | `F:RAM[13 hane]-SİS-TEM DTM LTD.ŞTİ` (376); `F:RAM[13 hane]-MİNİ BEBEK MUSTAFA BEY` (306); `F:HAS[13 hane]-MİNİ BEBEK MUSTAFA BEY` (242); `F:HAS[13 hane]-RAM MOBİLYA ÇOCUK GEREÇLERİ TESKSTİL VE T` (235); `F:RAM[13 hane]-KALBİM MOBİLYA VE ZÜCCACİYE / İLKNUR ASLA` (184); `F:RAM[13 hane]-RAM MOBİLYA ÇOCUK GEREÇLERİ TESKSTİL VE T` (158); `F:RAM[13 hane]-ACAR VİEM MOBİLYA` (136); `F:RAM[13 hane]-AHMET SAKA` (121) |

??? abstract "TOTALSTOK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.0% | 17 | `1` (3830); `4` (420); `2` (215); `3` (184); `5` (98); `6` (92); `12` (36); `7` (14) |
    | Mezb·V3 | 3.8% | 1 | `1` (2) |
    | Topt·V8 | 69.2% | 8 | `6` (6); `2` (4); `5` (2); `3` (2); `132` (1); `88.2` (1); `1` (1); `136.36` (1) |
    | eTic·Adım | 7.6% | 429 | `5` (60); `4` (51); `3` (30); `40` (25); `72` (24); `336` (18); `140` (18); `212` (18) |
    | eTic·DBMob | 52.1% | 135 | `1` (878); `2` (426); `3` (288); `5` (210); `4` (191); `10` (80); `20` (67); `6` (65) |

??? abstract "SATIRTUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.2% | 0 | min `0` · max `3846.96` |
    | eTic·Adım | 0.0% | 0 | min `0` · max `13760.7968` |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 55.8% | 1 | `TL` (4970) |
    | Mezb·V3 | 98.1% | 1 | `TL` (52) |
    | Topt·V8 | 69.2% | 1 | `TL` (18) |
    | eTic·Adım | 91.9% | 1 | `TL` (4841) |
    | eTic·DBMob | 59.9% | 2 | `$` (3042); `TL` (179) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (5000) |
    | Ürt·Brango | 3.8% | 1 | `TL` (108) |

??? abstract "IS_IRSALIYEDEN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 41.1% | 1 | `1` (2495) |
    | Mezb·V3 | 66.0% | 1 | `1` (35) |
    | Topt·V8 | 3.8% | 1 | `1` (1) |
    | eTic·Adım | 84.3% | 1 | `1` (3461) |
    | eTic·DBMob | 36.3% | 1 | `1` (1954) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Brango | 3.8% | 1 | `1` (108) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `ST_DepoTransferi` (4977); `ST_MalSayimi` (19); `ST_Devir` (4) |
    | Mezb·V3 | 98.1% | 3 | `ST_UretimGiris` (43); `ST_UretimCikis` (7); `ST_DepoTransferi` (2) |
    | Topt·V8 | 100.0% | 3 | `ST_DepoTransferi` (22); `ST_SairCikis` (3); `Sair Çıkış` (1) |
    | eTic·Adım | 94.3% | 3 | `ST_UretimCikis` (3998); `ST_UretimGiris` (848); `ST_MalSayimi` (18) |
    | eTic·DBMob | 100.0% | 5 | `ST_DepoTransferi` (2534); `ST_Devir` (1779); `ST_MalSayimi` (304); `ST_SairCikis` (274); `ST_SairGiris` (109) |
    | Ürt·Elitra | 100.0% | 2 | `ST_UretimCikis` (4553); `ST_UretimGiris` (447) |
    | Ürt·Zelmira | 8.9% | 1 | `ST_UretimCikis` (137) |
    | Ürt·Brango | 100.0% | 3 | `ST_Devir` (2762); `ST_UretimCikis` (102); `ST_UretimGiris` (6) |

??? abstract "OzelKod3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 52.8% | 4 | min `1` · max `4` |

??? abstract "ANABIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 22.5% | 698 | `450` (52); `425` (48); `552.73` (46); `79.8` (46); `207.79` (38); `505.82` (30); `1138.094` (28); `423` (26) |
    | eTic·Adım | 56.2% | 322 | `0.6` (160); `203.4` (134); `1.8` (129); `19` (98); `251.369868` (91); `200` (89); `170` (89); `36.2` (88) |
    | eTic·DBMob | 59.8% | 353 | `10` (130); `11` (120); `3.5` (71); `8` (69); `15` (68); `12` (66); `13.5` (65); `9` (63) |
    | Ürt·Elitra | 98.5% | 461 | `13000` (501); `265` (382); `1.2` (203); `200` (202); `800` (160); `86.4` (160); `422` (136); `135` (123) |
    | Ürt·Brango | 0.8% | 9 | `0.33` (4); `12` (4); `3.12` (4); `28.06` (2); `8` (2); `41.92` (2); `26.24` (2); `1000` (2) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 65.7% | 2 | `2` (4977); `1` (19) |
    | Mezb·V3 | 69.8% | 2 | `1` (28); `2` (9) |
    | Topt·V8 | 69.2% | 1 | `2` (18) |
    | eTic·Adım | 98.9% | 2 | `1` (3766); `2` (1223) |
    | eTic·DBMob | 59.9% | 2 | `2` (2808); `1` (413) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Zelmira | 93.0% | 2 | `2` (4907); `1` (39) |
    | Ürt·Brango | 3.8% | 1 | `1` (108) |

??? abstract "Miktar2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 5.7% | 9 | `1` (40); `2` (24); `3` (20); `4` (12); `5` (12); `400` (10); `6` (10); `760` (6) |
    | Ürt·Zelmira | 93.0% | 1 | `1` (4946) |
    | Ürt·Brango | 0.0% | 1 | `32` (1) |

??? abstract "Miktar3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 13.2% | 7 | `22` (1); `33` (1); `44` (1); `55` (1); `256` (1); `325` (1); `500` (1) |
    | Ürt·Brango | 0.2% | 3 | `3` (2); `5` (2); `42` (1) |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 6.0% | 10 | min `-14547` · max `28913` |
    | Ürt·Zelmira | 50.5% | 889 | min `1` · max `8513` |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 1.1% | 6 | min `203` · max `16969` |
    | Ürt·Zelmira | 50.5% | 324 | min `1` · max `4784` |

??? abstract "SiparisTakimDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 70.0% | 2874 | min `74838` · max `191812` |
    | Ürt·Elitra | 47.2% | 162 | min `66133` · max `71046` |

??? abstract "DepoTalepDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 15.4% | 4 | min `5` · max `9` |

??? abstract "StokFisiDT_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 65.5% | 5000 | `F4CDC3DA-D48F-4C98-8BB4-192FAD34BB70` (1); `6E39F4DA-C6DE-4AD4-A157-5A6A7CFE9E83` (1); `5ADEC760-2B0D-4E85-A8BC-DD0918D828E5` (1); `36E2C2A3-221B-4280-9E11-E3D53B2DEF06` (1); `34200C76-A5E1-4199-B9A8-F334AA4E0E5E` (1); `4820C752-E80B-4AAE-9948-AA[9 hane]C` (1); `A76169A9-0C09-433C-8228-A8ABCB10A4F4` (1); `A896AE00-8676-4ED1-8F72-196CCBA1E86D` (1) |
    | Mezb·V3 | 98.1% | 52 | `6F4E0D66-AC13-4DA4-A294-34D13B7E3F78` (1); `2d082a7d-27fe-4c8e-9750-aeddee15a6a9` (1); `e020f072-cdd6-4539-a526-3b8e079174ec` (1); `8c5f7c9a-27f4-40a5-9061-246f0061b153` (1); `9baec583-47e8-4b2d-b356-575612aa40bc` (1); `ab694048-ce37-4da7-baa6-a655cb39ae84` (1); `5c2963eb-65ab-4c5b-a3e1-8b9d[7 hane]a` (1); `dac5b812-e7d3-4c24-8157-b24b794e0daf` (1) |
    | Topt·V8 | 100.0% | 26 | `353F740E-46DC-4D78-AA92-85180BC2559D` (1); `51377ADB-3123-4FCC-B937-B22A1FB5D236` (1); `747C0E77-D730-4BDE-9202-3022FD65CD6B` (1); `3624C5A6-FDB0-40FF-A280-45E1632EE925` (1); `1DA49DBE-FCD9-4A32-B2EF-A0C4F8387C9B` (1); `F352750A-E2E7-48C6-A2D5-7A3A7DFD689F` (1); `DE5577F3-6A5F-47EA-A31B-AD7B88E1846F` (1); `F17E3390-AE5B-465D-8659-897D6A9BB447` (1) |
    | eTic·Adım | 91.8% | 3620 | `9828CB7A-3F7B-4A5C-AA4D-E2FF5E55DD86` (1); `80FB3C12-DF3D-4A85-A32C-CC[7 hane]D26` (1); `4D909F3C-A4BB-4F13-8375-74292A79C044` (1); `2DC05A21-4DD7-4CCB-94E3-AC466A86B046` (1); `4E364EC7-0BCF-4ABC-83F8-702F578DAAF1` (1); `707B3CFC-B0A5-4780-842B-5F30C9E861D7` (1); `270A23D2-79EA-4F85-84A7-8A8D995ABE22` (1); `4B2BD5EA-D364-4E73-A61B-E8E274593CE6` (1) |
    | eTic·DBMob | 54.9% | 2953 | `EE925B90-4DB6-4E3A-BEE4-B3AD1DD35A95` (1); `E98B0FFE-7662-4E2E-8469-17FA1C3EE824` (1); `4ECABE9E-911A-441E-B4EE-4D6CCBD7496C` (1); `BA48DEB2-540F-4426-A794-FFF6907BD2A4` (1); `6A126ECA-81BA-4997-B1DC-AFAC3BCDA727` (1); `1F62C6C4-FFCD-429E-8170-F6648A9DBCD3` (1); `8BB6FBCA-574F-426C-A425-BC78C6D9EE95` (1); `9452C07E-8EAC-4909-83AB-2B6BA227EF63` (1) |
    | Ürt·Elitra | 100.0% | 5000 | `981CE31E-963A-420B-B6A6-E66FBA164F9F` (1); `2C1BF69D-947F-4F04-853E-BD07EFF59DBA` (1); `84CACED2-1568-4AB0-9B1C-280A39E97EE7` (1); `C6D72FF1-84E6-4672-B888-B1023AF90DB9` (1); `2B84D95D-6F97-4E37-8A37-4005AAA51481` (1); `D7D2E736-8604-4162-A1AA-6A3A1FFAD542` (1); `EA982C91-A545-4BEB-B268-9D9C23E2A62D` (1); `D7317EFF-5D0F-44E8-8649-30DB[8 hane]` (1) |
    | Ürt·Zelmira | 93.8% | 5000 | `5D3E8179-F393-4E6D-B26B-442C3B6D1863` (1); `760A763A-F071-47AC-A4DC-DA64FA920DB0` (1); `9030BE3E-D9AC-4E3A-B78C-A5AA8EF167C7` (1); `EFB8C265-8462-43BD-9167-E4FA49283C18` (1); `7C18260F-2DDE-47CE-A701-C679D2174C5A` (1); `7C7ECD20-A155-45FE-81B7-7F13EAC1D5D7` (1); `2B3F6AE7-5F46-4A33-940A-288DEF4905C9` (1); `19A2E3B6-5463-4B45-9AC5-68030EB96CE6` (1) |
    | Ürt·Brango | 3.8% | 108 | `BD50C8D4-7740-451B-BA87-1C655633ED29` (1); `62808DC5-326D-47BA-9B8B-7B0CABFA9D67` (1); `5FD99CB1-B4E4-4046-A916-B07AB2CF55CE` (1); `D2B59EDE-B067-42BE-91BD-AE19F1897D62` (1); `707B5C1F-9A30-4DF5-8B01-81187B613208` (1); `19EB9B17-ADB6-4830-811F-6A327CC9A3A3` (1); `72DC954F-8E84-497D-B399-EDA45CB9A1D8` (1); `924E77AD-B25B-4EBB-8E79-D5FAFD821561` (1) |

??? abstract "StokFisi_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 47.5% | 425 | `36F73073-4DAF-442E-B532-6DCF7B1B0DEE` (212); `[7 hane]F-EC3C-48FF-9697-C838F9F7527B` (202); `AE169ECF-C4D2-44F0-A739-B1EF64CE6922` (174); `211615CA-F2C1-43FF-90BA-[8 hane]CFE6` (152); `361E15F1-5D70-48E4-BF4B-1E4B2B8EE100` (112); `8C576022-5D25-49FE-9794-[8 hane]E723` (109); `C701E38D-4C69-431E-BCEA-7CFC76225D1D` (102); `30E02CAB-D78B-42B5-A812-40A3E305061F` (98) |
    | Mezb·V3 | 30.2% | 5 | `66e6eee4-7625-41ec-afe9-a23a67372e1c` (4); `2d476306-67ee-467a-85a0-54a012b5a447` (4); `804c23f7-4d8e-494f-a690-9ed1e1cde430` (4); `eedeb872-b23b-4f19-bd11-70ac35abf114` (3); `[7 hane]e-7648-433b-b361-980f98e4c5c4` (1) |
    | Topt·V8 | 3.8% | 1 | `FF1CCBD0-071C-4E22-8A8B-283099C86191` (1) |
    | eTic·DBMob | 36.5% | 1954 | `6FEAB654-CC1D-40AC-B3B9-[9 hane]E27` (2); `F8571C57-4E94-4D8F-B3BD-459F0FFE372B` (2); `17C4DC2A-9A7C-4931-AB80-8AEF3CBCB3E8` (2); `8F5CDBB0-053B-4EE3-B6E6-BDA[7 hane]FC` (2); `681BAC34-0756-4826-B037-FB4C0530A99A` (2); `7F198D47-8FDB-4004-8240-73C4D[7 hane]` (2); `2AB77C7E-A32A-4DA9-8C18-BFE72EC5A615` (2); `2B9ED292-CF92-43EE-B413-2B8DD874E498` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 25.751 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:40 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 53 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 26 | 2026-10-13 12:32:37 |
| eTic·Adım | eticaret | 77.148 | 2026-11-17 12:04:38 |
| eTic·DBMob | eticaret | 5.381 | 2026-08-24 14:52:26 |
| Ürt·Elitra | uretim | 505.652 | 2026-09-22 12:28:45 |
| Ürt·Zelmira | uretim | 10.319 | 2026-03-30 09:30:34 |
| Ürt·Brango | uretim | 2.870 | 2026-11-11 10:37:15 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKFISIDT.md`</small>
