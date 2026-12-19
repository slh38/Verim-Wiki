# STOKKART

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok (ürün/hizmet malzeme) kartı — ürünün kimliği, birimi, KDV'si, kategorisi, özel kodları ve trigger'larla tutulan toplam giriş/çıkış ve maliyet bilgisi; pazar yeri senkronizasyonunun tetik noktası.

## Açıklama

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

## Açık sorular

- FIYATA–FIYATH hangi fiyat listelerine karşılık geliyor? V21'de 12–18 Kasım arasında 1.500–2.800 kartta değişti (kullanımda; muhtemelen FIYAT tablosundan ya da pazar yeri fiyat senkronundan yazılıyor).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokKart_ID` 🔑 identity | int |  | Birincil anahtar (identity). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `AltStokSablonu_FID` | int | ✓ | Varyant (renk/beden) şablonu → ALTSTOKSABLONU. Doluysa stok ALTSTOK ile varyant bazında izlenir.<br>→ [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ | 33.0 | · | · | · | · | · | · | · | · | · | · |
| 3 | `StokKategori_FID` | int | ✓ | Kategori (1. seviye) → STOKKATEGORI.<br>**restoran:** POS ekranındaki ürün grubu/menü kategorisi (Menüler, Kahvaltı…).<br>**eticaret:** Web kategorisi.<br>→ [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_ | 26.0 | **99.2** | 45.5 | **98.3** | 26.2 | 0.1 | · | 1.8 | · | · | · |
| 4 | `OZELKOD` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 5 | `OZELKOD2` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 6 | `OZELKOD3` | varchar(50) | ✓ | Metin özel kod 3 — pratikte **POS ürün butonu rengi** olarak kullanılıyor (proje sahibi: 'muhtemelen renk'). Biçim 'R;G;B' (noktalı virgülle üç sayı); bütün kaynaklarda tek değer '255;255;255' (beyaz, varsayılan). V21'de 12–18 Kasım arasında bir kartta NULL → '255;255;255' yazıldı.<br>**restoran:** %100 dolu, '255' — POS ekranındaki ürün butonunun rengi. | 12.6 | **100.0** | 0.6 | **65.1** | 1.9 | 0.3 | · | · | · | · | · |
| 7 | `OZELKOD4` | varchar(50) | ✓ | Metin özel kod 4. | 3.1 | · | · | · | · | · | · | · | · | · | · |
| 8 | `STOKADI` | varchar(100) | ✓ | Ürün adı (faturada FATURADT.ACIKLAMA'ya kopyalanır). | **100.0** | **100.0** | **100.0** | **99.6** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 9 | `BIRIMA` | varchar(10) | ✓ | Ana birim (Adet, Kg, Mt…). Eski üçlü birim yapısının (BIRIMA/B/C) kalanı; B ve C kullanılmıyor. | **99.1** | **100.0** | **99.7** | **100.0** | **100.0** | **100.0** | **99.6** | **100.0** | **99.5** | **100.0** | **100.0** |
| 10 | `BIRIMB` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 11 | `BIRIMC` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 12 | `BIRIMBKAT` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 13 | `BIRIMCKAT` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 14 | `KDV` | decimal(18,6) | ✓ | Satış KDV oranı (%). | **100.0** | **99.2** | **59.7** | **100.0** | **56.1** | **100.0** | **99.4** | **100.0** | 37.7 | **99.2** | 43.1 |
| 15 | `ALISFIYATI` | decimal(18,6) | ✓ | Son alış fiyatı. Alış/müstahsil faturası satırı değişince FN$SonAlisMaliyeti ile güncellenir. | 19.6 | · | · | · | · | 10.0 | 48.2 | **85.8** | 20.3 | 33.2 | 32.7 |
| 16 | `ALISBIRIMI` | varchar(5) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 17 | `SATISFIYATI` | decimal(18,6) | ✓ | Son satış fiyatı (FN$SonSatisFiyati). Fiyat listesi değil, son hareketin fiyatı. | 28.4 | **85.5** | 0.1 | 48.3 | 9.3 | 39.4 | 40.6 | **73.6** | 7.3 | 15.4 | 1.6 |
| 18 | `SATISBIRIMI` | varchar(5) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 19 | `ACIKLAMA` | varchar(100) | ✓ | Ek açıklama.<br>**eticaret:** Genelde stok adının tekrarı / web başlığı.<br>**mezbaha:** Ürün tanımı (SIĞIR BAĞIRSAK vb.). | **67.7** | · | 46.6 | 0.4 | **95.3** | 0.6 | **85.7** | **90.0** | **88.2** | 9.7 | **64.6** |
| 20 | `GIREN` | decimal(18,6) | ✓ | **Toplam giren miktar** (ana birim). FATURADT ve STOKFISIDT trigger'ları artırır/azaltır. Elle yazılmaz. | 38.0 | · | 0.2 | · | 9.3 | 10.1 | **95.4** | **96.2** | 36.3 | **53.3** | 33.4 |
| 21 | `CIKAN` | decimal(18,6) | ✓ | **Toplam çıkan miktar** (ana birim). Trigger'larla tutulur. | 29.4 | **88.7** | 0.7 | **52.6** | 10.3 | 46.0 | **64.8** | **78.6** | 29.3 | 17.0 | 2.3 |
| 22 | `MINSTOK` | decimal(18,6) | ✓ |  | 0.6 | · | · | · | · | · | 1.3 | · | · | 0.1 | · |
| 23 | `MAXSTOK` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | 0.1 | · |
| 24 | `FIYATA` | decimal(18,6) | ✓ | Eski fiyat seviyesi A (A–H sekiz seviye). Güncel fiyatlar FIYAT tablosunda.<br>**eticaret:** Kanal fiyatlarının eski kopyası (FIYATA–H dolu).<br>**restoran:** Satış fiyatı kopyası. | **51.0** | **91.9** | 39.0 | · | 0.9 | · | · | **57.9** | 3.7 | · | · |
| 25 | `FIYATB` | decimal(18,6) | ✓ |  | 48.9 | · | 3.9 | · | · | · | · | **59.2** | 2.0 | · | · |
| 26 | `FIYATC` | decimal(18,6) | ✓ |  | 46.9 | · | 3.9 | · | · | · | · | **55.9** | 5.8 | · | · |
| 27 | `FIYATD` | decimal(18,6) | ✓ |  | 45.5 | · | 3.5 | · | · | · | · | 44.3 | 0.4 | · | · |
| 28 | `FIYATE` | decimal(18,6) | ✓ |  | 40.5 | · | 3.5 | · | · | · | · | 26.7 | 1.1 | · | · |
| 29 | `FIYATF` | decimal(18,6) | ✓ |  | 36.2 | · | 3.5 | · | · | · | · | 10.9 | 0.5 | · | · |
| 30 | `FIYATG` | decimal(18,6) | ✓ |  | 17.0 | · | 3.5 | · | · | · | · | 5.8 | 0.3 | · | · |
| 31 | `FIYATH` | decimal(18,6) | ✓ |  | 21.3 | · | 2.7 | · | · | · | · | 7.3 | 0.3 | · | · |
| 32 | `DOVIZFIYATI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 33 | `DOVIZTURU` | varchar(5) | ✓ | Stoğun döviz cinsi (TL). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 34 | `GRUBU` | varchar(50) | ✓ |  | 0.1 | · | · | · | · | · | · | · | · | · | · |
| 35 | `BARKODU` | varchar(50) | ✓ | Ana barkod (eski alan; asıl barkodlar BARKOD tablosunda). | 29.9 | · | 0.7 | · | 8.4 | 0.1 | 0.1 | **81.7** | · | · | · |
| 36 | `DVRMEVCUDU` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 37 | `DVRMALIYETI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 38 | `FIFOMALIYETI` | decimal(18,6) | ✓ | FIFO maliyeti (dönemsel hesap). | 7.8 | · | · | · | · | · | · | · | 6.6 | · | · |
| 39 | `ENVANTEREDERI` | decimal(18,6) | ✓ | Envanter değeri (dönemsel hesap). | · | · | 4.2 | 0.4 | · | 1.4 | 0.6 | 20.7 | 2.6 | 5.3 | 0.3 |
| 40 | `STOKTURU` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 41 | `URETICIKODU` | varchar(20) | ✓ | Üretici/tedarikçi ürün kodu.<br>**eticaret:** Tedarikçi SKU'su (%87). | **86.6** | · | 12.6 | · | · | · | · | · | 0.2 | 4.6 | 21.8 |
| 42 | `OTV` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 43 | `KDVDURUMU` | varchar(5) | ✓ | Satış fiyatı KDV dahil mi: 'Kdv_D' / 'Kdv_H' (varchar(5) — 'Kdv_Dahil'in kesik hali). | 49.8 | · | **88.3** | 0.4 | 4.7 | **77.2** | 8.2 | **87.4** | 14.8 | **100.0** | 5.3 |
| 44 | `STOKKODU` | varchar(30) | ✓ | Stok kodu (benzersiz olması beklenir ama kısıt yok).<br>**restoran:** GeraPOS seri formatı: 'STTM00000/00001', 'STK-000076'.<br>**eticaret:** 6 haneli sayısal kod. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 45 | `SECDEPOMEVCUT` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 46 | `TEVKIFAT` | bit | ✓ | Tevkifata tabi (varsayılan 1). | **53.1** | **100.0** | **100.0** | · | 33.6 | 19.6 | **99.9** | **96.6** | 39.2 | **100.0** | **100.0** |
| 47 | `SERINOTAKIP` | bit | ✓ | Seri numarası takibi. | · | · | · | · | · | · | · | · | · | · | · |
| 48 | `KDVDURUMU2` | varchar(5) | ✓ | Alış fiyatı KDV durumu. | 48.0 | · | **88.1** | 0.4 | 4.7 | **77.2** | 8.2 | **87.4** | 14.8 | **100.0** | 5.3 |
| 49 | `SATISINDIRIM` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 50 | `RETAILGRUP` | smallint | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 51 | `BIRIMBMEVCUDU` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 52 | `DEPARTMANID` | smallint | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 53 | `TERAZI` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 54 | `IslemKodu` | varchar(25) | ✓ | Stok türü (VerimSQL.ISLEMKODU): ST_TicariMal, ST_HamMadde, ST_YariMamul, ST_Mamul, ST_TuketimMali, ST_Demirbas. | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 55 | `BirimTanim_FID` | int |  | Birim seti → BIRIMTANIM. Stoğun kullanabileceği birimler BIRIMTANIMDT'de.<br>→ [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 56 | `BIRIMTANIMKODU` | varchar(50) | ✓ | Birim seti kodu (kopya). | **99.1** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **95.4** | **100.0** | **100.0** | **100.0** | **100.0** |
| 57 | `BIRIMTANIMADI` | varchar(50) | ✓ | Birim seti adı (kopya). | **99.2** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **95.4** | **100.0** | **100.0** | **100.0** | **100.0** |
| 58 | `OzelKod1_FID` | int | ✓ | Özel kod 1 → OZELLIST (TURU='StokKart_OzelKod1_FID').<br>**eticaret:** %93 dolu — ürün sınıflandırması.<br>**siparis:** %97 dolu.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **93.1** | · | **97.2** | · | 5.6 | · | **65.8** | · | 45.8 | 33.8 | 4.7 |
| 59 | `OzelKod2_FID` | int | ✓ | Özel kod 2 → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 32.2 | · | 35.0 | · | 5.6 | · | **68.1** | · | · | 33.2 | 0.5 |
| 60 | `OzelKod3_FID` | int | ✓ | Özel kod 3 → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 31.1 | · | 35.0 | · | · | · | 42.0 | · | · | · | 2.5 |
| 61 | `OzelKod4_FID` | int | ✓ | Özel kod 4 → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 1.9 | · | · | · | · | · | · | · | · | · | · |
| 62 | `OzelKod5_FID` | int | ✓ | Özel kod 5 → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 6.9 | · | · | · | 5.6 | · | · | · | · | · | · |
| 63 | `VarsayilanBirim` | varchar(20) | ✓ | Satışta varsayılan birim. | **99.2** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.6** | **100.0** | **99.6** | **100.0** | **99.8** |
| 64 | `Upt_Flg` | smallint | ✓ | Aktarım bayrağı (1 = senkron, 2 = değişti). | **100.0** | **100.0** | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** | **98.9** | **100.0** | **100.0** | **100.0** |
| 65 | `SECILI` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 66 | `_Adet` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | 2.4 | · | · | · |
| 67 | `MARKASI` | varchar(50) | ✓ | Marka adı (eski metin alanı). | 3.1 | · | · | · | · | · | · | · | · | · | · |
| 68 | `WebteYayinla` | bit | ✓ | Web sitesinde (Ticimax/Woo) yayınla. 1 ise kart değişiklikleri __AKTARIM'a 'ticimax' işi olarak düşer. | 22.9 | · | 0.2 | · | · | · | · | · | · | · | · |
| 69 | `Markasi_FID` | int | ✓ | Marka → OZELLIST (TURU='Stokkart_Markasi_FID'). Marka değişikliği pazar yerlerine __AKTARIM ile gider.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **80.3** | · | **98.3** | · | 43.9 | · | 0.5 | 23.6 | 0.6 | · | · |
| 70 | `ResimSayisi` | int | ✓ | STOKRESIM'deki resim sayısı (trigger tutar). | 39.5 | · | · | · | · | · | · | 2.2 | 5.5 | 0.2 | 19.2 |
| 71 | `STOKRESIM` | nchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 72 | `REZERVMIKAR` | decimal(18,6) | ✓ | Siparişlerle rezerve edilen miktar. | 0.1 | · | 40.4 | · | 4.7 | 0.3 | 0.7 | 1.4 | 3.0 | 1.8 | 0.2 |
| 73 | `MEVCUT` hesaplanan | decimal(19,6) | ✓ | HESAPLANAN: GIREN − CIKAN (0 ise NULL). Tüm depoların toplamı. Depo bazında mevcut için FN$StokMevcut / View_STOKOZET.<br>**restoran:** Alış girilmediği için genelde negatif (sadece satış düşülüyor). | 28.1 | **88.7** | 0.8 | **52.6** | 14.0 | 48.0 | **97.3** | 46.0 | 33.7 | **66.6** | 34.3 |
| 74 | `StokGrubu_FID` | int | ✓ | Stok grubu → OZELLIST (TURU='StokKart_StokGrubu_FID'). Raporlarda ana gruplama.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **93.7** | **89.5** | **98.3** | · | **72.9** | 6.7 | **89.7** | 17.4 | **99.0** | **86.6** | **61.4** |
| 75 | `_Fiyat` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 76 | `DurumKodu` | varchar(25) | ✓ | 'Aktif' / 'Pasif'. Değişince ilgili üretim reçetesinin (__URETIMRCT, ISLEMKODU='Orjinal') durumu da güncellenir. | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.8** | **99.9** | **100.0** | **100.0** |
| 77 | `WebVarsayilanBirim` | varchar(10) | ✓ | Web/pazar yerinde varsayılan birim. | **53.2** | 2.4 | **89.3** | · | 24.3 | **56.1** | 9.2 | **99.2** | 16.9 | **90.0** | 6.9 |
| 78 | `AnaSayfaUrunu` | bit | ✓ |  | 0.1 | · | · | · | · | · | · | · | · | · | · |
| 79 | `TeminSuresiGun` | int | ✓ | Temin süresi (gün). | 48.9 | · | · | · | · | · | 0.1 | · | 0.1 | · | · |
| 80 | `SECIM` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 81 | `Aktif` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 82 | `WebListelemeBirimi` | varchar(10) | ✓ | Web'de listeleme birimi. | **53.2** | 2.4 | **89.3** | · | 24.3 | **56.1** | 9.2 | **99.2** | 16.9 | **90.0** | 6.9 |
| 83 | `miAlternatifiVar` | bit | ✓ | Alternatif ürünü var (ALTERNATIFSTOK trigger'ı ayarlar). | · | · | · | · | · | · | · | · | · | · | · |
| 84 | `WebStokKart_ID` | int | ✓ | Web sitesindeki ürün ID'si. | 14.2 | · | · | · | · | · | · | · | · | · | · |
| 85 | `NOTLAR` | text | ✓ | Serbest not (text). | · | · | · | · | · | · | · | · | 0.6 | · | · |
| 86 | `HesapSablonu_FID` | int | ✓ | → [HESAPSABLONU](../tablolar/HESAPSABLONU.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 87 | `Asorti_FID` | int | ✓ | Asorti (beden seti) → ASORTI.<br>→ [ASORTI](../tablolar/ASORTI.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 88 | `VarsayilanBirim_FID` | int | ✓ | Varsayılan birim → BIRIMTANIMDT. | **71.4** | **100.0** | **99.6** | **100.0** | **99.1** | 23.6 | **93.8** | **62.2** | **91.4** | 10.9 | **95.0** |
| 89 | `VarsayilanBirimCarpan` | decimal(18,6) | ✓ | Varsayılan birimin ana birime çarpanı. | 0.1 | · | 9.7 | · | 3.7 | 0.9 | 14.8 | 6.8 | 7.9 | · | 37.0 |
| 90 | `WebListelemeBirimi_FID` | int | ✓ |  | **53.2** | 2.4 | **89.1** | · | 24.3 | **56.1** | 9.0 | **99.2** | 16.7 | **90.0** | 6.5 |
| 91 | `WebListelemeBirimiCarpan` | decimal(18,6) | ✓ |  | **53.2** | 2.4 | **89.3** | · | 24.3 | **56.1** | 9.2 | **99.2** | 16.9 | **90.0** | 6.8 |
| 92 | `WebSatisBirimi_FID` | int | ✓ | Web satış birimi → BIRIMTANIMDT. | **53.2** | 2.4 | **89.1** | · | 24.3 | **56.1** | 9.0 | **99.2** | 16.7 | **90.0** | 6.5 |
| 93 | `WebSatisBirimiCarpan` | decimal(18,6) | ✓ |  | **53.2** | 2.4 | **89.3** | · | 24.3 | **56.1** | 9.2 | **99.2** | 16.9 | **90.0** | 6.8 |
| 94 | `BarkodBilgisi` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 95 | `Miktar2Mevcut` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 96 | `Miktar3Mevcut` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 97 | `OemKodu` | varchar(150) | ✓ | OEM kodu. | 8.0 | · | · | · | · | · | 0.1 | · | 12.0 | · | 2.7 |
| 98 | `SonHareketTarihi` | datetime | ✓ | Son satış tarihi. | 24.7 | **85.5** | 0.1 | 48.3 | 9.3 | **50.0** | **79.2** | **93.1** | 25.4 | **63.8** | 32.8 |
| 99 | `GununUrunu` | bit | ✓ | Günün ürünü. GeraPOS'ta reçetesi varsa satışta hızlı üretim (__HizliUretim) çalışır. | 1.5 | 2.4 | · | · | 1.9 | · | 0.3 | 0.2 | 0.2 | · | 0.1 |
| 100 | `KampanyaliUrun` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 101 | `KaliteBilgisi` | bit | ✓ | Kalite puanı takibi (emanet girişlerinde). | · | · | · | · | · | · | · | · | · | · | · |
| 102 | `AlinanKonsinye` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 103 | `VerilenKonsinye` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 104 | `Kalite` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 105 | `GIREN2` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 106 | `CIKAN2` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 107 | `MEVCUT2` hesaplanan | decimal(19,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 108 | `AlisKdvOrani` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | 0.2 | · | 17.1 | · | · |
| 109 | `RETAILSIRA` | smallint | ✓ | POS ekranındaki sıra.<br>**restoran:** Ürün butonunun kategori içindeki sırası. | · | **50.8** | · | · | · | · | · | · | · | · | · |
| 110 | `DovizToplamMaliyet` | decimal(18,8) | ✓ | Alış/müstahsil girişlerinin döviz cinsinden toplam maliyeti. | 17.4 | · | · | · | · | 9.9 | 47.5 | **86.1** | 21.7 | 33.2 | 32.7 |
| 111 | `GirenMiktarToplam` | decimal(18,8) | ✓ | Giriş toplamı (iade dahil). TGR_FaturaDT_After_Delete bu kolonu geri almıyor; silinen faturalar yüzünden GIREN ile ayrışır, kullanılmaz. | **92.3** | · | **63.6** | 0.4 | 25.2 | 25.4 | 20.8 | **85.3** | 42.6 | 39.3 | 47.3 |
| 112 | `CikanMiktarToplam` | decimal(18,8) | ✓ | Çıkış toplamı. Fatura satırı silinince geri alınmıyor; CIKAN ile ayrışır, kullanılmaz. | **93.1** | **99.2** | **62.4** | **86.2** | 49.5 | **79.9** | 41.3 | **70.7** | 31.5 | 25.6 | 7.0 |
| 113 | `Takip` | bit | ✓ | Stok takibi yapılıyor mu.<br>**restoran:** %77 — takip edilen ürünler (içecek gibi); yemekler takip dışı. | · | **77.4** | · | 8.6 | · | · | · | · | · | · | · |
| 114 | `StokKategori2_FID` | int | ✓ | 2. kategori → STOKKATEGORI.<br>→ [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_ | 25.7 | · | · | · | · | · | · | · | · | · | · |
| 115 | `StokKategori3_FID` | int | ✓ | 3. kategori → STOKKATEGORI.<br>→ [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_ | 23.9 | · | · | · | · | · | · | · | · | · | · |
| 116 | `StokEtiket_FID` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 117 | `StokEtiket2_FID` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 118 | `ToplamGirisMaliyeti` | decimal(18,8) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 119 | `ListeFiyati` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 120 | `MobilStok` | bit | ✓ | Mobil uygulamada (sipariş/el terminali) görünür. | · | · | **100.0** | · | **95.3** | · | · | · | · | · | **99.4** |
| 121 | `AlisMiktari` | decimal(18,6) | ✓ | Satış iadesi hariç giriş miktarı — ortalama maliyetin paydası. | 37.9 | · | 0.1 | · | 9.3 | 10.1 | **95.4** | **96.2** | 36.2 | **53.3** | 33.4 |
| 122 | `TakimBozma` | bit | ✓ | Takım bozularak satılabilir. | 0.4 | · | · | · | 0.9 | · | 0.2 | 0.2 | 0.7 | · | 2.4 |
| 123 | `TakimMiktarArti` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 124 | `TakimMiktarEksi` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | 0.2 |
| 125 | `TakimFiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 126 | `TakimUrun` | bit | ✓ | Takım (set) ürün. TAKIMURUN trigger'ı ayarlar. | · | · | · | · | · | · | 38.5 | · | 12.0 | 10.8 | · |
| 127 | `LotTakibi` | bit | ✓ | Lot/parti takibi yapılır. | · | · | · | 0.4 | · | · | · | · | · | · | · |
| 128 | `KargoBedava` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 129 | `HizliGonderi` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 130 | `YeniUrun` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 131 | `IndirimliUrun` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 132 | `KoliAdedi` | smallint | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 133 | `ORTMALIYET` hesaplanan | decimal(38,22) | ✓ | HESAPLANAN: DovizToplamMaliyet / AlisMiktari (ağırlıklı ortalama alış maliyeti). | 17.4 | · | · | · | · | 9.9 | 47.5 | **86.1** | 20.6 | 33.2 | 32.7 |
| 134 | `MinSatisFiyati` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 136 | `SatirVerNo` | timestamp | ✓ | rowversion — FN$VaryantToplamlari gibi değişiklik takibi yapan fonksiyonlar kullanır. |  |  |  |  |  |  |  |  |  |  |  |
| 137 | `GarantiSuresi` | smallint | ✓ | Garanti süresi (ay). | 16.6 | · | · | · | · | · | · | 43.6 | · | · | · |
| 138 | `BEKLENENSIPARIS` | decimal(18,6) | ✓ | Verilen siparişlerden beklenen miktar. | · | · | 7.5 | · | · | 0.7 | · | · | 4.9 | · | · |
| 139 | `Renk` | varchar(20) | ✓ |  | 0.1 | · | · | · | · | · | 13.4 | · | · | · | 2.6 |
| 140 | `Olcu` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | 0.2 |
| 141 | `GTIPNo` | varchar(25) | ✓ | Gümrük tarife (GTİP) no — ihracat e-faturası için. | · | · | · | · | · | · | · | · | · | · | · |
| 142 | `BedenGrubu_FID` | int | ✓ | → [BEDENGRUBU](../tablolar/BEDENGRUBU.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 143 | `Aktarim` | bit | ✓ | Takım bileşeni değişince tersine çevrilen tetik biti (__J_STOK_UPDATE) — pazar yeri güncellemesini zorlamak için. | · | · | · | · | · | · | 20.4 | · | 10.8 | · | 0.4 |
| 144 | `CariKart_FID` | int | ✓ | Varsayılan tedarikçi → CARIKART.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | 0.1 | · | · | · |
| 145 | `TeminEdilemiyor` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 146 | `UretimiSuren` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 147 | `UretimdeSarf` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 148 | `RenkGrubu_FID` | int | ✓ | → [RENKGRUBU](../tablolar/RENKGRUBU.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 149 | `TedarikciMevcudu` | decimal(18,6) | ✓ | Tedarikçideki stok (dropshipping). | · | · | · | · | · | · | · | · | · | · | · |
| 150 | `KdvMuafiyetKodu` | varchar(10) | ✓ | KDV muafiyet/istisna kodu. | · | · | · | · | · | · | · | · | · | · | · |
| 151 | `GTIN_UNO` | varchar(25) | ✓ | GTIN / UNO kodu (ÜTS/ilaç takip). | · | · | · | · | · | · | · | · | · | · | · |
| 152 | `GTIN_UNO_Tipi` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 153 | `SonKullanmaTarihi` | datetime | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 154 | `NetMiktar` hesaplanan | decimal(38,12) | ✓ | HESAPLANAN: GIREN + TedarikciMevcudu×VarsayilanBirimCarpan − CIKAN − REZERVMIKAR. Satılabilir miktar; pazar yerlerine gönderilen stok buna dayanır. | 28.1 | **88.7** | 40.8 | **52.6** | 18.7 | 48.1 | **97.3** | 46.8 | 34.6 | **66.7** | 34.3 |
| 155 | `TeknikDetay` | text | ✓ | Teknik detay (text). | · | · | · | · | 0.9 | · | · | · | · | – | · |
| 156 | `OZELKOD5` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_
- `StokKategori_FID` → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_
- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_
- `OzelKod1_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod4_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod5_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Markasi_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `StokGrubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `HesapSablonu_FID` → [HESAPSABLONU](../tablolar/HESAPSABLONU.md) _(ad kuralından tahmin)_
- `Asorti_FID` → [ASORTI](../tablolar/ASORTI.md) _(ad kuralından tahmin)_
- `VarsayilanBirim_FID` → ❓ _hedef bulunamadı_
- `WebListelemeBirimi_FID` → ❓ _hedef bulunamadı_
- `WebSatisBirimi_FID` → ❓ _hedef bulunamadı_
- `StokKategori2_FID` → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_
- `StokKategori3_FID` → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_
- `StokEtiket_FID` → ❓ _hedef bulunamadı_
- `StokEtiket2_FID` → ❓ _hedef bulunamadı_
- `TakimFiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `BedenGrubu_FID` → [BEDENGRUBU](../tablolar/BEDENGRUBU.md) _(ad kuralından tahmin)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `RenkGrubu_FID` → [RENKGRUBU](../tablolar/RENKGRUBU.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (160):**

- [ALTERNATIFSTOK](../tablolar/ALTERNATIFSTOK.md).`AlternatifStokKart_FID`
- [ALTERNATIFSTOK](../tablolar/ALTERNATIFSTOK.md).`StokKart_FID`
- [ALTSTOK](../tablolar/ALTSTOK.md).`StokKart_FID`
- [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md).`StokKart_FID`
- [ALTSTOKMAMUL](../tablolar/ALTSTOKMAMUL.md).`StokKart_FID`
- [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md).`StokKart2_FID`
- [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md).`StokKart_FID`
- [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md).`StokKart_FID`
- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md).`StokKart_FID`
- [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md).`StokKart2_FID`
- [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md).`StokKart_FID`
- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Alinan_StokKart_FID`
- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Verilen_StokKart_FID`
- [BAKIMMALZEME](../tablolar/BAKIMMALZEME.md).`StokKart_FID`
- [BAKIMONARIM](../tablolar/BAKIMONARIM.md).`StokKart_FID`
- [BARKOD](../tablolar/BARKOD.md).`StokKart_FID`
- [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md).`StokKart_FID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md).`StokKart_FID`
- [DEGISENFIYAT](../tablolar/DEGISENFIYAT.md).`StokKart_FID`
- [DEGISENSATIR](../tablolar/DEGISENSATIR.md).`StokKart_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`StokKart_FID`
- [DEPOLOKASYON](../tablolar/DEPOLOKASYON.md).`StokKart_FID`
- [DEPOSAYDT](../tablolar/DEPOSAYDT.md).`StokKart_FID`
- [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md).`StokKart_FID`
- [EFATURADT](../tablolar/EFATURADT.md).`StokKart_FID`
- [FASON](../tablolar/FASON.md).`StokKart_FID`
- [FASONDT](../tablolar/FASONDT.md).`StokKart_FID`
- [FATURADT](../tablolar/FATURADT.md).`StokKart_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`StokKart_FID`
- [FIFODEGERI](../tablolar/FIFODEGERI.md).`StokKart_FID`
- [FIYAT](../tablolar/FIYAT.md).`StokKart_FID`
- [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md).`StokKart_FID`
- [FIYATLST](../tablolar/FIYATLST.md).`StokKart_FID`
- [FIYAT_DEL](../tablolar/FIYAT_DEL.md).`StokKart_FID`
- [FIYAT_UPT](../tablolar/FIYAT_UPT.md).`StokKart_FID`
- [GELENSIPARISDT](../tablolar/GELENSIPARISDT.md).`StokKart_FID`
- [GELENSTOK](../tablolar/GELENSTOK.md).`StokKart_FID`
- [GRPFIYAT](../tablolar/GRPFIYAT.md).`StokKart_FID`
- [GUNLUKFIYAT](../tablolar/GUNLUKFIYAT.md).`StokKart_FID`
- [GUNLUKFIYATAYARLA](../tablolar/GUNLUKFIYATAYARLA.md).`StokKart2_FID`
- [GUNLUKFIYATAYARLA](../tablolar/GUNLUKFIYATAYARLA.md).`StokKart_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Alinan_StokKart_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Verilen_StokKart_FID`
- [INACTIVALTSTOK](../tablolar/INACTIVALTSTOK.md).`StokKart_FID`
- [LOT](../tablolar/LOT.md).`StokKart_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`StokKart_FID`
- [PERFATURADT](../tablolar/PERFATURADT.md).`StokKart_FID`
- [POMPALAR](../tablolar/POMPALAR.md).`StokKart_FID`
- [POMPARPR](../tablolar/POMPARPR.md).`StokKart_FID`
- [PROMOSYON](../tablolar/PROMOSYON.md).`HediyeStokKart_FID`
- [PROMOSYON](../tablolar/PROMOSYON.md).`StokKart_FID`
- [rpr_ALTSTOKTOPLAMLARI](../tablolar/rpr_ALTSTOKTOPLAMLARI.md).`StokKart_FID`
- [rpr_ALTSTOKTOPLAMLARI2](../tablolar/rpr_ALTSTOKTOPLAMLARI2.md).`StokKart_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS.md).`StokKart_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md).`StokKart_FID`
- [Rpr_STOKALTERNATIFLERI](../tablolar/Rpr_STOKALTERNATIFLERI.md).`AlternatifStokKart_FID`
- [Rpr_STOKALTERNATIFLERI](../tablolar/Rpr_STOKALTERNATIFLERI.md).`StokKart_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md).`StokKart_FID`
- [SERILER](../tablolar/SERILER.md).`StokKart_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`StokKart_FID`
- [SEVKIYATPLANI](../tablolar/SEVKIYATPLANI.md).`StokKart_FID`
- [SEVKKONTROL](../tablolar/SEVKKONTROL.md).`StokKart_FID`
- [SHOWROOMDURUM](../tablolar/SHOWROOMDURUM.md).`StokKart_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`StokKart_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`StokKart_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md).`StokKart2_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md).`StokKart_FID`
- [SPRLOTHAREKET](../tablolar/SPRLOTHAREKET.md).`StokKart_FID`
- [SPSERILER](../tablolar/SPSERILER.md).`StokKart_FID`
- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md).`StokKart_FID`
- [STOKBOYUT](../tablolar/STOKBOYUT.md).`StokKart_FID`
- [STOKDETAYSABLON](../tablolar/STOKDETAYSABLON.md).`StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`StokKart_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`StokKart_FID`
- [StokGrupDurum](../tablolar/StokGrupDurum.md).`StokKart_FID`
- [STOKKARTETIKETDEGER](../tablolar/STOKKARTETIKETDEGER.md).`StokKart_FID`
- [STOKKOLI](../tablolar/STOKKOLI.md).`StokKart_FID`
- [STOKMALFAZLASI](../tablolar/STOKMALFAZLASI.md).`StokKart_FID`
- [STOKMFMIKTAR](../tablolar/STOKMFMIKTAR.md).`StokKart_FID`
- [STOKMUHKOD](../tablolar/STOKMUHKOD.md).`StokKart_FID`
- [STOKNOT](../tablolar/STOKNOT.md).`StokKart_FID`
- [STOKRES](../tablolar/STOKRES.md).`StokKart_FID`
- [STOKRESIM](../tablolar/STOKRESIM.md).`StokKart_FID`
- [STOKURETICIKODU](../tablolar/STOKURETICIKODU.md).`StokKart_FID`
- [STOKUYARI](../tablolar/STOKUYARI.md).`StokKart_FID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md).`StokKart2_FID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md).`StokKart_FID`
- [TOPLUBARKODYAZ](../tablolar/TOPLUBARKODYAZ.md).`StokKart_FID`
- [URETIM](../tablolar/URETIM.md).`StokKart_FID`
- [URETIMDT](../tablolar/URETIMDT.md).`StokKart_FID`
- [URETIMLOTHAREKET](../tablolar/URETIMLOTHAREKET.md).`StokKart_FID`
- [URETIMMAMUL](../tablolar/URETIMMAMUL.md).`StokKart_FID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md).`StokKart_FID`
- [URETIMPLANDT](../tablolar/URETIMPLANDT.md).`StokKart_FID`
- [URETIMPLANMAMUL](../tablolar/URETIMPLANMAMUL.md).`StokKart_FID`
- [URETIMRCT](../tablolar/URETIMRCT.md).`StokKart_FID`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md).`StokKart_FID`
- [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md).`HamStokKart_FID`
- [URETIMRCTMAMUL](../tablolar/URETIMRCTMAMUL.md).`StokKart_FID`
- [URETIMSIPARIS](../tablolar/URETIMSIPARIS.md).`StokKart_FID`
- [WEBMARKAKATEGORI](../tablolar/WEBMARKAKATEGORI.md).`StokKart_FID`
- [WEBSTOKACIKLAMA](../tablolar/WEBSTOKACIKLAMA.md).`StokKart_FID`
- [WEBSTOKDETAY](../tablolar/WEBSTOKDETAY.md).`StokKart_FID`
- [WEBSTOKKATEGORI](../tablolar/WEBSTOKKATEGORI.md).`StokKart_FID`
- [YENIFIYAT](../tablolar/YENIFIYAT.md).`StokKart_FID`
- [__AMAZONSTOK](../tablolar/__AMAZONSTOK.md).`StokKart_FID`
- [__ASAMADT](../tablolar/__ASAMADT.md).`StokKart_FID`
- [__CICEKSEPETIATTRIBUTES](../tablolar/__CICEKSEPETIATTRIBUTES.md).`StokKart_FID`
- [__CICEKSEPETISTOK](../tablolar/__CICEKSEPETISTOK.md).`StokKart_FID`
- [__DEPOTRANSFERDT](../tablolar/__DEPOTRANSFERDT.md).`StokKart_FID`
- [__EFATURAESLESTIR](../tablolar/__EFATURAESLESTIR.md).`StokKart_FID`
- [__EPTT_STOK](../tablolar/__EPTT_STOK.md).`StokKart_FID`
- [__FASON](../tablolar/__FASON.md).`StokKart_FID`
- [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md).`StokKart_FID`
- [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md).`StokKart_FID`
- [__FATURATAKIMDT](../tablolar/__FATURATAKIMDT.md).`StokKart2_FID`
- [__FATURATAKIMDT](../tablolar/__FATURATAKIMDT.md).`StokKart_FID`
- [__GETIRCARSISTOK](../tablolar/__GETIRCARSISTOK.md).`StokKart_FID`
- [__GETIROZELLIK](../tablolar/__GETIROZELLIK.md).`StokKart_FID`
- [__GETIRSTOK](../tablolar/__GETIRSTOK.md).`StokKart_FID`
- [__GG_VARIANTS](../tablolar/__GG_VARIANTS.md).`StokKart_FID`
- [__HBRakipFiyat](../tablolar/__HBRakipFiyat.md).`StokKart_FID`
- [__HBUrunBilgisi](../tablolar/__HBUrunBilgisi.md).`StokKart_FID`
- [__HBUrunFiyat](../tablolar/__HBUrunFiyat.md).`StokKart_FID`
- [__HBUrunRakipDurumu](../tablolar/__HBUrunRakipDurumu.md).`StokKart_FID`
- [__IDEFIX_STOK](../tablolar/__IDEFIX_STOK.md).`StokKart_FID`
- [__MODANISA_STOK](../tablolar/__MODANISA_STOK.md).`StokKart_FID`
- [__PAZARAMA_STOK](../tablolar/__PAZARAMA_STOK.md).`StokKart_FID`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md).`StokKart_FID`
- [__REZERVSTOK_DEL](../tablolar/__REZERVSTOK_DEL.md).`StokKart_FID`
- [__SEFAMERVE_STOK](../tablolar/__SEFAMERVE_STOK.md).`StokKart_FID`
- [__SEPET](../tablolar/__SEPET.md).`StokKart_FID`
- [__SEPETDETAY](../tablolar/__SEPETDETAY.md).`StokKart_FID`
- [__SEPETDETAY_DEL](../tablolar/__SEPETDETAY_DEL.md).`StokKart_FID`
- [__SEPET_DEL](../tablolar/__SEPET_DEL.md).`StokKart_FID`
- [__SiparisDTRct](../tablolar/__SiparisDTRct.md).`StokKart_FID`
- [__SiparisDTTakimRct](../tablolar/__SiparisDTTakimRct.md).`StokKart_FID`
- [__STOKFATURASABLONU](../tablolar/__STOKFATURASABLONU.md).`StokKart_FID`
- [__STOKKARTSEO](../tablolar/__STOKKARTSEO.md).`StokKart_FID`
- [__STOKKARTTAKIMALTERNATIF](../tablolar/__STOKKARTTAKIMALTERNATIF.md).`StokKart_FID`
- [__STOKKARTTAKIMALTERNATIF](../tablolar/__STOKKARTTAKIMALTERNATIF.md).`StokKart_FID2`
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md).`StokKart_FID`
- [__STOKKOLIDETAY](../tablolar/__STOKKOLIDETAY.md).`StokKart_FID`
- [__STOKTETIKLEME](../tablolar/__STOKTETIKLEME.md).`StokKart_FID`
- [__TICIMAXSTOK](../tablolar/__TICIMAXSTOK.md).`StokKart_FID`
- [__TRRakipFiyat](../tablolar/__TRRakipFiyat.md).`StokKart_FID`
- [__TRUrunBilgisi](../tablolar/__TRUrunBilgisi.md).`StokKart_FID`
- [__TRUrunFiyat](../tablolar/__TRUrunFiyat.md).`StokKart_FID`
- [__TRUrunRakipDurumu](../tablolar/__TRUrunRakipDurumu.md).`StokKart_FID`
- [__TYYEMEKSTOK](../tablolar/__TYYEMEKSTOK.md).`StokKart_FID`
- [__TY_ATTRIBUTE](../tablolar/__TY_ATTRIBUTE.md).`StokKart_FID`
- [__TY_STOK](../tablolar/__TY_STOK.md).`StokKart_FID`
- [__URETIM](../tablolar/__URETIM.md).`StokKart_FID`
- [__URETIMDT](../tablolar/__URETIMDT.md).`StokKart_FID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md).`StokKart_FID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md).`StokKart_FID`
- [__URETIMRCTDTDT](../tablolar/__URETIMRCTDTDT.md).`HamStokKart_FID`
- [__WOO_STOK](../tablolar/__WOO_STOK.md).`StokKart_FID`
- [__YEMEKSEPETIOZELLIK](../tablolar/__YEMEKSEPETIOZELLIK.md).`StokKart_FID`
- [__YEMEKSEPETISTOKKART](../tablolar/__YEMEKSEPETISTOKKART.md).`StokKart_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_STOKKART_After_Delete](../triggerlar/TGR_STOKKART_After_Delete.md) | DELETE |  |
| [TGR_STOKKART_InsteadOf_Delete](../triggerlar/TGR_STOKKART_InsteadOf_Delete.md) | DELETE | ✓ |
| [__J_STOK_UPDATE](../triggerlar/__J_STOK_UPDATE.md) | UPDATE |  |
| [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md) | DELETE |  |
| [__STOKKART_Insert](../triggerlar/__STOKKART_Insert.md) | INSERT |  |
| [__STOKKART_Update](../triggerlar/__STOKKART_Update.md) | UPDATE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (4):** [__J_STOK_UPDATE](../triggerlar/__J_STOK_UPDATE.md), [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md), [__STOKKART_Insert](../triggerlar/__STOKKART_Insert.md), [__STOKKART_Update](../triggerlar/__STOKKART_Update.md)
- **Tabloya yazan `__` SP/fonksiyonlar (2):** [__FaturaDTIslemleri](../prosedurler/__FaturaDTIslemleri.md), [__StokSil](../prosedurler/__StokSil.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (34):** [SP$BakimSiparisBeklenenTopla](../prosedurler/SP$BakimSiparisBeklenenTopla.md), [SP$BakimSiparisRezerveTopla](../prosedurler/SP$BakimSiparisRezerveTopla.md), [SP$BakimStokKartRezervToplamlari](../prosedurler/SP$BakimStokKartRezervToplamlari.md), [SP$BakimStokKartToplamlari](../prosedurler/SP$BakimStokKartToplamlari.md), [SP$BakimStokKartToplamlariTek](../prosedurler/SP$BakimStokKartToplamlariTek.md), [SP$BakimStokResimToplamlari](../prosedurler/SP$BakimStokResimToplamlari.md), [SP$DegisenFaturaStokToplamlari](../prosedurler/SP$DegisenFaturaStokToplamlari.md), [SP$DegisenStokFisiStokToplamlari](../prosedurler/SP$DegisenStokFisiStokToplamlari.md), [SP$FaturaAfterInsertTriggerYerine](../prosedurler/SP$FaturaAfterInsertTriggerYerine.md), [SP$FaturaStokToplamlari](../prosedurler/SP$FaturaStokToplamlari.md), [SP$IrsaliyeStokToplamlari](../prosedurler/SP$IrsaliyeStokToplamlari.md), [SP$SiparisDTRezerveBekleyenToplamlari](../prosedurler/SP$SiparisDTRezerveBekleyenToplamlari.md), [SP$StokAlternatifleriniYenidenYaz](../prosedurler/SP$StokAlternatifleriniYenidenYaz.md), [SP$StokFisiStokToplamlari](../prosedurler/SP$StokFisiStokToplamlari.md), [SP$StokUretimdekiMiktarToplami](../prosedurler/SP$StokUretimdekiMiktarToplami.md), [TGR_ALTERNATIFSTOK_After_Delete](../triggerlar/TGR_ALTERNATIFSTOK_After_Delete.md), [TGR_ALTERNATIFSTOK_After_Insert](../triggerlar/TGR_ALTERNATIFSTOK_After_Insert.md), [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md), [TGR_FaturaDT_After_Insert](../triggerlar/TGR_FaturaDT_After_Insert.md), [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md), [TGR_SiparisDT_After_Delete](../triggerlar/TGR_SiparisDT_After_Delete.md), [TGR_SiparisDT_After_Insert](../triggerlar/TGR_SiparisDT_After_Insert.md), [TGR_SiparisDT_After_Update](../triggerlar/TGR_SiparisDT_After_Update.md), [TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md), [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md), [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md), [TGR_STOKKART_InsteadOf_Delete](../triggerlar/TGR_STOKKART_InsteadOf_Delete.md), [TGR_STOKRESIM_After_Delete](../triggerlar/TGR_STOKRESIM_After_Delete.md), [TGR_STOKRESIM_InsteadOf_Insert](../triggerlar/TGR_STOKRESIM_InsteadOf_Insert.md), [TGR_TAKIMURUN_After_Insert&Update](../triggerlar/TGR_TAKIMURUN_After_Insert_Update.md), [TGR_TAKIMURUN_After_InsertUpdate](../triggerlar/TGR_TAKIMURUN_After_InsertUpdate.md), [__FaturaDTIslemleri](../prosedurler/__FaturaDTIslemleri.md), [__J_STOK_UPDATE](../triggerlar/__J_STOK_UPDATE.md), [__StokSil](../prosedurler/__StokSil.md)

**Okuyanlar (110):** [DEPOTOPLAMI](../viewler/DEPOTOPLAMI.md), [FN$AlternatifStoklar](../fonksiyonlar/FN$AlternatifStoklar.md), [FN$AltStokToplamlariniGetir](../fonksiyonlar/FN$AltStokToplamlariniGetir.md), [FN$DepoStokEderleri](../fonksiyonlar/FN$DepoStokEderleri.md), [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md), [FN$FiyatListele](../fonksiyonlar/FN$FiyatListele.md), [FN$GurubunaGoreHareketGoren](../fonksiyonlar/FN$GurubunaGoreHareketGoren.md), [FN$LotHareketListele](../fonksiyonlar/FN$LotHareketListele.md), [FN$LotHareketListele_TumStoklar](../fonksiyonlar/FN$LotHareketListele_TumStoklar.md), [FN$StokBirimGetir](../fonksiyonlar/FN$StokBirimGetir.md), [FN$StokIDleriGetir](../fonksiyonlar/FN$StokIDleriGetir.md), [FN$StokKategorisi](../fonksiyonlar/FN$StokKategorisi.md), [FN$StoklarKategoriListesi](../fonksiyonlar/FN$StoklarKategoriListesi.md), [FN$TakimUrunFiyatHesapla](../fonksiyonlar/FN$TakimUrunFiyatHesapla.md), [FN$VaryantToplamlari](../fonksiyonlar/FN$VaryantToplamlari.md), [Perkon_FiyatGor](../viewler/Perkon_FiyatGor.md), [Perkon_FiyatGor2](../viewler/Perkon_FiyatGor2.md), [SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md), [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md), [SP$AltStokToplamlariniHesaplaWithSiparis](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis.md), [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md), [SP$DegisenStokToplamlari](../prosedurler/SP$DegisenStokToplamlari.md), [SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md), [SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md), [STOKKART](../tablolar/STOKKART.md), [Stok_Fifo](../fonksiyonlar/Stok_Fifo.md), [View_BARKOD](../viewler/View_BARKOD.md), [View_BasitFiyatliAltStokluStokListesi](../viewler/View_BasitFiyatliAltStokluStokListesi.md), [View_BasitFiyatliStokListesi](../viewler/View_BasitFiyatliStokListesi.md), [View_BIRIMCARPANLISTESI](../viewler/View_BIRIMCARPANLISTESI.md), [View_FaturaDTDokum](../viewler/View_FaturaDTDokum.md), [View_FIYAT](../viewler/View_FIYAT.md), [View_FiyatBagla](../viewler/View_FiyatBagla.md), [View_LOT](../viewler/View_LOT.md), [View_RTLSTOKLIST](../viewler/View_RTLSTOKLIST.md), [View_SEVKIYATDT](../viewler/View_SEVKIYATDT.md), [View_StokBakim](../viewler/View_StokBakim.md), [View_StokDevir](../viewler/View_StokDevir.md), [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md), [View_STOKKART](../viewler/View_STOKKART.md), [View_STOKKART_4Web](../viewler/View_STOKKART_4Web.md), [View_StokKategorisi](../viewler/View_StokKategorisi.md), [View_STOKLIST](../viewler/View_STOKLIST.md), [View_STOKOZELLIST](../viewler/View_STOKOZELLIST.md), [View_STOKRESIM_4Web](../viewler/View_STOKRESIM_4Web.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [__AKAKCE](../viewler/__AKAKCE.md), [__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__AltStokMevcutlariniGetir](../fonksiyonlar/__AltStokMevcutlariniGetir.md), [__AltStokMiktarHesapla](../prosedurler/__AltStokMiktarHesapla.md), [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__BarkodAltStokEslesmesiKontrol](../prosedurler/__BarkodAltStokEslesmesiKontrol.md), [__BarkodlaAltStokKaydi](../prosedurler/__BarkodlaAltStokKaydi.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__fiyatDonustur](../prosedurler/__fiyatDonustur.md), [__FIYAT_Update](../triggerlar/__FIYAT_Update.md), [__GeraPOSKategoriyeGoreStoklariGetir](../prosedurler/__GeraPOSKategoriyeGoreStoklariGetir.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GETIR](../viewler/__GETIR.md), [__GETIRCARSI](../viewler/__GETIRCARSI.md), [__GG](../viewler/__GG.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__HayvanCikisStokFisiDTKaydet](../prosedurler/__HayvanCikisStokFisiDTKaydet.md), [__Hayvan_BuyukBasStokFisiCikisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md), [__Hayvan_Kucukbas_StokDegistir](../prosedurler/__Hayvan_Kucukbas_StokDegistir.md), [__Hayvan_Onliste_HayvanSiparisDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanSiparisDetayYaz.md), [__HB](../viewler/__HB.md), [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__IDEFIX](../viewler/__IDEFIX.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__maliyetAl](../prosedurler/__maliyetAl.md), [__MaliyetHesapla](../prosedurler/__MaliyetHesapla.md), [__MODANISA](../viewler/__MODANISA.md), [__N11](../viewler/__N11.md), [__PiyasaDurumAnalizi](../prosedurler/__PiyasaDurumAnalizi.md), [__ProductAlternatives](../viewler/__ProductAlternatives.md), [__ProductCategories](../viewler/__ProductCategories.md), [__ProductImages](../viewler/__ProductImages.md), [__Products](../viewler/__Products.md), [__ProductSizes](../viewler/__ProductSizes.md), [__ProductUnits](../viewler/__ProductUnits.md), [__ProductUnits_FytBrmLst](../viewler/__ProductUnits_FytBrmLst.md), [__ProductWizardValues](../viewler/__ProductWizardValues.md), [__PZRM](../viewler/__PZRM.md), [__REZERVDURUMLARI](../viewler/__REZERVDURUMLARI.md), [__SEFAMERVE](../viewler/__SEFAMERVE.md), [__SiparisKoliAdetBul](../prosedurler/__SiparisKoliAdetBul.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md), [__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md), [__TABLOSEVKIYATBARKOD_INSERT](../triggerlar/__TABLOSEVKIYATBARKOD_INSERT.md), [__TakimStoklariniGetir](../prosedurler/__TakimStoklariniGetir.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md), [__TICIMAX](../viewler/__TICIMAX.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md), [__TrendyolBarkodUret](../prosedurler/__TrendyolBarkodUret.md), [__TY](../viewler/__TY.md), [__TYYEMEK](../viewler/__TYYEMEK.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md), [__View_YEMEKSEPETISTOKKART](../viewler/__View_YEMEKSEPETISTOKKART.md), [__WOO](../viewler/__WOO.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_STOKKART | CLUSTERED | ✓ | ✓ | StokKart_ID |  |
| PK_STOKKART_ | NONCLUSTERED |  |  | DurumKodu | StokKart_ID,STOKKODU,STOKADI,BIRIMA,VarsayilanBirim |
| PK_STOKKART_STOKADI | NONCLUSTERED |  |  | STOKADI,STOKKODU | StokKart_ID,BIRIMA,VarsayilanBirim,DurumKodu |
| PK_STOKKART_STOKKODU | NONCLUSTERED |  |  | STOKKODU | StokKart_ID,STOKADI,BIRIMA,VarsayilanBirim,DurumKodu |
| primary key | NONCLUSTERED |  | ✓ | StokKart_ID |  |
| IX_STOKKART_STOKKODU1 | NONCLUSTERED |  |  | STOKKODU,StokKart_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `4` · max `301965` |
    | Rest·Altın | 100.0% | 124 | min `1` · max `230` |
    | Sip·V1 | 100.0% | 2044 | min `1969` · max `5442` |
    | Rest·V2 | 100.0% | 232 | min `2` · max `3239` |
    | Mezb·V3 | 100.0% | 107 | min `1` · max `5105` |
    | Topt·V8 | 100.0% | 934 | min `11` · max `13967` |
    | eTic·Adım | 100.0% | 1277 | min `3` · max `1346` |
    | eTic·DBMob | 100.0% | 2651 | min `16` · max `8811` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `17136` |
    | Ürt·Zelmira | 100.0% | 1272 | min `1` · max `2400` |
    | Ürt·Brango | 100.0% | 5000 | min `1` · max `15874` |

??? abstract "AltStokSablonu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 33.0% | 106 | min `4` · max `26504` |

??? abstract "StokKategori_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 26.0% | 9 | min `2` · max `336` |
    | Rest·Altın | 99.2% | 10 | min `1` · max `15` |
    | Sip·V1 | 45.5% | 11 | min `1` · max `1017` |
    | Rest·V2 | 98.3% | 21 | min `1` · max `26` |
    | Mezb·V3 | 26.2% | 5 | min `1` · max `1002` |
    | Topt·V8 | 0.1% | 1 | min `1` · max `1` |
    | eTic·DBMob | 1.8% | 16 | min `1` · max `20` |

??? abstract "OZELKOD3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 12.6% | 1 | `255;255;255` (592) |
    | Rest·Altın | 100.0% | 1 | `255;255;255` (124) |
    | Sip·V1 | 0.6% | 1 | `255;255;255` (13) |
    | Rest·V2 | 65.1% | 1 | `255;255;255` (151) |
    | Mezb·V3 | 1.9% | 1 | `255;255;255` (2) |
    | Topt·V8 | 0.3% | 1 | `255;255;255` (3) |

??? abstract "STOKADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4992 | `Mayoral Kız Çocuk Etekli Takım Negro 4936` (2); `Tiffany Breakfast Erkek Bebek Patiksiz Tek Alt Ekru 35007` (2); `DMB Erkek Çocuk Şortlu Takım İndigo M 7773` (2); `Mayoral Kız Çocuk Tişört Vainilla 3016` (2); `Globber One K E-Motion 4 Plus - Işıklı Elektrikli Scooter - …` (2); `Miss Helina 11-15 Yaş Robası Büzgü Fitilli Taşlı Uzun  Abiye…` (2); `Minaga 10-14  Büyük Ceketli Likralı Yelekli Gömlekli PapyTk …` (2); `Minaga 5-9  yaş Küçük  Keten ceket Tişörtlü Aks Takım1692 K …` (2) |
    | Rest·Altın | 100.0% | 124 | `f8ğ t` (1); `Yemek Arkası Ürün Atılabilir.` (1); `Mini İskender Paket` (1); `Et Dürüm` (1); `Süt` (1); `Kaymak` (1); `Salatalık Söğüş` (1); `Kahvaltılık kızartma` (1) |
    | Sip·V1 | 100.0% | 2040 | `TEST STOK ADI` (2); `string` (2); `150X200 PERLA YATAK-STRONG STUCCO` (2); `90X190 BİONİGHT BAŞLIK-STRONG KREM` (2); `MARGARİN` (1); `KDV HARİÇ %10` (1); `KDV DAHİL %10` (1); `KDV HARİÇ %1` (1) |
    | Rest·V2 | 99.6% | 221 | `TAVUK ŞİŞ YARIM` (3); `HAMBURGER` (2); `TAVUK ŞİŞ` (2); `BEYTİ SARMA` (2); `ADANA KEBAP` (2); `ET ŞİŞ` (2); `CİĞER ŞİŞ` (2); `MİDYE` (2) |
    | Mezb·V3 | 100.0% | 103 | `SIĞIR BAĞIRSAK` (3); `SIĞIR KARACİĞER` (2); `KUZU YÜREK` (2); `YENİ DANA KESİM ALT DETAY` (1); `DANA PASTIRMA YEMEKLİK` (1); `DANA KAVURMA` (1); `DİLİMLİ PASTIRMA 250 GR` (1); `FİRE` (1) |
    | Topt·V8 | 100.0% | 873 | `KARTON KÖŞEBENT` (5); `65X65X2550 MM KARTON KÖŞEBENT` (3); `65X65X2500 MM KARTON KÖŞEBENT` (3); `KARTON KÖŞEBENT 30X30X2000X3 MM` (3); `FİYAT FARKI` (3); `İADE` (3); `GRİ MUKAVVA` (3); `GRİ MUKAVVA 700X1000X2,2 MM` (2) |
    | eTic·Adım | 100.0% | 1189 | `-` (81); `CAST FOLYO` (2); `KOLİ BANDI` (2); `SAFİR MASA  70X110 CEVİZ` (2); `ÇOKLU ÇİÇEKLİK - METAL SİYAH RAF BEYAZ` (2); `AHŞAP İKEA ÇİÇEKLİK - CEVİZ` (2); `AHŞAP İKEA ÇİÇEKLİK - BEYAZ` (2); `KÜÇÜK ORTA SEHPA AYAK 45LİK - HAM` (2) |
    | eTic·DBMob | 100.0% | 2613 | `Bix Pb121 Qi2 25w Kablosuz Magsafe Pd 3.0 10000mah Semi-soli…` (5); `Yesido iPhone 16 Pro PC17 Roza Magsafe Standlı Kapak` (5); `Uniq Apple iPhone 17 Pro LifePro Xtreme Classic Magsafe Kapa…` (3); `ESR Apple iPhone 17 Pro Max Classic Hybrid Magsafe Standlı K…` (3); `Yesido iPhone 16 Plus PC17 Roza Magsafe Standlı Kapak` (3); `Yesido iPhone 16 PC17 Roza Magsafe Standlı Kapak -` (3); `Hifuture Futuretour X Bluetooth 5.4 Hybrid Anc Kablosuz Kula…` (2); `Bix Ows2 Bluetooth 5.4 Ergonomik Ear Hook Esnek Kulak Kancal…` (2) |
    | Ürt·Elitra | 100.0% | 4967 | `SOLİN TEKLI METAL REÇETESİ` (2); `SOLİN TEKLI SÜNGER REÇETESİ` (2); `SOLİN TEKLI İSKELET REÇETESİ` (2); `SOLİN 3LU METAL REÇETESİ` (2); `SOLİN 3LU SÜNGER REÇETESİ` (2); `SOLİN 3LU İSKELET REÇETESİ` (2); `TERRA KÖŞE(3(R)+C(125 CM)+3(L))` (2); `30 DNS HAPPY 184*240 BLOK` (2) |
    | Ürt·Zelmira | 100.0% | 1267 | `T.EKSTRALAM 18 mm 210x366 ATLAS ÇAM (FRZ) 1K` (2); `T.EKOLAM 18 mm 210x280 BUZ GRİ (NTR) 1K` (2); `B-230 (8x35x2800mm) 128-A MAT BUTE BEYAZ` (2); `ŞİFONYER` (2); `GENÇ ODASI` (2); `HAM SUNTA` (1); `MDF HAM 210*280*18 mm` (1); `MDF T.Y. 210*280*04 mm` (1) |
    | Ürt·Brango | 100.0% | 4782 | `LAMİNOKS / SARUHAN - ANTRASİT GRİ / RUSTİKLİ 8.MM` (19); `SAC KABARTMA` (10); `LAMİNOKS / SARUHAN - ANTRASİT GRİ / RUSTİKLİ 10.MM` (7); ` LAMİNOKS / SARUHAN - ANTRASİT GRİ / RUSTİKLİ 10.MM` (7); `LAMİNOKS / GRİ MEŞE - ANTRASİT GRİ / RUSTİK / 8.MM` (7); `LAMİNOKS /  ANTRASİT GRİ - GRİ MEŞE / 8.MM` (7); `LAMİNOKS /ANTRASİT GRİ - BEYAZ / 8.MM` (6); `LAMİNOKS / ANTRASİT GRİ - SARUHAN / RUSTİKLİ / 8.MM` (5) |

??? abstract "BIRIMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.1% | 2 | `Adet` (4999); `KG` (1) |
    | Rest·Altın | 100.0% | 1 | `Adet` (124) |
    | Sip·V1 | 99.7% | 3 | `ADET` (2032); `KG` (4); `KOLİ` (2) |
    | Rest·V2 | 100.0% | 2 | `Adet` (231); `Kg` (1) |
    | Mezb·V3 | 100.0% | 2 | `Kg` (104); `Adet` (3) |
    | Topt·V8 | 100.0% | 6 | `Adet` (701); `Kg` (201); `Mt` (19); `M2` (11); `PIECE` (1); `PCS` (1) |
    | eTic·Adım | 99.6% | 17 | `Adet` (990); `Takım` (131); `M2` (53); `Metre` (45); `Kg` (34); `EA` (6); `KOLİ` (2); `METRE` (2) |
    | eTic·DBMob | 100.0% | 2 | `ADET` (2648); `EA` (2) |
    | Ürt·Elitra | 99.5% | 10 | `ADET` (3277); `MT` (917); `TAKIM` (697); `KG` (35); `BLOK` (23); `TOP` (7); `M2` (3); `Bobin` (2) |
    | Ürt·Zelmira | 100.0% | 11 | `Adet` (1187); `METRE` (29); `Takım` (18); `M` (12); `Kg` (11); `mt` (4); `M2` (3); `Metre` (3) |
    | Ürt·Brango | 100.0% | 17 | `Adet` (2763); `ADET(UNIT)` (958); `Kg` (456); `EA` (374); `Takım` (154); `Metre` (136); `Çift` (52); `M2` (37) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `10` (4221); `20` (741); `1` (37) |
    | Rest·Altın | 99.2% | 1 | `10` (123) |
    | Sip·V1 | 59.7% | 3 | `20` (697); `10` (518); `1` (6) |
    | Rest·V2 | 100.0% | 4 | `10` (171); `18` (41); `20` (18); `1` (2) |
    | Mezb·V3 | 56.1% | 4 | `18` (53); `1` (5); `20` (1); `10` (1) |
    | Topt·V8 | 100.0% | 2 | `20` (933); `18` (1) |
    | eTic·Adım | 99.4% | 2 | `10` (992); `20` (277) |
    | eTic·DBMob | 100.0% | 4 | `20` (2645); `18` (3); `10` (2); `8` (1) |
    | Ürt·Elitra | 37.7% | 4 | `10` (966); `20` (919); `8` (23); `18` (7) |
    | Ürt·Zelmira | 99.2% | 2 | `20` (801); `10` (461) |
    | Ürt·Brango | 43.1% | 4 | `20` (3083); `10` (110); `18` (30); `1` (17) |

??? abstract "ALISFIYATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 19.6% | 2201 | `256.49` (18); `589.19` (14); `836` (14); `1194.99` (14); `535.5` (13); `240` (13); `232.375` (12); `1` (12) |
    | Sip·V1 | 0.0% | 1 | `100` (1) |
    | Topt·V8 | 10.0% | 86 | `120` (2); `147` (2); `25` (2); `150` (2); `13.31` (2); `1` (2); `1166.67` (2); `83620` (1) |
    | eTic·Adım | 48.2% | 509 | `8.8` (8); `61.6` (7); `35` (5); `44` (5); `23` (5); `19` (5); `1875` (4); `36.6` (4) |
    | eTic·DBMob | 85.8% | 864 | `10` (85); `12.5` (57); `5` (42); `2.5` (40); `15` (40); `7.5` (38); `11.25` (30); `1.25` (28) |
    | Ürt·Elitra | 20.3% | 933 | `110` (31); `1600` (19); `90` (18); `528` (17); `155` (16); `135` (15); `576` (15); `1500` (12) |
    | Ürt·Zelmira | 33.2% | 368 | `1750` (3); `1500` (3); `0.75` (3); `1125` (3); `1.55` (3); `0.325` (3); `125` (3); `1600` (3) |
    | Ürt·Brango | 32.7% | 1104 | `35` (25); `150` (25); `40` (24); `50` (24); `250` (22); `300` (21); `90` (21); `60` (21) |

??? abstract "SATISFIYATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 28.4% | 2179 | `1999.99` (43); `2199.99` (30); `999.99` (28); `1299.99` (27); `1194.99` (25); `899.99` (23); `1544.99` (22); `799.99` (21) |
    | Rest·Altın | 85.5% | 65 | `90` (6); `50` (4); `200` (4); `160` (4); `40` (3); `240` (3); `70` (3); `150` (3) |
    | Sip·V1 | 0.1% | 2 | `3615.7` (1); `1212` (1) |
    | Rest·V2 | 48.3% | 53 | `250` (7); `350` (5); `75` (5); `675` (4); `650` (4); `750` (4); `300` (4); `900` (4) |
    | Mezb·V3 | 9.3% | 9 | `1` (2); `800` (1); `500` (1); `650` (1); `600` (1); `1150` (1); `1500` (1); `1185` (1) |
    | Topt·V8 | 39.4% | 262 | `22` (17); `20.5` (15); `19` (10); `20` (8); `20.25` (7); `19.75` (7); `21` (6); `23` (5) |
    | eTic·Adım | 40.6% | 431 | `1027.99` (5); `1100` (4); `1336.99` (4); `1130.99` (4); `1000` (3); `300` (3); `4000` (3); `500` (3) |
    | eTic·DBMob | 73.6% | 1376 | `15` (48); `20` (42); `10` (38); `6` (25); `2` (23); `12` (22); `16` (19); `3` (19) |
    | Ürt·Elitra | 7.3% | 413 | `400` (16); `200` (9); `23500` (8); `20000` (5); `250` (5); `7.9716` (4); `9000` (4); `300` (4) |
    | Ürt·Zelmira | 15.4% | 144 | `14000` (5); `11500` (5); `3000` (4); `5000` (3); `8500` (3); `20000` (3); `6000` (3); `40000` (3) |
    | Ürt·Brango | 1.6% | 68 | `1000` (7); `70` (6); `10` (5); `400` (5); `250` (4); `300` (3); `2500` (3); `5` (3) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 67.7% | 2898 | `Mayoral Kız Çocuk Etekli Takım Negro 4936` (2); `Tiffany Breakfast Erkek Bebek Patiksiz Tek Alt Ekru 35007` (2); `DMB Erkek Çocuk Şortlu Takım İndigo M 7773` (2); `Mayoral Kız Çocuk Tişört Vainilla 3016` (2); `Globber One K E-Motion 4 Plus - Işıklı Elektrikli Scooter - …` (2); `Molfix Premium Smartfit Bebek Bezi No:4 86 Adet` (1); `Jadeer Ndrops Kız Çocuk Filet Bot Siyah 31-35 NDROPS` (1); `Jadeer Erkek Çocuk Kar Botu Kahverengi 31-35 SOLMAZ` (1) |
    | Sip·V1 | 46.6% | 949 | `string` (2); `150X200 PERLA YATAK-STRONG STUCCO` (2); `90X190 BİONİGHT BAŞLIK-STRONG KREM` (2); `160X200 VERSAY SOLİT BAZA-RUBON STUCCO` (2); `aaa` (1); `01 YATAK ODASI YAKIMI` (1); `ALTUS AL CM 121460 D ÇAMAŞIR MAKİNESİ` (1); `ALTUS AL CM 101254 D ÇAMAŞIR MAKİNESİ` (1) |
    | Rest·V2 | 0.4% | 1 | `YAPRAK ET DÖNER` (1) |
    | Mezb·V3 | 95.3% | 98 | `SIĞIR BAĞIRSAK` (3); `SIĞIR KARACİĞER` (2); `KUZU YÜREK` (2); `YENİ DANA KESİM ALT DETAY` (1); `DİLİMLİ PASTIRMA 250 GR` (1); `FİRE` (1); `KÖFTE` (1); `KUZU ALTDETAYLI` (1) |
    | Topt·V8 | 0.6% | 6 | `DANIŞMANLIK` (1); ` Door Inner Panel` (1); `30X30X1900X3 MM  KARTON KÖŞEBENT` (1); `BROWN CARDBOARD EDGEGUARD 80x80x2,5x1800MM` (1); `YEŞİL BOBİN 180GR` (1); `KRAFT` (1) |
    | eTic·Adım | 85.7% | 1010 | `ELMAS 3LÜ    ANTRASİT` (14); `-` (4); `STRAFOR LEVHA 100X50CM` (3); `MUTFAK RAFI` (3); `SAFİR 3LÜ    MAVİ` (3); `SAFİR KOL SOL    SİYAH` (3); `FOLYO` (2); `SAFİR MASA HIRDAVAT PAKETİ` (2) |
    | eTic·DBMob | 90.0% | 2346 | `Bix Pb121 Qi2 25w Kablosuz Magsafe Pd 3.0 10000mah Semi-soli…` (5); `Yesido iPhone 16 Pro PC17 Roza Magsafe Standlı Kapak` (5); `Uniq Apple iPhone 17 Pro LifePro Xtreme Classic Magsafe Kapa…` (3); `ESR Apple iPhone 17 Pro Max Classic Hybrid Magsafe Standlı K…` (3); `Yesido iPhone 16 Plus PC17 Roza Magsafe Standlı Kapak` (3); `Yesido iPhone 16 PC17 Roza Magsafe Standlı Kapak -` (3); `DUNSPIN POWERBANK DS-W29` (2); `EVEREST KM-6244 BUNNY MOR RENKLİ TUŞLU KABLOSUZ SET` (2) |
    | Ürt·Elitra | 88.2% | 4321 | `EMEK MENSUCAT` (14); `BEYTİ ALİCE KÖŞE KUMAŞI` (14); `KOLLU MODÜL FONT 90 CM OTURUNCA SAĞ` (13); `KÖŞE MODÜLÜ` (9); `KOLLU MODÜL FONT 90 CM OTURUNCA SOL` (9); `KOLSUZ ARA PARÇA 90 CM` (8); `YENİ ÜRÜNLER İÇİN` (7); `YARMALI KANEPELER İÇİN KULLANILAN ASTAR BEZ` (6) |
    | Ürt·Zelmira | 9.7% | 97 | `CBM = 0,108` (7); `CBM = 0.149` (5); `CBM = 0,262` (5); `CAPPİ SEDİR KARYOLA` (4); `BELLA SEDİR KARYOLA` (3); `CBM = 0,07` (3); `BONNE ŞİFONYER` (2); `PRONTO RANZA BEYAZ-MEŞE` (2) |
    | Ürt·Brango | 64.6% | 3984 | `LAMİNOKS / SARUHAN - ANTRASİT GRİ / RUSTİKLİ 8.MM` (19); `BALCIOĞLU HIRDAVAT` (14); `TAHİRBEYOĞLU AHŞAP` (11); `SAC KABARTMA` (10); `TAHİRBEYOĞLU AHŞAP SAN. VE TİC.` (9); `LAMİNOKS /  ANTRASİT GRİ - GRİ MEŞE / 8.MM` (8); ` LAMİNOKS / SARUHAN - ANTRASİT GRİ / RUSTİKLİ 10.MM` (7); `LAMİNOKS / GRİ MEŞE - ANTRASİT GRİ / RUSTİK / 8.MM` (7) |

??? abstract "GIREN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 38.0% | 86 | `4` (1144); `5` (581); `2` (487); `3` (447); `1` (412); `6` (400); `12` (183); `7` (167) |
    | Sip·V1 | 0.2% | 3 | `1` (2); `6` (1); `3` (1) |
    | Mezb·V3 | 9.3% | 6 | `2` (3); `1` (2); `1235` (2); `5.2` (1); `3` (1); `4` (1) |
    | Topt·V8 | 10.1% | 83 | `1` (7); `66` (2); `2` (2); `120` (2); `45` (2); `15` (2); `3` (1); `147` (1) |
    | eTic·Adım | 95.4% | 527 | `1000` (129); `50` (62); `200` (57); `500` (41); `1001` (27); `1002` (22); `1004` (20); `1005` (19) |
    | eTic·DBMob | 96.2% | 220 | `1` (315); `5` (285); `2` (262); `10` (192); `3` (158); `4` (134); `20` (122); `6` (71) |
    | Ürt·Elitra | 36.3% | 524 | `1` (236); `2` (168); `3` (119); `4` (102); `6` (83); `5` (64); `8` (58); `12` (41) |
    | Ürt·Zelmira | 53.3% | 406 | `1` (49); `2` (27); `5` (17); `4` (13); `30` (9); `12` (7); `6` (6); `8` (6) |
    | Ürt·Brango | 33.4% | 718 | `1` (374); `2` (181); `3` (80); `10` (77); `4` (67); `5` (65); `20` (52); `100` (41) |

??? abstract "CIKAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 29.4% | 77 | `1` (771); `2` (757); `4` (678); `3` (640); `5` (371); `6` (237); `7` (147); `8` (97) |
    | Rest·Altın | 88.7% | 91 | `5` (6); `2` (4); `1` (3); `-1` (3); `9` (2); `4` (2); `3` (2); `6` (2) |
    | Sip·V1 | 0.7% | 8 | `1` (4); `2` (3); `3` (2); `19` (1); `20` (1); `11` (1); `5` (1); `7` (1) |
    | Rest·V2 | 52.6% | 92 | `1` (10); `6` (4); `3` (3); `159` (3); `70` (3); `8` (3); `14` (2); `58` (2) |
    | Mezb·V3 | 10.3% | 6 | `1` (5); `2` (2); `2.01` (1); `3` (1); `4` (1); `1235` (1) |
    | Topt·V8 | 46.0% | 343 | `1000` (17); `2000` (10); `500` (7); `600` (6); `1500` (5); `5000` (5); `2500` (5); `3000` (5) |
    | eTic·Adım | 64.8% | 361 | `1` (61); `2` (40); `3` (32); `4` (24); `5` (20); `8` (19); `6` (19); `15` (12) |
    | eTic·DBMob | 78.6% | 189 | `1` (379); `2` (272); `5` (157); `3` (137); `4` (120); `10` (81); `6` (81); `20` (64) |
    | Ürt·Elitra | 29.3% | 525 | `2` (178); `1` (161); `3` (95); `4` (91); `8` (71); `6` (58); `5` (48); `12` (36) |
    | Ürt·Zelmira | 17.0% | 98 | `1` (22); `2` (8); `3` (8); `14` (8); `10` (8); `7` (7); `8` (5); `6` (5) |
    | Ürt·Brango | 2.3% | 108 | `74` (7); `1` (7); `8` (6); `20` (5); `15` (3); `17` (3); `52` (2); `480` (2) |

??? abstract "MINSTOK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.6% | 1 | `1` (75) |
    | eTic·Adım | 1.3% | 1 | `20` (17) |
    | eTic·DBMob | 0.0% | 1 | `1` (1) |
    | Ürt·Elitra | 0.0% | 0 | min `50` · max `50` |
    | Ürt·Zelmira | 0.1% | 1 | `40` (1) |

??? abstract "MAXSTOK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | `1` (1) |
    | Ürt·Elitra | 0.0% | 0 | min `500` · max `500` |
    | Ürt·Zelmira | 0.1% | 1 | `40` (1) |

??? abstract "FIYATA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 51.0% | 671 | `1999.99` (61); `2199.99` (41); `999.99` (29); `1194.99` (29); `1689.99` (25); `2799.99` (24); `899.99` (23); `1404.99` (23) |
    | Rest·Altın | 91.9% | 53 | `1` (30); `25` (7); `65` (6); `60` (5); `55` (5); `30` (5); `20` (4); `75` (3) |
    | Sip·V1 | 39.0% | 375 | `6342` (10); `6431` (10); `6552` (10); `6464` (10); `1233` (7); `2462` (7); `2430` (7); `3490` (7) |
    | Mezb·V3 | 0.9% | 1 | `500` (1) |
    | eTic·DBMob | 57.9% | 167 | `15` (103); `20` (68); `8` (63); `25` (53); `16` (50); `5` (45); `30` (45); `7.5` (44) |
    | Ürt·Elitra | 3.7% | 21 | `1670` (49); `3.7` (20); `3600` (9); `6154` (8); `8698` (7); `5.6` (5); `4257` (4); `7890` (4) |

??? abstract "FIYATB"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 48.9% | 855 | `2279.99` (45); `2507.99` (20); `2849.99` (18); `1761.29` (17); `3191.99` (16); `2051.99` (15); `1312.51` (15); `2739.99` (14) |
    | Sip·V1 | 3.9% | 75 | `1498` (2); `7285` (2); `3534` (2); `5857` (2); `3942` (1); `3660` (1); `7085` (1); `6691` (1) |
    | eTic·DBMob | 59.2% | 128 | `20` (191); `10` (157); `15` (108); `30` (87); `5` (81); `25` (77); `50` (53); `35` (53) |
    | Ürt·Elitra | 2.0% | 8 | `7606` (23); `5844` (9); `1123` (8); `2680` (7); `6154` (4); `1354` (2); `6030` (1); `5250` (1) |

??? abstract "FIYATC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 46.9% | 636 | `1999.99` (60); `2199.99` (43); `999.99` (30); `1194.99` (30); `1689.99` (28); `1544.99` (23); `1404.99` (23); `2499.99` (21) |
    | Sip·V1 | 3.9% | 75 | `1484` (2); `7073` (2); `3467` (2); `5802` (2); `3867` (1); `3590` (1); `6565` (1); `6879` (1) |
    | eTic·DBMob | 55.9% | 543 | `12` (53); `6` (34); `10` (32); `15` (30); `9` (27); `11` (22); `13` (21); `10.8` (20) |
    | Ürt·Elitra | 5.8% | 84 | `5` (18); `5.1` (14); `5.6` (13); `2.87` (12); `5.5` (10); `2.35` (8); `1235` (8); `2.5` (7) |

??? abstract "FIYATD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 45.5% | 787 | `918.82` (37); `589.19` (29); `417.2` (28); `1010.71` (27); `490.91` (20); `540.05` (17); `350` (15); `441.77` (15) |
    | Sip·V1 | 3.5% | 68 | `1470` (2); `6938` (2); `3434` (2); `5748` (2); `3830` (1); `3557` (1); `6503` (1); `6748` (1) |
    | eTic·DBMob | 44.3% | 407 | `750` (33); `199` (28); `1000` (25); `499` (24); `399` (24); `650` (22); `99` (22); `1500` (21) |
    | Ürt·Elitra | 0.4% | 2 | `6030` (3); `5.5` (1) |

??? abstract "FIYATE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 40.5% | 647 | `1999.99` (58); `2199.99` (41); `1689.99` (29); `1194.99` (29); `999.99` (23); `2399.99` (22); `1544.99` (22); `2499.99` (21) |
    | Sip·V1 | 3.5% | 68 | `1456` (2); `6873` (2); `3402` (2); `5694` (2); `3794` (1); `3523` (1); `6442` (1); `6684` (1) |
    | eTic·DBMob | 26.7% | 250 | `750` (29); `399` (26); `499` (22); `199` (21); `599` (19); `1500` (15); `99` (15); `1000` (14) |
    | Ürt·Elitra | 1.1% | 4 | `7606` (20); `6546` (2); `4650` (2); `7758` (1) |

??? abstract "FIYATF"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 36.2% | 486 | `2199.99` (67); `1999.99` (63); `2299.99` (38); `1799.99` (36); `999.99` (34); `2499.99` (33); `1899.99` (27); `2599.99` (27) |
    | Sip·V1 | 3.5% | 68 | `1430` (2); `6808` (2); `3370` (2); `5591` (2); `3759` (1); `3491` (1); `6382` (1); `6621` (1) |
    | eTic·DBMob | 10.9% | 119 | `399` (14); `750` (11); `499` (11); `599` (11); `99` (11); `990` (8); `1500` (7); `1100` (7) |
    | Ürt·Elitra | 0.5% | 1 | `7426` (2) |

??? abstract "FIYATG"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 17.0% | 80 | `2199.99` (6); `689.99` (6); `1999.99` (4); `2699.99` (4); `2399.99` (3); `1404.99` (3); `1544.99` (3); `899.99` (3) |
    | Sip·V1 | 3.5% | 68 | `1404` (2); `6745` (2); `3309` (2); `5491` (2); `3691` (1); `3427` (1); `6266` (1); `6560` (1) |
    | eTic·DBMob | 5.8% | 87 | `399` (11); `999` (8); `499` (8); `599` (6); `699` (5); `990` (5); `750` (5); `899` (4) |
    | Ürt·Elitra | 0.3% | 0 | min `401.88` · max `2979` |

??? abstract "FIYATH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 21.3% | 35 | `1999.99` (3); `799.99` (3); `999.99` (2); `449.99` (2); `2199.99` (1); `899.99` (1); `1099.99` (1); `499.99` (1) |
    | Sip·V1 | 2.7% | 54 | `6623` (2); `3250` (2); `3625` (1); `3366` (1); `6154` (1); `6441` (1); `6083` (1); `2119` (1) |
    | eTic·DBMob | 7.3% | 102 | `750` (9); `1500` (8); `2500` (6); `650` (6); `599` (6); `499` (6); `550` (5); `1250` (5) |
    | Ürt·Elitra | 0.3% | 1 | `6752` (3) |

??? abstract "DOVIZTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (124) |
    | Sip·V1 | 100.0% | 1 | `TL` (2044) |
    | Rest·V2 | 100.0% | 1 | `TL` (232) |
    | Mezb·V3 | 100.0% | 1 | `TL` (107) |
    | Topt·V8 | 100.0% | 1 | `TL` (934) |
    | eTic·Adım | 100.0% | 3 | `TL` (1269); `$` (7); `€` (1) |
    | eTic·DBMob | 100.0% | 3 | `$` (2459); `TL` (191); `£` (1) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (4664); `$` (336) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (1272) |
    | Ürt·Brango | 100.0% | 4 | `TL` (4980); `$` (17); `€` (2); `£` (1) |

??? abstract "BARKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 29.9% | 2373 | `[13 hane]` (2123); `[12 hane]` (102); `[8 hane]` (62); `[12 haneli numara]` (18); `[13 haneli numara]` (14); `[14 hane]` (7); `[10 haneli numara]` (6); `[9 hane]` (5) |
    | Sip·V1 | 0.7% | 14 | `[13 hane]` (2); `113` (1); `1234` (1); `testBarkod123` (1); `test` (1); `111` (1); `20` (1); `[12 hane]` (1) |
    | Mezb·V3 | 8.4% | 9 | `[7 hane]` (5); `[13 hane]` (4) |
    | Topt·V8 | 0.1% | 1 | `[13 hane]` (1) |
    | eTic·Adım | 0.1% | 1 | `02` (1) |
    | eTic·DBMob | 81.7% | 2166 | `[13 hane]` (2079); `[12 hane]` (27); `[15 hane]` (6); `[14 hane]` (4); ` [13 hane]` (3); `tr[11 hane]` (1); `red3221f[8 hane]` (1); `at[13 hane]` (1) |

??? abstract "FIFOMALIYETI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.8% | 0 | min `0` · max `3500` |
    | Ürt·Elitra | 6.6% | 45 | `35.171302` (25); `16.764095` (18); `18.571428` (13); `1.129331` (12); `22.1997` (9); `10` (5); `6.756772` (4); `98.246355` (4) |

??? abstract "ENVANTEREDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 4.2% | 85 | `93179.684` (1); `106907.684` (1); `14719.333712` (1); `374624` (1); `812825` (1); `278800` (1); `367712.88` (1); `296141.52` (1) |
    | Rest·V2 | 0.4% | 1 | `-289390` (1) |
    | Topt·V8 | 1.4% | 13 | `-11127300` (1); `128520` (1); `2800` (1); `4300` (1); `-10302` (1); `26121.5` (1); `4886.1` (1); `-243593` (1) |
    | eTic·Adım | 0.6% | 8 | `14166.67` (1); `556018.9778` (1); `4119.99996` (1); `424916.833569` (1); `-210900` (1); `-1800` (1); `72520.34598` (1); `98640.634248` (1) |
    | eTic·DBMob | 20.7% | 476 | `150` (5); `50` (5); `1145.85` (5); `1875` (4); `109.2` (4); `85.8` (4); `100` (4); `20` (4) |
    | Ürt·Elitra | 2.6% | 1 | `765129.019863` (1) |
    | Ürt·Zelmira | 5.3% | 67 | `1400` (1); `341.67` (1); `383.33` (1); `3121.470358` (1); `13125` (1); `23237.5011` (1); `1608.33` (1); `2558.33` (1) |
    | Ürt·Brango | 0.3% | 20 | `10080` (1); `310000` (1); `900` (1); `268510` (1); `3000` (1); `43545444.6` (1); `3583800` (1); `1150` (1) |

??? abstract "URETICIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 86.6% | 3889 | `[8 hane]` (12); `GP[7 hane]` (8); `855.P.770` (8); `[7 hane]` (7); `SOLMAZ` (6); `SS[10 haneli numara]` (6); `4416` (5); `4422` (5) |
    | Sip·V1 | 12.6% | 256 | `[10 hane]` (224); `[12 hane]` (22); `152.OC.0045` (2); `BA3T00` (1); `BA2T00` (1); `BA1T00` (1); `BC1T00` (1); `BA9T00` (1) |
    | eTic·DBMob | 0.0% | 1 | `[13 hane]` (1) |
    | Ürt·Elitra | 0.2% | 2 | `ÖRNEK BEZ-BOYTEKS` (3); `SPRİNG DESİGN:92036` (1) |
    | Ürt·Zelmira | 4.6% | 25 | `R-02` (22); `P-04` (7); `CP-06` (3); `P-05` (3); `L-02` (3); `C-04` (1); `E-06` (1); `E-05` (1) |
    | Ürt·Brango | 21.8% | 751 | `ARK - 002` (23); `BRG-3105` (10); `ARK - 029` (9); `BRG-3034` (7); `Charmensse` (6); `Brango Fas` (5); `ARK - 020` (5); `AB-1003` (5) |

??? abstract "KDVDURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 49.8% | 1 | `Kdv_H` (2639) |
    | Sip·V1 | 88.3% | 3 | `Kdv_H` (1801); `Kdv_D` (3); `a` (1) |
    | Rest·V2 | 0.4% | 1 | `Kdv_H` (1) |
    | Mezb·V3 | 4.7% | 1 | `Kdv_H` (5) |
    | Topt·V8 | 77.2% | 1 | `Kdv_H` (721) |
    | eTic·Adım | 8.2% | 1 | `Kdv_H` (105) |
    | eTic·DBMob | 87.4% | 1 | `Kdv_H` (2317) |
    | Ürt·Elitra | 14.8% | 1 | `Kdv_H` (471) |
    | Ürt·Zelmira | 100.0% | 3 | `Hariç` (1213); `Kdv_H` (39); `Dahil` (20) |
    | Ürt·Brango | 5.3% | 1 | `Kdv_H` (384) |

??? abstract "STOKKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | `069677` (1); `069676` (1); `069675` (1); `069674` (1); `069673` (1); `069672` (1); `069671` (1); `069670` (1) |
    | Rest·Altın | 100.0% | 124 | `STTM00000/00001` (1); `STK-000076` (1); `STK-000075` (1); `STK-000074` (1); `STK-000073` (1); `STK-000072` (1); `STK-000071` (1); `STK-000070` (1) |
    | Sip·V1 | 100.0% | 2044 | `FİS00014` (1); `FİS00013` (1); `FİS00012` (1); `FİS00011` (1); `FİS00010` (1); `FİS00009` (1); `FİS00008` (1); `string` (1) |
    | Rest·V2 | 100.0% | 232 | `STTM00000/00232` (1); `STTM00000/00231` (1); `STTM00000/00230` (1); `STTM00000/00229` (1); `STTM00000/00228` (1); `STTM00000/00227` (1); `STTM00000/00226` (1); `STTM00000/00225` (1) |
    | Mezb·V3 | 100.0% | 107 | `00029` (1); `00028` (1); `00027` (1); `00026` (1); `00025` (1); `00024` (1); `00023` (1); `00022` (1) |
    | Topt·V8 | 100.0% | 934 | `GRK[7 hane]` (2); `ENB[9 hane]` (2); `STTM00000/00002` (1); `STTM00000/00001` (1); `RLK25/2,5` (1); `İŞB` (1); `GRK301011` (1); `ENB60143` (1) |
    | eTic·Adım | 100.0% | 1276 | `152.516.039` (2); `152.20.22` (1); `152.20.21` (1); `152.20.20` (1); `152.20.19` (1); `152.01.066` (1); `152.01.065` (1); `152.01.064` (1) |
    | eTic·DBMob | 100.0% | 2651 | `001321` (1); `001320` (1); `001319` (1); `001318` (1); `001317` (1); `001316` (1); `001315` (1); `001314` (1) |
    | Ürt·Elitra | 100.0% | 5000 | `S-007680` (1); `S-007679` (1); `S-007678` (1); `S-007677` (1); `S-007676` (1); `S-007675` (1); `S-007674` (1); `S-007673` (1) |
    | Ürt·Zelmira | 100.0% | 1272 | `150.101.325` (1); `150.101.324` (1); `150.101.323` (1); `150.101.322` (1); `150.101.321` (1); `150.101.320` (1); `152.001.034` (1); `150.102.260` (1) |
    | Ürt·Brango | 100.0% | 4937 | `150.14.1772` (2); `150.14.1741` (2); `150.23.371` (2); `150.23.370` (2); `150.14.1495` (2); `150.14.1493` (2); `150.23.288` (2); `150.23.286` (2) |

??? abstract "TEVKIFAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.1% | 1 | `1` (4893) |
    | Rest·Altın | 100.0% | 1 | `1` (124) |
    | Sip·V1 | 100.0% | 1 | `1` (2044) |
    | Mezb·V3 | 33.6% | 1 | `1` (36) |
    | Topt·V8 | 19.6% | 1 | `1` (183) |
    | eTic·Adım | 99.9% | 1 | `1` (1276) |
    | eTic·DBMob | 96.6% | 1 | `1` (2561) |
    | Ürt·Elitra | 39.2% | 1 | `1` (2847) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1272) |
    | Ürt·Brango | 100.0% | 1 | `1` (4999) |

??? abstract "KDVDURUMU2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 48.0% | 1 | `Kdv_H` (2639) |
    | Sip·V1 | 88.1% | 2 | `Kdv_H` (1797); `Kdv_D` (3) |
    | Rest·V2 | 0.4% | 1 | `Kdv_H` (1) |
    | Mezb·V3 | 4.7% | 1 | `Kdv_H` (5) |
    | Topt·V8 | 77.2% | 1 | `Kdv_H` (721) |
    | eTic·Adım | 8.2% | 1 | `Kdv_H` (105) |
    | eTic·DBMob | 87.4% | 1 | `Kdv_H` (2317) |
    | Ürt·Elitra | 14.8% | 1 | `Kdv_H` (471) |
    | Ürt·Zelmira | 100.0% | 3 | `Hariç` (1213); `Kdv_H` (39); `Dahil` (20) |
    | Ürt·Brango | 5.3% | 1 | `Kdv_H` (384) |

??? abstract "RETAILGRUP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `1` · max `2` |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 3 | `ST_TicariMal` (4998); `ST_Demirbas` (1); `ST_TuketimMali` (1) |
    | Rest·Altın | 100.0% | 1 | `ST_TicariMal` (124) |
    | Sip·V1 | 100.0% | 3 | `ST_TicariMal` (2042); `string` (1); `a` (1) |
    | Rest·V2 | 100.0% | 1 | `ST_TicariMal` (232) |
    | Mezb·V3 | 100.0% | 1 | `ST_TicariMal` (107) |
    | Topt·V8 | 100.0% | 2 | `ST_TicariMal` (933); `ST_TuketimMali` (1) |
    | eTic·Adım | 100.0% | 4 | `ST_TicariMal` (1256); `ST_Mamul` (15); `ST_YariMamul` (5); `ST_TuketimMali` (1) |
    | eTic·DBMob | 100.0% | 1 | `ST_TicariMal` (2651) |
    | Ürt·Elitra | 100.0% | 6 | `ST_YariMamul` (2297); `ST_TicariMal` (1469); `ST_Mamul` (881); `ST_HamMadde` (276); `ST_Demirbas` (75); `ST_TuketimMali` (2) |
    | Ürt·Zelmira | 100.0% | 4 | `ST_HamMadde` (661); `ST_TicariMal` (593); `ST_YariMamul` (10); `ST_Demirbas` (8) |
    | Ürt·Brango | 100.0% | 5 | `ST_TicariMal` (4217); `ST_HamMadde` (700); `ST_YariMamul` (56); `ST_Mamul` (26); `ST_Demirbas` (1) |

??? abstract "BirimTanim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `1` · max `9` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 2 | min `0` · max `4` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 100.0% | 3 | min `1` · max `3` |
    | Topt·V8 | 100.0% | 6 | min `1` · max `8` |
    | eTic·Adım | 100.0% | 11 | min `1` · max `20` |
    | eTic·DBMob | 100.0% | 2 | min `1` · max `4` |
    | Ürt·Elitra | 100.0% | 9 | min `1` · max `14` |
    | Ürt·Zelmira | 100.0% | 11 | min `1` · max `12` |
    | Ürt·Brango | 100.0% | 16 | min `1` · max `1019` |

??? abstract "BIRIMTANIMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.1% | 3 | `[9 hane]` (4442); `Adet` (557); `09` (1) |
    | Rest·Altın | 100.0% | 1 | `Adet` (124) |
    | Sip·V1 | 100.0% | 6 | `01` (2022); `ADET` (12); `KG` (5); `string` (2); `02` (2); `KOLİ` (1) |
    | Rest·V2 | 100.0% | 2 | `Adet` (231); `Kg` (1) |
    | Mezb·V3 | 100.0% | 3 | `Kg` (104); `03` (2); `test` (1) |
    | Topt·V8 | 100.0% | 8 | `01` (699); `02` (200); `05` (19); `04` (11); `Adet` (2); `Kg` (1); `06` (1); `07` (1) |
    | eTic·Adım | 95.4% | 11 | `01` (949); `03` (131); `06` (52); `04` (39); `02` (31); `13` (6); `05` (5); `15` (2) |
    | eTic·DBMob | 100.0% | 2 | `01` (2649); `3` (2) |
    | Ürt·Elitra | 100.0% | 9 | `ADET` (3310); `MT` (919); `TAKIM` (677); `KG` (38); `BLOK` (23); `M3` (21); `TOP` (7); `TNK` (3) |
    | Ürt·Zelmira | 100.0% | 11 | `01` (1187); `1` (29); `6` (18); `9` (12); `2` (11); `7` (4); `3` (3); `8` (3) |
    | Ürt·Brango | 100.0% | 16 | `01` (2763); `13` (958); `03` (456); `15` (374); `08` (154); `06` (138); `02` (52); `05` (37) |

??? abstract "BIRIMTANIMADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.2% | 2 | `Adet` (4999); `KG` (1) |
    | Rest·Altın | 100.0% | 1 | `Adet` (124) |
    | Sip·V1 | 100.0% | 5 | `ADET` (2035); `KG` (5); `string` (2); `adet` (1); `KOLİ` (1) |
    | Rest·V2 | 100.0% | 2 | `Adet` (231); `Kg` (1) |
    | Mezb·V3 | 100.0% | 3 | `Kg` (104); `Adet` (2); `test` (1) |
    | Topt·V8 | 100.0% | 6 | `Adet` (701); `Kg` (201); `Mt` (19); `M2` (11); `PIECE` (1); `PCS` (1) |
    | eTic·Adım | 95.4% | 11 | `Adet` (949); `Takım` (131); `M2` (52); `Metre` (39); `Kg` (31); `EA` (6); `M3` (5); `KOLİ` (2) |
    | eTic·DBMob | 100.0% | 2 | `ADET` (2649); `EA` (2) |
    | Ürt·Elitra | 100.0% | 9 | `ADET` (3310); `MT` (919); `TAKIM` (677); `KG` (38); `BLOK` (23); `M3` (21); `TOP` (7); `TNK` (3) |
    | Ürt·Zelmira | 100.0% | 11 | `Adet` (1187); `Birim Set - 1` (29); `Birim Set - 6` (18); `Birim Set - 9` (12); `Birim Set - 2` (11); `Birim Set - 7` (4); `Birim Set - 3` (3); `Birim Set - 8` (3) |
    | Ürt·Brango | 100.0% | 16 | `Adet` (2763); `ADET(UNIT)` (958); `Kg` (456); `EA` (374); `Takım` (154); `Metre` (138); `Çift` (52); `M2` (37) |

??? abstract "OzelKod1_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.1% | 125 | min `0` · max `42363` |
    | Sip·V1 | 97.2% | 123 | min `94` · max `2438` |
    | Mezb·V3 | 5.6% | 1 | min `3` · max `3` |
    | eTic·Adım | 65.8% | 33 | min `0` · max `217` |
    | Ürt·Elitra | 45.8% | 28 | min `0` · max `1426` |
    | Ürt·Zelmira | 33.8% | 23 | min `15` · max `63` |
    | Ürt·Brango | 4.7% | 5 | min `0` · max `496` |

??? abstract "OzelKod2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 32.2% | 6 | min `0` · max `41996` |
    | Sip·V1 | 35.0% | 7 | min `1342` · max `1350` |
    | Mezb·V3 | 5.6% | 1 | min `4` · max `4` |
    | eTic·Adım | 68.1% | 32 | min `0` · max `134` |
    | Ürt·Elitra | 0.0% | 1 | min `0` · max `263` |
    | Ürt·Zelmira | 33.2% | 5 | min `1` · max `57` |
    | Ürt·Brango | 0.5% | 2 | min `0` · max `396` |

??? abstract "OzelKod3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 31.1% | 4 | min `460` · max `42365` |
    | Sip·V1 | 35.0% | 2 | min `1348` · max `1349` |
    | eTic·Adım | 42.0% | 20 | min `0` · max `218` |
    | Ürt·Brango | 2.5% | 3 | min `0` · max `618` |

??? abstract "OzelKod4_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.9% | 2 | min `0` · max `42013` |

??? abstract "OzelKod5_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 6.9% | 3 | min `0` · max `42311` |
    | Mezb·V3 | 5.6% | 1 | min `5` · max `5` |

??? abstract "VarsayilanBirim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.2% | 2 | `Adet` (4999); `KG` (1) |
    | Rest·Altın | 100.0% | 1 | `Adet` (124) |
    | Sip·V1 | 100.0% | 5 | `ADET` (2032); `KG` (4); `string` (4); `KOLİ` (2); `adet` (1) |
    | Rest·V2 | 100.0% | 2 | `Adet` (231); `Kg` (1) |
    | Mezb·V3 | 100.0% | 2 | `Kg` (104); `Adet` (3) |
    | Topt·V8 | 100.0% | 7 | `Adet` (700); `Kg` (201); `Mt` (19); `M2` (11); `PIECE` (1); `PCS` (1); `KG` (1) |
    | eTic·Adım | 99.6% | 17 | `Adet` (998); `Takım` (131); `Metre` (45); `M2` (44); `Kg` (34); `EA` (6); `KOLİ` (2); `M3` (2) |
    | eTic·DBMob | 100.0% | 2 | `ADET` (2649); `EA` (2) |
    | Ürt·Elitra | 99.6% | 10 | `ADET` (3281); `MT` (920); `TAKIM` (699); `KG` (36); `BLOK` (23); `TOP` (7); `M3` (5); `BOBİN` (2) |
    | Ürt·Zelmira | 100.0% | 11 | `Adet` (1187); `METRE` (29); `Takım` (18); `M` (12); `Kg` (11); `mt` (4); `M2` (3); `Metre` (3) |
    | Ürt·Brango | 99.8% | 17 | `Adet` (2763); `ADET(UNIT)` (958); `Kg` (456); `EA` (374); `Takım` (154); `Metre` (136); `Çift` (52); `M2` (37) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `2` (4408); `1` (588) |
    | Rest·Altın | 100.0% | 2 | `2` (123); `1` (1) |
    | Sip·V1 | 99.8% | 2 | `2` (1481); `1` (558) |
    | Rest·V2 | 100.0% | 2 | `2` (214); `1` (18) |
    | Mezb·V3 | 100.0% | 2 | `2` (91); `1` (16) |
    | Topt·V8 | 100.0% | 2 | `2` (873); `1` (61) |
    | eTic·Adım | 100.0% | 2 | `2` (1096); `1` (181) |
    | eTic·DBMob | 98.9% | 2 | `2` (1909); `1` (714) |
    | Ürt·Elitra | 100.0% | 2 | `2` (4444); `1` (556) |
    | Ürt·Zelmira | 100.0% | 2 | `2` (1030); `1` (242) |
    | Ürt·Brango | 100.0% | 2 | `2` (2687); `1` (2313) |

??? abstract "_Adet"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `1` · max `10` |
    | eTic·DBMob | 2.4% | 48 | `1` (5); `3` (5); `5` (4); `2` (3); `8` (3); `6` (2); `17` (1); `42` (1) |

??? abstract "WebteYayinla"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 22.9% | 1 | `1` (1478) |
    | Sip·V1 | 0.2% | 1 | `1` (5) |

??? abstract "Markasi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 80.3% | 122 | min `74` · max `42372` |
    | Sip·V1 | 98.3% | 14 | min `92` · max `2427` |
    | Mezb·V3 | 43.9% | 1 | min `1034` · max `1034` |
    | eTic·Adım | 0.5% | 3 | min `155` · max `187` |
    | eTic·DBMob | 23.6% | 47 | min `5` · max `225` |
    | Ürt·Elitra | 0.6% | 1 | min `3` · max `3` |

??? abstract "ResimSayisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 39.5% | 24 | `3` (445); `4` (327); `1` (299); `5` (138); `2` (89); `6` (83); `15` (45); `7` (38) |
    | eTic·DBMob | 2.2% | 2 | `1` (55); `2` (3) |
    | Ürt·Elitra | 5.5% | 5 | `1` (290); `2` (72); `3` (16); `5` (5); `4` (5) |
    | Ürt·Zelmira | 0.2% | 2 | `1` (1); `2` (1) |
    | Ürt·Brango | 19.2% | 3 | `1` (925); `2` (11); `3` (1) |

??? abstract "REZERVMIKAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 2 | `1` (4); `2` (1) |
    | Sip·V1 | 40.4% | 163 | `1` (93); `2` (59); `3` (58); `4` (42); `5` (37); `7` (34); `8` (31); `10` (30) |
    | Mezb·V3 | 4.7% | 5 | `45.22` (1); `200` (1); `20` (1); `50` (1); `1` (1) |
    | Topt·V8 | 0.3% | 3 | `4851.22` (1); `1` (1); `10000` (1) |
    | eTic·Adım | 0.7% | 3 | `2` (5); `1` (3); `4` (1) |
    | eTic·DBMob | 1.4% | 6 | `1` (30); `2` (4); `4` (1); `8` (1); `3` (1); `5` (1) |
    | Ürt·Elitra | 3.0% | 20 | `1` (71); `2` (37); `3` (22); `5` (21); `4` (18); `6` (11); `9` (7); `13` (5) |
    | Ürt·Zelmira | 1.8% | 4 | `1` (17); `10` (4); `2` (1); `14` (1) |
    | Ürt·Brango | 0.2% | 15 | `16` (2); `3` (1); `1253` (1); `28` (1); `1160` (1); `73` (1); `635` (1); `5026` (1) |

??? abstract "MEVCUT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 28.1% | 83 | `1` (837); `2` (637); `3` (407); `4` (332); `-1` (193); `5` (134); `6` (92); `7` (70) |
    | Rest·Altın | 88.7% | 91 | `-5` (6); `-2` (4); `-1` (3); `1` (3); `-9` (2); `-4` (2); `-3` (2); `-6` (2) |
    | Sip·V1 | 0.8% | 10 | `-1` (4); `-2` (3); `-3` (2); `-13` (1); `-20` (1); `1` (1); `-10` (1); `-5` (1) |
    | Rest·V2 | 52.6% | 92 | `-1` (10); `-6` (4); `-3` (3); `-159` (3); `-70` (3); `-8` (3); `-14` (2); `-58` (2) |
    | Mezb·V3 | 14.0% | 7 | `-1` (4); `2` (3); `1` (3); `-2` (2); `-2.01` (1); `3.2` (1); `1235` (1) |
    | Topt·V8 | 48.0% | 360 | `-1000` (17); `-2000` (10); `-500` (7); `1` (6); `-1500` (5); `-5000` (5); `-2500` (5); `-3000` (5) |
    | eTic·Adım | 97.3% | 548 | `1000` (149); `200` (67); `999` (47); `500` (45); `50` (44); `998` (31); `997` (25); `100` (15) |
    | eTic·DBMob | 46.0% | 151 | `1` (194); `2` (125); `5` (111); `3` (111); `4` (83); `10` (50); `6` (41); `8` (36) |
    | Ürt·Elitra | 33.7% | 632 | `1` (221); `2` (151); `3` (94); `4` (82); `6` (55); `5` (50); `10` (46); `-1` (42) |
    | Ürt·Zelmira | 66.6% | 494 | `1` (46); `2` (27); `-1` (16); `5` (16); `4` (12); `30` (9); `-14` (8); `7` (7) |
    | Ürt·Brango | 34.3% | 768 | `1` (371); `2` (182); `3` (80); `10` (77); `4` (67); `5` (66); `20` (53); `100` (41) |

??? abstract "StokGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.7% | 133 | min `1` · max `42371` |
    | Rest·Altın | 89.5% | 11 | min `6` · max `20` |
    | Sip·V1 | 98.3% | 31 | min `91` · max `2440` |
    | Mezb·V3 | 72.9% | 7 | min `1` · max `2075` |
    | Topt·V8 | 6.7% | 3 | min `5` · max `7` |
    | eTic·Adım | 89.7% | 85 | min `7` · max `212` |
    | eTic·DBMob | 17.4% | 79 | min `4` · max `226` |
    | Ürt·Elitra | 99.0% | 27 | min `1` · max `1403` |
    | Ürt·Zelmira | 86.6% | 24 | min `12` · max `55` |
    | Ürt·Brango | 61.4% | 42 | min `1` · max `615` |

??? abstract "DurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 2 | `Aktif` (4985); `Pasif` (15) |
    | Rest·Altın | 100.0% | 2 | `Aktif` (123); `Pasif` (1) |
    | Sip·V1 | 100.0% | 3 | `Aktif` (1982); `Pasif` (61); `string` (1) |
    | Rest·V2 | 100.0% | 2 | `Aktif` (191); `Pasif` (41) |
    | Mezb·V3 | 100.0% | 1 | `Aktif` (107) |
    | Topt·V8 | 100.0% | 2 | `Aktif` (931); `Pasif` (3) |
    | eTic·Adım | 100.0% | 2 | `Aktif` (1196); `Pasif` (81) |
    | eTic·DBMob | 99.8% | 2 | `Aktif` (2626); `Pasif` (21) |
    | Ürt·Elitra | 99.9% | 2 | `Aktif` (4741); `Pasif` (255) |
    | Ürt·Zelmira | 100.0% | 2 | `Aktif` (1269); `Pasif` (3) |
    | Ürt·Brango | 100.0% | 2 | `Aktif` (4990); `Pasif` (10) |

??? abstract "WebVarsayilanBirim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.2% | 2 | `Adet` (3140); `KG` (1) |
    | Rest·Altın | 2.4% | 1 | `Adet` (3) |
    | Sip·V1 | 89.3% | 2 | `ADET` (1820); `KG` (5) |
    | Mezb·V3 | 24.3% | 2 | `Kg` (23); `Adet` (3) |
    | Topt·V8 | 56.1% | 6 | `Adet` (366); `Kg` (141); `Mt` (13); `M2` (2); `PIECE` (1); `PCS` (1) |
    | eTic·Adım | 9.2% | 7 | `Adet` (68); `M2` (28); `Metre` (12); `Kg` (5); `M3` (3); `ADET(UNIT)` (1); `KM` (1) |
    | eTic·DBMob | 99.2% | 2 | `ADET` (2629); `EA` (2) |
    | Ürt·Elitra | 16.9% | 10 | `ADET` (590); `MT` (407); `TAKIM` (32); `KG` (23); `BLOK` (23); `M3` (14); `TOP` (6); `BOBİN` (2) |
    | Ürt·Zelmira | 90.0% | 11 | `Adet` (1072); `METRE` (29); `M` (12); `Kg` (11); `Takım` (7); `mt` (4); `M2` (3); `PAKET` (2) |
    | Ürt·Brango | 6.9% | 9 | `Adet` (363); `Kg` (39); `Takım` (27); `Metre` (7); `Metre Küp` (5); `M2` (2); `ADET(UNIT)` (2); `KİLOGRAM` (2) |

??? abstract "TeminSuresiGun"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 48.9% | 1 | `1` (1485) |
    | eTic·Adım | 0.1% | 1 | `8` (1) |
    | eTic·DBMob | 0.0% | 1 | `1` (1) |
    | Ürt·Elitra | 0.1% | 0 | min `10` · max `15` |

??? abstract "WebListelemeBirimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.2% | 2 | `Adet` (3140); `KG` (1) |
    | Rest·Altın | 2.4% | 1 | `Adet` (3) |
    | Sip·V1 | 89.3% | 2 | `ADET` (1820); `KG` (5) |
    | Mezb·V3 | 24.3% | 2 | `Kg` (23); `Adet` (3) |
    | Topt·V8 | 56.1% | 6 | `Adet` (366); `Kg` (141); `Mt` (13); `M2` (2); `PIECE` (1); `PCS` (1) |
    | eTic·Adım | 9.2% | 7 | `Adet` (68); `M2` (28); `Metre` (12); `Kg` (5); `M3` (3); `ADET(UNIT)` (1); `KM` (1) |
    | eTic·DBMob | 99.2% | 2 | `ADET` (2629); `EA` (2) |
    | Ürt·Elitra | 16.9% | 10 | `ADET` (590); `MT` (407); `TAKIM` (32); `KG` (23); `BLOK` (23); `M3` (14); `TOP` (6); `BOBİN` (2) |
    | Ürt·Zelmira | 90.0% | 11 | `Adet` (1072); `METRE` (29); `M` (12); `Kg` (11); `Takım` (7); `mt` (4); `M2` (3); `PAKET` (2) |
    | Ürt·Brango | 6.9% | 9 | `Adet` (363); `Kg` (39); `Takım` (27); `Metre` (7); `Metre Küp` (5); `M2` (2); `ADET(UNIT)` (2); `KİLOGRAM` (2) |

??? abstract "WebStokKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.2% | 0 | min `4` · max `7523` |

??? abstract "VarsayilanBirim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 71.4% | 2 | min `1` · max `14` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 99.6% | 3 | min `0` · max `7` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 99.1% | 2 | min `1` · max `5` |
    | Topt·V8 | 23.6% | 5 | min `1` · max `7` |
    | eTic·Adım | 93.8% | 36 | min `1` · max `94` |
    | eTic·DBMob | 62.2% | 2 | min `1` · max `4` |
    | Ürt·Elitra | 91.4% | 55 | min `1` · max `508` |
    | Ürt·Zelmira | 10.9% | 1 | min `1` · max `1` |
    | Ürt·Brango | 95.0% | 17 | min `1` · max `1027` |

??? abstract "VarsayilanBirimCarpan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 1 | `1` (1) |
    | Sip·V1 | 9.7% | 1 | `1` (199) |
    | Mezb·V3 | 3.7% | 1 | `1` (4) |
    | Topt·V8 | 0.9% | 1 | `1` (8) |
    | eTic·Adım | 14.8% | 1 | `1` (189) |
    | eTic·DBMob | 6.8% | 1 | `1` (181) |
    | Ürt·Elitra | 7.9% | 1 | `1` (274) |
    | Ürt·Brango | 37.0% | 1 | `1` (2799) |

??? abstract "WebListelemeBirimi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.2% | 2 | min `1` · max `14` |
    | Rest·Altın | 2.4% | 1 | min `1` · max `1` |
    | Sip·V1 | 89.1% | 2 | min `1` · max `7` |
    | Mezb·V3 | 24.3% | 3 | min `1` · max `5` |
    | Topt·V8 | 56.1% | 6 | min `1` · max `11` |
    | eTic·Adım | 9.0% | 7 | min `1` · max `58` |
    | eTic·DBMob | 99.2% | 2 | min `1` · max `4` |
    | Ürt·Elitra | 16.7% | 14 | min `1` · max `502` |
    | Ürt·Zelmira | 90.0% | 11 | min `1` · max `12` |
    | Ürt·Brango | 6.5% | 8 | min `1` · max `13` |

??? abstract "WebListelemeBirimiCarpan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.2% | 1 | `1` (3141) |
    | Rest·Altın | 2.4% | 1 | `1` (3) |
    | Sip·V1 | 89.3% | 1 | `1` (1825) |
    | Mezb·V3 | 24.3% | 1 | `1` (26) |
    | Topt·V8 | 56.1% | 1 | `1` (524) |
    | eTic·Adım | 9.2% | 1 | `1` (118) |
    | eTic·DBMob | 99.2% | 1 | `1` (2631) |
    | Ürt·Elitra | 16.9% | 1 | `1` (1099) |
    | Ürt·Zelmira | 90.0% | 1 | `1` (1145) |
    | Ürt·Brango | 6.8% | 1 | `1` (443) |

??? abstract "WebSatisBirimi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.2% | 2 | min `1` · max `14` |
    | Rest·Altın | 2.4% | 1 | min `1` · max `1` |
    | Sip·V1 | 89.1% | 2 | min `1` · max `7` |
    | Mezb·V3 | 24.3% | 3 | min `1` · max `5` |
    | Topt·V8 | 56.1% | 6 | min `1` · max `11` |
    | eTic·Adım | 9.0% | 7 | min `1` · max `58` |
    | eTic·DBMob | 99.2% | 2 | min `1` · max `4` |
    | Ürt·Elitra | 16.7% | 14 | min `1` · max `502` |
    | Ürt·Zelmira | 90.0% | 11 | min `1` · max `12` |
    | Ürt·Brango | 6.5% | 8 | min `1` · max `13` |

??? abstract "WebSatisBirimiCarpan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.2% | 1 | `1` (3141) |
    | Rest·Altın | 2.4% | 1 | `1` (3) |
    | Sip·V1 | 89.3% | 1 | `1` (1825) |
    | Mezb·V3 | 24.3% | 1 | `1` (26) |
    | Topt·V8 | 56.1% | 1 | `1` (524) |
    | eTic·Adım | 9.2% | 1 | `1` (118) |
    | eTic·DBMob | 99.2% | 1 | `1` (2631) |
    | Ürt·Elitra | 16.9% | 1 | `1` (1099) |
    | Ürt·Zelmira | 90.0% | 1 | `1` (1145) |
    | Ürt·Brango | 6.8% | 1 | `1` (443) |

??? abstract "OemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 1 | `HB` (1) |
    | Ürt·Elitra | 12.0% | 163 | `KOLTUK TAKIMI` (32); `EKO` (29); `NERO KÖŞE TAKIMI` (27); `KANEPE` (21); `ALİCE KÖŞE TAKIMI` (13); `LETTO KOLTUK TAKIMI` (13); `ROSE AYAK` (12); `ROSE KÖŞE TAKIMI` (11) |
    | Ürt·Brango | 2.7% | 8 | `1701` (2); `2005O` (1); `RAL 8011 / CEVİZ KAHVE / TEXTURE` (1); `RAL 1013 / KREM / PÜTÜRLÜ` (1); `RAL 8025 / TANGANİKA / TEXTURE` (1); `RAL 7048 / İNCİ GRİ / TEXTURE` (1); `RAL 9005 / JET SİYAH / PÜTÜRLÜ` (1); `RAL 8058 / KOYU KAHVE / PÜTÜRLÜ` (1) |

??? abstract "SonHareketTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 24.7% | 289 | min `2026-01-01T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 85.5% | 53 | min `2026-08-04T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 0.1% | 2 | min `2026-09-14T00:00:00` · max `2026-10-22T00:00:00` |
    | Rest·V2 | 48.3% | 55 | min `2025-12-12T00:00:00` · max `2026-06-01T00:00:00` |
    | Mezb·V3 | 9.3% | 2 | min `2026-11-10T00:00:00` · max `2026-11-12T00:00:00` |
    | Topt·V8 | 50.0% | 162 | min `2024-01-09T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 79.2% | 149 | min `2026-01-03T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 93.1% | 285 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 25.4% | 173 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 63.8% | 70 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 32.8% | 212 | min `2026-01-05T00:00:00` · max `2026-11-14T00:00:00` |

??? abstract "GununUrunu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.5% | 1 | `1` (6) |
    | Rest·Altın | 2.4% | 1 | `1` (3) |
    | Mezb·V3 | 1.9% | 1 | `1` (2) |
    | eTic·Adım | 0.3% | 1 | `1` (4) |
    | eTic·DBMob | 0.2% | 1 | `1` (4) |
    | Ürt·Elitra | 0.2% | 1 | `1` (14) |
    | Ürt·Brango | 0.1% | 1 | `1` (7) |

??? abstract "VerilenKonsinye"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | `1` (3) |
    | Sip·V1 | 0.0% | 1 | `1` (1) |

??? abstract "AlisKdvOrani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `8` · max `10` |
    | eTic·Adım | 0.2% | 1 | `20` (3) |
    | Ürt·Elitra | 17.1% | 4 | `8` (423); `18` (256); `10` (61); `20` (12) |

??? abstract "RETAILSIRA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `4` · max `6` |
    | Rest·Altın | 50.8% | 14 | `3` (10); `5` (9); `2` (9); `1` (9); `4` (7); `6` (6); `8` (3); `7` (3) |

??? abstract "DovizToplamMaliyet"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 17.4% | 2494 | `12128.48` (15); `9188.22` (14); `1394.25` (12); `3344` (12); `1200` (12); `3300` (11); `1025.96` (11); `9923.24` (11) |
    | Sip·V1 | 0.0% | 1 | `100` (1) |
    | Topt·V8 | 9.9% | 92 | `83620` (1); `7920` (1); `19845` (1); `22698` (1); `18928` (1); `16905` (1); `28800` (1); `11262` (1) |
    | eTic·Adım | 47.5% | 591 | `400` (2); `18000` (2); `77000` (2); `2000` (2); `2400` (2); `70` (2); `48.4` (2); `50.6` (2) |
    | eTic·DBMob | 86.1% | 1304 | `50` (25); `25` (22); `22.5` (22); `150` (21); `75` (21); `83.33` (20); `200` (18); `62.5` (17) |
    | Ürt·Elitra | 21.7% | 1335 | `1296` (4); `2700` (3); `1920` (3); `4500` (3); `6000` (3); `440` (3); `5000` (3); `800` (3) |
    | Ürt·Zelmira | 33.2% | 413 | `5000` (3); `1750` (2); `975` (2); `3560` (2); `10416.67` (2); `1950` (2); `7875` (2); `24000` (2) |
    | Ürt·Brango | 32.7% | 1695 | `1500` (15); `250` (14); `150` (14); `450` (13); `1000` (11); `300` (11); `4000` (10); `900` (10) |

??? abstract "GirenMiktarToplam"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 92.3% | 84 | `4` (1018); `5` (498); `2` (401); `6` (392); `1` (355); `3` (347); `12` (185); `7` (169) |
    | Sip·V1 | 63.6% | 611 | `1` (78); `2` (55); `4` (28); `3` (27); `5` (20); `6` (19); `7` (17); `8` (14) |
    | Rest·V2 | 0.4% | 1 | `296` (1) |
    | Mezb·V3 | 25.2% | 27 | `255` (1); `3.055` (1); `415` (1); `3858.456` (1); `2` (1); `6.84` (1); `10.08` (1); `51.12` (1) |
    | Topt·V8 | 25.4% | 187 | `1` (19); `3` (4); `2` (4); `500` (4); `11` (4); `120` (3); `250` (3); `12` (3) |
    | eTic·Adım | 20.8% | 193 | `1` (11); `2` (8); `10` (7); `3` (6); `6` (6); `5` (5); `12` (4); `100` (4) |
    | eTic·DBMob | 85.3% | 252 | `5` (351); `10` (223); `2` (186); `20` (175); `1` (170); `3` (117); `50` (63); `6` (62) |
    | Ürt·Elitra | 42.6% | 1041 | `1` (94); `2` (50); `4` (28); `8` (26); `3` (24); `20` (24); `10` (23); `16` (22) |
    | Ürt·Zelmira | 39.3% | 284 | `1` (41); `2` (24); `5` (20); `10` (18); `3` (15); `4` (12); `6` (10); `8` (8) |
    | Ürt·Brango | 47.3% | 867 | `1` (591); `2` (283); `4` (120); `10` (117); `3` (106); `5` (96); `20` (71); `100` (58) |

??? abstract "CikanMiktarToplam"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.1% | 72 | `1` (784); `2` (782); `3` (632); `4` (604); `5` (380); `6` (247); `7` (145); `8` (101) |
    | Rest·Altın | 99.2% | 122 | `17` (2); `233` (1); `40` (1); `190` (1); `12` (1); `202.5` (1); `35` (1); `2618` (1) |
    | Sip·V1 | 62.4% | 562 | `1` (83); `2` (46); `3` (24); `5` (21); `6` (19); `7` (17); `4` (16); `9` (16) |
    | Rest·V2 | 86.2% | 159 | `1` (13); `2` (9); `3` (7); `29` (3); `22` (3); `163` (3); `14` (2); `662.5` (2) |
    | Mezb·V3 | 49.5% | 42 | `1` (10); `16` (2); `27` (2); `9.86` (1); `15` (1); `22.83` (1); `302.6` (1); `59.08` (1) |
    | Topt·V8 | 79.9% | 549 | `1` (21); `1000` (18); `2` (15); `500` (13); `2000` (12); `600` (12); `50` (12); `5000` (11) |
    | eTic·Adım | 41.3% | 179 | `1` (65); `2` (42); `3` (28); `5` (27); `4` (23); `8` (15); `7` (14); `10` (12) |
    | eTic·DBMob | 70.7% | 291 | `1` (257); `2` (187); `3` (110); `5` (104); `4` (95); `10` (65); `6` (63); `7` (54) |
    | Ürt·Elitra | 31.5% | 272 | `1` (232); `2` (157); `3` (104); `4` (77); `6` (68); `5` (60); `8` (41); `7` (39) |
    | Ürt·Zelmira | 25.6% | 194 | `1` (31); `2` (9); `35` (5); `10` (5); `40` (5); `31` (4); `30` (4); `8` (4) |
    | Ürt·Brango | 7.0% | 240 | `1` (52); `10` (15); `2` (11); `4` (9); `5` (8); `20` (8); `3` (8); `12` (6) |

??? abstract "Takip"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 77.4% | 1 | `1` (96) |
    | Sip·V1 | 0.0% | 1 | `1` (1) |
    | Rest·V2 | 8.6% | 1 | `1` (20) |

??? abstract "StokKategori2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 25.7% | 19 | min `3` · max `370` |

??? abstract "StokKategori3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.9% | 70 | min `4` · max `367` |

??? abstract "MobilStok"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | `1` (15) |
    | Sip·V1 | 100.0% | 1 | `1` (2044) |
    | Mezb·V3 | 95.3% | 1 | `1` (102) |
    | Ürt·Brango | 99.4% | 1 | `1` (4953) |

??? abstract "AlisMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 37.9% | 85 | `4` (1212); `5` (552); `2` (494); `3` (463); `1` (417); `6` (382); `12` (188); `10` (151) |
    | Sip·V1 | 0.1% | 3 | `6` (1); `1` (1); `3` (1) |
    | Mezb·V3 | 9.3% | 6 | `2` (3); `1` (2); `1235` (2); `5.2` (1); `3` (1); `4` (1) |
    | Topt·V8 | 10.1% | 83 | `1` (7); `66` (2); `2` (2); `120` (2); `45` (2); `15` (2); `3` (1); `147` (1) |
    | eTic·Adım | 95.4% | 526 | `1000` (129); `50` (62); `200` (57); `500` (41); `1001` (27); `1002` (22); `1004` (20); `1005` (19) |
    | eTic·DBMob | 96.2% | 220 | `1` (319); `5` (296); `2` (267); `10` (208); `3` (158); `20` (156); `4` (137); `6` (60) |
    | Ürt·Elitra | 36.2% | 524 | `1` (235); `2` (168); `3` (119); `4` (102); `6` (83); `5` (64); `8` (58); `12` (41) |
    | Ürt·Zelmira | 53.3% | 406 | `1` (49); `2` (27); `5` (17); `4` (13); `30` (9); `12` (7); `6` (6); `8` (6) |
    | Ürt·Brango | 33.4% | 717 | `1` (374); `2` (181); `3` (80); `10` (77); `4` (67); `5` (65); `20` (52); `100` (41) |

??? abstract "TakimBozma"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 0.9% | 1 | `1` (1) |
    | eTic·Adım | 0.2% | 1 | `1` (2) |
    | eTic·DBMob | 0.2% | 1 | `1` (6) |
    | Ürt·Elitra | 0.7% | 1 | `1` (51) |
    | Ürt·Brango | 2.4% | 1 | `1` (178) |

??? abstract "TakimMiktarEksi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | `1` (1) |
    | Sip·V1 | 0.0% | 1 | `1` (1) |
    | eTic·DBMob | 0.0% | 1 | `1` (1) |
    | Ürt·Brango | 0.2% | 1 | `1` (18) |

??? abstract "TakimFiyatGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.0% | 0 | min `1` · max `1` |

??? abstract "TakimUrun"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.0% | 1 | `1` (1) |
    | eTic·Adım | 38.5% | 1 | `1` (492) |
    | Ürt·Elitra | 12.0% | 1 | `1` (694) |
    | Ürt·Zelmira | 10.8% | 1 | `1` (138) |

??? abstract "LotTakibi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·V2 | 0.4% | 1 | `1` (1) |

??? abstract "ORTMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 17.4% | 2492 | `256.49` (18); `836` (14); `918.822` (13); `232.375` (12); `535.5` (11); `589.19` (11); `525` (11); `1010.7066666666667` (11) |
    | Sip·V1 | 0.0% | 1 | `100` (1) |
    | Topt·V8 | 9.9% | 88 | `120` (2); `147` (2); `25` (2); `1` (2); `83620` (1); `135` (1); `117` (1); `169` (1) |
    | eTic·Adım | 47.5% | 596 | `1` (3); `100` (2); `0.4745098039215686` (2); `6.336` (2); `13.464` (2); `8.2873786407767` (2); `11.9821875` (2); `0.21782178217821782` (2) |
    | eTic·DBMob | 86.1% | 1015 | `10` (68); `12.5` (50); `5` (41); `15` (36); `2.5` (36); `7.5` (35); `11.25` (30); `1.25` (22) |
    | Ürt·Elitra | 20.6% | 1278 | `110` (11); `1500` (5); `1600` (5); `90` (5); `155` (5); `250` (4); `4.5454` (4); `135` (4) |
    | Ürt·Zelmira | 33.2% | 399 | `941.6667` (3); `375` (3); `0.75` (2); `2320.83` (2); `6.5` (2); `244` (2); `10` (2); `11.5` (2) |
    | Ürt·Brango | 32.7% | 1368 | `150` (24); `40` (21); `35` (21); `50` (20); `250` (19); `30` (19); `90` (18); `100` (17) |

??? abstract "MinSatisFiyati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `2` · max `1400` |

??? abstract "GarantiSuresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.6% | 1 | `24` (872) |
    | eTic·DBMob | 43.6% | 1 | `24` (1155) |
    | Ürt·Elitra | 0.0% | 0 | min `24` · max `24` |

??? abstract "BEKLENENSIPARIS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 7.5% | 80 | `1` (27); `2` (8); `5` (6); `25` (5); `175` (5); `200` (5); `50` (5); `30` (4) |
    | Topt·V8 | 0.7% | 7 | `119000` (1); `162950` (1); `707000` (1); `2000` (1); `13058` (1); `1822000` (1); `3` (1) |
    | Ürt·Elitra | 4.9% | 136 | `10` (15); `50` (15); `1` (12); `8` (11); `20` (9); `-1` (8); `100` (7); `2` (6) |

??? abstract "Renk"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 13.4% | 15 | `SİYAH` (19); `PERU04` (19); `PERU03` (19); `PERU02` (19); `PERU05` (18); `PERU06` (16); `ASOS09` (15); `ASOS07` (15) |
    | Ürt·Elitra | 0.0% | 1 | `HARDAL` (1) |
    | Ürt·Brango | 2.6% | 1 | `SİYAH` (1) |

??? abstract "Aktarim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 20.4% | 1 | `1` (260) |
    | Ürt·Elitra | 10.8% | 1 | `1` (557) |
    | Ürt·Brango | 0.4% | 1 | `1` (28) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `824025` · max `824025` |
    | eTic·DBMob | 0.1% | 1 | min `66556` · max `66556` |

??? abstract "NetMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 28.1% | 83 | `1` (837); `2` (636); `3` (407); `4` (332); `-1` (194); `5` (134); `6` (92); `7` (70) |
    | Rest·Altın | 88.7% | 91 | `-5` (6); `-2` (4); `-1` (3); `1` (3); `-9` (2); `-4` (2); `-3` (2); `-6` (2) |
    | Sip·V1 | 40.8% | 165 | `-1` (91); `-3` (61); `-2` (58); `-4` (43); `-5` (37); `-7` (36); `-10` (32); `-8` (31) |
    | Rest·V2 | 52.6% | 92 | `-1` (10); `-6` (4); `-3` (3); `-159` (3); `-70` (3); `-8` (3); `-14` (2); `-58` (2) |
    | Mezb·V3 | 18.7% | 11 | `-1` (5); `2` (3); `1` (3); `-2` (2); `-2.01` (1); `-45.22` (1); `-200` (1); `-20` (1) |
    | Topt·V8 | 48.1% | 360 | `-1000` (17); `-2000` (10); `-500` (7); `1` (6); `-1500` (5); `-5000` (5); `-2500` (5); `-3000` (5) |
    | eTic·Adım | 97.3% | 547 | `1000` (149); `200` (67); `999` (47); `500` (45); `50` (44); `998` (31); `997` (25); `100` (15) |
    | eTic·DBMob | 46.8% | 155 | `1` (188); `2` (125); `5` (112); `3` (110); `4` (83); `10` (50); `6` (40); `8` (36) |
    | Ürt·Elitra | 34.6% | 627 | `1` (210); `2` (142); `3` (89); `4` (83); `-1` (66); `6` (60); `-2` (50); `10` (48) |
    | Ürt·Zelmira | 66.7% | 495 | `1` (46); `2` (27); `-1` (17); `5` (16); `4` (12); `30` (9); `-14` (8); `-10` (7) |
    | Ürt·Brango | 34.3% | 769 | `1` (371); `2` (182); `3` (80); `10` (77); `4` (67); `5` (66); `20` (53); `100` (41) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 35.699 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 124 | 2026-11-04 17:03:28 |
| Sip·V1 | siparis | 2.044 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 232 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 107 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 934 | 2026-10-13 12:32:48 |
| eTic·Adım | eticaret | 1.277 | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | 2.651 | 2026-08-24 14:51:55 |
| Ürt·Elitra | uretim | 7.269 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | 1.272 | 2026-03-30 09:30:36 |
| Ürt·Brango | uretim | 7.562 | 2026-11-11 10:37:19 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKKART.md`</small>
