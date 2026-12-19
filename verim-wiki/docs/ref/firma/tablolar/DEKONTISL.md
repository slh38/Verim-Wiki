# DEKONTISL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Cari dekont satırları — borç/alacak dekontu, cari virman, açılış (devir) kartı. Kasa/banka olmadan cariye doğrudan borç/alacak yazar (aynı yönde: BORC → CARIKART.BORC). Toplu virmanlar DEKONTFISI başlığında gruplanır.

## Açıklama

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_DekontIsl_After_Insert` 🟦 | CARIKART BORC/ALACAK/TLBORC/TLALACAK += satırın değerleri (aynı yön) |
| UPDATE | `TGR_DEKONTISL_After_Update` 🟦 | Upt_Flg yönetimi; cari değiştiyse eskiden düşer yeniye ekler, değişmediyse farkı yazar |
| DELETE | `TGR_DEKONTISL_After_Delete` 🟦 | Cariden düşer |

## Bilinen sorunlar

1. UPDATE'te cari NULL'dan değere ya da değerden NULL'a değişirse `<>` karşılaştırması NULL döner; değerden NULL'a geçişte eski carinin bakiyesi düşülmez.
2. Tek satır varsayan trigger'lar.

## Yazma (ERP izi, 2026-12-19)

Dekont ve virmanda programın yazdığı kolonlar, sıra ve silme: [Cari dekont ve virman](../../../api/yazma-cari-dekont.md). Virmanın açıklaması yalnız `DEKONTFISI.ACIKLAMA`'dadır; satırda boş.

## Açık sorular

- V21'de 1 Ocak 2026'da tek bir 770.00017 hesabına 6,34 milyon borç ve 8.461 müşteri carisine (120…) alacak virmanı var (tek DEKONTFISI). Küçük müşteri bakiyelerinin yıl başında gidere yazılması mı?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DekontIsl_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `HESAPKODU` | varchar(20) | ✓ | Cari kodu. | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `ISLEMTIPI` | varchar(25) | ✓ | Tür metni — V21'de yalnız %2 dolu (dekontların çoğunu tür metni yazmayan bir uygulama/aktarım yazmış). ISLEMKODU kullanın. | 2.0 |  |  |  | **100.0** | 23.6 | 46.4 | 4.5 | 5.9 | 12.1 | 37.4 |
| 4 | `TARIH` | datetime | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 5 | `BELGENO` | varchar(10) | ✓ |  | · |  |  |  | · | · | 0.1 | · | · | · | · |
| 6 | `OZELKOD` | varchar(20) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 7 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama.<br>**eticaret:** 'iş bank hv geldi' (havale düzeltmesi), 'HEDİYE ÇEKİ TANIMLAMA' (hediye çeki tutarı cariye alacak yazılıyor), 'DÜZELTME'.<br>**toptan:** 'Önceki Dönemden Devir', muhasebe/avukat ücreti. | **59.6** |  |  |  | · | **75.0** | **99.5** | **81.8** | 25.5 | **98.8** | **99.6** |
| 8 | `BORC` | decimal(18,6) | ✓ | Cariye borç — CARIKART.BORC aynı yönde artar. | **51.7** |  |  |  | 28.6 | 49.5 | 47.2 | **55.6** | 39.7 | **51.8** | 35.7 |
| 9 | `ALACAK` | decimal(18,6) | ✓ | Cariye alacak — CARIKART.ALACAK artar. | 48.3 |  |  |  | **71.4** | **50.5** | **52.8** | 44.4 | **59.4** | 47.4 | 47.8 |
| 10 | `TLBORC` | decimal(18,6) | ✓ | TL borç. | **51.7** |  |  |  | 28.6 | 49.5 | 47.2 | 48.0 | 39.7 | **51.9** | 35.7 |
| 11 | `TLALACAK` | decimal(18,6) | ✓ | TL alacak. | 48.3 |  |  |  | **71.4** | **50.5** | **52.8** | **52.0** | **59.4** | 47.3 | 47.8 |
| 12 | `DOVIZBORC` | decimal(18,6) | ✓ | Cari dövizinde borç. | **51.7** |  |  |  | 28.6 | 49.5 | 47.2 | **55.6** | 39.7 | **51.8** | 35.7 |
| 13 | `DOVIZALACAK` | decimal(18,6) | ✓ | Cari dövizinde alacak. | 48.3 |  |  |  | **71.4** | **50.5** | **52.8** | 44.4 | **59.4** | 47.4 | 47.8 |
| 14 | `PARABIRIMI` | varchar(5) | ✓ | İşlem dövizi. | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 15 | `ISLEMKURU` | decimal(18,6) | ✓ | İşlem kuru. | · |  |  |  | **100.0** | 0.5 | · | 2.0 | 1.6 | 1.2 | 4.2 |
| 16 | `CARIKURU` | decimal(18,6) | ✓ | Cari kuru. | · |  |  |  | **100.0** | 0.5 | · | 2.0 | 4.9 | 1.2 | 3.7 |
| 17 | `CARIDOVIZI` | varchar(5) | ✓ |  | **100.0** |  |  |  | **100.0** | **100.0** | **96.1** | **100.0** | **100.0** | **100.0** | **100.0** |
| 18 | `DekontFisi_FID` | int | ✓ | Toplu dekont/virman fişi → DEKONTFISI.<br>→ [DEKONTFISI](../tablolar/DEKONTFISI.md) _(ad kuralından tahmin)_ | 39.9 |  |  |  | **100.0** | 5.8 | 49.6 | 16.2 | **73.9** | **78.2** | 31.6 |
| 19 | `SERINO` | varchar(20) | ✓ | Seri no ('00001', 'CRAD00000/00182'). | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 20 | `VADESI` | datetime | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 21 | `MIKTAR` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | 10.4 | · | · | · | 0.3 |
| 22 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | 10.4 | · | · | · | 0.3 |
| 23 | `HESAPADI` | varchar(75) | ✓ | Cari adı (maskeli). | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 24 | `FasonDT_FID` | int | ✓ | → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 25 | `SAAT` | time | ✓ |  | 2.0 |  |  |  | · | 23.6 | 46.4 | 4.5 | 6.0 | 12.3 | 39.0 |
| 26 | `MasrafKasaIslem_FID` | int | ✓ | → [KASAISLEM](../tablolar/KASAISLEM.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 27 | `MasrafBankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 28 | `ISLEMKODU` | varchar(25) | ✓ | CR_AcilisKarti (yıl açılışı/devir), CR_BorcDekontu, CR_AlacakDekontu, CR_VirmanBorc / CR_VirmanAlacak (cariler arası virman). | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 29 | `DONEMNO` | varchar(10) | ✓ | Dönem. | 42.3 |  |  |  | · | 37.5 | **97.6** | 20.7 | **82.5** | **99.8** | **96.8** |
| 30 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | · |  |  |  | · | 1.0 | 44.1 | · | 16.6 | · | · |
| 31 | `SATICIADI` | varchar(30) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 32 | `SATICIHRKTNO` | varchar(10) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 33 | `ONAY` | varchar(1) | ✓ |  | · |  |  |  | · | · | · | · | · | 0.2 | · |
| 34 | `CariKart_FID` | int | ✓ | Cari (%100).<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 35 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  |  |  | · | · | 0.1 | · | · | · | · |
| 36 | `KurDurumu` | varchar(10) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 37 | `BakiyeBorc` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 38 | `BakiyeAlacak` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 39 | `BakimOnarim_FID` | int | ✓ | → [BAKIMONARIM](../tablolar/BAKIMONARIM.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 40 | `Muhasebe` | varchar(2) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 41 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | 19.7 | · | · | · |
| 42 | `FaizTarihi` | datetime | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 43 | `VadeUygula` | bit | ✓ |  | · |  |  |  | · | · | · | 1.0 | · | · | · |
| 44 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 45 | `VadeFarki` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 46 | `Upt_Flg` | smallint | ✓ | Güncelleme bayrağı (1 → 2 değişti; trigger yönetir). | 2.4 |  |  |  | **100.0** | 37.5 | **100.0** | 17.7 | **82.5** | **99.8** | **96.8** |
| 47 | `FONPAYIORANI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 48 | `FONPAYI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 49 | `KDVORANI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 50 | `KDV` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 51 | `STOPAJORANI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 52 | `STOPAJ` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 53 | `TOPLAMKESINTI` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 54 | `NETTUTAR` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 55 | `BRUTTUTAR` | decimal(18,6) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 56 | `MUHASEBEKODU` | varchar(30) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 57 | `HesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 58 | `Rota` | varchar(30) | ✓ |  | · |  |  |  | · | · | · | · | · | · | · |
| 59 | `IslemHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |
| 60 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · | · | 0.1 |
| 61 | `Aktarim` | bit | ✓ |  | · |  |  |  | · | · | · | · | 7.1 | · | · |
| 62 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · | · | · |
| 63 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | · |  |  |  | · | · | · | · | · | · | · |
| 64 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · |  |  |  | · | · | · | · | · | · | · |

## İlişkiler

**Tanımlı foreign key'ler:**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md).`CariKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `DekontFisi_FID` → [DEKONTFISI](../tablolar/DEKONTFISI.md) _(ad kuralından tahmin)_
- `FasonDT_FID` → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_
- `MasrafKasaIslem_FID` → [KASAISLEM](../tablolar/KASAISLEM.md) _(ad kuralından tahmin)_
- `MasrafBankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `BakimOnarim_FID` → [BAKIMONARIM](../tablolar/BAKIMONARIM.md) _(ad kuralından tahmin)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `HesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `IslemHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (20):**

- [BAGLIPROJE](../tablolar/BAGLIPROJE.md).`DekontIsl_FID`
- [BAKIMONARIM](../tablolar/BAKIMONARIM.md).`Dekontisl_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`MasrafDekontIsl_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`VFDekontisl_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`VFDekontisl_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md).`VFDekontisl_FID`
- [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md).`VFDekontisl_FID`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md).`VFDekontisl_FID`
- [FASONDT](../tablolar/FASONDT.md).`DekontIsl_FID`
- [FATURA](../tablolar/FATURA.md).`VFDekontisl_FID`
- [FATURA_DEL](../tablolar/FATURA_DEL.md).`VFDekontisl_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`MasrafDekontIsl_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`VFDekontisl_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`MasrafDekontIsl_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`VFDekontisl_FID`
- [POSTAHSIL_DEL](../tablolar/POSTAHSIL_DEL.md).`VFDekontisl_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md).`VFDekontisl_FID`
- [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md).`VFDekontisl_FID`
- [__FASONDTCEKILEN](../tablolar/__FASONDTCEKILEN.md).`DekontIsl_FID`
- [__FASONDTVERILEN](../tablolar/__FASONDTVERILEN.md).`DekontIsl_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_DEKONTISL_After_Delete](../triggerlar/TGR_DEKONTISL_After_Delete.md) | DELETE |  |
| [TGR_DekontIsl_After_Insert](../triggerlar/TGR_DekontIsl_After_Insert.md) | INSERT |  |
| [TGR_DEKONTISL_After_Update](../triggerlar/TGR_DEKONTISL_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (7):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_DEKONTISL_After_Update](../triggerlar/TGR_DEKONTISL_After_Update.md), [TGR_FasonDT_After_Delete](../triggerlar/TGR_FasonDT_After_Delete.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md)

**Okuyanlar (15):** [CARIEXTR](../viewler/CARIEXTR.md), [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md), [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md), [FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md), [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md), [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md), [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md), [View_BABS](../viewler/View_BABS.md), [View_BAGLIPROJEDT](../viewler/View_BAGLIPROJEDT.md), [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md), [View_DEKONTISL](../viewler/View_DEKONTISL.md), [View_ROTADT](../viewler/View_ROTADT.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [View_TumHareketler](../viewler/View_TumHareketler.md), [__CariSil](../prosedurler/__CariSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_DEKONTISL | CLUSTERED | ✓ | ✓ | DekontIsl_ID |  |
| PK_DEKONTISL_CariKart_FID | NONCLUSTERED |  |  | CariKart_FID,TARIH,SAAT |  |
| primary key | NONCLUSTERED |  | ✓ | DekontIsl_ID |  |
| PK__DEKNTISL__8A62CFB34BAC3F29 | CLUSTERED | ✓ | ✓ | DekontIsl_ID |  |
| IX_DEKONTISL_CariKart_FID1 | NONCLUSTERED |  |  | CariKart_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DekontIsl_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `22248` |
    | Mezb·V3 | 100.0% | 7 | min `358` · max `364` |
    | Topt·V8 | 100.0% | 208 | min `1` · max `1221` |
    | eTic·Adım | 100.0% | 5000 | min `166` · max `6733` |
    | eTic·DBMob | 100.0% | 198 | min `1` · max `199` |
    | Ürt·Elitra | 100.0% | 2748 | min `1` · max `2784` |
    | Ürt·Zelmira | 100.0% | 1296 | min `1` · max `3322` |
    | Ürt·Brango | 100.0% | 991 | min `1` · max `1101` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4859 | `PR[14 hane]` (153); `AS[14 hane]` (68); `T00042` (39); `N09332` (10); `TTE00086` (7); `320.00053` (4); `web17062` (4); `N00541` (4) |
    | Mezb·V3 | 100.0% | 6 | `AS00028` (2); `AS00010` (1); `AS00005` (1); `AS00003` (1); `AS00036` (1); `AS00015` (1) |
    | Topt·V8 | 100.0% | 171 | `601` (11); `338` (3); `756` (3); `627` (3); `358` (3); `745` (2); `562` (2); `729` (2) |
    | eTic·Adım | 100.0% | 518 | `334.38.001` (169); `335.58.709` (141); `102.06.38` (125); `334.38.002` (123); `335.78.501` (121); `335.01.05` (116); `102.38.01` (95); `320.38.069` (94) |
    | eTic·DBMob | 100.0% | 159 | `320.01.007` (7); `TRENDYOL00001` (7); `320.01.001` (6); `120.HB.0001` (6); `7903` (5); `PAZARAMA00001` (5); `255` (3); `120.08696` (2) |
    | Ürt·Elitra | 100.0% | 639 | `320.38.07` (96); `320.34.1088` (93); `320.38.136` (86); `320.16.104` (69); `120.37.001` (48); `120.38.355` (29); `320.38.246` (27); `320.38.33` (26) |
    | Ürt·Zelmira | 100.0% | 160 | `320.01.001` (167); `120.38.012` (80); `320.01.017` (78); `320.01.003` (64); `120.38.035` (63); `120.04.005` (41); `320.01.045` (35); `320.99.017` (28) |
    | Ürt·Brango | 100.0% | 429 | `320.04.002` (38); `335.01.312` (23); `120.001.99` (22); `335.01.108` (21); `136.01.002` (17); `335.02.010` (15); `335.02.013` (14); `120.001.04` (14) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.0% | 2 | `Alacak Dekontu` (220); `Borç Dekontu` (203) |
    | Mezb·V3 | 100.0% | 1 | `Cari Virman` (7) |
    | Topt·V8 | 23.6% | 2 | `Alacak Dekontu` (44); `Borç Dekontu` (5) |
    | eTic·Adım | 46.4% | 2 | `Alacak Dekontu` (1395); `Borç Dekontu` (1039) |
    | eTic·DBMob | 4.5% | 2 | `Alacak Dekontu` (5); `Borç Dekontu` (4) |
    | Ürt·Elitra | 5.9% | 3 | `Alacak Dekontu` (73); `Borç Dekontu` (63); `Extre Notu` (26) |
    | Ürt·Zelmira | 12.1% | 3 | `Borç Dekontu` (83); `Alacak Dekontu` (69); `Extre Notu` (5) |
    | Ürt·Brango | 37.4% | 3 | `Extre Notu` (163); `Alacak Dekontu` (125); `Borç Dekontu` (83) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 161 | min `2026-01-01T00:00:00` · max `2026-11-12T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-11-13T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 100.0% | 46 | min `2024-01-02T00:00:00` · max `2024-12-13T00:00:00` |
    | eTic·Adım | 100.0% | 250 | min `2026-01-01T00:00:00` · max `2026-12-31T00:00:00` |
    | eTic·DBMob | 100.0% | 14 | min `2026-01-01T00:00:00` · max `2026-10-28T00:00:00` |
    | Ürt·Elitra | 100.0% | 261 | min `2026-01-01T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Zelmira | 100.0% | 246 | min `2026-01-01T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Brango | 100.0% | 169 | min `2026-01-01T00:00:00` · max `2026-11-11T00:00:00` |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 1 | `01628` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 59.6% | 269 | `iş bank hv geldi` (9); `İŞ BANK HV GELDİ` (7); `HEDİYE ÇEKİ TANIMLANDI` (6); `DÜZELTME` (6); `hediye çeki tanımlandı` (4); `SEND İSK` (4); `ÖDEME` (3); `M BEY` (3) |
    | Topt·V8 | 75.0% | 10 | `Önceki Dönemden Devreden` (147); `K.K.` (1); `TEMAPOL K.K` (1); `2024 MUHASEBE ÜCRETİ` (1); `AVUKATTAN TAHSİL EDİLDİ` (1); `ÜRÜN GEÇ GİTTİĞİ İÇİN NAK. TARAFIMIZCA KARŞILANMIŞTIR.` (1); `SAY AMB. OLAN FT BORCU KAPANDI` (1); `IRAK ELDEN GELEN ASLI 170000` (1) |
    | eTic·Adım | 99.5% | 2128 | `K.KART ÇEKİM` (701); `K.KART ÇEKİMİ` (351); `K.KART  ÇEKİM` (248); `K.KART  ÇEKİMİ` (236); `K.KART` (135); `HESAP KAPATMA` (104); `MAZOT ALIMI` (49); `K.KART  ÖDEME` (44) |
    | eTic·DBMob | 81.8% | 5 | `Önceki Dönemden Devreden` (157); `TABLET TAMİR` (2); `tablet tamir` (1); `REDMİ 13` (1); `TAMİR 11 EKRAN` (1) |
    | Ürt·Elitra | 25.5% | 77 | `Önceki Dönemden Devreden` (553); `mutabakat` (31); `çalışma izni harcı` (10); `MUTABAKAT` (10); `MUSTAFA BEY BİLG. DAHİLİNDE KAPATILDI` (6); `mutabakat hesap sıfır` (4); `iade` (4); `520$ karşılığı` (2) |
    | Ürt·Zelmira | 98.8% | 279 | `K.KARTI/ LALE ORMAN` (140); `Önceki Dönemden Devreden` (121); `K.KARTI/ ALPELLA` (67); `K.KARTI/ MİNİ BEBEK` (62); `K.KARTI/ GÜMÜŞ` (48); `K.KARTI/ AHMET KİLCİ` (31); `K.KARTI/ ACAR VİEM` (31); `HESAP KAPATMA` (31) |
    | Ürt·Brango | 99.6% | 398 | `2025 MALİ YILDAN DEVREDEN` (247); `2025 YILINDAN DEVREDEN BAKİYE` (87); `Önceki Dönemden Devreden` (32); `GAMZE HANIM BİL. KAPATILDI` (29); `BANKA MAAŞ VİRMANI` (24); `MUTABIK` (19); `HESAPLAR ARASI VİRMAN` (18); `HALİL EL HAVİCE AVANS` (12) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 51.7% | 189 | `1440` (7); `5000` (3); `1040` (3); `50000` (2); `1000` (2); `1459` (2); `500` (2); `1441.1` (1) |
    | Mezb·V3 | 28.6% | 2 | `1500` (1); `3` (1) |
    | Topt·V8 | 49.5% | 102 | `3847.98` (2); `5289.6` (1); `9256.8` (1); `1000` (1); `2000` (1); `1.45` (1); `10560` (1); `1149.3` (1) |
    | eTic·Adım | 47.2% | 1128 | `10000` (63); `20000` (60); `50000` (55); `300` (40); `2000` (38); `100000` (37); `15000` (35); `30000` (35) |
    | eTic·DBMob | 55.6% | 105 | `2000` (2); `200` (2); `250` (2); `800` (2); `550` (2); `20580` (1); `100766` (1); `544139.38` (1) |
    | Ürt·Elitra | 39.7% | 518 | `50000` (56); `40000` (46); `60000` (31); `30000` (30); `20000` (25); `70000` (23); `100000` (22); `65000` (19) |
    | Ürt·Zelmira | 51.8% | 259 | `30000` (23); `25000` (22); `15000` (20); `20000` (18); `10000` (17); `50000` (16); `35000` (15); `12000` (15) |
    | Ürt·Brango | 35.7% | 274 | `28815` (22); `15815` (8); `13000` (8); `10294.35` (7); `9358.5` (5); `10000` (5); `850` (5); `60000` (4) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 48.3% | 1265 | `299.99` (147); `249.99` (142); `399.99` (127); `499.99` (107); `119.99` (100); `109.99` (87); `349.99` (77); `449.99` (57) |
    | Mezb·V3 | 71.4% | 3 | `1` (3); `500` (1); `1000` (1) |
    | Topt·V8 | 50.5% | 100 | `1000` (2); `2000` (2); `400000` (2); `250` (2); `1400` (2); `110000` (1); `26900.4` (1); `5037.25` (1) |
    | eTic·Adım | 52.8% | 1480 | `10000` (68); `20000` (60); `50000` (51); `2000` (42); `100000` (35); `15000` (35); `30000` (34); `25000` (26) |
    | eTic·DBMob | 44.4% | 84 | `210` (2); `249` (2); `153` (2); `299` (2); `20580` (1); `100766` (1); `544139.38` (1); `218508.2` (1) |
    | Ürt·Elitra | 59.4% | 964 | `50000` (56); `40000` (52); `30000` (31); `60000` (30); `20000` (26); `80000` (25); `68000` (23); `70000` (23) |
    | Ürt·Zelmira | 47.4% | 222 | `30000` (22); `15000` (21); `25000` (20); `50000` (19); `20000` (17); `10000` (15); `40000` (13); `45000` (13) |
    | Ürt·Brango | 47.8% | 372 | `28815` (25); `4000` (10); `3500` (10); `15815` (8); `13000` (8); `50000` (7); `10000` (6); `60000` (5) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 51.7% | 189 | `1440` (7); `5000` (3); `1040` (3); `50000` (2); `1000` (2); `1459` (2); `500` (2); `1441.1` (1) |
    | Mezb·V3 | 28.6% | 2 | `1500` (1); `3` (1) |
    | Topt·V8 | 49.5% | 102 | `3847.98` (2); `5289.6` (1); `9256.8` (1); `1000` (1); `2000` (1); `1.45` (1); `10560` (1); `1149.3` (1) |
    | eTic·Adım | 47.2% | 1128 | `10000` (63); `20000` (60); `50000` (55); `300` (40); `2000` (38); `100000` (37); `15000` (35); `30000` (35) |
    | eTic·DBMob | 48.0% | 91 | `2000` (2); `200` (2); `800` (2); `550` (2); `20580` (1); `100766` (1); `544139.38` (1); `218508.2` (1) |
    | Ürt·Elitra | 39.7% | 518 | `50000` (56); `40000` (46); `60000` (31); `30000` (30); `20000` (25); `70000` (23); `100000` (22); `65000` (19) |
    | Ürt·Zelmira | 51.9% | 260 | `30000` (23); `25000` (22); `15000` (20); `20000` (18); `10000` (17); `50000` (16); `35000` (15); `12000` (15) |
    | Ürt·Brango | 35.7% | 275 | `28815` (22); `15815` (8); `13000` (8); `10294.35` (7); `9358.5` (5); `10000` (5); `850` (5); `60000` (4) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 48.3% | 1265 | `299.99` (147); `249.99` (142); `399.99` (127); `499.99` (107); `119.99` (100); `109.99` (87); `349.99` (77); `449.99` (57) |
    | Mezb·V3 | 71.4% | 3 | `1` (3); `500` (1); `1000` (1) |
    | Topt·V8 | 50.5% | 100 | `1000` (2); `2000` (2); `400000` (2); `250` (2); `1400` (2); `110000` (1); `26900.4` (1); `5037.25` (1) |
    | eTic·Adım | 52.8% | 1480 | `10000` (68); `20000` (60); `50000` (51); `2000` (42); `100000` (35); `15000` (35); `30000` (34); `25000` (26) |
    | eTic·DBMob | 52.0% | 99 | `210` (2); `249` (2); `153` (2); `299` (2); `20580` (1); `100766` (1); `544139.38` (1); `218508.2` (1) |
    | Ürt·Elitra | 59.4% | 969 | `50000` (56); `40000` (52); `30000` (31); `60000` (30); `20000` (26); `80000` (25); `68000` (23); `70000` (23) |
    | Ürt·Zelmira | 47.3% | 222 | `30000` (22); `15000` (21); `25000` (20); `50000` (19); `20000` (17); `10000` (15); `40000` (13); `45000` (13) |
    | Ürt·Brango | 47.8% | 375 | `28815` (25); `4000` (10); `3500` (10); `15815` (8); `13000` (8); `50000` (6); `10000` (6); `60000` (5) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 51.7% | 189 | `1440` (7); `5000` (3); `1040` (3); `50000` (2); `1000` (2); `1459` (2); `500` (2); `1441.1` (1) |
    | Mezb·V3 | 28.6% | 2 | `1500` (1); `3` (1) |
    | Topt·V8 | 49.5% | 102 | `3847.98` (2); `5289.6` (1); `9256.8` (1); `1000` (1); `2000` (1); `1.45` (1); `10560` (1); `1149.3` (1) |
    | eTic·Adım | 47.2% | 1128 | `10000` (63); `20000` (60); `50000` (55); `300` (40); `2000` (38); `100000` (37); `15000` (35); `30000` (35) |
    | eTic·DBMob | 55.6% | 105 | `2000` (2); `200` (2); `250` (2); `800` (2); `550` (2); `20580` (1); `100766` (1); `544139.38` (1) |
    | Ürt·Elitra | 39.7% | 564 | `50000` (52); `40000` (41); `60000` (28); `30000` (28); `20000` (23); `70000` (22); `100000` (21); `65000` (17) |
    | Ürt·Zelmira | 51.8% | 260 | `30000` (23); `25000` (22); `15000` (19); `20000` (18); `10000` (17); `50000` (16); `35000` (15); `12000` (15) |
    | Ürt·Brango | 35.7% | 274 | `28815` (22); `15815` (8); `13000` (8); `10294.35` (7); `9358.5` (5); `10000` (5); `850` (5); `60000` (4) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 48.3% | 1265 | `299.99` (147); `249.99` (142); `399.99` (127); `499.99` (107); `119.99` (100); `109.99` (87); `349.99` (77); `449.99` (57) |
    | Mezb·V3 | 71.4% | 3 | `1` (3); `500` (1); `1000` (1) |
    | Topt·V8 | 50.5% | 100 | `1000` (2); `2000` (2); `400000` (2); `250` (2); `1400` (2); `110000` (1); `26900.4` (1); `5037.25` (1) |
    | eTic·Adım | 52.8% | 1480 | `10000` (68); `20000` (60); `50000` (51); `2000` (42); `100000` (35); `15000` (35); `30000` (34); `25000` (26) |
    | eTic·DBMob | 44.4% | 84 | `210` (2); `249` (2); `153` (2); `299` (2); `20580` (1); `100766` (1); `544139.38` (1); `218508.2` (1) |
    | Ürt·Elitra | 59.4% | 993 | `50000` (53); `40000` (49); `30000` (31); `60000` (27); `20000` (25); `80000` (24); `100000` (23); `68000` (22) |
    | Ürt·Zelmira | 47.4% | 222 | `30000` (22); `15000` (21); `25000` (20); `50000` (19); `20000` (17); `10000` (15); `40000` (13); `45000` (13) |
    | Ürt·Brango | 47.8% | 374 | `28815` (25); `4000` (10); `3500` (10); `15815` (8); `13000` (8); `50000` (7); `10000` (6); `60000` (5) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Mezb·V3 | 100.0% | 1 | `TL` (7) |
    | Topt·V8 | 100.0% | 2 | `TL` (207); `€` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (5000) |
    | eTic·DBMob | 100.0% | 2 | `TL` (123); `$` (75) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (2644); `$` (62); `€` (42) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (1281); `$` (13); `€` (2) |
    | Ürt·Brango | 100.0% | 3 | `TL` (949); `$` (33); `€` (9) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 1 | `1` (7) |
    | Topt·V8 | 0.5% | 1 | `32.726` (1) |
    | eTic·Adım | 0.0% | 1 | `1` (2) |
    | eTic·DBMob | 2.0% | 3 | `46.3557` (2); `48.6218` (1); `45.0515` (1) |
    | Ürt·Elitra | 1.6% | 37 | `50.0724` (4); `47.2497` (3); `45.6353` (2); `50.2282` (1); `50.026` (1); `55.1819` (1); `49.7892` (1); `55.6191` (1) |
    | Ürt·Zelmira | 1.2% | 9 | `43` (6); `47.9504` (2); `56.07` (1); `47.7` (1); `45.3946` (1); `44.8` (1); `44` (1); `53` (1) |
    | Ürt·Brango | 4.2% | 22 | `42.9582` (16); `50.3839` (4); `48.6749` (2); `52.187355` (2); `49.8644` (1); `55.7542` (1); `49.7892` (1); `49.1976` (1) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 1 | `1` (7) |
    | Topt·V8 | 0.5% | 1 | `32.726` (1) |
    | eTic·Adım | 0.0% | 1 | `1` (2) |
    | eTic·DBMob | 2.0% | 3 | `46.3557` (2); `48.6218` (1); `45.0515` (1) |
    | Ürt·Elitra | 4.9% | 97 | `47.2497` (5); `50.0724` (4); `50` (3); `46.3557` (3); `45.6353` (3); `52.0474` (3); `42.9582` (3); `50.283` (2) |
    | Ürt·Zelmira | 1.2% | 9 | `43` (6); `47.9504` (3); `56.07` (1); `47.7` (1); `45.3946` (1); `44.8` (1); `44` (1); `53` (1) |
    | Ürt·Brango | 3.7% | 16 | `42.9582` (16); `50.3839` (4); `47.0705` (3); `48.6749` (2); `49.7892` (1); `48.0788` (1); `47.9504` (1); `47.4126` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Mezb·V3 | 100.0% | 1 | `TL` (7) |
    | Topt·V8 | 100.0% | 2 | `TL` (207); `€` (1) |
    | eTic·Adım | 96.1% | 1 | `TL` (5000) |
    | eTic·DBMob | 100.0% | 2 | `TL` (123); `$` (75) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (2555); `$` (148); `€` (45) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (1280); `$` (14); `€` (2) |
    | Ürt·Brango | 100.0% | 3 | `TL` (954); `$` (30); `€` (7) |

