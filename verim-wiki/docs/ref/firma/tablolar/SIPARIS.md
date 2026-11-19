# SIPARIS

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş ve teklif başlığı — alınan/verilen sipariş, alınan/verilen teklif ve tedarik talebi; satırları SIPARISDT'de, durumu satırların karşılanma durumundan otomatik hesaplanır.

## Açıklama

## Ne işe yarar

Sipariş/teklif başlığı. Satırlar [SIPARISDT](SIPARISDT.md). **Sipariş stok ve cari bakiyesini değiştirmez**; stok etkisi rezerv (`STOKKART.REZERVMIKAR` ← alınan sipariş) ve beklenen (`STOKKART.BEKLENENSIPARIS` ← verilen sipariş) üzerindendir. Fiziksel hareket, siparişten irsaliye/fatura kesilince FATURADT (`SiparisDT_FID`) ile olur.

## Durum makinesi

```mermaid
stateDiagram-v2
  [*] --> SP_OnayBekliyor: web/mobil
  [*] --> SP_Bekliyor: masaüstü
  SP_OnayBekliyor --> SP_Bekliyor: onay
  SP_Bekliyor --> SP_Hazirlaniyor: sevkiyat onayı
  SP_Bekliyor --> SP_Hazir: rezerv tamam (__REZERVSTOK)
  SP_Hazirlaniyor --> SP_Hazir
  SP_Hazir --> SP_Karsilandi: tümü faturalandı/irsaliyelendi (KALAN = 0)
  SP_Bekliyor --> SP_Karsilandi
  SP_Karsilandi --> SP_Bekliyor: karşılayan satır silinirse
  SP_Bekliyor --> SP_IptalEdildi
  SP_Karsilandi --> SP_Tamamlandi: elle kapatma
```

Tedarik talepleri (`SP_Tedarik`) için: SP_Bekliyor → SP_KismiSiparis → SP_SiparisEdildi → SP_Karsilandi.

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| UPDATE | `TGR_Siparis_After_Update` | Upt_Flg; iptale geçişte satırlar uygun değilse eski duruma geri döndürür |
| DELETE | `TGR_Siparis_InsteadOf_Delete` → `TGR_Siparis_After_Delete` | Önce satırları siler; SIPARIS_DEL'e arşivler |
| DELETE | `__SIPARIS_Delete` | Tedarik talebiyse tedarik planını (__TEDARIKPLAN, __SiparisDT_Tedarik) ve bağlı verilen siparişleri temizler |

## Açık sorular

