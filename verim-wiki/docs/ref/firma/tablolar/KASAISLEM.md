# KASAISLEM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa hareketleri — tahsilat, ödeme, bankaya yatan/bankadan çekilen, kasalar arası virman, döviz alış/satış, açılış (devir). BORC = kasaya giriş, ALACAK = kasadan çıkış. Insert trigger'ı kasa kartını, cariyi (ters yönde) ve gerekiyorsa karşı kasa/banka kaydını yazar.

## Açıklama

## Yan etkiler (`TGR_KASAISLEM_After_Insert`)

| Koşul | Etki |
|---|---|
| Her kayıt (döviz = kasa dövizi) | `KASAKART.GIREN += BORC`, `CIKAN += ALACAK` |
| `KS_VirmanBorc/Alacak`, karşı kayıt yok | Karşı kasaya ters kayıt (seri no `SP$GetLastSeriNo`), iki kayıt `KarsiKasaIslem_FID` ile bağlanır |
| `KS_BankayaYatan/BankadanCekilen`, banka kaydı yok | **BANKAISLEM** açar (`BN_KasadanYatan` / `BN_KasayaAktarilan`), `BankaIslem_FID` doldurur |
| `KS_DovizAlis/Satis` | Aynı kasaya sistem dövizinde karşılık kaydı |
| `KrediCariKart_FID` + taksit kodu | CARIKART.KREDIALACAK/KREDIBORC, TAKSITPLANIDT kalan, `SP$BakimTaksitToplamlariWithID` |
| `CariKart_FID` (taksitsiz) | CARIKART: `ALACAK += DOVIZBORC`, `BORC += DOVIZALACAK` (TL'leri de), SONISLEMTRH |
| `IndMasHiz_FID` | INDMASHIZ borç/alacak |

Silme: `TGR_KASAISLEM_InsteadOf_Delete` imleçle tek tek siler (çok satır güvenli); After_Delete toplamları geri alır.

## Veri (V21)

| IslemKodu | Adet | Not |
|---|---|---|
| `KS_Tahsil` | 2.664 | 2.246'sı faturaya bağlı |
| `KS_Odeme` | 883 | |
| `KS_BankayaYatan` | 650 | karşılığı BANKAISLEM `BN_KasadanYatan` (650) |
| `KS_BankadanCekilen` | 47 | ↔ `BN_KasayaAktarilan` (47) |
| `KS_AcilisKarti` | 22 | yıl açılışı |

KASAKART toplamları View_KasaBakiyeleri ile birebir tutuyor (V21).

## Bilinen sorunlar

1. Kasa dövizinden farklı dövizli işlem kasa toplamına hiç yazılmaz (sessiz).
2. `ISLEMTIPI` metni 'Odeme' / 'Ödeme' karışık — `IslemKodu` kullanın.
3. Tek satır varsayan insert/update trigger'ları; satırları tek tek yazın.

## Açık sorular

- V21 kasa 2'de 1 Ocak'ta 37,3 milyon TL'lik KS_AcilisKarti ALACAK (çıkış) olarak girilmiş; kasa bakiyesi bu yüzden −42,7 milyon. Ters işaretli açılış mı, yoksa kasa 2 teknik/devir hesabı mı?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KasaIslem_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `KasaKart_FID` | int |  | Kasa → KASAKART.<br>→ [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `KarsiKasaIslem_FID` | int | ✓ | Virman ve döviz alış/satışta karşılık kasa kaydı.<br>→ [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | 0.9 | · | 1.1 |
| 4 | `KarsiKasaKart_FID` | int | ✓ | Virmanda karşı kasa.<br>→ [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | 0.9 | · | 1.1 |
| 5 | `HESAPKODU` | varchar(20) | ✓ | Karşı hesabın kodu (cari kodu, banka hesap no ya da karşı kasa kodu). | **99.5** | **100.0** | **100.0** | **100.0** | **100.0** | **97.3** | **100.0** | **99.5** | **99.2** | **95.7** | **99.9** |
| 6 | `HESAPADI` | varchar(75) | ✓ | Karşı hesabın adı (kişisel veri; maskeli). | **99.5** | **100.0** | **100.0** | **100.0** | **100.0** | **97.3** | **100.0** | **99.5** | **99.2** | **95.7** | **99.9** |
| 7 | `TARIH` | datetime |  | İşlem tarihi. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 8 | `ISLEMTIPI` | varchar(25) | ✓ | Tür metni — tutarsız: çekirdek 'Ödeme', 🟧 GeraPOS 'Odeme' yazıyor (V21 ve V8'de ikisi birden). Filtrelemede kullanmayın. | **99.5** | **100.0** | **100.0** | **100.0** | **100.0** | **97.3** | **100.0** | **52.6** | 30.2 | **65.0** | **76.8** |
| 9 | `BORC` | decimal(18,6) | ✓ | Kasaya giriş (tahsilat, bankadan çekilen). Cari tarafında ALACAK'a yazılır. | **63.7** | **100.0** | **60.0** | **100.0** | **100.0** | 25.9 | 32.8 | **83.5** | 12.4 | 20.7 | 8.1 |
| 10 | `ALACAK` | decimal(18,6) | ✓ | Kasadan çıkış (ödeme, bankaya yatan). Cari tarafında BORC'a yazılır. | 36.2 | · | 40.0 | · | · | **72.3** | **67.2** | 16.5 | **87.6** | **79.3** | **91.9** |
| 11 | `BankaKart_FID` | int | ✓ | Bankaya yatan / bankadan çekilen işlemde banka.<br>→ [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ | 16.4 | · | · | · | · | 0.9 | 3.1 | · | 6.8 | · | 2.9 |
| 12 | `Fatura_FID` | int | ✓ | Bağlı fatura — faturadan alınan tahsilat.<br>**restoran:** %100 dolu: her adisyon tahsilatı faturaya bağlı (🟧 __KasaIslemAl).<br>**eticaret:** %53 — hızlı satış tahsilatları.<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **53.1** | **100.0** | · | **100.0** | 20.0 | 1.8 | · | 46.9 | 2.5 | 30.7 | 13.2 |
| 13 | `TaksitPlaniDT_FID` | int | ✓ | Taksit satırı (KS_TaksitTahsilat/Odeme'de KALAN güncellenir).<br>→ [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 14 | `TaksitPlani_FID` | int | ✓ | Taksit planı (doluysa cari bakiye bu trigger'la değil taksit yoluyla işlenir).<br>→ [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 15 | `MasrafCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 16 | `MasrafDekontIsl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 17 | `Plasiyer_FID` | int | ✓ | Plasiyer / kasiyer.<br>→ [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | 45.4 | **99.6** | **96.0** | **99.2** | **80.0** | 2.7 | **99.5** | 1.1 | 0.5 | 1.4 | · |
| 18 | `BankaIslem_FID` | int | ✓ | Karşılık banka kaydı (trigger'ın açtığı BANKAISLEM).<br>→ [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ | 16.4 | · | · | · | · | 0.9 | 3.1 | · | 6.8 | · | 2.9 |
| 19 | `CariKart_FID` | int | ✓ | Cari. Doluysa ve TaksitPlani_FID boşsa CARIKART borç/alacak trigger'la güncellenir.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **83.1** | **100.0** | **100.0** | **100.0** | **100.0** | **96.4** | **96.9** | **99.5** | **91.5** | **95.7** | **95.8** |
| 20 | `KrediCariKart_FID` | int | ✓ | Taksit/kredi carisi (KREDIALACAK/KREDIBORC).<br>→ [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 21 | `CekKart_FID` | int | ✓ | → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 22 | `SAAT` | time |  | İşlem saati. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 23 | `BELGENO` | varchar(10) | ✓ | Belge no.<br>**restoran:** Faturanın BELGENO'su (mutfak sıra no). | **52.1** | **99.4** | · | **99.8** | 20.0 | 1.8 | · | · | · | · | · |
| 24 | `OZELKOD` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 25 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama; faturadan alınan tahsilatta '&lt;fatura no&gt; nolu fatura…'. | **62.9** | **100.0** | **72.0** | **100.0** | 20.0 | **58.0** | **99.5** | **72.4** | 9.4 | 47.1 | **99.4** |
| 26 | `TLBORC` | decimal(18,6) | ✓ | TL karşılığı giriş. | **63.7** | **100.0** | **60.0** | **100.0** | **100.0** | 25.9 | 32.8 | **83.4** | 11.4 | 17.9 | 8.0 |
| 27 | `TLALACAK` | decimal(18,6) | ✓ | TL karşılığı çıkış. | 36.2 | · | 40.0 | · | · | **71.4** | **67.2** | 16.1 | **87.4** | **77.9** | **91.7** |
| 28 | `DOVIZBORC` | decimal(18,6) | ✓ | Cari dövizi cinsinden giriş — CARIKART.ALACAK bu değerle artar. | **63.7** | **100.0** | **60.0** | **100.0** | **100.0** | 25.9 | 32.8 | **83.4** | 11.4 | 17.9 | 8.0 |
| 29 | `DOVIZALACAK` | decimal(18,6) | ✓ | Cari dövizi cinsinden çıkış — CARIKART.BORC bu değerle artar. | 36.2 | · | 40.0 | · | · | **71.4** | **67.2** | 16.1 | **87.4** | **77.9** | **91.7** |
| 30 | `PARABIRIMI` | varchar(5) | ✓ | İşlem dövizi. Kasanın dövizinden farklıysa KASAKART.GIREN/CIKAN **güncellenmez** (trigger yalnız eşit dövizde yazar). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.9** | **100.0** | **100.0** |
| 31 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | 48.6 | 9.1 | 20.0 | 7.9 |
| 32 | `CARIKURU` | decimal(18,6) | ✓ |  | 28.0 | 0.3 | · | · | · | · | · | 48.9 | 6.1 | 12.1 | 3.9 |
| 33 | `CARIDOVIZI` | varchar(5) | ✓ |  | **99.5** | **100.0** | **100.0** | **100.0** | **100.0** | **97.3** | **100.0** | **99.5** | **98.7** | **95.7** | **99.5** |
| 34 | `SERINO` | varchar(20) | ✓ | Belge seri no. Faturadan alınan tahsilatta faturanın numarası ('TS…', 'FTS000000/…'). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **97.6** | **100.0** | **99.9** |
| 35 | `KasaFisi_FID` | int | ✓ | Toplu kasa fişi → KASAFISI (yalnız V1).<br>→ [KASAFISI](../tablolar/KASAFISI.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | **66.0** | · | · |
| 36 | `MASRAFCARIKODU` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 37 | `MASRAFCARIADI` | varchar(75) | ✓ | 🟧 GeraPOS'ta ödeme tipi/ek bilgi (V21 %5). | 5.4 | 4.7 | · | 7.1 | · | · | · | · | · | · | · |
| 38 | `TAHSILTUTARI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 39 | `IslemKodu` | varchar(25) |  | İşlem türü — API'de bunu kullanın. Veride: KS_Tahsil, KS_Odeme, KS_BankayaYatan, KS_BankadanCekilen, KS_AcilisKarti (devir/açılış). Kodda ayrıca: KS_VirmanBorc/Alacak (kasalar arası), KS_DovizAlis/Satis (+ karşılık kayıtları KS_DovizAlisE / KS_DovizSatisA), KS_TaksitTahsilat/KS_TaksitOdeme. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 40 | `DONEMNO` | varchar(10) | ✓ | Dönem ('2026_10'). | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **99.1** | **100.0** | **99.5** | **99.2** | **95.7** | **100.0** |
| 41 | `SATICIADI` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 42 | `ONAY` | varchar(1) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 43 | `TMP_Virman` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 44 | `CekBordroDT_FID` | int | ✓ | → [CEKBORDRODT](../tablolar/CEKBORDRODT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 45 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 1.5 | · | · | · | · | · | 0.1 | · | · | · | 13.2 |
| 46 | `KurDurumu` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 47 | `BakiyeBorc` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 48 | `BakiyeAlacak` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 49 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 50 | `Fatura_FID2` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | 2.4 | · | · |
| 51 | `Rota` | varchar(30) / varchar(36) | ✓ | Faturanın Rota değerinin kopyası (🟧 __KasaIslemAl).<br>**restoran:** Vardiya numarası (FATURA.Rota ile aynı).<br>**eticaret:** Sayısal değer ('294'); FATURA.Rota'dan kopya. | **97.5** | **100.0** | · | · | 20.0 | 1.8 | · | · | · | · | · |
| 52 | `Muhasebe` | varchar(2) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 53 | `Sube_FID` | int | ✓ | Şube.<br>→ [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | **96.6** | **97.8** | · | 47.8 | · | 1.8 | · | **97.9** | · | · | · |
| 54 | `CekBordro_FID` | int | ✓ | → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 55 | `FaizTarihi` | datetime | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 56 | `VadeUygula` | bit | ✓ |  | · | · | · | · | · | · | · | 1.0 | · | · | · |
| 57 | `Tahsil` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 58 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 59 | `VadeFarki` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 60 | `Upt_Flg` | smallint | ✓ | Güncelleme bayrağı (1). | **98.8** | **100.0** | **100.0** | **100.0** | **100.0** | **97.3** | **100.0** | **99.5** | **99.2** | **95.7** | **100.0** |
| 61 | `AdiSoyadi` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 62 | `Adresi` | varchar(100) | ✓ |  | 45.9 | 11.3 | · | **89.8** | · | · | · | · | · | · | · |
| 63 | `IslemHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 64 | `StopajHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 65 | `FonHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 66 | `Turu` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 67 | `StopajOrani` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 68 | `FonPayiOrani` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 69 | `FonPayi` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 70 | `Stopaj` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 71 | `GiderTutari` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 72 | `Aktarim` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 73 | `VADESI` | datetime | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 74 | `KasaIslem_UUID` | varchar(36) | ✓ |  | **95.3** | **100.0** | **100.0** | 33.5 | **100.0** | **97.3** | **100.0** | **73.8** | **99.2** | **95.7** | **100.0** |
| 75 | `IndMasHiz_FID` | int | ✓ | Masraf/hizmet kartı → INDMASHIZ borç/alacak.<br>→ [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 76 | `Fatura_UUID` | varchar(36) | ✓ |  | 5.9 | **90.1** | · | · | 20.0 | · | · | · | · | – | 2.0 |

## İlişkiler

**Tanımlı foreign key'ler:**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md).`CariKart_ID` (NO_ACTION)
- `KrediCariKart_FID` → [CARIKART](../tablolar/CARIKART.md).`CariKart_ID` (NO_ACTION)
- `MasrafCariKart_FID` → [CARIKART](../tablolar/CARIKART.md).`CariKart_ID` (NO_ACTION)
- `CekBordroDT_FID` → [CEKBORDRODT](../tablolar/CEKBORDRODT.md).`CekBordroDT_ID` (NO_ACTION)
- `KarsiKasaIslem_FID` → [KASAISLEM](../tablolar/KASAISLEM.md).`KasaIslem_ID` (NO_ACTION)
- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md).`KasaKart_ID` (NO_ACTION)
- `KarsiKasaKart_FID` → [KASAKART](../tablolar/KASAKART.md).`KasaKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `KarsiKasaIslem_FID` → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_
- `KarsiKasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `TaksitPlaniDT_FID` → [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) _(ad kuralından tahmin)_
- `TaksitPlani_FID` → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_
- `MasrafCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `MasrafDekontIsl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `KrediCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `CekKart_FID` → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_
- `KasaFisi_FID` → [KASAFISI](../tablolar/KASAFISI.md) _(ad kuralından tahmin)_
- `CekBordroDT_FID` → [CEKBORDRODT](../tablolar/CEKBORDRODT.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Fatura_FID2` → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `CekBordro_FID` → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `IslemHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `StopajHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `FonHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (9):**

- [BAGLIPROJE](../tablolar/BAGLIPROJE.md).`KasaIslem_FID`
- [BAKIMONARIM](../tablolar/BAKIMONARIM.md).`KasaIslem_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`KasaIslem_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`KasaIslem_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`MasrafKasaIslem_FID`
- [DEKONTISL_DEL](../tablolar/DEKONTISL_DEL.md).`MasrafKasaIslem_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`KarsiKasaIslem_FID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md).`KasaIslem_FID`
- [TAKSITPLANI_DEL](../tablolar/TAKSITPLANI_DEL.md).`KasaIslem_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md) | DELETE |  |
| [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md) | INSERT |  |
| [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md) | UPDATE |  |
| [TGR_KASAISLEM_InsteadOf_Delete](../triggerlar/TGR_KASAISLEM_InsteadOf_Delete.md) | DELETE | ✓ |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (6):** [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__KasadanBankaya](../prosedurler/__KasadanBankaya.md), [__KasaIslemAl](../prosedurler/__KasaIslemAl.md), [__KasaIslemInsert](../prosedurler/__KasaIslemInsert.md), [__PaketServisNakitKapat](../prosedurler/__PaketServisNakitKapat.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (18):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_CEKBORDRODT_After_Insert](../triggerlar/TGR_CEKBORDRODT_After_Insert.md), [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md), [TGR_CEKBORDRO_After_Insert](../triggerlar/TGR_CEKBORDRO_After_Insert.md), [TGR_CEKBORDRO_After_Update](../triggerlar/TGR_CEKBORDRO_After_Update.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md), [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md), [TGR_KASAISLEM_InsteadOf_Delete](../triggerlar/TGR_KASAISLEM_InsteadOf_Delete.md), [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__KasadanBankaya](../prosedurler/__KasadanBankaya.md), [__KasaIslemAl](../prosedurler/__KasaIslemAl.md), [__KasaIslemInsert](../prosedurler/__KasaIslemInsert.md), [__PaketServisNakitKapat](../prosedurler/__PaketServisNakitKapat.md)

**Okuyanlar (23):** [CARIEXTR](../viewler/CARIEXTR.md), [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md), [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md), [FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md), [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md), [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md), [FN$CariTaksitDetay](../fonksiyonlar/FN$CariTaksitDetay.md), [FN$CariTaksitOdemeTahsil](../fonksiyonlar/FN$CariTaksitOdemeTahsil.md), [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md), [SP$BakimGiderKartToplamlari](../prosedurler/SP$BakimGiderKartToplamlari.md), [SP$BakimKasaKartToplamlari](../prosedurler/SP$BakimKasaKartToplamlari.md), [SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md), [View_BAGLIPROJEDT](../viewler/View_BAGLIPROJEDT.md), [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md), [View_KasaBakiyeleri](../viewler/View_KasaBakiyeleri.md), [View_KASAISLEM](../viewler/View_KASAISLEM.md), [View_NAKITHAREKET](../viewler/View_NAKITHAREKET.md), [View_ROTADT](../viewler/View_ROTADT.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [View_TumHareketler](../viewler/View_TumHareketler.md), [__CariSil](../prosedurler/__CariSil.md), [__KasaKartSil](../prosedurler/__KasaKartSil.md), [__MasaGetir](../prosedurler/__MasaGetir.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_KASAISLEM | CLUSTERED | ✓ | ✓ | KasaIslem_ID |  |
| PK_KASAISLEM_CariKart_FID | NONCLUSTERED |  |  | CariKart_FID,TARIH,SAAT |  |
| PK_KASAISLEM_KasaKart_FID | NONCLUSTERED |  |  | KasaKart_FID,TARIH,SAAT |  |
| primary key | NONCLUSTERED |  | ✓ | KasaIslem_ID |  |
| PK__KASAISL__8A62CFB31BC821DD | CLUSTERED | ✓ | ✓ | KasaIslem_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KasaIslem_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4357 | min `1` · max `6699` |
    | Rest·Altın | 100.0% | 5000 | min `101998` · max `127214` |
    | Sip·V1 | 100.0% | 25 | min `4339` · max `4363` |
    | Rest·V2 | 100.0% | 1975 | min `123979` · max `131008` |
    | Mezb·V3 | 100.0% | 5 | min `2305` · max `2309` |
    | Topt·V8 | 100.0% | 112 | min `1` · max `117` |
    | eTic·Adım | 100.0% | 811 | min `1` · max `859` |
    | eTic·DBMob | 100.0% | 1143 | min `1` · max `10141` |
    | Ürt·Elitra | 100.0% | 1091 | min `1` · max `1112` |
    | Ürt·Zelmira | 100.0% | 140 | min `1` · max `145` |
    | Ürt·Brango | 100.0% | 1798 | min `1` · max `1872` |

??? abstract "KasaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `1` · max `4` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 3 | min `1` · max `3` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 3 | min `1` · max `3` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `4` |
    | Ürt·Zelmira | 100.0% | 3 | min `1` · max `3` |
    | Ürt·Brango | 100.0% | 3 | min `1` · max `3` |

??? abstract "KarsiKasaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.9% | 10 | min `198` · max `1011` |
    | Ürt·Brango | 1.1% | 20 | min `289` · max `1580` |

??? abstract "KarsiKasaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.9% | 2 | min `3` · max `4` |
    | Ürt·Brango | 1.1% | 2 | min `1` · max `2` |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.5% | 1517 | `PR[14 hane]` (1432); `61301` (709); `[7 hane]` (671); `AS[14 hane]` (563); `PM1` (485); `00362` (98); `C0002` (59); `T00042` (52) |
    | Rest·Altın | 100.0% | 17 | `00001` (4977); `PR[14 hane]` (23) |
    | Sip·V1 | 100.0% | 2 | `120.01.008` (23); `120.01.002` (2) |
    | Rest·V2 | 100.0% | 1 | `00001` (1975) |
    | Mezb·V3 | 100.0% | 3 | `AS00003` (3); `AS00012` (1); `AS00222` (1) |
    | Topt·V8 | 97.3% | 51 | `580` (15); `318` (10); `415` (6); `267` (5); `255` (5); `612` (3); `523` (3); `483` (3) |
    | eTic·Adım | 100.0% | 225 | `334.38.001` (53); `335.78.501` (32); `335.26.041` (32); `335.80.900` (31); `335.00.49` (22); `335.02.01` (22); `335.02.05` (21); `335.70.931` (21) |
    | eTic·DBMob | 99.5% | 170 | `1` (280); `2` (114); `29` (47); `270` (43); `120.TRD.01763` (23); `11846` (23); `308` (21); `120.HB.01728` (19) |
    | Ürt·Elitra | 99.2% | 163 | `PC-00182` (27); `C-00762` (24); `PC-00554` (23); `PC00605` (22); `C-00472` (22); `C-00484` (21); `C-00454` (20); `C-00769` (20) |
    | Ürt·Zelmira | 95.7% | 37 | `770.01.004` (25); `320.01.041` (14); `120.99.016` (11); `320.01.003` (9); `320.01.099` (8); `320.01.140` (6); `320.01.010` (5); `320.01.137` (5) |
    | Ürt·Brango | 99.9% | 193 | `136.01.004` (237); `331.01.001` (84); `320.04.002` (39); `120.001.41` (32); `331.01.002` (32); `335.02.013` (23); `335.01.100` (22); `331.01.003` (21) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.5% | 1519 | `İŞ*** BA*** TL***` (709); `YE*** PE***` (610); `ME*** NA*** SA***` (485); `MA*** Ge*** Gi***` (98); `KA***` (60); `YA*** PE*** NA*** SA***` (59); `El*** Öz***` (53); `İR*** BA***` (52) |
    | Rest·Altın | 100.0% | 17 | `PE*** SA***` (4977); `Mu*** Ah*** Ün***` (3); `Ko*** İs***` (3); `Me*** Ko***` (2); `AL***` (2); `Fe*** Ke***` (2); `Ha*** He***` (1); `Fe*** An***` (1) |
    | Sip·V1 | 100.0% | 2 | `Zİ*** EV*** GE***` (23); `YI*** Tİ*** YI***` (2) |
    | Rest·V2 | 100.0% | 1 | `PE***` (1975) |
    | Mezb·V3 | 100.0% | 3 | `Sİ*** AY***` (3); `SA*** Nİ***` (1); `AC*** KA***` (1) |
    | Topt·V8 | 97.3% | 51 | `KA***` (15); `ŞE*** İÇ*** NA***` (10); `MU*** Gİ***` (6); `AL*** DI*** Tİ*** LT***` (5); `FA*** ÇA*** ÖC***` (5); `CA*** BA*** ES*** VE***` (3); `ME*** ET*** TA***` (3); `ME*** EN*** TA*** EL***` (3) |
    | eTic·Adım | 100.0% | 228 | `ME*** Çİ***` (53); `MU*** Çİ***` (38); `AB*** FA*** HA***` (32); `AH*** BA*** FA***` (32); `BO*** SE*** SI*** FA***` (31); `ME*** Çİ*** -*** TA***` (22); `SU*** ÇA***` (21); `AH*** AL***` (21) |
    | eTic·DBMob | 99.5% | 170 | `ME*** PE*** SA***` (280); `ŞU*** PE*** SA***` (114); `EB*** BE***` (47); `SE*** Bİ*** DI*** Tİ***` (43); `ER*** GS***` (23); `KÜ*** YI***` (23); `HA*** Bİ*** A.***` (21); `KI*** CE*** AK***` (19) |
    | Ürt·Elitra | 99.2% | 157 | `GA*** (S***` (27); `PE***` (24); `MU*** ÇA*** TL***` (24); `MU*** EL*** AL***` (23); `MA*** HA***` (22); `HÜ*** AL***` (22); `AH*** HÜ***` (21); `VE*** EV***` (20) |
    | Ürt·Zelmira | 95.7% | 37 | `PO*** KA*** VE*** LO***` (25); `ÖZ*** MO***` (14); `AH*** ZA*** Fİ***` (11); `GÜ*** HI*** GÜ***` (9); `ME*** GÜ***` (8); `PA*** BA*** BA*** YA***` (6); `PE*** AM*** KA*** OL***` (5); `SE*** CA***` (5) |
    | Ürt·Brango | 99.9% | 184 | `MU*** SA***` (237); `MU*** TA***` (95); `FA*** İŞ*** HA*** KA***` (65); `SE*** AK***` (54); `HA*** HA***` (44); `TA*** AH*** NA***` (39); `MR*** İT*** İH*** DI***` (32); `SE*** KA***` (29) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 318 | min `2026-01-01T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 100.0% | 100 | min `2026-08-02T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 100.0% | 3 | min `2026-10-17T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 100.0% | 171 | min `2025-12-12T00:00:00` · max `2026-06-01T00:00:00` |
    | Mezb·V3 | 100.0% | 3 | min `2026-11-10T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 100.0% | 70 | min `2024-01-02T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 100.0% | 205 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 283 | min `2026-01-01T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 152 | min `2026-01-02T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Zelmira | 100.0% | 99 | min `2026-01-05T00:00:00` · max `2026-11-13T00:00:00` |
    | Ürt·Brango | 100.0% | 208 | min `2026-01-02T00:00:00` · max `2026-11-13T00:00:00` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.5% | 6 | `Tahsil` (2705); `Odeme` (825); `Bankaya Yatan` (665); `Ödeme` (74); `Bankadan Çekilen` (48); `Açılış Kartı` (19) |
    | Rest·Altın | 100.0% | 1 | `Tahsil` (5000) |
    | Sip·V1 | 100.0% | 2 | `Tahsil` (15); `Ödeme` (10) |
    | Rest·V2 | 100.0% | 1 | `Tahsil` (1975) |
    | Mezb·V3 | 100.0% | 1 | `Tahsil` (5) |
    | Topt·V8 | 97.3% | 4 | `Ödeme` (79); `Tahsil` (28); `Odeme` (1); `Bankadan Çekilen` (1) |
    | eTic·Adım | 100.0% | 4 | `Ödeme` (543); `Tahsil` (243); `Bankadan Çekilen` (23); `Bankaya Yatan` (2) |
    | eTic·DBMob | 52.6% | 2 | `Tahsil` (426); `Ödeme` (175) |
    | Ürt·Elitra | 30.2% | 5 | `Ödeme` (186); `Tahsil` (65); `Bankadan Çekilen` (58); `Bankaya Yatan` (16); `Döviz Satış (-)` (5) |
    | Ürt·Zelmira | 65.0% | 2 | `Ödeme` (67); `Tahsil` (24) |
    | Ürt·Brango | 76.8% | 9 | `Ödeme` (1240); `Tahsil` (79); `Bankadan Çekilen` (26); `Bankaya Yatan` (23); `Döviz Alış (+)` (4); `Döviz Satış (-)` (3); `Virman Alacak` (2); `Açılış Kartı` (2) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 63.7% | 1475 | `200` (64); `500` (57); `1000` (39); `100` (38); `199.99` (31); `300` (30); `10` (30); `669.99` (30) |
    | Rest·Altın | 100.0% | 713 | `190` (169); `215` (126); `320` (93); `345` (73); `380` (68); `280` (64); `200` (54); `400` (52) |
    | Sip·V1 | 60.0% | 12 | `25.8` (2); `22` (2); `2` (2); `258` (1); `558` (1); `22.5` (1); `11` (1); `30` (1) |
    | Rest·V2 | 100.0% | 529 | `1000` (59); `2000` (49); `650` (31); `725` (30); `300` (30); `700` (28); `1200` (28); `1400` (26) |
    | Mezb·V3 | 100.0% | 4 | `500` (2); `1` (1); `10855` (1); `5000` (1) |
    | Topt·V8 | 25.9% | 28 | `4000` (2); `50` (1); `670` (1); `600` (1); `9000` (1); `1600` (1); `400000` (1); `37500` (1) |
    | eTic·Adım | 32.8% | 163 | `10000` (12); `5000` (10); `20000` (9); `3000` (8); `4000` (7); `7000` (7); `8000` (5); `1000` (5) |
    | eTic·DBMob | 83.5% | 574 | `100` (10); `200` (9); `1000` (9); `10` (8); `500` (7); `45` (7); `1800` (6); `3000` (6) |
    | Ürt·Elitra | 12.4% | 86 | `5000` (10); `80000` (6); `1000` (5); `40000` (4); `2000` (4); `4500` (3); `500` (3); `150000` (3) |
    | Ürt·Zelmira | 20.7% | 19 | `10000` (7); `15000` (3); `5000` (2); `20000` (2); `14000` (1); `11000` (1); `12000` (1); `22000` (1) |
    | Ürt·Brango | 8.1% | 84 | `10000` (11); `2000` (9); `28250` (7); `1000` (6); `50000` (5); `5000` (4); `55000` (3); `200000` (3) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 36.2% | 827 | `400` (123); `1400` (96); `1200` (75); `600` (73); `200` (49); `1600` (45); `1000` (28); `300` (25) |
    | Sip·V1 | 40.0% | 9 | `25.8` (2); `258` (1); `33.5` (1); `33` (1); `21` (1); `25` (1); `3` (1); `1` (1) |
    | Topt·V8 | 72.3% | 57 | `1000` (5); `100` (4); `50` (4); `250` (4); `300` (4); `500` (3); `2000` (3); `40000` (2) |
    | eTic·Adım | 67.2% | 309 | `5000` (63); `2000` (25); `20000` (21); `10000` (18); `1000` (17); `3000` (16); `4000` (10); `24000` (9) |
    | eTic·DBMob | 16.5% | 180 | `100000` (4); `20000` (2); `50000` (2); `40000` (2); `3000` (2); `150000` (2); `70000` (2); `297.86` (1) |
    | Ürt·Elitra | 87.6% | 377 | `30000` (45); `5000` (36); `20000` (33); `10000` (30); `2000` (24); `25000` (17); `3000` (16); `1500` (16) |
    | Ürt·Zelmira | 79.3% | 73 | `5000` (7); `10000` (5); `15000` (4); `2000` (3); `3288` (3); `30000` (3); `40000` (3); `20000` (3) |
    | Ürt·Brango | 91.9% | 911 | `13000` (124); `100000` (25); `18000` (25); `3000` (23); `2000` (22); `25000` (20); `10000` (19); `5000` (18) |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.4% | 4 | min `4` · max `1030` |
    | Topt·V8 | 0.9% | 1 | min `1` · max `1` |
    | eTic·Adım | 3.1% | 3 | min `1` · max `7` |
    | Ürt·Elitra | 6.8% | 15 | min `2` · max `92` |
    | Ürt·Brango | 2.9% | 12 | min `1` · max `120` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 53.1% | 2309 | min `12` · max `80103` |
    | Rest·Altın | 100.0% | 4940 | min `186387` · max `225602` |
    | Rest·V2 | 100.0% | 1898 | min `206806` · max `227992` |
    | Mezb·V3 | 20.0% | 1 | min `8084` · max `8084` |
    | Topt·V8 | 1.8% | 2 | min `8669` · max `8702` |
    | eTic·DBMob | 46.9% | 536 | min `3` · max `35184` |
    | Ürt·Elitra | 2.5% | 27 | min `1093` · max `4281` |
    | Ürt·Zelmira | 30.7% | 43 | min `35` · max `4776` |
    | Ürt·Brango | 13.2% | 237 | min `102` · max `6253` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 45.4% | 9 | min `-1` · max `4061` |
    | Rest·Altın | 99.6% | 3 | min `1` · max `13` |
    | Sip·V1 | 96.0% | 1 | min `2` · max `2` |
    | Rest·V2 | 99.2% | 1 | min `5` · max `5` |
    | Mezb·V3 | 80.0% | 1 | min `-1` · max `-1` |
    | Topt·V8 | 2.7% | 1 | min `2` · max `2` |
    | eTic·Adım | 99.5% | 1 | min `-1` · max `-1` |
    | eTic·DBMob | 1.1% | 1 | min `5` · max `5` |
    | Ürt·Elitra | 0.5% | 1 | min `3` · max `3` |
    | Ürt·Zelmira | 1.4% | 1 | min `1` · max `1` |

??? abstract "BankaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 16.4% | 713 | min `56` · max `18529` |
    | Topt·V8 | 0.9% | 1 | min `1495` · max `1495` |
    | eTic·Adım | 3.1% | 25 | min `29` · max `1244` |
    | Ürt·Elitra | 6.8% | 74 | min `101` · max `4017` |
    | Ürt·Brango | 2.9% | 53 | min `112` · max `4975` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 83.1% | 1513 | min `2` · max `833542` |
    | Rest·Altın | 100.0% | 17 | min `1` · max `91` |
    | Sip·V1 | 100.0% | 2 | min `6` · max `8` |
    | Rest·V2 | 100.0% | 1 | min `20` · max `20` |
    | Mezb·V3 | 100.0% | 3 | min `10` · max `231` |
    | Topt·V8 | 96.4% | 50 | min `3` · max `14856` |
    | eTic·Adım | 96.9% | 221 | min `4334` · max `5121` |
    | eTic·DBMob | 99.5% | 170 | min `26` · max `68672` |
    | Ürt·Elitra | 91.5% | 146 | min `1` · max `13882` |
    | Ürt·Zelmira | 95.7% | 37 | min `8` · max `3682` |
    | Ürt·Brango | 95.8% | 178 | min `535` · max `3892` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2615 | min `08:36:55` · max `23:31:04` |
    | Rest·Altın | 100.0% | 898 | min `05:45:00` · max `21:55:00` |
    | Sip·V1 | 100.0% | 23 | min `13:54:00` · max `20:21:06` |
    | Rest·V2 | 100.0% | 1819 | min `00:00:36` · max `23:59:00` |
    | Mezb·V3 | 100.0% | 5 | min `10:30:00` · max `18:27:00` |
    | Topt·V8 | 100.0% | 111 | min `08:17:18` · max `17:56:04` |
    | eTic·Adım | 100.0% | 787 | min `07:30:35` · max `18:22:22` |
    | eTic·DBMob | 100.0% | 1120 | min `08:36:08` · max `20:03:08` |
    | Ürt·Elitra | 100.0% | 381 | min `07:29:14` · max `18:16:08` |
    | Ürt·Zelmira | 100.0% | 135 | min `07:53:57` · max `17:32:49` |
    | Ürt·Brango | 100.0% | 1738 | min `00:00:00` · max `18:36:04` |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 52.1% | 467 | `156` (18); `184` (17); `173` (16); `159` (16); `196` (16); `167` (15); `148` (15); `194` (14) |
    | Rest·Altın | 99.4% | 264 | `16` (53); `10` (52); `13` (52); `22` (51); `18` (51); `6` (50); `24` (50); `23` (50) |
    | Rest·V2 | 99.8% | 182 | `6` (39); `2` (37); `3` (33); `12` (33); `5` (33); `10` (32); `14` (32); `9` (31) |
    | Mezb·V3 | 20.0% | 1 | `1` (1) |
    | Topt·V8 | 1.8% | 2 | `18` (1); `2` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 62.9% | 1533 | `TS[14 hane] nolu fatura kapatma işlemi` (1233); `YF[14 hane] nolu fatura kapatma işlemi` (1010); `TS[8 hane] nolu fatura kapatma işlemi` (35); `[16 hane] nolu fatura kapatma işlemi` (18); `M BEY` (15); `m bey` (14); `BH[14 hane] nolu fatura kapatma işlemi` (10); `mutfak masrafı` (9) |
    | Rest·Altın | 100.0% | 4644 | `[16 hane] nolu fatura kapatma işlemi` (387); `FTS000000/ nolu fatura kapatma işlemi` (12); `FTS000000/012935 nolu fatura kapatma işlemi` (5); `FTS000000/009982 nolu fatura kapatma işlemi` (4); `FTS000000/010955 nolu fatura kapatma işlemi` (3); `FTS000000/006707 nolu fatura kapatma işlemi` (3); `FTS000000/006126 nolu fatura kapatma işlemi` (3); `FTS000000/004378 nolu fatura kapatma işlemi` (3) |
    | Sip·V1 | 72.0% | 17 | `mobillll` (2); `virgul` (1); `nokta` (1); `virgullu` (1); `noktali` (1); `WEB TEST - silinebilir (kasa odeme 33,50)` (1); `WEB TEST - silinebilir (kasa tahsil)` (1); `KASA ÖDEME TEST` (1) |
    | Rest·V2 | 100.0% | 1887 | `FTS000000/007974 nolu fatura kapatma işlemi` (6); `FTS000000/010309 nolu fatura kapatma işlemi` (4); `FTS000000/007384 nolu fatura kapatma işlemi` (4); `FTS000000/006962 nolu fatura kapatma işlemi` (4); `FTS000000/005728 nolu fatura kapatma işlemi` (4); `FTS000000/014453 nolu fatura kapatma işlemi` (3); `FTS000000/012792 nolu fatura kapatma işlemi` (3); `FTS000000/012421 nolu fatura kapatma işlemi` (3) |
    | Mezb·V3 | 20.0% | 1 | `FİS[7 hane]/00001 nolu fatura kapatma işlemi` (1) |
    | Topt·V8 | 58.0% | 49 | `SAY` (5); `kk` (4); `K.K.` (3); `k.k.` (2); `HALKBANKASI K.K.` (2); `KK` (2); `K.K` (2); `SELMA` (2) |
    | eTic·Adım | 99.5% | 315 | `NAKİT ÖDEME` (53); `NAKİT TAHSİLAT` (49); `NAKİT` (33); `AVANS  ÖDEMESİ` (29); `NAKİT ÖDENEN` (29); `TAHSİLAT` (27); `AVANS` (26); `HAZİRAN MAAŞ ÖDEMESİ` (19) |
    | eTic·DBMob | 72.4% | 704 | `3000` (20); `2000` (16); `OZK[13 hane] nolu fatura kapatma işlemi` (14); `5000` (12); `OZA[13 hane] nolu fatura kapatma işlemi` (10); `FTR**…nolu fatura kapatma işlemi` (8); `4000` (7); `3500` (6) |
    | Ürt·Elitra | 9.4% | 88 | `Önceki Dönem Kasa Bakiyesi` (6); `avans` (5); `AVANS` (3); `Önceki Dönem Kasa Açığı` (3); `ORÇUN BEY HİLMİ BEYDEN ELDEN ALINAN` (2); `işkur ödenen` (2); `ELT-013-00/01725 nolu fatura kapatma işlemi` (1); `ELT-013-00/01585 nolu fatura kapatma işlemi` (1) |
    | Ürt·Zelmira | 47.1% | 61 | `BJM[13 hane] nolu fatura kapatma işlemi` (25); `MGF[13 hane] nolu fatura kapatma işlemi` (5); `Önceki Dönem Kasa Bakiyesi` (4); `YKA[13 hane] nolu fatura kapatma işlemi` (3); `KAF[13 hane] nolu fatura kapatma işlemi` (3); `500 DOLAR` (2); `Önceki Dönem Kasa Açığı` (2); `KC[14 hane] nolu fatura kapatma işlemi` (1) |
    | Ürt·Brango | 99.4% | 410 | `NAKİT ÖDENEN` (322); `AĞUSTOS AYI KASA MAAŞ ÖDEMESİ` (83); `MART AYI KASA MAAŞ ÖDEMESİ` (83); `ŞUBAT AYI KASA MAAŞ ÖDEMESİ` (82); `ARALIK AYI KASA MAAŞ ÖDEMESİ` (81); `EYLÜL AYI MAAŞ` (80); `TEMMUZ AYI KASA MAAŞ` (80); `HAZİRAN AYI MAAŞ ÖDEMESİ` (79) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 63.7% | 1474 | `200` (64); `500` (57); `1000` (39); `100` (38); `199.99` (31); `300` (30); `10` (30); `669.99` (30) |
    | Rest·Altın | 100.0% | 713 | `190` (169); `215` (126); `320` (93); `345` (73); `380` (68); `280` (64); `200` (54); `400` (52) |
    | Sip·V1 | 60.0% | 12 | `25.8` (2); `22` (2); `2` (2); `258` (1); `558` (1); `22.5` (1); `11` (1); `30` (1) |
    | Rest·V2 | 100.0% | 529 | `1000` (59); `2000` (49); `650` (31); `725` (30); `300` (30); `700` (28); `1200` (28); `1400` (26) |
    | Mezb·V3 | 100.0% | 4 | `500` (2); `1` (1); `10855` (1); `5000` (1) |
    | Topt·V8 | 25.9% | 28 | `4000` (2); `50` (1); `670` (1); `600` (1); `9000` (1); `1600` (1); `400000` (1); `37500` (1) |
    | eTic·Adım | 32.8% | 163 | `10000` (12); `5000` (10); `20000` (9); `3000` (8); `4000` (7); `7000` (7); `8000` (5); `1000` (5) |
    | eTic·DBMob | 83.4% | 723 | `1000` (9); `200` (8); `500` (7); `1800` (6); `3000` (6); `5200` (6); `4300` (6); `2450` (6) |
    | Ürt·Elitra | 11.4% | 97 | `80000` (6); `40000` (4); `150000` (3); `10000` (3); `100000` (3); `25000` (3); `70000` (2); `2000` (2) |
    | Ürt·Zelmira | 17.9% | 24 | `492000` (2); `250000` (1); `1130000` (1); `777840` (1); `486460` (1); `481000` (1); `616000` (1); `15000` (1) |
    | Ürt·Brango | 8.0% | 115 | `28250` (7); `50000` (5); `55000` (3); `200000` (3); `300000` (3); `6500` (2); `25000` (2); `12000` (2) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 36.2% | 825 | `400` (123); `1400` (96); `1200` (75); `600` (73); `200` (49); `1600` (45); `1000` (28); `300` (25) |
    | Sip·V1 | 40.0% | 9 | `25.8` (2); `258` (1); `33.5` (1); `33` (1); `21` (1); `25` (1); `3` (1); `1` (1) |
    | Topt·V8 | 71.4% | 56 | `1000` (5); `100` (4); `50` (4); `250` (4); `300` (4); `500` (3); `2000` (3); `40000` (2) |
    | eTic·Adım | 67.2% | 309 | `5000` (63); `2000` (25); `20000` (21); `10000` (18); `1000` (17); `3000` (16); `4000` (10); `24000` (9) |
    | eTic·DBMob | 16.1% | 176 | `100000` (4); `20000` (2); `50000` (2); `40000` (2); `150000` (2); `70000` (2); `14977.29` (1); `12587.49` (1) |
    | Ürt·Elitra | 87.4% | 407 | `30000` (45); `5000` (34); `20000` (33); `10000` (30); `2000` (23); `25000` (17); `4500` (15); `1500` (14) |
    | Ürt·Zelmira | 77.9% | 76 | `5000` (7); `10000` (5); `15000` (4); `100000` (3); `3288` (3); `30000` (3); `40000` (3); `20000` (3) |
    | Ürt·Brango | 91.7% | 962 | `13000` (124); `18000` (25); `100000` (24); `2000` (21); `25000` (20); `3000` (20); `6750` (14); `10000` (14) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 63.7% | 1474 | `200` (64); `500` (57); `1000` (39); `100` (38); `199.99` (31); `300` (30); `10` (30); `669.99` (30) |
    | Rest·Altın | 100.0% | 713 | `190` (169); `215` (126); `320` (93); `345` (73); `380` (68); `280` (64); `200` (54); `400` (52) |
    | Sip·V1 | 60.0% | 12 | `25.8` (2); `22` (2); `2` (2); `258` (1); `558` (1); `22.5` (1); `11` (1); `30` (1) |
    | Rest·V2 | 100.0% | 529 | `1000` (59); `2000` (49); `650` (31); `725` (30); `300` (30); `700` (28); `1200` (28); `1400` (26) |
    | Mezb·V3 | 100.0% | 4 | `500` (2); `1` (1); `10855` (1); `5000` (1) |
    | Topt·V8 | 25.9% | 28 | `4000` (2); `50` (1); `670` (1); `600` (1); `9000` (1); `1600` (1); `400000` (1); `37500` (1) |
    | eTic·Adım | 32.8% | 163 | `10000` (12); `5000` (10); `20000` (9); `3000` (8); `4000` (7); `7000` (7); `8000` (5); `1000` (5) |
    | eTic·DBMob | 83.4% | 576 | `100` (10); `200` (9); `1000` (9); `10` (8); `500` (7); `45` (7); `1800` (6); `3000` (6) |
    | Ürt·Elitra | 11.4% | 77 | `5000` (10); `80000` (6); `1000` (5); `40000` (4); `2000` (3); `4500` (3); `500` (3); `150000` (3) |
    | Ürt·Zelmira | 17.9% | 15 | `10000` (7); `15000` (3); `5000` (2); `20000` (2); `14000` (1); `11000` (1); `12000` (1); `22000` (1) |
    | Ürt·Brango | 8.0% | 111 | `28250` (7); `50000` (5); `55000` (3); `10000` (3); `200000` (3); `1000` (3); `22000` (3); `300000` (3) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 36.2% | 825 | `400` (123); `1400` (96); `1200` (75); `600` (73); `200` (49); `1600` (45); `1000` (28); `300` (25) |
    | Sip·V1 | 40.0% | 9 | `25.8` (2); `258` (1); `33.5` (1); `33` (1); `21` (1); `25` (1); `3` (1); `1` (1) |
    | Topt·V8 | 71.4% | 56 | `1000` (5); `100` (4); `50` (4); `250` (4); `300` (4); `500` (3); `2000` (3); `40000` (2) |
    | eTic·Adım | 67.2% | 309 | `5000` (63); `2000` (25); `20000` (21); `10000` (18); `1000` (17); `3000` (16); `4000` (10); `24000` (9) |
    | eTic·DBMob | 16.1% | 175 | `100000` (4); `20000` (2); `50000` (2); `40000` (2); `3000` (2); `150000` (2); `70000` (2); `297.86` (1) |
    | Ürt·Elitra | 87.4% | 397 | `30000` (45); `5000` (34); `20000` (33); `10000` (30); `2000` (24); `25000` (17); `1500` (16); `4500` (15) |
    | Ürt·Zelmira | 77.9% | 76 | `5000` (7); `10000` (5); `15000` (4); `100000` (3); `3288` (3); `30000` (3); `40000` (3); `20000` (3) |
    | Ürt·Brango | 91.7% | 930 | `13000` (124); `100000` (25); `18000` (25); `3000` (23); `2000` (21); `25000` (20); `10000` (17); `5000` (15) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (4357) |
    | Rest·Altın | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (25) |
    | Rest·V2 | 100.0% | 1 | `TL` (1975) |
    | Mezb·V3 | 100.0% | 1 | `TL` (5) |
    | Topt·V8 | 100.0% | 1 | `TL` (112) |
    | eTic·Adım | 100.0% | 1 | `TL` (811) |
    | eTic·DBMob | 100.0% | 3 | `TL` (593); `$` (549); `USD` (1) |
    | Ürt·Elitra | 99.9% | 4 | `TL` (991); `$` (54); `€` (44); `SF` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `TL` (108); `$` (25); `€` (6); `£` (1) |
    | Ürt·Brango | 100.0% | 3 | `TL` (1663); `$` (92); `€` (43) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 48.6% | 182 | `44.1003` (11); `47.2497` (10); `49.216` (9); `1` (9); `46.1688` (9); `44.5107` (9); `43.6217` (9); `43.4195` (8) |
    | Ürt·Elitra | 9.1% | 80 | `53` (3); `43.6417` (3); `55.9609` (2); `55.6` (2); `49.4204` (2); `55.0538` (2); `55.0898` (2); `48.5178` (2) |
    | Ürt·Zelmira | 20.0% | 20 | `44` (3); `43` (3); `50` (2); `49.2` (2); `56` (2); `45` (2); `56.5` (1); `55.56` (1) |
    | Ürt·Brango | 7.9% | 75 | `55.6103` (6); `44.5107` (5); `50.0489` (4); `48` (4); `40.90909` (4); `46.363636` (4); `43.6217` (4); `49.3358` (3) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 28.0% | 1 | `1` (1218) |
    | Rest·Altın | 0.3% | 1 | `1` (19) |
    | eTic·DBMob | 48.9% | 180 | `44.5107` (11); `44.1003` (11); `47.2497` (10); `49.216` (9); `1` (9); `46.1688` (9); `43.6217` (9); `43.4195` (8) |
    | Ürt·Elitra | 6.1% | 56 | `43.6417` (3); `55.9609` (2); `49.4204` (2); `55.0538` (2); `55.0898` (2); `48.5178` (2); `49.0013` (2); `46.8204` (2) |
    | Ürt·Zelmira | 12.1% | 15 | `49.2` (2); `43` (2); `50` (1); `56.5` (1); `55.56` (1); `48.646` (1); `48.1` (1); `56` (1) |
    | Ürt·Brango | 3.9% | 53 | `44.5107` (5); `49.5523` (2); `49.0013` (2); `48.3195` (2); `47.9504` (2); `46.9966` (2); `46.8697` (2); `46.3557` (2) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.5% | 1 | `TL` (4335) |
    | Rest·Altın | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (25) |
    | Rest·V2 | 100.0% | 1 | `TL` (1975) |
    | Mezb·V3 | 100.0% | 1 | `TL` (5) |
    | Topt·V8 | 97.3% | 1 | `TL` (109) |
    | eTic·Adım | 100.0% | 1 | `TL` (811) |
    | eTic·DBMob | 99.5% | 2 | `TL` (587); `$` (550) |
    | Ürt·Elitra | 98.7% | 3 | `TL` (1010); `$` (37); `€` (30) |
    | Ürt·Zelmira | 95.7% | 3 | `TL` (117); `$` (13); `€` (4) |
    | Ürt·Brango | 99.5% | 3 | `TL` (1718); `$` (52); `€` (19) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2476 | `TS[14 hane]` (1381); `YF[14 hane]` (1189); `FTS000002/00019` (3); `FTS000002/00018` (3); `FTS000002/00017` (3); `FTS000002/00016` (3); `FTS000002/00015` (3); `FTS000002/00014` (3) |
    | Rest·Altın | 100.0% | 4652 | `[16 hane]` (380); `FTS000000/012935` (5); `FTS000000/009982` (4); `FTS000000/012306` (3); `FTS000000/010955` (3); `FTS000000/006707` (3); `FTS000000/006126` (3); `FTS000000/004378` (3) |
    | Sip·V1 | 100.0% | 14 | `FİS[7 hane]/00007` (2); `FİS[7 hane]/00006` (2); `FİS[7 hane]/00005` (2); `FİS[7 hane]/00004` (2); `FİS[7 hane]/00003` (2); `FİS[7 hane]/00002` (2); `FİS[7 hane]/00001` (2); `00003` (2) |
    | Rest·V2 | 100.0% | 1888 | `FTS000000/007974` (6); `FTS000000/010309` (4); `FTS000000/007384` (4); `FTS000000/006962` (4); `FTS000000/005728` (4); `FTS000000/014453` (3); `FTS000000/012792` (3); `FTS000000/012421` (3) |
    | Mezb·V3 | 100.0% | 5 | `FİS[7 hane]/00004` (1); `FİS[7 hane]/00003` (1); `FİS[7 hane]/00002` (1); `FİS[7 hane]/00001` (1); `00001` (1) |
    | Topt·V8 | 100.0% | 85 | `00001` (3); `00028` (2); `00027` (2); `00026` (2); `00025` (2); `00024` (2); `00023` (2); `00022` (2) |
    | eTic·Adım | 100.0% | 545 | `FİS[7 hane]/00002` (4); `FİS[7 hane]/00001` (4); `FİS[7 hane]/00023` (3); `FİS[7 hane]/00022` (3); `FİS[7 hane]/00021` (3); `FİS[7 hane]/00020` (3); `FİS[7 hane]/00019` (3); `FİS[7 hane]/00018` (3) |
    | eTic·DBMob | 100.0% | 957 | `1` (3); `MFİS000000/00173` (2); `MFİS000000/00172` (2); `MFİS000000/00171` (2); `MFİS000000/00170` (2); `MFİS000000/00169` (2); `MFİS000000/00168` (2); `MFİS000000/00167` (2) |
    | Ürt·Elitra | 97.6% | 216 | `ELT-013-00/00040` (55); `ELT-013-00/00195` (53); `ELT-013-00/00077` (52); `ELT-013-00/00057` (51); `ELT-013-00/00122` (51); `ELT-013-00/00090` (51); `ELT-013-00/00023` (50); `ELT-013-00/00167` (49) |
    | Ürt·Zelmira | 100.0% | 112 | `1` (3); `00025` (2); `00024` (2); `00023` (2); `00022` (2); `00021` (2); `00020` (2); `00019` (2) |
    | Ürt·Brango | 99.9% | 1616 | `FİS[7 hane]/00002` (11); `FİS[7 hane]/00001` (9); `FİS[7 hane]/00003` (8); `FİS[7 hane]/00004` (7); `FİS[7 hane]/00006` (6); `FİS[7 hane]/00008` (5); `FİS[7 hane]/00026` (4); `FİS[7 hane]/00025` (4) |

??? abstract "KasaFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 66.0% | 24 | min `0` · max `24` |

??? abstract "MASRAFCARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 5.4% | 145 | `Na***` (93); `92***` (3); `d6***` (3); `82***` (2); `51***` (2); `34***` (2); `8e***` (2); `31***` (2) |
    | Rest·Altın | 4.7% | 2 | `PA***` (191); `Na***` (41) |
    | Rest·V2 | 7.1% | 2 | `Na***` (139); `PA***` (2) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `KS_Tahsil` (2723); `KS_Odeme` (899); `KS_BankayaYatan` (665); `KS_BankadanCekilen` (48); `KS_AcilisKarti` (22) |
    | Rest·Altın | 100.0% | 1 | `KS_Tahsil` (5000) |
    | Sip·V1 | 100.0% | 2 | `KS_Tahsil` (15); `KS_Odeme` (10) |
    | Rest·V2 | 100.0% | 1 | `KS_Tahsil` (1975) |
    | Mezb·V3 | 100.0% | 1 | `KS_Tahsil` (5) |
    | Topt·V8 | 100.0% | 4 | `KS_Odeme` (80); `KS_Tahsil` (28); `KS_AcilisKarti` (3); `KS_BankadanCekilen` (1) |
    | eTic·Adım | 100.0% | 4 | `KS_Odeme` (543); `KS_Tahsil` (243); `KS_BankadanCekilen` (23); `KS_BankayaYatan` (2) |
    | eTic·DBMob | 100.0% | 3 | `KS_Tahsil` (953); `KS_Odeme` (184); `KS_AcilisKarti` (6) |
    | Ürt·Elitra | 100.0% | 7 | `KS_Odeme` (932); `KS_Tahsil` (66); `KS_BankadanCekilen` (58); `KS_BankayaYatan` (16); `KS_AcilisKarti` (9); `KS_DovizSatisA` (5); `KS_DovizSatis` (5) |
    | Ürt·Zelmira | 100.0% | 3 | `KS_Odeme` (109); `KS_Tahsil` (25); `KS_AcilisKarti` (6) |
    | Ürt·Brango | 100.0% | 11 | `KS_Odeme` (1617); `KS_Tahsil` (106); `KS_BankadanCekilen` (28); `KS_BankayaYatan` (25); `KS_DovizAlisE` (4); `KS_DovizAlis` (4); `KS_DovizSatisA` (3); `KS_DovizSatis` (3) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 11 | `2026_10` (470); `2026_06` (461); `2026_05` (455); `2026_03` (422); `2026_04` (420); `2026_07` (409); `2026_09` (408); `2026_01` (384) |
    | Rest·Altın | 100.0% | 4 | `2026_08` (1949); `2026_09` (1543); `2026_10` (1121); `2026_11` (387) |
    | Sip·V1 | 100.0% | 2 | `2026_11` (23); `2026_10` (2) |
    | Rest·V2 | 100.0% | 7 | `2026_01` (396); `2026_05` (362); `2026_04` (314); `2026_03` (301); `2025_12` (299); `2026_02` (298); `2026_06` (5) |
    | Mezb·V3 | 100.0% | 1 | `2026_11` (5) |
    | Topt·V8 | 99.1% | 14 | `2024_05` (25); `2024_06` (20); `2024_07` (14); `2024_10` (10); `2024_08` (9); `2024_11` (7); `2024_09` (6); `2024_01` (6) |
    | eTic·Adım | 100.0% | 11 | `2026_06` (104); `2026_07` (91); `2026_04` (84); `2026_08` (77); `2026_05` (76); `2026_03` (74); `2026_02` (71); `2026_09` (68) |
    | eTic·DBMob | 99.5% | 11 | `2026_01` (161); `2026_04` (148); `2026_02` (109); `2026_05` (107); `2026_06` (106); `2026_09` (97); `2026_07` (97); `2026_03` (96) |
    | Ürt·Elitra | 99.2% | 11 | `2026_10` (115); `2026_08` (113); `2026_03` (110); `2026_04` (101); `2026_05` (100); `2026_09` (99); `2026_02` (96); `2026_06` (94) |
    | Ürt·Zelmira | 95.7% | 11 | `2026_10` (18); `2026_08` (17); `2026_09` (16); `2026_04` (14); `2026_03` (13); `2026_07` (12); `2026_02` (12); `2026_05` (11) |
    | Ürt·Brango | 100.0% | 11 | `2026_09` (187); `2026_06` (176); `2026_07` (175); `2026_08` (171); `2026_10` (170); `2026_02` (168); `2026_04` (166); `2026_03` (163) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.5% | 1 | min `-1` · max `-1` |
    | eTic·Adım | 0.1% | 1 | min `180` · max `180` |
    | Ürt·Brango | 13.2% | 2 | min `580` · max `581` |

??? abstract "Fatura_FID2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 2.4% | 26 | `3317` (1); `1902` (1); `1831` (1); `1814` (1); `1812` (1); `1622` (1); `1614` (1); `1316` (1) |

??? abstract "Rota"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.5% | 624 | `294` (23); `338` (18); `330` (18); `296` (18); `159` (18); `1604` (17); `1642` (15); `1544` (15) |
    | Rest·Altın | 100.0% | 102 | `27076` (125); `28082` (119); `30092` (117); `28083` (107); `27079` (99); `27078` (95); `29084` (93); `27080` (93) |
    | Mezb·V3 | 20.0% | 1 | `1` (1) |
    | Topt·V8 | 1.8% | 1 | `1` (2) |

??? abstract "Sube_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.6% | 2 | min `1` · max `12` |
    | Rest·Altın | 97.8% | 1 | min `1` · max `1` |
    | Rest·V2 | 47.8% | 1 | min `2` · max `2` |
    | Topt·V8 | 1.8% | 1 | min `1` · max `1` |
    | eTic·DBMob | 97.9% | 2 | min `3` · max `4` |

??? abstract "VadeUygula"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 1.0% | 1 | `1` (12) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.8% | 1 | `1` (4304) |
    | Rest·Altın | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (25) |
    | Rest·V2 | 100.0% | 1 | `1` (1975) |
    | Mezb·V3 | 100.0% | 1 | `1` (5) |
    | Topt·V8 | 97.3% | 1 | `1` (109) |
    | eTic·Adım | 100.0% | 1 | `1` (811) |
    | eTic·DBMob | 99.5% | 1 | `1` (1137) |
    | Ürt·Elitra | 99.2% | 1 | `1` (1082) |
    | Ürt·Zelmira | 95.7% | 1 | `1` (134) |
    | Ürt·Brango | 100.0% | 1 | `1` (1798) |

??? abstract "Adresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 45.9% | 1 | `Ya***` (2002) |
    | Rest·Altın | 11.3% | 1 | `Ya***` (581) |
    | Rest·V2 | 89.8% | 1 | `Ya***` (1773) |

??? abstract "KasaIslem_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.3% | 4151 | `A485D091-F3D2-41E7-84B1-126AC[7 hane]` (1); `BE013AB5-E24C-453B-AD37-D8873A8ACE4B` (1); `B627916D-51DF-4882-AF7B-E49289C8DD01` (1); `49D979BD-397C-484B-96E3-[12 hane]` (1); `[8 hane]-D4AC-49CB-8521-0C[10 haneli numara]` (1); `CDF3A065-0BF6-4288-A5B7-3BAEDDAC1706` (1); `C7721A4E-254B-4E75-A156-02A06956CFC1` (1); `543A8DF3-83A9-4E51-B30D-58B8F5511FC2` (1) |
    | Rest·Altın | 100.0% | 5000 | `C40FA443-826C-4B05-AABF-748D945DE9DC` (1); `310641FE-6EB6-49F9-A97A-36DC5FE107CF` (1); `8B87E829-0191-41A1-B665-22EA579B178E` (1); `A66561A7-FF11-4BA4-9EF4-C9FD9F5C0D27` (1); `8238A429-6964-4485-88EB-C83612E7574C` (1); `B853C90D-99F1-4396-B0D8-285C43BEC289` (1); `CCA449BA-1D00-44EC-A99F-003A04EDE0B5` (1); `285F5F8B-7916-4111-A1D4-2E6D9FBE1815` (1) |
    | Sip·V1 | 100.0% | 25 | `4693F29D-DB95-405E-9107-B1665F93B02D` (1); `D9EBEEF6-8FE8-4B2F-B2AA-36C6D8A22AB6` (1); `3F37EC0F-3C0F-4B0A-9EDC-[7 hane]A9485` (1); `B5EC7D98-DA76-42CE-A3FF-C7C70CAD54E8` (1); `[8 hane]-FE07-410E-A107-E4CFD713A6C5` (1); `7BFEFD82-A299-4BFE-82B8-9538D781AAC1` (1); `533E6C98-1CAA-451E-A17C-2C2C5ED73219` (1); `664AF615-EC03-4498-AEA9-330046B90FC2` (1) |
    | Rest·V2 | 33.5% | 662 | `BE4DE4BB-9C0E-4F88-906E-A7389F93E420` (1); `9E70E03C-6EDB-4484-BFFD-B3C6431CE133` (1); `4F920B7A-AA4B-46F6-B4C3-2D9044F06FB5` (1); `3AC42866-D72F-47B4-B48D-61872A54E92B` (1); `EFA611C1-BA1D-4B83-9BB9-FE927200F99F` (1); `E[7 hane]-4AD0-4FCF-8A20-839E35DA0EC8` (1); `BE557087-0E06-4B89-844C-F9BE5D9013DF` (1); `0FF5CE98-2DF7-4419-9F28-F280C[7 hane]` (1) |
    | Mezb·V3 | 100.0% | 5 | `46F4D470-D1E3-426A-AFF9-B0D8C441C765` (1); `8C245020-C0A8-46A8-AD39-F158D7A8DE73` (1); `2AD07299-7A11-46F2-B128-2505D8A2BCDB` (1); `816759B6-3D45-41DC-A61F-BC1A0B92E306` (1); `D228E1B9-709D-4846-883A-EE[8 hane]E1` (1) |
    | Topt·V8 | 97.3% | 109 | `9F11562F-D200-4ED1-887C-F702142DB860` (1); `785824A3-7A89-4F63-8E22-[7 hane]D374F` (1); `D[7 hane]-D49D-4352-BF8A-467F[7 hane]B` (1); `6B37AB82-9C82-45A5-89AF-1DA3F54CCA37` (1); `D8F71A24-C7C0-411B-847D-A37B[8 hane]` (1); `0B23E945-B5B8-4656-A7B7-B2731D982DF9` (1); `2DA7E651-46E3-4039-8F04-6B537A459B4C` (1); `B06429A5-8645-4CEB-B3A9-90658F593716` (1) |
    | eTic·Adım | 100.0% | 811 | `49DF0384-E493-4980-A9E8-DCD3C90C2191` (1); `E7F57E8E-C2B0-488F-8236-FB19A223000C` (1); `772AFE37-9E35-46E5-B96B-9D5CBFD48A2C` (1); `35C5156B-7909-4BFE-9AEB-0B54FCFF4D17` (1); `215A3F07-C966-4F35-BF98-E01CCF7C35BA` (1); `9D91748C-CB7B-4038-B616-100E8D03C71D` (1); `4C0A26E5-190F-4265-B4E5-F3A3DF9C895D` (1); `F27EF26B-14E9-4366-8AA4-288B99346BBC` (1) |
    | eTic·DBMob | 73.8% | 844 | `B[7 hane]-C3B9-409F-8AB0-A6D3B9F78165` (1); `CF092216-35BA-447A-98E1-92325E42B464` (1); `83D9ECC8-CAB1-492A-A4C9-FA761955E898` (1); `78DD5538-FD23-4386-90AA-A6C5A56BBC78` (1); `C68DEECC-BB5C-43D3-B32E-C120941FDA7E` (1); `F8F4FD37-F760-4A12-8CC1-08320C6323DD` (1); `480B9D15-90F8-4570-AF24-5069AE558DDC` (1); `8925DDC0-234F-41E4-87AA-A24E72B320F1` (1) |
    | Ürt·Elitra | 99.2% | 1082 | `AAB28380-5377-46E1-91DA-0E38A469E015` (1); `2F1D0440-4B94-4387-ABF1-541C[7 hane]F` (1); `46EB9E6E-0934-45D6-B7DA-CA772E91698A` (1); `109A9153-162A-4BB7-97A3-[8 hane]E04A` (1); `ACF538AF-168D-4366-82AF-ADE970DA1DAF` (1); `26D21AB2-DFFB-4730-9180-1BE37EC59BA9` (1); `D6BE0B1F-CB6A-4E89-9538-3EE269AF18D3` (1); `CCA7D367-D9AD-4C8F-8730-F16C0D759533` (1) |
    | Ürt·Zelmira | 95.7% | 134 | `E49E4CA4-63B4-435A-8636-6EFB43F790EF` (1); `503D649F-E3E8-4A89-ABF8-B17CA87C30B5` (1); `A075CACC-B8F2-4ED5-9858-61470E8300AD` (1); `08105E0A-C92D-49F1-8EDC-5D267BD9F5F8` (1); `59E05204-01F8-4D10-86E6-1FC3FAF9F34C` (1); `E308BF98-D71A-4640-B2DB-01D48DED95D5` (1); `E7ABC05E-8A19-4926-927B-49EDF73C6AF0` (1); `AAA0A306-91B8-4665-8AB2-DDF017FDA705` (1) |
    | Ürt·Brango | 100.0% | 1798 | `F210AA25-5FF2-4BDF-A997-D[8 hane]C76` (1); `1E5526AB-BAB9-4B9A-AA60-C41DD7D2A526` (1); `1C9787D9-9957-4F08-A422-730D212593B7` (1); `4F720C1A-0596-43F7-9306-[12 hane]` (1); `DFB9DB9B-9A47-418D-AD09-FB069748E0A6` (1); `2CE92532-E2CE-46F7-BB70-195D7EB4ADF3` (1); `1D2C8F7D-499A-437F-955D-69C7B97B8740` (1); `258CC4BB-9DBB-4448-9FD6-C7379A758C67` (1) |

??? abstract "Fatura_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 5.9% | 257 | `D483D1DC-786A-461B-8CF7-EA8FAB6610FA` (1); `403773F3-EC69-4373-9FAB-C473559ED387` (1); `43896C7A-376B-4395-99C3-AB680C074F37` (1); `DBDDF1C9-7A50-4D59-9983-C255EB365C2C` (1); `19DF36E2-5DAA-4B45-9DFB-BC38736F9627` (1); `65BAEC36-D1E0-4EAE-BBCF-D0F276CB3B01` (1); `DF55B775-2BD1-4D54-A751-26B25A90C4F9` (1); `362DAB3F-6FF3-4C3D-ADFB-F0AAEF3EEC0B` (1) |
    | Rest·Altın | 90.1% | 4834 | `3AA1F02D-CF98-4820-AEA0-0C4A2C0AC3E2` (5); `F8F2069C-73F5-42A1-B733-B4BF650751F7` (4); `3CCDBFC0-7B50-4FDA-BE1E-B67D599EC39E` (3); `08B93D44-E318-49D1-B9AE-4AA0C495E482` (3); `C221BAA7-C8C7-4BB5-914E-07F5A2ABA2CE` (3); `B62D58A2-889F-44A2-BFCC-[7 hane]CA26E` (3); `C[7 hane]-870F-4309-9070-BD66F65A21BE` (3); `AFC66E72-1437-4F62-8621-026618A7FBE6` (3) |
    | Mezb·V3 | 20.0% | 1 | `26BF9786-7215-4FB9-9F1E-B1EB695E4635` (1) |
    | Ürt·Brango | 2.0% | 36 | `0421AB4F-8ECD-4C25-958E-594B6F93E92F` (1); `DFF45B76-4E96-4EF3-AC4F-64D7E[7 hane]` (1); `9D05A6F5-AA8B-4D57-9641-DFF380DA7BA7` (1); `3CC22DBA-8561-408A-9DF6-B[11 hane]` (1); `93C7FC4B-5291-40FF-A45E-E4BFBCCA1E80` (1); `662FE517-0874-4AA3-85F9-4D2444D6B536` (1); `71DB45E2-C16F-4E1A-97C1-D11FD7383A91` (1); `3AE3A732-D412-44D0-94D8-EFA3C88FC41D` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 4.357 | 2026-10-20 07:36:16 |
| Rest·Altın | restoran | 5.430 | 2026-11-04 17:03:22 |
| Sip·V1 | siparis | 25 | 2026-10-13 12:28:58 |
| Rest·V2 | restoran | 1.975 | 2026-10-13 12:29:57 |
| Mezb·V3 | mezbaha | 5 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 112 | 2026-10-13 12:32:20 |
| eTic·Adım | eticaret | 811 | 2026-10-17 12:38:27 |
| eTic·DBMob | eticaret | 1.143 | 2026-08-24 14:52:21 |
| Ürt·Elitra | uretim | 1.091 | 2026-09-22 10:06:53 |
| Ürt·Zelmira | uretim | 140 | 2026-03-30 09:30:28 |
| Ürt·Brango | uretim | 1.798 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KASAISLEM.md`</small>