??? abstract "DekontFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 39.9% | 1 | min `0` · max `1` |
    | Mezb·V3 | 100.0% | 2 | min `20` · max `21` |
    | Topt·V8 | 5.8% | 6 | min `0` · max `7` |
    | eTic·Adım | 49.6% | 1283 | min `0` · max `1500` |
    | eTic·DBMob | 16.2% | 16 | min `0` · max `16` |
    | Ürt·Elitra | 73.9% | 750 | min `0` · max `756` |
    | Ürt·Zelmira | 78.2% | 505 | min `0` · max `2506` |
    | Ürt·Brango | 31.6% | 115 | min `0` · max `118` |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 423 | `00001` (4578); `711913` (1); `CRAD00000/00183` (1); `711912` (1); `CRAD00000/00182` (1); `711911` (1); `711910` (1); `CRAD00000/00181` (1) |
    | Mezb·V3 | 100.0% | 1 | `00001` (7) |
    | Topt·V8 | 100.0% | 191 | `00005` (4); `00004` (4); `00003` (4); `00002` (4); `00007` (3); `00006` (3); `00001` (2); `00044` (1) |
    | eTic·Adım | 100.0% | 1540 | `FİS[7 hane]/01293` (4); `FİS[7 hane]/01292` (4); `FİS[7 hane]/01291` (4); `FİS[7 hane]/01290` (4); `FİS[7 hane]/01289` (4); `FİS[7 hane]/01288` (4); `FİS[7 hane]/01287` (4); `FİS[7 hane]/01286` (4) |
    | eTic·DBMob | 100.0% | 176 | `MFİS000000/00003` (4); `MFİS000000/00002` (4); `MFİS000000/00001` (4); `MFİS000000/00016` (2); `MFİS000000/00015` (2); `MFİS000000/00014` (2); `MFİS000000/00013` (2); `MFİS000000/00012` (2) |
    | Ürt·Elitra | 100.0% | 1329 | `ELT-013-00/00702` (55); `ELT-013-00/00318` (55); `ELT-013-00/00233` (55); `ELT-013-00/00170` (55); `ELT-013-00/00510` (54); `ELT-013-00/00626` (53); `ELT-013-00/00577` (53); `ELT-013-00/00379` (53) |
    | Ürt·Zelmira | 100.0% | 631 | `00005` (5); `00004` (5); `00002` (5); `00001` (5); `00070` (4); `00069` (4); `00068` (4); `00446` (4) |
    | Ürt·Brango | 100.0% | 599 | `FİS[7 hane]/00004` (87); `FİS[7 hane]/00009` (5); `FİS[7 hane]/00005` (5); `FİS[7 hane]/00003` (5); `FİS[7 hane]/00002` (5); `FİS[7 hane]/00001` (5); `FİS[7 hane]/00094` (4); `FİS[7 hane]/00093` (4) |