- [veri karşılaştırması] Sipariş firmasında (V1) SIPARIS.Rota = '3' neyi gösteriyor?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Siparis_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `SevkAdres_FID` | int | ✓ | Teslimat adresi → ADRES.<br>→ [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_ | **100.0** |  | · |  | · | · | **98.8** | **100.0** | · | · | 15.3 |
| 3 | `Plasiyer_FID` | int | ✓ | Satış temsilcisi → PLASIYER.<br>→ [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | · | 25.4 | **98.8** | **100.0** | 31.8 | · | 27.4 |
| 4 | `CariKart_FID` | int | ✓ | Cari → CARIKART.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 5 | `SIPARISNO` | varchar(20) | ✓ | Sipariş numarası.<br>**eticaret:** Pazar yeri önekli: 'TRD141786' (Trendyol), HB, TCMX…<br>**toptan:** 16 haneli / 'TRK…' (ihracat). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 6 | `ISLEMTIPI` | varchar(20) | ✓ | Türün metni ('Alınan Sipariş', 'Verilen Teklif'…). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `TARIH` | datetime | ✓ | Sipariş tarihi. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 8 | `DONEM` | varchar(10) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 9 | `HESAPKODU` | varchar(20) | ✓ | Cari kodu (kopya). E-ticarette kanal carisi ('TRENDYOL00001', 'TICIMAX00001'). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 10 | `HESAPADI` | varchar(75) | ✓ | Cari adı (kopya). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 11 | `BELGENO` | varchar(20) | ✓ |  | · |  | **100.0** |  | · | · | · | · | · | · | · |
| 12 | `OZELKOD` | varchar(20) | ✓ | Özel kod.<br>**eticaret:** Pazar yeri kısa kodu (TRD, HB, TCMX).<br>**mezbaha:** Hayvan ön listesinde aracın plakası (__Hayvan_Onliste_HayvanSiparisYaz). Ön liste faturaya aktarılınca sipariş silinir. | **100.0** |  | · |  | · | · | **98.8** | **100.0** | · | · | · |
| 13 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama.<br>**eticaret:** Pazar yeri sipariş numarası (10–12 hane).<br>**siparis:** 'Bayi mobil sipariş', 'WEB TEST…'.<br>**toptan:** Konteyner/ölçü notları ('CONT NO: …', 'ÖZEL ÖLÇÜ…'). | **100.0** |  | **68.8** |  | · | 9.0 | **98.8** | **100.0** | 37.3 | · | 0.5 |
| 14 | `INDIRIM` | decimal(18,6) | ✓ | İndirim. | · |  | 6.2 |  | · | 0.6 | · | · | **56.3** | · | · |
| 15 | `TOPLAM` | decimal(18,6) | ✓ | KDV hariç toplam. | **100.0** |  | **81.2** |  | · | **97.2** | **100.0** | **100.0** | **93.0** | 33.3 | **79.3** |
| 16 | `NETBORC` | decimal(18,6) | ✓ | Alınan siparişte müşteri borcu (bilgi amaçlı; cari bakiyeyi ETKİLEMEZ — sipariş trigger'ı cariye yazmaz). | **100.0** |  | **81.2** |  | · | **91.0** | **100.0** | **100.0** | **71.3** | 33.3 | **79.3** |
| 17 | `NETALACAK` | decimal(18,6) | ✓ | Verilen siparişte tedarikçi alacağı (bilgi amaçlı). | · |  | · |  | · | 6.2 | · | · | 21.7 | · | 0.1 |
| 18 | `PARABIRIMI` | varchar(5) | ✓ | Para birimi (toptanda $, £, €). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 19 | `ISLEMKURU` | decimal(18,6) | ✓ | Kur. | 0.1 |  | · |  | **100.0** | 15.2 | 2.0 | 1.2 | **85.3** | · | **100.0** |
| 20 | `CARIKURU` | decimal(18,6) | ✓ |  | 0.1 |  | · |  | **100.0** | 10.8 | 2.0 | 1.2 | **75.0** | · | **99.8** |
| 21 | `TLBORC` | decimal(18,6) | ✓ |  | **100.0** |  | **81.2** |  | · | **91.0** | **100.0** | **100.0** | **71.3** | 33.3 | **79.3** |
| 22 | `TLALACAK` | decimal(18,6) | ✓ |  | · |  | · |  | · | 6.2 | · | · | 21.7 | · | 0.1 |
| 23 | `DOVIZBORC` | decimal(18,6) | ✓ |  | **100.0** |  | **81.2** |  | · | **91.0** | **100.0** | **100.0** | **71.3** | 33.3 | **79.3** |
| 24 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | · |  | · |  | · | 6.2 | · | · | 21.7 | · | 0.1 |
| 25 | `CARIDOVIZI` | varchar(5) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 26 | `KDV` | decimal(18,6) | ✓ | KDV toplamı. | **92.0** |  | **75.0** |  | · | **82.7** | **98.7** | **100.0** | 17.9 | 33.3 | **65.2** |
| 27 | `KDVDAHIL` | varchar(5) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 28 | `TESLIMTARIHI` | datetime | ✓ | Teslim (termin) tarihi.<br>**eticaret:** Gerçek teslim hedefi değil: e-ticaret entegrasyonu siparişi otomatik olarak aynı günün akşamına (ör. 20:59) kapanış zamanı olarak yazıyor (proje sahibi, 2026-11-19). Açık siparişte bu tarihin geçmesi = gününde kapanmayan sipariş.<br>**uretim:** Satır bazında termin tarihi (Elitra %99 dolu); gecikme hesabında kullanılır. | **71.3** |  | 25.0 |  | · | · | **87.1** | **68.4** | **99.5** | · | **97.4** |
| 29 | `DURUMU` | varchar(15) | ✓ | Durumun metni ('Hazır', 'Bekliyor'…). **DURUMKODU ile senkron değil** — e-ticarette SP_Karsilandi olan 618 siparişte DURUMU 'Bekliyor'. Programatik işlemde DURUMKODU kullanın. | **100.0** |  | **100.0** |  | **100.0** | 0.3 | **100.0** | **100.0** | **72.3** | · | **100.0** |
| 30 | `ACIKLAMA2` | varchar(100) | ✓ | Açıklama 2.<br>**eticaret:** Paket numarası / alıcı adı.<br>**toptan:** Teklif ödeme şartları ('*FİYATIMIZ 45 GÜN…', '*FİYATIMIZ NAKİT…').<br>**mezbaha:** Hayvan ön listesinde rapor no (muhtemelen veteriner sağlık raporu); müstahsil makbuzuna (FATURA.ACIKLAMA2) ve kesim fişlerine (STOKFISI.ACIKLAMA2) taşınır. | **99.4** |  | 6.2 |  | · | 2.5 | **96.5** | **99.6** | 0.5 | · | · |
| 31 | `ACIKLAMA3` | varchar(100) | ✓ | Açıklama 3 — kaynak etiketi.<br>**eticaret:** Kargo takip numarası (14–16 hane).<br>**siparis:** 'Webden gelen sipariş', 'Webden gelen teklif', 'Mobilden gelen sipariş' (GeraPOSWeb).<br>**toptan:** Teklif şartları ('*TEKLİF GEÇERLİLİK…', '*TERMİN 4 İŞ GÜNÜ…').<br>**mezbaha:** Hayvan ön listesinde alt müşteri adı; ID'si SevkAdres_FID'e yazılır (GeraPOSWeb ADRES.UNVAN ile okur). | **98.5** |  | **100.0** |  | · | 2.5 | **94.2** | **99.3** | · | · | · |
| 32 | `SATICIADI` | varchar(30) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 33 | `OTV` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 34 | `MASRAF` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 35 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 36 | `TEVKIFAT` | bit | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 37 | `SAAT` | time | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 38 | `OZELKOD2` | varchar(20) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 39 | `OZELKOD3` | varchar(20) | ✓ | Özel kod 3.<br>**eticaret:** 'IHRACAT' — yurt dışı siparişi. | 7.9 |  | · |  | · | · | 0.1 | · | · | · | · |
| 40 | `VADESI` | datetime | ✓ |  | · |  | **100.0** |  | · | 14.9 | · | · | 21.9 | · | 0.3 |
| 41 | `ISLEMKODU` | varchar(25) | ✓ | Belge türü (VerimSQL.ISLEMKODU): SP_AlinanSiparis, SP_VerilenSiparis, SP_AlinanTeklif, SP_VerilenTeklif, SP_Tedarik (tedarik talebi). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 42 | `DONEMNO` | varchar(10) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **98.5** | **100.0** | **100.0** | **100.0** | **100.0** |
| 43 | `URTGRUBU` | varchar(20) | ✓ | Üretim grubu (çekirdek anlam).<br>**eticaret:** **Kargo firması**: 'Trendyol Express Mar', 'hepsiJET', 'Aras Kargo Marketp'… (%100 dolu). Kolon varchar(20) olduğu için firma adları 20 karakterde kesiliyor. | **100.0** |  | · |  | · | · | **95.0** | **100.0** | · | · | · |
| 44 | `URTOZELKODU` | varchar(20) | ✓ | Üretim özel kodu. | · |  | · |  | · | · | · | · | · | · | · |
| 45 | `ONAY` | varchar(1) | ✓ | Onay ('+'). | · |  | · |  | · | 0.3 | · | · | **84.7** | · | **86.2** |
| 46 | `DURUMKODU` | varchar(25) | ✓ | Durum kodu: SP_OnayBekliyor (web/mobilden gelen), SP_Bekliyor, SP_Hazirlaniyor, SP_Hazir, SP_KismiSiparis, SP_SiparisEdildi, SP_Karsilandi, SP_Tamamlandi, SP_IptalEdildi, SP_Uretiliyor, SP_UretimPlanlaniyor, SP_SevkOnayi, SP_KismiSevkOnayi; toptanda (V8) sözlükte olmayan 'SP_Onaylandi' de var. Satırlardan trigger/SP ile hesaplanır. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 47 | `KdvDurumKodu` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 48 | `OzelKod_FID` | int | ✓ | Özel kod → OZELLIST (Siparis_OzelKod_FID).<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **100.0** |  | 18.8 |  | · | 0.3 | **100.0** | **100.0** | · | · | · |
| 49 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 50 | `OzelKod3_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 7.9 |  | · |  | · | · | 0.1 | · | · | · | · |
| 51 | `ToplamMiktar` | decimal(18,6) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.3** |
| 52 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **97.8** | **99.0** | **100.0** | **100.0** | **100.0** | **99.3** |
| 53 | `WebSiparis_ID` | int | ✓ | Web sitesindeki sipariş ID'si. | · |  | · |  | · | · | · | · | · | · | · |
| 54 | `GC_Tipi` | smallint | ✓ | 1 giriş (verilen sipariş/teklif) / 2 çıkış (alınan sipariş). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 55 | `FaturaAdres_FID` | int | ✓ | Fatura adresi → ADRES.<br>→ [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_ | **99.9** |  | · |  | · | · | **98.8** | **100.0** | · | · | · |
| 56 | `Fatura_FID` | int | ✓ | Siparişten kesilen fatura.<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 57 | `Upt_Flg` | smallint | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** |
| 58 | `ASAMADURUMU` | varchar(30) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 59 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 60 | `TeklifDurumu` | bit | ✓ | Teklif kabul/sonuç işareti.<br>**toptan:** %52 dolu — teklif kabul edildi. | · |  | · |  | · | **51.7** | · | · | · | · | · |
| 61 | `TeslimGun` | smallint | ✓ |  | · |  | · |  | · | · | 0.2 | 0.4 | **99.4** | · | **95.8** |
| 62 | `TedarikNo` | varchar(20) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 63 | `Sube_FID` | int | ✓ | Şube (e-ticarette pazar yeri kanalı).<br>→ [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | **100.0** |  | · |  | · | · | **97.3** | **100.0** | · | · | · |
| 64 | `BankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · | · | · | · | · |
| 65 | `SabitKur` | bit | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 66 | `WebTeklif_ID` | int | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 67 | `DipIsktOrani` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 68 | `Tevk_Payi` | decimal(18,6) | ✓ |  | **100.0** |  | · |  | · | 2.5 | **97.3** | **100.0** | · | · | · |
| 69 | `Tevk_Paydasi` | decimal(18,6) | ✓ |  | **100.0** |  | · |  | · | 2.5 | **97.3** | **100.0** | · | · | · |
| 70 | `ARATOPLAM` | decimal(18,6) | ✓ | Ara toplam. | **100.0** |  | **81.2** |  | · | **97.2** | **100.0** | **100.0** | **93.0** | 33.3 | **79.3** |
| 71 | `WebSiparisNo` | varchar(20) | ✓ | Web sipariş no. | · |  | · |  | · | · | · | · | · | · | · |
| 72 | `EkVergiler` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 73 | `Borc` | decimal(18,6) | ✓ |  | **100.0** |  | **81.2** |  | · | **91.0** | **100.0** | **100.0** | **71.3** | 33.3 | **79.3** |
| 74 | `Alacak` | decimal(18,6) | ✓ |  | · |  | · |  | · | 6.2 | · | · | 21.7 | · | 0.1 |
| 75 | `Rota` | varchar(30) / varchar(36) | ✓ | Sevkiyat rotası.<br>**siparis:** Sayısal değer ('3') — muhtemelen vardiya/rota ID (doğrulanacak). | · |  | **100.0** |  | · | · | · | · | · | · | · |
| 76 | `Adresler_FID` | int | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 77 | `TevkifatKodu` | varchar(10) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 78 | `Depolar_FID` | int | ✓ | Depo.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **100.0** |  | **100.0** |  | · | 47.4 | **98.8** | **95.8** | 27.7 | **100.0** | · |
| 79 | `SiparisOnayi` | bit | ✓ | Sipariş onaylandı. | · |  | · |  | · | · | · | · | · | · | · |
| 79 | `Kargo_FID` | int | ✓ | → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_ | – | – | – |  | – | – | – | – | – | – | – |
| 80 | `Siparis_UUID` | varchar(36) | ✓ | İç benzersiz kimlik. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **95.8** | **100.0** | **100.0** | **100.0** |
| 81 | `MagazaMaili` | varchar(50) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 82 | `SiparisDT_Sayisi` | int | ✓ | Satır sayısı. | 1.7 |  | · |  | **100.0** | 4.6 | 2.0 | 1.1 | **89.2** | · | **56.1** |
| 83 | `SevkEdilebilir` | bit | ✓ | Sevkiyat ekranlarında listelenir. | · |  | · |  | · | · | · | · | · | · | · |
| 84 | `SECIM` | bit | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 85 | `IadeIrsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · | · | · | · | · |
| 86 | `MFIndirim` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |

## İlişkiler

**Tanımlı foreign key'ler:**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md).`CariKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `FaturaAdres_FID` → [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_
- `Adresler_FID` → ❓ _hedef bulunamadı_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `IadeIrsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(ad kuralından tahmin)_
- `Kargo_FID` → [KARGO](../tablolar/KARGO.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (35):**

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md).`Siparis_FID`
- [BAGLIPROJE](../tablolar/BAGLIPROJE.md).`Siparis_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`Siparis_FID`
- [BELGEKURU](../tablolar/BELGEKURU.md).`Siparis_FID`
- [BELGENOTU](../tablolar/BELGENOTU.md).`Siparis_FID`
- [BELGETEKNIKDETAY](../tablolar/BELGETEKNIKDETAY.md).`Siparis_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`Siparis_FID`
- [EBELGEBILGISI](../tablolar/EBELGEBILGISI.md).`Siparis_FID`
- [GELENSIPARIS](../tablolar/GELENSIPARIS.md).`Siparis_FID`
- [KALITEKONTROL](../tablolar/KALITEKONTROL.md).`Siparis_FID`
- [KARGOBILGISI](../tablolar/KARGOBILGISI.md).`Siparis_FID`
- [KARGOPAKET](../tablolar/KARGOPAKET.md).`Siparis_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`Siparis_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`Siparis_FID`
- [ODEMEPLANIDT](../tablolar/ODEMEPLANIDT.md).`Siparis_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`Siparis_FID`
- [SIPARISDETAY](../tablolar/SIPARISDETAY.md).`Siparis_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`Siparis_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`Siparis_FID`
- [SIPARISIHRACATEVRAK](../tablolar/SIPARISIHRACATEVRAK.md).`Siparis_FID`
- [SIPARISIHRACATSTOK](../tablolar/SIPARISIHRACATSTOK.md).`Siparis_FID`
- [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md).`Siparis_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md).`Siparis_FID`
- [SIPARIS_DEL](../tablolar/SIPARIS_DEL.md).`Siparis_FID`
- [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md).`Siparis_FID`
- [SPSERILER](../tablolar/SPSERILER.md).`Siparis_FID`
- [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md).`Siparis_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md).`Siparis_FID`
- [URETIM](../tablolar/URETIM.md).`Siparis_FID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md).`Siparis_FID`
- [URETIMSIPARIS](../tablolar/URETIMSIPARIS.md).`Siparis_FID`
- [__DEPOTRANSFERDT](../tablolar/__DEPOTRANSFERDT.md).`Siparis_FID`
- [__KARGODETAY](../tablolar/__KARGODETAY.md).`Siparis_FID`
- [__TOPLUURETIM](../tablolar/__TOPLUURETIM.md).`VerilenSiparis_FID`
- [__URETIM](../tablolar/__URETIM.md).`Siparis_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_Siparis_After_Delete](../triggerlar/TGR_Siparis_After_Delete.md) | DELETE |  |
| [TGR_Siparis_After_Update](../triggerlar/TGR_Siparis_After_Update.md) | UPDATE |  |
| [TGR_Siparis_InsteadOf_Delete](../triggerlar/TGR_Siparis_InsteadOf_Delete.md) | DELETE | ✓ |
| [__SIPARIS_Delete](../triggerlar/__SIPARIS_Delete.md) | DELETE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (1):** [__SIPARIS_Delete](../triggerlar/__SIPARIS_Delete.md)
- **Tabloya yazan `__` SP/fonksiyonlar (5):** [__Hayvan_Onliste_HayvanFaturaDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__Hayvan_Onliste_HayvanSiparisYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisYaz.md), [__SiparisGuncelle](../prosedurler/__SiparisGuncelle.md), [__SiparisInsert](../prosedurler/__SiparisInsert.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (20):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$BakimSiparisKalanlariniAyarla](../prosedurler/SP$BakimSiparisKalanlariniAyarla.md), [SP$BakimSiparisKalanveDurumYaz](../prosedurler/SP$BakimSiparisKalanveDurumYaz.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [SP$GelenSiparisIptalKontrol](../prosedurler/SP$GelenSiparisIptalKontrol.md), [SP$SGeleniparisIptalEdildi](../prosedurler/SP$SGeleniparisIptalEdildi.md), [SP$SiparisFisDurumunuYaz](../prosedurler/SP$SiparisFisDurumunuYaz.md), [TGR_SiparisDT_After_Delete](../triggerlar/TGR_SiparisDT_After_Delete.md), [TGR_SiparisDT_After_Update](../triggerlar/TGR_SiparisDT_After_Update.md), [TGR_Siparis_After_Update](../triggerlar/TGR_Siparis_After_Update.md), [TGR_Siparis_InsteadOf_Delete](../triggerlar/TGR_Siparis_InsteadOf_Delete.md), [__FATURA_INSERT](../triggerlar/__FATURA_INSERT.md), [__FATURA_UPDATE](../triggerlar/__FATURA_UPDATE.md), [__Hayvan_Onliste_HayvanFaturaDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__Hayvan_Onliste_HayvanSiparisYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisYaz.md), [__SiparisGuncelle](../prosedurler/__SiparisGuncelle.md), [__SiparisInsert](../prosedurler/__SiparisInsert.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md), [__SIPARIS_Delete](../triggerlar/__SIPARIS_Delete.md)

**Okuyanlar (16):** [FN$CariSiparisleri](../fonksiyonlar/FN$CariSiparisleri.md), [FN$SiparisDetayi](../fonksiyonlar/FN$SiparisDetayi.md), [TGR_SIPARISDETAY_After_Insert](../triggerlar/TGR_SIPARISDETAY_After_Insert.md), [TGR_SiparisDT_After_Insert](../triggerlar/TGR_SiparisDT_After_Insert.md), [View_ROTADT](../viewler/View_ROTADT.md), [View_SIPARIS](../viewler/View_SIPARIS.md), [View_SIPARISDT](../viewler/View_SIPARISDT.md), [View_SPSEVKIYATPLANIDT](../viewler/View_SPSEVKIYATPLANIDT.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [__CariSil](../prosedurler/__CariSil.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__Hayvan_Onliste_HayvanFaturaYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaYaz.md), [__HazirSiparisleriSiraliGetir](../prosedurler/__HazirSiparisleriSiraliGetir.md), [__irsaliyeGirisStokFisiKaydet](../prosedurler/__irsaliyeGirisStokFisiKaydet.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SIPARIS | CLUSTERED | ✓ | ✓ | Siparis_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Siparis_ID |  |
| PK__SIPARIS__28BE751917C286CF | CLUSTERED | ✓ | ✓ | Siparis_ID |  |
| PK__SIPARIS | CLUSTERED | ✓ | ✓ | Siparis_ID |  |
| IX_SIPARIS_SIPARISNO_ISLEMKODU3 | NONCLUSTERED |  |  | SIPARISNO,ISLEMKODU,Siparis_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Siparis_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `834804` · max `896180` |
    | Sip·V1 | 100.0% | 16 | min `33631` · max `33646` |
    | Mezb·V3 | 100.0% | 2 | min `6627` · max `6628` |
    | Topt·V8 | 100.0% | 323 | min `1` · max `4335` |
    | eTic·Adım | 100.0% | 5000 | min `5673` · max `31198` |
    | eTic·DBMob | 100.0% | 5000 | min `117371` · max `156278` |
    | Ürt·Elitra | 100.0% | 2484 | min `44961` · max `52411` |
    | Ürt·Zelmira | 100.0% | 3 | min `13` · max `1019` |
    | Ürt·Brango | 100.0% | 1094 | min `60` · max `1891` |

??? abstract "SevkAdres_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1099572` · max `1218262` |
    | eTic·Adım | 98.8% | 4939 | min `14047` · max `308254` |
    | eTic·DBMob | 100.0% | 5000 | min `215568` · max `274382` |
    | Ürt·Brango | 15.3% | 86 | min `14` · max `116` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `2043` · max `2043` |
    | Sip·V1 | 100.0% | 2 | min `2` · max `16` |
    | Topt·V8 | 25.4% | 2 | min `1` · max `2` |
    | eTic·Adım | 98.8% | 2 | min `-1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 31.8% | 5 | min `1` · max `5` |
    | Ürt·Brango | 27.4% | 7 | min `4` · max `10` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | min `262423` · max `819048` |
    | Sip·V1 | 100.0% | 7 | min `8` · max `4853` |
    | Mezb·V3 | 100.0% | 2 | min `19` · max `35` |
    | Topt·V8 | 100.0% | 142 | min `8` · max `14844` |
    | eTic·Adım | 100.0% | 28 | min `1` · max `5107` |
    | eTic·DBMob | 100.0% | 4 | min `66452` · max `66513` |
    | Ürt·Elitra | 100.0% | 289 | min `66` · max `13889` |
    | Ürt·Zelmira | 100.0% | 3 | min `446` · max `505` |
    | Ürt·Brango | 100.0% | 193 | min `549` · max `3896` |

??? abstract "SIPARISNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | `TRD142851` (1); `TRD142850` (1); `TRD142849` (1); `TRD142848` (1); `HB83932` (1); `TRD142847` (1); `TRD142846` (1); `TRD142845` (1) |
    | Sip·V1 | 100.0% | 13 | `FİS[7 hane]/00003` (2); `FİS[7 hane]/00002` (2); `FİS[7 hane]/00001` (2); `FİS[7 hane]/00010` (1); `FİS[7 hane]/00009` (1); `FİS[7 hane]/00008` (1); `FİS[7 hane]/00007` (1); `FİS[7 hane]/00006` (1) |
    | Mezb·V3 | 100.0% | 1 | `00001` (2) |
    | Topt·V8 | 100.0% | 304 | `[16 hane]` (309); `TRK[13 hane]` (14) |
    | eTic·Adım | 100.0% | 4999 | `TRD16524` (2); `FİS[7 hane]/00224` (1); `TRD18787` (1); `TRD18786` (1); `FİS[7 hane]/00223` (1); `TRD18785` (1); `FİS[7 hane]/00222` (1); `H01263` (1) |
    | eTic·DBMob | 100.0% | 5000 | `H56937` (1); `TRD60089` (1); `TRD60088` (1); `N00078` (1); `TRD60087` (1); `PZRM00886` (1); `H56936` (1); `TRD60086` (1) |
    | Ürt·Elitra | 100.0% | 2484 | `[10 hane]` (544); `ELT-013-00/01286` (1); `ELT-013-00/01285` (1); `ELT-013-00/01284` (1); `ELT-013-00/01283` (1); `ELT-013-00/01282` (1); `ELT-013-00/01281` (1); `ELT-013-00/01280` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `[16 hane]` (3) |
    | Ürt·Brango | 100.0% | 1093 | `00003` (2); `868` (1); `867` (1); `866` (1); `865` (1); `864` (1); `863` (1); `862` (1) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Alınan Sipariş` (5000) |
    | Sip·V1 | 100.0% | 2 | `Alınan Sipariş` (13); `Verilen Teklif` (3) |
    | Mezb·V3 | 100.0% | 2 | `Verilen Teklif` (1); `Alınan Sipariş` (1) |
    | Topt·V8 | 100.0% | 3 | `Verilen Teklif` (296); `Verilen Sipariş` (24); `Alınan Sipariş` (3) |
    | eTic·Adım | 100.0% | 1 | `Alınan Sipariş` (5000) |
    | eTic·DBMob | 100.0% | 1 | `Alınan Sipariş` (5000) |
    | Ürt·Elitra | 100.0% | 3 | `Alınan Sipariş` (1796); `Verilen Sipariş` (687); `Alınan Teklif` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `Alınan Sipariş` (3) |
    | Ürt·Brango | 100.0% | 2 | `Alınan Sipariş` (1091); `Alınan Teklif` (3) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 21 | min `2025-09-02T00:00:00` · max `2026-11-18T00:00:00` |
    | Sip·V1 | 100.0% | 6 | min `2026-10-17T00:00:00` · max `2026-11-14T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-11-12T00:00:00` · max `2026-11-12T00:00:00` |
    | Topt·V8 | 100.0% | 218 | min `2020-10-27T00:00:00` · max `2026-03-17T00:00:00` |
    | eTic·Adım | 100.0% | 118 | min `2025-12-09T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 94 | min `2025-12-17T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 100.0% | 291 | min `2024-10-28T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 3 | min `2024-02-19T00:00:00` · max `2024-03-21T00:00:00` |
    | Ürt·Brango | 100.0% | 425 | min `2024-08-08T00:00:00` · max `2026-11-16T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Kasım` (4728); `Ekim` (272) |
    | Sip·V1 | 100.0% | 2 | `Kasım` (11); `Ekim` (5) |
    | Mezb·V3 | 100.0% | 1 | `Kasım` (2) |
    | Topt·V8 | 100.0% | 12 | `Temmuz` (42); `Mart` (39); `Mayıs` (34); `Eylül` (31); `Ağustos` (30); `Ekim` (27); `Haziran` (26); `Şubat` (22) |
    | eTic·Adım | 100.0% | 5 | `Ağustos` (1540); `Eylül` (1201); `Ekim` (1033); `Kasım` (798); `Temmuz` (428) |
    | eTic·DBMob | 100.0% | 4 | `Ekim` (1604); `Eylül` (1449); `Ağustos` (1020); `Kasım` (927) |
    | Ürt·Elitra | 100.0% | 12 | `Ekim` (290); `Haziran` (250); `Nisan` (246); `Aralık` (218); `Temmuz` (216); `Ocak` (216); `Ağustos` (210); `Şubat` (197) |
    | Ürt·Zelmira | 100.0% | 2 | `Şubat` (2); `Mart` (1) |
    | Ürt·Brango | 100.0% | 13 | `Ekim` (133); `Aralık` (113); `Eylül` (107); `Ağustos` (106); `Haziran` (90); `Temmuz` (89); `Nisan` (84); `Ocak` (84) |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | `TRENDYOL00001` (3740); `H01442` (1209); `TICIMAX00001` (36); `IDEFIX00001` (7); `N12732` (6); `PAZARAMA00001` (2) |
    | Sip·V1 | 100.0% | 7 | `120.01.008` (9); `120.01.147` (2); `00012` (1); `329.01.056` (1); `120.01.011` (1); `120.01.165` (1); `120.38.054` (1) |
    | Mezb·V3 | 100.0% | 2 | `AS00028` (1); `AS00012` (1) |
    | Topt·V8 | 100.0% | 142 | `552` (28); `048` (12); `397` (11); `058` (10); `449` (10); `656` (8); `610` (8); `677` (7) |
    | eTic·Adım | 100.0% | 29 | `120.120.001` (3455); `TRENDYOL00002` (849); `120.34.20` (359); `N00001` (81); `12.70.008` (66); `120.37.02` (64); `120.39.008` (49); `120.21.08` (18) |
    | eTic·DBMob | 100.0% | 4 | `TRENDYOL00001` (3298); `120.HB.0001` (1404); `PAZARAMA00001` (238); `N00001` (60) |
    | Ürt·Elitra | 100.0% | 289 | `120.57.002` (100); `120.80.114` (58); `320.16.104` (57); `320.16.149` (56); `320.38.07` (53); `120.66.213` (47); `320.38.193` (45); `120.38.293` (45) |
    | Ürt·Zelmira | 100.0% | 3 | `120.34.006` (1); `120.99.020` (1); `120.73.003` (1) |
    | Ürt·Brango | 100.0% | 194 | `120.001.41` (175); `120.001.43` (102); `120.001.42` (56); `120.001.134` (32); `120.001.98` (23); `120.001.121` (23); `120.001.122` (19); `120.001.08` (19) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | `TR***` (3740); `HE***` (1209); `TI***` (36); `ID***` (7); `N1***` (6); `PA***` (2) |
    | Sip·V1 | 100.0% | 7 | `Zİ*** EV*** GE***` (9); `Vİ*** Tİ*** -*** MU***` (2); `WE*** TE*** CA*** SI***` (1); `AB*** LO***` (1); `ÜÇ*** MO*** VE*** DA***` (1); `AK*** BE*** EŞ*** -***` (1); `AB*** DT*** MO*** İN***` (1) |
    | Mezb·V3 | 100.0% | 2 | `KA*** ER***` (1); `SA*** Nİ***` (1) |
    | Topt·V8 | 100.0% | 142 | `BC*** SP*** LT***` (28); `AL*** TE*** SA*** Tİ***` (12); `AT*** SA*** VE*** ÖL***` (11); `KM*** KA*** KA*** SA***` (10); `RE*** SE*** GE*** KA***` (10); `ON*** MA*** A.***` (8); `VE*** EN*** SA*** Tİ***` (8); `BA*** ''*** OJ***` (7) |
    | eTic·Adım | 100.0% | 28 | `TR***` (4304); `HE***` (359); `N1***` (81); `EP***` (66); `N1*** KA***` (64); `ID***` (49); `MS*** HO***` (18); `PA***` (16) |
    | eTic·DBMob | 100.0% | 4 | `TR***` (3298); `HE***` (1404); `PA***` (238); `N1***` (60) |
    | Ürt·Elitra | 100.0% | 289 | `TÜ*** ŞE*** MO*** DA***` (100); `PE*** KI*** HO*** MO***` (58); `KA*** TE*** TU*** YA***` (57); `BY*** TE*** İN*** İT***` (56); `FE*** EL*** EN*** MO***` (53); `BA*** MO*** İN*** TA***` (47); `ŞA*** BE*** İS***` (45); `BU*** DI*** Tİ*** LT***` (45) |
    | Ürt·Zelmira | 100.0% | 3 | `ÇO*** RÜ*** /*** Yİ***` (1); `ZA*** TE*** İN*** TA***` (1); `TR*** AN***` (1) |
    | Ürt·Brango | 100.0% | 193 | `MR*** İT*** İH*** DI***` (175); `MU*** ÇE*** KA*** YE***` (104); `NA*** ÇE*** KA*** SA***` (56); `MY*** ÖZ*** ME*** ÇE***` (48); `ÖZ*** ÇE*** KA*** SA***` (32); `TU*** ST*** DO*** /***` (26); `SE*** ÇE*** KA*** BU***` (24); `GE*** &*** MA*** İN***` (24) |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 10 | `1` (6); `2` (2); `10` (1); `9` (1); `8` (1); `7` (1); `6` (1); `5` (1) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | `TRD` (3740); `HB` (1209); `TCMX` (36); `IDEFIX` (7); `N11` (6); `PZRM` (2) |
    | eTic·Adım | 98.8% | 6 | `TRD` (4304); `HB` (359); `N11` (145); `EPTT` (66); `IDEFIX` (49); `PZRM` (16) |
    | eTic·DBMob | 100.0% | 4 | `TRD` (3298); `HB` (1404); `PZRM` (238); `N11` (60) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4995 | `[11 hane]` (3740); `[10 haneli numara]` (1209); `AZ-[10 haneli numara]-[7 hane]` (35); `[kod]` (7); `[12 hane]` (6); `[9 hane]` (2); `418EI8771F` (1) |
    | Sip·V1 | 68.8% | 8 | `WEB TEST teklif - silinebilir` (2); `WEB TEST - silinebilir` (2); `Bayi mobil sipariş` (2); `WEB TEST mobil-gibi siparis - silinebilir` (1); `WEB TEST yeni cari siparis - silinebilir` (1); `WEB TEST indirimli siparis - silinebilir` (1); `WEB TEST adres FaturaAdres_FID - silinebilir` (1); `BAYİ - ABBASOĞULLARI DTM MOBİLYA İNŞ.VE İNŞ. MALZ.SAN VE TİC…` (1) |
    | Topt·V8 | 9.0% | 25 | `ÖZEL ÖLÇÜ  BOBİNLERİN BOBİN ADETLERİ ESAS OLUP, UYULMASI ÖNE…` (3); ` CONT NO: MEDU[7 hane]` (2); `CONT NO:  MSMU[7 hane]` (2); `*FİYATIMIZA NAKLİYE DAHİLDİR.` (2); `*ÜRÜNLERDE BEYAZ VE ESMER AYNI FİYATTIR.` (2); `  2. CONT NO: TGBU[7 hane]` (1); ` 1. CONT NO: FFAU[7 hane]` (1); ` CONT NO:  MSMU[7 hane]` (1) |
    | eTic·Adım | 98.8% | 4774 | `[11 hane]` (4304); `[10 hane]` (359); `[12 hane]` (145); `[9 hane]` (16); `[kod]` (3); `IDE6aecca4af25d0` (1) |
    | eTic·DBMob | 100.0% | 4993 | `[11 hane]` (3298); `[10 hane]` (1404); `[9 hane]` (238); `[12 hane]` (60) |
    | Ürt·Elitra | 37.3% | 80 | `+` (841); `KONTROL EDİLDİ` (4); `ÖDEME BEKLENİYOR` (2); `NAKİT ÖDEYECEK` (2); `kapanacak` (2); `KUMAŞ ÜCRETİ 120$ VE İSKONTOSU DÜŞÜLDÜ` (1); `TEŞHİR ÖZEL FİYAT` (1); `KENDİLERİ ALDIRCAK/[11 hane] FATMA/ULAŞAMAZSAN WP` (1) |
    | Ürt·Brango | 0.5% | 6 | `eko kapılar toplam 2010 kg x 45 TL : 90.450 TL` (1); `1966 / 1967 / 1968 ID leri 06.11.2025 te iptal edildi. Uzun …` (1); `4.TIR` (1); `PAYAS` (1); `BRANGO STOK` (1); `912 ID SİPARİŞ İLE 2.TIR` (1) |

??? abstract "INDIRIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 6.2% | 1 | `200` (1) |
    | Topt·V8 | 0.6% | 2 | `1688.54` (1); `591.25` (1) |
    | Ürt·Elitra | 56.3% | 950 | `10455` (38); `9750` (18); `9990` (15); `7575` (14); `9720` (13); `13440` (13); `6300` (11); `10080` (11) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1341 | `158.17` (673); `158.55` (312); `441.66` (134); `318.17` (115); `363.44` (81); `141.66` (65); `1224.99` (59); `109.93` (57) |
    | Sip·V1 | 81.2% | 8 | `3155` (5); `6310` (2); `2000` (1); `100` (1); `5987` (1); `1` (1); `11838` (1); `8750` (1) |
    | Topt·V8 | 97.2% | 306 | `270000` (3); `56000` (2); `33750` (2); `26.93` (2); `12856` (2); `4140` (2); `1207500` (2); `12940.65` (1) |
    | eTic·Adım | 100.0% | 1658 | `1086.35` (191); `4543.64` (63); `1080` (61); `980.9` (51); `907.27` (50); `1028.17` (50); `1040.25` (47); `4407.27` (40) |
    | eTic·DBMob | 100.0% | 2228 | `74.25` (116); `82.5` (88); `74.17` (81); `70.13` (72); `63.04` (71); `51.46` (49); `38.87` (45); `34.41` (44) |
    | Ürt·Elitra | 93.0% | 1369 | `69700` (47); `65000` (32); `67200` (30); `50500` (30); `52500` (23); `64800` (20); `36000` (20); `66600` (17) |
    | Ürt·Zelmira | 33.3% | 1 | `350225.01` (1) |
    | Ürt·Brango | 79.3% | 714 | `45000` (8); `150000` (7); `840000` (7); `36000` (5); `110000` (5); `784000` (5); `75000` (4); `21000` (4) |

??? abstract "NETBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1254 | `173.99` (673); `174.4` (312); `349.99` (150); `529.99` (134); `436.13` (82); `169.99` (65); `1224.99` (60); `299.99` (58) |
    | Sip·V1 | 81.2% | 8 | `3470.5` (5); `6941` (2); `1980` (1); `100` (1); `6585.7` (1); `1.01` (1); `13021.8` (1); `9625` (1) |
    | Topt·V8 | 91.0% | 289 | `67200` (2); `40500` (2); `12856` (2); `318600` (2); `4885.2` (2); `12940.65` (1); `27302.4` (1); `13107.6` (1) |
    | eTic·Adım | 100.0% | 1663 | `1194.99` (191); `4998` (63); `1188` (61); `1078.99` (51); `998` (50); `1130.99` (50); `1144.28` (47); `4848` (40) |
    | eTic·DBMob | 100.0% | 2232 | `89.1` (116); `99` (88); `89` (81); `84.15` (72); `75.65` (71); `61.75` (49); `46.64` (45); `41.29` (44) |
    | Ürt·Elitra | 71.3% | 1237 | `59245` (38); `55250` (18); `56610` (15); `42925` (14); `55080` (13); `53760` (13); `52000` (13); `57120` (11) |
    | Ürt·Zelmira | 33.3% | 1 | `386547.51` (1) |
    | Ürt·Brango | 79.3% | 715 | `54000` (8); `180000` (7); `1008000` (7); `43200` (5); `132000` (5); `940800` (5); `90000` (4); `42000` (4) |

??? abstract "NETALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 6.2% | 19 | `1424850` (2); `2160000` (1); `1337094` (1); `1110720` (1); `595782` (1); `447928` (1); `227409.6` (1); `111711.19` (1) |
    | Ürt·Elitra | 21.7% | 430 | `262.5` (9); `302.5` (9); `525` (8); `18000` (6); `242` (6); `261.25` (6); `374` (5); `27360` (4) |
    | Ürt·Brango | 0.1% | 1 | `6336000` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (16) |
    | Mezb·V3 | 100.0% | 1 | `TL` (2) |
    | Topt·V8 | 100.0% | 4 | `TL` (275); `£` (28); `$` (13); `€` (7) |
    | eTic·Adım | 100.0% | 1 | `TL` (5000) |
    | eTic·DBMob | 100.0% | 1 | `TL` (5000) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (1709); `$` (475); `€` (300) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (3) |
    | Ürt·Brango | 100.0% | 3 | `TL` (924); `$` (149); `€` (21) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 1 | `1` (5) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 15.2% | 43 | `45.3246` (2); `41.8534` (2); `40.4488` (2); `30.3497` (2); `32.8281` (2); `23.6542` (2); `1` (1); `44.2412` (1) |
    | eTic·Adım | 2.0% | 1 | `1` (74) |
    | eTic·DBMob | 1.2% | 1 | `1` (41) |
    | Ürt·Elitra | 85.3% | 331 | `1` (1343); `47.3533` (10); `44.5887` (10); `43.2944` (10); `49.0582` (9); `48.1598` (9); `46.8927` (9); `46.2765` (9) |
    | Ürt·Brango | 100.0% | 141 | `1` (924); `46.5139` (5); `47.3751` (3); `41.3293` (3); `37.9147` (3); `34.7391` (3); `48.646` (2); `53.8414` (2) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 1 | `1` (5) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 10.8% | 32 | `45.3246` (2); `41.8534` (2); `40.4488` (2); `1` (1); `44.2412` (1); `44.1524` (1); `44.0917` (1); `43.6308` (1) |
    | eTic·Adım | 2.0% | 1 | `1` (74) |
    | eTic·DBMob | 1.2% | 1 | `1` (41) |
    | Ürt·Elitra | 75.0% | 297 | `1` (1379); `56.1216` (7); `51.336` (6); `55.2121` (5); `49.0582` (5); `52.7382` (5); `51.1156` (5); `50.2595` (4) |
    | Ürt·Brango | 99.8% | 3 | `1` (1090); `44.876` (1); `39.1502` (1) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1254 | `173.99` (673); `174.4` (312); `349.99` (150); `529.99` (134); `436.13` (82); `169.99` (65); `1224.99` (60); `299.99` (58) |
    | Sip·V1 | 81.2% | 8 | `3470.5` (5); `6941` (2); `1980` (1); `100` (1); `6585.7` (1); `1.01` (1); `13021.8` (1); `9625` (1) |
    | Topt·V8 | 91.0% | 288 | `29.48` (2); `67200` (2); `40500` (2); `304098.4` (2); `318600` (2); `4885.2` (2); `572509.88` (1); `27302.4` (1) |
    | eTic·Adım | 100.0% | 1663 | `1194.99` (191); `4998` (63); `1188` (61); `1078.99` (51); `998` (50); `1130.99` (50); `1144.28` (47); `4848` (40) |
    | eTic·DBMob | 100.0% | 2232 | `89.1` (116); `99` (88); `89` (81); `84.15` (72); `75.65` (71); `61.75` (49); `46.64` (45); `41.29` (44) |
    | Ürt·Elitra | 71.3% | 1312 | `59245` (38); `55250` (18); `56610` (15); `42925` (14); `55080` (13); `53760` (13); `52000` (13); `57120` (11) |
    | Ürt·Zelmira | 33.3% | 1 | `386547.51` (1) |
    | Ürt·Brango | 79.3% | 731 | `54000` (8); `180000` (7); `1008000` (7); `43200` (5); `132000` (5); `940800` (5); `90000` (4); `15600` (4) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 6.2% | 19 | `1424850` (2); `2160000` (1); `1337094` (1); `1110720` (1); `595782` (1); `447928` (1); `227409.6` (1); `111711.19` (1) |
    | Ürt·Elitra | 21.7% | 505 | `18000` (6); `27360` (4); `13603.2` (4); `6801.6` (4); `18792` (4); `15840` (4); `12000` (3); `36000` (3) |
    | Ürt·Brango | 0.1% | 1 | `6336000` (1) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1254 | `173.99` (673); `174.4` (312); `349.99` (150); `529.99` (134); `436.13` (82); `169.99` (65); `1224.99` (60); `299.99` (58) |
    | Sip·V1 | 81.2% | 8 | `3470.5` (5); `6941` (2); `1980` (1); `100` (1); `6585.7` (1); `1.01` (1); `13021.8` (1); `9625` (1) |
    | Topt·V8 | 91.0% | 289 | `67200` (2); `40500` (2); `304098.4` (2); `318600` (2); `4885.2` (2); `12940.65` (1); `27302.4` (1); `13107.6` (1) |
    | eTic·Adım | 100.0% | 1663 | `1194.99` (191); `4998` (63); `1188` (61); `1078.99` (51); `998` (50); `1130.99` (50); `1144.28` (47); `4848` (40) |
    | eTic·DBMob | 100.0% | 2232 | `89.1` (116); `99` (88); `89` (81); `84.15` (72); `75.65` (71); `61.75` (49); `46.64` (45); `41.29` (44) |
    | Ürt·Elitra | 71.3% | 1237 | `59245` (38); `55250` (18); `56610` (15); `42925` (14); `55080` (13); `53760` (13); `52000` (13); `57120` (11) |
    | Ürt·Zelmira | 33.3% | 1 | `386547.51` (1) |
    | Ürt·Brango | 79.3% | 715 | `54000` (8); `180000` (7); `1008000` (7); `43200` (5); `132000` (5); `940800` (5); `90000` (4); `42000` (4) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 6.2% | 19 | `1424850` (2); `2160000` (1); `1337094` (1); `1110720` (1); `595782` (1); `447928` (1); `227409.6` (1); `111711.19` (1) |
    | Ürt·Elitra | 21.7% | 492 | `18000` (6); `374` (5); `27360` (4); `13603.2` (4); `6801.6` (4); `18792` (4); `237.5` (4); `15840` (4) |
    | Ürt·Brango | 0.1% | 1 | `6336000` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (16) |
    | Mezb·V3 | 100.0% | 1 | `TL` (2) |
    | Topt·V8 | 100.0% | 4 | `TL` (289); `£` (28); `€` (5); `$` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (5000) |
    | eTic·DBMob | 100.0% | 1 | `TL` (5000) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (2000); `€` (271); `$` (213) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (3) |
    | Ürt·Brango | 100.0% | 2 | `TL` (1092); `$` (2) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 92.0% | 1013 | `15.82` (673); `15.85` (312); `88.33` (134); `31.82` (115); `42.5` (86); `72.69` (81); `28.33` (72); `50` (69) |
    | Sip·V1 | 75.0% | 7 | `315.5` (5); `631` (2); `180` (1); `598.7` (1); `0.01` (1); `1183.8` (1); `875` (1) |
    | Topt·V8 | 82.7% | 258 | `48600` (3); `11200` (2); `8.46` (2); `6.2` (2); `6750` (2); `1.73` (2); `745.2` (2); `217350` (2) |
    | eTic·Adım | 98.7% | 1535 | `108.64` (191); `454.36` (68); `108` (61); `90.73` (52); `98.09` (51); `102.82` (50); `227.09` (50); `104.03` (47) |
    | eTic·DBMob | 100.0% | 2094 | `14.85` (116); `16.5` (89); `14.83` (81); `14.02` (72); `12.61` (71); `10.29` (50); `6.88` (45); `7.77` (45) |
    | Ürt·Elitra | 17.9% | 329 | `23.86` (9); `27.5` (9); `47.73` (9); `3000` (6); `22` (6); `23.75` (6); `34` (5); `4560` (4) |
    | Ürt·Zelmira | 33.3% | 1 | `36322.5` (1) |
    | Ürt·Brango | 65.2% | 576 | `9000` (8); `30000` (7); `168000` (7); `7200` (5); `22000` (5); `156800` (5); `15000` (4); `2600` (4) |

??? abstract "TESLIMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 71.3% | 19 | min `2025-11-10T20:59:00` · max `2026-11-19T20:59:00` |
    | Sip·V1 | 25.0% | 3 | min `2026-10-23T00:00:00` · max `2026-11-20T00:00:00` |
    | eTic·Adım | 87.1% | 4229 | min `2025-12-27T09:50:04` · max `2026-11-27T16:29:13` |
    | eTic·DBMob | 68.4% | 82 | min `2025-12-18T20:59:00` · max `2026-11-17T20:59:00` |
    | Ürt·Elitra | 99.5% | 389 | min `2024-11-27T00:00:00` · max `2026-12-17T00:00:00` |
    | Ürt·Brango | 97.4% | 445 | min `2024-10-11T00:00:00` · max `2027-01-30T00:00:00` |

??? abstract "DURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `Hazır` (4878); `Bekliyor` (61); `İptal Edildi` (60); `Hazir` (1) |
    | Sip·V1 | 100.0% | 1 | `Onay Bekliyor` (16) |
    | Mezb·V3 | 100.0% | 1 | `Bekliyor` (2) |
    | Topt·V8 | 0.3% | 1 | `Onaylandı` (1) |
    | eTic·Adım | 100.0% | 5 | `Hazır` (4400); `Bekliyor` (343); `İptal Edildi` (255); `Hazir` (1); `Tamamlandı` (1) |
    | eTic·DBMob | 100.0% | 5 | `Hazır` (4871); `İptal Edildi` (104); `Tamamlandı` (14); `Hazir` (10); `Karşılandı` (1) |
    | Ürt·Elitra | 72.3% | 5 | `Onaylandı` (1723); `Tamamlandı` (44); `Bekliyor` (28); `Onay Bekliyor` (1); `Iptal Edildi` (1) |
    | Ürt·Brango | 100.0% | 4 | `Onaylandı` (705); `Bekliyor` (364); `Karşılandı` (20); `Iptal Edildi` (5) |

??? abstract "ACIKLAMA2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.4% | 4994 | `[10 haneli numara]` (4927); `19***` (36); `[8 haneli numara]` (7); `Ka*** Ku***` (1); `Se*** Yı***` (1); `Ah*** Yı***` (1); `SE*** KI***` (1); `Ha*** Sa***` (1) |
    | Sip·V1 | 6.2% | 1 | `Fİ*** ha*** te***` (1) |
    | Topt·V8 | 2.5% | 8 | `*F*** 45*** GÜ*** VA***` (1); `*F*** ÖN*** ÖD*** Fİ***` (1); `*F*** NA*** Fİ***` (1); `*F*** 30*** GÜ*** VA***` (1); `*T*** GE*** SÜ*** 7***` (1); `*T*** GE*** 7*** GÜ***` (1); `*T*** GE*** SÜ*** 5***` (1); `*N*** DA*** DE***` (1) |
    | eTic·Adım | 96.5% | 4702 | `[1*** ha***` (4304); `E-*** AV***` (66); `[8*** ha***` (49); `Ko*** Ye***` (4); `ER*** EK***` (3); `Nu*** çe***` (2); `Kü*** Ra*** gü***` (2); `CE*** KI***` (2) |
    | eTic·DBMob | 99.6% | 4940 | `[1*** ha***` (4682); `d0***` (1); `83***` (1); `d8***` (1); `6f***` (1); `a2***` (1); `ea***` (1); `c2***` (1) |
    | Ürt·Elitra | 0.5% | 12 | `[1*** ha*** ha***` (2); `AL*** TA***` (1); `05*** 90*** 38*** 48***` (1); `DÜ***` (1); `KU*** BE***` (1); `İS*** DA*** DÜ***` (1); `12*** $*** bi*** 32***` (1) |

??? abstract "ACIKLAMA3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.5% | 4935 | `[16 haneli numara]` (3740); `[14 haneli numara]` (1187); `[15 haneli numara]` (6); `PZ***` (2) |
    | Sip·V1 | 100.0% | 4 | `We*** ge*** si***` (8); `We*** ge*** te***` (3); `Mo*** ge*** si***` (3); `Ba*** mo*** si***` (2) |
    | Topt·V8 | 2.5% | 7 | `*T*** GE*** SÜ*** 3***` (2); `****` (1); `*T*** 4*** İŞ*** GÜ***` (1); `*T*** 7*** İŞ*** GÜ***` (1); `*T*** KA*** BA*** NA***` (1); `*T*** TI*** BA*** NA***` (1); `*T*** VE*** Fİ*** VA***` (1) |
    | eTic·Adım | 94.2% | 4383 | `[1*** ha***` (4306); `.***` (456); `PZ*** ha***` (16); `PT***` (4) |
    | eTic·DBMob | 99.3% | 4976 | `[1*** ha***` (4739); `PZ*** ha***` (238) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4803 | min `00:00:00` · max `23:59:58` |
    | Sip·V1 | 100.0% | 16 | min `10:47:24` · max `23:21:25` |
    | Mezb·V3 | 100.0% | 2 | min `18:16:35` · max `18:18:58` |
    | Topt·V8 | 100.0% | 321 | min `08:32:07` · max `23:26:01` |
    | eTic·Adım | 100.0% | 4646 | min `00:00:01` · max `23:59:58` |
    | eTic·DBMob | 100.0% | 4755 | min `00:00:00` · max `23:59:50` |
    | Ürt·Elitra | 100.0% | 2390 | min `07:43:44` · max `19:50:15` |
    | Ürt·Zelmira | 100.0% | 3 | min `10:04:43` · max `11:16:57` |
    | Ürt·Brango | 100.0% | 1080 | min `08:09:26` · max `21:02:39` |

??? abstract "OZELKOD3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.9% | 1 | `IHRACAT` (652) |

??? abstract "VADESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | min `2026-10-17T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 14.9% | 44 | min `2023-04-07T00:00:00` · max `2026-04-11T00:00:00` |
    | Ürt·Elitra | 21.9% | 252 | min `2025-01-28T00:00:00` · max `2026-11-27T00:00:00` |
    | Ürt·Brango | 0.3% | 2 | min `2025-06-20T00:00:00` · max `2026-04-17T00:00:00` |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `SP_AlinanSiparis` (5000) |
    | Sip·V1 | 100.0% | 2 | `SP_AlinanSiparis` (13); `SP_VerilenTeklif` (3) |
    | Mezb·V3 | 100.0% | 2 | `SP_VerilenTeklif` (1); `SP_AlinanSiparis` (1) |
    | Topt·V8 | 100.0% | 3 | `SP_VerilenTeklif` (297); `SP_VerilenSiparis` (23); `SP_AlinanSiparis` (3) |
    | eTic·Adım | 100.0% | 1 | `SP_AlinanSiparis` (5000) |
    | eTic·DBMob | 100.0% | 1 | `SP_AlinanSiparis` (5000) |
    | Ürt·Elitra | 100.0% | 3 | `SP_AlinanSiparis` (1796); `SP_VerilenSiparis` (687); `SP_AlinanTeklif` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `SP_AlinanSiparis` (3) |
    | Ürt·Brango | 100.0% | 2 | `SP_AlinanSiparis` (1091); `SP_AlinanTeklif` (3) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `2026_11` (4728); `2026_10` (272) |
    | Sip·V1 | 100.0% | 2 | `2026_11` (11); `2026_10` (5) |
    | Mezb·V3 | 100.0% | 1 | `2026_11` (2) |
    | Topt·V8 | 100.0% | 32 | `2023_05` (25); `2023_07` (23); `2024_02` (21); `2023_03` (21); `2023_08` (19); `2024_10` (17); `2024_07` (17); `2024_01` (17) |
    | eTic·Adım | 98.5% | 8 | `2026_8` (1495); `2026_9` (1178); `2026_10` (1024); `2026_11` (797); `2026_7` (399); `2026_08` (19); `2026_09` (14); `2026_07` (8) |
    | eTic·DBMob | 100.0% | 4 | `2026_10` (1604); `2026_9` (1449); `2026_8` (1020); `2026_11` (927) |
    | Ürt·Elitra | 100.0% | 25 | `2026_10` (268); `2026_06` (248); `2026_04` (240); `2025_12` (216); `2026_01` (215); `2026_07` (214); `2026_08` (209); `2026_02` (197) |
    | Ürt·Zelmira | 100.0% | 2 | `2024_02` (2); `2024_03` (1) |
    | Ürt·Brango | 100.0% | 28 | `2025_12` (75); `2026_09` (74); `2026_08` (66); `2026_06` (62); `2026_04` (61); `2026_03` (61); `2026_07` (57); `2026_01` (57) |

??? abstract "URTGRUBU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 8 | `Trendyol Express Mar` (3641); `hepsiJET` (1197); `Aras Kargo Marketpla` (99); `Hepsijet` (43); `Aras Kargo` (8); `YK` (6); `Yurtiçi Kargo` (5); `hepsiJET XL` (1) |
    | eTic·Adım | 95.0% | 9 | `PTT Kargo Marketplac` (2293); `Sürat Kargo Marketpl` (1423); `Horoz Kargo Marketpl` (580); `Sürat Kargo` (345); `Horoz Lojistik` (76); `Yurtiçi Kargo Market` (4); `CEVA Marketplace` (4); `Sürat` (2) |
    | eTic·DBMob | 100.0% | 8 | `Trendyol Express Mar` (3013); `hepsiJET` (1371); `Yurtiçi Kargo` (256); `Aras Kargo Marketpla` (152); `Yurtiçi Kargo Market` (133); `YK` (32); `ARAS` (25); `Aras Kargo` (15) |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.3% | 1 | `+` (1) |
    | eTic·DBMob | 0.0% | 1 | `+` (1) |
    | Ürt·Elitra | 84.7% | 1 | `+` (2105) |
    | Ürt·Brango | 86.2% | 1 | `+` (943) |

??? abstract "DURUMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `SP_Karsilandi` (4928); `SP_IptalEdildi` (55); `SP_Bekliyor` (17) |
    | Sip·V1 | 100.0% | 2 | `SP_OnayBekliyor` (11); `SP_Karsilandi` (5) |
    | Mezb·V3 | 100.0% | 1 | `SP_Bekliyor` (2) |
    | Topt·V8 | 100.0% | 2 | `SP_Bekliyor` (322); `SP_Onaylandi` (1) |
    | eTic·Adım | 100.0% | 4 | `SP_Karsilandi` (4744); `SP_IptalEdildi` (253); `SP_Bekliyor` (2); `SP_Tamamlandi` (1) |
    | eTic·DBMob | 100.0% | 3 | `SP_Karsilandi` (4882); `SP_IptalEdildi` (104); `SP_Tamamlandi` (14) |
    | Ürt·Elitra | 100.0% | 6 | `SP_Karsilandi` (1827); `SP_Tamamlandi` (345); `SP_Onaylandi` (250); `SP_Bekliyor` (60); `SP_OnayBekliyor` (1); `SP_IptalEdildi` (1) |
    | Ürt·Zelmira | 100.0% | 1 | `SP_Bekliyor` (3) |
    | Ürt·Brango | 100.0% | 5 | `SP_Karsilandi` (478); `SP_Bekliyor` (324); `SP_Onaylandi` (286); `SP_IptalEdildi` (5); `SP_Hazir` (1) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Kdv_Dahil` (5000) |
    | Sip·V1 | 100.0% | 1 | `Kdv_Haric` (16) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (2) |
    | Topt·V8 | 100.0% | 1 | `Kdv_Haric` (323) |
    | eTic·Adım | 100.0% | 1 | `Kdv_Dahil` (5000) |
    | eTic·DBMob | 100.0% | 1 | `Kdv_Dahil` (5000) |
    | Ürt·Elitra | 100.0% | 2 | `Kdv_Haric` (2251); `Kdv_Dahil` (233) |
    | Ürt·Zelmira | 100.0% | 1 | `Kdv_Dahil` (3) |
    | Ürt·Brango | 100.0% | 2 | `Kdv_Haric` (1046); `Kdv_Dahil` (48) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | min `41997` · max `42300` |
    | Sip·V1 | 18.8% | 1 | min `267` · max `267` |
    | Topt·V8 | 0.3% | 1 | min `10` · max `10` |
    | eTic·Adım | 100.0% | 7 | min `147` · max `206` |
    | eTic·DBMob | 100.0% | 4 | min `201` · max `232` |

??? abstract "OzelKod3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.9% | 1 | min `42251` · max `42251` |
    | eTic·Adım | 0.1% | 0 | min `160` · max `160` |

??? abstract "ToplamMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 12 | `1` (4209); `2` (576); `3` (122); `4` (49); `5` (21); `6` (14); `10` (2); `7` (2) |
    | Sip·V1 | 100.0% | 4 | `1` (11); `2` (3); `4` (1); `3` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 100.0% | 158 | `2` (18); `1` (17); `5000` (14); `3` (12); `5` (12); `4` (11); `6000` (10); `10000` (9) |
    | eTic·Adım | 100.0% | 20 | `1` (4591); `2` (325); `3` (32); `4` (21); `5` (7); `6` (4); `14` (3); `12` (2) |
    | eTic·DBMob | 100.0% | 25 | `1` (3879); `2` (599); `3` (152); `10` (92); `4` (90); `5` (63); `6` (34); `7` (24) |
    | Ürt·Elitra | 100.0% | 246 | `1` (856); `2` (366); `3` (194); `4` (122); `50` (82); `5` (76); `6` (55); `100` (52) |
    | Ürt·Zelmira | 100.0% | 3 | `113` (1); `128` (1); `18` (1) |
    | Ürt·Brango | 99.3% | 286 | `1` (79); `160` (71); `100` (45); `2` (36); `10` (25); `4` (21); `5` (21); `20` (19) |

??? abstract "ToplamReferansMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 12 | `1` (4209); `2` (576); `3` (122); `4` (49); `5` (21); `6` (14); `10` (2); `7` (2) |
    | Sip·V1 | 100.0% | 4 | `1` (11); `2` (3); `4` (1); `3` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 97.8% | 156 | `2` (18); `1` (17); `5000` (13); `3` (12); `5` (12); `4` (11); `10000` (9); `6000` (8) |
    | eTic·Adım | 99.0% | 20 | `1` (4542); `2` (321); `3` (32); `4` (21); `5` (7); `6` (4); `14` (3); `12` (2) |
    | eTic·DBMob | 100.0% | 25 | `1` (3879); `2` (599); `3` (152); `10` (92); `4` (90); `5` (63); `6` (34); `7` (24) |
    | Ürt·Elitra | 100.0% | 246 | `1` (856); `2` (366); `3` (194); `4` (122); `50` (82); `5` (76); `6` (55); `100` (52) |
    | Ürt·Zelmira | 100.0% | 3 | `113` (1); `128` (1); `18` (1) |
    | Ürt·Brango | 99.3% | 286 | `1` (79); `160` (71); `100` (45); `2` (36); `10` (25); `4` (21); `5` (21); `20` (19) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `2` (5000) |
    | Sip·V1 | 100.0% | 2 | `2` (13); `1` (3) |
    | Mezb·V3 | 100.0% | 1 | `2` (2) |
    | Topt·V8 | 100.0% | 2 | `2` (300); `1` (23) |
    | eTic·Adım | 100.0% | 1 | `2` (5000) |
    | eTic·DBMob | 100.0% | 1 | `2` (5000) |
    | Ürt·Elitra | 100.0% | 2 | `2` (1796); `1` (688) |
    | Ürt·Zelmira | 100.0% | 1 | `2` (3) |
    | Ürt·Brango | 100.0% | 2 | `2` (1091); `1` (3) |

??? abstract "FaturaAdres_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 5000 | min `0` · max `1218261` |
    | eTic·Adım | 98.8% | 4939 | min `14046` · max `308253` |
    | eTic·DBMob | 100.0% | 5000 | min `215567` · max `274381` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (16) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 100.0% | 1 | `1` (323) |
    | eTic·Adım | 99.9% | 2 | `1` (4947); `2` (50) |
    | eTic·DBMob | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `1` (2484) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (3) |
    | Ürt·Brango | 100.0% | 1 | `1` (1094) |

??? abstract "TeklifDurumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 51.7% | 1 | `1` (167) |

??? abstract "TeslimGun"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `1` · max `1` |
    | eTic·Adım | 0.2% | 0 | min `1` · max `17` |
    | eTic·DBMob | 0.4% | 2 | `1` (2); `2` (1) |
    | Ürt·Elitra | 99.4% | 42 | `30` (896); `35` (473); `5` (465); `3` (162); `20` (95); `25` (93); `10` (82); `15` (36) |
    | Ürt·Brango | 95.8% | 31 | `31` (512); `30` (406); `28` (53); `15` (9); `10` (9); `7` (8); `25` (7); `21` (7) |

??? abstract "Sube_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | min `4` · max `17` |
    | eTic·Adım | 97.3% | 5 | min `2` · max `6` |
    | eTic·DBMob | 100.0% | 4 | min `1` · max `6` |

??? abstract "Tevk_Payi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `2` (5000) |
    | Topt·V8 | 2.5% | 1 | `2` (8) |
    | eTic·Adım | 97.3% | 1 | `2` (4873) |
    | eTic·DBMob | 100.0% | 1 | `2` (5000) |

??? abstract "Tevk_Paydasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `3` (5000) |
    | Topt·V8 | 2.5% | 1 | `3` (8) |
    | eTic·Adım | 97.3% | 1 | `3` (4873) |
    | eTic·DBMob | 100.0% | 1 | `3` (5000) |

??? abstract "ARATOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1341 | `158.17` (673); `158.55` (312); `441.66` (134); `318.17` (115); `363.44` (81); `141.66` (65); `1224.99` (59); `109.93` (57) |
    | Sip·V1 | 81.2% | 8 | `3155` (5); `6310` (2); `1800` (1); `100` (1); `5987` (1); `1` (1); `11838` (1); `8750` (1) |
    | Topt·V8 | 97.2% | 306 | `270000` (3); `56000` (2); `33750` (2); `26.93` (2); `12856` (2); `4140` (2); `1207500` (2); `12940.65` (1) |
    | eTic·Adım | 100.0% | 1658 | `1086.35` (191); `4543.64` (63); `1080` (61); `980.9` (51); `907.27` (50); `1028.17` (50); `1040.25` (47); `4407.27` (40) |
    | eTic·DBMob | 100.0% | 2228 | `74.25` (116); `82.5` (88); `74.17` (81); `70.13` (72); `63.04` (71); `51.46` (49); `38.87` (45); `34.41` (44) |
    | Ürt·Elitra | 93.0% | 1637 | `59245` (38); `55250` (18); `56610` (15); `42925` (14); `55080` (13); `53760` (13); `52000` (13); `57120` (11) |
    | Ürt·Zelmira | 33.3% | 1 | `350225.01` (1) |
    | Ürt·Brango | 79.3% | 714 | `45000` (8); `150000` (7); `840000` (7); `36000` (5); `110000` (5); `784000` (5); `75000` (4); `21000` (4) |

??? abstract "Borc"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1235 | `173.99` (673); `174.4` (312); `349.99` (150); `529.99` (134); `436.13` (82); `169.99` (65); `1224.99` (60); `299.99` (58) |
    | Sip·V1 | 81.2% | 8 | `3470.5` (5); `6941` (2); `1980` (1); `100` (1); `6585.7` (1); `1.01` (1); `13021.8` (1); `9625` (1) |
    | Topt·V8 | 91.0% | 289 | `67200` (2); `40500` (2); `12856` (2); `318600` (2); `4885.2` (2); `12940.65` (1); `27302.4` (1); `13107.6` (1) |
    | eTic·Adım | 100.0% | 1661 | `1194.99` (191); `4998` (63); `1188` (61); `1078.99` (51); `998` (50); `1130.99` (50); `1144.28` (47); `4848` (40) |
    | eTic·DBMob | 100.0% | 2233 | `89.1` (116); `99` (88); `89` (81); `84.15` (73); `75.65` (71); `61.75` (49); `46.64` (45); `41.29` (44) |
    | Ürt·Elitra | 71.3% | 1237 | `59245` (38); `55250` (18); `56610` (15); `42925` (14); `55080` (13); `53760` (13); `52000` (13); `57120` (11) |
    | Ürt·Zelmira | 33.3% | 1 | `386547.51` (1) |
    | Ürt·Brango | 79.3% | 715 | `54000` (8); `180000` (7); `1008000` (7); `43200` (5); `132000` (5); `940800` (5); `90000` (4); `42000` (4) |

??? abstract "Alacak"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 6.2% | 19 | `1424850` (2); `2160000` (1); `1337094` (1); `1110720` (1); `595782` (1); `447928` (1); `227409.6` (1); `111711.19` (1) |
    | Ürt·Elitra | 21.7% | 430 | `262.5` (9); `302.5` (9); `525` (8); `18000` (6); `242` (6); `261.25` (6); `374` (5); `27360` (4) |
    | Ürt·Brango | 0.1% | 1 | `6336000` (1) |

??? abstract "Rota"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `3` (16) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 47.4% | 1 | min `1` · max `1` |
    | eTic·Adım | 98.8% | 1 | min `1` · max `1` |
    | eTic·DBMob | 95.8% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 27.7% | 1 | min `1` · max `1` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |

??? abstract "Siparis_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | `41685a9e-eeba-40d6-a407-c5820e4586db` (1); `370206d7-e813-4bab-bfd4-41cdc7c71bb1` (1); `[10 haneli numara]b4-4be7-92c8-481ddbf0a0ee` (1); `3ee1bae8-ecdc-4405-8aa0-[9 hane]d69` (1); `4ba03db7-9f68-4771-8609-be3ef04199cc` (1); `15316fd1-1444-4ea0-8d69-0d1f604dfd2b` (1); `9b5a143a-3295-44f0-b9f2-54185ec27278` (1); `1a2cbcd8-6bbc-4531-8f2c-edf3b75d91cc` (1) |
    | Sip·V1 | 100.0% | 16 | `AE74CDFB-F24C-4276-9F39-E1EA7F28C9D7` (1); `[8 hane]-0A9E-40B8-9C6C-940A9ED136F1` (1); `2F5D944A-942A-4DD9-BEA3-724CDE3ADA53` (1); `9771B803-1D62-4726-9765-D69F9D6AE2B6` (1); `050048F1-E924-40CB-83F6-66CF376F6800` (1); `78AEDEC8-AFB1-42BA-B515-BD6FFD537E51` (1); `727B5374-F8FF-4D2A-BD21-2798F7C68121` (1); `C[7 hane]-DB41-457C-B7C9-E15C4B10A500` (1) |
    | Mezb·V3 | 100.0% | 2 | `3325ac37-1337-46c7-81be-3be0e6e916b9` (1); `c3e3337f-32e1-4e20-b88e-4c0b6f54f47c` (1) |
    | Topt·V8 | 100.0% | 323 | `4BCE1CF5-5A66-4FDB-A113-8F433D64B80D` (1); `[8 hane]-304c-4a57-a776-8af79b44a24d` (1); `D8168C5D-BE44-4479-9459-5355CB3E727E` (1); `6F05DF94-D1A6-42CA-B97A-13A[9 hane]` (1); `D6D6A82C-C4BF-4E60-9AE4-9208B396AE1C` (1); `62A8E701-3C68-45FE-AA85-95C981AADE27` (1); `E7671FA9-1871-46B9-8167-5EEBFB70CDAD` (1); `C2FD1CFC-BDBE-4805-8139-A89C1C9D48E4` (1) |
    | eTic·Adım | 100.0% | 5000 | `2e2475bd-e4f0-48f9-8632-07ba57e670f6` (1); `7d059569-d4bf-43cb-ab12-4f56fd94fd70` (1); `6f883830-67dd-434b-8f0a-[10 hane]d6` (1); `975543fe-9e41-4bff-a858-612d348d7d68` (1); `a[7 hane]-b88f-448b-a452-bc85be156d28` (1); `9e61442a-e42d-42c2-8ee0-927755df1e59` (1); `ae6b2d2d-059e-4fe8-bf15-d359279c5e6d` (1); `757f7a2a-2870-4ea6-b97f-637d47f053a2` (1) |
    | eTic·DBMob | 95.8% | 5000 | `[8 hane]-6107-4621-93f7-206b15fda566` (1); `0d5fd9be-5a1d-446a-89df-2f3d99ba9de2` (1); `4b2c9045-0a9e-4cce-92b1-c2cda89af6ef` (1); `8dd79ca0-0507-4def-84e0-37384d89c86d` (1); `9f103b1e-8783-4059-b314-3afc299b6e37` (1); `c20c9ce6-6ebb-49cf-acb4-62bf768c0547` (1); `c[7 hane]-dd32-4579-b348-692729a23404` (1); `b98e7401-2757-468e-85f0-[7 hane]fc967` (1) |
    | Ürt·Elitra | 100.0% | 2484 | `287ee634-7acc-4cd0-850b-f872f8faf7ee` (1); `8ad1a46c-a9ca-4586-93ec-028ec0f68b79` (1); `bb30bfff-3f24-4cfc-b233-fe9c4f5c4bb0` (1); `daa9996b-a91f-4e7e-8e9f-10a28d987fda` (1); `5ce383ce-4172-435b-b1df-80b191f7b436` (1); `53c9d0a2-6f87-4bcc-9a9d-6dfb86335a73` (1); `3981b7e8-b99a-425e-abb1-66b288d1ede6` (1); `[8 hane]-d088-4c77-8201-e0b9f1e6f55b` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `EC93309C-7998-4451-BF92-9DDE8BFD3950` (1); `B3E6512A-355E-4F71-89AA-D14B9CAD8B78` (1); `3FD0996B-26E8-4E03-9154-B8587F50A4A4` (1) |
    | Ürt·Brango | 100.0% | 1094 | `1f5a80cd-ae72-436f-8312-aa8d4c6fed54` (1); `2025ea45-a845-48e9-ab47-326d8cdd9b41` (1); `27bb22d3-4bb1-48fc-be42-1c[7 hane]e6a` (1); `df3c03d1-068f-4390-8f3e-d[10 hane]e` (1); `29ada143-9013-41f3-b274-6ab346dd3076` (1); `1d8451fc-0c14-417d-ac0d-3dc1d336adef` (1); `79a98629-366b-4a2c-8956-0cd49033d0d7` (1); `79d0cc96-ed93-40ba-baf4-b3baeb3709c2` (1) |

??? abstract "SiparisDT_Sayisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.7% | 3 | `1` (81); `2` (17); `3` (2) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 4.6% | 7 | `2` (4); `4` (3); `1` (2); `5` (2); `6` (2); `3` (1); `7` (1) |
    | eTic·Adım | 2.0% | 10 | `1` (33); `2` (14); `3` (9); `4` (7); `6` (3); `5` (3); `8` (2); `12` (1) |
    | eTic·DBMob | 1.1% | 1 | `1` (41) |
    | Ürt·Elitra | 89.2% | 35 | `1` (1098); `2` (427); `3` (208); `4` (167); `5` (87); `6` (59); `7` (37); `8` (18) |
    | Ürt·Brango | 56.1% | 16 | `1` (244); `2` (116); `3` (63); `4` (62); `5` (39); `6` (28); `8` (18); `7` (13) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 57.486 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:40 |
| Sip·V1 | siparis | 16 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 2 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 323 | 2026-10-13 12:32:48 |
| eTic·Adım | eticaret | 17.322 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 20.094 | 2026-08-24 14:52:26 |
| Ürt·Elitra | uretim | 2.484 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | 3 | 2026-03-30 09:30:36 |
| Ürt·Brango | uretim | 1.094 | 2026-11-11 10:37:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SIPARIS.md`</small>
