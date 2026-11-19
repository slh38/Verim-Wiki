# STOKFISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Stok fişi başlığı — cari içermeyen stok hareketleri (devir, sayım, depo transferi, fire, sarf, üretim giriş/çıkış, sair giriş/çıkış); satırları STOKFISIDT'de.

## Açıklama

## Ne işe yarar

Cari karşılığı olmayan stok hareketleri. Stok etkisi satırlardadır ([STOKFISIDT](STOKFISIDT.md)); başlık yalnız gruplar.

| ISLEMKODU | GC | Kullanım (veri) |
|---|---|---|
| `ST_Devir` | 1 | Açılış/devir stoğu (V21) |
| `ST_MalSayimi` | 1/2 | Sayım farkı (V21) |
| `ST_DepoTransferi` | 2 → 1 | Depolar arası; trigger karşı depoya ayna satır yazar (V21, V3, V8) |
| `ST_FireFisi`, `ST_SarfFisi` | 2 | Fire / sarf |
| `ST_UretimGiris` / `ST_UretimCikis` | 1 / 2 | Üretim (mezbaha kesim, V1 takım ürün) |
| `ST_SairGiris` / `ST_SairCikis` 🟧 | 1 / 2 | Mobil depo transferi (`__DEPOTRANSFER`), sair çıkış (V8) |
| `ST_UretimRezerve` | — | Üretim rezervi |

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_STOKFISI_After_Insert` 🟦 | ST_UretimRezerve ise URETIM.RezerveStokFisi_FID |
| DELETE | `TGR_StokFisi_InsteadOf_Delete` 🟦 | Önce satırları, sonra fişi siler |
| DELETE | `TGR_StokFisi_After_Delete` 🟦 | STOKFISI_DEL arşivi; URETIM fiş bağları ve GERCEKLESENURT |
| DELETE | `__STOKFISI_DELETE` 🟧 | Üretim fişiyse __URETIM bağını ve ilgili sevkiyat barkodlarını siler; sair fişse __DEPOTRANSFER bağını kaldırır |

## Açık sorular

- [veri karşılaştırması] Mezbahada STOKFISI.IRSALIYENO 'WBKN…' ve 'ggaayy-n' biçimleri neyi kodluyor? ('OBBKK…' = kulak numarası, çözüldü)
- V8'deki '#Tanimsiz#' ISLEMTIPI hangi ekrandan geliyor?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokFisi_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `Fatura_FID` | int | ✓ | Bağlı fatura (mezbahada %61 — kesimden doğan fiş).<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | · |  | · |  | **60.9** | · | **86.2** | · | · | 46.2 | · |
| 3 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 4 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | 0.1 | · | · | · |
| 5 | `Fason_FID` | int | ✓ | → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | 11.1 | · | · | · | · |
| 6 | `SevkAdres_FID` | smallint | ✓ | → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 7 | `IRSALIYENO` | varchar(20) | ✓ | Fiş numarası (alan adı irsaliye ama fiş no). SP$GetLastSeriNo ile üretilir.<br>**eticaret:** '0STDT00000/00001' (depo transferi serisi).<br>**mezbaha:** 'OBBKK…' = hayvanın kulak (küpe) numarası (proje sahibi). 'WBKN…' ve 'ggaayy-n' biçimleri bilinmiyor. | **90.0** |  | **100.0** |  | **95.7** | 33.3 | **97.9** | **100.0** | **100.0** | **98.2** | **100.0** |
| 8 | `TARIH` | datetime | ✓ | Fiş tarihi. 🟧 __STOKFISIDT_INSERT her satır eklenişinde bu alanı satırın ISLEMTARIHI ile ezer. | **100.0** |  | **100.0** |  | **91.3** | **77.8** | **98.5** | **100.0** | **100.0** | **100.0** | **100.0** |
| 9 | `DONEM` | varchar(10) | ✓ |  | **100.0** |  | **100.0** |  | 39.1 | **77.8** | **95.1** | **99.6** | **100.0** | · | **61.9** |
| 10 | `HESAPKODU` | varchar(20) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 11 | `BELGENO` | varchar(20) | ✓ | Belge no.<br>**mezbaha:** '091126-4' (tarih-sıra) — kesim partisi.<br>**siparis:** Takım ürün üretim fişinde sipariş no. | · |  | **100.0** |  | 34.8 | · | 43.0 | · | **98.8** | · | **57.1** |
| 12 | `OZELKOD` | varchar(20) | ✓ | Özel kod (V21'de 'ST_Devir' — tür kodu kopyalanmış). | 3.4 |  | · |  | · | · | · | 0.4 | · | 0.1 | 42.9 |
| 13 | `KDV` | decimal(18,6) | ✓ |  | 28.9 |  | · |  | · | · | 0.4 | **98.9** | · | · | · |
| 14 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama.<br>**eticaret:** 'Stok sayım fişidir'.<br>**mezbaha:** Sayısal değerler ('31','70') ve 'Mobil Depo Transferi'.<br>**toptan:** 'Depo Talep Transferi', 'Mobil Sair Çıkış'. | 10.0 |  | · |  | **65.2** | **66.7** | **95.7** | 0.2 | 6.8 | **98.1** | 19.0 |
| 15 | `MASRAF` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 16 | `INDIRIM` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 17 | `TOPLAM` | decimal(18,6) | ✓ | Tutar (yalnız V21'de, sayım/devir fişlerinde). | 35.0 |  | · |  | · | · | 10.7 | **99.2** | · | 0.1 | 42.9 |
| 18 | `NETBORC` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | 4.8 | 13.7 | · | · | · |
| 19 | `NETALACAK` | decimal(18,6) | ✓ |  | 35.0 |  | · |  | · | · | 5.9 | **85.2** | · | · | 4.8 |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  | **99.9** |  | **100.0** |  | **100.0** | **66.7** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 21 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | **94.9** | · | · | · |
| 22 | `CARIKURU` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 23 | `TLBORC` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | 4.8 | 13.7 | · | · | · |
| 24 | `TLALACAK` | decimal(18,6) | ✓ |  | 35.0 |  | · |  | · | · | 5.9 | **85.2** | · | · | 4.8 |
| 25 | `DOVIZBORC` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | 4.8 | 13.7 | · | · | · |
| 26 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | 35.0 |  | · |  | · | · | 5.9 | **85.2** | · | · | 4.8 |
| 27 | `KDVDAHIL` | varchar(5) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 28 | `CARIDOVIZI` | varchar(5) | ✓ |  | · |  | **100.0** |  | · | · | **82.8** | · | **100.0** | · | **57.1** |
| 29 | `DRM` | varchar(2) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 30 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 31 | `TEVKIFAT` | bit | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 32 | `ISLEMTIPI` | varchar(25) | ✓ | Tür metni. V8'de '#Tanimsiz# SP_Depo…' — sözlükte bulunmayan kod. | **77.6** |  | · |  | **65.2** | **100.0** | **94.9** | **99.6** | **100.0** | · | **57.1** |
| 33 | `HESAPADI` | varchar(75) | ✓ |  | · |  | · |  | · | · | 2.9 | · | · | **98.1** | · |
| 34 | `SAAT` | time | ✓ |  | **96.6** |  | **100.0** |  | **100.0** | **77.8** | **98.1** | **99.6** | **100.0** | **98.1** | **57.1** |
| 35 | `SATICI` | varchar(30) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 36 | `ACIKLAMA2` | varchar(50) | ✓ | Açıklama 2 — 🟧 üretim fişinde sipariş carisinin adı. | · |  | · |  | · | · | **81.6** | · | **98.8** | · | **57.1** |
| 37 | `ACIKLAMA3` | varchar(50) | ✓ | Açıklama 3.<br>**siparis:** 'ParçaBağımsız'. | · |  | **50.0** |  | · | · | 1.3 | · | **96.7** | · | **57.1** |
| 38 | `ACIKLAMA4` | varchar(50) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 39 | `OTV` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 40 | `SEVKTARIHI` | datetime | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 41 | `Depolar_FID` | int | ✓ | Kaynak depo.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **96.7** |  | **100.0** |  | **65.2** | **100.0** | **98.1** | **99.6** | **100.0** | **98.1** | **57.1** |
| 42 | `VADESI` | datetime | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 43 | `HAREKETTURU` | smallint | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 44 | `ISLEMKODU` | varchar(25) | ✓ | Fiş türü. Sözlükte (VerimSQL.ISLEMKODU, Grubu='StokFisleri'): ST_Devir, ST_MalSayimi, ST_DepoTransferi, ST_FireFisi, ST_SarfFisi, ST_UretimGiris, ST_UretimCikis. Kodda ayrıca: ST_SairGiris, ST_SairCikis (🟧 depo transferi/mobil), ST_UretimRezerve (üretim rezervi). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 45 | `DONEMNO` | varchar(10) | ✓ |  | **100.0** |  | **100.0** |  | 39.1 | **77.8** | **95.1** | **99.6** | **100.0** | · | **61.9** |
| 46 | `ONAY` | varchar(1) | ✓ |  | · |  | · |  | · | · | · | · | 3.3 | · | · |
| 47 | `Depolar_FID2` | int | ✓ | Hedef depo (depo transferi).<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **77.6** |  | · |  | 4.3 | **55.6** | · | **64.6** | · | · | · |
| 48 | `KdvDurumKodu` | varchar(20) | ✓ |  | **99.9** |  | **100.0** |  | **100.0** | 11.1 | **98.1** | **100.0** | **100.0** | **98.2** | **100.0** |
| 49 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 50 | `ToplamMiktar` | decimal(18,6) | ✓ |  | **98.8** |  | · |  | · | 11.1 | 12.3 | **98.9** | · | · | 4.8 |
| 51 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  | **98.9** |  | **100.0** |  | · | 11.1 | 12.2 | **99.1** | · | · | 4.8 |
| 52 | `GC_Tipi` | smallint | ✓ | 1 giriş / 2 çıkış. | **96.7** |  | **100.0** |  | **100.0** | **77.8** | **95.1** | **99.6** | **100.0** | · | **57.1** |
| 53 | `FasonDT_FID` | int | ✓ | → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · | · | · | · | · |
| 54 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · | · | · | · | · |
| 55 | `Muhasebe` | varchar(2) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 56 | `DipIsktOrani` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 57 | `ARATOPLAM` | decimal(18,6) | ✓ |  | 35.0 |  | · |  | · | · | 10.7 | **98.9** | · | · | 4.8 |
| 58 | `FaturaDT_FID` | int | ✓ | Bağlı fatura satırı (geçici negatif ID trigger'la düzeltilir).<br>→ [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ | · |  | · |  | · | · | 4.8 | · | · | **68.7** | · |
| 59 | `Irsaliye_FID` | int | ✓ | 🟧 Bağlı irsaliye — takım ürün sevkiyatında irsaliyeden üretilen üretim giriş/çıkış fişi. İrsaliye silinince fiş de silinir.<br>→ [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ | · |  | · |  | · | · | 2.2 | · | 3.3 | 35.5 | · |
| 60 | `EkVergiler` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 61 | `Borc` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | 4.8 | 13.7 | · | · | · |
| 62 | `Alacak` | decimal(18,6) | ✓ |  | 35.0 |  | · |  | · | · | 5.9 | **85.2** | · | · | 4.8 |
| 63 | `TevkifatKodu` | varchar(10) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 64 | `Uretim_FID` | int | ✓ | Üretim emri (ST_UretimRezerve fişinde URETIM.RezerveStokFisi_FID'yi doldurur).<br>→ [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 65 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ | · |  | · |  | · | · | · | · | · | · | · |
| 66 | `DepoTalep_FID` | int | ✓ | Depo talebi → DEPOTALEP.<br>→ [DEPOTALEP](../tablolar/DEPOTALEP.md) _(ad kuralından tahmin)_ | · |  | · |  | · | 22.2 | · | · | · | · | · |
| 67 | `StokFisi_UUID` | varchar(36) | ✓ | İç benzersiz kimlik. | **96.7** |  | **100.0** |  | **100.0** | **100.0** | **88.9** | **99.6** | **100.0** | **99.9** | **57.1** |
| 68 | `KismiUretim` | bit | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |
| 69 | `MFIndirim` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `Fason_FID` → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_
- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Depolar_FID2` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `FasonDT_FID` → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `DepoTalep_FID` → [DEPOTALEP](../tablolar/DEPOTALEP.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (24):**

- [ALTSTOK](../tablolar/ALTSTOK.md).`StokFisi_FID`
- [BAGLIPROJE](../tablolar/BAGLIPROJE.md).`StokFisi_FID`
- [BELGEKURU](../tablolar/BELGEKURU.md).`StokFisi_FID`
- [BELGENOTU](../tablolar/BELGENOTU.md).`StokFisi_FID`
- [DEGISENSATIR](../tablolar/DEGISENSATIR.md).`StokFisi_FID`
- [DEPOSAY](../tablolar/DEPOSAY.md).`StokFisi_FID`
- [DEPOTALEP](../tablolar/DEPOTALEP.md).`StokFisi_FID`
- [EIRSALIYEBILGILERI](../tablolar/EIRSALIYEBILGILERI.md).`StokFisi_FID`
- [FASONDT](../tablolar/FASONDT.md).`StokFisi_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`StokFisi_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md).`StokFisi_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`StokFisi_FID`
- [SEVKKONTROL](../tablolar/SEVKKONTROL.md).`StokFisi_FID`
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md).`StokFisi_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`StokFisi_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`StokFisi_FID`
- [URETIM](../tablolar/URETIM.md).`CikisStokFisi_FID`
- [URETIM](../tablolar/URETIM.md).`GirisStokFisi_FID`
- [URETIM](../tablolar/URETIM.md).`RezerveStokFisi_FID`
- [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md).`StokFisi_FID`
- [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md).`StokFisi_FID`
- [__URETIM](../tablolar/__URETIM.md).`CikisStokFisi_FID`
- [__URETIM](../tablolar/__URETIM.md).`GirisStokFisi_FID`
- [__URETIM](../tablolar/__URETIM.md).`RezerveStokFisi_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_StokFisi_After_Delete](../triggerlar/TGR_StokFisi_After_Delete.md) | DELETE |  |
| [TGR_STOKFISI_After_Insert](../triggerlar/TGR_STOKFISI_After_Insert.md) | INSERT |  |
| [TGR_StokFisi_InsteadOf_Delete](../triggerlar/TGR_StokFisi_InsteadOf_Delete.md) | DELETE | ✓ |
| [__STOKFISI_DELETE](../triggerlar/__STOKFISI_DELETE.md) | DELETE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (1):** [__STOKFISI_DELETE](../triggerlar/__STOKFISI_DELETE.md)
- **Tabloya yazan `__` SP/fonksiyonlar (17):** [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md), [__FaturaDTDelete](../prosedurler/__FaturaDTDelete.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSBagliUretimSil](../prosedurler/__GeraPOSBagliUretimSil.md), [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__Hayvan_BuyukBasStokFisiCikisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisYaz.md), [__Hayvan_BuyukBasStokFisiGirisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisYaz.md), [__Hayvan_StokFisiCikis](../prosedurler/__Hayvan_StokFisiCikis.md), [__Hayvan_StokFisiGiris](../prosedurler/__Hayvan_StokFisiGiris.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__irsaliyeCikisStokFisiKaydet](../prosedurler/__irsaliyeCikisStokFisiKaydet.md), [__irsaliyeGirisStokFisiKaydet](../prosedurler/__irsaliyeGirisStokFisiKaydet.md), [__StokFisiDTDelete](../prosedurler/__StokFisiDTDelete.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (29):** [TGR_FasonDT_After_Delete](../triggerlar/TGR_FasonDT_After_Delete.md), [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md), [TGR_Fatura_InsteadOf_Delete](../triggerlar/TGR_Fatura_InsteadOf_Delete.md), [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md), [TGR_StokFisi_InsteadOf_Delete](../triggerlar/TGR_StokFisi_InsteadOf_Delete.md), [TGR_Uretim_InsteadOf_Delete](../triggerlar/TGR_Uretim_InsteadOf_Delete.md), [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md), [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FaturaDTDelete](../prosedurler/__FaturaDTDelete.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSBagliUretimSil](../prosedurler/__GeraPOSBagliUretimSil.md), [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md), [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__Hayvan_BuyukBasStokFisiCikisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisYaz.md), [__Hayvan_BuyukBasStokFisiGirisYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisYaz.md), [__Hayvan_StokFisiCikis](../prosedurler/__Hayvan_StokFisiCikis.md), [__Hayvan_StokFisiGiris](../prosedurler/__Hayvan_StokFisiGiris.md), [__HizliUretim](../prosedurler/__HizliUretim.md), [__irsaliyeCikisStokFisiKaydet](../prosedurler/__irsaliyeCikisStokFisiKaydet.md), [__irsaliyeGirisStokFisiKaydet](../prosedurler/__irsaliyeGirisStokFisiKaydet.md), [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md), [__J_FATURA_DELETE](../triggerlar/__J_FATURA_DELETE.md), [__J_IRSALIYE_DELETE](../triggerlar/__J_IRSALIYE_DELETE.md), [__StokFisiDTDelete](../prosedurler/__StokFisiDTDelete.md), [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md), [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md)

**Okuyanlar (21):** [FN$AltStokHareketleri](../fonksiyonlar/FN$AltStokHareketleri.md), [FN$DigerKartHareketleri](../fonksiyonlar/FN$DigerKartHareketleri.md), [FN$StokHareketleri](../fonksiyonlar/FN$StokHareketleri.md), [SP$DepoTransferiSatirlari](../prosedurler/SP$DepoTransferiSatirlari.md), [SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md), [SP$StokFisiAltStokBilgileriniYaz](../prosedurler/SP$StokFisiAltStokBilgileriniYaz.md), [SP$StokFisiStokToplamlari](../prosedurler/SP$StokFisiStokToplamlari.md), [TGR_StokFisi_After_Delete](../triggerlar/TGR_StokFisi_After_Delete.md), [View_STOKFISI](../viewler/View_STOKFISI.md), [View_STOKHAREKETLERI](../viewler/View_STOKHAREKETLERI.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__Hayvan_BuyukBasStokFisiCikisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiCikisDtYaz.md), [__Hayvan_BuyukBasStokFisiGirisDtYaz](../prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md), [__Hayvan_Kucukbas_DetaylariGuncelle](../prosedurler/__Hayvan_Kucukbas_DetaylariGuncelle.md), [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md), [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_STOKFISI | CLUSTERED | ✓ | ✓ | StokFisi_ID |  |
| PK__STOKFISI | CLUSTERED | ✓ | ✓ | StokFisi_ID |  |
| IX_STOKFISI_IRSALIYENO_ISLEMKODU1 | NONCLUSTERED |  |  | IRSALIYENO,ISLEMKODU,StokFisi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokFisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 848 | min `1` · max `2941` |
    | Sip·V1 | 100.0% | 2 | min `1471` · max `1472` |
    | Mezb·V3 | 100.0% | 23 | min `31515` · max `31537` |
    | Topt·V8 | 100.0% | 9 | min `15` · max `23` |
    | eTic·Adım | 100.0% | 5000 | min `1` · max `27247` |
    | eTic·DBMob | 100.0% | 1961 | min `1` · max `8895` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `68148` |
    | Ürt·Zelmira | 100.0% | 4822 | min `1` · max `5965` |
    | Ürt·Brango | 100.0% | 21 | min `1` · max `21` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 60.9% | 3 | min `8091` · max `8093` |
    | eTic·Adım | 86.2% | 1716 | min `0` · max `21405` |
    | Ürt·Zelmira | 46.2% | 578 | min `1` · max `4784` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 0.1% | 1 | min `5` · max `5` |

??? abstract "Fason_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 11.1% | 635 | min `3` · max `1389` |

??? abstract "IRSALIYENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 90.0% | 520 | `0STDT00000/00001` (194); `[16 hane]` (123); `0STDT00000/00355` (2); `00001` (2); `0STDT00000/00417` (1); `0STDT00000/00416` (1); `0STDT00000/00415` (1); `0STDT00000/00414` (1) |
    | Sip·V1 | 100.0% | 1 | `271026-1` (2) |
    | Mezb·V3 | 95.7% | 11 | `OBBKK[8 hane]` (8); `WBKN[8 hane]` (6); `091126-4` (2); `091126-3` (2); `091126-2` (2); `091126-1` (2) |
    | Topt·V8 | 33.3% | 3 | `00002` (1); `00001` (1); `[16 hane]` (1) |
    | eTic·Adım | 97.9% | 3785 | `BGF[13 hane]` (349); `BRL[13 hane]` (227); `SHZ[13 hane]` (199); `PLS[13 hane]` (128); `MST[13 hane]` (71); `P[15 hane]` (69); `FBA[13 hane]` (14); `KYN[13 hane]` (12) |
    | eTic·DBMob | 100.0% | 1598 | `[16 hane]` (386); `MFİS000000/00238` (2); `MFİS000000/00237` (2); `MFİS000000/00236` (2); `MFİS000000/00235` (2); `MFİS000000/00234` (2); `MFİS000000/00233` (2); `MFİS000000/00232` (2) |
    | Ürt·Elitra | 100.0% | 2525 | `ELT-013-000/20646` (2); `ELT-013-000/20645` (2); `ELT-013-000/20644` (2); `ELT-013-000/20643` (2); `ELT-013-000/20642` (2); `ELT-013-000/20641` (2); `ELT-013-000/20640` (2); `ELT-013-000/20639` (2) |
    | Ürt·Zelmira | 98.2% | 853 | `00169` (41); `00608` (40); `00400` (38); `00735` (33); `00640` (33); `00569` (32); `00076` (32); `00789` (31) |
    | Ürt·Brango | 100.0% | 9 | `00006` (3); `00005` (3); `00004` (3); `00003` (3); `00002` (3); `00001` (3); `00009` (1); `00008` (1) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 253 | min `2026-01-01T00:00:00` · max `5073-09-30T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-10-27T00:00:00` · max `2026-10-27T00:00:00` |
    | Mezb·V3 | 91.3% | 3 | min `2026-11-09T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 77.8% | 2 | min `2026-03-23T00:00:00` · max `2026-03-25T00:00:00` |
    | eTic·Adım | 98.5% | 90 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 217 | min `2026-01-01T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 19 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 211 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 4 | min `2026-01-05T00:00:00` · max `2026-10-05T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `Şubat` (207); `Ocak` (112); `Nisan` (90); `Mart` (86); `Eylül` (70); `Haziran` (68); `Temmuz` (58); `Mayıs` (54) |
    | Sip·V1 | 100.0% | 1 | `Ekim` (2) |
    | Mezb·V3 | 39.1% | 1 | `Kasım` (9) |
    | Topt·V8 | 77.8% | 1 | `Mart` (7) |
    | eTic·Adım | 95.1% | 6 | `Temmuz` (1895); `Haziran` (755); `Eylül` (720); `Ağustos` (705); `Ekim` (425); `Kasım` (406) |
    | eTic·DBMob | 99.6% | 11 | `Mayıs` (779); `Nisan` (218); `Ocak` (191); `Haziran` (188); `Mart` (184); `Şubat` (142); `Ekim` (115); `Ağustos` (45) |
    | Ürt·Elitra | 100.0% | 2 | `Kasım` (3809); `Ekim` (1191) |
    | Ürt·Brango | 61.9% | 2 | `Ekim` (12); `Ocak` (1) |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `271026-1` (2) |
    | Mezb·V3 | 34.8% | 4 | `091126-4` (2); `091126-3` (2); `091126-2` (2); `091126-1` (2) |
    | eTic·Adım | 43.0% | 1690 | `FİS[7 hane]/00174` (10); `FİS[7 hane]/00154` (8); `FİS[7 hane]/00166` (7); `FİS[7 hane]/00144` (7); `FİS[7 hane]/00197` (6); `FİS[7 hane]/00173` (6); `FİS[7 hane]/00220` (5); `FİS[7 hane]/00209` (5) |
    | Ürt·Elitra | 98.8% | 83 | `10-5` (1506); `11-1` (1268); `10-4` (721); `11-2` (626); `11-3` (492); `10-3` (140); `DEVİR` (44); `9-5` (30) |
    | Ürt·Brango | 57.1% | 2 | `36-HAFTA` (8); `39-HAFTA` (4) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.4% | 1 | `ST_Devir` (29) |
    | eTic·DBMob | 0.4% | 1 | `ST_Devir` (7) |
    | Ürt·Zelmira | 0.1% | 1 | `ST_Devir` (4) |
    | Ürt·Brango | 42.9% | 1 | `ST_Devir` (9) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 28.9% | 239 | `59.722` (3); `14.3` (2); `60` (2); `225` (2); `73.636` (2); `107.1` (1); `188.499` (1); `911.251` (1) |
    | eTic·Adım | 0.4% | 0 | min `0` · max `1629720000` |
    | eTic·DBMob | 98.9% | 658 | `2.5` (33); `1.67` (28); `1.83` (27); `1.5` (27); `4.5` (26); `5` (24); `1` (24); `2` (24) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.0% | 1 | `Stok sayım fişidir.` (85) |
    | Mezb·V3 | 65.2% | 4 | `31` (6); `70` (4); `57` (4); `Mobil Depo Transferi` (1) |
    | Topt·V8 | 66.7% | 2 | `Depo Talep Transferi` (3); `Mobil Sair Çıkış` (3) |
    | eTic·Adım | 95.7% | 2174 | `TRENDYOL` (1485); `HEPSİBURADA` (103); `MS HOME-FUAR` (31); `0548 numaralı Fason Üretim fişidir.` (28); `0511 numaralı Fason Üretim fişidir.` (24); `0547 numaralı Fason Üretim fişidir.` (22); `0507 numaralı Fason Üretim fişidir.` (20); `0726 numaralı Fason Üretim fişidir.` (20) |
    | eTic·DBMob | 0.2% | 3 | `FOCUS CASE EKLEME` (1); `PUMA KILIF EKLEME` (1); `AURİS 64 OTG` (1) |
    | Ürt·Elitra | 6.8% | 219 | `DİKKAT PRADA AYAK 2 CM DAHA YÜKSEK OLACAK ÖNEMLİ!!!` (8); `26.05.2025 GÜNCELLENDİ` (8); `2024 ÜRÜN` (4); `DİKKAT KOLLAR KLAPALI OLACAK!!!` (4); `DİKKAT SIRT KIRLENTİ 47LİK OLACAK` (4); `3 LÜ DEĞERLERİ VAR 2LİYE GÖRE AYARLANACAK` (4); `DİKKAT KUMAŞINI PINAR ABLA BİLİYOR AYIRT EDİLDİ ONA GÖRE KES…` (4); `DİKKAT ÖZEL RENK NUMUNESİ GELDİ AYAKLAR İÇİN O RENGE BOYANIC…` (4) |
    | Ürt·Zelmira | 98.1% | 650 | `F:RAM[13 hane]-RAM MOBİLYA ÇOCUK GEREÇLERİ TESKSTİL VE T…` (441); `F:RAM[13 hane]-MİNİ BEBEK MUSTAFA BEY` (335); `F:RAM[13 hane]-SİS-TEM DTM LTD.ŞTİ` (319); `F:RAM[13 hane]-AHMET KİLCİ` (162); `F:HAS[13 hane]-RAM MOBİLYA ÇOCUK GEREÇLERİ TESKSTİL VE T…` (139); `F:ZMF[13 hane]-RAM MOBİLYA ÇOCUK GEREÇLERİ TESKSTİL VE T…` (129); `F:RAM[13 hane]-KALBİM MOBİLYA VE ZÜCCACİYE / İLKNUR ASLA…` (119); `F:RAM[13 hane]-ACAR VİEM MOBİLYA` (114) |
    | Ürt·Brango | 19.0% | 2 | `SOL GENİŞ PERVAZ DİKKAT...` (2); `SAĞ GENİŞ PERVAZ DİKKAT...` (2) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 35.0% | 293 | `597.22` (3); `600` (2); `736.36` (2); `1071` (1); `1884.99` (1); `9112.51` (1); `1237.6` (1); `1180.65` (1) |
    | eTic·Adım | 10.7% | 766 | `150` (37); `120` (20); `4485` (12); `6555` (10); `18143` (8); `4025` (8); `6095` (8); `4140` (8) |
    | eTic·DBMob | 99.2% | 618 | `8.33` (35); `12.5` (33); `9.17` (30); `16.67` (27); `18.33` (27); `7.5` (26); `22.5` (26); `25` (24) |
    | Ürt·Zelmira | 0.1% | 3 | `18937743.215364` (1); `212404950.098547` (1); `-5306751.6` (1) |
    | Ürt·Brango | 42.9% | 9 | `1891174.41` (1); `8771277.02` (1); `825106964.62` (1); `67530657.069044` (1); `91637503.505519` (1); `228847043.48824` (1); `104433244.81` (1); `3690` (1) |

??? abstract "NETBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 4.8% | 507 | `18143` (8); `7526.72` (7); `20569.856` (6); `9408.4` (5); `4708.4` (4); `17990.936` (4); `1472.883` (4); `28418.88` (4) |
    | eTic·DBMob | 13.7% | 191 | `3` (7); `14` (5); `6` (5); `20` (5); `10` (5); `30` (4); `25` (4); `6.5` (4) |

??? abstract "NETALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 35.0% | 293 | `656.94` (3); `660` (2); `810` (2); `1178.1` (1); `2073.49` (1); `10023.76` (1); `1361.36` (1); `1298.72` (1) |
    | eTic·Adım | 5.9% | 282 | `150` (37); `120` (20); `4485` (12); `6555` (10); `4025` (8); `6095` (8); `4140` (8); `1200` (8) |
    | eTic·DBMob | 85.2% | 535 | `15` (31); `10` (30); `11` (27); `9` (26); `27` (25); `22` (24); `20` (22); `12` (22) |
    | Ürt·Brango | 4.8% | 1 | `104433244.81` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1 | `TL` (847) |
    | Sip·V1 | 100.0% | 1 | `TL` (2) |
    | Mezb·V3 | 100.0% | 1 | `TL` (23) |
    | Topt·V8 | 66.7% | 1 | `TL` (6) |
    | eTic·Adım | 100.0% | 1 | `TL` (5000) |
    | eTic·DBMob | 100.0% | 3 | `$` (1865); `TL` (95); `€` (1) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (5000) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (4822) |
    | Ürt·Brango | 100.0% | 3 | `TL` (19); `£` (1); `$` (1) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 94.9% | 184 | `45.5296` (267); `45.4123` (101); `45.9073` (88); `45.5909` (69); `44.5107` (69); `45.6353` (57); `45.4299` (56); `45.7134` (47) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 4.8% | 507 | `18143` (8); `7526.72` (7); `20569.856` (6); `9408.4` (5); `4708.4` (4); `17990.936` (4); `1472.883` (4); `28418.88` (4) |
    | eTic·DBMob | 13.7% | 261 | `455.3` (3); `298.58` (2); `68.57` (2); `842.3` (2); `378.34` (2); `473.89` (2); `691.14` (1); `13227.2` (1) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 35.0% | 293 | `656.942` (3); `660` (2); `809.996` (2); `1178.1` (1); `2073.489` (1); `10023.761` (1); `1361.36` (1); `1298.715` (1) |
    | eTic·Adım | 5.9% | 282 | `150` (37); `120` (20); `4485` (12); `6555` (10); `4025` (8); `6095` (8); `4140` (8); `1200` (8) |
    | eTic·DBMob | 85.2% | 1340 | `1229.3` (19); `1411.24` (14); `500.83` (11); `455.3` (11); `1365.89` (8); `614.65` (8); `751.24` (7); `910.77` (7) |
    | Ürt·Brango | 4.8% | 1 | `104433244.81` (1) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 4.8% | 507 | `18143` (8); `7526.72` (7); `20569.856` (6); `9408.4` (5); `4708.4` (4); `17990.936` (4); `1472.883` (4); `28418.88` (4) |
    | eTic·DBMob | 13.7% | 261 | `455.3` (3); `298.58` (2); `68.57` (2); `842.3` (2); `378.34` (2); `473.89` (2); `691.14` (1); `13227.2` (1) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 35.0% | 293 | `656.942` (3); `660` (2); `809.996` (2); `1178.1` (1); `2073.489` (1); `10023.761` (1); `1361.36` (1); `1298.715` (1) |
    | eTic·Adım | 5.9% | 282 | `150` (37); `120` (20); `4485` (12); `6555` (10); `4025` (8); `6095` (8); `4140` (8); `1200` (8) |
    | eTic·DBMob | 85.2% | 1340 | `1229.3` (19); `1411.24` (14); `500.83` (11); `455.3` (11); `1365.89` (8); `614.65` (8); `751.24` (7); `910.77` (7) |
    | Ürt·Brango | 4.8% | 1 | `104433244.81` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (2) |
    | eTic·Adım | 82.8% | 1 | `TL` (3612) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (5000) |
    | Ürt·Brango | 57.1% | 1 | `TL` (12) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 77.6% | 1 | `Depo Transferi` (658) |
    | Mezb·V3 | 65.2% | 3 | `Üretim Giriş` (7); `Üretim Çıkış` (7); `Depo Transferi` (1) |
    | Topt·V8 | 100.0% | 3 | `Sair Çıkış` (4); `Depo Transferi` (3); `#Tanimsiz# SP_DepoTransfe` (2) |
    | eTic·Adım | 94.9% | 2 | `Üretim Giriş` (2549); `Üretim Çıkış` (2339) |
    | eTic·DBMob | 99.6% | 4 | `Depo Transferi` (1267); `Mal Sayımı` (304); `Sair Çıkış` (274); `Sair Giriş` (109) |
    | Ürt·Elitra | 100.0% | 2 | `Üretim Giriş` (2524); `Üretim Çıkış` (2476) |
    | Ürt·Brango | 57.1% | 2 | `Üretim Çıkış` (6); `Üretim Giriş` (6) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 2.9% | 21 | `EV*** Dİ*** TA*** DA***` (6); `ÖZ*** DA*** TÜ*** MA***` (6); `EN*** MO*** İÇ*** VE***` (6); `Nİ*** HO***` (5); `BY*** AH*** BE*** BA***` (5); `İL*** HA*** PE***` (5); `HE***` (5); `EV*** AV*** DA*** TE***` (4) |
    | Ürt·Zelmira | 98.1% | 102 | `RA*** MO*** ÇO*** GE***` (822); `Mİ*** BE*** MU*** BE***` (585); `Sİ*** DT*** LT***` (429); `AH*** Kİ***` (312); `BA*** SH*** CH***` (163); `KA*** MO*** VE*** ZÜ***` (159); `AC*** Vİ*** MO***` (148); `EL*** BE***` (132) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.6% | 808 | min `00:00:00` · max `21:08:58` |
    | Sip·V1 | 100.0% | 1 | min `17:11:53` · max `17:11:53` |
    | Mezb·V3 | 100.0% | 10 | min `00:00:00` · max `12:04:50` |
    | Topt·V8 | 77.8% | 7 | min `14:00:38` · max `16:49:28` |
    | eTic·Adım | 98.1% | 2616 | min `07:40:15` · max `20:57:19` |
    | eTic·DBMob | 99.6% | 1910 | min `08:14:52` · max `22:01:33` |
    | Ürt·Elitra | 100.0% | 1073 | min `07:31:51` · max `20:10:04` |
    | Ürt·Zelmira | 98.1% | 638 | min `07:36:02` · max `17:29:00` |
    | Ürt·Brango | 57.1% | 6 | min `11:22:42` · max `11:23:04` |

??? abstract "ACIKLAMA2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 81.6% | 1738 | `TR***` (1505); `HE***` (104); `MS*** HO***` (85); `HS*** MO*** ES***` (19); `ID***` (19); `AH*** BA*** BA***` (19); `Nİ*** HO***` (17); `ÖZ*** DA*** TÜ*** MA***` (10) |
    | Ürt·Elitra | 98.8% | 92 | `Dİ*** İN*** TE*** MO***` (187); `EL*** EX***` (179); `ME*** BU***` (173); `BA*** MO*** İN*** TA***` (159); `RO*** CO***` (159); `KA*** MO***` (150); `GA*** GÖ*** DA*** TÜ***` (141); `PE*** KI*** HO*** MO***` (129) |
    | Ürt·Brango | 57.1% | 2 | `EM*** GR*** /*** GÜ***` (8); `MY*** ÖZ*** ME*** ÇE***` (4) |

??? abstract "ACIKLAMA3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 50.0% | 1 | `Pa***` (1) |
    | eTic·Adım | 1.3% | 1 | `Mİ*** AN***` (2) |
    | Ürt·Elitra | 96.7% | 475 | `MA*** 3*** LÜ*** HI***` (110); `MA*** 3L*** SÜ*** RE***` (90); `MA*** 3'*** KA***` (70); `MA*** 3L*** ME*** RE***` (70); `MA*** 3L*** İS*** RE***` (70); `MA*** BE*** SÜ*** RE***` (56); `MA*** BE*** İS*** RE***` (56); `MA*** BE*** HI***` (56) |
    | Ürt·Brango | 57.1% | 3 | `KA*** AL*** TO***` (4); `KA*** KÖ*** AY***` (4); `KA*** LA*** PA***` (4) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.7% | 2 | min `1` · max `2` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 65.2% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 98.1% | 1 | min `1` · max `1` |
    | eTic·DBMob | 99.6% | 2 | min `1` · max `2` |
    | Ürt·Elitra | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Zelmira | 98.1% | 1 | min `1` · max `1` |
    | Ürt·Brango | 57.1% | 1 | min `3` · max `3` |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `ST_DepoTransferi` (658); `ST_MalSayimi` (161); `ST_Devir` (29) |
    | Sip·V1 | 100.0% | 2 | `ST_UretimGiris` (1); `ST_UretimCikis` (1) |
    | Mezb·V3 | 100.0% | 3 | `ST_UretimGiris` (11); `ST_UretimCikis` (11); `ST_DepoTransferi` (1) |
    | Topt·V8 | 100.0% | 2 | `ST_DepoTransferi` (5); `ST_SairCikis` (4) |
    | eTic·Adım | 100.0% | 3 | `ST_UretimGiris` (2549); `ST_UretimCikis` (2433); `ST_MalSayimi` (18) |
    | eTic·DBMob | 100.0% | 5 | `ST_DepoTransferi` (1267); `ST_MalSayimi` (304); `ST_SairCikis` (274); `ST_SairGiris` (109); `ST_Devir` (7) |
    | Ürt·Elitra | 100.0% | 2 | `ST_UretimGiris` (2524); `ST_UretimCikis` (2476) |
    | Ürt·Zelmira | 100.0% | 3 | `ST_UretimCikis` (4803); `ST_UretimGiris` (15); `ST_Devir` (4) |
    | Ürt·Brango | 100.0% | 3 | `ST_Devir` (9); `ST_UretimCikis` (6); `ST_UretimGiris` (6) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 12 | `2026_02` (207); `2026_01` (112); `2026_04` (90); `2026_03` (86); `2026_09` (69); `2026_06` (68); `2026_07` (58); `2026_05` (54) |
    | Sip·V1 | 100.0% | 1 | `2026_10` (2) |
    | Mezb·V3 | 39.1% | 1 | `2026_11` (9) |
    | Topt·V8 | 77.8% | 1 | `2026_03` (7) |
    | eTic·Adım | 95.1% | 6 | `2026_07` (1895); `2026_06` (755); `2026_09` (720); `2026_08` (705); `2026_10` (425); `2026_11` (406) |
    | eTic·DBMob | 99.6% | 11 | `2026_05` (779); `2026_04` (218); `2026_01` (191); `2026_06` (188); `2026_03` (184); `2026_02` (142); `2026_10` (115); `2026_08` (45) |
    | Ürt·Elitra | 100.0% | 2 | `2026_11` (3809); `2026_10` (1191) |
    | Ürt·Brango | 61.9% | 2 | `2026_10` (12); `2026_01` (1) |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 3.3% | 1 | `+` (173) |

??? abstract "Depolar_FID2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 77.6% | 2 | `1` (407); `2` (251) |
    | Mezb·V3 | 4.3% | 1 | `3` (1) |
    | Topt·V8 | 55.6% | 2 | `2` (4); `3` (1) |
    | eTic·DBMob | 64.6% | 2 | `1` (1107); `2` (160) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1 | `Kdv_Haric` (847) |
    | Sip·V1 | 100.0% | 1 | `Kdv_Haric` (2) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (23) |
    | Topt·V8 | 11.1% | 1 | `Kdv_Haric` (1) |
    | eTic·Adım | 98.1% | 2 | `Kdv_Haric` (4917); `Kdv_Dahil` (57) |
    | eTic·DBMob | 100.0% | 2 | `Kdv_Dahil` (1942); `Kdv_Haric` (19) |
    | Ürt·Elitra | 100.0% | 1 | `Kdv_Haric` (5000) |
    | Ürt·Zelmira | 98.2% | 2 | `Kdv_Dahil` (4730); `Kdv_Haric` (6) |
    | Ürt·Brango | 100.0% | 1 | `Kdv_Haric` (21) |

??? abstract "ToplamMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.8% | 163 | `1` (267); `2` (107); `3` (57); `4` (42); `6` (29); `5` (23); `12` (15); `8` (15) |
    | Topt·V8 | 11.1% | 1 | `1` (1) |
    | eTic·Adım | 12.3% | 591 | `5` (38); `4` (24); `100` (20); `16.5` (15); `80` (15); `76` (12); `216` (12); `156` (12) |
    | eTic·DBMob | 98.9% | 142 | `1` (702); `2` (285); `3` (199); `5` (123); `4` (117); `10` (49); `6` (45); `20` (36) |
    | Ürt·Brango | 4.8% | 1 | `2542753.88` (1) |

??? abstract "ToplamReferansMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.9% | 160 | `1` (268); `2` (110); `3` (57); `4` (42); `6` (29); `5` (23); `12` (15); `8` (15) |
    | Sip·V1 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 11.1% | 1 | `1` (1) |
    | eTic·Adım | 12.2% | 591 | `5` (38); `4` (24); `100` (20); `16.5` (15); `80` (15); `76` (12); `216` (12); `156` (12) |
    | eTic·DBMob | 99.1% | 141 | `1` (702); `2` (285); `3` (200); `5` (123); `4` (117); `10` (49); `6` (45); `20` (37) |
    | Ürt·Brango | 4.8% | 1 | `2542753.88` (1) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.7% | 2 | `2` (659); `1` (161) |
    | Sip·V1 | 100.0% | 2 | `1` (1); `2` (1) |
    | Mezb·V3 | 100.0% | 2 | `2` (12); `1` (11) |
    | Topt·V8 | 77.8% | 1 | `2` (7) |
    | eTic·Adım | 95.1% | 2 | `1` (4273); `2` (633) |
    | eTic·DBMob | 99.6% | 2 | `2` (1541); `1` (413) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Brango | 57.1% | 1 | `1` (12) |

??? abstract "ARATOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 35.0% | 293 | `597.22` (3); `600` (2); `736.36` (2); `1071` (1); `1884.99` (1); `9112.51` (1); `1237.6` (1); `1180.65` (1) |
    | eTic·Adım | 10.7% | 766 | `150` (37); `120` (20); `4485` (12); `6555` (10); `18143` (8); `4025` (8); `6095` (8); `4140` (8) |
    | eTic·DBMob | 98.9% | 611 | `8.33` (35); `12.5` (33); `9.17` (30); `16.67` (27); `18.33` (27); `7.5` (26); `22.5` (26); `25` (24) |
    | Ürt·Brango | 4.8% | 1 | `104433244.81` (1) |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 4.8% | 64 | min `-14547` · max `28913` |
    | Ürt·Zelmira | 68.7% | 3230 | min `-6657` · max `8513` |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 2.2% | 30 | min `203` · max `16969` |
    | Ürt·Elitra | 3.3% | 62 | min `1` · max `4112` |
    | Ürt·Zelmira | 35.5% | 577 | min `1` · max `4784` |

??? abstract "Borc"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 4.8% | 507 | `18143` (8); `7526.72` (7); `20569.856` (6); `9408.4` (5); `4708.4` (4); `17990.936` (4); `1472.883` (4); `28418.88` (4) |
    | eTic·DBMob | 13.7% | 204 | `3` (7); `14` (5); `6` (5); `10` (5); `30` (4); `7.5` (4); `25` (3); `1.5` (3) |

??? abstract "Alacak"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 35.0% | 293 | `656.942` (3); `660` (2); `809.996` (2); `1178.1` (1); `2073.489` (1); `10023.761` (1); `1361.36` (1); `1298.715` (1) |
    | eTic·Adım | 5.9% | 282 | `150` (37); `120` (20); `4485` (12); `6555` (10); `4025` (8); `6095` (8); `4140` (8); `1200` (8) |
    | eTic·DBMob | 85.2% | 596 | `15` (31); `9` (26); `27` (25); `11` (24); `10` (23); `12` (22); `30` (20); `36` (20) |
    | Ürt·Brango | 4.8% | 1 | `104433244.81` (1) |

??? abstract "DepoTalep_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 22.2% | 2 | min `3` · max `5` |

??? abstract "StokFisi_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.7% | 820 | `6C66E06A-AC1D-4B83-AC25-BEA9BE24E620` (1); `0D28BFFB-E992-4D81-9D03-13696F2619A3` (1); `17B9B415-4169-4496-ACB4-D2D7BECCA104` (1); `09B38B3A-F6CA-442D-BD1B-F5D74AED7245` (1); `6B3CBE88-C9FE-4D82-9673-[7 hane]FEE48` (1); `B625C52D-6858-4EBF-8B37-7F29E994C54D` (1); `7665E09B-7A64-40BA-B2E6-20CD2FE03360` (1); `0CDCFB6A-B5D6-405E-AACB-23DBD7F207BA` (1) |
    | Sip·V1 | 100.0% | 2 | `95355B76-31DF-40D9-A236-FA08E162D5E2` (1); `917330F8-B5F7-42E2-AD3A-44C364CE2AF8` (1) |
    | Mezb·V3 | 100.0% | 23 | `[7 hane]e-7648-433b-b361-980f98e4c5c4` (1); `6B719745-6E65-4388-AFCF-947EE97CF7CD` (1); `B8C8F54C-A365-41FB-A0FD-73D32CE09B0B` (1); `8258B4A4-B228-413B-8358-0A4D[7 hane]A` (1); `7E5AC3A2-1E9F-4CAC-847F-E517D9892A08` (1); `DA540373-44C2-47F5-8F18-9E945F96B813` (1); `251DF5F2-B5DF-4444-BE53-E16DACC4D77E` (1); `9F06FEA0-EAE0-4D7F-AC54-5CF5E1794F59` (1) |
    | Topt·V8 | 100.0% | 9 | `A43D4B5A-890D-4EA5-8E7C-F9C41E385A15` (1); `3052F47A-08AE-4156-B673-AC7DA3724EA7` (1); `8EE88965-7640-47D7-B4D6-E61EBAED29B3` (1); `B350DA04-E0F2-4824-8785-9C07CB5AABAE` (1); `CD75707F-65CB-478F-AC5B-2AA151C306A4` (1); `2AC6AF1A-8E9B-418B-8025-A8882F269A2E` (1); `AF02B931-662B-479C-A8B8-E99F37ECFACF` (1); `FF1CCBD0-071C-4E22-8A8B-283099C86191` (1) |
    | eTic·Adım | 88.9% | 3724 | `FAE31FC8-F2EB-41A0-8287-681BA[7 hane]` (1); `DB126688-0B92-45ED-8904-D02DAFDA3F84` (1); `2A5625AA-8CC8-4F4B-9584-0EE75D615590` (1); `C92CFC85-7A63-4576-8878-8CB283C58D98` (1); `24A35175-63DF-4B44-AC30-007C5B48C60F` (1); `61AD8177-0850-4C7C-A147-A8ED8E75BC78` (1); `B70806D5-886B-4CDB-94DF-64604B68CAAC` (1); `39C6DF95-C40A-455C-83C7-F5F966376B06` (1) |
    | eTic·DBMob | 99.6% | 1954 | `E396C58A-E871-4D71-926F-7C30998EB162` (1); `1CEE8740-1ADD-48D0-AB80-3D5C89F94A4E` (1); `0A2C1E5D-564A-4A6B-92D1-[11 hane]E` (1); `26529E6C-9FE1-40D8-A46B-F7E51008A97A` (1); `[7 hane]B-F0F6-481F-BB01-5B06560BC423` (1); `772A3101-5F06-461D-9102-8369AB4A13BD` (1); `5389B993-70CB-49F5-B3D4-DC92CBF746EA` (1); `B[7 hane]-E988-4C8E-88BB-449869A2A9A8` (1) |
    | Ürt·Elitra | 100.0% | 5000 | `4D809859-DA25-456A-AC8B-B730B98C1FB1` (1); `A5E77FBC-5B2E-4F45-90E0-1FE7CFD07BD3` (1); `FC46614C-446D-4B57-85D9-7B058B08FA95` (1); `2FB41479-B68D-41F8-947F-B0420AD93696` (1); `96690F1D-BC99-441B-8043-56C294AB4BFD` (1); `FE0035A3-8652-460D-9023-6EE295E72332` (1); `136CEFBC-F138-42EA-A48E-C16037DF8FC2` (1); `890F73BA-C6CA-48BE-9245-37708DCD300A` (1) |
    | Ürt·Zelmira | 99.9% | 4818 | `26ECFCFE-D826-4D77-A5FC-8724DCD7A914` (1); `FDCC82CE-82D4-428D-BD44-D6967E016DB9` (1); `FB56C17A-977B-4EEC-94B1-8107DFC8CAEB` (1); `596D397A-77F5-4C5F-875B-67086FAAE51E` (1); `A5A4AF47-92F8-42ED-B9C3-C5EC2C8985D0` (1); `227B64C1-8148-4937-B388-3A610C4D843C` (1); `7E42E60C-F1A1-40CC-988B-[12 hane]` (1); `FE9292C0-1A31-45FB-A114-8D0F521D9FD8` (1) |
    | Ürt·Brango | 57.1% | 12 | `6CAFCB76-2FA1-4DB2-8B68-266DA48F6B60` (1); `837D060E-531C-4FEA-B1D8-FF8BEC06DB0F` (1); `1733F6AC-9087-4B19-AF45-113071A5E70A` (1); `91B58A66-773B-43E7-B905-824DA3B3E9EF` (1); `576257B8-0DBD-472A-A20E-CE3428F31E22` (1); `D59D3FF4-62ED-4315-A8FE-7F54BAA118DE` (1); `80CBF41E-CB73-4F03-83B1-7FF07C387AAA` (1); `BA6140AE-8FA0-4364-9F18-33A267976A7F` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 848 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:28 |
| Sip·V1 | siparis | 2 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 23 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 9 | 2026-10-13 12:32:37 |
| eTic·Adım | eticaret | 22.896 | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | 1.961 | 2026-08-24 14:51:47 |
| Ürt·Elitra | uretim | 67.124 | 2026-09-22 12:28:50 |
| Ürt·Zelmira | uretim | 4.822 | 2026-03-30 09:30:34 |
| Ürt·Brango | uretim | 21 | 2026-11-11 10:37:15 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKFISI.md`</small>