??? abstract "MIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 10.4% | 192 | `1` (45); `2` (38); `100` (31); `50` (22); `4` (18); `3` (16); `200` (15); `5` (13) |
    | Ürt·Brango | 0.3% | 2 | `4` (2); `8` (1) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 10.4% | 121 | `1.6275` (63); `260` (38); `3.64` (26); `25` (25); `0.5775` (22); `5.2` (20); `8.8` (19); `6.136` (18) |
    | Ürt·Brango | 0.3% | 2 | `2500` (2); `1500` (1) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4721 | `İR*** BA***` (39); `Me*** Ka***` (27); `Se*** Ka***` (24); `Se*** Öz***` (22); `Se*** Gü***` (16); `Me*** Öz***` (16); `Se*** Ba***` (15); `Me*** Er***` (14) |
    | Mezb·V3 | 100.0% | 6 | `KA*** ER***` (3); `NE*** ÖZ***` (1); `NA*** KA*** -*** HA***` (1); `Sİ*** AY***` (1); `MU*** DO***` (1) |
    | Topt·V8 | 100.0% | 171 | `Zİ*** BA***` (11); `ÇA*** İŞ*** SA*** VE***` (3); `MA*** Mİ*** MÜ*** SA***` (3); `HA***` (3); `MC*** KA*** KA*** SA***` (3); `SO*** ŞA***` (2); `TÜ*** KA*** KA***` (2); `RA*** KA*** AH*** MO***` (2) |
    | eTic·Adım | 100.0% | 516 | `ME*** Çİ***` (170); `SA*** ME*** PR*** HE***` (141); `MU*** Çİ***` (133); `MA*** ME*** Çİ*** 63***` (125); `AB*** FA*** HA***` (121); `TE*** YA*** US***` (116); `MA*** İŞ*** BA***` (108); `Fİ*** 10*** KA***` (95) |
    | eTic·DBMob | 100.0% | 158 | `DS*** GR*** DA*** SA***` (7); `TR***` (7); `D-*** EL*** Hİ*** VE***` (6); `HE***` (6); `TO*** DA*** EL*** HI***` (5); `PA***` (5); `DE*** Bİ***` (3); `Do*** Pl*** El*** Ti***` (2) |
    | Ürt·Elitra | 100.0% | 640 | `FE*** EL*** EN*** MO***` (96); `QN*** PA***` (93); `AK*** SU*** BO*** MO***` (86); `KA*** TE*** TU*** YA***` (69); `KE*** AV*** DA*** TÜ***` (48); `MO*** HO*** Dİ*** MO***` (29); `FA*** NA*** HE***` (27); `Öz*** Ma***` (26) |
    | Ürt·Zelmira | 100.0% | 159 | `LA*** OR*** A.***` (167); `Mİ*** BE*** MU*** BE***` (80); `AL*** MO*** MA***` (78); `GÜ*** HI*** GÜ***` (64); `AC*** Vİ*** MO*** /***` (63); `AH*** Kİ***` (41); `PL*** PL*** MO*** VE***` (35); `HA*** MA*** TE*** VE***` (28) |
    | Ürt·Brango | 100.0% | 426 | `TA*** AH*** NA***` (38); `GE*** &*** MA*** İN***` (25); `CE*** UÇ*** /*** HA***` (23); `HA*** HA***` (22); `ER*** Dİ*** BA*** /E***` (22); `FA*** İŞ*** HA*** MO***` (17); `FA*** İŞ*** HA*** KA***` (17); `AD*** SO*** İŞ*** OR***` (17) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.0% | 422 | min `09:31:07` · max `22:48:36` |
    | Topt·V8 | 23.6% | 49 | min `09:35:10` · max `18:10:26` |
    | eTic·Adım | 46.4% | 2341 | min `07:30:16` · max `18:51:59` |
    | eTic·DBMob | 4.5% | 9 | min `09:05:06` · max `20:04:25` |
    | Ürt·Elitra | 6.0% | 164 | min `07:39:16` · max `18:22:53` |
    | Ürt·Zelmira | 12.3% | 159 | min `07:30:02` · max `17:28:18` |
    | Ürt·Brango | 39.0% | 382 | min `00:00:00` · max `17:53:06` |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `CR_VirmanAlacak` (4577); `CR_AlacakDekontu` (220); `CR_BorcDekontu` (203) |
    | Mezb·V3 | 100.0% | 2 | `CR_VirmanAlacak` (4); `CR_VirmanBorc` (3) |
    | Topt·V8 | 100.0% | 5 | `CR_AcilisKarti` (147); `CR_AlacakDekontu` (44); `CR_VirmanBorc` (6); `CR_VirmanAlacak` (6); `CR_BorcDekontu` (5) |
    | eTic·Adım | 100.0% | 4 | `CR_AlacakDekontu` (1395); `CR_VirmanBorc` (1283); `CR_VirmanAlacak` (1283); `CR_BorcDekontu` (1039) |
    | eTic·DBMob | 100.0% | 5 | `CR_AcilisKarti` (157); `CR_VirmanBorc` (16); `CR_VirmanAlacak` (16); `CR_AlacakDekontu` (5); `CR_BorcDekontu` (4) |
    | Ürt·Elitra | 100.0% | 6 | `CR_VirmanAlacak` (1266); `CR_VirmanBorc` (765); `CR_AcilisKarti` (555); `CR_AlacakDekontu` (73); `CR_BorcDekontu` (63); `CR_ExtreNotu` (26) |
    | Ürt·Zelmira | 100.0% | 6 | `CR_VirmanBorc` (507); `CR_VirmanAlacak` (507); `CR_AcilisKarti` (125); `CR_BorcDekontu` (83); `CR_AlacakDekontu` (69); `CR_ExtreNotu` (5) |
    | Ürt·Brango | 100.0% | 6 | `CR_AcilisKarti` (382); `CR_ExtreNotu` (163); `CR_AlacakDekontu` (125); `CR_VirmanAlacak` (116); `CR_VirmanBorc` (114); `CR_BorcDekontu` (91) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 42.3% | 11 | `2026_01` (4622); `2026_08` (108); `2026_03` (47); `2026_04` (41); `2026_05` (40); `2026_06` (30); `2026_10` (29); `2026_07` (27) |
    | Topt·V8 | 37.5% | 12 | `2024_01` (22); `2024_10` (9); `2024_08` (8); `2024_11` (6); `2024_05` (6); `2024_04` (5); `2024_02` (5); `2024_12` (4) |
    | eTic·Adım | 97.6% | 12 | `2026_07` (782); `2026_06` (750); `2026_04` (586); `2026_08` (565); `2026_05` (542); `2026_10` (527); `2026_09` (477); `2026_03` (442) |
    | eTic·DBMob | 20.7% | 8 | `2026_10` (9); `2026_09` (7); `2026_07` (6); `2026_03` (6); `2026_04` (5); `2026_08` (3); `2026_01` (3); `2026_06` (2) |
    | Ürt·Elitra | 82.5% | 11 | `2026_01` (276); `2026_03` (247); `2026_04` (244); `2026_07` (215); `2026_05` (213); `2026_06` (210); `2026_08` (207); `2026_10` (203) |
    | Ürt·Zelmira | 99.8% | 11 | `2026_01` (203); `2026_09` (149); `2026_04` (139); `2026_08` (130); `2026_06` (130); `2026_07` (113); `2026_10` (101); `2026_05` (95) |
    | Ürt·Brango | 96.8% | 11 | `2026_01` (378); `2026_07` (88); `2026_05` (79); `2026_08` (76); `2026_06` (66); `2026_04` (66); `2026_03` (61); `2026_09` (58) |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | min `-1` · max `-1` |
    | Topt·V8 | 1.0% | 1 | min `2` · max `2` |
    | eTic·Adım | 44.1% | 1 | min `-1` · max `-1` |
    | Ürt·Elitra | 16.6% | 5 | min `1` · max `5` |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 0.2% | 1 | `+` (2) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4859 | min `2` · max `833274` |
    | Mezb·V3 | 100.0% | 6 | min `10` · max `43` |
    | Topt·V8 | 100.0% | 171 | min `7` · max `14826` |
    | eTic·Adım | 100.0% | 516 | min `5` · max `5123` |
    | eTic·DBMob | 100.0% | 159 | min `26` · max `66624` |
    | Ürt·Elitra | 100.0% | 639 | min `1` · max `13882` |
    | Ürt·Zelmira | 100.0% | 160 | min `1` · max `3679` |
    | Ürt·Brango | 100.0% | 429 | min `529` · max `3891` |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 0 | min `180` · max `180` |

