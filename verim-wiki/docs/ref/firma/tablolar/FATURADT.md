# FATURADT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura VE irsaliye satırları (stok hareket satırları) — Verim'deki alış/satış stok hareketlerinin ana tablosu.

## Açıklama

## Ne işe yarar

`FATURADT` adı yanıltıcıdır: hem **fatura satırlarını** hem **irsaliye satırlarını** tutar. Bir satır:

- Sadece irsaliyeye bağlı (`Irsaliye_FID` dolu, `Fatura_FID` NULL, `ISLEMKODU` IR_*),
- İrsaliyeden faturaya bağlanmış (`IS_IRSALIYEDEN = 1`, ikisi de dolu),
- Doğrudan faturadan girilmiş olabilir (`IS_IRSALIYEDEN = 0`; trigger otomatik irsaliye açıp `Irsaliye_FID`'yi doldurur).

Stok miktarları (`STOKKART.GIREN/CIKAN`), konsinye/emanet bakiyeleri, son alış/satış fiyatları ve INDMASHIZ bakiyesi bu tablonun trigger'larıyla güncellenir. Stok hareket raporlarının (`View_STOKHAREKETLERI`, `FN$StokHareketleri`) ana kaynağı FATURADT + STOKFISIDT'dir.

## Yazarken tetiklenen yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_FaturaDT_After_Insert` | Faturanın irsaliyesi yoksa **IRSALIYE oluşturur** (numara SP$GetLastSeriNo ile), satırı ona bağlar; STOKKART GIREN/CIKAN/AlisMiktari/DovizToplamMaliyet/konsinye/kalite günceller; INDMASHIZ bakiyesi |
| UPDATE | `TGR_FaturaDT_InsteadOf_Update` (Altın, V1, V2, V8) | UPDATE'i satır satır, **sabit bir kolon listesiyle** yeniden yazar — listede olmayan kolonlar sessizce güncellenmez |
| UPDATE | `TGR_FaturaDT_After_Update` | Sipariş durumunu yeniden hesaplar; IRSALIYE.Fatura_FID/DRM eşitler; stok veya miktar değiştiyse STOKKART farkını uygular, son satış/alış fiyatını günceller; ALTSTOK'u eşitler; konsinye karşılamalarını düzeltir |
| UPDATE | `FaturaDTAfterUpdate` | Stok veya sipariş satırı değiştiyse DEGISENSATIR'a yazar (toplu stok yeniden hesaplama kuyruğu) |
| DELETE | `TGR_FaturaDT_InsteadOf_Delete` | Önce bağlı ALTSTOK, SERIHRKT, FATURASTOKDETAY, LOTHAREKET, EFATURAVERGI, IHRACATSTOK, (takımsa) STOKFISI, MUHHAREKET silinir; sonra satır |
| DELETE | `TGR_FaturaDT_After_Delete` | STOKKART düşer, sipariş durumu/tedarik miktarı yeniden hesaplanır, INDMASHIZ, konsinye; FATURADT_DEL ve rpr_DELETEDRECORDS'a yazar |
| DELETE | `FaturaDTAfterDelete` | DEGISENSATIR'a yazar |
| DELETE | `__J_FATURADT_DELETE` | Müstahsil satırında lokasyona bağlı STOKFISI/LOKASYON'u siler; alış/iade satırında STOKFISIDT ve __FATURATAKIMDT siler; sipariş rezervini (__REZERVSTOK) geri alır; sevkiyat barkodlarını siler |

## Dikkat edilecekler (API için)

1. **UPDATE ile değiştirilemeyen kolonlar.** `TGR_FaturaDT_InsteadOf_Update` olan kurulumlarda aşağıdaki kolonlara yapılan UPDATE **hata vermeden yok sayılır**:
    - Altın / V1 / V2 sürümü: `IRSALIYENO, IND5, TEVKIFAT, BekleyenMiktar, DeleteDateTime, TevkifatYuzde, KimlikTmp, TevkifatEderiTL, EkMaliyet, FaturaDT_UUID, Fatura_UUID, Irsaliye_UUID, SatirBirimEderiTL, MFMiktari, MFIndirim, MFIndOrani`
    - V8 sürümü: `IRSALIYENO, BekleyenMiktar, DeleteDateTime, SiparisDT_FID2, TevkifatYuzde, KimlikTmp, EkMaliyet, FaturaDT_UUID, Fatura_UUID, Irsaliye_UUID, SatirBirimEderiTL, MFMiktari, MFIndOrani, MFIndirim`
    - V21 ve V3'te bu trigger yok.
2. **Tek satır varsayımı.** After trigger'ları `inserted`/`deleted`'tan tek satır okur; satırlar tek tek yazılmalı. (InsteadOf trigger'ları cursor ile çok satırı işler.)
3. **Stok toplamı çift sayılabilir.** Bazı SP'ler (ör. `__FaturaDTIslemleri`) STOKKART.GIREN/CIKAN'ı kendisi de hesaplayıp yazar; trigger da çalışır. Toplamlar bozulursa `SP$FaturaStokToplamlari` / `SP$DegisenFaturaStokToplamlari` / `SP$BakimStokKartToplamlari` ile düzeltilir.
4. **Satış miktarı:** satışta `CIKANMIKTAR = MIKTARI × REFCARP`, `GIRENMIKTAR = NULL`; alışta tersi. İptalde ikisi de 0 yapılır (`__FaturaIptal`).
5. `ISLEMTIPI` masaüstünde boş bırakılır; tür için `ISLEMKODU` kullanın.

## Örnek sorgu — satış satırları (SQL 2014 uyumlu)

```sql
SELECT F.FATURANO, F.TARIH, D.KODU, D.ACIKLAMA, D.MIKTARI, D.BIRIMI,
       D.BIRIMFIYAT, D.SatirEderiTL, D.KdvEderiTL
FROM FATURA F
INNER JOIN FATURADT D ON D.Fatura_FID = F.Fatura_ID
WHERE F.ISLEMKODU = 'FT_Satis' AND ISNULL(F.Iptal, 0) = 0
  AND F.TARIH >= @bas AND F.TARIH < @bit
  AND D.TURU = 'Stok';
```

## Açık sorular

- Mezbahada LOKASYON (WBKN…, OBBKK…) ve Miktar3 tam olarak neyi tutuyor? (küpe no / parti / karkas ağırlığı?)
- DeleteDateTime kolonunu hangi uygulama dolduruyor ve anlamı ne?
- e-Ticarette EKALAN1 ve EKALAN2 hangi pazar yeri alanlarına karşılık geliyor?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FaturaDT_ID` 🔑 identity | int |  | Birincil anahtar (identity). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `FaturaDT_FID` | int | ✓ | Üst satır (alt satır/takım bileşeni ise). Kullanılmıyor.<br>→ [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 3 | `Fatura_FID` | int | ✓ | Bağlı fatura → FATURA. NULL ise satır sadece irsaliyeye aittir (faturalanmamış irsaliye satırı).<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **99.8** | **100.0** | **52.4** | **100.0** | **100.0** | **99.4** | **99.3** | **100.0** | **100.0** | **99.9** | **99.8** |
| 4 | `Irsaliye_FID` | int | ✓ | Bağlı irsaliye → IRSALIYE. Fatura satırında da doludur; TGR_FaturaDT_After_Insert faturanın otomatik irsaliyesini oluşturup buraya yazar.<br>→ [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ | **99.6** | **99.9** | **100.0** | **88.1** | **67.9** | **100.0** | **85.2** | **50.7** | **96.7** | **100.0** | **100.0** |
| 5 | `StokKart_FID` | int | ✓ | Stok kartı → STOKKART. TURU='Hizmet'/'Masraf'/'Iskonto' satırlarında farklı kart tiplerine bakabilir.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **97.9** | **99.0** | **100.0** | **100.0** | **78.6** | **100.0** | **72.3** | **96.6** | **83.4** | **92.1** | 45.8 |
| 6 | `CariKart_FID` | int | ✓ | Cari → CARIKART (başlıktaki cari ile aynı; denormalize).<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `SiparisDT_FID` | int | ✓ | Siparişten aktarılan satırın sipariş satırı → SIPARISDT. Değişince sipariş durumu (SP$SiparisDurumuAyarla_SiparisSatirinaGore) yeniden hesaplanır.<br>**eticaret:** Pazar yeri siparişinden faturalanan satırlarda dolu (%54).<br>→ [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ | **53.9** | · | 7.3 | · | · | · | **56.2** | **67.9** | **60.9** | · | 13.9 |
| 8 | `FFFaturaDT_FID` | int | ✓ | Fiyat farkı faturasının bağlandığı asıl fatura satırı.<br>→ [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 9 | `IndMasHiz_FID` | int | ✓ | İndirim/Masraf/Hizmet kartı → INDMASHIZ (TURU Stok değilse). Trigger INDMASHIZ.BORC/ALACAK'ı günceller.<br>→ [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | 1.1 | · | · | · | 17.9 | · | 27.4 | 3.4 | 16.6 | 7.9 | **54.2** |
| 10 | `FasonDT_FID` | int | ✓ | Fason satırı → FASONDT.<br>→ [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 11 | `Depolar_FID` | int | ✓ | Depo → DEPOLAR.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | 49.5 | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 12 | `Depolar_FID2` | int | ✓ | Karşı depo (transfer). Kullanılmıyor.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 13 | `Seriler_FID` | int | ✓ | Seri numarası → SERILER.<br>→ [SERILER](../tablolar/SERILER.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 14 | `TMP_Serino` | int | ✓ | Geçici sıra numarası; masaüstü kayıt anında negatif sayaç yazar. Anlamsız kabul edilebilir. | **94.6** | **99.9** | · | 14.4 | **50.0** | 0.4 | **88.7** | **71.7** | 0.9 | 42.1 | 15.6 |
| 15 | `ISLEMTARIHI` | datetime | ✓ | Satır tarihi (fatura tarihi). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 16 | `DONEM` | varchar(10) | ✓ | Ay adı. | **100.0** | **100.0** | **100.0** | **100.0** | **57.1** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 17 | `TURU` | varchar(10) | ✓ | Satır türü: 'Stok', 'Hizmet', 'Masraf', 'Iskonto'. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 18 | `CARIKODU` | varchar(20) | ✓ | Cari hesap kodu (kopya). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 19 | `ACIKLAMA` | varchar(100) | ✓ | Satır açıklaması = stok adı (fatura üzerinde görünen ürün adı).<br>**restoran:** Ürün adı; GeraPOS'ta seçilen fatura şablonu (opsiyon) varsa 'Ürün - opsiyon1- opsiyon2' biçiminde birleştirilir. İadeler 'Küçük Su (İADE)' gibi.<br>**mezbaha:** Hayvan türü (KUZU, DANA, İNEK, DÜVE…) ya da işlem (KESİM BEDELİ, SAKATAT ALIMI). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 20 | `GIRENMIKTAR` | decimal(18,6) | ✓ | Stoğa giren miktar (ana birim = MIKTARI × REFCARP). Alış, satış iadesi. | 8.8 | · | 13.4 | · | 35.7 | 26.5 | 29.1 | 9.2 | 42.2 | 37.1 | 27.4 |
| 21 | `CIKANMIKTAR` | decimal(18,6) | ✓ | Stoktan çıkan miktar (ana birim). Satış, alış iadesi. | **89.9** | **99.0** | **86.6** | **58.4** | **60.7** | **73.4** | **65.9** | **90.8** | 41.0 | **55.0** | 18.4 |
| 22 | `MIKTARI` | decimal(18,6) | ✓ | Belgedeki birim (BIRIMI) cinsinden miktar. | **99.1** | **99.0** | **100.0** | **100.0** | **96.4** | **100.0** | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** |
| 23 | `REFBIRIMI` | varchar(10) | ✓ | Stoğun ana (referans) birimi. | **98.9** | **99.0** | **100.0** | **100.0** | **96.4** | **100.0** | **94.3** | **99.8** | **83.2** | **92.1** | 45.9 |
| 24 | `REFCARP` | decimal(18,6) | ✓ | BIRIMI → REFBIRIMI çarpanı. | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **95.0** | **100.0** | **83.2** | **92.1** | 45.8 |
| 25 | `BIRIMI` | varchar(10) | ✓ | Satır birimi (Adet, Kg, Mt, Koli…). | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.0** | **99.8** | **97.7** | **100.0** | **100.0** |
| 26 | `BIRIMFIYAT` | decimal(18,6) | ✓ | Birim fiyat (KdvDurumKodu'na göre KDV dahil/hariç). | **98.9** | **99.0** | **98.8** | **100.0** | **71.4** | **99.2** | **99.7** | **100.0** | **99.1** | **99.3** | **99.3** |
| 27 | `PARABIRIMI` | varchar(5) | ✓ | Satır para birimi. | **100.0** | **100.0** | **100.0** | **100.0** | **75.0** | **100.0** | **99.2** | **100.0** | **100.0** | **100.0** | **100.0** |
| 28 | `TOPLAM` | decimal(18,6) | ✓ | Satır brüt tutarı. | **99.8** | **100.0** | **98.8** | **100.0** | **75.0** | **99.2** | **99.9** | **100.0** | **99.0** | **99.4** | **99.3** |
| 29 | `OZELKOD` | varchar(30) | ✓ | Serbest satır özel kodu.<br>**eticaret:** Pazar yeri kısa kodu (TRD, HB, TCMX…).<br>**mezbaha:** Müstahsil satırında kesim tartımını kaydeden kullanıcının ID'si (GeraPOSWeb KarkasiFaturayaYazSirali). | **53.8** | · | · | · | 25.0 | · | 32.9 | **67.7** | · | · | · |
| 30 | `MASRAF` | decimal(18,6) | ✓ | Satıra dağıtılan masraf. | 0.1 | · | · | · | · | · | · | · | · | · | · |
| 31 | `IND` | decimal(18,6) | ✓ | Satır iskonto oranı (%). 100 = ikram/tam iskonto.<br>**restoran:** 100 = ikram. | 23.4 | 22.8 | 18.3 | 15.8 | 14.3 | 0.2 | 1.7 | 0.4 | 24.9 | 36.9 | 0.3 |
| 32 | `INDTL` | decimal(18,6) | ✓ | Satır iskonto tutarı. | 22.4 | 21.8 | 18.3 | 15.8 | 10.7 | 0.2 | 1.5 | 0.4 | 24.9 | 36.9 | 0.3 |
| 33 | `KDV` | decimal(18,6) | ✓ | KDV oranı (%). | **93.4** | **99.0** | **93.9** | **100.0** | 35.7 | **95.5** | **88.7** | **99.6** | 32.2 | 42.5 | 23.9 |
| 34 | `KDVTL` | decimal(18,6) | ✓ | KDV tutarı (TL). | **93.1** | **77.2** | **92.7** | **84.2** | 35.7 | **94.7** | **88.7** | **99.6** | 31.8 | 42.5 | 23.3 |
| 35 | `FATURANO` | varchar(20) | ✓ | Fatura no (kopya). | **99.9** | **100.0** | **97.6** | **100.0** | **92.9** | **99.9** | **99.7** | **100.0** | **100.0** | **100.0** | **99.8** |
| 36 | `IRSALIYENO` | varchar(25) | ✓ | İrsaliye no (kopya). DİKKAT — bazı kurulumlarda UPDATE ile değiştirilemez.<br>**mezbaha:** Müstahsil satırında irsaliye no değil, ön listedeki **hayvan sahibinin TC kimlik no**'su (__Hayvan_Onliste_HayvanFaturaDetayYaz, SIPARISDT.EKALAN2'den). Kişisel veri; API'de irsaliye no olarak kullanılmamalı. | 38.0 | **99.3** | 2.4 | 13.2 | **50.0** | 1.4 | 4.3 | · | 33.7 | · | 0.3 |
| 37 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ | Döviz birim fiyatı. | **98.9** | **99.0** | **98.8** | **100.0** | **71.4** | **97.7** | **99.7** | **100.0** | **99.1** | **99.3** | **98.9** |
| 38 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ | Satırın stok dövizi cinsinden toplam değeri. INDMASHIZ bakiyesine bu yazılır. | **98.9** | **99.0** | **98.8** | **100.0** | **71.4** | **97.7** | **99.7** | **100.0** | **99.1** | **99.3** | **98.9** |
| 39 | `IND2` | decimal(18,6) | ✓ | 2. kademe iskonto (%). | 0.6 | · | · | · | · | · | · | · | · | 35.5 | · |
| 40 | `IND3` | decimal(18,6) | ✓ | 3. kademe iskonto (%). | 0.1 | · | · | · | · | · | · | · | · | 0.2 | · |
| 41 | `IND4` | decimal(18,6) | ✓ | 4. kademe iskonto (%). | · | · | · | · | · | · | · | · | · | · | · |
| 42 | `IND5` | decimal(18,6) | ✓ | 5. kademe iskonto (%). DİKKAT — bazı kurulumlarda UPDATE ile değiştirilemez (bkz. TGR_FaturaDT_InsteadOf_Update). | · | · | · | · | · | · | · | · | · | · | · |
| 43 | `SEVKTARIHI` | datetime | ✓ | Sevk tarihi. | 37.9 | **100.0** | **86.6** | **100.0** | **50.0** | 0.4 | · | · | 33.4 | · | · |
| 44 | `BIRIMMALIYET` | decimal(18,6) | ✓ | Birim maliyet (satış anındaki STOKKART.ORTMALIYET). | 43.8 | **87.0** | 3.7 | 8.5 | 25.0 | 45.9 | 7.5 | **81.5** | 43.6 | 38.5 | 34.7 |
| 45 | `TOPLAMMALIYET` | decimal(18,6) | ✓ | Satır maliyeti. | 10.2 | · | 3.7 | 1.6 | 7.1 | 45.5 | 12.0 | **81.5** | **60.2** | 46.3 | **87.9** |
| 46 | `IRSALIYETARIHI` | datetime | ✓ | İrsaliye tarihi. | 46.5 | **99.0** | **100.0** | **100.0** | **53.6** | **100.0** | **67.2** | 32.5 | **100.0** | **100.0** | **100.0** |
| 47 | `SATICIPRIMORANI` | decimal(18,6) | ✓ | Satıcı prim oranı. | · | · | · | · | · | · | · | · | · | · | · |
| 48 | `SATICIPRIMI` | decimal(18,6) | ✓ | Satıcı prim tutarı. | · | · | · | · | · | · | · | · | · | · | · |
| 49 | `KODU` | varchar(30) | ✓ | Stok kodu (STOKKART.STOKKODU kopyası). | **99.0** | **99.0** | **100.0** | **100.0** | **96.4** | **100.0** | **98.2** | **100.0** | **100.0** | **100.0** | **100.0** |
| 50 | `KALAN` | decimal(18,6) | ✓ | Kalan miktar (kullanılmıyor). | · | · | · | · | · | · | · | · | · | · | · |
| 51 | `ALTIND` | decimal(18,6) | ✓ | Dip iskontodan satıra dağıtılan pay. | 3.2 | 3.0 | · | · | 14.3 | · | 1.0 | · | · | 0.1 | · |
| 52 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ | Döviz birim maliyet. | 44.8 | **87.0** | 3.7 | 8.5 | 32.1 | 45.9 | 38.5 | **84.8** | 44.4 | 38.5 | 40.1 |
| 53 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ | Döviz toplam maliyet. Alış/müstahsilde STOKKART.DovizToplamMaliyet'e eklenir. | 8.2 | · | 3.7 | 1.6 | 14.3 | 45.5 | 39.2 | **84.8** | 44.4 | 38.5 | 40.1 |
| 54 | `OZELKOD2` | varchar(20) | ✓ | İkinci satır özel kodu.<br>**restoran:** GeraPOS'ta LOKASYON değerinin '_' sonrası kısmı. | 0.9 | 1.0 | · | · | 3.6 | · | 0.2 | · | · | · | · |
| 55 | `SATIR` | varchar(8) | ✓ | Satır sıra metni ('0-00001'). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 56 | `OTV` | decimal(18,6) | ✓ | ÖTV oranı. | · | · | · | · | · | · | 0.1 | · | · | · | · |
| 57 | `OTVTUTARI` | decimal(18,6) | ✓ | ÖTV tutarı. | · | · | · | · | · | · | 0.1 | · | · | · | · |
| 58 | `BARKOD` | varchar(30) | ✓ | Satılan barkod.<br>**eticaret:** Pazar yeri barkodu (Trendyol TYB… ya da EAN-13). | **85.4** | · | 1.2 | · | · | · | 30.8 | **69.2** | · | · | 8.3 |
| 59 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ | KDV hariç satır toplamı, iskonto ÖNCESİ, belge dövizinde. TL ve iskonto sonrası tutar için SatirEderiTL kullanın (TL faturada SatirEderiTL = KDVSIZTOPLAM − INDTL; Verim_21 satış satırlarının %97'sinde birebir, dövizli müşterilerde farklı). | **98.9** | **99.0** | **98.8** | **100.0** | **71.4** | **99.2** | **99.6** | **100.0** | **99.0** | **99.3** | **99.3** |
| 60 | `IR_SATIR` | varchar(8) | ✓ | İrsaliyedeki satır sırası. | 0.1 | · | 2.4 | · | 7.1 | 0.9 | 4.3 | · | 33.7 | · | 0.3 |
| 61 | `TEVKIFAT` | bit | ✓ | Satırda tevkifat var mı. DİKKAT — bazı kurulumlarda UPDATE ile değiştirilemez. | 6.1 | · | 13.4 | · | · | 7.8 | 12.0 | 26.3 | 22.2 | **92.1** | **71.2** |
| 62 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ | Tevkif edilen KDV. | · | · | · | · | · | · | 0.7 | · | · | · | 0.8 |
| 63 | `SEVIYE` | smallint | ✓ | Takım/reçete seviyesi. | · | · | · | · | · | 0.1 | · | 0.5 | · | · | · |
| 64 | `KALANTUTAR` | decimal(18,6) | ✓ | Kalan tutar. | · | · | · | · | · | · | · | · | · | · | · |
| 65 | `FFTUTARI` | decimal(18,6) | ✓ | Fiyat farkı tutarı. | · | · | · | · | · | · | · | · | · | · | · |
| 66 | `BAGLIMASRAF` | decimal(18,6) | ✓ | Bağlı masraf. | · | · | · | · | · | · | · | · | · | · | · |
| 67 | `ISLEMTIPI` | varchar(25) | ✓ | İşlem açıklaması (sadece GeraPOS web yazar; masaüstü boş bırakır). | · | 0.1 | **86.6** | **85.6** | 21.4 | · | · | · | · | · | · |
| 68 | `LOKASYON` | varchar(20) | ✓ | Depo içi lokasyon (raf/göz).<br>**restoran:** 'İmha Et' — iade edilen ürünün imha lokasyonu.<br>**mezbaha:** Hayvan/parti lokasyon kodu (ör. WBKN…, OBBKK…). Müstahsil satırı silinince bu lokasyona ait STOKFISI/LOKASYON da silinir (__J_FATURADT_DELETE). | · | 10.4 | · | 15.8 | 35.7 | · | · | · | · | · | · |
| 69 | `KARSILOKASYON` | varchar(20) | ✓ | Karşı lokasyon (transfer). | · | · | · | · | · | · | · | · | · | · | · |
| 70 | `CARIADI` | varchar(75) | ✓ | Cari ünvanı (kopya). | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** |
| 71 | `EKFIYAT1` | decimal(18,6) | ✓ | Ek fiyat 1 (kullanılmıyor). | · | · | · | · | · | · | · | · | · | · | · |
| 72 | `EKFIYAT2` | decimal(18,6) | ✓ | Ek fiyat 2 (kullanılmıyor). | · | · | · | · | · | · | · | · | · | · | · |
| 73 | `EKACIKLAMA` | varchar(60) | ✓ | Ek açıklama (60).<br>**eticaret:** Varyant bilgisi ('Beden - 4yaş').<br>**restoran:** İade nedeni/işlemi ('Iade - İmha Et -').<br>**mezbaha:** Müstahsil satırında **hayvan türü kodu**: 'B' = büyükbaş (GeraPOSWeb KarkasiFaturayaYazSirali 'B' ile filtreler; __Hayvan_Onliste_HayvanSiparisDetayYaz @hayvanTuru). Diğer satırlarda serbest not ('ödeme alındı'). | 17.1 | 10.4 | · | 15.8 | 28.6 | · | 30.6 | 24.9 | 3.8 | 24.9 | 15.6 |
| 74 | `OZELKOD3` | varchar(20) | ✓ | Üçüncü satır özel kodu — satışı yapan kişi.<br>**restoran:** **Garson/plasiyer kısa adı** (PLASIYER.KISAADI). %90 dolu.<br>**eticaret:** Hızlı satışta satıcı/müşteri adı.<br>**siparis:** Plasiyer adı.<br>**mezbaha:** Müstahsil satırında **kesim sırası**. Büyükbaşta günlük sıra no ('1','2'…; GeraPOSWeb KarkasiFaturayaYazSirali, aynı tarihli 'B' satırlarının en büyüğü + 1). Küçükbaşta 'sıra-içsıra' ('3-1'; __Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle); GeraPOSWeb '-' içerenleri aynı faturanın bir kesim grubu sayar. | 5.9 | **90.1** | **93.9** | 18.0 | 25.0 | · | · | · | 25.7 | · | 7.3 |
| 75 | `EKALAN` | varchar(25) | ✓ | Ek alan (eski). | 1.0 | · | · | 1.1 | · | · | 27.7 | 3.8 | · | · | 15.6 |
| 76 | `TOTALSTOK` | decimal(18,6) | ✓ | Satır anındaki toplam stok / miktar. | **91.1** | **99.0** | **95.1** | **100.0** | **71.4** | **74.1** | **60.9** | **90.8** | 34.0 | 3.1 | 1.0 |
| 77 | `SATIRTUTARI` | decimal(18,6) | ✓ | İskontolar düşülmüş KDV hariç satır tutarı. | **98.7** | **77.1** | 32.9 | **84.2** | **64.3** | **99.2** | **99.7** | **100.0** | **99.0** | **99.3** | **99.2** |
| 78 | `SATIRKARI` | decimal(18,6) | ✓ | Satır kârı (satır tutarı − maliyet). Alış iadesinde program maliyeti 0, kârı satır tutarının tamamı yazar; satış iadesinde NULL (iadefatura-1). | 36.3 | **77.1** | 26.8 | **82.6** | 39.3 | **73.2** | 16.3 | **76.1** | 40.8 | **54.7** | 17.7 |
| 79 | `STOKDOVIZI` | varchar(10) | ✓ | Stoğun döviz cinsi. | **98.0** | **99.0** | **100.0** | **100.0** | **96.4** | **100.0** | **77.1** | **96.6** | **100.0** | **100.0** | **100.0** |
| 80 | `IS_IRSALIYEDEN` | bit | ✓ | 1 = satır önce irsaliye olarak girilmiş, sonra faturaya bağlanmış. Fatura silinince bu satırlar SİLİNMEZ, faturadan ayrılıp tekrar irsaliye satırı olur (ISLEMKODU FT_* → IR_*). | 0.3 | · | 47.6 | · | 7.1 | 0.9 | 4.4 | 0.1 | 33.7 | · | 0.3 |
| 81 | `ISLEMKODU` | varchar(25) | ✓ | İşlem kodu: FT_* (fatura satırı) ya da IR_* (irsaliye satırı). Konsinye/emanet: IR_KonsinyeGiris, IR_KonsinyeCikis, IR_EmanetGiris, IR_EmanetCikis. | **100.0** | **100.0** | **100.0** | **88.6** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 82 | `OzelKod_FID` | int | ✓ | Özel kod → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 83 | `OzelKod2_FID` | int | ✓ | Özel kod 2 → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 84 | `OzelKod3_FID` | int | ✓ | Özel kod 3 → OZELLIST.<br>**restoran:** OZELKOD3'ün (garson) OZELLIST karşılığı, %99 dolu.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 5.9 | **99.0** | · | 14.4 | · | · | · | · | · | · | · |
| 85 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ | Ana birim cinsinden birim fiyat (BIRIMFIYAT / REFCARP). | **98.7** | **89.5** | **98.8** | **61.4** | **53.6** | **99.2** | **99.1** | **100.0** | **82.4** | **91.5** | 45.1 |
| 86 | `GC_Tipi` | smallint | ✓ | 1 = giriş, 2 = çıkış. | **100.0** | **100.0** | **100.0** | **100.0** | **89.3** | **100.0** | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** |
| 87 | `SATIRKARORANI` | decimal(18,6) | ✓ | Kâr oranı (%). | 2.5 | · | 8.5 | · | · | **72.8** | 11.9 | **76.1** | 40.6 | **54.8** | 17.7 |
| 88 | `Upt_Flg` | smallint | ✓ | Aktarım bayrağı. | **99.8** | **100.0** | **100.0** | **100.0** | **89.3** | **100.0** | **99.8** | **93.5** | **100.0** | **99.9** | **100.0** |
| 89 | `KarDurum` | smallint | ✓ | Kâr hesap durumu (-1, -2: maliyet bulunamadı vb.). | 3.0 | · | · | · | · | 8.5 | 2.7 | 1.6 | 1.0 | 1.0 | 1.4 |
| 90 | `HazirMiktar` | decimal(18,6) | ✓ | Hazırlanmış (toplanmış) miktar.<br>**restoran:** Mutfakta hazırlanan adet. | · | 1.6 | · | 6.5 | · | · | · | · | · | · | · |
| 91 | `BekleyenMiktar` hesaplanan | decimal(19,6) | ✓ | Bekleyen (hazırlanmamış) miktar. | **99.1** | **97.6** | **100.0** | **93.7** | **96.4** | **100.0** | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** |
| 92 | `DeleteDateTime` | datetime | ✓ | Ad yanıltıcı — satır kayıt/işlem zamanı damgası olarak dolu görünür (doğrulanacak). | 8.5 | 0.1 | **100.0** | **85.6** | 46.4 | **99.0** | 39.0 | 25.6 | **66.4** | **100.0** | **100.0** |
| 93 | `URETICIKODU` | varchar(20) | ✓ | Üretici kodu; GeraPOS'ta '1' = satır güncelleme işareti.<br>**mezbaha:** Müstahsil satırında 'Analiz Takip' = hayvan 36 aylık (1080 gün) veya daha yaşlı (__Hayvan_Onliste_HayvanSiparisDetayYaz, doğum tarihine göre). GeraPOSWeb bu alanı 'Inisiyatif' adıyla okur. | 0.2 | · | · | 5.2 | 7.1 | 0.1 | · | · | · | · | · |
| 94 | `TakimiBozma` | bit | ✓ | Takım bozulmadan mı satıldı. | · | · | · | · | · | · | · | · | · | · | · |
| 95 | `Miktar2` | decimal(18,6) | ✓ | İkinci miktar.<br>**mezbaha:** Müstahsil satırında dara/kanca ağırlığı (GeraPOSWeb KarkasiFaturayaYazSirali 'dara'; __Hayvan_Faturadt_stokfisiDtCikis_Guncelle @kAgirlik 'kanca'). | · | · | · | · | · | · | · | · | · | · | 11.3 |
| 96 | `Miktar3` | decimal(18,6) | ✓ | Üçüncü miktar.<br>**mezbaha:** Müstahsil satırında **ilk ölçüm** (kancalı tartım; GeraPOSWeb KarkasiFaturayaYazSirali 'ilkOlcum'). MIKTARI/GIRENMIKTAR karkas kg'ına güncellenir. | · | · | · | · | 25.0 | · | · | · | · | · | 10.7 |
| 97 | `EKALAN1` | varchar(50) | ✓ | Ek alan 1.<br>**eticaret:** Pazar yeri sipariş/paket numarası (10 hane) ya da seri aralığı.<br>**restoran:** GeraPOS hep '1' yazar (anlamsız sabit).<br>**mezbaha:** Müstahsil satırında hayvan sahibinin adı (__Hayvan_Onliste_HayvanSiparisDetayYaz @hayvanSahibi; ön listeden kopyalanır). Kişisel veri. | 49.6 | **99.5** | **86.6** | **99.7** | **50.0** | 0.1 | 30.9 | 49.6 | · | · | · |
| 98 | `EKALAN2` | varchar(50) | ✓ | Ek alan 2.<br>**eticaret:** Pazar yeri satır/ürün kodu (HBV…, mağaza SKU).<br>**restoran:** **Satır işlemi: 'Iade' veya 'Ikram'.**<br>**mezbaha:** 'Kesim Bitti' = hayvanın kesimi tamamlandı (__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle). GeraPOSWeb kesilmemiş hayvan listesini bununla süzer. | 14.2 | 10.5 | · | 15.8 | · | · | 2.1 | 18.1 | · | · | · |
| 99 | `SiparisDT_FID2` | int | ✓ | İkinci sipariş satırı bağlantısı (tedarik siparişi). SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore tetikler.<br>→ [SIPARISDT](../tablolar/SIPARISDT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 100 | `KRS_KONSINYE` | decimal(18,6) | ✓ | Konsinye satırının karşılanan miktarı. | · | · | · | · | · | · | · | · | · | · | · |
| 101 | `KonsinyeFaturaDT_FID` | int | ✓ | Konsinye/emanet çıkışı satırının bağlandığı asıl satır → FATURADT (kendine referans).<br>→ [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 102 | `SECIM` | bit | ✓ | Ekran seçim işareti. | 18.5 | **100.0** | · | **100.0** | 42.9 | 0.4 | · | · | · | · | · |
| 103 | `OncekiAlis` | decimal(18,6) | ✓ | Önceki alış fiyatı (karşılaştırma için). | · | · | · | · | · | **53.4** | 6.5 | 24.6 | · | 37.6 | 13.8 |
| 104 | `Kalite` | decimal(18,6) | ✓ | Kalite puanı (emanet girişlerinde ağırlıklı ortalama STOKKART.Kalite'ye yazılır). | · | · | · | · | · | · | · | · | 14.9 | · | · |
| 105 | `TevkifatYuzde` hesaplanan | decimal(38,16) | ✓ | Tevkifat yüzdesi. | · | · | · | · | · | · | 0.7 | · | · | · | 0.8 |
| 106 | `Miktar4` | decimal(18,6) | ✓ | Dördüncü miktar.<br>**mezbaha:** Müstahsil satırında **canlı ağırlık** (kg; GeraPOSWeb KarkasiFaturayaYazSirali 'canliKg'). | · | · | · | · | · | · | · | · | · | · | · |
| 107 | `KdvEderiTL` | decimal(18,6) | ✓ | KDV tutarı (TL) — yeni alan, KDVTL ile aynı. | **93.1** | **77.2** | **90.2** | **84.2** | 35.7 | **94.7** | **88.9** | **99.6** | 31.8 | 42.5 | 23.1 |
| 108 | `SatirEderiTL` | decimal(18,6) | ✓ | Satırın TL değeri (KDV hariç, iskonto sonrası). Satış raporunun tutar kolonu. Bir faturanın satırlarındaki toplamı FATURA.ARATOPLAM'a eşit (Verim_21: 73.386 satış faturasının 72.561'inde; kalan 825'te toplam 11.662 TL fark, 483'ü kuruş yuvarlaması). Satış satırlarında hemen hep dolu (7 müşteride boş olan 1 satır). | **98.7** | **77.1** | 29.3 | **84.2** | **64.3** | **99.2** | **99.7** | **99.9** | **99.0** | **99.3** | **99.0** |
| 109 | `TakimUrun` | bit | ✓ | Satır bir takım (set) ürün mü. Siliminde bağlı STOKFISI de silinir. | · | · | · | · | · | · | 20.4 | · | 16.6 | 42.0 | · |
| 110 | `EkVergiler` | decimal(18,6) | ✓ | Ek vergiler. | · | · | · | · | · | · | · | · | · | · | · |
| 111 | `MatrahEkVergi` | decimal(18,6) | ✓ | Ek vergi matrahı. | · | · | · | · | · | · | · | · | · | · | · |
| 112 | `Depozito` | smallint | ✓ | Depozitolu ürün işareti. | · | · | · | · | · | · | · | · | · | · | · |
| 113 | `DigerDoviz` | varchar(5) | ✓ | İkinci döviz cinsi. | · | · | · | · | · | · | · | 0.5 | · | · | · |
| 114 | `DigerDovizFiyat` | decimal(18,6) | ✓ | İkinci döviz fiyatı. | · | · | · | · | · | · | · | 0.5 | · | · | · |
| 115 | `InsertTriggerProcCalisti` | tinyint | ✓ | 2 = insert trigger'ı irsaliye bağlantısını yaptı. | 36.6 | **53.4** | **52.4** | **88.6** | **60.7** | **99.1** | **56.7** | 12.4 | **53.3** | **100.0** | **99.7** |
| 116 | `KimlikTmp` | int | ✓ | Geçici kimlik (negatif). Kayıt sırasında satır eşleştirme için. | 7.6 | · | 11.0 | · | · | **98.6** | 11.3 | 28.3 | **66.3** | **100.0** | **84.2** |
| 117 | `KdvFarki` | decimal(18,6) | ✓ | KDV yuvarlama farkı. | · | · | · | · | · | · | · | · | · | · | · |
| 118 | `FiyatBaglaDT_FID` | int | ✓ | Fiyat bağlantısı satırı → FIYATBAGLADT.<br>→ [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 119 | `FiyatBagla_FID` | int | ✓ | Fiyat bağlantısı → FIYATBAGLA.<br>→ [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 120 | `TevkifatEderiTL` | decimal(18,6) | ✓ | Tevkifat TL tutarı. | · | · | · | · | · | · | 0.6 | · | · | · | 0.1 |
| 121 | `EkMaliyet` | decimal(18,6) | ✓ | Ek maliyet. | · | · | · | · | · | · | · | · | · | · | · |
| 122 | `FaturaDT_UUID` | varchar(36) | ✓ | Satırın iç benzersiz kimliği (NEWID). | **91.1** | **100.0** | **100.0** | 40.2 | **82.1** | **100.0** | **89.8** | **85.4** | **73.2** | **100.0** | **85.9** |
| 123 | `Fatura_UUID` | varchar(36) | ✓ | Bağlı faturanın Fatura_UUID'si. | 45.5 | **100.0** | **52.4** | 49.5 | **50.0** | 21.0 | **56.8** | **55.0** | **99.4** | **100.0** | **84.2** |
| 124 | `Irsaliye_UUID` | varchar(36) | ✓ | Bağlı irsaliyenin UUID'si. | 0.1 | · | 47.6 | · | 7.1 | 0.6 | 0.1 | · | 6.4 | · | 0.3 |
| 125 | `SatirBirimEderiTL` hesaplanan | decimal(38,20) | ✓ | Birim TL değer. | **98.7** | **77.1** | 29.3 | **84.2** | **64.3** | **99.2** | **99.7** | **99.9** | **99.0** | **99.3** | **99.0** |
| 126 | `MFMiktari` | decimal(18,6) | ✓ | Mal fazlası miktarı. | · | · | · | · | · | · | · | · | · | · | · |
| 127 | `MFIndOrani` | decimal(18,6) | ✓ | Mal fazlası indirim oranı. | · | · | · | · | · | · | · | · | · | · | · |
| 127 | `MFIndirim` | decimal(18,6) | ✓ | Mal fazlası indirim tutarı. | · | · | · | · | · | · | · | · | · | · | · |

## İlişkiler

**Tanımlı foreign key'ler:**

- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md).`Depolar_ID` (NO_ACTION)
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md).`Fatura_ID` (NO_ACTION)
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md).`IndMasHiz_ID` (NO_ACTION)
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md).`Irsaliye_ID` (NO_ACTION)
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md).`SiparisDT_ID` (NO_ACTION)
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md).`StokKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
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
- `SiparisDT_FID2` → [SIPARISDT](../tablolar/SIPARISDT.md) _(ad kuralından tahmin)_
- `KonsinyeFaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_
- `FiyatBaglaDT_FID` → [FIYATBAGLADT](../tablolar/FIYATBAGLADT.md) _(ad kuralından tahmin)_
- `FiyatBagla_FID` → [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (38):**

- [ALTSTOK](../tablolar/ALTSTOK.md).`FaturaDT_FID`
- [BAKIMMALZEME](../tablolar/BAKIMMALZEME.md).`FaturaDT_FID`
- [BELGETEKNIKDETAY](../tablolar/BELGETEKNIKDETAY.md).`FaturaDT_FID`
- [DEGISENSATIR](../tablolar/DEGISENSATIR.md).`FaturaDT_FID`
- [EFATURAKDVOTV](../tablolar/EFATURAKDVOTV.md).`FaturaDT_FID`
- [EFATURAVERGI](../tablolar/EFATURAVERGI.md).`FaturaDT_FID`
- [EFTESVIKBILGILARI](../tablolar/EFTESVIKBILGILARI.md).`FaturaDT_FID`
- [FASONDT](../tablolar/FASONDT.md).`FaturaDT_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`FFFaturaDT_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`FaturaDT_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`KonsinyeFaturaDT_FID`
- [FATURASTOKDETAY](../tablolar/FATURASTOKDETAY.md).`FaturaDT_FID`
- [FIYATBAGLANTISI](../tablolar/FIYATBAGLANTISI.md).`FaturaDT_FID`
- [IHRACATSTOK](../tablolar/IHRACATSTOK.md).`FaturaDT_FID`
- [KALITEKONTROL](../tablolar/KALITEKONTROL.md).`FaturaDT_FID`
- [KALITEKONTROLHAREKET](../tablolar/KALITEKONTROLHAREKET.md).`FaturaDT_FID`
- [KALITEKONTROLRESIM](../tablolar/KALITEKONTROLRESIM.md).`FaturaDT_FID`
- [KARGOBILGISI](../tablolar/KARGOBILGISI.md).`FaturaDT_FID`
- [KDVMUAFIYETI](../tablolar/KDVMUAFIYETI.md).`FaturaDT_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`FaturaDT_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`KonsinyeFaturaDT_FID`
- [MUHFISIDT](../tablolar/MUHFISIDT.md).`BelgeDT_FID`
- [MUHHAREKET](../tablolar/MUHHAREKET.md).`BelgeDT_FID`
- [OTVMUAFIYETI](../tablolar/OTVMUAFIYETI.md).`FaturaDT_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md).`FaturaDT_FID`
- [SERILER](../tablolar/SERILER.md).`GirisFaturaDT_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`FaturaDT_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`FaturaDT_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`FaturaDT_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`FaturaDT_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`FFFaturaDT_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`FaturaDT_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`FFFaturaDT_FID`
- [STOKRESIM](../tablolar/STOKRESIM.md).`KaliteFaturaDT_FID`
- [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md).`FaturaDT_FID`
- [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md).`FaturaDT_FID`
- [__FATURASTOKDETAYI](../tablolar/__FATURASTOKDETAYI.md).`FaturaDT_FID`
- [__FATURATAKIMDT](../tablolar/__FATURATAKIMDT.md).`FaturaDT_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [FaturaDTAfterDelete](../triggerlar/FaturaDTAfterDelete.md) | DELETE |  |
| [FaturaDTAfterUpdate](../triggerlar/FaturaDTAfterUpdate.md) | UPDATE |  |
| [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md) | DELETE |  |
| [TGR_FaturaDT_After_Insert](../triggerlar/TGR_FaturaDT_After_Insert.md) | INSERT |  |
| [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md) | UPDATE |  |
| [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md) | DELETE | ✓ |
| [TGR_FaturaDT_InsteadOf_Update](../triggerlar/TGR_FaturaDT_InsteadOf_Update.md) | UPDATE | ✓ |
| [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md) | DELETE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (1):** [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md)
- **Tabloya yazan `__` SP/fonksiyonlar (18):** [__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaDTDelete](../prosedurler/__FaturaDTDelete.md), [__FaturaDTInsert](../prosedurler/__FaturaDTInsert.md), [__FaturaDTIslemleri](../prosedurler/__FaturaDTIslemleri.md), [__FaturaDTUpdate](../prosedurler/__FaturaDTUpdate.md), [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](../prosedurler/__FaturaIptalKaldir.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSTetikleme](../prosedurler/__GeraPOSTetikleme.md), [__Hayvan_Faturadt_stokfisiDtCikis_Guncelle](../prosedurler/__Hayvan_Faturadt_stokfisiDtCikis_Guncelle.md), [__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle](../prosedurler/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md), [__Hayvan_Kucukbas_DetaylariGuncelle](../prosedurler/__Hayvan_Kucukbas_DetaylariGuncelle.md), [__Hayvan_Kucukbas_StokDegistir](../prosedurler/__Hayvan_Kucukbas_StokDegistir.md), [__Hayvan_Onliste_HayvanFaturaDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__TabloSil](../prosedurler/__TabloSil.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (32):** [SP$BakimDigerKartKoduUpdateTek](../prosedurler/SP$BakimDigerKartKoduUpdateTek.md), [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [SP$FaturaAfterInsertTriggerYerine](../prosedurler/SP$FaturaAfterInsertTriggerYerine.md), [SP$FaturaIrsaliyesiOlustur](../prosedurler/SP$FaturaIrsaliyesiOlustur.md), [SP$SGeleniparisIptalEdildi](../prosedurler/SP$SGeleniparisIptalEdildi.md), [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md), [TGR_FaturaDT_After_Insert](../triggerlar/TGR_FaturaDT_After_Insert.md), [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md), [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md), [TGR_FaturaDT_InsteadOf_Update](../triggerlar/TGR_FaturaDT_InsteadOf_Update.md), [TGR_Fatura_After_Delete](../triggerlar/TGR_Fatura_After_Delete.md), [TGR_Fatura_InsteadOf_Delete](../triggerlar/TGR_Fatura_InsteadOf_Delete.md), [TGR_Irsaliye_InsteadOf_Delete](../triggerlar/TGR_Irsaliye_InsteadOf_Delete.md), [__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FaturaDTDelete](../prosedurler/__FaturaDTDelete.md), [__FaturaDTInsert](../prosedurler/__FaturaDTInsert.md), [__FaturaDTIslemleri](../prosedurler/__FaturaDTIslemleri.md), [__FaturaDTUpdate](../prosedurler/__FaturaDTUpdate.md), [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIptalKaldir](../prosedurler/__FaturaIptalKaldir.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSTetikleme](../prosedurler/__GeraPOSTetikleme.md), [__Hayvan_Faturadt_stokfisiDtCikis_Guncelle](../prosedurler/__Hayvan_Faturadt_stokfisiDtCikis_Guncelle.md), [__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle](../prosedurler/__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle.md), [__Hayvan_Kucukbas_DetaylariGuncelle](../prosedurler/__Hayvan_Kucukbas_DetaylariGuncelle.md), [__Hayvan_Kucukbas_StokDegistir](../prosedurler/__Hayvan_Kucukbas_StokDegistir.md), [__Hayvan_Onliste_HayvanFaturaDetayYaz](../prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md), [__TabloSil](../prosedurler/__TabloSil.md)

**Okuyanlar (88):** [DEPOTOPLAMI](../viewler/DEPOTOPLAMI.md), [FATURADT](../tablolar/FATURADT.md), [FN$DepolarBarkodLokasyon](../fonksiyonlar/FN$DepolarBarkodLokasyon.md), [FN$DepolarinStokMevcudu](../fonksiyonlar/FN$DepolarinStokMevcudu.md), [FN$DepoStokMevcutlari](../fonksiyonlar/FN$DepoStokMevcutlari.md), [FN$DigerKartHareketleri](../fonksiyonlar/FN$DigerKartHareketleri.md), [FN$FaturaDetayi](../fonksiyonlar/FN$FaturaDetayi.md), [FN$IrsaliyeDetayi](../fonksiyonlar/FN$IrsaliyeDetayi.md), [FN$LokasyonStokMevcudu](../fonksiyonlar/FN$LokasyonStokMevcudu.md), [FN$SonAlisMaliyeti](../fonksiyonlar/FN$SonAlisMaliyeti.md), [FN$SonAlisMaliyetiTarihli](../fonksiyonlar/FN$SonAlisMaliyetiTarihli.md), [FN$SonAlisSatisKdvsi](../fonksiyonlar/FN$SonAlisSatisKdvsi.md), [FN$SonSatisFiyati](../fonksiyonlar/FN$SonSatisFiyati.md), [FN$StokDepoMevcudu](../fonksiyonlar/FN$StokDepoMevcudu.md), [FN$StokHareketleri](../fonksiyonlar/FN$StokHareketleri.md), [FN$StokMevcut](../fonksiyonlar/FN$StokMevcut.md), [FN$StokSonHareket](../fonksiyonlar/FN$StokSonHareket.md), [FN$TarihliStokDepoMevcudu](../fonksiyonlar/FN$TarihliStokDepoMevcudu.md), [FN$TarihliStokGenelMevcudu](../fonksiyonlar/FN$TarihliStokGenelMevcudu.md), [SP$BakimIndMasHizKartToplamlari](../prosedurler/SP$BakimIndMasHizKartToplamlari.md), [SP$BakimSiparisKalanlariniAyarla](../prosedurler/SP$BakimSiparisKalanlariniAyarla.md), [SP$BakimSiparisKalanveDurumYaz](../prosedurler/SP$BakimSiparisKalanveDurumYaz.md), [SP$BakimStokKartToplamlariTek](../prosedurler/SP$BakimStokKartToplamlariTek.md), [SP$DegisenFaturaStokToplamlari](../prosedurler/SP$DegisenFaturaStokToplamlari.md), [SP$DegisenStokFisiStokToplamlari](../prosedurler/SP$DegisenStokFisiStokToplamlari.md), [SP$DegisenStokToplamlari](../prosedurler/SP$DegisenStokToplamlari.md), [SP$FaturaAltStokBilgileriniYaz](../prosedurler/SP$FaturaAltStokBilgileriniYaz.md), [SP$FaturaStokToplamlari](../prosedurler/SP$FaturaStokToplamlari.md), [SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md), [SP$IrsaliyeAltStokBilgileriniYaz](../prosedurler/SP$IrsaliyeAltStokBilgileriniYaz.md), [SP$IrsaliyeStokToplamlari](../prosedurler/SP$IrsaliyeStokToplamlari.md), [SP$SiparisDTKalanToplamlari](../prosedurler/SP$SiparisDTKalanToplamlari.md), [SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md), [SP$StokFisiStokToplamlari](../prosedurler/SP$StokFisiStokToplamlari.md), [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md), [StokHareketleri](../fonksiyonlar/StokHareketleri.md), [TGR_ALTSTOK_After_Insert](../triggerlar/TGR_ALTSTOK_After_Insert.md), [TGR_BELGETEKNIKDETAY_After_Insert](../triggerlar/TGR_BELGETEKNIKDETAY_After_Insert.md), [TGR_FATURASTOKDETAY_After_Insert](../triggerlar/TGR_FATURASTOKDETAY_After_Insert.md), [TGR_Fatura_After_Update](../triggerlar/TGR_Fatura_After_Update.md), [TGR_LOTHAREKET_After_Delete](../triggerlar/TGR_LOTHAREKET_After_Delete.md), [TGR_LOTHAREKET_After_Insert](../triggerlar/TGR_LOTHAREKET_After_Insert.md), [TGR_LOTHAREKET_After_Update](../triggerlar/TGR_LOTHAREKET_After_Update.md), [TGR_SERIHRKT_After_Insert](../triggerlar/TGR_SERIHRKT_After_Insert.md), [TGR_SevkKontrol_After_Delete](../triggerlar/TGR_SevkKontrol_After_Delete.md), [TGR_SevkKontrol_After_Insert](../triggerlar/TGR_SevkKontrol_After_Insert.md), [TGR_SevkKontrol_After_Update](../triggerlar/TGR_SevkKontrol_After_Update.md), [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md), [View_AktifDepoToplamlari](../viewler/View_AktifDepoToplamlari.md), [View_FaturaDokum](../viewler/View_FaturaDokum.md), [View_FaturaDt](../viewler/View_FaturaDt.md), [View_FaturaDTDokum](../viewler/View_FaturaDTDokum.md), [View_FiyatBagToplam](../viewler/View_FiyatBagToplam.md), [View_FiyatBagTopOzet](../viewler/View_FiyatBagTopOzet.md), [View_KarsilananSiparisToplamlari](../viewler/View_KarsilananSiparisToplamlari.md), [View_KONSINYETOPLA](../viewler/View_KONSINYETOPLA.md), [View_KonsinyeToplamlari](../viewler/View_KonsinyeToplamlari.md), [View_LOTHAREKET](../viewler/View_LOTHAREKET.md), [View_Muhasebe_Faturadt_Aktar](../viewler/View_Muhasebe_Faturadt_Aktar.md), [View_SonAlisFiyatlari](../viewler/View_SonAlisFiyatlari.md), [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md), [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md), [View_STOKOZET](../viewler/View_STOKOZET.md), [__BarkodlaAltStokKaydi](../prosedurler/__BarkodlaAltStokKaydi.md), [__faturaGirisCikislariniYap](../prosedurler/__faturaGirisCikislariniYap.md), [__FATURA_INSERT](../triggerlar/__FATURA_INSERT.md), [__FATURA_UPDATE](../triggerlar/__FATURA_UPDATE.md), [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__HayvanCikisStokFisiDTKaydet](../prosedurler/__HayvanCikisStokFisiDTKaydet.md), [__HayvanGirisStokFisiDTKaydet](../prosedurler/__HayvanGirisStokFisiDTKaydet.md), [__Hayvan_BuyukBasStokFisiCikisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md), [__Hayvan_BuyukBasStokFisiCikisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisYaz.md), [__Hayvan_BuyukBasStokFisiGirisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md), [__Hayvan_BuyukBasStokFisiGirisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisYaz.md), [__Hayvan_StokFisiCikis](../prosedurler/__Hayvan_StokFisiCikis.md), [__Hayvan_StokFisiGiris](../prosedurler/__Hayvan_StokFisiGiris.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__irsaliyeGirisCikislariniYap](../prosedurler/__irsaliyeGirisCikislariniYap.md), [__MaliyetHesapla](../prosedurler/__MaliyetHesapla.md), [__MasaGetir](../prosedurler/__MasaGetir.md), [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md), [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md), [__SiparisKoliAdetBul](../prosedurler/__SiparisKoliAdetBul.md), [__StokSil](../prosedurler/__StokSil.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md), [__UrunToplamaOnayiVer](../prosedurler/__UrunToplamaOnayiVer.md), [__ViewMASALAR](../viewler/__ViewMASALAR.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FATURADT | CLUSTERED | ✓ | ✓ | FaturaDT_ID |  |
| PK_FATURADT_Fatura_FID | NONCLUSTERED |  |  | Fatura_FID |  |
| PK_FATURADT_FaturaDT_UUID | NONCLUSTERED |  |  | FaturaDT_UUID | FaturaDT_ID |
| PK_FATURADT_Irsaliye_FID | NONCLUSTERED |  |  | Irsaliye_FID |  |
| PK_FATURADT_Irsaliye_UUID | NONCLUSTERED |  |  | Irsaliye_UUID | FaturaDT_ID |
| PK_FATURADT_StokKart_FID | NONCLUSTERED |  |  | StokKart_FID,ISLEMTARIHI |  |
| primary key | NONCLUSTERED |  | ✓ | FaturaDT_ID |  |
| PK__FATURADT__28BE75196A30C649 | CLUSTERED | ✓ | ✓ | FaturaDT_ID |  |
| IX_FATURADT_SiparisDT_FID8 | NONCLUSTERED |  |  | SiparisDT_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FaturaDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `3` · max `8478905` |
    | Rest·Altın | 100.0% | 5000 | min `928123` · max `1254602` |
    | Sip·V1 | 100.0% | 82 | min `53435` · max `53516` |
    | Rest·V2 | 100.0% | 5000 | min `611991` · max `692815` |
    | Mezb·V3 | 100.0% | 28 | min `26862` · max `26893` |
    | Topt·V8 | 100.0% | 5000 | min `1` · max `10674` |
    | eTic·Adım | 100.0% | 5000 | min `1` · max `30746` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `46963` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `9884` |
    | Ürt·Zelmira | 100.0% | 5000 | min `1` · max `8514` |
    | Ürt·Brango | 100.0% | 5000 | min `2` · max `14499` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 3834 | min `3` · max `80110` |
    | Rest·Altın | 100.0% | 1053 | min `186385` · max `225609` |
    | Sip·V1 | 52.4% | 38 | min `15397` · max `15434` |
    | Rest·V2 | 100.0% | 814 | min `206802` · max `228003` |
    | Mezb·V3 | 100.0% | 14 | min `8084` · max `8097` |
    | Topt·V8 | 99.4% | 3322 | min `1` · max `8712` |
    | eTic·Adım | 99.3% | 3368 | min `1` · max `21414` |
    | eTic·DBMob | 100.0% | 3620 | min `1` · max `36261` |
    | Ürt·Elitra | 100.0% | 2133 | min `1` · max `4319` |
    | Ürt·Zelmira | 99.9% | 1686 | min `1` · max `4785` |
    | Ürt·Brango | 99.8% | 2248 | min `2` · max `6392` |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 3827 | min `1` · max `80424` |
    | Rest·Altın | 99.9% | 1012 | min `184780` · max `223304` |
    | Sip·V1 | 100.0% | 69 | min `18775` · max `18843` |
    | Rest·V2 | 88.1% | 711 | min `206800` · max `226816` |
    | Mezb·V3 | 67.9% | 11 | min `4964` · max `4977` |
    | Topt·V8 | 100.0% | 3325 | min `1` · max `8717` |
    | eTic·Adım | 85.2% | 1353 | min `1` · max `17547` |
    | eTic·DBMob | 50.7% | 3490 | min `1` · max `21129` |
    | Ürt·Elitra | 96.7% | 1900 | min `1` · max `4112` |
    | Ürt·Zelmira | 100.0% | 1690 | min `1` · max `4785` |
    | Ürt·Brango | 100.0% | 2249 | min `2` · max `6404` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.9% | 1255 | min `8` · max `301965` |
    | Rest·Altın | 99.0% | 88 | min `2` · max `229` |
    | Sip·V1 | 100.0% | 16 | min `1969` · max `3418` |
    | Rest·V2 | 100.0% | 90 | min `4` · max `3239` |
    | Mezb·V3 | 78.6% | 11 | min `1` · max `5103` |
    | Topt·V8 | 100.0% | 451 | min `11` · max `13967` |
    | eTic·Adım | 72.3% | 366 | min `3` · max `1342` |
    | eTic·DBMob | 96.6% | 798 | min `16` · max `8811` |
    | Ürt·Elitra | 83.4% | 928 | min `29` · max `17097` |
    | Ürt·Zelmira | 92.1% | 380 | min `6` · max `2400` |
    | Ürt·Brango | 45.8% | 598 | min `14` · max `15867` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 510 | min `2` · max `833542` |
    | Rest·Altın | 100.0% | 16 | min `1` · max `95` |
    | Sip·V1 | 100.0% | 20 | min `6` · max `4856` |
    | Rest·V2 | 100.0% | 1 | min `20` · max `20` |
    | Mezb·V3 | 100.0% | 6 | min `10` · max `70` |
    | Topt·V8 | 100.0% | 280 | min `1` · max `14859` |
    | eTic·Adım | 100.0% | 173 | min `1` · max `5124` |
    | eTic·DBMob | 100.0% | 77 | min `26` · max `68674` |
    | Ürt·Elitra | 100.0% | 305 | min `1` · max `13887` |
    | Ürt·Zelmira | 100.0% | 163 | min `1` · max `3681` |
    | Ürt·Brango | 100.0% | 275 | min `529` · max `3894` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.9% | 3325 | min `848202` · max `913969` |
    | Sip·V1 | 7.3% | 6 | min `109434` · max `109444` |
    | Topt·V8 | 0.0% | 1 | min `5164` · max `5164` |
    | eTic·Adım | 56.2% | 2629 | min `11199` · max `42773` |
    | eTic·DBMob | 67.9% | 3398 | min `123864` · max `164807` |
    | Ürt·Elitra | 60.9% | 2784 | min `79473` · max `94589` |
    | Ürt·Brango | 13.9% | 595 | min `3365` · max `5975` |

??? abstract "IndMasHiz_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.1% | 5 | min `1` · max `3049` |
    | Mezb·V3 | 17.9% | 2 | min `1` · max `3` |
    | eTic·Adım | 27.4% | 55 | min `1` · max `161` |
    | eTic·DBMob | 3.4% | 5 | min `1` · max `12` |
    | Ürt·Elitra | 16.6% | 27 | min `3` · max `63` |
    | Ürt·Zelmira | 7.9% | 14 | min `1` · max `20` |
    | Ürt·Brango | 54.2% | 56 | min `1` · max `123` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `1` · max `2` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 49.5% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `2` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 2 | min `1` · max `2` |

??? abstract "TMP_Serino"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 94.6% | 4685 | `1` (177); `-8541221` (1); `-8541220` (1); `-8541213` (1); `-8541212` (1); `-8541211` (1); `-8541208` (1); `-8541207` (1) |
    | Rest·Altın | 99.9% | 4989 | `-1253526` (1); `-1253525` (1); `-1253524` (1); `-1253523` (1); `-1253522` (1); `-1253521` (1); `-1253520` (1); `-1253519` (1) |
    | Rest·V2 | 14.4% | 452 | `-628756` (1); `-628755` (1); `-628754` (1); `-628753` (1); `-628752` (1); `-628751` (1); `-628750` (1); `-628749` (1) |
    | Mezb·V3 | 50.0% | 14 | `-2041` (1); `-2040` (1); `-2039` (1); `-2038` (1); `-2037` (1); `-2036` (1); `-2033` (1); `-2032` (1) |
    | Topt·V8 | 0.4% | 22 | `-3392` (1); `-3391` (1); `-3390` (1); `-3388` (1); `-3381` (1); `-3380` (1); `-3379` (1); `-3377` (1) |
    | eTic·Adım | 88.7% | 3299 | `-47034` (53); `-47405` (42); `-50132` (41); `-50092` (41); `-48160` (35); `-50129` (31); `-50121` (28); `-50123` (25) |
    | eTic·DBMob | 71.7% | 3535 | `-59014` (5); `-58882` (5); `-58492` (5); `-56020` (5); `-54292` (5); `-54288` (5); `-53427` (5); `-52152` (5) |
    | Ürt·Elitra | 0.9% | 54 | `-209` (1); `-208` (1); `-207` (1); `-206` (1); `-205` (1); `-204` (1); `-203` (1); `-202` (1) |
    | Ürt·Zelmira | 42.1% | 2081 | `-6657` (1); `-6655` (1); `-6654` (1); `-6652` (1); `-6650` (1); `-6648` (1); `-6646` (1); `-6645` (1) |
    | Ürt·Brango | 15.6% | 222 | `-924` (27); `-760` (21); `-833` (18); `-938` (17); `-875` (17); `-839` (17); `-765` (17); `-785` (15) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 19 | min `2025-12-31T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 100.0% | 12 | min `2026-08-02T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 100.0% | 9 | min `2026-09-14T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 100.0% | 10 | min `2025-12-12T00:00:00` · max `2026-06-08T00:00:00` |
    | Mezb·V3 | 100.0% | 4 | min `2026-11-10T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 100.0% | 321 | min `2024-01-02T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 100.0% | 73 | min `2025-12-30T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 67 | min `2025-12-21T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 100.0% | 162 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 282 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 133 | min `2026-01-01T00:00:00` · max `2026-12-31T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Kasım` (4984); `Ekim` (10); `Eylül` (6) |
    | Rest·Altın | 100.0% | 1 | `Kasım` (5000) |
    | Sip·V1 | 100.0% | 3 | `Eylül` (44); `Kasım` (33); `Ekim` (5) |
    | Rest·V2 | 100.0% | 2 | `Mayıs` (4957); `Haziran` (43) |
    | Mezb·V3 | 57.1% | 1 | `Kasım` (16) |
    | Topt·V8 | 100.0% | 12 | `Aralık` (571); `Kasım` (526); `Mayıs` (522); `Ekim` (497); `Şubat` (455); `Ağustos` (454); `Mart` (423); `Temmuz` (420) |
    | eTic·Adım | 100.0% | 6 | `Ekim` (2215); `Eylül` (1475); `Kasım` (1297); `Ağustos` (11); `Mayıs` (1); `Haziran` (1) |
    | eTic·DBMob | 100.0% | 5 | `Ekim` (2616); `Kasım` (1231); `Eylül` (1151); `Ağustos` (1); `Temmuz` (1) |
    | Ürt·Elitra | 100.0% | 10 | `Eylül` (1038); `Ağustos` (980); `Temmuz` (939); `Ekim` (937); `Haziran` (644); `Kasım` (444); `Mayıs` (14); `Nisan` (2) |
    | Ürt·Zelmira | 100.0% | 11 | `Ağustos` (662); `Temmuz` (610); `Eylül` (567); `Nisan` (536); `Ekim` (524); `Haziran` (512); `Şubat` (410); `Mart` (339) |
    | Ürt·Brango | 100.0% | 8 | `Eylül` (1440); `Ağustos` (1420); `Ekim` (1363); `Temmuz` (504); `Kasım` (251); `Haziran` (15); `Mayıs` (6); `Şubat` (1) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Stok` (4949); `Iskonto` (31); `Hizmet` (20) |
    | Rest·Altın | 100.0% | 2 | `Stok` (4941); `Iskonto` (59) |
    | Sip·V1 | 100.0% | 1 | `Stok` (82) |
    | Rest·V2 | 100.0% | 1 | `Stok` (5000) |
    | Mezb·V3 | 100.0% | 3 | `Stok` (22); `Hizmet` (5); `Iskonto` (1) |
    | Topt·V8 | 100.0% | 1 | `Stok` (5000) |
    | eTic·Adım | 100.0% | 3 | `Stok` (3294); `Hizmet` (1693); `Iskonto` (13) |
    | eTic·DBMob | 100.0% | 2 | `Stok` (4788); `Hizmet` (212) |
    | Ürt·Elitra | 100.0% | 2 | `Stok` (4206); `Hizmet` (794) |
    | Ürt·Zelmira | 100.0% | 3 | `Stok` (4591); `Hizmet` (408); `Iskonto` (1) |
    | Ürt·Brango | 100.0% | 2 | `Hizmet` (2842); `Stok` (2158) |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 508 | `TRENDYOL00001` (2549); `PR[14 hane]` (913); `H01442` (712); `AS[14 hane]` (240); `PM1` (129); `PR[8 hane]` (58); `TRENDYOL00` (47); `C0002` (40) |
    | Rest·Altın | 100.0% | 16 | `00001` (4925); `PR[14 hane]` (75) |
    | Sip·V1 | 100.0% | 20 | `120.01.008` (35); `120.01.015` (10); `120.01.002` (5); `120.01.011` (4); `120.01.086` (4); `120.01.003` (3); `120.01.052` (3); `120.42.154` (2) |
    | Rest·V2 | 100.0% | 1 | `00001` (5000) |
    | Mezb·V3 | 100.0% | 6 | `AS00003` (14); `AS00024` (7); `AS00050` (3); `AS00063` (2); `AS00027` (1); `AS00018` (1) |
    | Topt·V8 | 100.0% | 280 | `319` (337); `603` (304); `332` (263); `002` (260); `004` (130); `188` (130); `439` (111); `535` (102) |
    | eTic·Adım | 100.0% | 177 | `120.120.001` (1311); `TRENDYOL00002` (947); `320.38.032` (647); `330.38.157` (244); `120.34.20` (219); `335.01.05` (135); `TRENDYOL00005` (122); `120.38.102` (108) |
    | eTic·DBMob | 100.0% | 80 | `TRENDYOL00001` (2217); `120.HB.0001` (954); `1` (608); `PAZARAMA00001` (165); `308` (129); `320.01.001` (111); `120.HB.020` (94); `120.HB.022` (75) |
    | Ürt·Elitra | 100.0% | 305 | `320.38.193` (584); `320.38.122` (255); `320.38.07` (221); `320.38.161` (203); `320.16.149` (156); `ELT-013-00` (126); `320.38.403` (109); `120.38.407` (99) |
    | Ürt·Zelmira | 100.0% | 163 | `320.01.010` (773); `120.16.013` (363); `120.38.012` (326); `120.46.001` (274); `320.01.001` (245); `120.04.005` (152); `320.01.003` (133); `120.55.007` (133) |
    | Ürt·Brango | 100.0% | 244 | `136.01.004` (711); `335.02.009` (273); `335.02.013` (237); `120.001.17` (236); `320.04.001` (218); `320.04.002` (209); `335.02.010` (196); `335.02.017` (174) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1450 | `Wee Baby Göğüs Pedi 40'lı 132` (1114); `Wee Baby Göğüs Kalkanı Seti 216` (201); `Molfix Ultra Fırsat Paketi Ekstra Large No:6 Beden Bebek Bez…` (135); `Molfix Ultra Fırsat Paketi Junior No:5 Beden Bebek Bezi 156 …` (88); `Wee Baby Çıt Çıt Tırnak Makası 118` (78); `Kanz Knz-0726 Manuel Üstten Dolum Soğuk Buhar Makinesi` (75); `Wee Baby Silikon Uçlu Mama Kaşığı Kırmızı-Yeşil 122` (68); `Wee Baby Burun Aspiratörü 162` (62) |
    | Rest·Altın | 100.0% | 255 | `Küçük Su (İADE)` (612); `Lavaş` (576); `Küçük Su` (456); `İskender Kebap` (265); `Paça` (263); `Mercimek Çorbası` (260); `Kola` (243); `Yayık Ayran` (200) |
    | Sip·V1 | 100.0% | 16 | `100X200 CALİSTA YATAK-KETEN GRİ` (24); `90X190 CALİSTA YATAK-KETEN GRİ` (18); `100X200 CALİSTA BAŞLIK-KETEN GRİ` (11); `ydk aass jkjkjkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk…` (5); `90X190 CALİSTA BAŞLIK-KETEN GRİii` (5); `ALTUS AL 376 EY BUZDOLABI` (3); `100X200 KİNG ROYAL YATAK-RUBON KOYU GRİ` (3); `100X200 KİNG ROYAL YATAK-RUBON KREM` (3) |
    | Rest·V2 | 100.0% | 139 | `KÜÇÜK SU` (743); `KÜÇÜK SU (İADE)` (705); `AÇIK AYRAN` (612); `COLA` (387); `CİĞER ŞİŞ` (298); `KARIŞIK ŞİŞ` (249); `ADANA KEBAP` (222); `ET ŞİŞ` (215) |
    | Mezb·V3 | 100.0% | 14 | `DANA` (7); `SAKATAT ALIMI` (3); `DANA KAVURMA` (3); `DANA KOL KEMİKSİZ` (2); `Kontrofile` (2); `KÜÇÜKBAŞ KESİM BEDELİ` (2); `DİLİMLİ PASTIRMA 250 GR` (2); `SIĞIR BÖBREK` (1) |
    | Topt·V8 | 100.0% | 2212 | `NAKLİYE` (382); `GRİ KARTON` (172); `KAĞIT KÖŞEBENT RULO 30x30x3X2500 MM` (158); `MALZEME` (84); `PALET` (66); `KARTON KÖŞEBENT 30X30X3X2330 MM` (63); `TESTLİNER` (60); `MUTFAK` (59) |
    | eTic·Adım | 100.0% | 1362 | `BÜYÜK EKMEKLİK BEYAZ` (412); `KAHVE KÖŞESİ` (145); `MERDİVEN ÇİÇEKLİK - METAL SİYAH RAF CEVİZ` (139); `Manuel_Stok` (127); `TERZİ DİKİM` (119); `KIRLENT + MİNDER 4 LÜ GRİ` (89); `SAFİR SİYAH  3LÜ    ANTRASİT` (74); `SAFİR 2+1+1  SİYAH  TAKIM KREM` (69) |
    | eTic·DBMob | 100.0% | 832 | `CONCORD E1 MİCROFONLU KULAKLIK` (382); `FEEBY İ4 KABLO` (348); `CONCORD C-961 SİYAH KULAKLIK` (319); `CONCORD C-961 BEYAZ KULAKLIK` (193); `BOOSTAR ES038  TELEFON KULAKLIĞI` (156); `FEEBY S09 LCD BATARYA  ÜNIVERSAL ŞARJ` (106); `REDLİNE G-50 HD PRO UYDU ALICI` (79); `5D EKRAN KORUYUCU` (65) |
    | Ürt·Elitra | 100.0% | 1259 | `NAKLİYE` (251); `MUTFAK VE YİYECEK GİDERLERİ` (150); `MABEL KOLTUK (33BB)DÖNER BERJERLİ` (68); `30 DNS HAPPY 140*240 BLOK` (59); `MUHTELİF GİDERLER` (46); `22 DNS STD 140*240 BLOK` (45); `30 DNS HAPPY 184*240 BLOK` (42); `İLETİŞİM GİDERLERİ` (39) |
    | Ürt·Zelmira | 100.0% | 394 | `KARTON KUTU` (773); `MUHTELİF MALZEME` (139); `BİLEME GİDERLERİ` (120); `MUTFAK GİDERLERİ` (103); `MEBRAN` (100); `PRONTO RANZA BEYAZ-MEŞE` (88); `BELLA 4 KAPAKLI DOLAP` (66); `LİNEA 3 KAPAKLI DOLAP` (60) |
    | Ürt·Brango | 100.0% | 1359 | `BRANGO ÜRETİM FASON İŞÇİLİK GİDERLERİ` (1136); `PERSONEL MAAŞ GİDERLERİ` (279); `PERSONEL MESAİ GİDERLERİ` (158); `YEMEK GİDERLERİ HEPSİ` (135); `YANGIN KAPISI TEK KANAT BELGELİ* KİLİTLİ` (68); `ÇELİK KAPI TEK KANAT TOKİ*` (63); `BANKA HAVALE-EFT GİDERLERİ` (61); `GÜMRÜK İHRACAT HİZMET VE AKİP BEDELİ` (57) |

??? abstract "GIRENMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.8% | 30 | `1` (116); `8` (17); `2` (16); `40` (15); `6` (11); `3` (10); `20` (9); `5` (8) |
    | Sip·V1 | 13.4% | 1 | `1` (11) |
    | Mezb·V3 | 35.7% | 7 | `256` (2); `325` (2); `500` (2); `22` (1); `33` (1); `44` (1); `55` (1) |
    | Topt·V8 | 26.5% | 546 | `1` (689); `2` (26); `20` (8); `40` (6); `10` (6); `36` (4); `25820` (4); `5` (4) |
    | eTic·Adım | 29.1% | 366 | `1` (946); `2` (156); `3` (53); `4` (49); `5` (21); `7` (20); `6` (12); `10` (11) |
    | eTic·DBMob | 9.2% | 27 | `1` (258); `10` (22); `7` (21); `20` (17); `5` (11); `2` (7); `3` (6); `40` (4) |
    | Ürt·Elitra | 42.2% | 557 | `1` (212); `2` (194); `4` (113); `10` (89); `8` (83); `3` (79); `20` (60); `6` (50) |
    | Ürt·Zelmira | 37.1% | 277 | `30` (260); `1` (205); `21` (129); `10` (65); `2` (53); `60` (44); `3` (44); `50` (43) |
    | Ürt·Brango | 27.4% | 317 | `1` (158); `2` (75); `50` (70); `20` (50); `10` (45); `3` (40); `100` (36); `5` (36) |

??? abstract "CIKANMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 89.9% | 11 | `1` (4318); `2` (298); `3` (60); `4` (20); `5` (12); `6` (6); `8` (2); `13` (1) |
    | Rest·Altın | 99.0% | 9 | `1` (4831); `2` (60); `3` (29); `4` (12); `5` (5); `8` (1); `7` (1); `1.5` (1) |
    | Sip·V1 | 86.6% | 3 | `1` (66); `2` (3); `3` (2) |
    | Rest·V2 | 58.4% | 11 | `1` (4239); `2` (417); `3` (153); `4` (108); `5` (37); `6` (19); `8` (8); `7` (7) |
    | Mezb·V3 | 60.7% | 4 | `1` (12); `3` (3); `2` (1); `0.01` (1) |
    | Topt·V8 | 73.4% | 1389 | `1000` (183); `500` (160); `2000` (133); `5000` (92); `3000` (87); `2500` (75); `100` (55); `250` (46) |
    | eTic·Adım | 65.9% | 99 | `1` (2617); `2` (143); `20` (32); `4` (27); `3` (23); `5` (16); `10` (16); `6` (10) |
    | eTic·DBMob | 90.8% | 57 | `1` (3549); `2` (470); `3` (122); `5` (103); `10` (96); `4` (79); `6` (26); `7` (26) |
    | Ürt·Elitra | 41.0% | 73 | `1` (1404); `2` (252); `3` (66); `4` (61); `5` (37); `6` (27); `8` (15); `7` (13) |
    | Ürt·Zelmira | 55.0% | 51 | `1` (1814); `2` (377); `3` (97); `5` (83); `10` (74); `4` (61); `15` (35); `20` (25) |
    | Ürt·Brango | 18.4% | 154 | `1` (100); `20` (75); `10` (65); `2` (42); `4` (30); `5` (28); `6` (26); `3` (23) |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.1% | 33 | `1` (4439); `2` (314); `3` (70); `4` (25); `5` (20); `8` (19); `6` (17); `40` (15) |
    | Rest·Altın | 99.0% | 10 | `1` (4663); `2` (168); `3` (68); `4` (24); `5` (12); `6` (2); `8` (1); `7` (1) |
    | Sip·V1 | 100.0% | 3 | `1` (77); `2` (3); `3` (2) |
    | Rest·V2 | 100.0% | 11 | `1` (4314); `2` (406); `3` (138); `4` (78); `5` (31); `6` (13); `7` (6); `1.5` (4) |
    | Mezb·V3 | 96.4% | 11 | `1` (12); `3` (3); `256` (2); `325` (2); `500` (2); `2` (1); `22` (1); `33` (1) |
    | Topt·V8 | 100.0% | 1783 | `1` (725); `1000` (184); `500` (161); `2000` (134); `5000` (93); `3000` (88); `2500` (76); `100` (56) |
    | eTic·Adım | 99.8% | 485 | `1` (3581); `2` (299); `4` (86); `3` (78); `5` (57); `20` (42); `10` (30); `7` (23) |
    | eTic·DBMob | 100.0% | 63 | `1` (3807); `2` (477); `3` (128); `10` (118); `5` (114); `4` (83); `7` (47); `20` (35) |
    | Ürt·Elitra | 100.0% | 581 | `1` (2277); `2` (491); `4` (187); `3` (168); `10` (106); `8` (106); `5` (100); `6` (81) |
    | Ürt·Zelmira | 100.0% | 311 | `1` (2331); `2` (447); `30` (287); `21` (146); `3` (145); `10` (140); `5` (118); `4` (93) |
    | Ürt·Brango | 100.0% | 490 | `1` (1889); `20` (152); `2` (146); `100` (131); `50` (125); `10` (122); `3` (88); `40` (80) |

??? abstract "REFBIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.9% | 2 | `Adet` (4949); `ADET` (19) |
    | Rest·Altın | 99.0% | 1 | `Adet` (4941) |
    | Sip·V1 | 100.0% | 1 | `ADET` (82) |
    | Rest·V2 | 100.0% | 1 | `Adet` (5000) |
    | Mezb·V3 | 96.4% | 3 | `Kg` (16); `ADET` (7); `Adet` (4) |
    | Topt·V8 | 100.0% | 4 | `Adet` (2811); `Kg` (1898); `Mt` (245); `M2` (46) |
    | eTic·Adım | 94.3% | 12 | `Adet` (3874); `Takım` (425); `adet` (202); `M2` (67); `Kg` (44); `M3` (31); `Metre` (27); `EA` (20) |
    | eTic·DBMob | 99.8% | 2 | `ADET` (4983); `Adet` (5) |
    | Ürt·Elitra | 83.2% | 13 | `ADET` (2430); `TAKIM` (709); `MT` (675); `BLOK` (218); `KG` (124); `TNK` (12); `TOP` (11); `Bobin` (6) |
    | Ürt·Zelmira | 92.1% | 8 | `Adet` (4328); `M2` (104); `METRE` (59); `Takım` (57); `Kg` (21); `M` (16); `MT` (4); `PAKET` (3) |
    | Ürt·Brango | 45.9% | 11 | `Adet` (1368); `ADET(UNIT)` (230); `Kg` (174); `EA` (152); `Takım` (130); `Metre` (58); `M2` (17); `Çift` (16) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 1 | `1` (4997) |
    | Rest·Altın | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (82) |
    | Rest·V2 | 100.0% | 1 | `1` (5000) |
    | Mezb·V3 | 100.0% | 1 | `1` (28) |
    | Topt·V8 | 100.0% | 1 | `1` (5000) |
    | eTic·Adım | 95.0% | 2 | `1` (4768); `6` (6) |
    | eTic·DBMob | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 83.2% | 1 | `1` (4200) |
    | Ürt·Zelmira | 92.1% | 1 | `1` (4592) |
    | Ürt·Brango | 45.8% | 1 | `1` (2163) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 3 | `Adet` (4949); `Net` (31); `ADET` (20) |
    | Rest·Altın | 100.0% | 2 | `Adet` (4941); `Net` (59) |
    | Sip·V1 | 100.0% | 1 | `ADET` (82) |
    | Rest·V2 | 100.0% | 1 | `Adet` (5000) |
    | Mezb·V3 | 100.0% | 4 | `Kg` (16); `KG` (7); `Adet` (4); `Net` (1) |
    | Topt·V8 | 100.0% | 5 | `Adet` (2778); `Kg` (1897); `Mt` (244); `M2` (46); `KG` (33) |
    | eTic·Adım | 99.0% | 14 | `Adet` (4066); `Takım` (425); `adet` (202); `M2` (62); `Kg` (44); `M3` (30); `Metre` (29); `KWH` (23) |
    | eTic·DBMob | 99.8% | 2 | `ADET` (4983); `Adet` (5) |
    | Ürt·Elitra | 97.7% | 15 | `ADET` (3071); `TAKIM` (758); `MT` (681); `BLOK` (218); `KG` (119); `TNK` (12); `TOP` (10); `Bobin` (6) |
    | Ürt·Zelmira | 100.0% | 10 | `Adet` (4327); `ADET` (408); `M2` (104); `METRE` (59); `Takım` (57); `Kg` (21); `M` (16); `MT` (4) |
    | Ürt·Brango | 100.0% | 13 | `Adet` (4125); `ADET(UNIT)` (230); `Kg` (170); `EA` (152); `Takım` (130); `Metre` (58); `Litre` (55); `ADET` (29) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.9% | 1316 | `173.99` (556); `174.4` (353); `349.99` (151); `1224.99` (66); `299.99` (63); `169.99` (58); `202.68` (52); `199.99` (47) |
    | Rest·Altın | 99.0% | 69 | `25` (1068); `0.01` (587); `90` (552); `650` (366); `60` (258); `350` (197); `220` (192); `200` (162) |
    | Sip·V1 | 98.8% | 17 | `3115.2` (16); `2200` (14); `1212` (10); `1200` (6); `100` (6); `3470.5` (6); `3247.2` (6); `3615.7` (3) |
    | Rest·V2 | 100.0% | 53 | `25` (1448); `50` (773); `75` (506); `650` (314); `685` (254); `725` (237); `675` (233); `300` (121) |
    | Mezb·V3 | 71.4% | 12 | `2` (3); `800` (3); `1150` (2); `15` (2); `1` (2); `500` (2); `1400` (1); `650` (1) |
    | Topt·V8 | 99.2% | 1399 | `20` (103); `17` (95); `18` (93); `19` (79); `20.6875` (79); `18.25` (75); `18.5` (71); `11600` (70) |
    | eTic·Adım | 99.7% | 2043 | `1194.99` (138); `30` (77); `1188` (59); `28.75` (57); `1144.28` (48); `1078.99` (45); `4998` (40); `1099.15` (38) |
    | eTic·DBMob | 100.0% | 1691 | `200` (87); `89` (85); `84.15` (73); `300` (68); `89.1` (68); `500` (58); `250` (56); `99` (55) |
    | Ürt·Elitra | 99.1% | 1540 | `400` (116); `1600` (110); `200` (98); `110` (94); `155` (77); `175` (66); `160` (66); `4.7727` (60) |
    | Ürt·Zelmira | 99.3% | 1347 | `35300` (63); `1500` (62); `13550` (61); `14000` (59); `11500` (59); `13000` (57); `14300` (54); `40000` (49) |
    | Ürt·Brango | 99.3% | 1407 | `65` (260); `120` (99); `170` (88); `20` (85); `50` (76); `3000` (72); `1400` (71); `110` (65) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (82) |
    | Rest·V2 | 100.0% | 1 | `TL` (5000) |
    | Mezb·V3 | 75.0% | 1 | `TL` (21) |
    | Topt·V8 | 100.0% | 2 | `TL` (4997); `$` (3) |
    | eTic·Adım | 99.2% | 3 | `TL` (4711); `$` (49); `€` (3) |
    | eTic·DBMob | 100.0% | 2 | `TL` (4381); `$` (619) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (3740); `$` (939); `€` (321) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (4738); `€` (186); `$` (76) |
    | Ürt·Brango | 100.0% | 3 | `TL` (4822); `$` (137); `€` (41) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 1503 | `173.99` (512); `174.4` (322); `349.99` (149); `1224.99` (65); `299.99` (62); `169.99` (54); `202.68` (50); `199.99` (44) |
    | Rest·Altın | 100.0% | 117 | `25` (1060); `0.01` (587); `90` (527); `650` (326); `60` (259); `350` (176); `220` (173); `200` (113) |
    | Sip·V1 | 98.8% | 21 | `3115.2` (15); `2200` (14); `1212` (9); `1200` (6); `3247.2` (6); `100` (5); `3470.5` (5); `3615.7` (3) |
    | Rest·V2 | 100.0% | 98 | `25` (1114); `50` (819); `75` (541); `650` (293); `685` (227); `725` (222); `675` (219); `300` (119) |
    | Mezb·V3 | 75.0% | 16 | `1150` (2); `650` (2); `1` (2); `500` (2); `800` (2); `1400` (1); `30` (1); `512` (1) |
    | Topt·V8 | 99.2% | 3743 | `11600` (74); `25520` (31); `23780` (28); `12180` (25); `1` (18); `3000` (18); `3150` (15); `1800` (14) |
    | eTic·Adım | 99.9% | 2468 | `1194.99` (136); `1188` (59); `1144.28` (47); `1078.99` (43); `4998` (38); `1099.15` (38); `1189` (30); `1130.99` (29) |
    | eTic·DBMob | 100.0% | 1873 | `200` (92); `89` (79); `300` (73); `84.15` (71); `89.1` (68); `500` (61); `400` (61); `99` (54) |
    | Ürt·Elitra | 99.0% | 2227 | `69700` (53); `3200` (45); `800` (38); `2400` (34); `160` (34); `400` (32); `200` (32); `1600` (32) |
    | Ürt·Zelmira | 99.4% | 1988 | `14000` (52); `35300` (50); `13550` (49); `13000` (47); `40000` (45); `14300` (44); `5500` (38); `19400` (36) |
    | Ürt·Brango | 99.3% | 2381 | `3000` (61); `4000` (49); `1500` (39); `35000` (35); `5000` (31); `2000` (31); `6000` (30); `25000` (28) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.8% | 6 | `TRD` (2594); `HB` (699); `TCMX` (13); `IDEFIX` (4); `N11` (4); `PZRM` (1) |
    | Mezb·V3 | 25.0% | 1 | `3` (7) |
    | eTic·Adım | 32.9% | 5 | `TRD` (2076); `HB` (188); `N11` (48); `IDEFIX` (22); `EPTT` (12) |
    | eTic·DBMob | 67.7% | 4 | `TRD` (2214); `HB` (956); `PZRM` (176); `N11` (56) |
    | Ürt·Brango | 0.0% | 1 | `19000` (1) |

??? abstract "MASRAF"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 0 | min `100` · max `41800` |

??? abstract "IND"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.4% | 51 | `20` (229); `10` (128); `40` (95); `25` (85); `15` (46); `50` (45); `6` (38); `45` (36) |
    | Rest·Altın | 22.8% | 41 | `100` (1356); `0.33` (5); `9.09` (5); `0.99` (3); `0.41` (3); `16.67` (2); `3.23` (2); `0.9` (2) |
    | Sip·V1 | 18.3% | 1 | `10` (15) |
    | Rest·V2 | 15.8% | 1 | `100` (837) |
    | Mezb·V3 | 14.3% | 4 | `2.71` (1); `1` (1); `20` (1); `10` (1) |
    | Topt·V8 | 0.2% | 5 | `5` (8); `25` (1); `4.9` (1); `1` (1); `5.5` (1) |
    | eTic·Adım | 1.7% | 49 | `5800` (14); `5900` (12); `56` (10); `60` (8); `57` (6); `10` (4); `6500` (4); `6300` (4) |
    | eTic·DBMob | 0.4% | 22 | `100` (3); `20.58` (1); `13.34` (1); `66.53` (1); `17.76` (1); `4.67` (1); `45.53` (1); `29.88` (1) |
    | Ürt·Elitra | 24.9% | 15 | `15` (534); `10` (233); `12` (135); `20` (114); `14` (64); `13` (46); `16` (14); `24` (6) |
    | Ürt·Zelmira | 36.9% | 6 | `50` (1788); `8` (33); `15` (3); `25` (1); `99.9` (1); `100` (1) |
    | Ürt·Brango | 0.3% | 4 | `16.66` (8); `99` (2); `35` (1); `30.006077` (1) |

??? abstract "INDTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 22.4% | 525 | `436.36` (27); `400` (16); `454.54` (12); `756` (9); `363.63` (9); `109.09` (8); `218.18` (7); `236.36` (7) |
    | Rest·Altın | 21.8% | 22 | `22.73` (609); `0.01` (587); `54.55` (92); `81.82` (26); `200` (6); `45.45` (4); `63.64` (4); `172.73` (3) |
    | Sip·V1 | 18.3% | 2 | `200` (12); `181.82` (3) |
    | Rest·V2 | 15.8% | 38 | `22.73` (535); `45.45` (121); `68.18` (54); `90.91` (26); `659.09` (9); `590.91` (8); `136.36` (8); `363.64` (7) |
    | Mezb·V3 | 10.7% | 3 | `5.45` (1); `99.01` (1); `79.21` (1) |
    | Topt·V8 | 0.2% | 12 | `2667.5` (1); `1785` (1); `172.98` (1); `50.88` (1); `753.1` (1); `153` (1); `196.35` (1); `187` (1) |
    | eTic·Adım | 1.5% | 91 | `2265.45` (3); `262.51` (2); `1829.29` (2); `1407.84` (2); `15998.18` (2); `5642.56` (2); `1195.74` (2); `21175` (1) |
    | eTic·DBMob | 0.4% | 24 | `255.06` (1); `50.42` (1); `2485.98` (1); `369.51` (1); `145.6` (1); `1326.23` (1); `597.87` (1); `62.5` (1) |
    | Ürt·Elitra | 24.9% | 590 | `10455` (46); `10440` (17); `9990` (16); `9720` (14); `8382` (12); `10650` (11); `28` (11); `13000` (11) |
    | Ürt·Zelmira | 36.9% | 564 | `22000` (26); `7700` (25); `7791.25` (23); `8222.5` (23); `11155` (22); `19415` (22); `20297.5` (21); `7452.5` (20) |
    | Ürt·Brango | 0.3% | 11 | `11995.2` (2); `217.8` (1); `118.8` (1); `19540.5` (1); `9163` (1); `13744.5` (1); `47545.97` (1); `18692.52` (1) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.4% | 3 | `10` (2980); `20` (1305); `1` (174) |
    | Rest·Altın | 99.0% | 1 | `10` (4941) |
    | Sip·V1 | 93.9% | 2 | `10` (54); `20` (23) |
    | Rest·V2 | 100.0% | 3 | `10` (4944); `20` (48); `1` (8) |
    | Mezb·V3 | 35.7% | 4 | `1` (5); `18` (3); `20` (1); `10` (1) |
    | Topt·V8 | 95.5% | 3 | `20` (4746); `1` (12); `10` (4) |
    | eTic·Adım | 88.7% | 3 | `10` (2712); `20` (1074); `1` (743) |
    | eTic·DBMob | 99.6% | 2 | `20` (4977); `10` (1) |
    | Ürt·Elitra | 32.2% | 5 | `20` (1013); `10` (601); `1` (5); `18` (5); `8` (3) |
    | Ürt·Zelmira | 42.5% | 3 | `20` (1838); `1` (101); `10` (63) |
    | Ürt·Brango | 23.9% | 2 | `20` (1172); `10` (60) |

??? abstract "KDVTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.1% | 1394 | `15.82` (512); `15.85` (322); `31.82` (117); `50` (62); `28.33` (54); `18.43` (50); `31.63` (40); `16.54` (39) |
    | Rest·Altın | 77.2% | 112 | `8.18` (500); `2.27` (450); `59.09` (325); `31.82` (176); `20` (167); `5.45` (166); `18.18` (111); `17.27` (103) |
    | Sip·V1 | 92.7% | 19 | `283.2` (15); `180` (12); `202` (10); `200` (9); `295.2` (6); `315.5` (5); `328.7` (3); `163.64` (3) |
    | Rest·V2 | 84.2% | 101 | `4.55` (698); `2.27` (579); `6.82` (487); `59.09` (277); `62.27` (223); `65.91` (213); `61.36` (210); `27.27` (116) |
    | Mezb·V3 | 35.7% | 9 | `0.18` (2); `252` (1); `0.08` (1); `4.95` (1); `7.92` (1); `105.08` (1); `52.38` (1); `3.84` (1) |
    | Topt·V8 | 94.7% | 3610 | `1933.33` (59); `3963.33` (28); `0.17` (18); `4253.33` (16); `600` (16); `400` (16); `1740` (15); `240` (15) |
    | eTic·Adım | 88.7% | 1948 | `108.64` (136); `108` (61); `104.03` (47); `98.09` (43); `454.36` (40); `99.92` (38); `108.91` (35); `108.09` (30) |
    | eTic·DBMob | 99.6% | 1781 | `33.33` (91); `14.83` (79); `50` (73); `14.02` (71); `14.85` (68); `83.33` (61); `66.67` (61); `16.5` (54) |
    | Ürt·Elitra | 31.8% | 1160 | `32` (31); `35` (24); `40` (22); `80` (17); `31` (13); `70` (12); `64` (11); `90` (10) |
    | Ürt·Zelmira | 42.5% | 1496 | `50` (13); `288.12` (10); `277.2` (9); `245.45` (9); `250` (9); `370.2` (9); `726.6` (8); `411.6` (8) |
    | Ürt·Brango | 23.3% | 798 | `300` (14); `7083.3` (14); `7083.33` (12); `800` (11); `400` (8); `24` (8); `1200` (7); `7083.34` (7) |

??? abstract "FATURANO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 3799 | `ISE[13 hane]` (3287); `[16 hane]` (607); `CNB[13 hane]` (462); `YF[14 hane]` (194); `TS[14 hane]` (193); `DMG[13 hane]` (34); `STF[13 hane]` (32); `ISF[13 hane]` (31) |
    | Rest·Altın | 100.0% | 929 | `[16 hane]` (160); `FTS000000/012391` (23); `FTS000000/012467` (20); `MN[14 hane]` (19); `FTS000000/012857` (19); `FTS000000/012873` (18); `FTS000000/012714` (18); `FTS000000/012872` (17) |
    | Sip·V1 | 97.6% | 47 | `ADI[13 hane]` (17); `CGD[13 hane]` (9); `FİS[7 hane]/00001` (5); `FİS[7 hane]/00003` (5); `FİS[7 hane]/00002` (4); `FİS[7 hane]/00013` (3); `FİS[7 hane]/00007` (3); `FİS[7 hane]/00015` (2) |
    | Rest·V2 | 100.0% | 718 | `FTS000000/014386` (42); `FTS000000/014873` (32); `FTS000000/014419` (24); `FTS000000/014500` (23); `FTS000000/015001` (22); `FTS000000/014860` (21); `FTS000000/014848` (21); `FTS000000/014843` (20) |
    | Mezb·V3 | 92.9% | 9 | `00001` (10); `FTS000000/000001` (5); `FİS[7 hane]/00001` (4); `FİS[7 hane]/00002` (2); `121126-2` (1); `121126-1` (1); `FTS000000/000004` (1); `FTS000000/000003` (1) |
    | Topt·V8 | 99.9% | 3265 | `TRF[13 hane]` (3481); `GIB[13 hane]` (293); `SMK[13 hane]` (112); `KHM[13 hane]` (91); `TRE[13 hane]` (80); `GHE[13 hane]` (67); `YRS[13 hane]` (67); `BRK[13 hane]` (61) |
    | eTic·Adım | 99.7% | 3373 | `ARA[13 hane]` (2529); `SHZ[13 hane]` (648); `BG[14 hane]` (299); `ARF[13 hane]` (277); `DDF[13 hane]` (110); `PTT[13 hane]` (83); `HD[14 hane]` (80); `AF[14 hane]` (75) |
    | eTic·DBMob | 100.0% | 3620 | `OZA[13 hane]` (3254); `OZK[13 hane]` (164); `HD[14 hane]` (111); `FİS-MERKEZ/00008` (82); `DDF[13 hane]` (62); `FİS-MERKEZ/00009` (39); `FİS-MERKEZ/00658` (27); `FİS-MERKEZ/00713` (26) |
    | Ürt·Elitra | 100.0% | 1950 | `CZM[13 hane]` (226); `FBA[13 hane]` (220); `KC[14 hane]` (201); `BYL[13 hane]` (151); `EGG[13 hane]` (108); `ISB[13 hane]` (65); `KT[14 hane]` (61); `FYT[13 hane]` (52) |
    | Ürt·Zelmira | 100.0% | 1630 | `RAM[13 hane]` (1508); `HAS[13 hane]` (1357); `SAR[13 hane]` (393); `ZMF[13 hane]` (369); `GHF[13 hane]` (319); `AHZ[13 hane]` (118); `BJM[13 hane]` (77); `2H[14 hane]` (76) |
    | Ürt·Brango | 99.8% | 2195 | `[16 hane]` (2486); `ELE[13 hane]` (100); `BAL[13 hane]` (94); `ZRH[13 hane]` (74); `RLM[13 hane]` (68); `KHF[13 hane]` (62); `BRF[13 hane]` (55); `CS[14 hane]` (45) |

??? abstract "IRSALIYENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 38.0% | 116 | `TS[14 hane]` (811); `YF[14 hane]` (657); `ISI[13 hane]` (2) |
    | Rest·Altın | 99.3% | 5 | `FTS000000/000003` (4440); `FTS000000/000004` (311); `[16 hane]` (171); `FTS000000/000005` (55) |
    | Sip·V1 | 2.4% | 2 | `FİS[7 hane]/00036` (1); `FİS[7 hane]/00011` (1) |
    | Rest·V2 | 13.2% | 165 | `FTS000000/005352` (34); `FTS000000/005370` (12); `FTS000000/005026` (11); `FTS000000/005189` (10); `FTS000000/005110` (10); `FTS000000/005364` (9); `FTS000000/005270` (9); `FTS000000/005174` (8) |
    | Mezb·V3 | 50.0% | 6 | `FTS000000/000001` (6); `FİS[7 hane]/00001` (4); `121126-2` (1); `121126-1` (1); `FTS000000/000003` (1); `FTS000000/000002` (1) |
    | Topt·V8 | 1.4% | 25 | `SNY00005` (27); `[16 hane]` (20); `FTS000000/000003` (13); `FTS000000/000002` (5); `FTSI00000/000001` (3); `TRF02355` (2); `IRS000000/000001` (1); `FTS000000/000001` (1) |
    | eTic·Adım | 4.3% | 196 | `BGF[13 hane]` (60); `BRL[13 hane]` (55); `MST[13 hane]` (2); `bts00006` (2); `GIB00019` (1); `GIB00018` (1); `SHZ[13 hane]` (1); `YYP00014` (1) |
    | Ürt·Elitra | 33.7% | 513 | `ELT-013-00/00703` (39); `ELT-013-00/00932` (27); `ELT-013-00/01082` (24); `ELT-013-00/01339` (20); `ELT-013-00/01132` (20); `ELT-013-00/01094` (20); `ELT-013-00/01016` (20); `ELT-013-00/00968` (19) |

??? abstract "DVZBIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.9% | 1326 | `173.99` (556); `174.4` (353); `349.99` (151); `1224.99` (66); `299.99` (63); `169.99` (57); `202.68` (52); `199.99` (47) |
    | Rest·Altın | 99.0% | 69 | `25` (1068); `0.01` (587); `90` (552); `650` (366); `60` (258); `350` (197); `220` (192); `200` (162) |
    | Sip·V1 | 98.8% | 17 | `3115.2` (16); `2200` (14); `1212` (10); `1200` (6); `100` (6); `3470.5` (6); `3247.2` (6); `3615.7` (3) |
    | Rest·V2 | 100.0% | 53 | `25` (1448); `50` (773); `75` (506); `650` (314); `685` (254); `725` (237); `675` (233); `300` (121) |
    | Mezb·V3 | 71.4% | 12 | `2` (3); `800` (3); `1150` (2); `15` (2); `1` (2); `500` (2); `1400` (1); `650` (1) |
    | Topt·V8 | 97.7% | 1344 | `20` (102); `17` (95); `18` (93); `19` (79); `20.6875` (78); `18.25` (75); `18.5` (71); `11600` (67) |
    | eTic·Adım | 99.7% | 2006 | `1194.99` (138); `30` (77); `1188` (59); `28.75` (57); `1144.28` (48); `1078.99` (45); `4998` (40); `1099.15` (38) |
    | eTic·DBMob | 100.0% | 2965 | `5` (49); `2` (40); `15` (24); `0.824605` (24); `16` (24); `2.5` (23); `6` (21); `3` (20) |
    | Ürt·Elitra | 99.1% | 2124 | `1600` (109); `110` (93); `200` (86); `155` (76); `160` (62); `175` (58); `69700` (53); `135` (46) |
    | Ürt·Zelmira | 99.3% | 1482 | `35300` (63); `1500` (62); `13550` (61); `14000` (59); `11500` (59); `13000` (57); `14300` (54); `40000` (49) |
    | Ürt·Brango | 98.9% | 1476 | `65` (260); `120` (87); `170` (85); `20` (84); `50` (72); `3000` (71); `1400` (70); `110` (65) |

??? abstract "STOKDOVIZEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.9% | 1474 | `173.99` (512); `174.4` (322); `349.99` (149); `1224.99` (65); `299.99` (62); `169.99` (54); `202.68` (50); `199.99` (44) |
    | Rest·Altın | 99.0% | 113 | `25` (1060); `0.01` (587); `90` (526); `650` (326); `60` (258); `350` (176); `220` (173); `200` (113) |
    | Sip·V1 | 98.8% | 21 | `3115.2` (15); `2200` (14); `1212` (9); `1200` (6); `3247.2` (6); `100` (5); `3470.5` (5); `3615.7` (3) |
    | Rest·V2 | 100.0% | 98 | `25` (1114); `50` (819); `75` (541); `650` (293); `685` (227); `725` (222); `675` (219); `300` (119) |
    | Mezb·V3 | 71.4% | 15 | `1150` (2); `650` (2); `1` (2); `500` (2); `800` (2); `1400` (1); `30` (1); `512` (1) |
    | Topt·V8 | 97.7% | 3689 | `11600` (71); `25520` (28); `23780` (27); `12180` (25); `1` (18); `3000` (17); `3150` (15); `1800` (14) |
    | eTic·Adım | 99.7% | 2392 | `1194.99` (136); `30` (71); `1188` (59); `28.75` (55); `1144.28` (47); `1078.99` (43); `4998` (38); `1099.15` (38) |
    | eTic·DBMob | 100.0% | 3206 | `10` (28); `15` (26); `0.824605` (24); `20` (22); `16` (20); `22.792982` (20); `25` (19); `1.145317` (18) |
    | Ürt·Elitra | 99.1% | 2794 | `69700` (53); `3200` (40); `800` (33); `160` (32); `65000` (26); `175` (25); `1600` (25); `400` (25) |
    | Ürt·Zelmira | 99.3% | 2172 | `14000` (52); `35300` (50); `13550` (49); `13000` (47); `40000` (44); `14300` (44); `5500` (37); `19400` (36) |
    | Ürt·Brango | 98.9% | 2433 | `3000` (62); `4000` (50); `1500` (38); `35000` (35); `2000` (31); `5000` (30); `6000` (29); `25000` (28) |

??? abstract "IND2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.6% | 6 | `7` (15); `2` (14); `15` (3); `30` (1); `25` (1); `20` (1) |
    | Ürt·Zelmira | 35.5% | 6 | `10` (951); `15` (549); `5` (211); `20` (30); `13.5` (7); `13` (3) |

??? abstract "IND3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 3 | `19` (7); `5` (3); `16` (1) |
    | Ürt·Zelmira | 0.2% | 2 | `10` (7); `5` (3) |

??? abstract "SEVKTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 37.9% | 1466 | min `2026-01-01T11:18:17` · max `2026-11-18T14:34:21` |
    | Rest·Altın | 100.0% | 2230 | min `2026-08-02T05:42:04` · max `2026-11-13T16:58:00` |
    | Sip·V1 | 86.6% | 54 | min `2026-09-14T13:51:22` · max `2026-11-14T18:02:24` |
    | Rest·V2 | 100.0% | 1408 | min `2025-12-12T16:17:59` · max `2026-06-08T15:32:38` |
    | Mezb·V3 | 50.0% | 12 | min `2026-11-10T13:03:59` · max `2026-11-14T12:05:36` |
    | Topt·V8 | 0.4% | 23 | min `2026-04-20T17:02:35` · max `2026-05-19T17:46:58` |
    | Ürt·Elitra | 33.4% | 171 | min `2025-04-09T00:00:00` · max `2026-11-20T00:00:00` |

??? abstract "BIRIMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 43.8% | 954 | `1745.45` (27); `453.64` (26); `881.81` (26); `227.27` (22); `454.55` (17); `772.27` (15); `818.17` (15); `66.18` (13) |
    | Rest·Altın | 87.0% | 95 | `22.73` (1034); `81.82` (540); `590.91` (422); `54.55` (258); `318.18` (209); `200` (205); `181.82` (140); `218.18` (106) |
    | Sip·V1 | 3.7% | 3 | `1000` (1); `1010` (1); `100` (1) |
    | Rest·V2 | 8.5% | 48 | `22.73` (78); `45.45` (36); `68.18` (30); `181.82` (24); `590.91` (19); `272.73` (16); `659.09` (15); `22.725` (7) |
    | Mezb·V3 | 25.0% | 7 | `792` (1); `495.05` (1); `792.08` (1); `541.67` (1); `545.45` (1); `420.79` (1); `712.87` (1) |
    | Topt·V8 | 45.9% | 581 | `12.1` (330); `24` (174); `0.59` (107); `17.7` (93); `8` (84); `9666.67` (59); `17400` (59); `10.42` (45) |
    | eTic·Adım | 7.5% | 55 | `3300` (61); `8900` (53); `425.81` (28); `1121.02` (21); `2750` (13); `0.02` (11); `4.34` (6); `2941.67` (6) |
    | eTic·DBMob | 81.5% | 763 | `10` (44); `3.33` (34); `1.67` (25); `0.83` (24); `2.5` (18); `12.5` (18); `1.17` (16); `19.007295` (16) |
    | Ürt·Elitra | 43.6% | 999 | `1600` (104); `110` (93); `155` (59); `135` (49); `90` (44); `190` (43); `5.5` (37); `120` (30) |
    | Ürt·Zelmira | 38.5% | 956 | `68.6` (26); `61.7` (23); `4000` (20); `87.6` (18); `1250` (18); `69.6` (18); `78.8` (17); `121.1` (16) |
    | Ürt·Brango | 34.7% | 212 | `1680.16` (195); `3000` (83); `2153.64` (73); `1400` (69); `1480` (55); `102` (38); `40` (29); `145` (27) |

??? abstract "TOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.2% | 185 | `2200` (9); `4284` (9); `123.22` (5); `14262.18` (4); `5742.69` (4); `9769.61` (3); `8568` (3); `14979.8` (3) |
    | Rest·Altın | 0.0% | 1 | `200` (1) |
    | Sip·V1 | 3.7% | 3 | `1000` (1); `1010` (1); `100` (1) |
    | Rest·V2 | 1.6% | 15 | `22.73` (28); `181.82` (10); `68.18` (6); `45.45` (3); `659.09` (2); `63.64` (2); `590.91` (1); `272.73` (1) |
    | Mezb·V3 | 7.1% | 2 | `7.92` (1); `495.05` (1) |
    | Topt·V8 | 45.5% | 1697 | `9666.67` (59); `19816.67` (28); `21266.67` (16); `25520` (15); `1770` (14); `12180` (14); `295` (14); `11600` (14) |
    | eTic·Adım | 12.0% | 253 | `3300` (40); `150` (21); `8900` (18); `6600` (10); `120` (10); `178000` (7); `35600` (7); `9660` (6) |
    | eTic·DBMob | 81.5% | 883 | `10` (35); `12.5` (21); `8.33` (14); `19.007295` (13); `16.65` (12); `250` (12); `25` (10); `20` (9) |
    | Ürt·Elitra | 60.2% | 1881 | `3200` (39); `160` (31); `800` (29); `175` (25); `400` (24); `1600` (23); `200` (22); `1240` (19) |
    | Ürt·Zelmira | 46.3% | 1620 | `500` (29); `4000` (21); `250` (20); `5000` (17); `750` (14); `12000` (10); `1440.6` (10); `1386` (9) |
    | Ürt·Brango | 87.9% | 1933 | `3000` (69); `33603.2` (41); `4000` (39); `16801.6` (33); `5000` (28); `35000` (28); `6000` (26); `40000` (26) |

??? abstract "IRSALIYETARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 46.5% | 19 | min `2025-12-31T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 99.0% | 12 | min `2026-08-02T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 100.0% | 9 | min `2026-09-14T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 100.0% | 10 | min `2025-12-12T00:00:00` · max `2026-06-08T00:00:00` |
    | Mezb·V3 | 53.6% | 3 | min `2026-11-10T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 100.0% | 321 | min `2024-01-02T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 67.2% | 73 | min `2025-12-30T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 32.5% | 67 | min `2025-12-21T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 100.0% | 162 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 282 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 133 | min `2026-01-01T00:00:00` · max `2026-12-31T00:00:00` |

??? abstract "KODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.0% | 1260 | `023225` (1114); `062319` (201); `063151` (90); `062559` (88); `003161` (78); `057153` (75); `003162` (68); `028390` (62) |
    | Rest·Altın | 99.0% | 88 | `ST-00065` (1068); `STK-000016` (577); `ST-00021` (326); `ST-00002` (304); `ST-00147` (295); `ST-00064` (258); `ST-00057` (255); `ST-00055` (212) |
    | Sip·V1 | 100.0% | 16 | `SYC008` (24); `SYC004` (18); `SYB008` (11); `003` (5); `SYB004` (5); `ALT018` (3); `SYC019` (3); `SYC016` (3) |
    | Rest·V2 | 100.0% | 90 | `STTM00000/00023` (1448); `STTM00000/00020` (637); `STTM00000/00057` (395); `STTM00000/00003` (306); `STTM00000/00049` (254); `STTM00000/00004` (226); `STTM00000/00005` (224); `STTM00000/00001` (117) |
    | Mezb·V3 | 96.4% | 13 | `00001` (7); `H00003` (3); `00027` (3); `SE0023` (2); `00019` (2); `H00001` (2); `00026` (2); `SE0075` (1) |
    | Topt·V8 | 100.0% | 451 | `1` (586); `A118` (438); `D00` (384); `9` (350); `A93` (213); `2` (211); `A101` (134); `13` (128) |
    | eTic·Adım | 98.2% | 421 | `H00012` (755); `152.25.003` (416); `153.012.013` (154); `H00014` (152); `152.22.025` (140); `H00001` (119); `H00003` (97); `152.04.003` (89) |
    | eTic·DBMob | 100.0% | 803 | `7084` (382); `1769` (348); `7007` (319); `T102B00054` (193); `2119` (156); `H00001` (118); `1584` (106); `001060` (79) |
    | Ürt·Elitra | 100.0% | 955 | `H00030` (252); `H00016` (150); `S-000065` (143); `S-006585` (69); `S-006355` (61); `H00015` (46); `S-006353` (45); `S-006398` (43) |
    | Ürt·Zelmira | 100.0% | 394 | `150.102.069` (773); `153.01.204` (139); `770.002` (120); `770.001` (103); `150.102.188` (100); `152.002.060` (88); `152.002.011` (66); `152.002.026` (60) |
    | Ürt·Brango | 100.0% | 654 | `770.15` (1166); `770.38` (301); `152.01.001` (241); `152.36.001` (206); `770.05` (162); `770.39` (158); `770.74` (83); `770.16` (76) |

??? abstract "ALTIND"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.2% | 102 | `18.17` (4); `758.09` (2); `0.29` (2); `0.9` (2); `0.5` (2); `0.25` (2); `1.02` (2); `0.85` (2) |
    | Rest·Altın | 3.0% | 85 | `0.23` (5); `0.45` (4); `2.45` (4); `0.34` (4); `81.82` (4); `36.36` (4); `0.3` (4); `0.49` (4) |
    | Rest·V2 | 0.0% | 0 | min `0` · max `45.45` |
    | Mezb·V3 | 14.3% | 4 | `14.66` (1); `14.62` (1); `10.72` (1); `19.3` (1) |
    | eTic·Adım | 1.0% | 43 | `670` (2); `570` (1); `194.39` (1); `837.38` (1); `1116.51` (1); `2472.27` (1); `1046.73` (1); `2332.71` (1) |
    | eTic·DBMob | 0.0% | 0 | min `0` · max `33.33` |
    | Ürt·Zelmira | 0.1% | 3 | `23.3` (1); `21.49` (1); `52.71` (1) |

??? abstract "DVZBIRIMMALIYETI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 44.8% | 970 | `1745.45` (27); `453.64` (26); `881.81` (26); `227.27` (22); `454.55` (17); `772.27` (15); `818.17` (15); `66.18` (13) |
    | Rest·Altın | 87.0% | 95 | `22.73` (1034); `81.82` (540); `590.91` (422); `54.55` (258); `318.18` (209); `200` (205); `181.82` (140); `218.18` (106) |
    | Sip·V1 | 3.7% | 3 | `1000` (1); `1010` (1); `100` (1) |
    | Rest·V2 | 8.5% | 48 | `22.73` (78); `45.45` (36); `68.18` (30); `181.82` (24); `590.91` (19); `272.73` (16); `659.09` (15); `22.725` (7) |
    | Mezb·V3 | 32.1% | 8 | `1` (2); `792` (1); `495.05` (1); `792.08` (1); `541.67` (1); `545.45` (1); `420.79` (1); `712.87` (1) |
    | Topt·V8 | 45.9% | 573 | `12.1` (330); `24` (174); `0.59` (107); `17.7` (93); `8` (84); `9666.67` (59); `17400` (59); `10.42` (45) |
    | eTic·Adım | 38.5% | 857 | `3300` (70); `30` (70); `28.75` (57); `8900` (53); `0.83` (36); `8.8` (29); `425.81` (28); `180` (24) |
    | eTic·DBMob | 84.8% | 539 | `10` (81); `0.4167` (50); `3.3333` (49); `1.1667` (45); `1.6667` (44); `0.8333` (43); `2.5` (38); `1.25` (30) |
    | Ürt·Elitra | 44.4% | 868 | `1600` (104); `110` (93); `155` (59); `135` (48); `4.7727` (46); `90` (44); `190` (43); `4.0909` (41) |
    | Ürt·Zelmira | 38.5% | 951 | `68.6` (26); `61.7` (23); `4000` (20); `87.6` (18); `1250` (18); `69.6` (18); `78.8` (17); `121.1` (16) |
    | Ürt·Brango | 40.1% | 422 | `1680.16` (195); `3000` (86); `2153.64` (73); `1400` (69); `1480` (55); `40` (38); `102` (38); `145` (28) |

??? abstract "DVZTOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.2% | 174 | `2200` (9); `4284` (9); `123.2218` (5); `14262.18` (4); `5742.69` (4); `21.98` (3); `9769.61` (3); `8568` (3) |
    | Rest·Altın | 0.0% | 1 | `200` (1) |
    | Sip·V1 | 3.7% | 3 | `1000` (1); `1010` (1); `100` (1) |
    | Rest·V2 | 1.6% | 15 | `22.73` (28); `181.82` (10); `68.18` (6); `45.45` (3); `659.09` (2); `63.64` (2); `590.91` (1); `272.73` (1) |
    | Mezb·V3 | 14.3% | 3 | `1` (2); `7.92` (1); `495.05` (1) |
    | Topt·V8 | 45.5% | 1696 | `9666.67` (59); `19816.67` (28); `21266.67` (16); `25520` (15); `1770` (14); `12180` (14); `295` (14); `11600` (14) |
    | eTic·Adım | 39.2% | 1415 | `3300` (42); `150` (25); `0.83` (21); `833.33` (21); `8900` (18); `2500` (13); `600` (12); `19.8` (10) |
    | eTic·DBMob | 84.8% | 714 | `10` (72); `0.4167` (29); `1.1667` (27); `12.5` (26); `2.5` (25); `1.6667` (22); `0.8333` (21); `5` (18) |
    | Ürt·Elitra | 44.4% | 1520 | `3200` (39); `1240` (19); `2700` (16); `1080` (16); `300` (12); `6400` (12); `1600` (12); `1100` (11) |
    | Ürt·Zelmira | 38.5% | 1379 | `4000` (20); `5000` (14); `12000` (10); `1440.6` (10); `1851` (9); `1250` (8); `3633` (8); `2058` (8) |
    | Ürt·Brango | 40.1% | 961 | `33603.2` (41); `16801.6` (33); `3000` (24); `35416.67` (20); `1500` (19); `35416.5` (18); `4000` (17); `6720.64` (15) |

??? abstract "OZELKOD2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.9% | 28 | `6500` (2); `2,99` (1); `4,2` (1); `7300` (1); `79,96` (1); `3` (1); `2,84` (1); `72` (1) |
    | Rest·Altın | 1.0% | 17 | `5` (13); `10` (13); `20` (7); `30` (6); `40` (4); `50` (3); `80` (2); `240` (2) |
    | Mezb·V3 | 3.6% | 1 | `64` (1) |
    | eTic·Adım | 0.2% | 13 | `1240` (1); `8000` (1); `11600` (1); `3500` (1); `2940` (1); `420` (1); `900` (1); `6725` (1) |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 49 | `0-0001` (3027); `0-00001` (740); `0-00002` (365); `0-0002` (227); `0-00003` (182); `0-00004` (100); `0-00005` (62); `0-0003` (46) |
    | Rest·Altın | 100.0% | 30 | `0-00001` (1023); `0-00002` (945); `0-00003` (819); `0-00004` (672); `0-00005` (535); `0-00006` (359); `0-00007` (244); `0-00008` (149) |
    | Sip·V1 | 100.0% | 3 | `0-00001` (67); `0-00002` (12); `0-00003` (3) |
    | Rest·V2 | 100.0% | 28 | `0-00001` (1009); `0-00002` (832); `0-00003` (768); `0-00004` (666); `0-00005` (527); `0-00006` (426); `0-00007` (229); `0-00008` (171) |
    | Mezb·V3 | 100.0% | 9 | `0-0001` (9); `0-00001` (5); `0-0002` (5); `0-0003` (3); `0-00002` (2); `9-00005` (1); `0-00004` (1); `0-00003` (1) |
    | Topt·V8 | 100.0% | 52 | `0-00001` (3228); `0-00002` (849); `0-00003` (343); `0-00004` (182); `0-00005` (97); `0-00006` (67); `0-00007` (47); `0-00008` (37) |
    | eTic·Adım | 100.0% | 87 | `0-0001` (2997); `0-0002` (260); `9-0001` (193); `0-00001` (176); `0-0003` (167); `0-0004` (129); `0-0005` (88); `0-00002` (72) |
    | eTic·DBMob | 100.0% | 88 | `0-0001` (3357); `0-00001` (247); `0-0002` (176); `0-00002` (169); `0-00003` (128); `0-00004` (110); `0-00005` (91); `0-00006` (82) |
    | Ürt·Elitra | 100.0% | 60 | `0-00001` (2115); `0-00002` (811); `0-00003` (494); `0-00004` (323); `0-00005` (217); `0-00006` (161); `0-00007` (132); `0-00008` (113) |
    | Ürt·Zelmira | 100.0% | 33 | `0-00001` (1683); `0-00002` (836); `0-00003` (499); `0-00004` (360); `0-00005` (265); `0-00006` (210); `0-00007` (170); `0-00008` (148) |
    | Ürt·Brango | 100.0% | 45 | `0-00001` (2002); `0-00002` (921); `0-00003` (471); `0-00004` (309); `0-0001` (222); `0-00005` (203); `0-0002` (123); `0-00006` (116) |

??? abstract "OTV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 2 | `100` (13); `10` (12) |

??? abstract "OTVTUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 4 | `296.78` (13); `126.63` (6); `33.61` (4); `23.02` (2) |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 85.4% | 1343 | `[13 hane]` (3313); `[12 hane]` (86); `[8 hane]` (80); `TYB3NCFVSN8EDFSK96` (71); `TYB21UGO74HOLW9261` (49); `TYBCJTIB7IY8GHEC80` (38); `TYBKQYF5TXDJ0XA057` (37); `[14 hane]` (34) |
    | Sip·V1 | 1.2% | 1 | `123456` (1) |
    | eTic·Adım | 30.8% | 216 | `[14 hane]` (435); `[13 hane]` (381); `2liSaksılık-C` (101); `antrasit3lü` (73); `BakeryBox-W` (56); `yenilazerantrasit` (54); `KRMSETcp` (50); `Damacana2` (46) |
    | eTic·DBMob | 69.2% | 432 | `[13 hane]` (1687); `[13 hane]-1` (224); `HBCV00002VW2RM` (178); `TYB8IWX0XXGTSQEQ65` (132); `HBCV00000N0WWA` (94); `[12 hane]` (71); `HBCV00002CCG7T` (64); `HBV00000Y2OEG` (51) |
    | Ürt·Brango | 8.3% | 116 | `KİLİTLİ` (75); `PANİKBAR+KOL` (61); `BRG-1713` (19); `PANİKBAR` (15); `BRG-1701` (14); `BRG-1706` (10); `MENFEZLİ` (7); `MASTER KİLİTLİ` (6) |

??? abstract "KDVSIZTOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.9% | 1594 | `158.17` (512); `158.55` (322); `318.17` (120); `1224.99` (63); `141.66` (54); `249.99` (54); `184.25` (50); `959.99` (42) |
    | Rest·Altın | 99.0% | 114 | `22.73` (1058); `0.01` (587); `81.82` (526); `590.91` (326); `54.55` (258); `318.18` (176); `200` (173); `181.82` (113) |
    | Sip·V1 | 98.8% | 20 | `2832` (15); `2000` (14); `1010` (10); `1000` (7); `2952` (6); `100` (5); `3155` (5); `3287` (3) |
    | Rest·V2 | 100.0% | 104 | `22.73` (1114); `45.45` (819); `68.18` (541); `590.91` (285); `622.73` (227); `659.09` (222); `613.64` (213); `272.73` (119) |
    | Mezb·V3 | 71.4% | 16 | `1150` (2); `1` (2); `495.05` (2); `792.08` (2); `1400` (1); `30` (1); `512` (1); `650` (1) |
    | Topt·V8 | 99.2% | 3759 | `9666.67` (59); `19816.67` (28); `0.83` (18); `3000` (18); `11600` (17); `21266.67` (16); `1200` (16); `2000` (16) |
    | eTic·Adım | 99.6% | 2458 | `1086.35` (136); `1080` (62); `1040.25` (47); `980.9` (43); `4543.64` (38); `999.23` (38); `1080.91` (30); `1028.17` (29) |
    | eTic·DBMob | 100.0% | 1870 | `166.67` (91); `74.17` (79); `250` (73); `70.13` (71); `74.25` (68); `416.67` (61); `333.33` (61); `82.5` (54) |
    | Ürt·Elitra | 99.0% | 2232 | `69700` (53); `3200` (45); `800` (38); `2400` (34); `160` (33); `400` (32); `200` (32); `1600` (32) |
    | Ürt·Zelmira | 99.3% | 2007 | `35300` (50); `14000` (49); `13550` (49); `13000` (47); `40000` (45); `14300` (44); `5500` (37); `19400` (36) |
    | Ürt·Brango | 99.3% | 2380 | `3000` (61); `4000` (49); `1500` (39); `35000` (35); `5000` (31); `2000` (31); `6000` (30); `25000` (28) |

??? abstract "IR_SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 1 | `0-00001` (2) |
    | Sip·V1 | 2.4% | 1 | `0-00001` (2) |
    | Mezb·V3 | 7.1% | 1 | `0-0001` (2) |
    | Topt·V8 | 0.9% | 29 | `0-00001` (18); `0-0002` (2); `0-0001` (2); `0-00002` (2); `0-0027` (1); `0-0026` (1); `0-0025` (1); `0-0024` (1) |
    | eTic·Adım | 4.3% | 2 | `0-0001` (196); `0-0002` (1) |
    | Ürt·Elitra | 33.7% | 43 | `0-0001` (514); `0-0002` (308); `0-0003` (202); `0-0004` (135); `0-0005` (92); `0-0006` (71); `0-0007` (56); `0-0008` (46) |

??? abstract "TEVKIFAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 6.1% | 1 | `1` (179) |
    | Sip·V1 | 13.4% | 1 | `1` (11) |
    | Topt·V8 | 7.8% | 1 | `1` (393) |
    | eTic·Adım | 12.0% | 1 | `1` (459) |
    | eTic·DBMob | 26.3% | 1 | `1` (1312) |
    | Ürt·Elitra | 22.2% | 1 | `1` (1292) |
    | Ürt·Zelmira | 92.1% | 1 | `1` (4591) |
    | Ürt·Brango | 71.2% | 1 | `1` (3645) |

??? abstract "TEVKIFAT_KDVSI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `957.36` · max `957.36` |
    | eTic·Adım | 0.7% | 30 | `5215.47` (1); `5853.17` (1); `1313.08` (1); `43.91` (1); `133.58` (1); `145.55` (1); `1309.09` (1); `52.38` (1) |
    | Ürt·Elitra | 0.0% | 0 | min `315` · max `315` |
    | Ürt·Brango | 0.8% | 28 | `109360` (1); `115680` (1); `2928` (1); `74732` (1); `138720` (1); `107360` (1); `93600` (1); `121600` (1) |

??? abstract "SEVIYE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.1% | 1 | `-1` (6) |
    | eTic·DBMob | 0.5% | 2 | `-1` (35); `-2` (2) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.1% | 1 | `Satış Faturası` (11) |
    | Sip·V1 | 86.6% | 8 | `Satış Faturası` (28); `Satış` (25); `Alış` (9); `Alış Faturası` (4); `Alış İade Faturası` (2); `Alış İade` (1); `Satış İade` (1); `Satış İade Faturası` (1) |
    | Rest·V2 | 85.6% | 1 | `Satış Faturası` (4548) |
    | Mezb·V3 | 21.4% | 1 | `Satış Faturası` (6) |

??? abstract "LOKASYON"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 10.4% | 1 | `İmha Et` (762) |
    | Rest·V2 | 15.8% | 1 | `İmha Et` (837) |
    | Mezb·V3 | 35.7% | 7 | `WBKN[8 hane]` (6); `OBBKK[8 hane]` (4) |
    | Topt·V8 | 0.0% | 2 | `-2` (1); `-1` (1) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 3400 | `ME*** NA*** SA***` (129); `HE***` (49); `TR***` (47); `YA*** PE*** NA*** SA***` (40); `SA*** OY*** VE*** KO***` (28); `De*** Gı*** Ld*** Şt***` (26); `AR*** AY***` (23); `gö*** ce***` (21) |
    | Rest·Altın | 100.0% | 16 | `PE*** SA***` (4925); `İh*** Sa***` (13); `Ha*** Bi***` (9); `is*** şi***` (9); `Mu*** Ka***` (8); `ER*** Bİ***` (7); `Ha*** be***` (6); `Ha*** He***` (6) |
    | Sip·V1 | 100.0% | 20 | `Zİ*** EV*** GE***` (35); `KI*** MO*** -*** AD***` (10); `YI*** Tİ*** YI***` (5); `ÜÇ*** MO*** VE*** DA***` (4); `SE*** Tİ*** AK***` (4); `BA*** GI***` (3); `AP*** DA***` (3); `AB*** ÖR***` (2) |
    | Rest·V2 | 100.0% | 1 | `PE***` (5000) |
    | Mezb·V3 | 100.0% | 6 | `Sİ*** AY***` (14); `AL*** KA***` (7); `AH*** AÇ*** ET***` (3); `İB*** KO***` (2); `AH*** CA***` (1); `AR*** CA*** ER***` (1) |
    | Topt·V8 | 100.0% | 284 | `ŞE*** AR*** NA***` (337); `TÜ*** DI*** Tİ*** Lİ***` (304); `EN*** AM*** GI*** İN***` (263); `CE*** BÜ*** MO*** A.***` (260); `Sİ*** KA*** SA*** VE***` (130); `PL*** Kİ*** MA*** VE***` (130); `ÇÖ*** MA*** SA*** VE***` (111); `Lİ*** PA*** İT*** İH***` (102) |
    | eTic·Adım | 99.9% | 2353 | `SE*** IN*** UR*** SA***` (647); `BO*** GR*** MA*** PA***` (243); `TR***` (182); `TE*** YA*** US***` (135); `DS*** Gr*** Da*** İl***` (121); `DE*** MA*** SA***` (108); `Po*** ve*** Te*** Te***` (83); `D-*** EL*** Hİ*** VE***` (80) |
    | eTic·DBMob | 100.0% | 2965 | `ME*** PE*** SA***` (608); `PA***` (182); `HA*** Bİ*** A.***` (129); `D-*** EL*** Hİ*** VE***` (111); `AK*** Cİ***` (94); `ER*** GI*** Bİ*** ME***` (75); `DS*** Gr*** Da*** İl***` (72); `TR***` (71) |
    | Ürt·Elitra | 100.0% | 309 | `ŞA*** BE*** İS***` (584); `Çö*** Ma*** Sa*** Ti***` (255); `FE*** EL*** EN*** MO***` (221); `ÇO*** YA*** NA*** LO***` (203); `BY*** TE*** İN*** İT***` (156); `Cİ*** AH*** MO***` (126); `GÖ*** İH*** MA*** GI***` (109); `Jİ*** FU***` (99) |
    | Ürt·Zelmira | 100.0% | 169 | `PE*** AM*** KA*** OL***` (773); `RA*** MO*** ÇO*** GE***` (363); `Mİ*** BE*** MU*** BE***` (326); `Sİ*** DT*** LT***` (274); `LA*** OR*** A.***` (245); `AH*** Kİ***` (152); `GÜ*** HI*** GÜ***` (133); `BA*** SH*** CH***` (133) |
    | Ürt·Brango | 100.0% | 286 | `MU*** SA***` (711); `FA*** İŞ*** HA*** KA***` (565); `FA*** İŞ*** HA*** MO***` (318); `FA*** İŞ*** ME*** İB***` (273); `TA*** AH*** VE*** ÇE***` (218); `TA*** AH*** NA***` (209); `MR*** İT*** İH*** DI***` (116); `MU*** ÇE*** KA*** [***` (101) |

??? abstract "EKACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 17.1% | 746 | `Beden - 4yaş` (11); `Kargo Fatura` (8); `Platform Hizmet Bedeli` (7); `BEDEN - 26` (6); `BEDEN - 30` (6); `Beden - 2yaş` (6); `BEDEN - 29` (5); `BEDEN - 25` (5) |
    | Rest·Altın | 10.4% | 1 | `Iade - İmha Et -` (762) |
    | Rest·V2 | 15.8% | 1 | `Iade - İmha Et -` (837) |
    | Mezb·V3 | 28.6% | 2 | `B` (7); `ödeme alındı` (1) |
    | eTic·Adım | 30.6% | 963 | `Kargo Bedeli` (54); `Reklam Bedeli` (45); `POSTA KARGOSU GELİRİ (0-20.000 GR)` (31); `YURTİÇİ KARGO GÖNDERİ GELİRİ (30.001GR/100.01 DESİ VE ÜZERİ)` (29); `POŞET` (27); `EKMEK` (23); `Kargo Fatura` (23); `MP Kargo Destek Yansıtma` (20) |
    | eTic·DBMob | 24.9% | 1161 | `MP Tahsilat Yönetim bedeli` (24); `MP Kargo Destek Yansıtma` (24); `MP Komisyon Bedeli` (24); `Kargo Fatura` (20); `MP Hizmet Bedeli` (19); `Platform Hizmet Bedeli` (18); `Komisyon Faturası` (10); `FATURALAB TZF HİZMET BEDELİ` (8) |
    | Ürt·Elitra | 3.8% | 55 | `metraj rica ediyoruz` (40); `METRAJ RİCA EDİYORUZ` (23); `tam adet istiyoruz` (22); `en küçük top` (20); `TAM METRAJ RİCA EDİYORUZ` (10); `KARTELA İÇİN` (7); `uzun kablolu olacak` (7); `ACİL SİPARİŞ` (6) |
    | Ürt·Zelmira | 24.9% | 770 | `BEYAZ` (21); `TEŞHİR` (20); `ÇİZİCİ BİLEME` (18); `TRF TESTERE BİLEME` (18); `MEŞE` (10); `ROLL EKMEK SADE` (9); `FULL BEYAZ` (9); `PİDE YARIM BORU` (8) |
    | Ürt·Brango | 15.6% | 371 | `153.01.238 - SAC DKP KESİLMİŞ` (24); `Alüminyum  Çelik Kapı Kanat Profili  Çizgili Sol` (22); `Alüminyum  Çelik Kapı Kanat Profili  Çizgili Sağ` (22); `LÜKS - 60*90 LÜKS KAPI DÜRBÜNÜ` (10); `3414-1023 - BASKISIZ / 2100*1300 C-BST (BEYAZ)` (9); `YÜN - TAŞYÜNÜ 5 CM` (9); `ÖZEL SPREY BOYA 400 ML` (8); `HOK MONO 5 ANAHTAR MİLLİ` (8) |

??? abstract "OZELKOD3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 5.9% | 7 | `CANFES ŞAHİN` (109); `SERPİL HANIM` (84); `NERİMAN ARI` (23); `FATMA BİLEN` (19); `muhammed aydemir` (15); `MÜŞTERİ` (15); `nazime urhan` (4) |
    | Rest·Altın | 90.1% | 7 | `Ersin Çelik` (1102); `İsmail Şimşek` (1095); `AliEren A.` (1001); `Ramazan Y` (794); `Adil Ş` (250); `Mustafa K` (4); `Kasa` (1) |
    | Sip·V1 | 93.9% | 1 | `M.ŞAHİN` (77) |
    | Rest·V2 | 18.0% | 1 | `MUSA MÜDÜR` (782) |
    | Mezb·V3 | 25.0% | 7 | `7` (1); `6` (1); `5` (1); `4` (1); `3` (1); `2` (1); `1` (1) |
    | Ürt·Elitra | 25.7% | 572 | `TEŞHİR` (115); `SHOWROOM` (33); `ZAHİD` (26); `STOK` (25); `ROMANYA` (14); `MÜŞTERİ` (13); `STOCK` (12); `MAĞAZA` (7) |
    | Ürt·Brango | 7.3% | 95 | `GÜNEYŞEHİR` (25); `YENİ PROJE` (19); `MEGA CO` (16); `Brango Fas` (14); `ALI OSSAILY` (12); `MUVFA LLC` (9); `OSMANİYE` (9); `VALİLİK ARKS.` (9) |

??? abstract "EKALAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.0% | 1 | `C62` (19) |
    | Rest·V2 | 1.1% | 1 | `0` (54) |
    | Topt·V8 | 0.0% | 1 | `1` (2) |
    | eTic·Adım | 27.7% | 14 | `C62` (1165); `KGM` (257); `NIU` (141); `MTQ` (31); `PK` (28); `EA` (26); `MTR` (24); `KWH` (11) |
    | eTic·DBMob | 3.8% | 3 | `C62` (200); `NIU` (10); `KWH` (2) |
    | Ürt·Brango | 15.6% | 12 | `C62` (257); `EA` (115); `NIU` (103); `KGM` (90); `MTR` (52); `SET` (44); `MTK` (17); `PR` (16) |

??? abstract "TOTALSTOK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 91.1% | 11 | `1` (4363); `2` (299); `3` (60); `4` (20); `5` (12); `6` (6); `8` (2); `13` (1) |
    | Rest·Altın | 99.0% | 10 | `1` (4663); `2` (168); `3` (68); `4` (24); `5` (12); `6` (2); `8` (1); `7` (1) |
    | Sip·V1 | 95.1% | 3 | `1` (73); `2` (3); `3` (2) |
    | Rest·V2 | 100.0% | 11 | `1` (4314); `2` (406); `3` (138); `4` (78); `5` (31); `6` (13); `7` (6); `1.5` (4) |
    | Mezb·V3 | 71.4% | 8 | `1` (12); `3` (2); `30` (1); `512` (1); `650` (1); `1000` (1); `45` (1); `0.01` (1) |
    | Topt·V8 | 74.1% | 1525 | `1000` (159); `500` (133); `2000` (121); `5000` (85); `3000` (82); `2500` (74); `100` (51); `1500` (46) |
    | eTic·Adım | 60.9% | 101 | `1` (2494); `2` (112); `4` (24); `5` (23); `3` (12); `72` (7); `336` (6); `140` (6) |
    | eTic·DBMob | 90.8% | 58 | `1` (3518); `2` (480); `3` (131); `5` (104); `10` (92); `4` (82); `7` (28); `6` (27) |
    | Ürt·Elitra | 34.0% | 15 | `1` (1286); `2` (220); `3` (54); `4` (39); `5` (16); `6` (12); `8` (8); `7` (7) |
    | Ürt·Zelmira | 3.1% | 31 | `10` (41); `15` (15); `30` (12); `5` (10); `21` (9); `2` (7); `12` (7); `8` (6) |
    | Ürt·Brango | 1.0% | 9 | `3` (5); `6` (5); `1` (2); `106` (1); `56` (1); `28` (1); `142` (1); `9050` (1) |

??? abstract "SATIRTUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.7% | 1749 | `158.17` (512); `158.55` (322); `318.17` (116); `1224.99` (63); `141.66` (54); `249.99` (54); `184.25` (50); `959.99` (42) |
    | Rest·Altın | 77.1% | 189 | `81.82` (481); `22.73` (445); `590.91` (310); `318.18` (172); `200` (162); `54.55` (155); `181.82` (113); `172.73` (101) |
    | Sip·V1 | 32.9% | 7 | `1800` (12); `1010` (7); `1636.36` (3); `3287` (2); `1000` (1); `100` (1); `2952` (1) |
    | Rest·V2 | 84.2% | 102 | `45.45` (698); `22.73` (579); `68.18` (487); `590.91` (277); `622.73` (223); `659.09` (213); `613.64` (210); `272.73` (116) |
    | Mezb·V3 | 64.3% | 17 | `1` (2); `30` (1); `512` (1); `650` (1); `1000` (1); `45` (1); `7.92` (1); `495.05` (1) |
    | Topt·V8 | 99.2% | 3761 | `9666.67` (59); `19816.67` (28); `0.83` (18); `3000` (18); `11600` (17); `21266.67` (16); `1200` (16); `2000` (16) |
    | eTic·Adım | 99.7% | 2468 | `1086.35` (136); `1080` (62); `1040.25` (47); `980.9` (43); `4543.64` (38); `999.23` (38); `1080.91` (30); `1028.17` (29) |
    | eTic·DBMob | 100.0% | 1870 | `166.67` (91); `74.17` (79); `250` (73); `70.13` (71); `74.25` (68); `416.67` (61); `333.33` (61); `82.5` (54) |
    | Ürt·Elitra | 99.0% | 2518 | `59245` (46); `3200` (45); `800` (38); `2400` (33); `1600` (32); `200` (31); `600` (31); `160` (31) |
    | Ürt·Zelmira | 99.3% | 2257 | `500` (31); `18000` (30); `4000` (29); `6300` (28); `3000` (27); `10800` (26); `250` (26); `5400` (25) |
    | Ürt·Brango | 99.2% | 2384 | `3000` (61); `4000` (49); `1500` (39); `35000` (35); `5000` (31); `2000` (31); `6000` (30); `25000` (28) |

??? abstract "SATIRKARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 36.3% | 881 | `1745.45` (27); `881.81` (26); `453.64` (25); `227.27` (22); `454.55` (18); `818.17` (15); `772.27` (14); `1818.18` (13) |
    | Rest·Altın | 77.1% | 188 | `81.82` (479); `22.73` (445); `590.91` (310); `318.18` (172); `200` (161); `54.55` (155); `181.82` (113); `172.73` (101) |
    | Sip·V1 | 26.8% | 4 | `1800` (12); `1010` (6); `1636.36` (3); `3287` (1) |
    | Rest·V2 | 82.6% | 102 | `45.45` (695); `22.73` (551); `68.18` (480); `590.91` (276); `622.73` (223); `659.09` (211); `613.64` (210); `272.73` (115) |
    | Mezb·V3 | 39.3% | 10 | `1` (2); `792.08` (1); `527.01` (1); `525.38` (1); `385.32` (1); `693.57` (1); `1500` (1); `1150` (1) |
    | Topt·V8 | 73.2% | 3044 | `0.83` (18); `3150` (9); `20430` (8); `6300` (6); `1260` (6); `18798` (6); `10500` (6); `6123.6` (6) |
    | eTic·Adım | 16.3% | 422 | `150` (23); `120` (10); `9660` (6); `6095` (6); `1200` (6); `300` (5); `600` (5); `-4400` (4) |
    | eTic·DBMob | 76.1% | 1016 | `1.67` (20); `3.33` (20); `2.5` (19); `4.17` (17); `4.18` (16); `0.83` (11); `6.67` (8); `8.37` (7) |
    | Ürt·Elitra | 40.8% | 998 | `59245` (46); `56610` (16); `55080` (14); `59160` (13); `47498` (12); `52000` (12); `60350` (11); `1340` (11) |
    | Ürt·Zelmira | 54.7% | 881 | `18000` (29); `6300` (27); `10800` (26); `3000` (25); `5400` (24); `15885` (23); `6077.5` (23); `8245` (22) |
    | Ürt·Brango | 17.7% | 599 | `71396.8` (14); `35698.4` (13); `59517.44` (10); `38198.4` (7); `158` (6); `74396.8` (6); `11000` (5); `6000` (5) |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.0% | 1 | `TL` (4950) |
    | Rest·Altın | 99.0% | 1 | `TL` (4941) |
    | Sip·V1 | 100.0% | 1 | `TL` (82) |
    | Rest·V2 | 100.0% | 1 | `TL` (5000) |
    | Mezb·V3 | 96.4% | 1 | `TL` (27) |
    | Topt·V8 | 100.0% | 1 | `TL` (5000) |
    | eTic·Adım | 77.1% | 3 | `TL` (3495); `$` (11); `€` (1) |
    | eTic·DBMob | 96.6% | 2 | `$` (4680); `TL` (108) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (4548); `$` (452) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (4999) |
    | Ürt·Brango | 100.0% | 2 | `TL` (4999); `€` (1) |

??? abstract "IS_IRSALIYEDEN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.3% | 1 | `1` (15) |
    | Sip·V1 | 47.6% | 1 | `1` (39) |
    | Mezb·V3 | 7.1% | 1 | `1` (2) |
    | Topt·V8 | 0.9% | 1 | `1` (49) |
    | eTic·Adım | 4.4% | 1 | `1` (207) |
    | Ürt·Elitra | 33.7% | 1 | `1` (1628) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `FT_Satis` (4752); `FT_Alis` (162); `FT_SatisIade` (82); `FT_AlisIade` (2); `IR_KonsinyeCikis` (2) |
    | Rest·Altın | 100.0% | 1 | `FT_Satis` (5000) |
    | Sip·V1 | 100.0% | 9 | `FT_Satis` (34); `IR_Satis` (26); `IR_Alis` (10); `FT_Alis` (5); `FT_AlisIade` (2); `FT_SatisIade` (2); `IR_KonsinyeCikis` (1); `IR_AlisIade` (1) |
    | Rest·V2 | 88.6% | 1 | `FT_Satis` (4359) |
    | Mezb·V3 | 100.0% | 4 | `FT_Satis` (17); `FT_Mustahsil` (7); `FT_Alis` (3); `IR_Satis` (1) |
    | Topt·V8 | 100.0% | 8 | `FT_Satis` (3279); `FT_Alis` (1343); `FT_SatisIK` (322); `IR_Alis` (27); `FT_AlisIade` (23); `FT_SatisIade` (3); `IR_Satis` (2); `IR_KonsinyeCikis` (1) |
    | eTic·Adım | 100.0% | 4 | `FT_Satis` (3050); `FT_Alis` (1943); `IR_Alis` (6); `FT_SatisIade` (1) |
    | eTic·DBMob | 100.0% | 4 | `FT_Satis` (4482); `FT_Alis` (289); `FT_AlisIade` (146); `FT_SatisIade` (83) |
    | Ürt·Elitra | 100.0% | 4 | `FT_Alis` (2983); `FT_Satis` (1966); `FT_AlisIade` (37); `FT_SatisIade` (14) |
    | Ürt·Zelmira | 100.0% | 4 | `FT_Satis` (2723); `FT_Alis` (2262); `FT_AlisIade` (13); `FT_SatisIade` (2) |
    | Ürt·Brango | 100.0% | 6 | `FT_Alis` (4087); `FT_Satis` (781); `FT_Ihracat` (116); `FT_AlisIade` (6); `FT_SatisIade` (5); `FT_SatisIK` (5) |

??? abstract "OzelKod3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 5.9% | 7 | min `8` · max `4061` |
    | Rest·Altın | 99.0% | 9 | min `1` · max `16` |
    | Rest·V2 | 14.4% | 1 | min `3` · max `5` |

??? abstract "ANABIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.7% | 1324 | `173.99` (556); `174.4` (353); `349.99` (151); `1224.99` (66); `299.99` (63); `169.99` (57); `202.68` (52); `199.99` (47) |
    | Rest·Altın | 89.5% | 69 | `25` (1032); `0.01` (536); `90` (425); `650` (285); `60` (255); `220` (162); `200` (147); `350` (146) |
    | Sip·V1 | 98.8% | 17 | `3115.2` (16); `2200` (14); `1212` (10); `1200` (6); `100` (6); `3470.5` (6); `3247.2` (6); `3615.7` (3) |
    | Rest·V2 | 61.4% | 53 | `25` (1448); `50` (773); `75` (506); `650` (314); `685` (254); `725` (237); `675` (233); `300` (121) |
    | Mezb·V3 | 53.6% | 10 | `800` (3); `1150` (2); `1` (2); `500` (2); `1400` (1); `650` (1); `600` (1); `1500` (1) |
    | Topt·V8 | 99.2% | 1401 | `20` (103); `17` (95); `18` (93); `19` (79); `20.6875` (78); `18.25` (75); `18.5` (71); `11600` (70) |
    | eTic·Adım | 99.1% | 2024 | `1194.99` (138); `30` (77); `1188` (59); `28.75` (57); `1144.28` (48); `1078.99` (45); `4998` (40); `1099.15` (38) |
    | eTic·DBMob | 100.0% | 1693 | `200` (87); `89` (85); `84.15` (73); `300` (68); `89.1` (68); `500` (58); `250` (56); `99` (55) |
    | Ürt·Elitra | 82.4% | 1124 | `400` (106); `1600` (105); `110` (94); `4.7727` (66); `155` (58); `69700` (53); `190` (52); `4.0909` (48) |
    | Ürt·Zelmira | 91.5% | 1101 | `35300` (63); `13550` (61); `14000` (59); `1500` (59); `11500` (59); `13000` (57); `14300` (54); `40000` (49) |
    | Ürt·Brango | 45.1% | 472 | `1400` (69); `1480` (55); `5250` (47); `40` (43); `5500` (35); `5400` (31); `120` (29); `3000` (29) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `2` (4756); `1` (244) |
    | Rest·Altın | 100.0% | 2 | `2` (4989); `1` (11) |
    | Sip·V1 | 100.0% | 2 | `1` (73); `2` (9) |
    | Rest·V2 | 100.0% | 1 | `2` (5000) |
    | Mezb·V3 | 89.3% | 2 | `1` (13); `2` (12) |
    | Topt·V8 | 100.0% | 2 | `2` (3627); `1` (1373) |
    | eTic·Adım | 99.8% | 2 | `2` (3037); `1` (1950) |
    | eTic·DBMob | 100.0% | 2 | `2` (4628); `1` (372) |
    | Ürt·Elitra | 100.0% | 2 | `1` (2997); `2` (2003) |
    | Ürt·Zelmira | 100.0% | 2 | `2` (2755); `1` (2245) |
    | Ürt·Brango | 100.0% | 2 | `1` (4092); `2` (908) |

??? abstract "SATIRKARORANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.5% | 37 | `100` (44); `-5.623178` (6); `24.984916` (2); `41.621208` (2); `49.995999` (2); `15.773957` (1); `40.545912` (1); `-198.313174` (1) |
    | Sip·V1 | 8.5% | 1 | `100` (7) |
    | Topt·V8 | 72.8% | 472 | `100` (2563); `33.69863` (50); `34.594594` (45); `39.5` (34); `4` (25); `28.823529` (21); `-21.518987` (19); `36.315789` (17) |
    | eTic·Adım | 11.9% | 201 | `100` (140); `25.946086` (7); `-97.777777` (4); `-6775` (4); `80.530973` (4); `76` (4); `21.089298` (3); `75.187969` (3) |
    | eTic·DBMob | 76.1% | 949 | `100` (161); `20` (12); `20.06721` (11); `24.981245` (11); `25.014997` (8); `20.086393` (7); `50` (7); `25` (6) |
    | Ürt·Elitra | 40.6% | 92 | `100` (1859); `43.9575` (4); `45` (3); `12.5` (3); `51.57` (3); `20` (2); `48.5675` (2); `40.6275` (2) |
    | Ürt·Zelmira | 54.8% | 77 | `100` (2637); `18.158567` (5); `10` (2); `28.395061` (2); `-20` (2); `2.222222` (2); `27.927927` (2); `-98.961937` (2) |
    | Ürt·Brango | 17.7% | 146 | `100` (363); `67.996952` (46); `68.885925` (27); `69.451636` (24); `70.873786` (21); `90.55421` (17); `70.779826` (15); `77.597866` (14) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 1 | `1` (5000) |
    | Rest·Altın | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (82) |
    | Rest·V2 | 100.0% | 1 | `1` (5000) |
    | Mezb·V3 | 89.3% | 1 | `1` (25) |
    | Topt·V8 | 100.0% | 1 | `1` (5000) |
    | eTic·Adım | 99.8% | 1 | `1` (4987) |
    | eTic·DBMob | 93.5% | 1 | `1` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Zelmira | 99.9% | 1 | `1` (4995) |
    | Ürt·Brango | 100.0% | 1 | `1` (5000) |

??? abstract "KarDurum"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.0% | 2 | `-2` (45); `-1` (2) |
    | Topt·V8 | 8.5% | 2 | `-2` (437); `-1` (11) |
    | eTic·Adım | 2.7% | 1 | `-2` (138) |
    | eTic·DBMob | 1.6% | 2 | `-2` (55); `-1` (2) |
    | Ürt·Elitra | 1.0% | 2 | `-1` (69); `-2` (7) |
    | Ürt·Zelmira | 1.0% | 2 | `-1` (33); `-2` (16) |
    | Ürt·Brango | 1.4% | 2 | `-2` (21); `-1` (19) |

??? abstract "HazirMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 1.6% | 5 | `1` (113); `3` (7); `2` (6); `5` (1); `4` (1) |
    | Rest·V2 | 6.5% | 7 | `1` (265); `2` (18); `4` (3); `6` (3); `3` (2); `9` (1); `7` (1) |

??? abstract "BekleyenMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.1% | 33 | `1` (4439); `2` (314); `3` (70); `4` (25); `5` (20); `8` (19); `6` (17); `40` (15) |
    | Rest·Altın | 97.6% | 11 | `1` (4557); `2` (157); `3` (63); `4` (23); `5` (12); `-1` (2); `8` (1); `7` (1) |
    | Sip·V1 | 100.0% | 3 | `1` (77); `2` (3); `3` (2) |
    | Rest·V2 | 93.7% | 12 | `1` (4053); `2` (387); `3` (138); `4` (72); `5` (31); `6` (11); `7` (5); `1.5` (4) |
    | Mezb·V3 | 96.4% | 11 | `1` (12); `3` (3); `256` (2); `325` (2); `500` (2); `2` (1); `22` (1); `33` (1) |
    | Topt·V8 | 100.0% | 1783 | `1` (725); `1000` (184); `500` (161); `2000` (134); `5000` (93); `3000` (88); `2500` (76); `100` (56) |
    | eTic·Adım | 99.8% | 485 | `1` (3581); `2` (299); `4` (86); `3` (78); `5` (57); `20` (42); `10` (30); `7` (23) |
    | eTic·DBMob | 100.0% | 63 | `1` (3807); `2` (477); `3` (128); `10` (118); `5` (114); `4` (83); `7` (47); `20` (35) |
    | Ürt·Elitra | 100.0% | 581 | `1` (2277); `2` (491); `4` (187); `3` (168); `10` (106); `8` (106); `5` (100); `6` (81) |
    | Ürt·Zelmira | 100.0% | 311 | `1` (2331); `2` (447); `30` (287); `21` (146); `3` (145); `10` (140); `5` (118); `4` (93) |
    | Ürt·Brango | 100.0% | 490 | `1` (1889); `20` (152); `2` (146); `100` (131); `50` (125); `10` (122); `3` (88); `40` (80) |

??? abstract "DeleteDateTime"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.5% | 102 | min `2025-12-31T00:00:00` · max `2026-11-18T14:24:21` |
    | Rest·Altın | 0.1% | 10 | min `2026-09-08T15:29:02` · max `2026-11-04T16:29:50` |
    | Sip·V1 | 100.0% | 65 | min `2026-09-14T13:51:22` · max `2026-11-14T18:02:24` |
    | Rest·V2 | 85.6% | 998 | min `2025-12-12T16:21:22` · max `2026-05-31T23:51:25` |
    | Mezb·V3 | 46.4% | 7 | min `2026-11-10T13:03:59` · max `2026-11-14T12:05:36` |
    | Topt·V8 | 99.0% | 3474 | min `2024-01-02T16:28:15` · max `2025-08-12T13:35:51` |
    | eTic·Adım | 39.0% | 295 | min `2025-12-30T00:00:00` · max `2026-11-17T13:46:44` |
    | eTic·DBMob | 25.6% | 742 | min `2025-12-21T00:00:00` · max `2026-11-17T10:54:44` |
    | Ürt·Elitra | 66.4% | 1829 | min `2026-01-05T12:24:56` · max `2026-11-16T17:32:16` |
    | Ürt·Zelmira | 100.0% | 1952 | min `2026-01-05T13:45:56` · max `2026-11-17T16:08:10` |
    | Ürt·Brango | 100.0% | 2161 | min `2026-01-03T00:00:00` · max `2026-11-16T14:53:24` |

??? abstract "URETICIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.0% | 1 | `1` (1) |
    | Rest·V2 | 5.2% | 1 | `1` (166) |
    | Mezb·V3 | 7.1% | 1 | `1` (2) |
    | Topt·V8 | 0.1% | 1 | `1` (3) |

??? abstract "Miktar2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 11.3% | 86 | `5` (51); `1` (47); `10` (43); `2` (39); `3` (28); `8` (21); `20` (20); `6` (18) |

??? abstract "Miktar3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 25.0% | 7 | `22` (1); `33` (1); `44` (1); `55` (1); `256` (1); `325` (1); `500` (1) |
    | Ürt·Brango | 10.7% | 77 | `5` (54); `10` (48); `1` (43); `2` (36); `3` (24); `8` (22); `20` (21); `4` (15) |

??? abstract "EKALAN1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 49.6% | 2758 | `[10 haneli numara]` (2594); `1041-1046` (22); `1043-1057` (14); `1041-1045` (13); `1043-1054` (13); `1043-1056` (11); `26525-30066` (10); `BEDEN - 23` (9) |
    | Rest·Altın | 99.5% | 1 | `1` (4949) |
    | Sip·V1 | 86.6% | 1 | `1` (71) |
    | Rest·V2 | 99.7% | 1 | `1` (4998) |
    | Mezb·V3 | 50.0% | 1 | `1` (14) |
    | Topt·V8 | 0.1% | 1 | `1` (4) |
    | eTic·Adım | 30.9% | 2135 | `[10 hane]` (2076); `[9 hane]` (60); `[8 hane]` (22) |
    | eTic·DBMob | 49.6% | 2409 | `[10 hane]` (2214); `[9 hane]` (56); `a4397b76-8901-4f96-aa2f-9c306a5dc205` (1); `f1c95f11-f496-433e-ad46-c3eab214d1eb` (1); `26d41047-f904-4dfa-9c37-fcd98e6700b6` (1); `66bce7e2-3102-42c1-92ae-f779ebfb1bde` (1); `e5e9d7f7-64ba-4436-9819-4b48e935560f` (1); `2336c5a3-107c-4979-a571-7c9e22a1ace7` (1) |

??? abstract "EKALAN2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 14.2% | 185 | `HBV00000B0E6Q` (80); `HBV00000GMJZT` (68); `HBCV00008FRU1F` (42); `SGBE[13 hane]` (35); `HBCV00004OVP0Y` (35); `AILEAKBE12069` (31); `HBCV00006HII63` (26); `HBCV00004QDPD8` (23) |
    | Rest·Altın | 10.5% | 2 | `Iade` (762); `Ikram` (6) |
    | Rest·V2 | 15.8% | 1 | `Iade` (837) |
    | eTic·Adım | 2.1% | 78 | `HBCV000083U30U` (25); `HBCV000083U19Z` (21); `HBCV000083U282` (14); `HBCV000083U1PT` (9); `HBCV000084LU6C` (6); `HBCV0000I7KGUT` (5); `HBCV00009YIXHN` (5); `HBCV[8 hane]PP` (5) |
    | eTic·DBMob | 18.1% | 133 | `HBCV00002VW2RM` (178); `HBCV00000N0WWA` (94); `HBCV00002CCG7T` (64); `HBV00000Y2OEG` (51); `HBV00000Y2OEE` (39); `HBCV00002JMHPT` (36); `HBCV000074SLU1` (29); `HBV00000VSB0W` (27) |

??? abstract "SECIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 18.5% | 1 | `1` (745) |
    | Rest·Altın | 100.0% | 1 | `1` (5000) |
    | Rest·V2 | 100.0% | 1 | `1` (5000) |
    | Mezb·V3 | 42.9% | 1 | `1` (12) |
    | Topt·V8 | 0.4% | 1 | `1` (21) |

??? abstract "OncekiAlis"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 53.4% | 446 | `12.1` (387); `24` (137); `0.59` (113); `17.7` (93); `8` (83); `17878.11` (73); `12.5` (69); `15` (59) |
    | eTic·Adım | 6.5% | 43 | `3300` (70); `8900` (53); `425.81` (29); `1121.016` (21); `1803.030303` (11); `0.016179` (10); `2941.665` (7); `1053.322586` (6) |
    | eTic·DBMob | 24.6% | 367 | `10` (77); `0.4167` (51); `3.3333` (49); `1.1667` (44); `1.6667` (42); `2.5` (40); `0.8333` (39); `1.25` (29) |
    | Ürt·Zelmira | 37.6% | 660 | `65.697757` (24); `107.186028` (21); `89.449571` (21); `78.301107` (21); `60.9` (21); `88.335515` (21); `69.368182` (20); `76.713109` (20) |
    | Ürt·Brango | 13.8% | 184 | `1400` (49); `1480` (47); `3000` (39); `130` (17); `4000` (15); `850` (15); `2500` (14); `23.4` (13) |

??? abstract "Kalite"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 14.9% | 1 | `1` (678) |

??? abstract "TevkifatYuzde"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `29.999905991771147` · max `29.999905991771147` |
    | eTic·Adım | 0.7% | 8 | `50` (23); `49.99995206572748` (1); `49.99995728813849` (1); `50.000190392780304` (1); `49.998282436192504` (1); `49.99515362993118` (1); `50.00068750257813` (1); `49.99979629667352` (1) |
    | Ürt·Elitra | 0.0% | 0 | min `50` · max `50` |
    | Ürt·Brango | 0.8% | 1 | `50` (28) |

??? abstract "KdvEderiTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.1% | 1394 | `15.82` (512); `15.85` (322); `31.82` (117); `50` (62); `28.33` (54); `18.43` (50); `31.63` (40); `16.54` (39) |
    | Rest·Altın | 77.2% | 112 | `8.18` (500); `2.27` (450); `59.09` (325); `31.82` (176); `20` (167); `5.45` (166); `18.18` (111); `17.27` (103) |
    | Sip·V1 | 90.2% | 19 | `283.2` (15); `180` (12); `202` (10); `200` (8); `295.2` (6); `315.5` (5); `163.64` (3); `328.7` (2) |
    | Rest·V2 | 84.2% | 101 | `4.55` (698); `2.27` (579); `6.82` (487); `59.09` (277); `62.27` (223); `65.91` (213); `61.36` (210); `27.27` (116) |
    | Mezb·V3 | 35.7% | 10 | `252` (1); `1` (1); `0.18` (1); `0.08` (1); `4.95` (1); `7.92` (1); `105.08` (1); `52.38` (1) |
    | Topt·V8 | 94.7% | 3610 | `1933.33` (59); `3963.33` (28); `0.17` (18); `4253.33` (16); `600` (16); `400` (16); `1740` (15); `240` (15) |
    | eTic·Adım | 88.9% | 1948 | `108.64` (136); `108` (61); `104.03` (47); `98.09` (43); `454.36` (40); `99.92` (38); `108.91` (35); `108.09` (30) |
    | eTic·DBMob | 99.6% | 2026 | `33.33` (89); `14.83` (79); `14.02` (71); `50` (71); `14.85` (68); `83.33` (61); `66.67` (61); `16.5` (53) |
    | Ürt·Elitra | 31.8% | 1208 | `32` (31); `35` (24); `40` (22); `80` (17); `31` (13); `70` (12); `64` (11); `90` (10) |
    | Ürt·Zelmira | 42.5% | 1496 | `50` (13); `288.12` (10); `277.2` (9); `245.45` (9); `250` (9); `370.2` (9); `726.6` (8); `411.6` (8) |
    | Ürt·Brango | 23.1% | 799 | `7083.33` (16); `300` (14); `7083.3` (14); `800` (11); `400` (8); `24` (8); `1200` (7); `7083.34` (7) |

??? abstract "SatirEderiTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.7% | 1749 | `158.17` (512); `158.55` (322); `318.17` (116); `1224.99` (63); `141.66` (54); `249.99` (54); `184.25` (50); `959.99` (42) |
    | Rest·Altın | 77.1% | 189 | `81.82` (481); `22.73` (445); `590.91` (310); `318.18` (172); `200` (162); `54.55` (155); `181.82` (113); `172.73` (101) |
    | Sip·V1 | 29.3% | 5 | `1800` (12); `1010` (7); `1636.36` (3); `100` (1); `3287` (1) |
    | Rest·V2 | 84.2% | 102 | `45.45` (698); `22.73` (579); `68.18` (487); `590.91` (277); `622.73` (223); `659.09` (213); `613.64` (210); `272.73` (116) |
    | Mezb·V3 | 64.3% | 17 | `1` (2); `30` (1); `512` (1); `650` (1); `1000` (1); `45` (1); `7.92` (1); `495.05` (1) |
    | Topt·V8 | 99.2% | 3763 | `9666.67` (59); `19816.67` (28); `0.83` (18); `3000` (18); `11600` (17); `21266.67` (16); `1200` (16); `2000` (16) |
    | eTic·Adım | 99.7% | 2476 | `1086.35` (136); `1080` (62); `1040.25` (47); `980.9` (43); `4543.64` (38); `999.23` (38); `1080.91` (30); `1028.17` (29) |
    | eTic·DBMob | 99.9% | 2164 | `166.67` (89); `74.17` (79); `70.13` (71); `250` (71); `74.25` (68); `416.67` (61); `333.33` (61); `82.5` (53) |
    | Ürt·Elitra | 99.0% | 2907 | `59245` (46); `3200` (45); `800` (36); `2400` (31); `160` (31); `1600` (30); `600` (27); `400` (26) |
    | Ürt·Zelmira | 99.3% | 2397 | `18000` (30); `4000` (29); `500` (29); `6300` (28); `10800` (26); `250` (26); `3000` (25); `5400` (25) |
    | Ürt·Brango | 99.0% | 2437 | `3000` (62); `4000` (50); `1500` (37); `35000` (35); `2000` (31); `5000` (30); `6000` (29); `25000` (28) |

??? abstract "TakimUrun"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.0% | 1 | `1` (1) |
    | eTic·Adım | 20.4% | 1 | `1` (111) |
    | Ürt·Elitra | 16.6% | 1 | `1` (746) |
    | Ürt·Zelmira | 42.0% | 1 | `1` (2074) |

??? abstract "EkVergiler"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.0% | 0 | min `31.53` · max `31.53` |

??? abstract "DigerDoviz"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 0.5% | 2 | `$` (33); `TL` (2) |

??? abstract "DigerDovizFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `1165.9` · max `1165.9` |
    | eTic·DBMob | 0.5% | 22 | `5` (5); `2` (4); `2500` (2); `3` (2); `0.2` (2); `20` (2); `2.5` (2); `1.8` (2) |

??? abstract "InsertTriggerProcCalisti"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 36.6% | 1 | `2` (1694) |
    | Rest·Altın | 53.4% | 0 | min `0` · max `2` |
    | Sip·V1 | 52.4% | 1 | `2` (43) |
    | Rest·V2 | 88.6% | 1 | `2` (4359) |
    | Mezb·V3 | 60.7% | 1 | `2` (17) |
    | Topt·V8 | 99.1% | 1 | `2` (4950) |
    | eTic·Adım | 56.7% | 1 | `2` (2444) |
    | eTic·DBMob | 12.4% | 0 | min `0` · max `2` |
    | Ürt·Elitra | 53.3% | 1 | `2` (2127) |
    | Ürt·Zelmira | 100.0% | 1 | `2` (5000) |
    | Ürt·Brango | 99.7% | 1 | `2` (5000) |

??? abstract "KimlikTmp"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.6% | 44 | `-1` (18); `-3` (16); `-4` (15); `-6` (13); `-5` (13); `-2` (13); `-7` (12); `-9` (10) |
    | Sip·V1 | 11.0% | 6 | `-6` (2); `-5` (2); `-4` (2); `-7` (1); `-3` (1); `-2` (1) |
    | Topt·V8 | 98.6% | 79 | `-1` (512); `-2` (426); `-3` (379); `-4` (334); `-5` (293); `-6` (251); `-7` (237); `-8` (216) |
    | eTic·Adım | 11.3% | 66 | `-1` (56); `-2` (44); `-3` (36); `-4` (30); `-5` (25); `-6` (21); `-8` (20); `-7` (20) |
    | eTic·DBMob | 28.3% | 308 | `-1` (93); `-2` (86); `-3` (72); `-4` (59); `-5` (43); `-6` (39); `-7` (36); `-8` (35) |
    | Ürt·Elitra | 66.3% | 134 | `-1` (142); `-2` (123); `-3` (113); `-4` (98); `-5` (90); `-6` (78); `-7` (77); `-8` (73) |
    | Ürt·Zelmira | 100.0% | 367 | `-5` (47); `-1` (47); `-4` (46); `-2` (45); `-10` (44); `-7` (44); `-6` (44); `-3` (44) |
    | Ürt·Brango | 84.2% | 216 | `-9` (103); `-7` (102); `-8` (99); `-4` (99); `-10` (98); `-11` (97); `-5` (97); `-6` (94) |

??? abstract "TevkifatEderiTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.6% | 30 | `5215.47` (1); `5853.17` (1); `1313.08` (1); `2198.762513` (1); `6688.924994` (1); `7288.314365` (1); `1309.09` (1); `2588.640552` (1) |
    | Ürt·Elitra | 0.0% | 0 | min `0` · max `315` |
    | Ürt·Brango | 0.1% | 13 | `129600` (1); `98852` (1); `145642.02` (1); `100051.09` (1); `122694.06` (1); `120528.49` (1); `116922.22` (1); `146.84` (1) |

??? abstract "FaturaDT_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 91.1% | 5000 | `154FAF62-8659-447D-8137-6C434A600F32` (1); `2793A6CB-E167-41FA-A4C2-1A49AC4258EE` (1); `15F99DA8-F679-4919-BCCC-EF619B3C4A49` (1); `074B4354-D766-4F52-9357-15E9F[7 hane]` (1); `[7 hane]A-3626-43DC-855C-0DD9F8C60768` (1); `A406A661-4CB2-473D-A225-E715662F3F03` (1); `7B[10 haneli numara]-4CC8-BA02-AD0DD4A6CAA3` (1); `10D59C6F-6974-4654-AF7D-05C7C214C311` (1) |
    | Rest·Altın | 100.0% | 5000 | `E42EB1D6-D9C9-479D-9EB9-B[9 hane]F2` (1); `9F727737-A5BF-4B57-B8AE-53F471FAF643` (1); `574ABD6A-6F7C-4CC6-A659-D2FBBFA2D75F` (1); `D4DC8266-88B8-4257-8C58-BC1F8A9AE149` (1); `[7 hane]B-1B38-4FD5-A2D5-8376B75C5E02` (1); `C79B3928-EBBA-4F0D-99FF-9698EECDF99E` (1); `F78C2A4F-295C-4652-97BC-9797B53047DC` (1); `411AF7EE-C5F0-473F-887D-FB[7 hane]FE1` (1) |
    | Sip·V1 | 100.0% | 82 | `0D35D7A8-83A6-4478-8D1E-7CCE556DB015` (1); `CBD6EDED-5FF2-414D-9D34-09B339507CE6` (1); `33CA7C85-915D-4E0A-9C73-E84BCB41FACE` (1); `FB6A2B43-7211-469B-A5AC-1B499269BE6D` (1); `E60FFFC5-676F-485E-A5F5-02D84FBA8D23` (1); `29D72CAD-DE24-4EC4-B836-1D48D90613B3` (1); `B4B245C9-DAFF-4E29-B8E9-A8B42CD716D4` (1); `60CA0A1B-7613-48DA-A6F2-D843ACA92557` (1) |
    | Rest·V2 | 40.2% | 5000 | `35B6A77D-BF36-4723-AD9D-88D55F8C07EE` (1); `11A4F457-7884-4DE3-AC5B-542C3CEC7AD9` (1); `C11FEF82-F5C0-42E6-884A-1B8B3BE71ADA` (1); `160F39A8-3A9E-44DD-AA6E-68F22BC57630` (1); `A22893CE-0A63-4826-920A-10979C159052` (1); `B74D2902-F31B-409C-8F26-6EB0E07E88CE` (1); `C431373E-8849-4571-B06A-DA8F3DE7DEAF` (1); `C06054EF-1F11-4A1B-82F1-5982D33989EB` (1) |
    | Mezb·V3 | 82.1% | 23 | `7D8FDEBE-7736-4C3B-B3E3-9D893B59E2D0` (1); `B8C89A64-53DD-4068-805B-[12 hane]` (1); `ABD0D55D-454F-47E6-BB93-A4A239ED8E99` (1); `61DDF9CB-6F2B-4B7F-A5CF-C1FBF90781B7` (1); `079D92BB-32EB-4FE7-A0AF-EEE11566F1E0` (1); `E5072BDE-1A86-4A1E-9D27-6A38C1AEB1B4` (1); `C1D01DC8-84B7-45FE-8AE1-2AD[7 hane]BC` (1); `C006C6CF-3F09-4A81-B966-31C[9 hane]` (1) |
    | Topt·V8 | 100.0% | 5000 | `1AB2F6C5-5033-4A3A-83D6-A932A18A9835` (1); `344BB2AB-CF33-4FD7-8032-BF8F2B23AB94` (1); `B78557B4-12E9-46BB-A645-1C313DF420CD` (1); `[8 hane]-CBE2-4BF9-B0BA-FA52C175B31C` (1); `2B7D7976-1651-43EB-9073-E3084F579BFB` (1); `76C52EEC-19DC-43C8-BBA0-D6F9B974C240` (1); `466984A2-0B63-4CC1-BD12-4748FE6FCDA5` (1); `FA32D87B-07CF-4687-B0B8-4C21E553029B` (1) |
    | eTic·Adım | 89.8% | 4794 | `2F5BE968-5DBA-40F9-879C-F0A0961B8B9C` (1); `F11E5B3B-1D71-4D67-AF3F-3A4544DCEA77` (1); `[7 hane]C-7EB3-4729-8FE8-58AB1E50C560` (1); `b6dac9eb-45ae-4ff7-8eaf-[7 hane]f4a3f` (1); `261ae83a-4160-413e-9796-1e5412eb4515` (1); `aaeaed4e-f386-4ef6-bb0a-db337e3bf465` (1); `534e3612-842e-4ffa-8fd0-2061d45bbb4c` (1); `bcb16cc3-37d2-4029-b0a5-d64c1f21c50f` (1) |
    | eTic·DBMob | 85.4% | 5000 | `637496b6-0fc8-42ac-8a07-81df46250dfb` (1); `cdd09686-b624-4450-a600-84d80b4a872b` (1); `2720D621-3128-4D78-A984-E29E37596CE4` (1); `4293EC06-33D0-495A-B653-B129654AA454` (1); `ED85A128-026D-40B0-852A-83B80CB68050` (1); `83A579BD-179C-4D80-9F81-A09D9903B597` (1); `df80a4a9-b064-4942-8a7d-07f7130c65bb` (1); `b5326c11-b009-414c-816a-c7e39ced0c67` (1) |
    | Ürt·Elitra | 73.2% | 3988 | `6c10fdf1-fa6d-49f4-9027-6d54be4b593e` (1); `06a92eb1-1295-4384-9963-6fb07fb21f16` (1); `4adf6d02-9817-46ae-82ce-4d839eeda723` (1); `91c9950e-8c3b-4eb1-a11a-[7 hane]ba1c7` (1); `8109A53A-B58A-40CC-91FD-9F69F00DD2C2` (1); `dd8e71de-b212-46e3-8f9a-b88d68750f0b` (1); `2cd76c7a-5d65-4f75-a474-de9640e4add9` (1); `09b66cc5-559e-4f79-8013-5711c2c0ab75` (1) |
    | Ürt·Zelmira | 100.0% | 5000 | `2FAEE746-07A2-4110-B9C4-FCD8AD2E8E50` (1); `B9004E8E-FD38-4FFA-A760-5747D7B362B8` (1); `4D54243C-290D-4323-B147-0E23B9D49D8B` (1); `9258A06A-433D-4E83-9D87-3224EEE4F6B5` (1); `F15E69C2-0243-4377-BD0C-DF3BEF97049B` (1); `F6D0864E-797A-4105-89CE-01EF[8 hane]` (1); `E3F80679-50E2-4BB2-9643-E12F043DDA75` (1); `1345C869-5F72-4A83-9F2D-ECFABCFBD6A8` (1) |
    | Ürt·Brango | 85.9% | 4497 | `6378D4B0-18A5-4BEA-8A29-44E07BFD5B93` (1); `0E8C0817-C616-4995-A200-3C3799FDE806` (1); `AD3844AA-442B-4E9E-A158-633D05B2DB0F` (1); `489F16EB-C756-47E1-BB75-0ECD165A5936` (1); `0098D7B3-B83D-4AC4-A2DF-D6F[7 hane]DF` (1); `2B61393E-77D5-43B6-8BF3-3DFFF0DE9990` (1); `8079B9BE-4FE4-45D9-A726-B2E[8 hane]E` (1); `BB08371A-4848-459D-9D7C-4D58EF68B721` (1) |

??? abstract "Fatura_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 45.5% | 818 | `93C3E27F-2883-4E24-98B8-FA3A5B96D356` (25); `FD1F1E28-4E0E-4E61-9A7F-13327A01A7FC` (20); `445E5A77-4EF0-430F-8B38-1E12757AE960` (17); `C5EE0F49-2463-4335-90E1-8A[8 hane]F9` (17); `[8 hane]-F772-4066-8C78-248088BACAC9` (15); `52F4CD0B-1A8D-4CCE-8F4A-328D05077B7F` (14); `322616F1-A6CE-421A-8611-756DFE050D59` (13); `0D713C44-6348-4EF9-8049-15304C7F5B7B` (13) |
    | Rest·Altın | 100.0% | 1863 | `AFA163DE-0201-4343-AC23-D90F2E7C8B2B` (14); `56F26486-B10C-4D68-9F66-AF65F[7 hane]` (12); `F6B464FF-EE5E-4582-B1D7-1403F82A071C` (12); `E78EB51A-2351-4D7C-99D1-[8 hane]ADAC` (12); `C7FB86EA-C8DA-4C99-8948-5F4421BAB7D1` (12); `B88CB680-E6B2-45CB-8D15-1244F59DF2CF` (11); `F4119AA8-51D5-4264-BCED-80997F6D8FC2` (11); `4B227FD8-5378-4327-A481-38DC5E7CF7D7` (11) |
    | Sip·V1 | 52.4% | 38 | `7DB1AA7B-DE9B-4FEA-88DA-E63276FA7E07` (3); `D0A6035C-699B-4725-96C7-9007BDF597A5` (2); `373DE5B0-1268-4159-97FB-60EE19C4FBBF` (2); `0069B587-7A0A-4D35-A5E1-E7DBEE87F735` (2); `2C03713F-5994-4FFD-A3B2-A698E1D3EC05` (1); `AE301A9C-B00F-456A-ABFE-542F34C3836C` (1); `D047EC76-CE78-4808-8DCE-B8BDA[7 hane]` (1); `16CDD9FE-B651-453C-A384-5507E6115BA6` (1) |
    | Rest·V2 | 49.5% | 1241 | `68F8F78C-B7BF-4457-BC36-FBF2740A09BD` (28); `5616CC6E-5998-4424-88DB-2754B40B7CFC` (20); `CB6AE90D-407D-421C-B461-A9CAD893885D` (19); `4CF6C375-C664-4A85-8C57-0941BFD259A7` (19); `6DB18A5C-C921-4DD5-B14D-2C[7 hane]A0E` (17); `AA8F6BCB-1317-49E9-BC19-B6B575CB3FF0` (16); `49A27AC1-8F95-42D1-BBA0-B3A08562B980` (16); `05EDC547-2EE6-499E-A002-92075DF4E894` (16) |
    | Mezb·V3 | 50.0% | 8 | `D6F88F2F-6866-481F-8FE3-B1ABA885B6C6` (4); `A90196CA-5005-4010-8CE6-63CB40D0F0C6` (2); `3E564EDD-61D7-4684-88B5-9D78AC7B28E1` (2); `4C05FD6B-C867-4FE2-BCD0-FAAC1BA750BC` (2); `A9116D03-BB8D-4CF3-B490-4F676A14A822` (1); `5F212A64-8FF1-40B8-9BB8-A5ED6437D392` (1); `E5AD799D-2046-4BF9-B1C8-02A78626B80B` (1); `FF51A25B-6385-4506-AC1E-A902F2D8AF15` (1) |
    | Topt·V8 | 21.0% | 713 | `6350EA2F-73BC-464C-8203-E0EE6B360B6F` (16); `FB5CB7A8-AB0B-4277-8C46-B853B5F2511F` (14); `65C64EF6-10F9-4C32-941F-B90E53CA99DB` (12); `CB585D09-1B9E-433D-883D-F05968EC621C` (12); `4C8890D4-5AEA-4F2F-980F-E0FB96BD3683` (11); `6D43D4CB-CA9E-488B-8CCB-2549D72EE651` (11); `10499C16-E6E9-46B8-8457-D330A4A8CA78` (11); `B4D44E1E-0C69-49EE-BA5C-CEB4B602979B` (10) |
    | eTic·Adım | 56.8% | 2732 | `7F153CB6-9828-437D-8C78-0C97D0F2BC49` (28); `B527EDB2-C622-4A1F-BB1E-98A60212F182` (20); `081F167B-16EB-438A-8B20-9D96A93A21F8` (17); `0AFC72D8-E736-4781-949C-5C62B71BB141` (13); `F7A2D250-DD4F-45A5-9A33-514E45CD603F` (12); `1576F914-F3F7-4876-9141-E45D9F774784` (9); `4D41A256-86C1-44AA-AF0A-E26157C3BE3D` (8); `[8 hane]-E8A1-4095-AB1F-8E5088CA2E81` (8) |
    | eTic·DBMob | 55.0% | 3493 | `7888A8F9-0729-4270-AA8A-78914E4ABA2D` (82); `80CCB7E7-890F-4601-84BF-DD36929B2B7A` (39); `258C6752-C99A-442D-A657-4FA59C198A0E` (27); `02D9774C-8F48-451B-9D9D-3D1DFCD3AC05` (26); `8EC6157E-D3BC-4140-9D53-3F100220C03B` (26); `5F9E9C9C-B67C-4BB4-A047-6BA3A2E8D83F` (25); `83319A19-96F8-4262-8A63-F750DAA2CBF2` (23); `A28E290D-5D8C-4A1D-9FAC-04602E608EBF` (21) |
    | Ürt·Elitra | 99.4% | 2133 | `FB6A1952-A40B-4A31-AF04-4A6F[8 hane]` (39); `9A51E9D6-E6D8-426A-B658-3D35F6605CF6` (37); `4386E4D8-0369-439B-8FE2-DE8F74D2C53D` (35); `47E7F362-19C8-4784-821C-5F8836DF357F` (27); `FB27B97A-1908-415A-B957-234F318D61E7` (25); `41B6834C-41DF-4BBE-878E-5C61B6ADEE62` (25); `1E3F86EA-47A3-4D07-92B2-FC810B1DCC73` (24); `65010D1A-2C0F-4DB2-AD85-0ED[8 hane]E` (23) |
    | Ürt·Zelmira | 100.0% | 1690 | `021EF975-1E39-4B9E-8340-788F7A705CAB` (32); `D782FC54-5519-45F6-8C0F-F302737C52DE` (25); `763AB35C-6C14-4445-AB9D-C749C47AD776` (24); `67096D54-600C-4518-8A98-85DF5BC5D16C` (24); `F652B6AF-84DF-4C33-BEAD-113C4B8DE585` (23); `1122C787-7CE4-4482-92B4-DF104A084A5E` (22); `1BEDFA08-421A-4321-BF03-F892023AD521` (21); `1ED67DA1-3728-44CF-86BC-8BF502BFD4A1` (21) |
    | Ürt·Brango | 84.2% | 2027 | `8F3C09B5-4369-42A7-AD43-9CA058DFDF2B` (18); `C4340D84-D895-45AE-82FD-7950DD579560` (17); `[8 hane]-B996-4281-9A58-F3D717C1ADB6` (16); `1099DEC1-115C-4CDE-96E9-E495E66ED98F` (15); `467C6890-2A4C-40DA-8F01-27CAE12A31D1` (14); `6F0DDC0E-5A78-4762-A1CD-3086C5F5A595` (14); `01E71D2C-65B4-48AC-9241-93F9B0E62B5A` (14); `4801EFBA-669C-48B6-AD4A-F031C43D89E5` (13) |

??? abstract "Irsaliye_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 2 | `FBF57F9E-9817-45E6-908B-D6D3A38E1B75` (1); `19D993D0-1EFB-4093-B41D-BAC5216BC1B8` (1) |
    | Sip·V1 | 47.6% | 31 | `D599CFB8-B219-4803-BAA4-FA9ECEE10545` (3); `D48A920C-8F35-4602-BA53-2B2F86E158CD` (2); `3493F906-8F0D-466D-99A9-7A6FD74BF39F` (2); `4ABABAF5-7197-462E-9781-1F8C4947EC70` (2); `8F46C22F-7B44-45AA-B605-331DAD903BEF` (2); `76BC4005-DAA0-47CC-ABEA-0D4030BC70B4` (2); `466A9512-B7CA-4E36-A8A5-01062AEC5244` (2); `A09FB350-E31B-4F33-979C-4F0D730C2D25` (1) |
    | Mezb·V3 | 7.1% | 2 | `e43c7fae-8eee-41e1-a691-2cb146ec14ab` (1); `f7ade6b4-7003-4787-b6e9-d9ce3fc10d85` (1) |
    | Topt·V8 | 0.6% | 6 | `1da6baad-8784-42c7-ad31-e0c05384d323` (27); `a90f9add-d64a-4ca0-b634-6461b577c106` (2); `8000C37D-86D6-4E1F-AA59-1307D8FBB627` (1); `127BFDD6-F1C8-40AF-813D-B83FF7EA1D93` (1); `9CA783B4-01ED-4E7E-A9BE-BB13169DAA5C` (1); `5A1FE6BE-6DC5-42B9-A52D-3113C87DFF08` (1) |
    | eTic·Adım | 0.1% | 3 | `f8e13c6d-2794-4860-94c3-83582a6cca4f` (2); `23e612d4-fe00-4a85-9e7f-5fa262e48de1` (1); `9309aa29-e052-4a7a-8865-c6dd3e8dba59` (1) |
    | Ürt·Elitra | 6.4% | 203 | `9d9f9ed9-43eb-41f2-a6d0-155f81ff4b61` (20); `eac1dc5c-ef9c-43af-80c4-b03e89e328dc` (20); `c[7 hane]-1f5b-43a3-99a2-3e333f33ac59` (18); `efa03551-c8dc-45d6-ae32-088dc2eef013` (17); `863bf033-5976-4f00-8a84-7a136d2d7d43` (15); `55ea3a6c-0dae-43d7-8fa6-75829bd64000` (15); `4a36e1d7-7ddc-4780-9ded-8b6a81a2e5f6` (14); `d2c89ab7-43a2-48f6-a9b4-e[8 hane]bcc` (13) |

??? abstract "SatirBirimEderiTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.7% | 1678 | `158.17` (512); `158.55` (322); `318.17` (116); `1224.99` (63); `141.66` (57); `249.99` (54); `184.25` (50); `959.99` (44) |
    | Rest·Altın | 77.1% | 195 | `81.82` (495); `22.73` (445); `590.91` (346); `318.18` (186); `200` (179); `54.55` (155); `181.82` (150); `172.73` (101) |
    | Sip·V1 | 29.3% | 5 | `1800` (12); `1010` (7); `1636.36` (3); `100` (1); `3287` (1) |
    | Rest·V2 | 84.2% | 109 | `45.45` (609); `22.73` (579); `68.18` (482); `590.91` (297); `659.09` (225); `622.73` (223); `613.64` (210); `272.73` (109) |
    | Mezb·V3 | 64.3% | 14 | `2` (3); `15` (2); `1` (2); `792` (1); `495.05` (1); `792.08` (1); `527.01` (1); `525.38` (1) |
    | Topt·V8 | 99.2% | 1563 | `20` (103); `18` (93); `17` (93); `19` (79); `18.25` (75); `18.5` (71); `21` (66); `19.5` (63) |
    | eTic·Adım | 99.7% | 2312 | `1086.35` (136); `30` (77); `1080` (60); `28.75` (57); `1040.25` (47); `980.9` (45); `4543.64` (38); `999.23` (38) |
    | eTic·DBMob | 99.9% | 2204 | `74.17` (79); `166.67` (78); `70.13` (71); `250` (68); `74.25` (68); `82.5` (55); `416.67` (53); `51.46` (52) |
    | Ürt·Elitra | 99.0% | 2504 | `400` (110); `1600` (109); `110` (93); `200` (86); `155` (76); `160` (62); `175` (58); `59245` (46) |
    | Ürt·Zelmira | 99.3% | 1795 | `1500` (60); `5400` (37); `6300` (36); `15885` (35); `18000` (33); `6097.5` (31); `250` (31); `4500` (30) |
    | Ürt·Brango | 99.0% | 1533 | `65` (260); `170` (85); `20` (84); `120` (80); `50` (76); `3000` (71); `1400` (70); `110` (64) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 110.886 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 82.780 | 2026-11-04 17:03:40 |
| Sip·V1 | siparis | 82 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 76.289 | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | 28 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 5.327 | 2026-10-13 12:32:41 |
| eTic·Adım | eticaret | 29.805 | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | 29.881 | 2026-08-24 14:52:26 |
| Ürt·Elitra | uretim | 9.574 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | 5.272 | 2026-03-30 09:30:36 |
| Ürt·Brango | uretim | 14.136 | 2026-11-11 10:37:19 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FATURADT.md`</small>
