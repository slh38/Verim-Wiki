# SIPARISDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş/teklif satırları — miktar, karşılanan/kalan/bekleyen miktarlar, satır durumu; faturalanınca FATURADT.SiparisDT_FID ile karşılanır ve STOKKART rezerv/beklenen toplamlarını besler.

## Açıklama

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_SiparisDT_After_Insert` | Stoğun REZERVMIKAR (alınan) ve BEKLENENSIPARIS (verilen) toplamlarını yeniden hesaplar; `SP$SiparisDurumuAyarla_SiparisSatirinaGore` |
| UPDATE | `TGR_SiparisDT_After_Update` | Satırların KALAN toplamına göre başlık DURUMKODU'nu (Karşılandı / Bekliyor / Kısmi…) ayarlar; rezerv/beklenen toplamları |
| DELETE | `TGR_SiparisDT_InsteadOf_Delete` | ALTSTOKSIPARIS, SIPARISSTOKDETAY, SPRLOTHAREKET, SIPARISTAKIMDT, SEVKIYATBARKOD, SPSEVKIYATDT kayıtlarını siler, sonra satırı |
| DELETE | `TGR_SiparisDT_After_Delete` | Rezerv/beklenen toplamları, başlık durumu |
| DELETE | `__SIPARISDT_DEL` | Verilen siparişte __REZERVSTOK bekleyen miktarını geri alır; toplu üretim kaydını siler |

Alınan siparişlerin karşılanması: `FATURADT.SiparisDT_FID` dolu satırlar faturalanınca FATURADT trigger'ı `SP$SiparisDurumuAyarla_SiparisSatirinaGore`'yi çağırır → KARSILANAN güncellenir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SiparisDT_ID` 🔑 identity | int |  | Birincil anahtar. FATURADT.SiparisDT_FID, SEVKIYATBARKOD, __REZERVSTOK, ALTSTOKSIPARIS buraya bakar. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `Siparis_FID` | int | ✓ | Başlık → SIPARIS.<br>→ [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 3 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 4 | `StokKart_FID` | int | ✓ | Stok.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 5 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 6 | `IrsaliyeDT_FID` | int | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 7 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **100.0** |  | **100.0** |  | **100.0** | **97.3** | **98.5** | **100.0** | **99.9** | **100.0** | **99.6** |
| 8 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 9 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · | · | · | · | · |
| 10 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 11 | `ISLEMTIPI` | varchar(20) | ✓ |  | **99.8** |  | **100.0** |  | · | · | **96.1** | **100.0** | · | · | · |
| 12 | `ISLEMTARIHI` | datetime | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 13 | `DONEM` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 14 | `CARIKODU` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 15 | `ACIKLAMA` | varchar(100) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **99.7** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 16 | `MIKTARI` | decimal(18,6) | ✓ | Sipariş miktarı (satır biriminde). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **98.7** |
| 17 | `GIRENMIKTAR` | decimal(18,6) | ✓ | Verilen sipariş miktarı (ana birim). | · |  | · |  | · | 9.2 | · | · | 40.4 | · | 0.3 |
| 18 | `CIKANMIKTAR` | decimal(18,6) | ✓ | Alınan sipariş miktarı (ana birim). | **100.0** |  | **100.0** |  | **100.0** | **89.8** | **100.0** | **100.0** | **59.5** | **100.0** | **98.7** |
| 19 | `BIRIMI` | varchar(10) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 20 | `TESLIMTARIHI` | datetime | ✓ | Satır termin tarihi.<br>**mezbaha:** Hayvan ön listesinde hayvanın **doğum tarihi** (__Hayvan_Onliste_HayvanSiparisDetayYaz). Aynı satırda EKALAN1 = hayvan sahibi, EKALAN2 = sahibinin TC kimlik no, EKACIKLAMA = hayvan türü, URETICIKODU = 'Analiz Takip' (36 ay ve üstü), LOKASYON = kulak no. | 0.5 |  | 33.3 |  | · | · | · | · | **98.8** | · | 0.8 |
| 21 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  | **100.0** |  | **85.7** |  | · | **97.4** | **99.9** | **100.0** | **90.0** | 8.3 | **85.3** |
| 22 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 23 | `TOPLAM` | decimal(18,6) | ✓ |  | **100.0** |  | **85.7** |  | · | **97.4** | **99.9** | **100.0** | **90.0** | 8.3 | **85.2** |
| 24 | `OZELKOD` | varchar(30) | ✓ | Satır özel kodu (e-ticarette pazar yeri kodu). | **99.8** |  | · |  | · | · | **96.1** | **100.0** | · | · | 0.1 |
| 25 | `IND` | decimal(18,6) | ✓ |  | · |  | 4.8 |  | · | 0.7 | · | · | 38.4 | **75.0** | · |
| 26 | `INDTL` | decimal(18,6) | ✓ |  | · |  | 4.8 |  | · | 0.7 | · | · | 38.3 | · | · |
| 27 | `REFBIRIMI` | varchar(10) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.8** | **100.0** | **99.6** |
| 28 | `REFCARP` | decimal(18,6) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **99.1** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 29 | `KARSILANAN` | decimal(18,6) | ✓ | Fatura/irsaliye ile karşılanan miktar (SP$SiparisDurumuAyarla_SiparisSatirinaGore FATURADT'den hesaplar). | **96.8** |  | 28.6 |  | · | 0.1 | **91.6** | **95.0** | **80.4** | · | **83.0** |
| 30 | `KDV` | decimal(18,6) | ✓ |  | **91.0** |  | **95.2** |  | · | **82.1** | **96.6** | **100.0** | 21.7 | **100.0** | **81.2** |
| 31 | `KDVTL` | decimal(18,6) | ✓ |  | **91.0** |  | **81.0** |  | · | **79.5** | **96.5** | **100.0** | 15.3 | 8.3 | **70.5** |
| 32 | `LOKASYON` | varchar(20) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 33 | `KODU` | varchar(30) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **97.3** | **100.0** | **99.9** | **100.0** | **99.6** |
| 34 | `DURUMU` | varchar(15) | ✓ | Durum metni (DURUMKODU ile senkron olmayabilir). | **98.9** |  | **100.0** |  | **100.0** | 0.1 | **63.2** | **100.0** | **59.5** | · | **99.6** |
| 35 | `SATIR` | varchar(8) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 36 | `HAZIRLANMATARIHI` | datetime | ✓ |  | · |  | · |  | · | · | · | · | 8.4 | · | · |
| 37 | `HAZIRTARIHI` | datetime | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 38 | `BARKOD` | varchar(30) | ✓ | Satılan barkod (e-ticarette pazar yeri barkodu). | **96.2** |  | 23.8 |  | · | · | **89.1** | **99.7** | · | · | **60.4** |
| 39 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  | **100.0** |  | **85.7** |  | · | **97.4** | **99.9** | **100.0** | **90.0** | 8.3 | **85.2** |
| 40 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  | **100.0** |  | **85.7** |  | · | **97.4** | **99.9** | **100.0** | **90.0** | 8.3 | **85.2** |
| 41 | `TURU` | varchar(10) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 42 | `OTVTUTARI` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 43 | `OTV` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 44 | `ALTIND` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 45 | `IND2` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 46 | `IND3` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 47 | `IND4` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 48 | `IND5` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 49 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  | · |  | · |  | · | 6.0 | · | · | 32.4 | · | · |
| 50 | `MASRAF` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 51 | `TEVKIFAT` | bit | ✓ |  | 0.5 |  | · |  | · | 15.1 | · | · | 26.1 | **100.0** | · |
| 52 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 53 | `SIPARISNO` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 54 | `KALAN` hesaplanan | decimal(20,6) | ✓ | Karşılanmamış miktar (hesaplanan). REZERVMIKAR = Σ KALAN × REFCARP (alınan siparişler). | 3.2 |  | **71.4** |  | **100.0** | **100.0** | 8.9 | 5.1 | 39.5 | **100.0** | 21.6 |
| 55 | `IPTALTARIHI` | datetime | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 56 | `CARIADI` | varchar(75) | ✓ |  | **99.9** |  | **100.0** |  | **100.0** | **100.0** | **99.6** | **100.0** | **99.9** | **100.0** | **99.6** |
| 57 | `OZELKOD2` | varchar(20) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 58 | `OZELKOD3` | varchar(20) | ✓ |  | · |  | · |  | · | · | · | · | 41.8 | · | 47.7 |
| 59 | `EKACIKLAMA` | varchar(120) | ✓ | Ek açıklama.<br>**eticaret:** Varyant ('Beden - 4yaş').<br>**toptan:** Ödeme şartı ('90GÜN ÇEK', 'K.K TKST'). | 29.5 |  | · |  | · | 0.8 | 7.1 | 30.3 | 6.5 | · | · |
| 60 | `HAZIRMIKTAR` | decimal(18,6) | ✓ | Ürün toplamada hazırlanan miktar — sevkiyat barkodlarından (barkodun 13–19. karakterleri miktar) hesaplanır. | · |  | · |  | · | 0.1 | · | · | **51.6** | · | · |
| 61 | `BEKLEYENMIKTAR` hesaplanan | decimal(21,6) | ✓ | Bekleyen miktar (hesaplanan). | 3.2 |  | **71.4** |  | **100.0** | **100.0** | 8.9 | 5.1 | **83.5** | **100.0** | 21.6 |
| 62 | `BEKLEMENEDENI` | varchar(30) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 63 | `EN` | varchar(10) | ✓ |  | · |  | · |  | · | · | · | · | · | · | **98.0** |
| 64 | `BOY` | varchar(10) | ✓ |  | · |  | · |  | · | · | · | · | · | · | **98.0** |
| 65 | `YUKSEKLIK` | varchar(10) | ✓ |  | · |  | · |  | · | · | · | · | · | · | **97.9** |
| 66 | `AGIRLIK` | varchar(10) | ✓ | Ağırlık.<br>**toptan:** Gramaj ('155GR/MT', '840 GR') — %56. | · |  | · |  | · | **55.9** | · | · | · | · | 13.9 |
| 67 | `EKALAN1` | varchar(50) | ✓ | Ek alan 1.<br>**eticaret:** Pazar yeri sipariş no / beden.<br>**siparis:** GeraPOSWeb '1' yazar. | **75.2** |  | **100.0** |  | · | · | **89.5** | **74.0** | · | · | · |
| 68 | `EKALAN2` | varchar(50) | ✓ | Ek alan 2.<br>**eticaret:** Pazar yeri satır/ürün kodu (HBV…). | 25.9 |  | · |  | · | · | 6.6 | 26.0 | · | · | · |
| 69 | `EKFIYAT1` | decimal(18,6) | ✓ |  | 0.5 |  | · |  | · | · | 2.3 | 0.4 | · | · | · |
| 70 | `ISLEMKODU` | varchar(25) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 71 | `DURUMKODU` | varchar(25) | ✓ | Satır durumu (SP_Bekliyor, SP_Hazir, SP_Hazirlaniyor, SP_Karsilandi, SP_IptalEdildi, SP_OnayBekliyor…). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 72 | `TMP_Serino` | int | ✓ | Geçici negatif kimlik (masaüstü kayıt). | **99.8** |  | · |  | · | · | **96.1** | **100.0** | · | **100.0** | · |
| 73 | `STOKDOVIZI` | varchar(5) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 74 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 75 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 76 | `OzelKod3_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 77 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  | **100.0** |  | **85.7** |  | · | **96.9** | **99.9** | **100.0** | **90.0** | 8.3 | **85.2** |
| 78 | `WebSiparisDT_ID` | int | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 79 | `GC_Tipi` | smallint | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 80 | `Upt_Flg` | smallint | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **99.6** |
| 81 | `ASAMADURUMU` | varchar(30) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 82 | `SECIM` | bit | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 83 | `URETIMMIKTARI` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | 28.2 | · | · |
| 84 | `DevirKarsilanan` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | 0.2 | 12.5 | 0.5 |
| 85 | `URETICIKODU` | varchar(20) | ✓ | Çekirdekte üretici kodu; __SevkiyatOnayiVer '1' yazar = sevkiyat onayı verildi işareti. | 0.5 |  | · |  | · | · | 2.3 | 0.4 | 47.5 | · | · |
| 86 | `WebSiparis_ID` | int | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 87 | `TakimiBozma` | bit | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 88 | `Miktar2` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | **82.5** |
| 89 | `Miktar3` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | **79.7** |
| 90 | `Miktar4` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 91 | `KalanMiktar2` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | 12.1 |
| 92 | `KalanMiktar3` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | 12.5 |
| 93 | `KarsiSiparisMiktari` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 94 | `KarsilananTedarikMiktari` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 95 | `KalanTedarikMiktari` hesaplanan | decimal(19,6) | ✓ | Tedarik edilmesi gereken kalan miktar. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **98.7** |
| 96 | `SiparislenenTedarikMiktari` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 97 | `WebTeklif_ID` | int | ✓ | Ad yanıltıcı — __REZERV* trigger'ları rezerv tamam ise 1, değilse 0 yazar (hazır bayrağı). | · |  | · |  | · | · | · | · | 3.5 | · | 5.5 |
| 98 | `WebTeklifDT_ID` | int | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 99 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  | **100.0** |  | **85.7** |  | · | **97.4** | **99.9** | **100.0** | **90.0** | 8.3 | **85.2** |
| 100 | `WebSiparisNo` | varchar(20) | ✓ | Web sipariş no ('False' gibi anlamsız değerler var). | **99.8** |  | · |  | · | · | **96.1** | **100.0** | · | · | · |
| 101 | `SATIRTUTARI` | decimal(18,6) | ✓ |  | **100.0** |  | **85.7** |  | · | **97.4** | **99.9** | **100.0** | **90.0** | 8.3 | **85.2** |
| 102 | `EkVergiler` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 103 | `MatrahEkVergi` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 104 | `SEVIYE` | smallint | ✓ | Takım/alt satır seviyesi. | 0.1 |  | · |  | · | **86.9** | · | · | · | **58.3** | · |
| 105 | `TakimUrun` | bit | ✓ |  | · |  | · |  | · | · | **89.1** | · | 27.1 | **100.0** | · |
| 106 | `PaketAdedi` | smallint | ✓ | Hazırlanan koli/paket sayısı (SEVKIYATBARKOD sayısı). | · |  | · |  | · | 0.1 | · | · | **50.0** | · | · |
| 107 | `SevkEdilenPaket` | smallint | ✓ |  | · |  | · |  | · | · | · | · | 47.1 | · | · |
| 108 | `HazirDurumu` | bit | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 109 | `KoliAdedi` | smallint | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 110 | `DigerDoviz` | varchar(5) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 111 | `DigerDovizFiyat` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 112 | `SiparisBekleyenTedarikMiktari` hesaplanan | decimal(19,6) | ✓ | Tedarik siparişi verilmesi bekleyen miktar. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **98.7** |
| 113 | `SevkBekleyenMiktar` hesaplanan | decimal(19,6) | ✓ | Sevk bekleyen miktar. | · |  | · |  | · | 0.1 | · | · | 4.0 | · | · |
| 114 | `TOTALSTOK` | decimal(18,6) | ✓ |  | 1.8 |  | · |  | · | **53.0** | 0.1 | · | · | **100.0** | 0.2 |
| 115 | `Siparis_UUID` | varchar(36) | ✓ | Başlık UUID'si. | **100.0** |  | **100.0** |  | **100.0** | 4.2 | **99.1** | **95.9** | **83.9** | · | 8.7 |
| 116 | `SiparisDT_UUID` | varchar(36) | ✓ | Satır UUID'si. | **100.0** |  | **100.0** |  | **100.0** | 4.2 | **99.1** | **95.9** | **83.9** | · | 8.7 |
| 117 | `SPSevkiyatPlani_FID` | int | ✓ | → [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · | · | · | · | · |
| 118 | `MFMiktari` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 119 | `MFIndOrani` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 119 | `MFIndirim` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 121 | `SevkOnay` | bit | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 122 | `UrunToplamaOnay` | bit | ✓ | Ürün toplama onayı verildi (__UrunToplamaOnayiVer). | · |  | · |  | · | · | · | · | · | · | · |

## İlişkiler

**Tanımlı foreign key'ler:**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md).`Siparis_ID` (NO_ACTION)
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md).`StokKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `IrsaliyeDT_FID` → ❓ _hedef bulunamadı_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `SPSevkiyatPlani_FID` → [SPSEVKIYATPLANI](../tablolar/SPSEVKIYATPLANI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (42):**

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md).`SiparisDT_FID`
- [ANIMSAT](../tablolar/ANIMSAT.md).`SiparisDT_FID`
- [BELGETEKNIKDETAY](../tablolar/BELGETEKNIKDETAY.md).`SiparisDT_FID`
- [DEGISENSATIR](../tablolar/DEGISENSATIR.md).`SiparisDT_FID`
- [DEGISENSATIR](../tablolar/DEGISENSATIR.md).`SiparisDT_FID2`
- [FATURADT](../tablolar/FATURADT.md).`SiparisDT_FID`
- [FATURADT](../tablolar/FATURADT.md).`SiparisDT_FID2`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`SiparisDT_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`SiparisDT_FID2`
- [GELENSIPARISDT](../tablolar/GELENSIPARISDT.md).`SiparisDT_FID`
- [KALITEKONTROL](../tablolar/KALITEKONTROL.md).`SiparisDT_FID`
- [KARGOBILGISI](../tablolar/KARGOBILGISI.md).`SiparisDT_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`SiparisDT_FID`
- [SEVKIYATPLANI](../tablolar/SEVKIYATPLANI.md).`SiparisDT_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`SiparisDT_FID`
- [SIPARISIHRACATSTOK](../tablolar/SIPARISIHRACATSTOK.md).`SiparisDT_FID`
- [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md).`SiparisDT_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md).`SiparisDT_FID`
- [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md).`SiparisDT_FID`
- [SPSERILER](../tablolar/SPSERILER.md).`SiparisDT_FID`
- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md).`SiparisDT_FID`
- [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md).`SiparisDT_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`SiparisDT_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`SiparisDT_FID`
- [URETIM](../tablolar/URETIM.md).`SiparisDT_FID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md).`SiparisDT_FID`
- [URETIMSIPARIS](../tablolar/URETIMSIPARIS.md).`SiparisDT_FID`
- [__DEPOTRANSFERDT](../tablolar/__DEPOTRANSFERDT.md).`SiparisDT_FID`
- [__DEPOTRANSFERONAYDT](../tablolar/__DEPOTRANSFERONAYDT.md).`SiparisDT_FID`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md).`SiparisDT_FID`
- [__REZERVSTOK_DEL](../tablolar/__REZERVSTOK_DEL.md).`SiparisDT_FID`
- [__SECIMYAZDIRDT](../tablolar/__SECIMYAZDIRDT.md).`SiparisDT_FID`
- [__SEVKIYATONAYDT](../tablolar/__SEVKIYATONAYDT.md).`SiparisDT_FID`
- [__SiparisDT_Tedarik](../tablolar/__SiparisDT_Tedarik.md).`SiparisDT_FID`
- [__SIPARISREZERVLOKASYON](../tablolar/__SIPARISREZERVLOKASYON.md).`SiparisDT_FID`
- [__SIPARISURETIM](../tablolar/__SIPARISURETIM.md).`SiparisDT_FID`
- [__TEDARIKPLAN](../tablolar/__TEDARIKPLAN.md).`SiparisDT_FID`
- [__TESLIMTARIHI](../tablolar/__TESLIMTARIHI.md).`SiparisDT_FID`
- [__TOPLUURETIM](../tablolar/__TOPLUURETIM.md).`SiparisDT_FID`
- [__URETIM](../tablolar/__URETIM.md).`SiparisDT_FID`
- [__URETIMPLANLAMA](../tablolar/__URETIMPLANLAMA.md).`SiparisDT_FID`
- [__URUNTOPLAMAONAYDT](../tablolar/__URUNTOPLAMAONAYDT.md).`SiparisDT_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SiparisDT_After_Delete](../triggerlar/TGR_SiparisDT_After_Delete.md) | DELETE |  |
| [TGR_SiparisDT_After_Insert](../triggerlar/TGR_SiparisDT_After_Insert.md) | INSERT |  |
| [TGR_SiparisDT_After_Update](../triggerlar/TGR_SiparisDT_After_Update.md) | UPDATE |  |
| [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md) | DELETE | ✓ |
| [__SIPARISDT_DEL](../triggerlar/__SIPARISDT_DEL.md) | DELETE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (1):** [__SIPARISDT_DEL](../triggerlar/__SIPARISDT_DEL.md)
- **Tabloya yazan `__` SP/fonksiyonlar (9):** [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md), [__Hayvan_Onliste_HayvanFaturaDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__Hayvan_Onliste_HayvanSiparisDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisDetayYaz.md), [__SevkiyatBarkodGuncelle](../prosedurler/__SevkiyatBarkodGuncelle.md), [__SevkiyatBarkodSilGuncelle](../prosedurler/__SevkiyatBarkodSilGuncelle.md), [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md), [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md), [__UrunToplamaOnayiVer](../prosedurler/__UrunToplamaOnayiVer.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (40):** [SP$BakimDigerKartKoduUpdateTek](../prosedurler/SP$BakimDigerKartKoduUpdateTek.md), [SP$BakimSiparisKalanlariniAyarla](../prosedurler/SP$BakimSiparisKalanlariniAyarla.md), [SP$BakimSiparisKalanveDurumYaz](../prosedurler/SP$BakimSiparisKalanveDurumYaz.md), [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [SP$GelenSiparisIptalKontrol](../prosedurler/SP$GelenSiparisIptalKontrol.md), [SP$SGeleniparisIptalEdildi](../prosedurler/SP$SGeleniparisIptalEdildi.md), [SP$SiparisDTKalanToplamlari](../prosedurler/SP$SiparisDTKalanToplamlari.md), [SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md), [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md), [TGR_SevkiyatBarkod_After_Delete](../triggerlar/TGR_SevkiyatBarkod_After_Delete.md), [TGR_SevkiyatBarkod_After_Insert](../triggerlar/TGR_SevkiyatBarkod_After_Insert.md), [TGR_SevkiyatPlaniDT_After_Delete](../triggerlar/TGR_SevkiyatPlaniDT_After_Delete.md), [TGR_SevkiyatPlaniDT_After_Insert](../triggerlar/TGR_SevkiyatPlaniDT_After_Insert.md), [TGR_SiparisDT_After_Update](../triggerlar/TGR_SiparisDT_After_Update.md), [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md), [TGR_Siparis_InsteadOf_Delete](../triggerlar/TGR_Siparis_InsteadOf_Delete.md), [TGR_SPSEVKIYATPLANIDT_After_Delete](../triggerlar/TGR_SPSEVKIYATPLANIDT_After_Delete.md), [TGR_SPSEVKIYATPLANIDT_After_Update](../triggerlar/TGR_SPSEVKIYATPLANIDT_After_Update.md), [TGR_Uretim_After_Insert](../triggerlar/TGR_Uretim_After_Insert.md), [TGR_Uretim_After_Update](../triggerlar/TGR_Uretim_After_Update.md), [TGR_Uretim_InsteadOf_Delete](../triggerlar/TGR_Uretim_InsteadOf_Delete.md), [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md), [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md), [__Hayvan_Onliste_HayvanFaturaDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__Hayvan_Onliste_HayvanSiparisDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisDetayYaz.md), [__REZERVDELETE](../triggerlar/__REZERVDELETE.md), [__REZERVINSERT](../triggerlar/__REZERVINSERT.md), [__REZERVUPDATE](../triggerlar/__REZERVUPDATE.md), [__SevkiyatBarkodGuncelle](../prosedurler/__SevkiyatBarkodGuncelle.md), [__SevkiyatBarkodSilGuncelle](../prosedurler/__SevkiyatBarkodSilGuncelle.md), [__SEVKIYATBARKOD_UPDATE](../triggerlar/__SEVKIYATBARKOD_UPDATE.md), [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md), [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md), [__SIPARIS_Delete](../triggerlar/__SIPARIS_Delete.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md), [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md), [__UrunToplamaOnayiVer](../prosedurler/__UrunToplamaOnayiVer.md)

**Okuyanlar (52):** [FN$AltStokToplamlariniGetir](../fonksiyonlar/FN$AltStokToplamlariniGetir.md), [FN$DepoyaGoreStoklar](../fonksiyonlar/FN$DepoyaGoreStoklar.md), [FN$SiparisDetayi](../fonksiyonlar/FN$SiparisDetayi.md), [FN$VaryantToplamlari](../fonksiyonlar/FN$VaryantToplamlari.md), [SIPARISDT](../tablolar/SIPARISDT.md), [SP$BakimSiparisBeklenenTopla](../prosedurler/SP$BakimSiparisBeklenenTopla.md), [SP$BakimSiparisRezerveTopla](../prosedurler/SP$BakimSiparisRezerveTopla.md), [SP$BakimStokKartRezervToplamlari](../prosedurler/SP$BakimStokKartRezervToplamlari.md), [SP$SiparisDTRezerveBekleyenToplamlari](../prosedurler/SP$SiparisDTRezerveBekleyenToplamlari.md), [SP$SiparisFisDurumunuYaz](../prosedurler/SP$SiparisFisDurumunuYaz.md), [TGR_ALTSTOKSIPARIS_After_Insert](../triggerlar/TGR_ALTSTOKSIPARIS_After_Insert.md), [TGR_BELGETEKNIKDETAY_After_Insert](../triggerlar/TGR_BELGETEKNIKDETAY_After_Insert.md), [TGR_SiparisDT_After_Delete](../triggerlar/TGR_SiparisDT_After_Delete.md), [TGR_SiparisDT_After_Insert](../triggerlar/TGR_SiparisDT_After_Insert.md), [TGR_SIPARISSTOKDETAY_After_Insert](../triggerlar/TGR_SIPARISSTOKDETAY_After_Insert.md), [TGR_SIPARISTAKIMDT_After_Insert](../triggerlar/TGR_SIPARISTAKIMDT_After_Insert.md), [TGR_Siparis_After_Update](../triggerlar/TGR_Siparis_After_Update.md), [TGR_SPRLOTHAREKET_After_Delete](../triggerlar/TGR_SPRLOTHAREKET_After_Delete.md), [TGR_SPRLOTHAREKET_After_Insert](../triggerlar/TGR_SPRLOTHAREKET_After_Insert.md), [TGR_SPRLOTHAREKET_After_Update](../triggerlar/TGR_SPRLOTHAREKET_After_Update.md), [View_AlinanSiparisToplamlari](../viewler/View_AlinanSiparisToplamlari.md), [View_SIPARISDT](../viewler/View_SIPARISDT.md), [View_Siparis_UretimRecete](../viewler/View_Siparis_UretimRecete.md), [View_SPSEVKIYATPLANIDT](../viewler/View_SPSEVKIYATPLANIDT.md), [View_URETIM](../viewler/View_URETIM.md), [View_URETIMPLAN](../viewler/View_URETIMPLAN.md), [View_VerilenSiparisToplamlari](../viewler/View_VerilenSiparisToplamlari.md), [__BUTIKINSERT](../triggerlar/__BUTIKINSERT.md), [__BUTIKUPDATE](../triggerlar/__BUTIKUPDATE.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__DepolarinStokMevcuduRezervli](../fonksiyonlar/__DepolarinStokMevcuduRezervli.md), [__faturaGirisCikislariniYap](../prosedurler/__faturaGirisCikislariniYap.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__FATURA_INSERT](../triggerlar/__FATURA_INSERT.md), [__FATURA_UPDATE](../triggerlar/__FATURA_UPDATE.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__HazirSiparisleriSiraliGetir](../prosedurler/__HazirSiparisleriSiraliGetir.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__irsaliyeGirisCikislariniYap](../prosedurler/__irsaliyeGirisCikislariniYap.md), [__irsaliyeGirisStokFisiKaydet](../prosedurler/__irsaliyeGirisStokFisiKaydet.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__KarsilanmisSiparislerinSevkBarkodlari](../prosedurler/__KarsilanmisSiparislerinSevkBarkodlari.md), [__NormalSiparisIcinTopluSevkiyatBarkod](../prosedurler/__NormalSiparisIcinTopluSevkiyatBarkod.md), [__SevkiyatBarkodInsert](../prosedurler/__SevkiyatBarkodInsert.md), [__SIPARISDT_DEL](../triggerlar/__SIPARISDT_DEL.md), [__SiparisKoliAdetBul](../prosedurler/__SiparisKoliAdetBul.md), [__StokSil](../prosedurler/__StokSil.md), [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md), [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md), [__UretimeAitSiparisAdi](../fonksiyonlar/__UretimeAitSiparisAdi.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SIPARISDT | CLUSTERED | ✓ | ✓ | SiparisDT_ID |  |
| PK_SIPARISDT_Siparis_FID | NONCLUSTERED |  |  | Siparis_FID |  |
| PK_SIPARISDT_SiparisDT_UUID | NONCLUSTERED |  |  | SiparisDT_UUID | SiparisDT_ID |
| primary key | NONCLUSTERED |  | ✓ | SiparisDT_ID |  |
| __SiparisDT | NONCLUSTERED |  |  | Siparis_FID |  |
| PK__SIPARIDT__28BE751913F1F5EB | CLUSTERED | ✓ | ✓ | SiparisDT_ID |  |
| PK__SIPARISDT | CLUSTERED | ✓ | ✓ | SiparisDT_ID |  |
| IX_SIPARISDT_StokKart_FID_ISLEMKODU7 | NONCLUSTERED |  |  | StokKart_FID,ISLEMKODU,DURUMKODU,KALAN |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SiparisDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `848202` · max `913985` |
    | Sip·V1 | 100.0% | 21 | min `109424` · max `109444` |
    | Mezb·V3 | 100.0% | 2 | min `19287` · max `19288` |
    | Topt·V8 | 100.0% | 1062 | min `1` · max `5166` |
    | eTic·Adım | 100.0% | 5000 | min `11199` · max `42773` |
    | eTic·DBMob | 100.0% | 5000 | min `123864` · max `164807` |
    | Ürt·Elitra | 100.0% | 5000 | min `76864` · max `94682` |
    | Ürt·Zelmira | 100.0% | 24 | min `71` · max `1168` |
    | Ürt·Brango | 100.0% | 2052 | min `2555` · max `6001` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4566 | min `834804` · max `896180` |
    | Sip·V1 | 100.0% | 16 | min `33631` · max `33646` |
    | Mezb·V3 | 100.0% | 2 | min `6627` · max `6628` |
    | Topt·V8 | 100.0% | 323 | min `1` · max `4335` |
    | eTic·Adım | 100.0% | 4759 | min `5673` · max `31198` |
    | eTic·DBMob | 100.0% | 4701 | min `117371` · max `156278` |
    | Ürt·Elitra | 99.9% | 1771 | min `44961` · max `52411` |
    | Ürt·Zelmira | 100.0% | 3 | min `13` · max `1019` |
    | Ürt·Brango | 99.6% | 677 | min `748` · max `1891` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | min `262423` · max `819048` |
    | Sip·V1 | 100.0% | 7 | min `8` · max `4853` |
    | Mezb·V3 | 100.0% | 2 | min `19` · max `35` |
    | Topt·V8 | 100.0% | 142 | min `8` · max `14844` |
    | eTic·Adım | 100.0% | 28 | min `-1` · max `5107` |
    | eTic·DBMob | 100.0% | 4 | min `66452` · max `66513` |
    | Ürt·Elitra | 99.9% | 245 | min `66` · max `13889` |
    | Ürt·Zelmira | 100.0% | 3 | min `446` · max `505` |
    | Ürt·Brango | 99.6% | 140 | min `549` · max `3896` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 460 | min `8` · max `301934` |
    | Sip·V1 | 100.0% | 8 | min `1969` · max `5421` |
    | Mezb·V3 | 100.0% | 2 | min `1022` · max `1029` |
    | Topt·V8 | 100.0% | 113 | min `11` · max `12846` |
    | eTic·Adım | 100.0% | 306 | min `3` · max `1342` |
    | eTic·DBMob | 100.0% | 415 | min `16` · max `8770` |
    | Ürt·Elitra | 99.9% | 922 | min `65` · max `17136` |
    | Ürt·Zelmira | 100.0% | 23 | min `370` · max `1062` |
    | Ürt·Brango | 99.6% | 22 | min `6611` · max `13733` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 97.3% | 1 | min `1` · max `1` |
    | eTic·Adım | 98.5% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 99.9% | 1 | min `1` · max `1` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 99.6% | 2 | min `1` · max `2` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 1 | `Alınan Sipariş` (4984) |
    | Sip·V1 | 100.0% | 2 | `Alınan Sipariş` (18); `Verilen Teklif` (3) |
    | eTic·Adım | 96.1% | 1 | `Alınan Sipariş` (4825) |
    | eTic·DBMob | 100.0% | 1 | `Alınan Sipariş` (5000) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 18 | min `2025-09-02T00:00:00` · max `2026-11-18T00:00:00` |
    | Sip·V1 | 100.0% | 6 | min `2026-10-17T00:00:00` · max `2026-11-14T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-11-12T00:00:00` · max `2026-11-12T00:00:00` |
    | Topt·V8 | 100.0% | 218 | min `2020-10-27T00:00:00` · max `2026-03-17T00:00:00` |
    | eTic·Adım | 100.0% | 171 | min `2025-12-09T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 90 | min `2025-12-17T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 99.9% | 176 | min `2024-10-28T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 3 | min `2024-02-19T00:00:00` · max `2024-03-21T00:00:00` |
    | Ürt·Brango | 99.6% | 241 | min `2025-06-25T00:00:00` · max `2026-11-16T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Kasım` (5000) |
    | Sip·V1 | 100.0% | 2 | `Kasım` (12); `Ekim` (9) |
    | Mezb·V3 | 100.0% | 1 | `Kasım` (2) |
    | Topt·V8 | 100.0% | 12 | `Ağustos` (125); `Temmuz` (125); `Eylül` (121); `Mayıs` (95); `Ocak` (91); `Mart` (83); `Ekim` (78); `Haziran` (78) |
    | eTic·Adım | 100.0% | 5 | `Ağustos` (1629); `Eylül` (1250); `Ekim` (1074); `Kasım` (833); `Temmuz` (214) |
    | eTic·DBMob | 100.0% | 4 | `Ekim` (1709); `Eylül` (1564); `Kasım` (956); `Ağustos` (771) |
    | Ürt·Elitra | 99.9% | 10 | `Ekim` (790); `Haziran` (665); `Nisan` (657); `Temmuz` (606); `Ağustos` (602); `Eylül` (557); `Mayıs` (455); `Mart` (355) |
    | Ürt·Zelmira | 100.0% | 2 | `Şubat` (20); `Mart` (4) |
    | Ürt·Brango | 99.6% | 12 | `Eylül` (221); `Ağustos` (209); `Haziran` (202); `Ekim` (200); `Temmuz` (176); `Nisan` (176); `Ocak` (175); `Aralık` (168) |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 7 | `TRENDYOL00001` (3821); `H01442` (1117); `TICIMAX00001` (32); `TRENDYOL00` (18); `IDEFIX00001` (6); `N12732` (5); `PAZARAMA00` (1) |
    | Sip·V1 | 100.0% | 7 | `120.01.008` (13); `120.01.011` (2); `120.01.147` (2); `00012` (1); `329.01.056` (1); `120.01.165` (1); `120.38.054` (1) |
    | Mezb·V3 | 100.0% | 2 | `AS00028` (1); `AS00012` (1) |
    | Topt·V8 | 100.0% | 143 | `552` (135); `146` (101); `449` (47); `048` (42); `058` (41); `656` (40); `264` (30); `705` (28) |
    | eTic·Adım | 100.0% | 28 | `TRENDYOL00002` (2916); `120.120.001` (1283); `120.34.20` (362); `N00001` (81); `120.21.08` (74); `120.37.02` (62); `12.70.008` (60); `120.39.008` (47) |
    | eTic·DBMob | 100.0% | 4 | `TRENDYOL00001` (3337); `120.HB.0001` (1369); `PAZARAMA00001` (236); `N00001` (58) |
    | Ürt·Elitra | 99.9% | 245 | `320.38.193` (658); `320.16.149` (220); `320.38.07` (159); `ELT-013-00` (145); `120.57.002` (136); `320.38.337` (128); `320.38.399` (105); `320.38.246` (97) |
    | Ürt·Zelmira | 100.0% | 3 | `120.73.003` (18); `120.34.006` (4); `120.99.020` (2) |
    | Ürt·Brango | 99.6% | 181 | `120.001.41` (255); `120.001.43` (105); `120.01.001` (82); `120.001.134` (54); `120.001.121` (50); `120.001.25` (49); `120.01.00086` (43); `120.001.84` (42) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 515 | `Wee Baby Göğüs Pedi 40'lı 132` (1389); `Kanz HTC-1 Dijital Termometre` (209); `Wee Baby Göğüs Kalkanı Seti 216` (201); `Molfix Ultra Fırsat Paketi Ekstra Large No:6 Beden Bebek Bez…` (167); `Wee Baby Çıt Çıt Tırnak Makası 118` (132); `Kanz Knz-0726 Manuel Üstten Dolum Soğuk Buhar Makinesi` (117); `Wee Baby Bebek Temizleme Pamuğu 60'lı 321` (101); `Molfix Ultra Fırsat Paketi Junior No:5 Beden Bebek Bezi 156 …` (93) |
    | Sip·V1 | 100.0% | 8 | `100X200 CALİSTA YATAK-KETEN GRİ` (10); `90X190 CALİSTA YATAK-KETEN GRİ` (2); `toz biber` (2); `100X200 KİNG ROYAL YATAK-RUBON KREM` (2); `100X200 KİNG ROYAL YATAK-RUBON STUCCO` (2); `ydk aass jkjkjkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk…` (1); `ALTUS AL 305 - varyant` (1); `YEMEK` (1) |
    | Mezb·V3 | 100.0% | 2 | `DÜVE KOL` (1); `KUZU KARKAS BİLLURSUZ BÖBRKSİZ` (1) |
    | Topt·V8 | 99.7% | 623 | `TRANSPORT COST 40 HQ CONTAINER` (24); `Premium Paper Board 91cm*190.2cm 2.20mm` (22); ` Premium Paper Board  98.8cm*152.2cm 2.20mm` (12); ` Premium Paper Board  94.4cm*136.6cm 2.20mm` (12); `Premium Paper Board  94.6cm*121.5cm 2.20mm` (12); `Premium Paper Board 94.4cm*136.6cm 2.20mm` (10); `KAĞIT ROLİK Ø55X2,2X450` (10); `Premium Paper Board 98.8cm*152.2cm 2.20mm` (9) |
    | eTic·Adım | 100.0% | 401 | `BÜYÜK EKMEKLİK BEYAZ` (541); `Manuel_Stok` (245); `MERDİVEN ÇİÇEKLİK - METAL SİYAH RAF CEVİZ` (220); `KIRLENT + MİNDER 4 LÜ GRİ` (201); `SAFİR SİYAH  3LÜ    ANTRASİT` (175); `KAHVE KÖŞESİ` (145); `SAFİR 2+1+1  SİYAH  TAKIM KREM` (144); `DAMACANA BEYAZ` (123) |
    | eTic·DBMob | 100.0% | 429 | `CONCORD E1 MİCROFONLU KULAKLIK` (569); `FEEBY İ4 KABLO` (439); `CONCORD C-961 SİYAH KULAKLIK` (344); `CONCORD C-961 BEYAZ KULAKLIK` (279); `SPARANGE M-21 2.1 SAMSUNG ŞARJ ALETİ` (224); `BOOSTAR ES038  TELEFON KULAKLIĞI` (167); `FEEBY S09 LCD BATARYA  ÜNIVERSAL ŞARJ` (130); `SLİNK SL-İP63 2,4 KISA TAB-C KABLO` (82) |
    | Ürt·Elitra | 99.9% | 1071 | `MABEL KOLTUK (33BB)DÖNER BERJERLİ` (107); `BİGA KOLTUK (33TT)` (60); `LİVA KOLTUK (33TT) VESTA TEKLİLİ V2` (52); `MABEL 3'LÜ KANEPE` (47); `DİANA KOLTUK (33TT)` (44); `LİVA KÖŞE MODÜLÜ (C)` (43); `VESTA KOLTUK (33TT) V1` (42); `LİVA KOLSUZ TEKLİ-J(90)` (40) |
    | Ürt·Zelmira | 100.0% | 23 | `LİNEA ŞİFONYER` (2); `BELLA ŞİFONYER` (1); `BELLA 4 KAPAKLI DOLAP` (1); `BELLA SEDİR KARYOLA` (1); `CAPPİ 4 KAPAKLI DOLAP` (1); `CAPPİ MONTESSORİ` (1); `CAPPİ ŞİFONYER` (1); `BIANCO ŞİFONYER` (1) |
    | Ürt·Brango | 99.6% | 323 | `ÇELİK KAPI TEK KANAT EKONOMİK*` (158); `YANGIN KAPISI TEK KANAT BELGELİ*` (146); `ŞAFT KAPAĞI TEK KANAT*` (133); `YANGIN KAPISI TEK KANAT BELGELİ* KİLİTLİ` (132); `ÇELİK KAPI TEK KANAT TOKİ*` (126); `ÇELİK KAPI TEK KANAT*` (116); `YANGIN KAPISI TEK KANAT BELGELİ* PANİKBAR+KOL` (88); `ÇELİK KAPI TEK KANAT EKONOMİK* BRG-1713` (57) |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `1` (4553); `2` (328); `3` (69); `4` (24); `5` (13); `6` (8); `10` (1); `13` (1) |
    | Sip·V1 | 100.0% | 2 | `1` (18); `2` (3) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 100.0% | 232 | `1` (459); `5000` (41); `2000` (40); `10000` (25); `15000` (17); `1000` (16); `500` (16); `50000` (14) |
    | eTic·Adım | 100.0% | 13 | `1` (4681); `2` (244); `4` (31); `3` (19); `6` (8); `5` (4); `10` (4); `8` (2) |
    | eTic·DBMob | 100.0% | 16 | `1` (4062); `2` (489); `10` (116); `3` (112); `4` (68); `5` (63); `6` (29); `8` (23) |
    | Ürt·Elitra | 99.9% | 92 | `1` (2302); `2` (517); `50` (324); `4` (171); `3` (155); `100` (154); `10` (147); `8` (122) |
    | Ürt·Zelmira | 100.0% | 5 | `1` (18); `10` (3); `3` (1); `30` (1); `19` (1) |
    | Ürt·Brango | 98.7% | 161 | `1` (259); `20` (203); `10` (168); `2` (117); `4` (88); `6` (74); `100` (71); `3` (66) |

??? abstract "GIRENMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 9.2% | 41 | `15000` (9); `13000` (7); `50000` (6); `30000` (6); `14000` (5); `26000` (4); `27000` (4); `25000` (4) |
    | Ürt·Elitra | 40.4% | 88 | `50` (323); `100` (154); `2` (140); `10` (138); `4` (123); `8` (111); `20` (104); `30` (88) |
    | Ürt·Brango | 0.3% | 1 | `1` (6) |

??? abstract "CIKANMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `1` (4553); `2` (328); `3` (69); `4` (24); `5` (13); `6` (8); `10` (1); `13` (1) |
    | Sip·V1 | 100.0% | 3 | `1` (17); `2` (3); `10` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 89.8% | 208 | `1` (456); `5000` (38); `2000` (36); `10000` (23); `500` (16); `1000` (15); `3000` (13); `20000` (12) |
    | eTic·Adım | 100.0% | 13 | `1` (4681); `2` (244); `4` (31); `3` (19); `6` (8); `5` (4); `10` (4); `8` (2) |
    | eTic·DBMob | 100.0% | 16 | `1` (4062); `2` (489); `10` (116); `3` (112); `4` (68); `5` (63); `6` (29); `8` (23) |
    | Ürt·Elitra | 59.5% | 22 | `1` (2261); `2` (370); `3` (82); `4` (48); `5` (44); `6` (17); `8` (11); `10` (9) |
    | Ürt·Zelmira | 100.0% | 5 | `1` (18); `10` (3); `3` (1); `30` (1); `19` (1) |
    | Ürt·Brango | 98.7% | 161 | `1` (259); `20` (203); `10` (168); `2` (117); `4` (88); `6` (74); `100` (71); `3` (66) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (5000) |
    | Sip·V1 | 100.0% | 2 | `ADET` (19); `KOLİ` (2) |
    | Mezb·V3 | 100.0% | 1 | `Kg` (2) |
    | Topt·V8 | 100.0% | 8 | `Adet` (737); `Kg` (288); `M2` (13); `Mt` (8); `PCS` (8); `MT` (4); `PIECE` (2); `KG` (2) |
    | eTic·Adım | 100.0% | 2 | `Adet` (4029); `Takım` (971) |
    | eTic·DBMob | 100.0% | 1 | `ADET` (5000) |
    | Ürt·Elitra | 99.9% | 9 | `ADET` (2835); `TAKIM` (1251); `MT` (722); `BLOK` (150); `KG` (24); `Bobin` (9); `METRE` (2); `1100` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Adet` (24) |
    | Ürt·Brango | 99.6% | 1 | `Adet` (2043) |

??? abstract "TESLIMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.5% | 9 | min `2025-11-22T20:59:00` · max `2026-11-16T20:59:00` |
    | Sip·V1 | 33.3% | 3 | min `2026-10-23T00:00:00` · max `2026-11-20T00:00:00` |
    | eTic·Adım | 0.0% | 0 | min `2026-01-09T00:00:00` · max `2026-05-23T09:17:54` |
    | Ürt·Elitra | 98.8% | 265 | min `2024-11-27T00:00:00` · max `2026-12-17T00:00:00` |
    | Ürt·Brango | 0.8% | 9 | min `2025-12-29T00:00:00` · max `2026-12-04T00:00:00` |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 995 | `173.99` (776); `174.4` (356); `349.99` (159); `529.99` (126); `169.99` (85); `199.99` (70); `131.91` (69); `299.99` (67) |
    | Sip·V1 | 85.7% | 7 | `3155` (9); `2832` (2); `2952` (2); `2899` (2); `2000` (1); `100` (1); `1` (1) |
    | Topt·V8 | 97.4% | 667 | `0.45` (85); `7.5` (19); `2300` (14); `2.5` (13); `18` (10); `9.9` (10); `0.38` (10); `12.5` (8) |
    | eTic·Adım | 99.9% | 1563 | `1194.99` (195); `4998` (70); `1188` (61); `1078.99` (54); `1130.99` (52); `1144.28` (48); `998` (47); `4848` (40) |
    | eTic·DBMob | 100.0% | 1932 | `89.1` (118); `89` (87); `99` (80); `84.15` (75); `75.65` (72); `61.75` (54); `135` (49); `59.38` (49) |
    | Ürt·Elitra | 90.0% | 738 | `5.5` (123); `1600` (120); `110` (116); `5.247` (80); `155` (72); `69700` (60); `65000` (58); `4.5` (56) |
    | Ürt·Zelmira | 8.3% | 2 | `3514.5` (1); `2950` (1) |
    | Ürt·Brango | 85.3% | 188 | `5000` (90); `5250` (89); `5500` (82); `7500` (60); `8000` (53); `7000` (50); `5750` (49); `5400` (41) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (21) |
    | Mezb·V3 | 100.0% | 1 | `TL` (2) |
    | Topt·V8 | 100.0% | 4 | `TL` (863); `£` (135); `$` (32); `€` (32) |
    | eTic·Adım | 100.0% | 1 | `TL` (5000) |
    | eTic·DBMob | 100.0% | 1 | `TL` (5000) |
    | Ürt·Elitra | 99.9% | 3 | `TL` (3177); `$` (1244); `€` (574) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (24) |
    | Ürt·Brango | 99.6% | 3 | `TL` (1707); `$` (287); `€` (49) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1121 | `173.99` (717); `174.4` (325); `349.99` (156); `529.99` (123); `169.99` (79); `131.91` (69); `199.99` (67); `299.99` (65) |
    | Sip·V1 | 85.7% | 9 | `3155` (7); `6310` (2); `2832` (2); `2952` (2); `2000` (1); `100` (1); `1` (1); `2899` (1) |
    | Topt·V8 | 97.4% | 884 | `2300` (14); `2250` (7); `12.5` (6); `18` (5); `2400` (4); `11.75` (4); `187500` (4); `225000` (4) |
    | eTic·Adım | 99.9% | 1677 | `1194.99` (191); `4998` (65); `1188` (61); `1078.99` (51); `1130.99` (50); `998` (47); `1144.28` (47); `4848` (40) |
    | eTic·DBMob | 100.0% | 2189 | `89.1` (117); `89` (81); `99` (77); `84.15` (73); `75.65` (66); `61.75` (50); `46.64` (45); `41.29` (44) |
    | Ürt·Elitra | 90.0% | 1107 | `69700` (60); `65000` (57); `275` (55); `3200` (40); `250` (34); `524.7` (33); `262.35` (33); `225` (32) |
    | Ürt·Zelmira | 8.3% | 2 | `105435` (1); `56050` (1) |
    | Ürt·Brango | 85.2% | 748 | `100000` (29); `80000` (28); `150000` (25); `105000` (25); `52500` (23); `15000` (22); `30000` (21); `110000` (19) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 6 | `TRD` (3836); `HB` (1104); `TCMX` (32); `IDEFIX` (6); `N11` (5); `PZRM` (1) |
    | eTic·Adım | 96.1% | 6 | `TRD` (4199); `HB` (362); `N11` (143); `EPTT` (60); `IDEFIX` (47); `PZRM` (14) |
    | eTic·DBMob | 100.0% | 4 | `TRD` (3337); `HB` (1369); `PZRM` (236); `N11` (58) |
    | Ürt·Brango | 0.1% | 2 | `19000` (1); `ALTUNOVA` (1) |

??? abstract "IND"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 4.8% | 1 | `10` (1) |
    | Topt·V8 | 0.7% | 5 | `50` (3); `32.9` (1); `5.1` (1); `5.2` (1); `5.3` (1) |
    | Ürt·Elitra | 38.4% | 15 | `15` (800); `10` (405); `12` (232); `20` (180); `14` (105); `13` (82); `16` (19); `17` (16) |
    | Ürt·Zelmira | 75.0% | 1 | `50` (18) |

??? abstract "INDTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 4.8% | 1 | `200` (1) |
    | Topt·V8 | 0.7% | 7 | `297` (1); `288.23` (1); `259.09` (1); `844.22` (1); `39.7` (1); `116.95` (1); `434.6` (1) |
    | Ürt·Elitra | 38.3% | 882 | `10455` (47); `9750` (30); `10440` (21); `9990` (19); `9720` (16); `8382` (15); `10650` (13); `13440` (13) |

??? abstract "REFBIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (5000) |
    | Sip·V1 | 100.0% | 1 | `ADET` (21) |
    | Mezb·V3 | 100.0% | 1 | `Kg` (2) |
    | Topt·V8 | 100.0% | 6 | `Adet` (743); `Kg` (288); `M2` (13); `Mt` (8); `PIECE` (5); `PCS` (5) |
    | eTic·Adım | 100.0% | 2 | `Adet` (4029); `Takım` (971) |
    | eTic·DBMob | 100.0% | 1 | `ADET` (5000) |
    | Ürt·Elitra | 99.8% | 7 | `ADET` (2914); `TAKIM` (1170); `MT` (724); `BLOK` (150); `KG` (24); `Bobin` (9); `Adet` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Adet` (24) |
    | Ürt·Brango | 99.6% | 1 | `Adet` (2043) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 2 | `1` (20); `10` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 99.1% | 1 | `1` (1052) |
    | eTic·Adım | 100.0% | 1 | `1` (5000) |
    | eTic·DBMob | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 99.9% | 1 | `1` (4994) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (24) |
    | Ürt·Brango | 99.6% | 1 | `1` (2043) |

??? abstract "KARSILANAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.8% | 10 | `1` (4489); `2` (324); `3` (67); `4` (24); `5` (13); `6` (8); `13` (1); `14` (1) |
    | Sip·V1 | 28.6% | 1 | `1` (6) |
    | Topt·V8 | 0.1% | 1 | `148.78` (1) |
    | eTic·Adım | 91.6% | 13 | `1` (4425); `2` (241); `4` (29); `3` (19); `6` (8); `5` (4); `10` (4); `8` (2) |
    | eTic·DBMob | 95.0% | 16 | `1` (3956); `2` (477); `3` (110); `10` (104); `4` (66); `5` (62); `6` (29); `8` (23) |
    | Ürt·Elitra | 80.4% | 475 | `1` (1791); `2` (371); `3` (120); `4` (119); `10` (91); `8` (79); `5` (69); `20` (54) |
    | Ürt·Brango | 83.0% | 159 | `1` (194); `20` (173); `10` (140); `2` (94); `4` (77); `6` (68); `3` (60); `5` (59) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 91.0% | 3 | `10` (2365); `20` (1736); `1` (153) |
    | Sip·V1 | 95.2% | 3 | `10` (16); `20` (3); `1` (1) |
    | Topt·V8 | 82.1% | 2 | `20` (634); `18` (238) |
    | eTic·Adım | 96.6% | 1 | `10` (4827) |
    | eTic·DBMob | 100.0% | 2 | `20` (4999); `8` (1) |
    | Ürt·Elitra | 21.7% | 2 | `10` (723); `20` (438) |
    | Ürt·Zelmira | 100.0% | 2 | `10` (22); `20` (2) |
    | Ürt·Brango | 81.2% | 1 | `20` (1666) |

??? abstract "KDVTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 91.0% | 914 | `15.82` (717); `15.85` (325); `88.33` (123); `31.82` (117); `28.33` (86); `21.98` (69); `42.5` (68); `50` (63) |
    | Sip·V1 | 81.0% | 8 | `315.5` (7); `631` (2); `283.2` (2); `295.2` (2); `180` (1); `0.01` (1); `289.9` (1); `579.8` (1) |
    | Topt·V8 | 79.5% | 749 | `2.25` (6); `6750` (5); `3.24` (4); `2.115` (4); `33750` (4); `40500` (4); `48600` (3); `0.15` (3) |
    | eTic·Adım | 96.5% | 1476 | `108.64` (191); `454.36` (70); `108` (61); `227.09` (52); `98.09` (51); `102.82` (50); `90.73` (49); `104.03` (47) |
    | eTic·DBMob | 100.0% | 2034 | `14.85` (117); `14.83` (81); `16.5` (77); `14.02` (73); `12.61` (66); `10.29` (51); `6.88` (45); `7.77` (45) |
    | Ürt·Elitra | 15.3% | 348 | `47.7` (33); `23.85` (33); `25` (27); `20.4545` (18); `15` (16); `40.9091` (16); `23.8636` (14); `21.5909` (14) |
    | Ürt·Zelmira | 8.3% | 2 | `9585` (1); `5095.4545` (1) |
    | Ürt·Brango | 70.5% | 598 | `20000` (29); `16000` (28); `21000` (26); `30000` (25); `10500` (23); `3000` (22); `6000` (19); `22000` (19) |

??? abstract "KODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 460 | `023225` (1389); `050214` (238); `062319` (201); `003161` (132); `057153` (117); `063151` (108); `038659` (101); `062559` (93) |
    | Sip·V1 | 100.0% | 8 | `SYC008` (10); `SYC004` (2); `ALT002` (2); `SYC016` (2); `SYC017` (2); `003` (1); `ALT001` (1); `STTM00000/00001` (1) |
    | Mezb·V3 | 100.0% | 2 | `SE0011` (1); `SE0004` (1) |
    | Topt·V8 | 100.0% | 114 | `1` (426); `A118` (107); `A93` (47); `9` (42); `A120` (40); `52` (32); `D00` (27); `RTK380` (22) |
    | eTic·Adım | 97.3% | 306 | `152.25.003` (557); `152.22.025` (224); `152.04.003` (201); `152.21.009` (190); `153.012.013` (162); `152.01.010` (156); `152.02.009` (126); `152.26.002` (123) |
    | eTic·DBMob | 100.0% | 414 | `7084` (569); `1769` (441); `7007` (345); `T102B00054` (283); `2878` (229); `2119` (168); `1584` (131); `7990` (82) |
    | Ürt·Elitra | 99.9% | 922 | `S-006585` (110); `S-006892` (60); `S-007040` (52); `S-006273` (47); `S-006062` (45); `S-006544` (43); `S-006547` (43); `S-007034` (42) |
    | Ürt·Zelmira | 100.0% | 23 | `152.002.033` (2); `152.002.017` (1); `152.002.011` (1); `152.002.072` (1); `152.002.002` (1); `152.002.009` (1); `152.002.003` (1); `152.002.057` (1) |
    | Ürt·Brango | 99.6% | 22 | `152.01.001` (802); `152.36.001` (541); `152.01.004` (172); `152.01.058` (141); `152.37.001` (133); `152.36.003` (89); `152.36.002` (60); `152.01.049` (38) |

??? abstract "DURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.9% | 3 | `Hazır` (4888); `İptal Edildi` (53); `Bekliyor` (2) |
    | Sip·V1 | 100.0% | 1 | `Onay Bekliyor` (21) |
    | Mezb·V3 | 100.0% | 1 | `Bekliyor` (2) |
    | Topt·V8 | 0.1% | 1 | `Bekliyor` (1) |
    | eTic·Adım | 63.2% | 4 | `Hazır` (4264); `İptal Edildi` (252); `Bekliyor` (187); `Tamamlandı` (2) |
    | eTic·DBMob | 100.0% | 3 | `Hazır` (4872); `İptal Edildi` (114); `Tamamlandı` (14) |
    | Ürt·Elitra | 59.5% | 8 | `Bekliyor` (2174); `Hazır` (175); `Onaylandı` (155); `Üretiliyor` (128); `Tamamlandı` (109); `Planlaniyor` (98); `Hazırlanıyor` (17); `İptal Edildi` (5) |
    | Ürt·Brango | 99.6% | 6 | `Onaylandı` (1152); `Üretiliyor` (392); `Bekliyor` (351); `Hazır` (113); `İptal Edildi` (33); `Planlaniyor` (2) |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 10 | `0-0001` (4564); `0-0002` (322); `0-0003` (68); `0-0004` (21); `0-00002` (14); `0-0005` (5); `0-0006` (3); `0-0007` (1) |
    | Sip·V1 | 100.0% | 4 | `0-0001` (16); `0-0002` (3); `0-0004` (1); `0-0003` (1) |
    | Mezb·V3 | 100.0% | 1 | `0-0001` (2) |
    | Topt·V8 | 100.0% | 34 | `0-00001` (281); `0-00002` (185); `0-00003` (130); `0-00000` (118); `0-00004` (97); `0-00005` (52); `0-00006` (31); `0-00007` (20) |
    | eTic·Adım | 100.0% | 12 | `0-0001` (4759); `0-0002` (153); `0-0003` (32); `0-0004` (19); `0-0005` (12); `0-0006` (9); `0-0007` (5); `0-0008` (4) |
    | eTic·DBMob | 100.0% | 7 | `0-0001` (4701); `0-0002` (238); `0-0003` (40); `0-0004` (12); `0-0005` (6); `0-0006` (2); `0-0007` (1) |
    | Ürt·Elitra | 100.0% | 77 | `0-0001` (1238); `0-0002` (549); `0-00001` (523); `0-0003` (326); `0-00002` (305); `0-0004` (216); `0-00003` (211); `0-00004` (153) |
    | Ürt·Zelmira | 100.0% | 18 | `0-00017` (2); `0-00016` (2); `0-00007` (2); `0-00003` (2); `0-00005` (2); `0-00002` (2); `0-00018` (1); `0-00015` (1) |
    | Ürt·Brango | 100.0% | 30 | `0-0001` (669); `0-0002` (403); `0-0003` (278); `0-0004` (210); `0-0005` (141); `0-0006` (99); `0-0007` (70); `0-0008` (55) |

??? abstract "HAZIRLANMATARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 8.4% | 41 | min `2026-09-22T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.2% | 562 | `[13 hane]` (2821); `TYB133H9A9V2XRMZ09` (156); `TYB3NCFVSN8EDFSK96` (123); `TYBKQYF5TXDJ0XA057` (88); `[12 hane]` (64); `[14 hane]` (62); `[8 hane]` (61); `TYBCJTIB7IY8GHEC80` (52) |
    | Sip·V1 | 23.8% | 4 | `22` (2); `123456` (1); `ALT001` (1); `STTM00000/00001` (1) |
    | eTic·Adım | 89.1% | 338 | `[13 hane]` (668); `[14 hane]` (649); `antrasit3lü` (178); `2liSaksılık-C` (172); `KRMSETcp` (111); `Damacana2` (109); `3lüAntrsiyah` (109); `yenilazerantrasit` (89) |
    | eTic·DBMob | 99.7% | 519 | `[13 hane]` (2455); `[13 hane]-1` (255); `KTT[10 hane]` (220); `HBCV00002VW2RM` (214); `HBCV00000N0WWA` (144); `TYB8IWX0XXGTSQEQ65` (139); `HBCV00002CCG7T` (88); `HBCV[7 hane]L87` (78) |
    | Ürt·Brango | 60.4% | 268 | `KİLİTLİ` (167); `PANİKBAR+KOL` (124); `BRG-1713` (59); `PANİKBAR` (56); `BRG-1701` (35); `BRG-1706` (29); `PANİKBARLI` (29); `BRG-219` (23) |

??? abstract "DVZBIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 995 | `173.99` (776); `174.4` (356); `349.99` (159); `529.99` (126); `169.99` (85); `199.99` (70); `131.91` (69); `299.99` (67) |
    | Sip·V1 | 85.7% | 7 | `3155` (9); `2832` (2); `2952` (2); `2899` (2); `2000` (1); `100` (1); `1` (1) |
    | Topt·V8 | 97.4% | 712 | `7.5` (19); `2.5` (13); `18` (10); `9.9` (10); `12.5` (8); `20.3961` (8); `18.834` (8); `7` (7) |
    | eTic·Adım | 99.9% | 1563 | `1194.99` (195); `4998` (70); `1188` (61); `1078.99` (54); `1130.99` (52); `1144.28` (48); `998` (47); `4848` (40) |
    | eTic·DBMob | 100.0% | 1919 | `89.1` (118); `89` (87); `99` (80); `84.15` (75); `75.65` (72); `61.75` (54); `135` (49); `59.38` (49) |
    | Ürt·Elitra | 90.0% | 1557 | `1600` (120); `110` (113); `5.247` (80); `155` (72); `69700` (60); `65000` (58); `4.5` (57); `125` (49) |
    | Ürt·Zelmira | 8.3% | 2 | `3514.5` (1); `2950` (1) |
    | Ürt·Brango | 85.2% | 278 | `5000` (90); `5250` (89); `5500` (82); `7500` (60); `8000` (53); `7000` (50); `5750` (49); `5400` (41) |

??? abstract "STOKDOVIZEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1118 | `173.99` (717); `174.4` (325); `349.99` (156); `529.99` (123); `169.99` (79); `131.91` (69); `199.99` (67); `299.99` (65) |
    | Sip·V1 | 85.7% | 9 | `3155` (7); `6310` (2); `2832` (2); `2952` (2); `2000` (1); `100` (1); `1` (1); `2899` (1) |
    | Topt·V8 | 97.4% | 903 | `12.5` (6); `18` (5); `11.75` (4); `187500` (4); `225000` (4); `240000` (3); `270000` (3); `1.83` (3) |
    | eTic·Adım | 99.9% | 1645 | `1194.99` (191); `4998` (65); `1188` (61); `1078.99` (51); `1130.99` (50); `998` (47); `1144.28` (47); `4848` (40) |
    | eTic·DBMob | 100.0% | 2176 | `89.1` (117); `89` (81); `99` (77); `84.15` (73); `75.65` (66); `61.75` (50); `46.64` (45); `41.29` (44) |
    | Ürt·Elitra | 90.0% | 1846 | `69700` (60); `65000` (59); `3200` (40); `524.7` (33); `262.35` (33); `12000` (32); `22850` (32); `67200` (29) |
    | Ürt·Zelmira | 8.3% | 2 | `105435` (1); `56050` (1) |
    | Ürt·Brango | 85.2% | 278 | `5000` (90); `5250` (89); `5500` (82); `7500` (60); `8000` (53); `7000` (50); `5750` (49); `5400` (41) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Stok` (5000) |
    | Sip·V1 | 100.0% | 1 | `Stok` (21) |
    | Mezb·V3 | 100.0% | 1 | `Stok` (2) |
    | Topt·V8 | 100.0% | 1 | `Stok` (1062) |
    | eTic·Adım | 100.0% | 1 | `Stok` (5000) |
    | eTic·DBMob | 100.0% | 1 | `Stok` (5000) |
    | Ürt·Elitra | 99.9% | 1 | `Stok` (4995) |
    | Ürt·Zelmira | 100.0% | 1 | `Stok` (24) |
    | Ürt·Brango | 99.6% | 1 | `Stok` (2043) |

??? abstract "TOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 6.0% | 48 | `187500` (4); `144540` (3); `55440` (2); `60885` (2); `189800` (2); `97500` (2); `140625` (2); `382500` (2) |
    | Ürt·Elitra | 32.4% | 527 | `3200` (40); `477` (33); `238.5` (33); `250` (29); `1240` (21); `1500` (20); `6400` (20); `2500` (19) |

??? abstract "TEVKIFAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.5% | 1 | `1` (55) |
    | Topt·V8 | 15.1% | 1 | `1` (160) |
    | Ürt·Elitra | 26.1% | 1 | `1` (1435) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (24) |

??? abstract "SIPARISNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4566 | `TRD142171` (7); `TRD142589` (6); `TRD140463` (6); `TRD141134` (5); `TRD140543` (5); `TRD142661` (4); `TRD142632` (4); `TRD142486` (4) |
    | Sip·V1 | 100.0% | 13 | `FİS[7 hane]/00002` (5); `FİS[7 hane]/00001` (3); `FİS[7 hane]/00003` (2); `FİS[7 hane]/00006` (2); `FİS[7 hane]/00010` (1); `FİS[7 hane]/00009` (1); `FİS[7 hane]/00008` (1); `FİS[7 hane]/00007` (1) |
    | Mezb·V3 | 100.0% | 1 | `00001` (2) |
    | Topt·V8 | 100.0% | 304 | `[16 hane]` (1018); `TRK[13 hane]` (44) |
    | eTic·Adım | 100.0% | 4758 | `FİS[7 hane]/00174` (12); `FİS[7 hane]/00166` (11); `FİS[7 hane]/00197` (8); `FİS[7 hane]/00178` (8); `FİS[7 hane]/00173` (7); `FİS[7 hane]/00220` (6); `FİS[7 hane]/00217` (6); `FİS[7 hane]/00209` (6) |
    | eTic·DBMob | 100.0% | 4701 | `TRD57913` (7); `TRD57915` (6); `TRD57921` (5); `TRD57731` (5); `TRD57550` (5); `TRD57211` (5); `TRD59148` (4); `TRD58775` (4) |
    | Ürt·Elitra | 99.9% | 1771 | `ELT-013-00/02536` (38); `ELT-013-00/02731` (37); `ELT-013-00/02613` (33); `ELT-013-00/02894` (31); `ELT-013-00/02660` (30); `ELT-013-00/02577` (29); `ELT-013-00/02714` (28); `ELT-013-00/00785` (28) |
    | Ürt·Zelmira | 100.0% | 3 | `[16 hane]` (24) |
    | Ürt·Brango | 99.6% | 677 | `74` (30); `543` (21); `321` (20); `327` (17); `432` (13); `670` (12); `549` (12); `261` (12) |

??? abstract "KALAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.2% | 4 | `1` (64); `2` (4); `3` (2); `10` (1) |
    | Sip·V1 | 71.4% | 2 | `1` (12); `2` (3) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 100.0% | 233 | `1` (459); `2000` (40); `5000` (40); `10000` (25); `15000` (17); `1000` (16); `500` (16); `50000` (14) |
    | eTic·Adım | 8.9% | 4 | `1` (245); `2` (14); `-1` (11); `4` (2) |
    | eTic·DBMob | 5.1% | 11 | `1` (100); `2` (17); `10` (11); `-1` (6); `3` (2); `4` (2); `-2` (1); `-10` (1) |
    | Ürt·Elitra | 39.5% | 403 | `1` (551); `2` (151); `-2` (81); `50` (74); `-1` (68); `4` (66); `10` (47); `3` (41) |
    | Ürt·Zelmira | 100.0% | 3 | `1` (19); `10` (4); `14` (1) |
    | Ürt·Brango | 21.6% | 87 | `1` (102); `2` (34); `10` (32); `4` (22); `20` (19); `30` (18); `3` (15); `8` (12) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 4399 | `HE***` (74); `TR***` (18); `Me*** Ka***` (16); `Ay*** Sa***` (12); `Me*** Gü***` (11); `Se*** Öz***` (9); `Se*** Ka***` (8); `Se*** Yı***` (7) |
    | Sip·V1 | 100.0% | 7 | `Zİ*** EV*** GE***` (13); `ÜÇ*** MO*** VE*** DA***` (2); `Vİ*** Tİ*** -*** MU***` (2); `WE*** TE*** CA*** SI***` (1); `AB*** LO***` (1); `AK*** BE*** EŞ*** -***` (1); `AB*** DT*** MO*** İN***` (1) |
    | Mezb·V3 | 100.0% | 2 | `KA*** ER***` (1); `SA*** Nİ***` (1) |
    | Topt·V8 | 100.0% | 144 | `BC*** SP*** LT***` (135); `YA*** YA*** VE*** YO***` (101); `RE*** SE*** GE*** KA***` (47); `AL*** TE*** SA*** Tİ***` (42); `KM*** KA*** KA*** SA***` (41); `ON*** MA*** A.***` (40); `FE*** ME*** SA*** Tİ***` (30); `SU*** SE*** BA*** YA***` (28) |
    | eTic·Adım | 99.6% | 4223 | `MS*** HO***` (74); `EP***` (60); `ID***` (47); `PA***` (14); `AH*** BA*** BA***` (13); `Nİ*** HO***` (11); `se*** ka***` (11); `Mu*** Öz***` (10) |
    | eTic·DBMob | 100.0% | 4165 | `PA***` (236); `HE***` (31); `me*** di***` (31); `Ra*** Ka***` (9); `Me*** Er***` (8); `Ah*** Ge***` (8); `Mu*** Ka***` (8); `Me*** Yı***` (8) |
    | Ürt·Elitra | 99.9% | 252 | `ŞA*** BE*** İS***` (658); `BY*** TE*** İN*** İT***` (220); `FE*** EL*** EN*** MO***` (159); `Cİ*** AH*** MO***` (145); `TÜ*** ŞE*** MO*** DA***` (136); `HA*** DO***` (128); `ME*** AH*** VE*** BO***` (105); `FA*** NA*** HE***` (97) |
    | Ürt·Zelmira | 100.0% | 3 | `TR*** AN***` (18); `ÇO*** RÜ*** /*** Yİ***` (4); `ZA*** TE*** İN*** TA***` (2) |
    | Ürt·Brango | 99.6% | 147 | `MR*** İT*** İH*** DI***` (337); `MU*** ÇE*** KA*** YE***` (144); `ÖZ*** ÇE*** KA*** SA***` (80); `GE*** &*** MA*** İN***` (64); `SE*** ÇE*** KA*** BU***` (63); `TU*** ST*** DO*** /***` (62); `AY*** YA*** OS*** ÇE***` (57); `DU*** İN***` (57) |

??? abstract "OZELKOD3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 41.8% | 961 | `TEŞHİR` (267); `SHOWROOM` (43); `STOK` (40); `ZAHİD` (27); `ROMANYA` (26); `STOCK` (21); `MÜŞTERİ` (18); `MAĞAZA` (13) |
    | Ürt·Brango | 47.7% | 252 | `MEGA CO` (42); `OSMANİYE` (41); `ELASAN` (33); `TUZLA` (27); `GÜNEYŞEHİR` (25); `Brango Fas` (22); `YENİ PROJE` (22); `MEYDAN` (22) |

??? abstract "EKACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 29.5% | 1161 | `Beden - 4yaş` (16); `BEDEN - 26` (11); `BEDEN - 30` (9); `Beden - 2yaş` (9); `BEDEN - 29` (8); `BEDEN - 27` (8); `BEDEN - 22` (8); `Beden - 18ay` (7) |
    | Topt·V8 | 0.8% | 5 | `90GÜN ÇEK` (2); `K.K TKST` (2); `K.K` (2); `NAKİT` (2); `60GÜN ÇEK` (1) |
    | eTic·Adım | 7.1% | 376 | `6ac294d2-8536-f169-8d64-[12 hane]` (4); `6a9d255b-371e-61ec-2cdc-6dd[9 hane]` (2); `6a97d6c9-346c-5647-c27b-e[11 hane]` (2); `6a806e75-9033-4910-6140-bb[10 hane]` (2); `6afc119a-2576-daa8-d9ea-14e[9 hane]` (1); `6afbf407-0141-bd3e-a87e-30fa[8 hane]` (1); `6afbd9c0-e31c-596b-438e-e47e[8 hane]` (1); `6afb7dc3-7b27-1f8c-afa3-d0ed[8 hane]` (1) |
    | eTic·DBMob | 30.3% | 1605 | `6af0b0f8-9b43-3302-6053-[12 hane]` (2); `6ae90d3a-ab7c-4d73-2070-8d[10 hane]` (2); `6ad7258f-492f-ecc4-1986-bc[10 hane]` (2); `6acf414e-586a-32ce-890d-ff[10 hane]` (2); `6acea95a-800e-c2d2-6c83-04b[9 hane]` (2); `6ac7c6f2-df72-7433-740c-d[11 hane]` (2); `6ab63559-6b1a-c1fa-d91b-3f[10 hane]` (2); `6ab4cf77-066d-154e-108c-[12 hane]` (2) |
    | Ürt·Elitra | 6.5% | 86 | `metraj rica ediyoruz` (60); `METRAJ RİCA EDİYORUZ` (37); `tam adet istiyoruz` (29); `en küçük top` (27); `TAM METRAJ RİCA EDİYORUZ` (12); `ACİL SİPARİŞ` (11); `TAM ADET İSTİYORUZ` (11); `uzun kablolu olacak` (9) |

??? abstract "HAZIRMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.1% | 1 | `242.67` (1) |
    | Ürt·Elitra | 51.6% | 15 | `1` (1905); `2` (308); `3` (69); `4` (36); `5` (19); `8` (10); `6` (9); `10` (5) |

??? abstract "BEKLEYENMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.2% | 4 | `1` (64); `2` (4); `3` (2); `10` (1) |
    | Sip·V1 | 71.4% | 2 | `1` (12); `2` (3) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 100.0% | 233 | `1` (459); `2000` (40); `5000` (40); `10000` (25); `15000` (17); `1000` (16); `500` (16); `50000` (14) |
    | eTic·Adım | 8.9% | 4 | `1` (245); `2` (14); `-1` (11); `4` (2) |
    | eTic·DBMob | 5.1% | 11 | `1` (100); `2` (17); `10` (11); `-1` (6); `3` (2); `4` (2); `-2` (1); `-10` (1) |
    | Ürt·Elitra | 83.5% | 405 | `-1` (1805); `1` (381); `-2` (355); `2` (120); `-3` (82); `-4` (75); `50` (74); `4` (63) |
    | Ürt·Zelmira | 100.0% | 3 | `1` (19); `10` (4); `14` (1) |
    | Ürt·Brango | 21.6% | 87 | `1` (102); `2` (34); `10` (32); `4` (22); `20` (19); `30` (18); `3` (15); `8` (12) |

??? abstract "EN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 98.0% | 155 | `89,00` (691); `90,00` (396); `93,00` (126); `90` (118); `89` (80); `95,00` (45); `95` (39); `100` (26) |

??? abstract "BOY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 98.0% | 120 | `199,00` (680); `200,00` (260); `203,00` (131); `200` (119); `205,00` (109); `199` (75); `205` (71); `210,00` (49) |

??? abstract "YUKSEKLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 97.9% | 64 | `25,00` (932); `25` (196); `10,00` (130); `30` (81); `27,00` (70); `20,00` (68); `20` (63); `24,00` (40) |

??? abstract "AGIRLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 55.9% | 398 | `155GR/MT` (9); `150GR` (8); `840 GR` (7); `1050 GR` (6); `260 GR` (6); `1150GR` (5); `700` (5); `1450GR/M2` (5) |
    | Ürt·Brango | 13.9% | 8 | `9` (173); `8` (72); `1` (22); `5` (7); `7` (5); `4` (3); `10` (2); `6` (1) |

??? abstract "EKALAN1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 75.2% | 3892 | `[10 haneli numara]` (3836); `BEDEN - 24` (12); `BEDEN - 26` (12); `BEDEN - 23` (10); `BEDEN - 28` (8); `BEDEN - 25` (7); `BEDEN - 21` (7); `BEDEN - 27` (7) |
    | Sip·V1 | 100.0% | 1 | `1` (21) |
    | eTic·Adım | 89.5% | 4363 | `[10 hane]` (4199); `[9 hane]` (203); `[8 hane]` (47); `f30fa0d1-9b8f-4134-8075-8391a87c4ba4` (1); `5c0e0665-bb41-49db-af9a-94c8a64c3472` (1); `dc5cc5a4-166e-443e-b000-2a900e46c721` (1); `669c2b70-b75d-4b03-a2f6-01a689f177b8` (1); `a68ece7a-db50-489c-a2c4-4e80e2f7e579` (1) |
    | eTic·DBMob | 74.0% | 3577 | `[10 hane]` (3337); `[9 hane]` (58); `a4397b76-8901-4f96-aa2f-9c306a5dc205` (1); `f1c95f11-f496-433e-ad46-c3eab214d1eb` (1); `26d41047-f904-4dfa-9c37-fcd98e6700b6` (1); `66bce7e2-3102-42c1-92ae-f779ebfb1bde` (1); `e5e9d7f7-64ba-4436-9819-4b48e935560f` (1); `2336c5a3-107c-4979-a571-7c9e22a1ace7` (1) |

??? abstract "EKALAN2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 25.9% | 247 | `HBV00000GMJZT` (100); `HBV00000B0E6Q` (93); `SGBE[13 hane]` (49); `AILEAKBE12069` (49); `HBCV00008FRU1F` (42); `HBCV00004OVP0Y` (39); `HBCV00004QDPD8` (33); `HBCV00002TKTR2` (27) |
    | eTic·Adım | 6.6% | 128 | `HBCV000083U19Z` (37); `HBCV000083U30U` (31); `HBCV000083U282` (15); `HBCV000084LU6C` (12); `HBCV0000BMZFZS` (11); `HBCV[8 hane]PP` (11); `HBCV000083U1PT` (11); `HBCV000083U2YU` (10) |
    | eTic·DBMob | 26.0% | 175 | `HBCV00002VW2RM` (214); `HBCV00000N0WWA` (144); `HBCV00002CCG7T` (88); `HBCV[7 hane]L87` (78); `HBV00000Y2OEG` (72); `HBV00000Y2OEE` (46); `HBV000008KXBJ` (37); `HBCV00002JMHPT` (35) |

??? abstract "EKFIYAT1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.5% | 2 | `378` (3); `31.05` (2) |
    | eTic·Adım | 2.3% | 54 | `949.62` (15); `165.47` (15); `1348.62` (11); `1177.62` (9); `192.96` (6); `1595.62` (6); `474.62` (6); `1396.31` (5) |
    | eTic·DBMob | 0.4% | 34 | `3.89` (8); `244.07` (6); `29.1` (5); `29.9` (4); `30` (3); `23.62` (2); `29` (2); `14.44` (2) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `SP_AlinanSiparis` (5000) |
    | Sip·V1 | 100.0% | 2 | `SP_AlinanSiparis` (18); `SP_VerilenTeklif` (3) |
    | Mezb·V3 | 100.0% | 2 | `SP_VerilenTeklif` (1); `SP_AlinanSiparis` (1) |
    | Topt·V8 | 100.0% | 3 | `SP_VerilenTeklif` (961); `SP_VerilenSiparis` (98); `SP_AlinanSiparis` (3) |
    | eTic·Adım | 100.0% | 1 | `SP_AlinanSiparis` (5000) |
    | eTic·DBMob | 100.0% | 1 | `SP_AlinanSiparis` (5000) |
    | Ürt·Elitra | 99.9% | 2 | `SP_AlinanSiparis` (2861); `SP_VerilenSiparis` (2134) |
    | Ürt·Zelmira | 100.0% | 1 | `SP_AlinanSiparis` (24) |
    | Ürt·Brango | 99.6% | 2 | `SP_AlinanSiparis` (2037); `SP_AlinanTeklif` (6) |

??? abstract "DURUMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `SP_Karsilandi` (4929); `SP_IptalEdildi` (52); `SP_Bekliyor` (19) |
    | Sip·V1 | 100.0% | 2 | `SP_OnayBekliyor` (15); `SP_Karsilandi` (6) |
    | Mezb·V3 | 100.0% | 1 | `SP_Bekliyor` (2) |
    | Topt·V8 | 100.0% | 1 | `SP_Bekliyor` (1062) |
    | eTic·Adım | 100.0% | 4 | `SP_Karsilandi` (4739); `SP_IptalEdildi` (252); `SP_Bekliyor` (7); `SP_Tamamlandi` (2) |
    | eTic·DBMob | 100.0% | 3 | `SP_Karsilandi` (4872); `SP_IptalEdildi` (114); `SP_Tamamlandi` (14) |
    | Ürt·Elitra | 99.9% | 8 | `SP_Karsilandi` (3017); `SP_Tamamlandi` (1238); `SP_Bekliyor` (229); `SP_Hazir` (142); `SP_Onaylandi` (139); `SP_Uretiliyor` (128); `SP_Planlaniyor` (97); `SP_IptalEdildi` (5) |
    | Ürt·Zelmira | 100.0% | 1 | `SP_Bekliyor` (24) |
    | Ürt·Brango | 99.6% | 5 | `SP_Karsilandi` (1608); `SP_Onaylandi` (291); `SP_Bekliyor` (78); `SP_Uretiliyor` (42); `SP_IptalEdildi` (24) |

??? abstract "TMP_Serino"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 4985 | `-8541219` (1); `-8541218` (1); `-8541217` (1); `-8541216` (1); `-8541215` (1); `-8541214` (1); `-8541210` (1); `-8541205` (1) |
    | eTic·Adım | 96.1% | 4825 | `-51497` (1); `-51495` (1); `-51481` (1); `-51427` (1); `-51405` (1); `-51350` (1); `-51349` (1); `-51348` (1) |
    | eTic·DBMob | 100.0% | 5000 | `-61603` (1); `-61602` (1); `-61592` (1); `-61568` (1); `-61567` (1); `-61566` (1); `-61565` (1); `-61564` (1) |
    | Ürt·Zelmira | 100.0% | 24 | `-1606` (1); `-1605` (1); `-1563` (1); `-1559` (1); `-1387` (1); `-1326` (1); `-200` (1); `-199` (1) |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (21) |
    | Mezb·V3 | 100.0% | 1 | `TL` (2) |
    | Topt·V8 | 100.0% | 1 | `TL` (1062) |
    | eTic·Adım | 100.0% | 1 | `TL` (5000) |
    | eTic·DBMob | 100.0% | 2 | `TL` (4977); `$` (23) |
    | Ürt·Elitra | 99.9% | 2 | `TL` (4503); `$` (492) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (24) |
    | Ürt·Brango | 99.6% | 1 | `TL` (2043) |

??? abstract "ANABIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 995 | `173.99` (776); `174.4` (356); `349.99` (159); `529.99` (126); `169.99` (85); `199.99` (70); `131.91` (69); `299.99` (67) |
    | Sip·V1 | 85.7% | 7 | `3155` (9); `2832` (2); `2952` (2); `2899` (2); `2000` (1); `100` (1); `1` (1) |
    | Topt·V8 | 96.9% | 665 | `0.45` (86); `7.5` (19); `2300` (14); `2.5` (13); `18` (10); `9.9` (10); `0.38` (10); `12.5` (8) |
    | eTic·Adım | 99.9% | 1563 | `1194.99` (195); `4998` (70); `1188` (61); `1078.99` (54); `1130.99` (52); `1144.28` (48); `998` (47); `4848` (40) |
    | eTic·DBMob | 100.0% | 1931 | `89.1` (118); `89` (87); `99` (80); `84.15` (75); `75.65` (72); `61.75` (54); `135` (49); `59.38` (49) |
    | Ürt·Elitra | 90.0% | 741 | `5.5` (123); `1600` (120); `110` (116); `5.247` (80); `155` (72); `69700` (60); `65000` (58); `4.5` (56) |
    | Ürt·Zelmira | 8.3% | 2 | `3514.5` (1); `2950` (1) |
    | Ürt·Brango | 85.2% | 187 | `5000` (90); `5250` (89); `5500` (82); `7500` (60); `8000` (53); `7000` (50); `5750` (49); `5400` (41) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `2` (5000) |
    | Sip·V1 | 100.0% | 2 | `2` (18); `1` (3) |
    | Mezb·V3 | 100.0% | 1 | `2` (2) |
    | Topt·V8 | 100.0% | 2 | `2` (964); `1` (98) |
    | eTic·Adım | 100.0% | 2 | `2` (4867); `1` (133) |
    | eTic·DBMob | 100.0% | 1 | `2` (5000) |
    | Ürt·Elitra | 99.9% | 2 | `1` (3395); `2` (1600) |
    | Ürt·Zelmira | 100.0% | 1 | `2` (24) |
    | Ürt·Brango | 99.6% | 1 | `2` (2043) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (21) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 100.0% | 1 | `1` (1062) |
    | eTic·Adım | 100.0% | 1 | `1` (5000) |
    | eTic·DBMob | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 99.9% | 1 | `1` (4995) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (24) |
    | Ürt·Brango | 99.6% | 1 | `1` (2043) |

??? abstract "URETIMMIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 28.2% | 15 | `1` (995); `2` (213); `3` (56); `4` (31); `5` (14); `6` (9); `8` (8); `10` (3) |

??? abstract "DevirKarsilanan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.2% | 0 | min `1` · max `480` |
    | Ürt·Zelmira | 12.5% | 3 | `2` (1); `20` (1); `5` (1) |
    | Ürt·Brango | 0.5% | 11 | `100` (1); `20` (1); `196` (1); `53` (1); `17` (1); `300` (1); `352` (1); `98` (1) |

??? abstract "URETICIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.5% | 6 | `[9 hane]` (5); `[7 hane]` (1) |
    | eTic·Adım | 2.3% | 139 | `[9 hane]` (143) |
    | eTic·DBMob | 0.4% | 58 | `[9 hane]` (58) |
    | Ürt·Elitra | 47.5% | 1 | `1` (2132) |

??? abstract "Miktar2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 82.5% | 112 | `1` (201); `10` (193); `5` (165); `2` (111); `3` (96); `20` (78); `50` (67); `15` (66) |

??? abstract "Miktar3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 79.7% | 116 | `10` (197); `1` (185); `5` (167); `2` (110); `3` (103); `20` (78); `4` (67); `50` (65) |

??? abstract "KalanMiktar2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 12.1% | 58 | `1` (38); `5` (29); `2` (14); `4` (14); `3` (13); `10` (13); `15` (12); `6` (11) |

??? abstract "KalanMiktar3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 12.5% | 59 | `1` (52); `5` (28); `3` (18); `10` (17); `4` (17); `2` (16); `15` (14); `50` (8) |

??? abstract "KalanTedarikMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `1` (4553); `2` (328); `3` (69); `4` (24); `5` (13); `6` (8); `10` (1); `13` (1) |
    | Sip·V1 | 100.0% | 2 | `1` (18); `2` (3) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 100.0% | 232 | `1` (459); `5000` (41); `2000` (40); `10000` (25); `15000` (17); `1000` (16); `500` (16); `50000` (14) |
    | eTic·Adım | 100.0% | 13 | `1` (4681); `2` (244); `4` (31); `3` (19); `6` (8); `5` (4); `10` (4); `8` (2) |
    | eTic·DBMob | 100.0% | 16 | `1` (4062); `2` (489); `10` (116); `3` (112); `4` (68); `5` (63); `6` (29); `8` (23) |
    | Ürt·Elitra | 99.9% | 92 | `1` (2302); `2` (517); `50` (324); `4` (171); `3` (155); `100` (154); `10` (147); `8` (122) |
    | Ürt·Zelmira | 100.0% | 5 | `1` (18); `10` (3); `3` (1); `30` (1); `19` (1) |
    | Ürt·Brango | 98.7% | 161 | `1` (259); `20` (203); `10` (168); `2` (117); `4` (88); `6` (74); `100` (71); `3` (66) |

??? abstract "WebTeklif_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 3.5% | 1 | min `0` · max `1` |
    | Ürt·Brango | 5.5% | 1 | min `0` · max `1` |

??? abstract "KDVSIZTOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1208 | `158.17` (717); `158.55` (325); `441.66` (123); `318.17` (117); `141.66` (79); `109.93` (69); `1224.99` (63); `249.99` (58) |
    | Sip·V1 | 85.7% | 9 | `3155` (7); `6310` (2); `2832` (2); `2952` (2); `2000` (1); `100` (1); `1` (1); `2899` (1) |
    | Topt·V8 | 97.4% | 884 | `2300` (14); `2250` (7); `12.5` (6); `18` (5); `2400` (4); `11.75` (4); `187500` (4); `225000` (4) |
    | eTic·Adım | 99.9% | 1671 | `1086.35` (191); `4543.64` (65); `1080` (61); `980.9` (51); `1028.17` (50); `907.27` (47); `1040.25` (47); `4407.27` (40) |
    | eTic·DBMob | 100.0% | 2179 | `74.25` (117); `74.17` (81); `82.5` (77); `70.13` (73); `63.04` (66); `51.46` (50); `38.87` (45); `34.41` (44) |
    | Ürt·Elitra | 90.0% | 1146 | `69700` (60); `65000` (57); `250` (52); `3200` (40); `477` (33); `238.5` (33); `275` (31); `67200` (29) |
    | Ürt·Zelmira | 8.3% | 2 | `95850` (1); `50954.55` (1) |
    | Ürt·Brango | 85.2% | 757 | `100000` (29); `80000` (28); `105000` (26); `150000` (25); `52500` (23); `15000` (22); `30000` (20); `110000` (19) |

??? abstract "WebSiparisNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 1 | `False` (4984) |
    | eTic·Adım | 96.1% | 1 | `False` (4825) |
    | eTic·DBMob | 100.0% | 1 | `False` (5000) |

??? abstract "SATIRTUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1207 | `158.17` (717); `158.55` (325); `441.66` (123); `318.17` (117); `141.66` (79); `109.93` (69); `1224.99` (63); `249.99` (58) |
    | Sip·V1 | 85.7% | 9 | `3155` (7); `6310` (2); `2832` (2); `2952` (2); `2000` (1); `100` (1); `1` (1); `2899` (1) |
    | Topt·V8 | 97.4% | 884 | `2300` (14); `2250` (7); `12.5` (6); `18` (5); `2400` (4); `11.75` (4); `187500` (4); `225000` (4) |
    | eTic·Adım | 99.9% | 1671 | `1086.35` (191); `4543.64` (65); `1080` (61); `980.9` (51); `1028.17` (50); `907.27` (47); `1040.25` (47); `4407.27` (40) |
    | eTic·DBMob | 100.0% | 2174 | `74.25` (117); `74.17` (81); `82.5` (77); `70.13` (73); `63.04` (66); `51.46` (50); `38.87` (45); `34.41` (44) |
    | Ürt·Elitra | 90.0% | 1616 | `59245` (47); `3200` (40); `250` (37); `477` (33); `238.5` (33); `55250` (30); `220` (24); `1200` (24) |
    | Ürt·Zelmira | 8.3% | 2 | `95850` (1); `50954.55` (1) |
    | Ürt·Brango | 85.2% | 757 | `100000` (29); `80000` (28); `105000` (26); `150000` (25); `52500` (23); `15000` (22); `30000` (20); `110000` (19) |

??? abstract "SEVIYE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 1 | `-1` (6) |
    | Topt·V8 | 86.9% | 1 | `-1` (923) |
    | eTic·Adım | 0.0% | 0 | min `-1` · max `-1` |
    | Ürt·Zelmira | 58.3% | 1 | `-1` (14) |

??? abstract "TakimUrun"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 89.1% | 1 | `1` (4183) |
    | Ürt·Elitra | 27.1% | 1 | `1` (1261) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (24) |

??? abstract "PaketAdedi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.1% | 1 | `4` (1) |
    | Ürt·Elitra | 50.0% | 27 | `1` (853); `4` (425); `3` (314); `2` (248); `6` (215); `5` (110); `8` (47); `12` (37) |

??? abstract "SevkEdilenPaket"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 47.1% | 25 | `1` (786); `4` (397); `3` (288); `2` (220); `6` (200); `5` (100); `8` (40); `12` (33) |

??? abstract "SiparisBekleyenTedarikMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `1` (4553); `2` (328); `3` (69); `4` (24); `5` (13); `6` (8); `10` (1); `13` (1) |
    | Sip·V1 | 100.0% | 2 | `1` (18); `2` (3) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 100.0% | 232 | `1` (459); `5000` (41); `2000` (40); `10000` (25); `15000` (17); `1000` (16); `500` (16); `50000` (14) |
    | eTic·Adım | 100.0% | 13 | `1` (4681); `2` (244); `4` (31); `3` (19); `6` (8); `5` (4); `10` (4); `8` (2) |
    | eTic·DBMob | 100.0% | 16 | `1` (4062); `2` (489); `10` (116); `3` (112); `4` (68); `5` (63); `6` (29); `8` (23) |
    | Ürt·Elitra | 99.9% | 92 | `1` (2302); `2` (517); `50` (324); `4` (171); `3` (155); `100` (154); `10` (147); `8` (122) |
    | Ürt·Zelmira | 100.0% | 5 | `1` (18); `10` (3); `3` (1); `30` (1); `19` (1) |
    | Ürt·Brango | 98.7% | 161 | `1` (259); `20` (203); `10` (168); `2` (117); `4` (88); `6` (74); `100` (71); `3` (66) |

??? abstract "SevkBekleyenMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.1% | 1 | `93.89` (1) |
    | Ürt·Elitra | 4.0% | 5 | `1` (178); `2` (31); `3` (9); `4` (2); `10` (1) |

??? abstract "TOTALSTOK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.8% | 5 | `1` (80); `2` (6); `3` (1); `6` (1); `4` (1) |
    | Topt·V8 | 53.0% | 159 | `1` (258); `2000` (26); `5000` (20); `10000` (10); `4000` (8); `500` (8); `20000` (8); `6000` (8) |
    | eTic·Adım | 0.1% | 0 | min `1` · max `2` |
    | Ürt·Zelmira | 100.0% | 5 | `1` (18); `10` (3); `3` (1); `30` (1); `19` (1) |
    | Ürt·Brango | 0.2% | 4 | `2` (2); `36` (1); `1` (1); `17` (1) |

??? abstract "Siparis_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4566 | `02ec19c4-ddca-46bd-a192-1f992a15acd2` (7); `24d470c6-5f6a-4e30-b9dc-a19c[8 hane]` (6); `a6f5efa6-8c0f-42c1-97a9-d3abfc9ca641` (6); `69903b7a-4380-4302-8d78-29aba7047f92` (5); `717eade8-4870-46dc-8cb4-1da042fdff94` (5); `c824d16a-b419-40f7-8c43-213d955d4021` (4); `55c618cb-52f5-4fba-a53a-90506dbd98df` (4); `4ead2668-6cfb-412a-9f3a-f5ae05dcaf85` (4) |
    | Sip·V1 | 100.0% | 16 | `382838BA-AD0B-474C-9E49-3DC143687B3D` (4); `C[7 hane]-DB41-457C-B7C9-E15C4B10A500` (2); `093FE68D-49D9-4FB1-8485-B[11 hane]` (2); `AE74CDFB-F24C-4276-9F39-E1EA7F28C9D7` (1); `[8 hane]-0A9E-40B8-9C6C-940A9ED136F1` (1); `2F5D944A-942A-4DD9-BEA3-724CDE3ADA53` (1); `9771B803-1D62-4726-9765-D69F9D6AE2B6` (1); `050048F1-E924-40CB-83F6-66CF376F6800` (1) |
    | Mezb·V3 | 100.0% | 2 | `3325ac37-1337-46c7-81be-3be0e6e916b9` (1); `c3e3337f-32e1-4e20-b88e-4c0b6f54f47c` (1) |
    | Topt·V8 | 4.2% | 12 | `6C00DB43-E634-4774-B4D5-5347CBE4FD54` (7); `C2FD1CFC-BDBE-4805-8139-A89C1C9D48E4` (6); `840CBDB5-8EF8-4BDD-B081-EA69FDC3E0A3` (6); `62A8E701-3C68-45FE-AA85-95C981AADE27` (5); `D8168C5D-BE44-4479-9459-5355CB3E727E` (4); `6F05DF94-D1A6-42CA-B97A-13A[9 hane]` (4); `EF0E465E-20F0-4F1E-9363-10CFBD4B34DB` (4); `D6D6A82C-C4BF-4E60-9AE4-9208B396AE1C` (3) |
    | eTic·Adım | 99.1% | 4759 | `af0b8949-b85c-4763-bb2b-eb0423bad924` (12); `1a5313a3-7c24-48e2-9e14-9e952c51e91c` (11); `c790c3ed-5bfb-4bc7-9c71-72bc13e6b70a` (8); `77e518ff-b145-47bd-9d74-231b5a2bf21d` (8); `668c73fc-7078-4079-a259-c8ca1f94b5cc` (7); `42ed2aba-2668-41aa-af6b-e495a73ee27b` (6); `[8 hane]-7bff-4946-9132-515f8ff8b472` (6); `09c1e67a-7280-450f-b1f8-0911e31279bc` (6) |
    | eTic·DBMob | 95.9% | 4701 | `85597e79-4d15-4856-8721-c73cc4b2d75f` (7); `[8 hane]-2ee0-44c2-9dcd-20b263eeb7f6` (6); `fc5b75f6-c639-415c-bb62-d241dece132c` (5); `2cefe442-e581-42bf-9f89-8a77f92be4c7` (5); `3482efb0-c742-4520-bd41-7446f333e8aa` (5); `09f48b61-50a3-445a-a60c-d63791d4dc94` (5); `9e1da9c6-4fc5-41d2-8388-46f4446ca860` (4); `df4f3942-cd56-4c85-ad0e-5e51a9c77536` (4) |
    | Ürt·Elitra | 83.9% | 1771 | `8B8EDD36-4E58-4C21-B8CC-19744F0A24D5` (38); `F5CFAC95-54E4-447F-995D-C59DAC73FDC2` (37); `E5118D7D-0520-4E65-9758-CAAECEEA48EC` (33); `1CBD5DA1-CBAA-4EFF-BD9D-13BF98BE9B00` (31); `B405948C-99AA-461F-AD3C-783BFFE961F4` (30); `C572288B-50EF-4333-BCBA-C03CBAE0C4E9` (29); `4F14781D-9839-438A-8E6C-447E055EA0C3` (28); `0d1283e1-5e48-45dc-8318-2efd022453dc` (28) |
    | Ürt·Brango | 8.7% | 69 | `1f5a80cd-ae72-436f-8312-aa8d4c6fed54` (8); `afb484b2-2b00-4c6e-94ba-54121a704427` (8); `3db180dd-6fd9-4c72-8188-fdefec3601b2` (8); `db4d72da-ee80-4a6a-bb9b-e58eb581255a` (7); `a942f717-69ab-4d9a-87c1-ba6364c6684b` (7); `9a79e74d-7bcd-4146-a30e-828e86dc988b` (6); `e094ddb1-15f2-4e5c-aaf3-e4974da2b458` (6); `80ccb2af-7f44-417c-9a5d-d899427fbabd` (5) |

??? abstract "SiparisDT_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | `a3ac104a-a9d4-431d-b739-6988e03bb1f1` (1); `[12 haneli numara]-4239-ab4e-268c70720c01` (1); `[7 hane]c-edef-4d03-919f-5b1ea6b69b4c` (1); `c774bca7-d98e-4917-be6a-5587f832db66` (1); `503027e5-db77-41e4-b315-[10 haneli numara]e1` (1); `1dedc276-bbd6-407d-a8ff-215592b36b51` (1); `46e4829a-9f18-4200-a3ef-975f72410ac3` (1); `[8 hane]-2d2c-4245-b514-c8d97d20096f` (1) |
    | Sip·V1 | 100.0% | 21 | `909A8476-F42E-42DF-9935-2F64485AFCDB` (1); `6AFFAD19-79F7-4E75-909E-CF001196FF42` (1); `E46E8F62-FB77-481C-B9A5-A456741DA25D` (1); `7CEC145D-9C64-4369-ABCC-092ABCFB2CEC` (1); `E266CB33-3E87-45BA-894B-E7B037E325CC` (1); `1A8F9D08-983D-4C84-AF32-2C3467CE81C8` (1); `E5DB7822-EAFF-4648-887A-B462AA1F0D2B` (1); `58EBCCC9-AA1C-484C-90C1-A036739F9275` (1) |
    | Mezb·V3 | 100.0% | 2 | `452569e6-14c2-452a-80d5-94781c6dee90` (1); `8eba54ba-90ce-4047-bac0-d4cc17de7ba1` (1) |
    | Topt·V8 | 4.2% | 45 | `03729A46-D01E-47CD-A4E4-02BF59E5F1DB` (1); `3c9422b4-827f-470a-85f7-0deed2d9e2dd` (1); `837FD106-ADF1-44EB-BA03-908C8C299DEE` (1); `D2C81547-7EE9-4F83-8AB8-8E5ED3844D8D` (1); `50F7F6E4-4A58-4566-8ADF-59B79C91AFEF` (1); `DA61A8EC-011F-421F-A8A0-D86AC22C2C31` (1); `179374F2-FB97-4B0A-8E7E-931519DAD1F7` (1); `23CA6F57-7706-40DF-BA8D-84DD01B6CAB5` (1) |
    | eTic·Adım | 99.1% | 5000 | `21955f37-7560-471a-a87f-4fa7f410dd23` (1); `9f787d43-4536-4ba8-bbc5-cf023b99f596` (1); `62892b04-bf82-44f7-9708-ab963fe5019f` (1); `25d61a95-e7bf-465c-bad7-daef50f33b08` (1); `601e0518-2471-411d-8e87-a163966f4404` (1); `1c001e1f-c765-44e3-ac85-0dbfbe46ae6d` (1); `bf7ce530-938f-4906-abc6-a780afaefcee` (1); `155196ce-5fdf-4bf8-8208-1e6f6ce7d8f0` (1) |
    | eTic·DBMob | 95.9% | 5000 | `a517b976-f5b1-4d21-84aa-6cb8a66c5fdf` (1); `639a5050-9788-446a-9a18-7b16313f1e3c` (1); `60b9c7c5-0874-4697-b461-[7 hane]eed48` (1); `4c6390f2-bb32-45e3-b4ac-8f519d6d248f` (1); `e1b7f458-d102-4d8c-a9c9-ae43e867b095` (1); `64dddb63-5cf5-40b1-96f6-840b9ab28542` (1); `2393e159-e53b-47aa-8182-b434121c9142` (1); `d56d5769-b118-4b02-8d68-29118c75699a` (1) |
    | Ürt·Elitra | 83.9% | 4995 | `44c1ad31-5a75-4a04-8d21-cd7ef71c191c` (1); `7e53ca66-871f-48d8-9f0c-d20cafc2995d` (1); `0468a75c-f174-44a8-9e05-32a5e32bd1f1` (1); `bd210199-9b08-4d26-a11a-3cbb3bd7c191` (1); `54fcc041-6a33-44b2-9f00-c372ec460dc8` (1); `03a7f298-b44c-42bc-a952-36c[9 hane]` (1); `2b04e805-4a54-4fa4-a2ba-cc054cc96038` (1); `e9200bd3-ac70-44cb-976f-551544bfa085` (1) |
    | Ürt·Brango | 8.7% | 178 | `b30b5211-348f-4d8f-a07c-542420db3612` (1); `e4fe3747-3040-486b-99cf-4d41e3cbca86` (1); `7aeaedf4-f191-4cf1-ac28-e85220e5779c` (1); `8d739067-4e83-437e-a91e-0ead0c921c6a` (1); `ed7f944f-a491-4538-85b2-4fa06f7c1836` (1); `41f4126a-b80c-41e3-aed7-07b4def4729a` (1); `96c292ea-de9d-4568-9ad3-e17cce96a72b` (1); `d4081f5a-5cc5-42f7-a6c2-3b711e4d4699` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 61.714 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:40 |
| Sip·V1 | siparis | 21 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 2 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 1.062 | 2026-10-13 12:32:48 |
| eTic·Adım | eticaret | 18.200 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 21.310 | 2026-08-24 14:52:26 |
| Ürt·Elitra | uretim | 6.808 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | 24 | 2026-03-30 09:30:37 |
| Ürt·Brango | uretim | 2.052 | 2026-11-11 10:37:19 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SIPARISDT.md`</small>