??? abstract "Sube_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 19.7% | 2 | min `3` · max `4` |

??? abstract "VadeUygula"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 1.0% | 1 | `1` (2) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.4% | 1 | `1` (423) |
    | Mezb·V3 | 100.0% | 1 | `1` (7) |
    | Topt·V8 | 37.5% | 2 | `1` (61); `2` (17) |
    | eTic·Adım | 100.0% | 1 | `1` (5000) |
    | eTic·DBMob | 17.7% | 1 | `1` (35) |
    | Ürt·Elitra | 82.5% | 2 | `1` (2195); `2` (71) |
    | Ürt·Zelmira | 99.8% | 2 | `1` (1173); `2` (120) |
    | Ürt·Brango | 96.8% | 2 | `1` (696); `2` (263) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | min `4` · max `4` |
    | eTic·Adım | 0.0% | 1 | min `3` · max `3` |
    | Ürt·Brango | 0.1% | 1 | min `1` · max `1` |

??? abstract "Aktarim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 7.1% | 1 | `1` (194) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 21.198 | 2026-10-20 07:36:22 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:29 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:29:00 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:00 |
| Mezb·V3 | mezbaha | 7 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 208 | 2026-10-13 12:32:27 |
| eTic·Adım | eticaret | 5.914 | 2026-10-17 12:37:56 |
| eTic·DBMob | eticaret | 198 | 2026-08-24 14:52:25 |
| Ürt·Elitra | uretim | 2.748 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | 1.296 | 2026-03-30 09:30:29 |
| Ürt·Brango | uretim | 991 | 2026-11-11 10:37:07 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEKONTISL.md`</small>
