# __URETIM

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Üretim emri (iş emri) başlığı: hangi reçeteyle hangi mamulden ne kadar üretilecek, ne kadarı gerçekleşti, hangi sipariş satırı için, hangi aşamada. Çekirdek URETIM tablosu hiçbir müşteride kullanılmıyor; üretim tamamen bu tabloyla yürüyor. Elitra 33.866, Brango 1.477, adım 160; mezbahada (V3) 'ParçaBağımsız' kesim emirleri.

## Açıklama

## Yaşam döngüsü

```mermaid
flowchart LR
  S[SIPARISDT] -->|sipariş satırına özel reçete kopyası| R[__URETIMRCT]
  R --> U[__URETIM<br>iş emri]
  U --> D[__URETIMDT<br>hammadde satırları]
  U --> A[__ASAMAURT<br>emrin aşamaları]
  A -->|aşama ilerlet: GeraPOSWeb / masaüstü| P[__UretimGirisCikisYap]
  P --> G[STOKFISI ST_UretimGiris<br>mamul girişi]
  P --> C[STOKFISI ST_UretimCikis<br>hammadde çıkışı]
  P --> H[__URETIMASAMA<br>aşama hareketi]
  P -->|GERCEKLESENURT| U
  U -->|tamamlandı| B[__URETIMBITTI]
```

Ayrıntı: [Üretim akışı](../../../akislar/uretim.md).

## Bilinen sorunlar

1. `__TGR_Uretim_InsteadOf_Delete` tek satır varsayıyor. Silinen emrin aşama hareketlerini (`__URETIMASAMA`) ve bitti kayıtlarını silmiyor: Elitra'da 183, Brango'da 24 yetim aşama hareketi var.
2. `__URETIM_INSERT/UPDATE` sevkiyat türünü `SELECT TOP 1 … FROM __SECENEKLER` ile, sırasız okuyor. Sonuç rastgele bir kullanıcının ayarı olabiliyor.
3. Elitra'nın 2026 veritabanında 2023'ten kalma emirler de var (en eski URETIMTARIHI 2023-08-02): açık emirler yıl devriyle taşınıyor gibi.

## Açık sorular

