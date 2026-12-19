---
ozet: Stok (ürün/hizmet malzeme) kartı — ürünün kimliği, birimi, KDV'si, kategorisi, özel kodları ve trigger'larla tutulan toplam giriş/çıkış ve maliyet bilgisi; pazar yeri senkronizasyonunun tetik noktası.
durum: taslak
kolonlar:
  StokKart_ID:
    genel: Birincil anahtar (identity).
  STOKKODU:
    genel: Stok kodu (benzersiz olması beklenir ama kısıt yok).
    sektor:
      restoran: "GeraPOS seri formatı: 'STTM00000/00001', 'STK-000076'."
      eticaret: 6 haneli sayısal kod.
  STOKADI:
    genel: Ürün adı (faturada FATURADT.ACIKLAMA'ya kopyalanır).
  ACIKLAMA:
    genel: Ek açıklama.
    sektor:
      eticaret: Genelde stok adının tekrarı / web başlığı.
      mezbaha: Ürün tanımı (SIĞIR BAĞIRSAK vb.).
  IslemKodu:
    genel: "Stok türü (VerimSQL.ISLEMKODU): ST_TicariMal, ST_HamMadde, ST_YariMamul, ST_Mamul, ST_TuketimMali, ST_Demirbas."
  DurumKodu:
    genel: "'Aktif' / 'Pasif'. Değişince ilgili üretim reçetesinin (__URETIMRCT, ISLEMKODU='Orjinal') durumu da güncellenir."
  BirimTanim_FID:
    genel: Birim seti → BIRIMTANIM. Stoğun kullanabileceği birimler BIRIMTANIMDT'de.
  BIRIMTANIMKODU:
    genel: Birim seti kodu (kopya).
  BIRIMTANIMADI:
    genel: Birim seti adı (kopya).
  BIRIMA:
    genel: Ana birim (Adet, Kg, Mt…). Eski üçlü birim yapısının (BIRIMA/B/C) kalanı; B ve C kullanılmıyor.
  VarsayilanBirim:
    genel: Satışta varsayılan birim.
  VarsayilanBirim_FID:
    genel: Varsayılan birim → BIRIMTANIMDT.
  VarsayilanBirimCarpan:
    genel: Varsayılan birimin ana birime çarpanı.
  WebVarsayilanBirim:
    genel: Web/pazar yerinde varsayılan birim.
  WebListelemeBirimi:
    genel: Web'de listeleme birimi.
  WebSatisBirimi_FID:
    genel: Web satış birimi → BIRIMTANIMDT.
  KDV:
    genel: Satış KDV oranı (%).
  KDVDURUMU:
    genel: "Satış fiyatı KDV dahil mi: 'Kdv_D' / 'Kdv_H' (varchar(5) — 'Kdv_Dahil'in kesik hali)."
  KDVDURUMU2:
    genel: Alış fiyatı KDV durumu.
  TEVKIFAT:
    genel: Tevkifata tabi (varsayılan 1).
  StokKategori_FID:
    genel: Kategori (1. seviye) → STOKKATEGORI.
    sektor:
      restoran: POS ekranındaki ürün grubu/menü kategorisi (Menüler, Kahvaltı…).
      eticaret: Web kategorisi.
  StokKategori2_FID:
    genel: 2. kategori → STOKKATEGORI.
  StokKategori3_FID:
    genel: 3. kategori → STOKKATEGORI.
  StokGrubu_FID:
    genel: "Stok grubu → OZELLIST (TURU='StokKart_StokGrubu_FID'). Raporlarda ana gruplama."
  Markasi_FID:
    genel: "Marka → OZELLIST (TURU='Stokkart_Markasi_FID'). Marka değişikliği pazar yerlerine __AKTARIM ile gider."
  MARKASI:
    genel: Marka adı (eski metin alanı).
  OzelKod1_FID:
    genel: "Özel kod 1 → OZELLIST (TURU='StokKart_OzelKod1_FID')."
    sektor:
      eticaret: "%93 dolu — ürün sınıflandırması."
      siparis: "%97 dolu."
  OzelKod2_FID:
    genel: Özel kod 2 → OZELLIST.
  OzelKod3_FID:
    genel: Özel kod 3 → OZELLIST.
  OzelKod4_FID:
    genel: Özel kod 4 → OZELLIST.
  OzelKod5_FID:
    genel: Özel kod 5 → OZELLIST.
  OZELKOD3:
    genel: "Metin özel kod 3 — pratikte **POS ürün butonu rengi** olarak kullanılıyor (proje sahibi: 'muhtemelen renk'). Biçim 'R;G;B' (noktalı virgülle üç sayı); bütün kaynaklarda tek değer '255;255;255' (beyaz, varsayılan). V21'de 12–18 Kasım arasında bir kartta NULL → '255;255;255' yazıldı."
    sektor:
      restoran: "%100 dolu, '255' — POS ekranındaki ürün butonunun rengi."
  OZELKOD4:
    genel: Metin özel kod 4.
  ALISFIYATI:
    genel: Son alış fiyatı. Alış/müstahsil faturası satırı değişince FN$SonAlisMaliyeti ile güncellenir.
  SATISFIYATI:
    genel: Son satış fiyatı (FN$SonSatisFiyati). Fiyat listesi değil, son hareketin fiyatı.
  FIYATA:
    genel: "Eski fiyat seviyesi A (A–H sekiz seviye). Güncel fiyatlar FIYAT tablosunda."
    sektor:
      eticaret: Kanal fiyatlarının eski kopyası (FIYATA–H dolu).
      restoran: Satış fiyatı kopyası.
  DOVIZTURU:
    genel: Stoğun döviz cinsi (TL).
  GIREN:
    genel: "**Toplam giren miktar** (ana birim). FATURADT ve STOKFISIDT trigger'ları artırır/azaltır. Elle yazılmaz."
  CIKAN:
    genel: "**Toplam çıkan miktar** (ana birim). Trigger'larla tutulur."
  MEVCUT:
    genel: "HESAPLANAN: GIREN − CIKAN (0 ise NULL). Tüm depoların toplamı. Depo bazında mevcut için FN$StokMevcut / View_STOKOZET."
    sektor:
      restoran: Alış girilmediği için genelde negatif (sadece satış düşülüyor).
  NetMiktar:
    genel: "HESAPLANAN: GIREN + TedarikciMevcudu×VarsayilanBirimCarpan − CIKAN − REZERVMIKAR. Satılabilir miktar; pazar yerlerine gönderilen stok buna dayanır."
  REZERVMIKAR:
    genel: Siparişlerle rezerve edilen miktar.
  BEKLENENSIPARIS:
    genel: Verilen siparişlerden beklenen miktar.
  TedarikciMevcudu:
    genel: Tedarikçideki stok (dropshipping).
  GirenMiktarToplam:
    genel: "Giriş toplamı (iade dahil). TGR_FaturaDT_After_Delete bu kolonu geri almıyor; silinen faturalar yüzünden GIREN ile ayrışır, kullanılmaz."
  CikanMiktarToplam:
    genel: "Çıkış toplamı. Fatura satırı silinince geri alınmıyor; CIKAN ile ayrışır, kullanılmaz."
  AlisMiktari:
    genel: Satış iadesi hariç giriş miktarı — ortalama maliyetin paydası.
  DovizToplamMaliyet:
    genel: Alış/müstahsil girişlerinin döviz cinsinden toplam maliyeti.
  ORTMALIYET:
    genel: "HESAPLANAN: DovizToplamMaliyet / AlisMiktari (ağırlıklı ortalama alış maliyeti)."
  FIFOMALIYETI:
    genel: FIFO maliyeti (dönemsel hesap).
  ENVANTEREDERI:
    genel: Envanter değeri (dönemsel hesap).
  SonHareketTarihi:
    genel: Son satış tarihi.
  BARKODU:
    genel: Ana barkod (eski alan; asıl barkodlar BARKOD tablosunda).
  URETICIKODU:
    genel: Üretici/tedarikçi ürün kodu.
    sektor:
      eticaret: Tedarikçi SKU'su (%87).
  OemKodu:
    genel: OEM kodu.
  AltStokSablonu_FID:
    genel: Varyant (renk/beden) şablonu → ALTSTOKSABLONU. Doluysa stok ALTSTOK ile varyant bazında izlenir.
  Asorti_FID:
    genel: Asorti (beden seti) → ASORTI.
  WebteYayinla:
    genel: Web sitesinde (Ticimax/Woo) yayınla. 1 ise kart değişiklikleri __AKTARIM'a 'ticimax' işi olarak düşer.
  WebStokKart_ID:
    genel: Web sitesindeki ürün ID'si.
  ResimSayisi:
    genel: STOKRESIM'deki resim sayısı (trigger tutar).
  GununUrunu:
    genel: Günün ürünü. GeraPOS'ta reçetesi varsa satışta hızlı üretim (__HizliUretim) çalışır.
  RETAILSIRA:
    genel: POS ekranındaki sıra.
    sektor:
      restoran: Ürün butonunun kategori içindeki sırası.
  Takip:
    genel: Stok takibi yapılıyor mu.
    sektor:
      restoran: "%77 — takip edilen ürünler (içecek gibi); yemekler takip dışı."
  MobilStok:
    genel: Mobil uygulamada (sipariş/el terminali) görünür.
  TakimUrun:
    genel: Takım (set) ürün. TAKIMURUN trigger'ı ayarlar.
  TakimBozma:
    genel: Takım bozularak satılabilir.
  LotTakibi:
    genel: Lot/parti takibi yapılır.
  SERINOTAKIP:
    genel: Seri numarası takibi.
  KaliteBilgisi:
    genel: Kalite puanı takibi (emanet girişlerinde).
  miAlternatifiVar:
    genel: Alternatif ürünü var (ALTERNATIFSTOK trigger'ı ayarlar).
  GarantiSuresi:
    genel: Garanti süresi (ay).
  TeminSuresiGun:
    genel: Temin süresi (gün).
  Upt_Flg:
    genel: Aktarım bayrağı (1 = senkron, 2 = değişti).
  Aktarim:
    genel: Takım bileşeni değişince tersine çevrilen tetik biti (__J_STOK_UPDATE) — pazar yeri güncellemesini zorlamak için.
  CariKart_FID:
    genel: Varsayılan tedarikçi → CARIKART.
  GTIPNo:
    genel: Gümrük tarife (GTİP) no — ihracat e-faturası için.
  KdvMuafiyetKodu:
    genel: KDV muafiyet/istisna kodu.
  GTIN_UNO:
    genel: GTIN / UNO kodu (ÜTS/ilaç takip).
  NOTLAR:
    genel: Serbest not (text).
  TeknikDetay:
    genel: Teknik detay (text).
  SatirVerNo:
    genel: rowversion — FN$VaryantToplamlari gibi değişiklik takibi yapan fonksiyonlar kullanır.
sorular:
  - "FIYATA–FIYATH hangi fiyat listelerine karşılık geliyor? V21'de 12–18 Kasım arasında 1.500–2.800 kartta değişti (kullanımda; muhtemelen FIYAT tablosundan ya da pazar yeri fiyat senkronundan yazılıyor)."
kaynaklar:
  - "zaman karşılaştırması: tıpış tıpış 12→18 Kasım (data/compare/tipis-20261112-20261118.json)"
  - __STOKKART_Insert / __STOKKART_Update / __STOKKART_Delete / __J_STOK_UPDATE / TGR_STOKKART_InsteadOf_Delete / TGR_STOKKART_After_Delete
  - TGR_FaturaDT_After_Insert/Update (GIREN/CIKAN)
  - Hesaplanan kolon tanımları (sys.computed_columns)
  - "veri kontrolü 2026-11-19: Verim_21 MEVCUT = FATURADT+STOKFISIDT giren−çıkan 35.680/35.699 kartta; Altın, Elitra, Adım çok farklı (docs/api/stok.md)"
---

## Ne işe yarar

Ürünün ana kartı. Fiyatlar **FIYAT**, barkodlar **BARKOD**, birimler **BIRIMTANIM/BIRIMTANIMDT**, varyantlar **ALTSTOK** (+ ALTSTOKSABLONU/BOYUT1/BOYUT2), resimler **STOKRESIM**, set bileşenleri **TAKIMURUN**, pazar yeri eşleştirmeleri `__<KANAL>_STOK` tablolarındadır.

## Stok miktarı nasıl tutulur

```mermaid
graph LR
  FDT[FATURADT satırı] -- trigger --> SK[STOKKART.GIREN/CIKAN]
  SFD[STOKFISIDT satırı] -- trigger --> SK
  SK -- hesaplanan --> M[MEVCUT = GIREN − CIKAN]
  SK -- hesaplanan --> N[NetMiktar = MEVCUT + tedarikçi − rezerv]
  SK -- __STOKKART_Update --> A[__AKTARIM kuyruğu → pazar yerleri]
```

- `GIREN/CIKAN` **tüm depoların** toplamıdır ve trigger'larla artımlı tutulur; bozulabilir. Doğru değer hareketlerden hesaplanır: `SP$BakimStokKartToplamlari*`, `SP$FaturaStokToplamlari`, `SP$DegisenFaturaStokToplamlari`.
- **Depo bazında** mevcut: `dbo.FN$StokMevcut(@stok, @depo)` (FATURADT + STOKFISIDT toplar), `View_STOKOZET`, `FN$DepolarinStokMevcudu`.
- Varyantlı ürünlerde varyant mevcudu `ALTSTOK` üzerinden: `FN$AltStokToplamlariniGetir`, `__AltStokMevcutlariniGetir`.

## Yazarken tetiklenen yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `__STOKKART_Insert` | `WebteYayinla=1` ise `__AKTARIM`'a (Oncelik 9, 'insert', 'ticimax') |
| UPDATE | `__STOKKART_Update` | **Küme tabanlı.** Ürünün aktif olduğu her kanal için (Ticimax, N11, HB, EPTT, Trendyol, ÇiçekSepeti, Modanisa, Woo, Sefamerve, Pazarama, İdefix, Amazon) `__AKTARIM` iş kaydı açar/yeniler. N11'de ebeveyn ürünü de işaretler |
| UPDATE | `__J_STOK_UPDATE` | DurumKodu değiştiyse reçete durumunu eşitler; TY/HB varsa takım bileşenlerinin `Aktarim` bitini çevirir |
| DELETE | `TGR_STOKKART_InsteadOf_Delete` | Önce FIYAT, BARKOD, STOKBOYUT, TAKIMURUN kayıtlarını siler, sonra kartı |
| DELETE | `TGR_STOKKART_After_Delete` | ALTERNATIFSTOK temizliği, rpr_DELETEDRECORDS |
| DELETE | `__STOKKART_Delete` | `__AKTARIM` ve tüm `__<KANAL>_STOK` eşleştirmelerini siler |

## Dikkat edilecekler (API için)

1. **Her UPDATE pazar yeri kuyruğu üretir.** Satış faturası bile (GIREN/CIKAN değişimi) STOKKART UPDATE'i olduğu için `__AKTARIM`'a iş düşürür; toplu güncellemelerde kuyruk şişer.
2. `GIREN`, `CIKAN`, `MEVCUT`, `NetMiktar`, `ORTMALIYET`, `ResimSayisi`, `miAlternatifiVar`, `TakimUrun` **uygulama tarafından yazılmamalı** (trigger veya hesaplanan kolon).
3. Silme için `__StokSil` kullanın: önce 30+ tabloda kullanım kontrolü yapar, kullanılıyorsa silmez ve tablo adını döndürür.
4. Stok kodu/adı değişince kopyaların güncellenmesi için `SP$StokKoduVeyaAdiDegistir` ve `__DigerTablolardaStokKoduVeAdiDegistir` çağrılmalı (FATURADT.KODU/ACIKLAMA, SIPARISDT, reçeteler…).
5. Fiyat için STOKKART.SATISFIYATI'na değil, `FN$FiyatGetir`'e bakın.

## Sektöre göre kullanım

| Sektör | Ayırt edici |
|---|---|
| E-ticaret | Varyant (AltStokSablonu %33), WebteYayinla, resimler, URETICIKODU (tedarikçi SKU), OzelKod1–5, 3 seviye kategori, FIYATA–H dolu |
| Restoran | StokKategori = menü grubu, RETAILSIRA = buton sırası, Takip, MEVCUT negatif, OZELKOD3='255' |
| Sipariş/toptan | MobilStok, REZERVMIKAR, BEKLENENSIPARIS, OzelKod1/2, Markasi |
| Mezbaha | Birim Kg, MobilStok, Markasi_FID %44, tartılı barkod |