- adım'daki PARTINO '31-12-2056' ve OZELKOD 'E375' neyi kodluyor?
- Brango'da 1.477 emrin yalnız 6'sının stok fişi var: üretim stok girişi başka yoldan mı (fatura/irsaliye) yapılıyor? [veri karşılaştırması]

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Uretim_ID` 🔑 identity | int |  | Birincil anahtar. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `PARTINO` | varchar(20) | ✓ | Parti/iş emri no. STOKFISIDT.OZELKOD2 ve LOKASYON'a taşınır.<br>**uretim:** Elitra: '10-5' (hafta-sıra; __TOPLUURETIM ve __URETIMPLANLAMA ile aynı parti); Brango: haftalık parti ('27-HAFTA').<br>**mezbaha:** 'ddMMyy-n' (GeraPOSWeb ParcaBagimsiz, günün sıra no'su); stok fişi lokasyonu 'PB-&lt;PARTINO&gt;-…'.<br>**eticaret:** adım: '31-12-2056' biçimi (bilinmiyor). |  |  | **100.0** |  | **100.0** | **100.0** | **98.8** |  | **100.0** | – | **100.0** |
| 3 | `PlanTarihi` | datetime | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 3 | `URETIMTARIHI` | datetime | ✓ | Üretim (emir) tarihi; stok fişi satırlarının ISLEMTARIHI olur. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 4 | `PlanNo` | varchar(50) | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 4 | `ACIKLAMA` | varchar(250) | ✓ | Açıklama. |  |  | · |  | · | · | · |  | 3.6 | – | 16.1 |
| 5 | `OZELKOD` | varchar(20) | ✓ | Sipariş bağlantısı: '&lt;SiparisDT_ID&gt;.&lt;SATIR&gt;' ('93199.0-0001'). SATIR '1…' ile başlıyorsa takım (SIPARISTAKIMDT) satırı. __UretimGirisCikisYap bu metni ayrıştırıp stok fişine SiparisDT_FID/SiparisTakimDT_FID yazar.<br>**eticaret:** adım: 'E375' gibi kodlar (fason işlerinde 'E…' önekiyle ayrı yol).<br>**mezbaha:** 'ParcaBagimsiz'. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 6 | `StokKart_FID` | int | ✓ | Üretilecek mamul (STOKKART). Mezbaha parça bağımsız emirde boş.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | · |  | · | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 7 | `MAMULADI` | varchar(100) | ✓ | Mamul adı (kopya). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 8 | `URETIMMIKTARI` | decimal(18,6) | ✓ | Planlanan üretim miktarı. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 9 | `BIRIMFIYATI` | decimal(18,6) | ✓ | Mamul birim maliyeti/fiyatı; giriş satırına yazılır. |  |  | **100.0** |  | **100.0** | **100.0** | 48.1 |  | **98.9** | – | **89.0** |
| 10 | `TOPLAM` | decimal(18,6) | ✓ | KDV'siz toplam olarak adlandırılmış ama planlanan maliyetle tutmuyor (Brango 1.143 / 1.477, Elitra 33.447 / 33.857 emirde farklı). Planlanan maliyet = BIRIMFIYATI × URETIMMIKTARI = Σ __URETIMDT.TOPLAMFIYATI (docs/api/uretim.md). |  |  | · |  | · | **100.0** | 48.1 |  | **98.9** | – | **89.0** |
| 11 | `MASRAF` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 12 | `KDV` | decimal(18,6) | ✓ | KDV tutarı. |  |  | · |  | · | **100.0** | 48.1 |  | **98.8** | – | **81.9** |
| 13 | `NETTUTAR` | decimal(18,6) | ✓ | KDV dahil toplam. |  |  | · |  | · | **100.0** | 48.1 |  | **98.9** | – | **89.0** |
| 14 | `KDVDAHIL` | varchar(5) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 15 | `Depolar_FID` | smallint | ✓ | Üretim deposu (giriş ve çıkış aynı depo).<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 16 | `TOPLAMMIKTAR` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | **100.0** |  | · | – | · |
| 17 | `REFCARPAN` | decimal(18,6) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 18 | `SiparisDT_FID` | int | ✓ | Sipariş satırı. Elitra'da 33.866 emrin 33.864'ü, Brango'da hepsi siparişe bağlı.<br>→ [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  | · |  | · | **100.0** | · |  | **100.0** | – | **100.0** |
| 19 | `Siparis_FID` | int | ✓ | Sipariş başlığı.<br>→ [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  | · |  | · | **100.0** | · |  | **100.0** | – | **100.0** |
| 20 | `MAMULBARKODU` | varchar(30) | ✓ | Mamul barkodu; Brango'da serbest metin ('PANİKBAR', 'KİLİTLİ'). |  |  | · |  | · | · | · |  | · | – | 16.9 |
| 21 | `MAMULKODU` | varchar(30) | ✓ | Mamul stok kodu (kopya). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 22 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 23 | `CARPANFIRESI` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 24 | `URETIMREFERANSI` | decimal(18,6) | ✓ | Üretim referans miktarı (veride URETIMMIKTARI ile aynı). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 25 | `BIRIMI` | varchar(10) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 26 | `RCTKODU` | varchar(30) | ✓ | Reçete kodu (kopya). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 27 | `RCTADI` | varchar(100) / varchar(50) | ✓ | Reçete adı (kopya). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 28 | `SONASAMA` | smallint | ✓ | Son aşama sırası. |  |  | · |  | · | **100.0** | 29.4 |  | **100.0** | – | **100.0** |
| 29 | `BIRIMFIRE` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 30 | `FIREYUVARLA` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 31 | `EN` | decimal(18,6) | ✓ | Ölçü 1 (Brango: kapı/kanat eni, cm). |  |  | · |  | · | · | · |  | · | – | **100.0** |
| 32 | `BOY` | decimal(18,6) | ✓ | Ölçü 2 (Brango boyu). |  |  | · |  | · | · | · |  | · | – | **100.0** |
| 33 | `YUKSEKLIK` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.4** |
| 34 | `AGIRLIK` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.4** |
| 35 | `SECIM` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 36 | `HESAPADI` | varchar(75) | ✓ | Sipariş carisinin adı (kopya, maskeli). |  |  | · |  | · | **100.0** | · |  | **100.0** | – | **100.0** |
| 37 | `SIPARISNO` | varchar(20) | ✓ | Sipariş no ('ELT-013-00/01022'). |  |  | · |  | · | **100.0** | · |  | **100.0** | – | **100.0** |
| 38 | `ISLEMKODU` | varchar(25) | ✓ | İşlem kodu değil, serbest etiket.<br>**uretim:** Elitra: siparişin türü ('TEŞHİR', 'MAĞAZA', 'STOK'); Brango: müşteri/proje adı (kişisel/ticari ad, örnek verilmez). |  |  | · |  | · | · | · |  | **73.4** | – | **64.3** |
| 39 | `GRUBU` | varchar(20) | ✓ | Mamul grubu ('KANEPE', 'KÖŞE TAKIMI', '01-KANAT'). |  |  | · |  | · | · | **96.2** |  | **97.3** | – | **100.0** |
| 40 | `TESLIMTARIHI` | datetime | ✓ | Teslim tarihi (Elitra %99). |  |  | · |  | · | · | · |  | **99.5** | – | · |
| 41 | `SevkAdres_FID` | int | ✓ | Sevk adresi (Brango).<br>→ [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_ |  |  | · |  | · | · | · |  | · | – | 26.3 |
| 42 | `N_MAMUL` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 43 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 44 | `ONAY` | varchar(1) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 45 | `KdvDurumKodu` | varchar(20) | ✓ | 'Kdv_Haric' / 'Kdv_Dahil'. |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 46 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  | · |  | · | · | · |  | 18.0 | – | **100.0** |
| 47 | `RCTCARPANI` | decimal(18,6) | ✓ | Reçete çarpanı (yalnız adım). |  |  | · |  | · | · | **100.0** |  | · | – | · |
| 48 | `ONGORULENURT` | decimal(18,6) | ✓ | Öngörülen üretim (veride URETIMMIKTARI ile aynı). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 49 | `URETIMFARKI` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 50 | `RCTMIKTARI` | decimal(18,6) | ✓ | Reçetenin ürettiği miktar (veride 1). |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 51 | `ASAMADURUMU` | varchar(30) | ✓ | Son durum: 'GCFIS' (giriş-çıkış fişi yazıldı) ya da son aşamanın adı ('ÜRETİM', 'KASA KAPLAMA'). |  |  | · |  | · | · | **94.4** |  | **96.3** | – | 0.5 |
| 52 | `UretimSureci_FID` | int | ✓ | → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_ |  |  | · |  | · | · | · |  | · | – | · |
| 53 | `GirisStokFisi_FID` | int | ✓ | Mamul girişi stok fişi (ST_UretimGiris); emir başına tek fiş, her bildirim yeni satır ekler.<br>→ [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  | **100.0** | · | **94.4** |  | **95.8** | – | 0.4 |
| 54 | `CikisStokFisi_FID` | int | ✓ | Hammadde çıkışı stok fişi (ST_UretimCikis); emir başına tek fiş.<br>→ [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  | **100.0** | · | **94.4** |  | **95.8** | – | 0.4 |
| 55 | `UretimBandi_FID` | int | ✓ | → [URETIMBANDI](../tablolar/URETIMBANDI.md) _(ad kuralından tahmin)_ |  |  | · |  | · | · | · |  | · | – | · |
| 56 | `DurumKodu` | varchar(25) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 57 | `GERCEKLESENURT` | decimal(18,6) | ✓ | Gerçekleşen üretim; __UretimGirisCikisYap her bildirimde, fason çekilişinde __FASONDTCEKILENINSERT artırır. URETIMMIKTARI'na ulaşınca __URETIM_INSERT/UPDATE aşamaları __URETIMBITTI'ye yazar. |  |  | **100.0** |  | **100.0** | · | **94.4** |  | **95.8** | – | 0.4 |
| 58 | `LotOlcusu` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 59 | `LotAdedi` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 60 | `Kalite` | varchar(30) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 61 | `BaslamaSaati` | time | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 61 | `DEGER1GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **100.0** |
| 62 | `BitisTarihi` | nchar(1) / nchar(10) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 62 | `DEGER2GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **100.0** |
| 63 | `BitisSaati` | time | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 63 | `DEGER3GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.4** |
| 64 | `OngorulenSure` | varchar(20) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 64 | `DEGER4GOSTER` | bit | ✓ |  |  |  | · |  | · | · | · |  | · | – | **64.4** |
| 65 | `UretimRct_FID` | int | ✓ | Kullanılan reçete (__URETIMRCT); -1 = reçetesiz (mezbaha parça bağımsız).<br>→ [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 65 | `DEGER1ISIM` | varchar(30) | ✓ | Ölçü alanlarının başlıkları (DEGER1-4ISIM); değerler EN, BOY, YUKSEKLIK, AGIRLIK kolonlarında.<br>**uretim:** Brango (çelik kapı): 'Kanat_En', 'Kasa_En', 'Kapı_En'; diğerlerinde varsayılan 'En/Boy/Kalınlık/Ağırlık'. |  |  | **100.0** |  | · | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 66 | `DEGER2ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | · | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 67 | `DEGER3ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | · | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 68 | `Talimatlar` | text | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 68 | `DEGER4ISIM` | varchar(30) | ✓ |  |  |  | **100.0** |  | · | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 69 | `Uretim_UUID` | varchar(36) | ✓ |  |  | – | · | – | · | · | · |  | · | – | · |
| 69 | `Sure` | decimal(18,6) | ✓ | Tahmini üretim süresi (Brango %14). |  |  | · |  | · | · | · |  | · | – | 14.0 |
| 70 | `YariMamulUretimDT_FID` | int | ✓ | → [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_ |  | – | · | – | · | · | · |  | · | – | · |
| 70 | `AsamaSira` | int | ✓ | Şu anki aşama sırası (Elitra). |  |  | · |  | · | · | · |  | **97.6** | – | 0.2 |
| 71 | `RezerveStokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_ |  | – | · | – | · | · | · |  | · | – | · |
| 72 | `BekleyenUretim` | decimal(19,6) | ✓ |  |  | – | – | – | · | · | · |  | · | – | · |
| 72 | `FASONMIKTARI` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 73 | `Miktar2` | decimal(18,6) | ✓ | İkinci miktar (Brango: örn. kanat sayısı); __UretimGirisCikisYap Miktar2/Miktar3 dolu gelirse ayrı giriş satırları yazar. |  |  | · |  | · | · | · |  | · | – | **85.6** |
| 74 | `Miktar3` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | **73.7** |
| 75 | `SiparisStokAdi` | varchar(200) | ✓ | Siparişteki ürün adı (takım/köşe takımı açıklaması). |  |  | · |  | · | **100.0** | · |  | 18.8 | – | 32.4 |
| 76 | `ARATOPLAM` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | 48.1 |  | · | – | · |
| 77 | `EKMALIYETYUZDE` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 78 | `EKMALIYET` | decimal(18,6) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 79 | `Vardiya_FID` | int | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |
| 80 | `ACIKLAMA2` | varchar(250) | ✓ |  |  |  | · |  | · | · | · |  | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `UretimSureci_FID` → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_
- `GirisStokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_
- `CikisStokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_
- `UretimBandi_FID` → [URETIMBANDI](../tablolar/URETIMBANDI.md) _(ad kuralından tahmin)_
- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `YariMamulUretimDT_FID` → [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_
- `RezerveStokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(ad kuralından tahmin)_
- `Vardiya_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIM"] -->|StokKart_FID| n1["STOKKART"]
    n0["__URETIM"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["__URETIM"] -->|SiparisDT_FID| n3["SIPARISDT"]
    n0["__URETIM"] -->|Siparis_FID| n4["SIPARIS"]
    n0["__URETIM"] -->|SevkAdres_FID| n5["ADRES"]
    n0["__URETIM"] -->|OzelKod_FID| n6["OZELLIST"]
    n0["__URETIM"] -->|UretimSureci_FID| n7["URETIMSURECI"]
    n0["__URETIM"] -->|GirisStokFisi_FID| n8["STOKFISI"]
    n0["__URETIM"] -->|CikisStokFisi_FID| n8["STOKFISI"]
    n0["__URETIM"] -->|UretimBandi_FID| n9["URETIMBANDI"]
    n0["__URETIM"] -->|UretimRct_FID| n10["URETIMRCT"]
    n0["__URETIM"] -->|YariMamulUretimDT_FID| n11["URETIMDT"]
    n0["__URETIM"] -->|RezerveStokFisi_FID| n8["STOKFISI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md) | DELETE | ✓ |
| [__URETIM_INSERT](../triggerlar/__URETIM_INSERT.md) | INSERT |  |
| [__URETIM_UPDATE](../triggerlar/__URETIM_UPDATE.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (12):** [__FASONDELETE](../triggerlar/__FASONDELETE.md), [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md), [__FaturaDTDelete](../prosedurler/__FaturaDTDelete.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__STOKFISI_DELETE](../triggerlar/__STOKFISI_DELETE.md), [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md), [__UretimDelete](../prosedurler/__UretimDelete.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimInsert](../prosedurler/__UretimInsert.md), [__UretimUpdate](../prosedurler/__UretimUpdate.md)

**Okuyanlar (11):** [__GeraPOSBagliUretimSil](../prosedurler/__GeraPOSBagliUretimSil.md), [__REZERVDURUMLARI](../viewler/__REZERVDURUMLARI.md), [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md), [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md), [__StokSil](../prosedurler/__StokSil.md), [__TABLOSEVKIYATBARKOD_INSERT](../triggerlar/__TABLOSEVKIYATBARKOD_INSERT.md), [__UretimDetayli](../fonksiyonlar/__UretimDetayli.md), [__UretimDetayliTumListe](../fonksiyonlar/__UretimDetayliTumListe.md), [__UretimGirisCikisYapAltUretimli](../prosedurler/__UretimGirisCikisYapAltUretimli.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md), [__UretimlereAitAsamaFiltreleri](../fonksiyonlar/__UretimlereAitAsamaFiltreleri.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIM__ID__ | CLUSTERED | ✓ | ✓ | Uretim_ID |  |
| IX___URETIM_OZELKOD2 | NONCLUSTERED |  |  | OZELKOD,Uretim_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Uretim_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `20` · max `20` |
    | Mezb·V3 | 100.0% | 4 | min `3048` · max `3051` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 160 | min `62` · max `375` |
    | Ürt·Elitra | 100.0% | 5000 | min `48029` · max `162202` |
    | Ürt·Brango | 100.0% | 1477 | min `1` · max `1513` |

??? abstract "PARTINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `271026-1` (1) |
    | Mezb·V3 | 100.0% | 4 | `091126-4` (1); `091126-3` (1); `091126-2` (1); `091126-1` (1) |
    | Topt·V8 | 100.0% | 1 | `00001` (1) |
    | eTic·Adım | 98.8% | 27 | `31-12-2056` (35); `31-12-2055` (24); `31-12-2048` (20); `31-12-2041` (17); `31-12-2053` (8); `31-12-2052` (8); `31-12-2040` (6); `31-12-2054` (5) |
    | Ürt·Elitra | 100.0% | 12 | `10-5` (768); `11-1` (672); `10-3` (598); `10-4` (581); `11-3` (570); `11-5` (537); `10-2` (390); `11-4` (382) |
    | Ürt·Brango | 100.0% | 22 | `25-HAFTA` (186); `38-HAFTA` (145); `27-HAFTA` (139); `36-HAFTA` (101); `34-HAFTA` (96); `37-HAFTA` (90); `39-HAFTA` (88); `33-HAFTA` (83) |

??? abstract "URETIMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `2026-10-27T00:00:00` · max `2026-10-27T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-11-09T00:00:00` · max `2026-11-09T00:00:00` |
    | Topt·V8 | 100.0% | 1 | min `2026-03-13T00:00:00` · max `2026-03-13T00:00:00` |
    | eTic·Adım | 100.0% | 17 | min `2025-11-06T00:00:00` · max `2026-08-22T00:00:00` |
    | Ürt·Elitra | 100.0% | 13 | min `2023-08-02T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 22 | min `2026-06-17T00:00:00` · max `2026-10-16T00:00:00` |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 3.6% | 75 | `26.05.2025 GÜNCELLENDİ` (8); `2024 ÜRÜN` (7); `DİKKAT PRADA AYAK 2 CM DAHA YÜKSEK OLACAK ÖNEMLİ!!!` (7); `AYAKLAR BODRUM CEVİZ AYAK OLACAK` (6); `KIRLENTLER UYGUN ŞEKİLDE KOMBİN YAPILACAK` (4); `DİKKAT! AYAKLAR PRADA RODOS CEVİZ OLACAK!!` (4); `DİKKAT FİTİLLİ KIRLENTİN FİTİLİ PRİME 12 KAHVE OLCAK` (3); `PAKETLEME, LOGO VE ALT ASTAR LOGOSUZ OLACAK!!` (3) |
    | Ürt·Brango | 16.1% | 119 | `ÇİFT KARTON VE ŞİLTE` (15); `KANAT VE YAVRU KANAT İÇERİSİNE TAM ARASACI..` (12); `ÇİFT KARTON` (11); `ÇİFT AÇMA KOL + ALÇIPAN VE TAŞ YÜNÜ + TAK TAK + BORU ÇEKME K…` (10); `AKSEUARLARI PAKETLEMDEN ÖNCE LÜTFEN BİZE SORUNUZ` (7); `ÇEKME KOLA * SOFT MOKKA* AHŞAP İTİLECEKTİR.... RAMPA SACI OL…` (6); `RAMPA SACI OLACAK..` (6); `TAM SAC - TAK TAK VAR` (6) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ParcaBagimsiz` (1) |
    | Mezb·V3 | 100.0% | 1 | `ParcaBagimsiz` (4) |
    | Topt·V8 | 100.0% | 1 | `5164.0-0001` (1) |
    | eTic·Adım | 100.0% | 160 | `E375` (1); `E374` (1); `E373` (1); `E372` (1); `E371` (1); `E370` (1); `E369` (1); `E368` (1) |
    | Ürt·Elitra | 100.0% | 935 | `93199.0-0001` (10); `93806.0-0004` (7); `93712.0-0010` (7); `93719.0-0002` (7); `94047.0-0002` (7); `94363.0-0003` (7); `93962.0-0006` (7); `93773.0-0004` (7) |
    | Ürt·Brango | 100.0% | 477 | `4974.0-0001` (6); `5149.0-0001` (5); `5577.0-0002` (4); `5389.0-0001` (4); `5666.0-0010` (4); `5420.0-0010` (4); `5421.0-0011` (4); `5422.0-0012` (4) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `4394` · max `4394` |
    | eTic·Adım | 100.0% | 99 | min `115` · max `1243` |
    | Ürt·Elitra | 100.0% | 656 | min `2364` · max `17085` |
    | Ürt·Brango | 100.0% | 41 | min `30` · max `13733` |

??? abstract "MAMULADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ParçaBağımsız` (1) |
    | Mezb·V3 | 100.0% | 1 | `ParçaBağımsız` (4) |
    | Topt·V8 | 100.0% | 1 | `YEŞİL BOBİN 180GR` (1) |
    | eTic·Adım | 100.0% | 99 | `MERDİVEN ÇİÇEKLİK - METAL SİYAH RAF CEVİZ PAKETLİ` (6); `VAZO ÇİÇEKLİK - METAL BEYAZ RAF CEVİZ PAKETLİ` (5); `VAZO ÇİÇEKLİK - METAL BEYAZ RAF BEYAZ PAKETLİ` (5); `LAZER RAF 5Lİ YAN SİYAH RAF CEVİZ PAKETLİ` (4); `KÜÇÜK ORTA SEHPA 50X70 CEVİZ PAKETLİ` (4); `DİKEY ÇİÇEKLİK 120 CM - METAL BEYAZ RAF CEVİZ PAKETLİ` (4); `KALPLİ VAZO ÇİÇEKLİK - METAL SİYAH RAF CEVİZ PAKETLİ` (4); `KALPLİ VAZO ÇİÇEKLİK - METAL BEYAZ RAF BEYAZ PAKETLİ` (4) |
    | Ürt·Elitra | 100.0% | 664 | `MABEL 3 LÜ HIRDAVAT` (81); `MABEL 3LÜ SÜNGER REÇETESİ` (68); `MABEL 3LÜ METAL REÇETESİ` (56); `MABEL 3LÜ İSKELET REÇETESİ` (56); `MABEL 3'LÜ KANEPE` (56); `LUCAS TEK KOLLU TEKLİ (K-90) HIRDAVAT REÇETESİ` (51); `LUCAS TEKLI KOLLU SÜNGER REÇETESİ` (50); `LUCAS TEKLI KOLLU İSKELET REÇETESİ` (50) |
    | Ürt·Brango | 100.0% | 41 | `KASA KÖRÜKLÜ AYARLI*` (226); `YANGIN KANAT BELGELİ*` (168); `YANGIN KAPISI TEK KANAT BELGELİ*` (167); `KANAT EKONOMİK*` (138); `KASA EKONOMİK*` (118); `ÇELİK KAPI TEK KANAT EKONOMİK*` (114); `ŞAFT KAPAĞI KASASI FİTİLLİ*` (51); `ŞAFT KANAT YALITIMLI*` (51) |

??? abstract "URETIMMIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (4) |
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | eTic·Adım | 100.0% | 28 | `300` (35); `1` (28); `2` (14); `100` (11); `3` (10); `200` (8); `10` (6); `5` (6) |
    | Ürt·Elitra | 100.0% | 12 | `1` (3204); `2` (1362); `4` (189); `3` (108); `6` (42); `8` (33); `16` (24); `10` (13) |
    | Ürt·Brango | 100.0% | 96 | `1` (196); `20` (114); `10` (105); `4` (84); `6` (82); `2` (68); `3` (60); `14` (54) |

??? abstract "BIRIMFIYATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (4) |
    | Topt·V8 | 100.0% | 1 | `35` (1) |
    | eTic·Adım | 48.1% | 48 | `1` (9); `61.6` (5); `19` (4); `44` (4); `23` (3); `5` (3); `5.28` (2); `1.32` (2) |
    | Ürt·Elitra | 98.9% | 1305 | `2152.341576` (78); `62.99991` (67); `324.922185` (66); `1056.454736` (66); `104.624865` (62); `867.661057` (50); `342.907363` (50); `1123.2` (49) |
    | Ürt·Brango | 89.0% | 432 | `1.56` (69); `1.9638` (63); `38.3704` (49); `31.319094` (48); `435` (45); `290` (40); `30.915294` (35); `27` (33) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `140000` (1) |
    | eTic·Adım | 48.1% | 63 | `4` (3); `3` (3); `1584` (2); `396` (2); `3366` (2); `431.2` (2); `46` (2); `57` (2) |
    | Ürt·Elitra | 98.9% | 1728 | `83.699892` (51); `1721.87326` (47); `50.399928` (45); `694.128845` (44); `302.37469` (44); `440` (36); `259.937748` (35); `874.460588` (35) |
    | Ürt·Brango | 89.0% | 946 | `613.9264` (18); `1.248` (16); `1.57104` (10); `170.0352` (9); `122.78528` (9); `633.6` (9); `306.9632` (7); `30.603294` (7) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `35000` (1) |
    | eTic·Adım | 48.1% | 63 | `0.4` (3); `0.3` (3); `316.8` (2); `79.2` (2); `673.2` (2); `43.12` (2); `4.6` (2); `5.7` (2) |
    | Ürt·Elitra | 98.8% | 1735 | `20.924973` (51); `430.468315` (47); `12.599982` (45); `173.532211` (44); `40.532672` (44); `88` (36); `64.984437` (35); `181.994147` (35) |
    | Ürt·Brango | 81.9% | 751 | `0.312` (24); `0.39276` (20); `153.4816` (18); `42.5088` (9); `30.69632` (9); `158.4` (9); `0.78552` (8); `455.013` (8) |

??? abstract "NETTUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `175000` (1) |
    | eTic·Adım | 48.1% | 63 | `4.4` (3); `3.3` (3); `1900.8` (2); `475.2` (2); `4039.2` (2); `474.32` (2); `50.6` (2); `62.7` (2) |
    | Ürt·Elitra | 98.9% | 1744 | `104.624865` (51); `2152.341576` (47); `62.99991` (45); `867.661057` (44); `342.907363` (44); `528` (36); `324.922185` (35); `1056.454736` (35) |
    | Ürt·Brango | 89.0% | 896 | `767.408` (18); `1.56` (16); `1.9638` (10); `212.544` (9); `153.4816` (9); `792` (9); `435` (8); `383.704` (7) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Brango | 100.0% | 2 | min `2` · max `3` |

??? abstract "TOPLAMMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 119 | `10.2` (7); `30.6` (4); `40` (3); `10` (3); `2400` (2); `25230` (2); `12030` (2); `10230` (2) |
    | Ürt·Elitra | 0.0% | 0 | min `0` · max `3852.9` |

??? abstract "REFCARPAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (4) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (160) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Brango | 100.0% | 1 | `1` (1477) |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `5164` · max `5164` |
    | Ürt·Elitra | 100.0% | 503 | min `80379` · max `94664` |
    | Ürt·Brango | 100.0% | 477 | min `4635` · max `5825` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `4333` · max `4333` |
    | Ürt·Elitra | 100.0% | 234 | min `46169` · max `52406` |
    | Ürt·Brango | 100.0% | 151 | min `1444` · max `1826` |

??? abstract "MAMULBARKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 16.9% | 88 | `KİLİTLİ` (51); `PANİKBAR+KOL` (47); `PANİKBAR` (12); `BRG-1713` (7); `BRG-1701` (6); `MENFEZLİ+KİLİTLİ` (6); `BRG-3193` (5); `PANİKBAR+KİLİTLİ` (5) |

??? abstract "MAMULKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `PB` (1) |
    | Mezb·V3 | 100.0% | 1 | `PB` (4) |
    | Topt·V8 | 100.0% | 1 | `TRK7525` (1) |
    | eTic·Adım | 100.0% | 99 | `153.22.024` (6); `153.22.031` (5); `153.22.030` (5); `153.03.118` (4); `153.24.016` (4); `153.22.002` (4); `153.22.014` (4); `153.22.013` (4) |
    | Ürt·Elitra | 100.0% | 656 | `S-006494` (81); `S-006275` (68); `S-006277` (56); `S-006274` (56); `S-006273` (56); `S-007511` (51); `S-007425` (50); `S-007424` (50) |
    | Ürt·Brango | 100.0% | 41 | `151.02.052` (226); `151.01.049` (168); `152.36.001` (167); `151.01.046` (138); `151.02.054` (118); `152.01.001` (114); `151.02.067` (51); `151.01.053` (51) |

??? abstract "URETIMREFERANSI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (4) |
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | eTic·Adım | 100.0% | 28 | `300` (35); `1` (28); `2` (14); `100` (11); `3` (10); `200` (8); `10` (6); `5` (6) |
    | Ürt·Elitra | 100.0% | 12 | `1` (3204); `2` (1362); `4` (189); `3` (108); `6` (42); `8` (33); `16` (24); `10` (13) |
    | Ürt·Brango | 100.0% | 96 | `1` (196); `20` (114); `10` (105); `4` (84); `6` (82); `2` (68); `3` (60); `14` (54) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Parça` (1) |
    | Mezb·V3 | 100.0% | 1 | `Parça` (4) |
    | Topt·V8 | 100.0% | 1 | `Kg` (1) |
    | eTic·Adım | 100.0% | 2 | `Adet` (142); `M2` (18) |
    | Ürt·Elitra | 100.0% | 2 | `ADET` (4985); `TAKIM` (15) |
    | Ürt·Brango | 100.0% | 2 | `Adet` (1472); `Metre` (5) |

??? abstract "RCTKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ReçeteYok` (1) |
    | Mezb·V3 | 100.0% | 1 | `ReçeteYok` (4) |
    | Topt·V8 | 100.0% | 1 | `00000` (1) |
    | eTic·Adım | 100.0% | 67 | `00074` (8); `00081` (7); `00080` (7); `00068` (5); `00073` (5); `00063` (5); `00062` (5); `00052` (5) |
    | Ürt·Elitra | 100.0% | 90 | `0081` (137); `0082` (131); `0083` (126); `0096` (124); `0038` (121); `0035` (112); `0098` (111); `0043` (107) |
    | Ürt·Brango | 100.0% | 39 | `00081` (226); `00097` (168); `00015` (167); `00073` (138); `00074` (118); `00075` (114); `00042` (55); `00023` (51) |

??? abstract "RCTADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ReçeteYok` (1) |
    | Mezb·V3 | 100.0% | 1 | `ReçeteYok` (4) |
    | Topt·V8 | 100.0% | 1 | `YEŞİL BOBİN 180GR` (1) |
    | eTic·Adım | 100.0% | 99 | `MERDİVEN ÇİÇEKLİK - METAL SİYAH RAF CEVİZ PAKETLİ` (6); `VAZO ÇİÇEKLİK - METAL BEYAZ RAF CEVİZ PAKETLİ` (5); `VAZO ÇİÇEKLİK - METAL BEYAZ RAF BEYAZ PAKETLİ` (5); `LAZER RAF 5Lİ YAN SİYAH RAF CEVİZ PAKETLİ` (4); `KÜÇÜK ORTA SEHPA 50X70 CEVİZ PAKETLİ` (4); `DİKEY ÇİÇEKLİK 120 CM - METAL BEYAZ RAF CEVİZ PAKE` (4); `KALPLİ VAZO ÇİÇEKLİK - METAL SİYAH RAF CEVİZ PAKET` (4); `KALPLİ VAZO ÇİÇEKLİK - METAL BEYAZ RAF BEYAZ PAKET` (4) |
    | Ürt·Elitra | 100.0% | 660 | `MABEL 3 LÜ HIRDAVAT` (81); `MABEL 3LÜ SÜNGER REÇETESİ` (68); `MABEL 3LÜ METAL REÇETESİ` (56); `MABEL 3LÜ İSKELET REÇETESİ` (56); `MABEL 3'LÜ KANEPE` (56); `LUCAS TEK KOLLU TEKLİ (K-90) HIRDAVAT REÇETESİ` (51); `LUCAS TEKLI KOLLU SÜNGER REÇETESİ` (50); `LUCAS TEKLI KOLLU İSKELET REÇETESİ` (50) |
    | Ürt·Brango | 100.0% | 44 | `KASA KÖRÜKLÜ AYARLI*` (226); `YANGIN KANAT BELGELİ*` (168); `YANGIN KAPISI TEK KANAT BELGELİ*` (167); `KANAT EKONOMİK*` (138); `KASA EKONOMİK*` (118); `ÇELİK KAPI TEK KANAT EKONOMİK*` (114); `ŞAFT KAPAĞI KASASI FİTİLLİ*` (44); `ŞAFT KANAT YALITIMLI*` (44) |

??? abstract "SONASAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 29.4% | 4 | `5` (35); `3` (6); `1` (5); `2` (1) |
    | Ürt·Elitra | 100.0% | 2 | `10` (4358); `11` (642) |
    | Ürt·Brango | 100.0% | 4 | `6` (496); `5` (475); `4` (471); `8` (35) |

??? abstract "EN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 120 | `90` (295); `89` (208); `88.5` (156); `87.5` (102); `95` (70); `93` (67); `93.5` (38); `91.5` (35) |

??? abstract "BOY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 83 | `200` (228); `199` (227); `196` (128); `205` (110); `197` (107); `210` (74); `202` (73); `203` (73) |

??? abstract "YUKSEKLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.4% | 27 | `25` (463); `10` (100); `20` (72); `30` (43); `32` (38); `27` (34); `35` (30); `24` (28) |

??? abstract "AGIRLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.4% | 9 | `9` (490); `8` (262); `1` (102); `5` (36); `8.5` (35); `7` (12); `10` (8); `12` (4) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `38*** NC*** 89***` (1) |
    | Ürt·Elitra | 100.0% | 113 | `EL*** EX***` (186); `BU*** DI*** Tİ*** LT***` (142); `Dİ*** WO***` (128); `HA*** İÇ*** VE*** DI***` (113); `SE*** DA*** TÜ*** MA***` (112); `Dİ*** İN*** TE*** MO***` (111); `KA*** MO***` (111); `RO*** CO***` (105) |
    | Ürt·Brango | 100.0% | 54 | `MR*** İT*** İH*** DI***` (388); `MU*** ÇE*** KA*** YE***` (117); `ÖZ*** ÇE*** KA*** SA***` (96); `GE*** &*** MA*** İN***` (60); `ŞU*** İN*** SA*** Tİ***` (58); `HA*** İN*** [A*** ŞA***` (54); `SU*** ÇE*** KA*** İN***` (54); `TU*** ST*** DO*** /***` (51) |

??? abstract "SIPARISNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `[16 hane]` (1) |
    | Ürt·Elitra | 100.0% | 234 | `ELT-013-00/01022` (186); `ELT-013-00/01047` (105); `ELT-013-00/00955` (90); `ELT-013-00/00980` (87); `ELT-013-00/01123` (71); `ELT-013-00/01078` (70); `ELT-013-00/01207` (60); `ELT-013-00/01144` (60) |
    | Ürt·Brango | 100.0% | 151 | `543` (63); `670` (48); `721` (31); `747` (31); `704` (31); `549` (30); `559` (30); `690` (29) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 73.4% | 161 | `TEŞHİR` (901); `MAĞAZA` (62); `STOCK` (61); `STOK` (45); `DOĞAN GÖL` (34); `ALİŞAN HANAS` (33); `ZEYNEP ŞAHİN` (30); `NECMETTİN DEMİRCAN` (30) |
    | Ürt·Brango | 64.3% | 87 | `TAJ EXPORT` (63); `ALI OSSAILY` (48); `OSMANİYE` (47); `FCR GYO` (42); `Friends Technology` (31); `VALİLİK ARKS.` (29); `ARNAVUTKÖY` (27); `GÜNEYŞEHİR` (24) |

??? abstract "GRUBU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 96.2% | 15 | `ÇİÇEKLİK - 22` (45); `HIRDAVAT PAKETİ - 11` (38); `EKMEKLİK MDF - 19` (18); `EKMEKLİK - 25` (14); `ÇİÇEKLİK SAC - 14` (9); `SEHPA - 24` (8); `MASA - 23` (6); `MİNDER - 06` (3) |
    | Ürt·Elitra | 97.3% | 9 | `REÇETE` (3207); `HIRDAVAT` (552); `KÖŞE TAKIMI` (489); `KANEPE` (227); `BERJER` (213); `BEYAZLAMA` (130); `PROFİL` (57); `İSKELET` (27) |
    | Ürt·Brango | 100.0% | 6 | `01-KANAT` (525); `02-KASA` (478); `36-YANGIN KAPISI` (214); `01-ÇELİK KAPI` (208); `37-ŞAFT KAPAĞI` (51); `03-SABİT BÖLME` (1) |

??? abstract "TESLIMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 99.5% | 50 | min `2025-05-21T00:00:00` · max `2026-12-13T00:00:00` |

??? abstract "SevkAdres_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 26.3% | 25 | min `14` · max `114` |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (1) |
    | Mezb·V3 | 100.0% | 1 | `TL` (4) |
    | Topt·V8 | 100.0% | 1 | `TL` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (160) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (5000) |
    | Ürt·Brango | 100.0% | 1 | `TL` (1477) |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.0% | 1 | `+` (1) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Kdv_Haric` (1) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (4) |
    | Topt·V8 | 100.0% | 1 | `Kdv_Haric` (1) |
    | eTic·Adım | 100.0% | 1 | `Kdv_Haric` (160) |
    | Ürt·Elitra | 100.0% | 2 | `Kdv_Dahil` (2629); `Kdv_Haric` (2371) |
    | Ürt·Brango | 100.0% | 1 | `Kdv_Haric` (1477) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 18.0% | 67 | min `56` · max `1531` |
    | Ürt·Brango | 100.0% | 7 | min `485` · max `621` |

??? abstract "RCTCARPANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 119 | `10.2` (7); `30.6` (4); `40` (3); `10` (3); `2400` (2); `25230` (2); `12030` (2); `10230` (2) |
    | Ürt·Elitra | 0.0% | 0 | min `0` · max `3852.9` |

??? abstract "ONGORULENURT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (4) |
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | eTic·Adım | 100.0% | 28 | `300` (35); `1` (28); `2` (14); `100` (11); `3` (10); `200` (8); `10` (6); `5` (6) |
    | Ürt·Elitra | 100.0% | 12 | `1` (3204); `2` (1362); `4` (189); `3` (108); `6` (42); `8` (33); `16` (24); `10` (13) |
    | Ürt·Brango | 100.0% | 96 | `1` (196); `20` (114); `10` (105); `4` (84); `6` (82); `2` (68); `3` (60); `14` (54) |

??? abstract "RCTMIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (4) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (160) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Brango | 100.0% | 1 | `1` (1477) |

??? abstract "ASAMADURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 94.4% | 1 | `GCFIS` (151) |
    | Ürt·Elitra | 96.3% | 2 | `GCFIS` (3640); `ÜRETİM` (163) |
    | Ürt·Brango | 0.5% | 2 | `GCFIS` (6); `KASA KAPLAMA` (2) |

??? abstract "GirisStokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1472` · max `1472` |
    | Mezb·V3 | 100.0% | 4 | min `31516` · max `31522` |
    | eTic·Adım | 94.4% | 151 | min `56` · max `25082` |
    | Ürt·Elitra | 95.8% | 3640 | min `60` · max `68145` |
    | Ürt·Brango | 0.4% | 6 | min `10` · max `20` |

??? abstract "CikisStokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1471` · max `1471` |
    | Mezb·V3 | 100.0% | 4 | min `31515` · max `31521` |
    | eTic·Adım | 94.4% | 151 | min `57` · max `25083` |
    | Ürt·Elitra | 95.8% | 3640 | min `61` · max `68146` |
    | Ürt·Brango | 0.4% | 6 | min `11` · max `21` |

??? abstract "GERCEKLESENURT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (4) |
    | eTic·Adım | 94.4% | 27 | `300` (35); `1` (27); `2` (13); `100` (11); `3` (9); `200` (8); `5` (6); `10` (4) |
    | Ürt·Elitra | 95.8% | 10 | `1` (2466); `2` (915); `4` (113); `3` (63); `6` (32); `8` (23); `7` (10); `10` (6) |
    | Ürt·Brango | 0.4% | 4 | `3` (2); `5` (2); `32` (1); `42` (1) |

??? abstract "DEGER1GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 1 | `1` (1477) |

??? abstract "DEGER2GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 100.0% | 1 | `1` (1477) |

??? abstract "DEGER3GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.4% | 1 | `1` (951) |

??? abstract "DEGER4GOSTER"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 64.4% | 1 | `1` (951) |

??? abstract "UretimRct_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `-1` · max `-1` |
    | Mezb·V3 | 100.0% | 1 | min `-1` · max `-1` |
    | Topt·V8 | 100.0% | 1 | min `2` · max `2` |
    | eTic·Adım | 100.0% | 99 | min `7` · max `391` |
    | Ürt·Elitra | 100.0% | 1923 | min `9051` · max `127423` |
    | Ürt·Brango | 100.0% | 1474 | min `21199` · max `27222` |

??? abstract "DEGER1ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `En` (1) |
    | Topt·V8 | 100.0% | 1 | `En` (1) |
    | eTic·Adım | 100.0% | 1 | `En` (160) |
    | Ürt·Elitra | 100.0% | 1 | `En` (5000) |
    | Ürt·Brango | 100.0% | 5 | `Kanat_En` (506); `Kasa_En` (478); `Kapı_En` (473); `Y_Kanat_En` (19); `Modül_En` (1) |

??? abstract "DEGER2ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Boy` (1) |
    | Topt·V8 | 100.0% | 1 | `Boy` (1) |
    | eTic·Adım | 100.0% | 1 | `Boy` (160) |
    | Ürt·Elitra | 100.0% | 1 | `Boy` (5000) |
    | Ürt·Brango | 100.0% | 5 | `Kanat_Boy` (506); `Kasa_Boy` (478); `Kapı_Boy` (473); `Y_Kanat_Boy` (19); `Modül_Boy` (1) |

??? abstract "DEGER3ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Kalınlık` (1) |
    | Topt·V8 | 100.0% | 1 | `Kalınlık` (1) |
    | eTic·Adım | 100.0% | 1 | `Kalınlık` (160) |
    | Ürt·Elitra | 100.0% | 1 | `Kalınlık` (5000) |
    | Ürt·Brango | 100.0% | 3 | `Kalınlık` (526); `Duvar Kal` (478); `Duval Kal` (473) |

??? abstract "DEGER4ISIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `Ağırlık` (1) |
    | Topt·V8 | 100.0% | 1 | `Ağırlık` (1) |
    | eTic·Adım | 100.0% | 1 | `Ağırlık` (160) |
    | Ürt·Elitra | 100.0% | 1 | `Ağırlık` (5000) |
    | Ürt·Brango | 100.0% | 2 | `İç Pervaz Sağ` (951); `Ağırlık` (526) |

??? abstract "Sure"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 14.0% | 66 | `18.6` (28); `37.2` (18); `7.44` (12); `26.04` (10); `2.7` (9); `270` (7); `16.2` (6); `1.86` (6) |

??? abstract "AsamaSira"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 97.6% | 12 | `1` (726); `3` (708); `6` (617); `7` (604); `2` (572); `4` (509); `8` (472); `5` (395) |
    | Ürt·Brango | 0.2% | 1 | `1` (3) |

??? abstract "Miktar2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 85.6% | 72 | `1` (161); `2` (130); `5` (105); `10` (96); `3` (61); `7` (54); `4` (54); `6` (44) |

??? abstract "Miktar3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 73.7% | 69 | `1` (114); `3` (112); `5` (106); `10` (99); `2` (84); `7` (61); `4` (47); `50` (39) |

??? abstract "SiparisStokAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `YEŞİL BOBİN 180GR` (1) |
    | Ürt·Elitra | 18.8% | 180 | `LUCAS KÖŞE(KT(R)+2J(90)+C+KT(L))` (64); `MABEL KOLTUK (33BB)DÖNER BERJERLİ` (53); `BİGA KÖŞE(KT(R)+2J(90)+C+KT(L))` (37); `PENA KOLTUK (33BB)TEK RENK` (36); `BİGA KOLTUK (33TT)` (32); `MABEL KOLTUK (33BB)SABİT BERJERLİ` (27); `LİVA KOLTUK (33TT) VESTA TEKLİLİ V2` (25); `MABEL KÖŞE (3K2)` (24) |
    | Ürt·Brango | 32.4% | 110 | `YANGIN KAPISI TEK KANAT BELGELİ*` (51); `ŞAFT KAPAĞI TEK KANAT*` (45); `YANGIN KAPISI TEK KANAT BELGELİ* KİLİTLİ` (41); `ÇELİK KAPI TEK KANAT EKONOMİK*` (35); `ÇELİK KAPI TEK KANAT*` (34); `YANGIN KAPISI TEK KANAT BELGELİ* PANİKBAR+KOL` (31); `ÇELİK KAPI TEK KANAT TOKİ*` (26); `ÇELİK KAPI ÇİFT KANAT EKONOMİK*` (14) |

??? abstract "ARATOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 48.1% | 63 | `4.4` (3); `3.3` (3); `1900.8` (2); `475.2` (2); `4039.2` (2); `474.32` (2); `50.6` (2); `62.7` (2) |
    | Ürt·Elitra | 0.0% | 0 | min `472.55` · max `2616.92` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | 1 | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 4 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 1 | 2026-08-25 12:02:06 |
| eTic·Adım | eticaret | 160 | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:25 |
| Ürt·Elitra | uretim | 33.866 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 1.477 | 2026-10-06 23:35:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIM.md`</small>
