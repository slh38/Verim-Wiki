# BANKAISLEM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka hareketleri — POS tahsilatı, gelen/gönderilen havale, kasadan yatan/kasaya aktarılan, bankalar arası virman, açılış. BORC = bankaya giriş, ALACAK = çıkış. Insert trigger'ı banka kartını, cariyi (ters yönde) ve virmanda karşı banka kaydını yazar.

## Açıklama

## Yan etkiler (`TGR_BANKAISLEM_After_Insert`)

| Koşul | Etki |
|---|---|
| `BN_VirmanBorc/Alacak`, karşı kayıt yok | Karşı bankaya ters kayıt (dövizler farklıysa döviz tutarlarıyla), `KarsiBankaIslem_FID` ile bağlar |
| ALACAK > 0 | `BANKAKART.ALACAK += ALACAK + MASRAF` |
| BORC > 0 | `BANKAKART.BORC += BORC`, `ALACAK += MASRAF` |
| BANKAKART borç/alacak negatife düşerse | Karşı tarafa aktarıp sıfırlar |
| `KrediCariKart_FID` | KREDIALACAK/KREDIBORC + taksit satırı + `SP$BakimTaksitToplamlariWithID` |
| `CariKart_FID` (taksitsiz) | CARIKART: `ALACAK += DOVIZBORC`, `BORC += DOVIZALACAK` |
| `IndMasHiz_FID` | INDMASHIZ |

## Veri (V21)

`BN_PosKartTahsil` 14.165 (35,2 milyon), `BN_KasadanYatan` 650, `BN_KasayaAktarilan` 47, `BN_GelenHavale` 32, `BN_AcilisKarti` 24. BANKAKART toplamları hareketlerle birebir tutuyor.

## Bilinen sorunlar

1. Virman karşılık kaydında `SERINO` NULL kalır (seri no kodu yorum satırına alınmış).
2. Tek satır varsayan trigger'lar.

## Yazma (ERP izi, 2026-12-19)

Programın yazdığı kolonlar, virman ve silme sırası: [Banka yazma reçeteleri](../../../api/yazma-banka.md). Banka ekranından silmede `SILINEN.IslemKodu` yanlış yazılıyor; silinen işlemin gerçek kodu `BANKAISLEM_DEL`'dedir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BankaIslem_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `BankaKart_FID` | int | ✓ | Banka hesabı → BANKAKART (restoranda ödeme tipi: kredi kartı, yemek kartı).<br>→ [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `Fatura_FID` | int | ✓ | Bağlı fatura.<br>**restoran:** %100 — her kartlı/yemek kartlı adisyon ödemesi faturaya bağlı (🟧 __BankaIslemAl).<br>**eticaret:** %85 — POS tahsilatları.<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **85.4** | **100.0** | · | **100.0** |  | 0.1 | 0.6 | 1.6 | 5.4 | **57.0** | 16.9 |
| 4 | `KasaKart_FID` | int | ✓ | Kasa↔banka işleminde kasa.<br>→ [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | 4.7 | · | · | · |  | 0.1 | 1.7 | · | 1.9 | · | 1.1 |
| 5 | `KarsiBankaKart_FID` | int | ✓ | Virmanda karşı banka.<br>→ [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | 0.1 | · | 43.5 | · | 23.2 |
| 6 | `KarsiBankaIslem_FID` | int | ✓ | Virmanda karşılık banka kaydı.<br>→ [BANKAISLEM](../tablolar/BANKAISLEM.md) _(SQL kodundan)_ | · | · | · | · |  | · | 0.1 | · | 43.5 | · | 23.2 |
| 7 | `CariKart_FID` | int | ✓ | Cari.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **95.2** | **100.0** | **100.0** | **100.0** |  | **99.5** | **98.1** | **94.4** | 45.2 | **96.5** | **73.1** |
| 8 | `Plasiyer_FID` | int | ✓ | Plasiyer / kasiyer.<br>→ [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | **74.9** | **95.5** | **100.0** | **99.5** |  | 7.7 | 0.3 | 0.8 | 0.9 | · | · |
| 9 | `KasaIslem_FID` | int | ✓ | Karşılık kasa kaydı (KASAISLEM trigger'ının açtığı).<br>→ [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_ | 4.7 | · | · | · |  | 0.1 | 1.7 | · | 1.9 | · | 1.1 |
| 10 | `CekKart_FID` | int | ✓ | → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 11 | `BANKAHESAPNO` | varchar(20) | ✓ | Banka hesap no (kopya, maskeli). | **99.8** | **100.0** | **100.0** | **100.0** |  | **99.5** | **100.0** | **94.4** | **98.8** | **96.5** | **100.0** |
| 12 | `BANKAHESAPADI` | varchar(50) | ✓ | Banka hesap adı (kopya). | **99.8** | **100.0** | **100.0** | **100.0** |  | **99.5** | **100.0** | **94.4** | **98.8** | **96.5** | **100.0** |
| 13 | `CARIHESAPNO` | varchar(20) | ✓ | Cari kodu (kopya). | **95.2** | **100.0** | **100.0** | **100.0** |  | **99.5** | **98.3** | **94.4** | **88.7** | **96.5** | **96.3** |
| 14 | `ISLEMTIPI` | varchar(25) | ✓ | Tür metni ('Pos Kart Tahsil', 'Gelen Havale'…); 'Pos Kart Odeme'/'Ödeme' karışık. | **93.0** | **100.0** | **100.0** | **100.0** |  | **99.4** | **97.7** | **92.8** | **71.3** | 39.5 | **56.9** |
| 15 | `TARIH` | datetime | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 16 | `SAAT` | time | ✓ |  | **99.8** | **100.0** | **100.0** | **100.0** |  | **99.5** | **100.0** | **94.4** | **96.2** | **96.5** | **72.2** |
| 17 | `OZELKOD` | varchar(20) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 18 | `BELGENO` | varchar(20) | ✓ | Belge no. | **85.3** | **100.0** | · | **100.0** |  | 0.1 | · | · | · | · | · |
| 19 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama ('&lt;fatura no&gt; nolu fatura…'). | **86.7** | **100.0** | **80.0** | **100.0** |  | 38.2 | **99.3** | 1.6 | 20.3 | **63.7** | **99.3** |
| 20 | `BORC` | decimal(18,6) | ✓ | Bankaya giriş — cari tarafında ALACAK. | **99.6** | **100.0** | **57.5** | **100.0** |  | **68.5** | 38.6 | **96.8** | 31.7 | 19.4 | 28.4 |
| 21 | `ALACAK` | decimal(18,6) | ✓ | Bankadan çıkış — cari tarafında BORC. | 0.4 | · | 42.5 | · |  | 31.5 | **61.4** | 3.2 | **68.2** | **80.6** | **71.6** |
| 22 | `TLBORC` | decimal(18,6) | ✓ |  | **99.6** | **100.0** | **57.5** | **100.0** |  | **68.5** | 38.6 | **96.8** | 31.7 | 19.4 | 28.4 |
| 23 | `TLALACAK` | decimal(18,6) | ✓ | Çıkışın TL karşılığı. BN_CekOdemeBanka (kendi çekimizin ödenmesi) satırlarında 0: çek bordrosu trigger'ı yanlış kolonu yazıyor; tutar ALACAK'ta. | 0.4 | · | 42.5 | · |  | 31.5 | **61.4** | 3.2 | **68.2** | **80.6** | **71.0** |
| 24 | `DOVIZBORC` | decimal(18,6) | ✓ |  | **99.5** | **100.0** | **57.5** | **100.0** |  | **68.1** | 38.6 | **94.4** | 30.8 | 17.8 | 28.4 |
| 25 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | 0.3 | · | 42.5 | · |  | 31.5 | **61.4** | · | **68.0** | **78.7** | **71.0** |
| 26 | `PARABIRIMI` | varchar(5) | ✓ | İşlem dövizi (V8'de €, £, $ da var). | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 27 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | 0.3 | · | 7.2 | 7.3 | 9.6 |
| 28 | `CARIKURU` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | 0.3 | · | 8.1 | 8.9 | 6.9 |
| 29 | `CARIDOVIZI` | varchar(5) | ✓ |  | **95.2** | **100.0** | **100.0** | **100.0** |  | **99.5** | **98.3** | **94.4** | **88.7** | **96.5** | **96.3** |
| 30 | `SERINO` | varchar(20) | ✓ | Belge seri no (faturadan alınanda fatura no). Virman karşılık kaydında NULL — seri no üretimi kodda yorum satırı. | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **80.9** | **100.0** | **89.0** |
| 31 | `MASRAF` | decimal(18,6) | ✓ | İşlem masrafı — BANKAKART.ALACAK'a eklenir (veride 0). | · | · | · | · |  | · | · | · | · | · | · |
| 32 | `POSORANI` | decimal(18,6) | ✓ | POS komisyon oranı. | · | · | · | · |  | · | · | · | · | · | · |
| 33 | `CARIHESAPADI` | varchar(75) | ✓ | Cari adı (maskeli). | **95.2** | **100.0** | **100.0** | **100.0** |  | **99.5** | **98.3** | **94.4** | **88.7** | **96.5** | **96.3** |
| 34 | `IslemKodu` | varchar(25) | ✓ | İşlem türü. Veride: BN_PosKartTahsil, BN_GelenHavale, BN_KasadanYatan, BN_KasayaAktarilan, BN_AcilisKarti, BN_PosKartOdeme; BN_VirmanAlacak/Borc, BN_GonderilenHavale, BN_BankaIslemi (cari olmadan yatırılan/çekilen). | **100.0** | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 35 | `DONEMNO` | varchar(10) | ✓ | Dönem. | **99.8** | **100.0** | **100.0** | **100.0** |  | **99.5** | **100.0** | **94.4** | **98.6** | **96.5** | **98.9** |
| 36 | `SATICIADI` | varchar(30) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 37 | `ONAY` | varchar(1) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 38 | `TMP_Virman` | int | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 39 | `CekBordroDT_FID` | int | ✓ | → [CEKBORDRODT](../tablolar/CEKBORDRODT.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 40 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · |  | · | 0.6 | · | · | · | 16.9 |
| 41 | `TURU` | varchar(25) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 42 | `BakiyeBorc` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 43 | `BakiyeAlacak` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 44 | `Muhasebe` | varchar(2) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 45 | `Sube_FID` | int | ✓ | Şube.<br>→ [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | **89.0** | **99.8** | · | 43.5 |  | 0.1 | · | **92.0** | · | · | · |
| 46 | `CekBordro_FID` | int | ✓ | → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | 0.4 | · | 1.1 |
| 47 | `FaizTarihi` | datetime | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 48 | `VadeUygula` | bit | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 49 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 50 | `VadeFarki` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 51 | `Upt_Flg` | smallint | ✓ |  | **96.2** | **100.0** | **100.0** | **100.0** |  | **99.5** | **100.0** | **94.4** | **98.8** | **96.5** | **100.0** |
| 52 | `WebOdeme_FID` | int | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 53 | `IslemHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 54 | `Rota` | varchar(30) / varchar(36) | ✓ | Faturanın Rota kopyası (restoranda vardiya). | **92.9** | **100.0** | · | · |  | 0.2 | · | · | · | · | · |
| 55 | `KrediCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 56 | `TaksitOdemesi` | bit | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 57 | `TaksitPlaniDT_FID` | int | ✓ | → [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 58 | `TaksitPlani_FID` | int | ✓ | → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_ | · | · | · | · |  | · | · | · | · | · | · |
| 59 | `BankaFisi_FID` | int | ✓ | → [BANKAFISI](../tablolar/BANKAFISI.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | 18.4 | · | · |
| 60 | `MASRAFCARIKODU` | varchar(30) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 61 | `MASRAFCARIADI` | varchar(75) | ✓ |  | 3.3 | 10.1 | · | · |  | · | · | · | · | · | · |
| 62 | `MasrafCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 63 | `KurDurumu` | varchar(10) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 64 | `MasrafDekontIsl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 65 | `BankaKrediDT_FID` | int | ✓ | → [BANKAKREDIDT](../tablolar/BANKAKREDIDT.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 66 | `BankaKredi_FID` | int | ✓ | → [BANKAKREDI](../tablolar/BANKAKREDI.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 67 | `IslemAltKodu` | varchar(25) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 68 | `Aktarim` | bit | ✓ |  | · | · | · | · |  | · | · | · | 23.0 | · | · |
| 69 | `VADESI` | datetime | ✓ | Vade (V1 %2.5). | · | · | 2.5 | · |  | · | · | · | · | · | · |
| 70 | `IslemMasrafi` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 71 | `IslemMasrafiTL` | decimal(18,6) | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 72 | `MasrafHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 73 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | · | · | · | · |  | · | · | · | · | · | · |
| 74 | `TaksitSayisi` | int | ✓ |  | · | · | · | · |  | · | · | · | · | · | · |
| 75 | `TaksitliToplam` | decimal(18,6) | ✓ | Taksitli toplam (POS tahsil/ödemede taksitsizken program tutarın aynısını yazar; ERP izi, yazma-banka.md). | **93.0** | **100.0** | 10.0 | **100.0** |  | 38.5 | 3.7 | · | · | · | · |
| 76 | `BankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 77 | `BankaIslem_UUID` | varchar(36) | ✓ |  | **95.8** | **100.0** | **100.0** | 36.5 |  | **99.5** | **100.0** | **71.2** | **98.8** | **96.5** | **100.0** |
| 78 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 79 | `PosTahsilDT_FID` | int | ✓ | → [POSTAHSILDT](../tablolar/POSTAHSILDT.md) _(ad kuralından tahmin)_ | · | · | · | · |  | · | · | · | · | · | · |
| 80 | `Fatura_UUID` | varchar(36) | ✓ |  | 10.3 | **93.2** | · | · |  | · | 0.1 | · | · | – | 2.2 |

## İlişkiler

**Tanımlı foreign key'ler:**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md).`CariKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `KarsiBankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(ad kuralından tahmin)_
- `KarsiBankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `KasaIslem_FID` → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_
- `CekKart_FID` → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_
- `CekBordroDT_FID` → [CEKBORDRODT](../tablolar/CEKBORDRODT.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `CekBordro_FID` → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `WebOdeme_FID` → ❓ _hedef bulunamadı_
- `IslemHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `KrediCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `TaksitPlaniDT_FID` → [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) _(ad kuralından tahmin)_
- `TaksitPlani_FID` → [TAKSITPLANI](../tablolar/TAKSITPLANI.md) _(SQL kodundan)_
- `BankaFisi_FID` → [BANKAFISI](../tablolar/BANKAFISI.md) _(ad kuralından tahmin)_
- `MasrafCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `MasrafDekontIsl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `BankaKrediDT_FID` → [BANKAKREDIDT](../tablolar/BANKAKREDIDT.md) _(ad kuralından tahmin)_
- `BankaKredi_FID` → [BANKAKREDI](../tablolar/BANKAKREDI.md) _(ad kuralından tahmin)_
- `MasrafHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `PosTahsilDT_FID` → [POSTAHSILDT](../tablolar/POSTAHSILDT.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (13):**

- [BAGLIPROJE](../tablolar/BAGLIPROJE.md).`BankaIslem_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`KarsiBankaIslem_FID`
- [BANKAKREDI](../tablolar/BANKAKREDI.md).`BankaIslem_FID`
- [BANKAKREDI](../tablolar/BANKAKREDI.md).`BankaIslem_FID2`
- [BANKAKREDIDT](../tablolar/BANKAKREDIDT.md).`BankaIslem_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`MasrafBankaIslem_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`BankaIslem_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`BankaIslem_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`BankaIslem_FID`
- [POSTAHSILDT](../tablolar/POSTAHSILDT.md).`BankaIslem_FID`
- [POSTAHSILDT_DEL](../tablolar/POSTAHSILDT_DEL.md).`BankaIslem_FID`
- [POSTAHSIL_DEL](../tablolar/POSTAHSIL_DEL.md).`BankaIslem_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`BankaIslem_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md) | DELETE |  |
| [TGR_BANKAISLEM_After_Insert](../triggerlar/TGR_BANKAISLEM_After_Insert.md) | INSERT |  |
| [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md) | UPDATE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (5):** [__BankaIslemAl](../prosedurler/__BankaIslemAl.md), [__BankaIslemInsert](../prosedurler/__BankaIslemInsert.md), [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (18):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_BANKAISLEM_After_Insert](../triggerlar/TGR_BANKAISLEM_After_Insert.md), [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md), [TGR_CEKBORDRODT_After_Insert](../triggerlar/TGR_CEKBORDRODT_After_Insert.md), [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md), [TGR_CEKBORDRO_After_Insert](../triggerlar/TGR_CEKBORDRO_After_Insert.md), [TGR_CEKBORDRO_After_Update](../triggerlar/TGR_CEKBORDRO_After_Update.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md), [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md), [__BankaIslemAl](../prosedurler/__BankaIslemAl.md), [__BankaIslemInsert](../prosedurler/__BankaIslemInsert.md), [__FaturaIptal](../prosedurler/__FaturaIptal.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md)

**Okuyanlar (25):** [CARIEXTR](../viewler/CARIEXTR.md), [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md), [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md), [FN$AylikAlis](../fonksiyonlar/FN$AylikAlis.md), [FN$AylikKarlilik](../fonksiyonlar/FN$AylikKarlilik.md), [FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md), [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md), [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md), [FN$CariTaksitDetay](../fonksiyonlar/FN$CariTaksitDetay.md), [FN$CariTaksitOdemeTahsil](../fonksiyonlar/FN$CariTaksitOdemeTahsil.md), [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md), [FN$GunlukKarlilik](../fonksiyonlar/FN$GunlukKarlilik.md), [SP$BakimBankaKartToplamlari](../prosedurler/SP$BakimBankaKartToplamlari.md), [SP$BakimGiderKartToplamlari](../prosedurler/SP$BakimGiderKartToplamlari.md), [SP$BakimTaksitToplamlariWithID](../prosedurler/SP$BakimTaksitToplamlariWithID.md), [View_BAGLIPROJEDT](../viewler/View_BAGLIPROJEDT.md), [View_BANKAISLEM](../viewler/View_BANKAISLEM.md), [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md), [View_NAKITHAREKET](../viewler/View_NAKITHAREKET.md), [View_ROTADT](../viewler/View_ROTADT.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [View_TumHareketler](../viewler/View_TumHareketler.md), [__CariSil](../prosedurler/__CariSil.md), [__KasaKartSil](../prosedurler/__KasaKartSil.md), [__MasaGetir](../prosedurler/__MasaGetir.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BANKAISLEM | CLUSTERED | ✓ | ✓ | BankaIslem_ID |  |
| PK_BANKAISLEM_BankaKart_FID | NONCLUSTERED |  |  | BankaKart_FID,TARIH,SAAT |  |
| PK_BANKAISLEM_CariKart_FID | NONCLUSTERED |  |  | CariKart_FID,TARIH,SAAT |  |
| primary key | NONCLUSTERED |  | ✓ | BankaIslem_ID |  |
| PK__BNKISLEM__8A62CFB321B6055D | CLUSTERED | ✓ | ✓ | BankaIslem_ID |  |
| IX_BANKAISLEM_CariKart_FID3 | NONCLUSTERED |  |  | CariKart_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BankaIslem_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `18550` |
    | Rest·Altın | 100.0% | 5000 | min `133344` · max `165900` |
    | Sip·V1 | 100.0% | 40 | min `67045` · max `67084` |
    | Rest·V2 | 100.0% | 5000 | min `185398` · max `207089` |
    | Topt·V8 | 100.0% | 1510 | min `1` · max `3564` |
    | eTic·Adım | 100.0% | 1452 | min `1` · max `1483` |
    | eTic·DBMob | 100.0% | 125 | min `1` · max `2123` |
    | Ürt·Elitra | 100.0% | 3939 | min `1` · max `4034` |
    | Ürt·Zelmira | 100.0% | 314 | min `1` · max `1314` |
    | Ürt·Brango | 100.0% | 5000 | min `1` · max `5135` |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 15 | min `1` · max `1030` |
    | Rest·Altın | 100.0% | 3 | min `1` · max `3` |
    | Sip·V1 | 100.0% | 2 | min `5` · max `12` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Topt·V8 | 100.0% | 9 | min `1` · max `12` |
    | eTic·Adım | 100.0% | 7 | min `1` · max `11` |
    | eTic·DBMob | 100.0% | 7 | min `1` · max `9` |
    | Ürt·Elitra | 100.0% | 59 | min `2` · max `94` |
    | Ürt·Zelmira | 100.0% | 11 | min `1` · max `13` |
    | Ürt·Brango | 100.0% | 50 | min `1` · max `129` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 85.4% | 4411 | min `3` · max `80110` |
    | Rest·Altın | 100.0% | 4595 | min `186385` · max `225605` |
    | Rest·V2 | 100.0% | 4373 | min `206802` · max `227995` |
    | Topt·V8 | 0.1% | 2 | min `2479` · max `8700` |
    | eTic·Adım | 0.6% | 8 | min `452` · max `20264` |
    | eTic·DBMob | 1.6% | 2 | min `8145` · max `25968` |
    | Ürt·Elitra | 5.4% | 213 | min `13` · max `4300` |
    | Ürt·Zelmira | 57.0% | 179 | min `5` · max `4774` |
    | Ürt·Brango | 16.9% | 852 | min `2` · max `6374` |

??? abstract "KasaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.7% | 2 | min `1` · max `4` |
    | Topt·V8 | 0.1% | 1 | min `3` · max `3` |
    | eTic·Adım | 1.7% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 1.9% | 3 | min `1` · max `4` |
    | Ürt·Brango | 1.1% | 3 | min `1` · max `3` |

??? abstract "KarsiBankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 2 | min `2` · max `3` |
    | Ürt·Elitra | 43.5% | 46 | min `2` · max `94` |
    | Ürt·Brango | 23.2% | 48 | min `1` · max `129` |

??? abstract "KarsiBankaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.1% | 2 | min `4` · max `5` |
    | Ürt·Elitra | 43.5% | 1714 | min `179` · max `4014` |
    | Ürt·Brango | 23.2% | 1168 | min `35` · max `5101` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.2% | 2745 | min `36` · max `833541` |
    | Rest·Altın | 100.0% | 2 | min `1` · max `84` |
    | Sip·V1 | 100.0% | 6 | min `6` · max `4376` |
    | Rest·V2 | 100.0% | 1 | min `20` · max `20` |
    | Topt·V8 | 99.5% | 237 | min `1` · max `14856` |
    | eTic·Adım | 98.1% | 219 | min `7` · max `5104` |
    | eTic·DBMob | 94.4% | 7 | min `295` · max `66637` |
    | Ürt·Elitra | 45.2% | 253 | min `1` · max `13883` |
    | Ürt·Zelmira | 96.5% | 70 | min `1` · max `3676` |
    | Ürt·Brango | 73.1% | 292 | min `535` · max `3894` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 74.9% | 8 | min `8` · max `4061` |
    | Rest·Altın | 95.5% | 10 | min `1` · max `16` |
    | Sip·V1 | 100.0% | 2 | min `2` · max `17` |
    | Rest·V2 | 99.5% | 2 | min `4` · max `5` |
    | Topt·V8 | 7.7% | 2 | min `1` · max `2` |
    | eTic·Adım | 0.3% | 1 | min `-1` · max `-1` |
    | eTic·DBMob | 0.8% | 1 | min `5` · max `5` |
    | Ürt·Elitra | 0.9% | 4 | min `1` · max `4` |
    | Ürt·Brango | 0.0% | 1 | min `7` · max `7` |

??? abstract "KasaIslem_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.7% | 204 | min `12` · max `6695` |
    | Topt·V8 | 0.1% | 1 | min `31` · max `31` |
    | eTic·Adım | 1.7% | 25 | min `18` · max `722` |
    | Ürt·Elitra | 1.9% | 74 | min `65` · max `1107` |
    | Ürt·Brango | 1.1% | 53 | min `4` · max `1767` |

??? abstract "BANKAHESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 15 | `00***` (4632); `61***` (206); `1***` (113); `4***` (12); `12***` (9); `26***` (7); `2***` (5); `BN***` (5) |
    | Rest·Altın | 100.0% | 3 | `01***` (4602); `03***` (304); `02***` (94) |
    | Sip·V1 | 100.0% | 2 | `50***` (39); `51***` (1) |
    | Rest·V2 | 100.0% | 2 | `02***` (4994); `0***` (6) |
    | Topt·V8 | 99.5% | 8 | `[12 haneli numara]` (1084); `[8 haneli numara]` (272); `[15 haneli numara]` (145); `[17 haneli numara]` (1); `KU***` (1) |
    | eTic·Adım | 100.0% | 11 | `02***` (1029); `01***` (332); `10***` (56); `03***` (13); `09***` (10); `07***` (7); `04***` (3); `74***` (1) |
    | eTic·DBMob | 94.4% | 4 | `5***` (112); `7***` (3); `4***` (2); `10***` (1) |
    | Ürt·Elitra | 98.8% | 51 | `4-***` (1223); `1-***` (1079); `5-***` (687); `6-***` (683); `2-***` (170); `7-***` (48); `3-***` (2); `[6 haneli numara]` (1) |
    | Ürt·Zelmira | 96.5% | 6 | `10***` (288); `20***` (15) |
    | Ürt·Brango | 100.0% | 50 | `10***` (5000) |

??? abstract "BANKAHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 15 | `PA*** ME***` (2611); `PA*** YA***` (2021); `İŞ*** BA*** TL***` (206); `Ga*** Ba*** PO***` (113); `İş*** Ba*** PO***` (12); `Zİ*** BA***` (9); `Ak*** PO***` (5); `QN*** PO***` (5) |
    | Rest·Altın | 100.0% | 3 | `KR*** KA***` (4602); `YE*** KA***` (304); `SE*** PO***` (94) |
    | Sip·V1 | 100.0% | 2 | `Fİ*** PO*** HE***` (39); `VA*** TL***` (1) |
    | Rest·V2 | 100.0% | 2 | `SE*** PO***` (4994); `KR*** KA***` (6) |
    | Topt·V8 | 99.5% | 7 | `Zİ*** VA***` (1082); `TL***` (249); `KU***` (141); `HA*** TL***` (22); `GA*** BA***` (5); `el*** ta***` (3); `EU***` (1) |
    | eTic·Adım | 100.0% | 12 | `İŞ*** BA***` (668); `İŞ*** BA*** HE***` (363); `İŞ*** BA*** OS*** ŞU***` (263); `İŞ*** BA*** 63***` (68); `Fİ*** 10***` (45); `OS***` (14); `İŞ*** BA*** KR*** KA***` (10); `Fİ*** 10*** KR*** KA***` (7) |
    | eTic·DBMob | 94.4% | 3 | `GA*** BA***` (113); `Nİ*** ÖZ***` (3); `Zİ*** BA*** PO***` (2) |
    | Ürt·Elitra | 98.8% | 34 | `MU*** ÇA*** TL*** RE***` (1222); `MU*** ÇA*** TL*** (M***` (948); `MU*** ÇA*** TL***` (407); `EL*** TL***` (266); `EL*** BA*** BA*** -***` (182); `Zİ*** G.***` (164); `EL*** US***` (143); `MU*** ÇA*** PR*** KA***` (103) |
    | Ürt·Zelmira | 96.5% | 6 | `GA*** BA*** KR*** KA***` (174); `KU*** TL*** HE***` (94); `KU*** EU*** HE***` (15); `DO*** HE***` (12); `GA*** TL*** HE***` (6); `SÜ*** SA*** ŞA*** HE***` (2) |
    | Ürt·Brango | 100.0% | 37 | `TL*** HE***` (2734); `MU*** TA*** ŞA*** TL***` (810); `SE*** AK*** ŞA*** TL***` (726); `US*** HE***` (230); `KR*** KA*** HE***` (216); `EU*** HE***` (80); `İŞ*** TL*** HE***` (12); `YA*** NO*** PR*** /***` (11) |

??? abstract "CARIHESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.2% | 2746 | `PR***` (2814); `AS***` (1202); `PM***` (543); `C0***` (152); `CR***` (46); `P0***` (9); `TR***` (5); `we***` (4) |
    | Rest·Altın | 100.0% | 2 | `00***` (4998); `PR***` (2) |
    | Sip·V1 | 100.0% | 6 | `12***` (39); `32***` (1) |
    | Rest·V2 | 100.0% | 1 | `00***` (5000) |
    | Topt·V8 | 99.5% | 237 | `31***` (348); `35***` (72); `75***` (66); `32***` (63); `60***` (61); `78***` (59); `77***` (53); `81***` (44) |
    | eTic·Adım | 98.3% | 221 | `33***` (543); `12***` (503); `10***` (264); `TR***` (59); `32***` (54); `70***` (1); `77***` (1); `02***` (1) |
    | eTic·DBMob | 94.4% | 7 | `32***` (105); `79***` (8); `TR***` (2); `30***` (1); `00***` (1); `N0***` (1) |
    | Ürt·Elitra | 88.7% | 299 | `C-***` (793); `6-***` (633); `1-***` (512); `32***` (337); `PC***` (333); `5-***` (307); `12***` (200); `4-***` (176) |
    | Ürt·Zelmira | 96.5% | 70 | `32***` (239); `12***` (53); `77***` (11) |
    | Ürt·Brango | 96.3% | 340 | `33***` (1608); `10***` (1168); `13***` (853); `12***` (784); `32***` (429) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.0% | 3 | `Pos Kart Tahsil` (4769); `Gelen Havale` (26); `Pos Kart Odeme` (1) |
    | Rest·Altın | 100.0% | 2 | `Pos Kart Tahsil` (4997); `Gelen Havale` (3) |
    | Sip·V1 | 100.0% | 4 | `Pos Kart Tahsil` (14); `Gelen Havale` (9); `Pos Kart Ödeme` (9); `Gönderilen Havale` (8) |
    | Rest·V2 | 100.0% | 1 | `Pos Kart Tahsil` (5000) |
    | Topt·V8 | 99.4% | 4 | `Pos Kart Tahsil` (558); `Gelen Havale` (469); `Gönderilen Havale` (454); `Pos Kart Ödeme` (20) |
    | eTic·Adım | 97.7% | 6 | `Gönderilen Havale` (845); `Gelen Havale` (519); `Pos Kart Tahsil` (38); `Pos Kart Ödeme` (15); `BN_VirmanBorc` (1); `Banka Virman Alacak` (1) |
    | eTic·DBMob | 92.8% | 1 | `Gelen Havale` (116) |
    | Ürt·Elitra | 71.3% | 6 | `BN_VirmanBorc` (857); `Banka Virman Alacak` (810); `Gönderilen Havale` (556); `Banka İşlemi` (302); `Gelen Havale` (284); `Açılış Kartı` (1) |
    | Ürt·Zelmira | 39.5% | 2 | `Gönderilen Havale` (70); `Gelen Havale` (54) |
    | Ürt·Brango | 56.9% | 6 | `Gönderilen Havale` (1434); `BN_VirmanBorc` (584); `Banka Virman Alacak` (395); `Gelen Havale` (374); `Banka İşlemi` (43); `Açılış Kartı` (2) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 91 | min `2026-01-01T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 100.0% | 68 | min `2026-08-02T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 100.0% | 4 | min `2026-10-20T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 100.0% | 51 | min `2025-12-12T00:00:00` · max `2026-06-01T00:00:00` |
    | Topt·V8 | 100.0% | 299 | min `2024-01-02T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 100.0% | 215 | min `2026-01-02T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 35 | min `2026-01-01T00:00:00` · max `2026-10-28T00:00:00` |
    | Ürt·Elitra | 100.0% | 287 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 171 | min `2026-01-01T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Brango | 100.0% | 298 | min `2026-01-01T00:00:00` · max `2026-11-13T00:00:00` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 1230 | min `08:46:52` · max `23:31:04` |
    | Rest·Altın | 100.0% | 886 | min `05:42:00` · max `22:09:00` |
    | Sip·V1 | 100.0% | 34 | min `14:01:00` · max `17:46:00` |
    | Rest·V2 | 100.0% | 4061 | min `00:00:05` · max `23:59:32` |
    | Topt·V8 | 99.5% | 1464 | min `08:12:11` · max `19:33:14` |
    | eTic·Adım | 100.0% | 1334 | min `07:34:04` · max `19:11:41` |
    | eTic·DBMob | 94.4% | 118 | min `09:03:07` · max `19:15:30` |
    | Ürt·Elitra | 96.2% | 2207 | min `07:24:42` · max `18:22:20` |
    | Ürt·Zelmira | 96.5% | 296 | min `07:28:14` · max `17:28:28` |
    | Ürt·Brango | 72.2% | 3045 | min `08:11:28` · max `18:00:36` |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 85.3% | 4382 | `[16 hane]` (2324); `CNB[13 hane]` (1805); `RMF[13 hane]` (76); `TS[14 hane]` (17); `YF[14 hane]` (5); `214` (5); `153` (4); `109` (3) |
    | Rest·Altın | 100.0% | 4145 | `MN[14 hane]` (3389); `32` (33); `31` (24); `26` (24); `44` (19); `37` (19); `28` (18); `34` (18) |
    | Rest·V2 | 100.0% | 195 | `41` (91); `42` (65); `10` (64); `15` (64); `32` (62); `11` (62); `38` (60); `7` (59) |
    | Topt·V8 | 0.1% | 1 | `16` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 86.7% | 226 | `[10 haneli numara] nolu fatura kapatma işlemi` (2324); `CNB[7 hane] nolu fatura kapatma işlemi` (1805); `YF[14 hane] nolu fatura kapatma işlemi` (89); `TS[14 hane] nolu fatura kapatma işlemi` (87); `RMF[7 hane] nolu fatura kapatma işlemi` (76); `[16 hane] nolu fatura kapatma işlemi` (38); `TS[8 hane] nolu fatura kapatma işlemi` (17); `FT KESİLDİ` (9) |
    | Rest·Altın | 100.0% | 576 | `MN[8 hane] nolu fatura kapatma işlemi` (3389); `FTS000000/ nolu fatura kapatma işlemi` (606); `[16 hane] nolu fatura kapatma işlemi` (82); `FTS000000/012052 nolu fatura kapatma işlemi` (10); `FTS000000/012816 nolu fatura kapatma işlemi` (8); `ALF[7 hane] nolu fatura kapatma işlemi` (8); `FTS000000/010391 nolu fatura kapatma işlemi` (8); `FTS000000/007836 nolu fatura kapatma işlemi` (7) |
    | Sip·V1 | 80.0% | 22 | `WEB TEST - silinebilir` (6); `mobill` (4); `erp testt` (2); `erp testtt` (2); `WEB TEST - silinebilir (cift tik)` (1); `WEB TEST - silinebilir (1.250,75)` (1); `WEB TEST - silinebilir (nokta 1250.75)` (1); `WEB TEST - silinebilir (virgul 150,50)` (1) |
    | Rest·V2 | 100.0% | 4017 | `FTS000000/014059 nolu fatura kapatma işlemi` (41); `FTS000000/012671 nolu fatura kapatma işlemi` (16); `FTS000000/010870 nolu fatura kapatma işlemi` (9); `FTS000000/013869 nolu fatura kapatma işlemi` (8); `FTS000000/012751 nolu fatura kapatma işlemi` (8); `FTS000000/012620 nolu fatura kapatma işlemi` (8); `FTS000000/011327 nolu fatura kapatma işlemi` (8); `FTS000000/014120 nolu fatura kapatma işlemi` (7) |
    | Topt·V8 | 38.2% | 147 | `ZİRAAT POS` (104); `HALKBANK POS` (76); `KUVEYTTURK` (49); `ziraat pos` (38); `halkbank pos` (34); `kuveytturk` (33); `ziraat post` (15); `KUVEYT POS` (13) |
    | eTic·Adım | 99.3% | 519 | `İŞ BANKASINA GELEN HAVALE` (282); `K.KART  ÖDEMESİ BANKA` (105); `İŞ BANKAISNA GELEN HAVALE` (61); `K.KART ÖDEMESİ BANKA` (40); `K.KART  ÖDEMESİ` (32); `BANKA  AVANS` (27); `GELEN HAVALE` (26); `EKİM AYI BANKA MAAŞ` (22) |
    | eTic·DBMob | 1.6% | 2 | `OZK[13 hane] nolu fatura kapatma işlemi` (2) |
    | Ürt·Elitra | 20.3% | 445 | `kk` (191); `KK` (80); `döviz dönüşüm desteği` (11); `kredi tahsis masrafı` (8); `EOM[13 hane] nolu fatura kapatma işlemi` (7); `kdv` (7); `sgk` (7); `DÖVİZ DÖNÜŞÜM DESTEĞİ` (5) |
    | Ürt·Zelmira | 63.7% | 195 | `2H[14 hane] nolu fatura kapatma işlemi` (34); `EAE[13 hane] nolu fatura kapatma işlemi` (20); `BG[14 hane] nolu fatura kapatma işlemi` (18); `KGF[13 hane] nolu fatura kapatma işlemi` (13); `ERO[13 hane] nolu fatura kapatma işlemi` (10); `BJM[13 hane] nolu fatura kapatma işlemi` (10); `A[15 hane] nolu fatura kapatma işlemi` (10); `P[15 hane] nolu fatura kapatma işlemi` (10) |
    | Ürt·Brango | 99.3% | 1752 | `HESAPLAR ARASI VİRMAN` (761); `GÖNDERİLEN HAVALE` (369); `GELEN HAVALE` (237); `SEMA HANIMA GÖNDERİLEN` (158); `LEASING ÖDEMESİ` (78); `GÖNDERİLEN ŞUBAT AYI BANKA MAAŞ` (55); `GÖNDERİLEN EKİM AYI MAAŞ` (53); `GÖNDERİLEN ARALIK AYI BANKA MAAŞ` (52) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 3310 | `500` (81); `779.99` (58); `1000` (55); `1559.98` (50); `899` (40); `969.99` (37); `859.99` (36); `2000` (31) |
    | Rest·Altın | 100.0% | 700 | `320` (122); `190` (102); `260` (76); `740` (67); `350` (59); `1480` (58); `215` (53); `650` (52) |
    | Sip·V1 | 57.5% | 12 | `20` (6); `100` (3); `40` (3); `150.5` (2); `1` (2); `1250.75` (1); `10` (1); `13` (1) |
    | Rest·V2 | 100.0% | 810 | `725` (89); `1475` (84); `750` (83); `1450` (83); `700` (81); `1400` (78); `1500` (77); `1550` (75) |
    | Topt·V8 | 68.5% | 708 | `10000` (33); `20000` (29); `50000` (27); `15000` (24); `30000` (19); `40000` (14); `100000` (14); `25000` (14) |
    | eTic·Adım | 38.6% | 525 | `20000` (8); `4800` (6); `1153.2` (4); `1800` (3); `2400` (3); `3600` (3); `50000` (2); `2880` (2) |
    | eTic·DBMob | 96.8% | 120 | `31000` (2); `27200` (1); `27500` (1); `33000` (1); `21200` (1); `44601` (1); `30500` (1); `77018` (1) |
    | Ürt·Elitra | 31.7% | 921 | `100000` (19); `10000` (15); `200000` (13); `500000` (11); `80000` (11); `5000` (11); `50000` (10); `150000` (9) |
    | Ürt·Zelmira | 19.4% | 52 | `15000` (3); `30000` (2); `8000` (2); `10000` (2); `50000` (2); `17000` (2); `14000` (2); `5400` (2) |
    | Ürt·Brango | 28.4% | 560 | `100000` (122); `50000` (74); `200000` (49); `500000` (42); `300000` (41); `150000` (29); `250000` (29); `30000` (25) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.4% | 10 | `620` (1); `299.99` (1); `1550` (1); `200` (1); `600` (1); `843.25` (1); `800.01` (1); `1612` (1) |
    | Sip·V1 | 42.5% | 9 | `1250.75` (3); `50` (3); `30` (3); `10` (3); `40` (1); `14` (1); `12` (1); `111` (1) |
    | Topt·V8 | 31.5% | 175 | `11600` (69); `23780` (28); `12180` (21); `25520` (20); `20000` (17); `10440` (13); `2400` (11); `1800` (10) |
    | eTic·Adım | 61.4% | 411 | `5000` (160); `23075.5` (39); `1000` (28); `2000` (20); `4000` (20); `100000` (18); `3000` (16); `200000` (13) |
    | eTic·DBMob | 3.2% | 4 | `170524.64` (1); `105389.64` (1); `68000` (1); `60568` (1) |
    | Ürt·Elitra | 68.2% | 1366 | `30000` (138); `10000` (68); `15000` (58); `20000` (56); `5000` (46); `1000` (44); `25000` (38); `35000` (36) |
    | Ürt·Zelmira | 80.6% | 199 | `5000` (9); `1663.2` (8); `83` (6); `20000` (6); `2000` (5); `50000` (5); `30000` (5); `3000` (4) |
    | Ürt·Brango | 71.6% | 1393 | `5000` (106); `28250` (103); `10000` (98); `13000` (91); `15000` (82); `50000` (77); `100000` (70); `28815` (68) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 3310 | `500` (81); `779.99` (58); `1000` (55); `1559.98` (50); `899` (40); `969.99` (37); `859.99` (36); `2000` (31) |
    | Rest·Altın | 100.0% | 700 | `320` (122); `190` (102); `260` (76); `740` (67); `350` (59); `1480` (58); `215` (53); `650` (52) |
    | Sip·V1 | 57.5% | 12 | `20` (6); `100` (3); `40` (3); `150.5` (2); `1` (2); `1250.75` (1); `10` (1); `13` (1) |
    | Rest·V2 | 100.0% | 810 | `725` (89); `1475` (84); `750` (83); `1450` (83); `700` (81); `1400` (78); `1500` (77); `1550` (75) |
    | Topt·V8 | 68.5% | 708 | `10000` (33); `20000` (29); `50000` (27); `15000` (24); `30000` (19); `40000` (14); `100000` (14); `25000` (14) |
    | eTic·Adım | 38.6% | 525 | `20000` (8); `4800` (6); `1153.2` (4); `1800` (3); `2400` (3); `3600` (3); `50000` (2); `2880` (2) |
    | eTic·DBMob | 96.8% | 120 | `31000` (2); `27200` (1); `27500` (1); `33000` (1); `21200` (1); `44601` (1); `30500` (1); `77018` (1) |
    | Ürt·Elitra | 31.7% | 946 | `100000` (19); `10000` (15); `200000` (13); `500000` (11); `80000` (11); `50000` (10); `150000` (9); `30000` (8) |
    | Ürt·Zelmira | 19.4% | 57 | `8000` (2); `50000` (2); `5400` (2); `15000` (2); `3350` (1); `24000` (1); `299088` (1); `345800` (1) |
    | Ürt·Brango | 28.4% | 711 | `100000` (121); `50000` (71); `200000` (49); `500000` (40); `300000` (40); `250000` (29); `150000` (28); `30000` (25) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.4% | 10 | `620` (1); `299.99` (1); `1550` (1); `200` (1); `600` (1); `843.25` (1); `800.01` (1); `1612` (1) |
    | Sip·V1 | 42.5% | 9 | `1250.75` (3); `50` (3); `30` (3); `10` (3); `40` (1); `14` (1); `12` (1); `111` (1) |
    | Topt·V8 | 31.5% | 175 | `11600` (69); `23780` (28); `12180` (21); `25520` (20); `20000` (17); `10440` (13); `2400` (11); `1800` (10) |
    | eTic·Adım | 61.4% | 411 | `5000` (160); `23075.5` (39); `1000` (28); `2000` (20); `4000` (20); `100000` (18); `3000` (16); `200000` (13) |
    | eTic·DBMob | 3.2% | 4 | `170524.64` (1); `105389.64` (1); `68000` (1); `60568` (1) |
    | Ürt·Elitra | 68.2% | 1406 | `30000` (138); `10000` (68); `15000` (57); `20000` (56); `5000` (42); `1000` (41); `25000` (38); `35000` (36) |
    | Ürt·Zelmira | 80.6% | 199 | `5000` (9); `1663.2` (8); `83` (6); `20000` (6); `2000` (5); `50000` (5); `30000` (5); `3000` (4) |
    | Ürt·Brango | 71.0% | 1539 | `5000` (106); `28250` (103); `10000` (97); `13000` (91); `15000` (80); `50000` (75); `100000` (68); `28815` (68) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.5% | 3310 | `500` (81); `779.99` (58); `1000` (55); `1559.98` (50); `899` (40); `969.99` (37); `859.99` (36); `2000` (31) |
    | Rest·Altın | 100.0% | 700 | `320` (122); `190` (102); `260` (76); `740` (67); `350` (59); `1480` (58); `215` (53); `650` (52) |
    | Sip·V1 | 57.5% | 12 | `20` (6); `100` (3); `40` (3); `150.5` (2); `1` (2); `1250.75` (1); `10` (1); `13` (1) |
    | Rest·V2 | 100.0% | 810 | `725` (89); `1475` (84); `750` (83); `1450` (83); `700` (81); `1400` (78); `1500` (77); `1550` (75) |
    | Topt·V8 | 68.1% | 702 | `10000` (33); `20000` (29); `50000` (27); `15000` (24); `30000` (19); `40000` (14); `100000` (14); `25000` (14) |
    | eTic·Adım | 38.6% | 525 | `20000` (8); `4800` (6); `1153.2` (4); `1800` (3); `2400` (3); `3600` (3); `50000` (2); `2880` (2) |
    | eTic·DBMob | 94.4% | 117 | `31000` (2); `27200` (1); `27500` (1); `33000` (1); `21200` (1); `44601` (1); `30500` (1); `77018` (1) |
    | Ürt·Elitra | 30.8% | 898 | `100000` (17); `10000` (15); `5000` (12); `80000` (11); `200000` (10); `500000` (10); `50000` (10); `3000` (9) |
    | Ürt·Zelmira | 17.8% | 47 | `15000` (3); `30000` (2); `8000` (2); `10000` (2); `50000` (2); `17000` (2); `14000` (2); `5400` (2) |
    | Ürt·Brango | 28.4% | 599 | `100000` (122); `50000` (72); `200000` (49); `500000` (41); `300000` (40); `250000` (29); `150000` (28); `30000` (25) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.3% | 10 | `620` (1); `299.99` (1); `1550` (1); `200` (1); `600` (1); `843.25` (1); `800.01` (1); `1612` (1) |
    | Sip·V1 | 42.5% | 9 | `1250.75` (3); `50` (3); `30` (3); `10` (3); `40` (1); `14` (1); `12` (1); `111` (1) |
    | Topt·V8 | 31.5% | 174 | `11600` (69); `23780` (28); `12180` (21); `25520` (20); `20000` (17); `10440` (13); `2400` (11); `1800` (10) |
    | eTic·Adım | 61.4% | 411 | `5000` (160); `23075.5` (39); `1000` (28); `2000` (20); `4000` (20); `100000` (18); `3000` (16); `200000` (13) |
    | Ürt·Elitra | 68.0% | 1396 | `30000` (138); `10000` (68); `15000` (57); `20000` (56); `5000` (43); `1000` (41); `25000` (38); `35000` (36) |
    | Ürt·Zelmira | 78.7% | 193 | `5000` (9); `1663.2` (8); `83` (6); `20000` (6); `2000` (5); `50000` (5); `30000` (5); `3000` (4) |
    | Ürt·Brango | 71.0% | 1413 | `5000` (106); `28250` (103); `10000` (98); `13000` (91); `15000` (81); `50000` (76); `100000` (69); `28815` (68) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (40) |
    | Rest·V2 | 100.0% | 1 | `TL` (5000) |
    | Topt·V8 | 100.0% | 4 | `TL` (1506); `€` (2); `£` (1); `$` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (1452) |
    | eTic·DBMob | 100.0% | 1 | `TL` (125) |
    | Ürt·Elitra | 100.0% | 4 | `TL` (3647); `$` (221); `€` (69); `SF` (2) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (284); `€` (16); `$` (14) |
    | Ürt·Brango | 100.0% | 3 | `TL` (4530); `$` (362); `€` (108) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.3% | 1 | `1` (4) |
    | Ürt·Elitra | 7.2% | 170 | `44.5959` (11); `46.9966` (9); `45.6353` (8); `48.5178` (6); `47.4305` (6); `46.6586` (6); `45.3946` (6); `45.0661` (6) |
    | Ürt·Zelmira | 7.3% | 19 | `44` (3); `50` (2); `43` (2); `55.55` (1); `56.28` (1); `48.1` (1); `56` (1); `47.9504` (1) |
    | Ürt·Brango | 9.6% | 197 | `44.5107` (12); `49.0582` (11); `48.3195` (11); `46.7178` (11); `45.97` (9); `49.654` (8); `47.555` (8); `46.132` (7) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.3% | 1 | `1` (4) |
    | Ürt·Elitra | 8.1% | 203 | `46.9966` (10); `44.5959` (10); `45.6353` (8); `47.4305` (6); `46.6586` (6); `45.3946` (6); `43.6487` (6); `44.4761` (5) |
    | Ürt·Zelmira | 8.9% | 24 | `44` (3); `50` (2); `43` (2); `49.6` (1); `45.5` (1); `43.1` (1); `55.55` (1); `56.28` (1) |
    | Ürt·Brango | 6.9% | 150 | `49.0582` (10); `46.7178` (10); `44.5107` (9); `49.654` (8); `48.3195` (8); `48.8549` (6); `48.0788` (6); `47.555` (6) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.2% | 1 | `TL` (4796) |
    | Rest·Altın | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (40) |
    | Rest·V2 | 100.0% | 1 | `TL` (5000) |
    | Topt·V8 | 99.5% | 1 | `TL` (1502) |
    | eTic·Adım | 98.3% | 1 | `TL` (1427) |
    | eTic·DBMob | 94.4% | 1 | `TL` (118) |
    | Ürt·Elitra | 88.7% | 3 | `TL` (3240); `$` (169); `€` (86) |
    | Ürt·Zelmira | 96.5% | 3 | `TL` (275); `€` (15); `$` (13) |
    | Ürt·Brango | 96.3% | 3 | `TL` (4521); `$` (240); `€` (81) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4801 | `[16 hane]` (2499); `CNB[13 hane]` (1934); `RMF[13 hane]` (84); `TS[14 hane]` (24); `YF[14 hane]` (5); `FTS000002/00994` (2); `FTS000002/00992` (2); `FTS000002/00990` (2) |
    | Rest·Altın | 100.0% | 4901 | `MN[14 hane]` (3945); `[16 hane]` (64); `ALF[13 hane]` (11); `FTS000000/013114` (2); `FTS000000/012990` (2); `FTS000000/012873` (2); `FTS000000/012827` (2); `FTS000000/010799` (2) |
    | Sip·V1 | 100.0% | 12 | `00001` (12); `FİS[7 hane]/00005` (4); `FİS[7 hane]/00004` (4); `FİS[7 hane]/00003` (4); `FİS[7 hane]/00002` (4); `FİS[7 hane]/00001` (4); `FİS[7 hane]/00007` (2); `FİS[7 hane]/00006` (2) |
    | Rest·V2 | 100.0% | 4698 | `FTS000000/015041` (2); `FTS000000/014999` (2); `FTS000000/014989` (2); `FTS000000/014986` (2); `FTS000000/014980` (2); `FTS000000/014974` (2); `FTS000000/014961` (2); `FTS000000/014955` (2) |
    | Topt·V8 | 100.0% | 570 | `00002` (5); `00020` (4); `00019` (4); `00018` (4); `00017` (4); `00015` (4); `00014` (4); `00013` (4) |
    | eTic·Adım | 100.0% | 847 | `FİS[7 hane]/00001` (8); `FİS[7 hane]/00002` (6); `FİS[7 hane]/00022` (5); `FİS[7 hane]/00021` (5); `FİS[7 hane]/00020` (5); `FİS[7 hane]/00019` (5); `FİS[7 hane]/00018` (5); `FİS[7 hane]/00017` (5) |
    | eTic·DBMob | 100.0% | 123 | `FİS[7 hane]/00002` (2); `FİS[7 hane]/00001` (2); `FİS[7 hane]/00114` (1); `FİS[7 hane]/00113` (1); `FİS[7 hane]/00112` (1); `FİS[7 hane]/00111` (1); `FİS[7 hane]/00110` (1); `FİS[7 hane]/00109` (1) |
    | Ürt·Elitra | 80.9% | 1277 | `ELT-013-00/02084` (41); `ELT-013-00/00411` (41); `ELT-013-00/00364` (41); `ELT-013-00/00088` (41); `ELT-013-00/00010` (40); `ELT-013-00/00180` (39); `ELT-013-00/00505` (39); `ELT-013-00/00293` (38) |
    | Ürt·Zelmira | 100.0% | 184 | `00001` (4); `00055` (3); `00054` (3); `00053` (3); `00052` (3); `00051` (3); `00050` (3); `00049` (3) |
    | Ürt·Brango | 89.0% | 2952 | `FİS[7 hane]/00010` (9); `FİS[7 hane]/00030` (8); `FİS[7 hane]/00014` (8); `FİS[7 hane]/00032` (7); `FİS[7 hane]/00026` (7); `FİS[7 hane]/00024` (7); `FİS[7 hane]/00012` (7); `FİS[7 hane]/00006` (7) |

??? abstract "CARIHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.2% | 2736 | `ME*** NA*** SA***` (541); `YA*** PE*** NA*** SA***` (152); `me*** ka***` (19); `Di*** Na*** Kı***` (16); `ED*** NU*** MU***` (14); `ha*** dü*** gü***` (13); `ha*** ka***` (12); `Mu*** KA***` (12) |
    | Rest·Altın | 100.0% | 2 | `PE*** SA***` (4998); `Ac*** Op***` (2) |
    | Sip·V1 | 100.0% | 6 | `Zİ*** EV*** GE***` (35); `4*** KA*** YA*** GR***` (1); `YI*** Tİ*** YI***` (1); `KI*** MO*** -*** AD***` (1); `AB*** LO***` (1); `BA*** GI***` (1) |
    | Rest·V2 | 100.0% | 1 | `PE***` (5000) |
    | Topt·V8 | 99.5% | 236 | `ŞE*** AR*** NA***` (322); `KA*** MO*** MA*** VE***` (64); `TÜ*** DI*** Tİ*** Lİ***` (53); `MC*** KA*** KA*** SA***` (46); `RO*** ME*** AH*** MO***` (43); `TÜ*** MA*** MO*** İN***` (36); `ŞE*** KU*** AM*** SA***` (31); `BO*** PL*** VE*** İH***` (26) |
    | eTic·Adım | 98.3% | 221 | `DS*** GR*** DA*** VE***` (59); `AH*** KA***` (52); `MA*** İŞ*** BA***` (47); `MA*** ME*** Çİ*** 63***` (39); `TR***` (35); `MA*** MU*** Çİ*** 23***` (34); `Çİ*** SE*** İN*** Hİ***` (30); `HÜ*** SA***` (30) |
    | eTic·DBMob | 94.4% | 7 | `DS*** GR*** DA*** SA***` (69); `D-*** EL*** Hİ*** VE***` (36); `TO*** DA*** EL*** HI***` (8); `TR***` (2); `Hİ*** DT*** SA*** Tİ***` (1); `HA*** A.***` (1); `N1***` (1) |
    | Ürt·Elitra | 88.7% | 284 | `MU*** ÇA*** TL*** RE***` (870); `EL*** TL***` (167); `MU*** ÇA*** TL***` (166); `MU*** ÇA***` (141); `MU*** ÇA*** TL*** (M***` (102); `EL*** US***` (88); `MA*** GE*** Gİ***` (79); `MA*** PA***` (66) |
    | Ürt·Zelmira | 96.5% | 70 | `ME*** GR*** MA*** LT***` (34); `MU*** SA***` (26); `BA*** KU*** TE*** ÇÖ***` (20); `BO*** GR*** MA*** PA***` (18); `Bİ*** GI*** TA*** OR***` (13); `BA*** SH*** CH***` (11); `ER*** AM*** MA*** VE***` (10); `PO*** KA*** VE*** LO***` (10) |
    | Ürt·Brango | 96.3% | 328 | `MU*** SA***` (853); `TL*** HE***` (470); `MU*** TA***` (442); `TA*** AH*** NA***` (181); `MU*** TA*** ŞA*** TL***` (154); `US*** HE***` (133); `SE*** AK*** ŞA*** TL***` (118); `GE*** AL*** /*** OR***` (100) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `BN_PosKartTahsil` (4769); `BN_KasadanYatan` (195); `BN_GelenHavale` (26); `BN_KasayaAktarilan` (9); `BN_PosKartOdeme` (1) |
    | Rest·Altın | 100.0% | 2 | `BN_PosKartTahsil` (4997); `BN_GelenHavale` (3) |
    | Sip·V1 | 100.0% | 4 | `BN_GelenHavale` (11); `BN_PosKartOdeme` (11); `BN_PosKartTahsil` (10); `BN_GonderilenHavale` (8) |
    | Rest·V2 | 100.0% | 1 | `BN_PosKartTahsil` (5000) |
    | Topt·V8 | 100.0% | 6 | `BN_PosKartTahsil` (558); `BN_GelenHavale` (470); `BN_GonderilenHavale` (454); `BN_PosKartOdeme` (20); `BN_AcilisKarti` (7); `BN_KasayaAktarilan` (1) |
    | eTic·Adım | 100.0% | 8 | `BN_GonderilenHavale` (845); `BN_GelenHavale` (520); `BN_PosKartTahsil` (38); `BN_KasayaAktarilan` (23); `BN_PosKartOdeme` (22); `BN_KasadanYatan` (2); `BN_VirmanBorc` (1); `BN_VirmanAlacak` (1) |
    | eTic·DBMob | 100.0% | 3 | `BN_GelenHavale` (116); `BN_AcilisKarti` (7); `BN_PosKartTahsil` (2) |
    | Ürt·Elitra | 100.0% | 11 | `BN_GonderilenHavale` (1497); `BN_VirmanBorc` (857); `BN_VirmanAlacak` (857); `BN_BankaIslemi` (306); `BN_GelenHavale` (284); `BN_KasayaAktarilan` (58); `BN_AcilisKarti` (47); `BN_KasadanYatan` (16) |
    | Ürt·Zelmira | 100.0% | 5 | `BN_PosKartOdeme` (173); `BN_GonderilenHavale` (74); `BN_GelenHavale` (55); `BN_AcilisKarti` (11); `BN_PosKartTahsil` (1) |
    | Ürt·Brango | 100.0% | 10 | `BN_GonderilenHavale` (2912); `BN_GelenHavale` (762); `BN_VirmanBorc` (584); `BN_VirmanAlacak` (584); `BN_BankaIslemi` (50); `BN_CekOdemeBanka` (31); `BN_KasayaAktarilan` (28); `BN_KasadanYatan` (25) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 4 | `2026_10` (1871); `2026_09` (1593); `2026_11` (1079); `2026_08` (457) |
    | Rest·Altın | 100.0% | 3 | `2026_10` (2326); `2026_09` (1812); `2026_11` (862) |
    | Sip·V1 | 100.0% | 2 | `2026_11` (32); `2026_10` (8) |
    | Rest·V2 | 100.0% | 3 | `2026_05` (3187); `2026_04` (1806); `2026_06` (7) |
    | Topt·V8 | 99.5% | 13 | `2024_12` (165); `2024_08` (144); `2024_05` (140); `2024_10` (134); `2024_01` (128); `2024_11` (125); `2024_09` (125); `2024_03` (125) |
    | eTic·Adım | 100.0% | 11 | `2026_07` (157); `2026_08` (154); `2026_01` (152); `2026_06` (152); `2026_03` (144); `2026_04` (136); `2026_05` (129); `2026_10` (127) |
    | eTic·DBMob | 94.4% | 10 | `2026_10` (17); `2026_04` (17); `2026_06` (13); `2026_01` (13); `2026_03` (12); `2026_08` (11); `2026_02` (10); `2026_05` (9) |
    | Ürt·Elitra | 98.6% | 11 | `2026_10` (454); `2026_09` (444); `2026_03` (414); `2026_05` (412); `2026_06` (398); `2026_08` (384); `2026_07` (369); `2026_04` (367) |
    | Ürt·Zelmira | 96.5% | 11 | `2026_07` (40); `2026_01` (35); `2026_06` (34); `2026_05` (33); `2026_03` (30); `2026_09` (28); `2026_10` (26); `2026_08` (25) |
    | Ürt·Brango | 98.9% | 11 | `2026_03` (533); `2026_07` (528); `2026_08` (507); `2026_10` (472); `2026_05` (467); `2026_06` (463); `2026_04` (462); `2026_09` (457) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.6% | 2 | min `180` · max `206` |
    | Ürt·Brango | 16.9% | 2 | min `580` · max `581` |

??? abstract "Sube_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 89.0% | 2 | min `1` · max `12` |
    | Rest·Altın | 99.8% | 2 | min `-1` · max `1` |
    | Rest·V2 | 43.5% | 1 | min `2` · max `2` |
    | Topt·V8 | 0.1% | 1 | min `1` · max `1` |
    | eTic·DBMob | 92.0% | 2 | min `3` · max `4` |

??? abstract "CekBordro_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.4% | 17 | min `18` · max `137` |
    | Ürt·Brango | 1.1% | 53 | min `2` · max `235` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.2% | 1 | `1` (5000) |
    | Rest·Altın | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (40) |
    | Rest·V2 | 100.0% | 1 | `1` (5000) |
    | Topt·V8 | 99.5% | 1 | `1` (1503) |
    | eTic·Adım | 100.0% | 1 | `1` (1452) |
    | eTic·DBMob | 94.4% | 1 | `1` (118) |
    | Ürt·Elitra | 98.8% | 1 | `1` (3893) |
    | Ürt·Zelmira | 96.5% | 1 | `1` (303) |
    | Ürt·Brango | 100.0% | 1 | `1` (5000) |

??? abstract "Rota"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 92.9% | 181 | `1627` (67); `1642` (55); `1641` (55); `1624` (53); `1554` (52); `1542` (49); `1585` (48); `1640` (47) |
    | Rest·Altın | 100.0% | 69 | `36156` (123); `31106` (103); `34136` (102); `38158` (99); `31116` (97); `34137` (95); `33132` (95); `31108` (93) |
    | Topt·V8 | 0.2% | 1 | `1` (3) |

??? abstract "BankaFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 18.4% | 23 | min `1` · max `23` |

??? abstract "MASRAFCARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.3% | 82 | `Po*** Ka***` (89); `bc***` (3); `ff***` (3); `b0***` (2); `0c***` (2); `78***` (2); `f6***` (2); `fe***` (2) |
    | Rest·Altın | 10.1% | 1 | `Po*** Ka***` (592) |

??? abstract "Aktarim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 23.0% | 1 | `1` (907) |

??? abstract "VADESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 2.5% | 1 | min `2026-12-20T00:00:00` · max `2026-12-20T00:00:00` |

??? abstract "TaksitliToplam"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.0% | 3143 | `500` (81); `779.99` (58); `1000` (55); `1559.98` (50); `899` (40); `969.99` (37); `859.99` (36); `2000` (31) |
    | Rest·Altın | 100.0% | 700 | `320` (122); `190` (102); `260` (76); `740` (67); `350` (59); `1480` (58); `215` (53); `650` (52) |
    | Sip·V1 | 10.0% | 4 | `50` (1); `40` (1); `10` (1); `33` (1) |
    | Rest·V2 | 100.0% | 810 | `725` (89); `1475` (84); `750` (83); `1450` (83); `700` (81); `1400` (78); `1500` (77); `1550` (75) |
    | Topt·V8 | 38.5% | 352 | `10000` (30); `20000` (26); `15000` (20); `50000` (19); `30000` (15); `5000` (9); `40000` (9); `25000` (9) |
    | eTic·Adım | 3.7% | 46 | `20000` (3); `4800` (3); `30000` (2); `21000` (2); `2400` (2); `360` (1); `10080` (1); `115` (1) |

??? abstract "BankaIslem_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.8% | 5000 | `8BC4917D-28F4-4F0F-9486-AEDF181C8C8D` (1); `42AB3142-040E-4349-A225-81AFB4B973F4` (1); `55205F7E-2E8E-40F9-A3CA-0795F4C5F4EB` (1); `288FA272-AD5A-46D9-BF82-E078A1A459A7` (1); `7EBD8A9F-5EF9-440C-96F0-782E4C3E97CA` (1); `9C124E48-E5E2-4BD8-83AD-B05CBB556911` (1); `084830DB-97C4-429E-905B-B33751A340B8` (1); `E5277AA6-A589-4270-9F4E-662AA6AAC453` (1) |
    | Rest·Altın | 100.0% | 5000 | `[7 hane]C-E491-47C9-9481-DC8CCDCCDDBA` (1); `225F1D3E-3999-4E94-9626-AFFF[8 hane]` (1); `0A0C7DD7-8C69-4A9C-AC80-CD140ADDEC75` (1); `861ABFC1-B524-4ED4-B214-523F56FD267C` (1); `511F89E8-9305-41DB-AA9B-1469DC9B66DC` (1); `0C1740A4-E4C2-43FA-BB6E-[7 hane]AAFE9` (1); `140C2A1E-23C9-4F60-A89E-3440E5EF0930` (1); `C[7 hane]-8538-4D6E-9C9F-2225EFC26F2E` (1) |
    | Sip·V1 | 100.0% | 40 | `105CA089-A92F-4CB1-A783-605B[8 hane]` (1); `5B4591F1-F6AF-47BF-A5DA-914458D415C4` (1); `678EC688-BDBB-4618-8FCF-09FB41A29857` (1); `CA71D477-4ACE-40AB-B3CE-98D0AB52F981` (1); `8DB9F748-62A0-41AA-8C9D-31FE446176F4` (1); `7A38642D-92C7-42B8-805B-349B912492F2` (1); `101072BA-89BF-4C2A-886F-2FEC[8 hane]` (1); `6F0A1E7C-A9B1-4AE5-B870-DDCEA4D3F01B` (1) |
    | Rest·V2 | 36.5% | 5000 | `A2E46186-D57A-424F-BDE8-2C1C1FD8EA73` (1); `4A0726DE-3DFC-41F3-9866-6BCDBC3F02DF` (1); `77FE01F7-9DED-4376-882E-A8974EED5656` (1); `2BA70021-43C8-4015-AA45-6C664545DD23` (1); `CD4620B6-CCBA-4118-95D8-98D5C[7 hane]` (1); `1E9F3D71-579E-4019-94D3-FE9DD0AF3F3F` (1); `175124AA-D646-4B2A-90A9-F07252C7B552` (1); `73B815AE-9145-4DF2-8E68-F9C56033A7E3` (1) |
    | Topt·V8 | 99.5% | 1503 | `19EB0146-371A-41AF-B75E-A3E40DBCC932` (1); `8A260A86-3C5D-4455-B79C-B1819F116CC2` (1); `12C7E2C2-4482-4E2D-8B48-6F4FD428FDD0` (1); `79F75CC5-B949-4798-A806-DB38023A9854` (1); `402D35DF-0115-4596-A51E-FBF445EE945D` (1); `605E8CB1-60F9-408C-ADE7-4FBB468CF49C` (1); `BC2130AC-D9D5-4E4F-9104-973B79FDB5FA` (1); `9B714068-BA28-4BED-BB91-EF5F1860DF47` (1) |
    | eTic·Adım | 100.0% | 1452 | `75F510CA-4119-45C1-8EC6-90DACECEAF2B` (1); `AB049C52-B9E2-496C-A038-D977EC7CC32B` (1); `FC9369C2-0996-4538-9842-F2B4632C3717` (1); `0DFA520B-4922-4474-8913-BD0C92B8F36A` (1); `1348B486-AEBE-4C90-9000-87AA[7 hane]F` (1); `A4AE229D-B20E-4026-BCE1-A745A9464B40` (1); `7C146945-A130-478D-8EAA-6E69F0AC8876` (1); `213C25B4-0F42-44F6-9348-9BF7E0CC9E89` (1) |
    | eTic·DBMob | 71.2% | 89 | `77667E41-65ED-468A-BFFB-[7 hane]B91BD` (1); `2F53E99B-3A37-4FFD-9BAF-4ACC2E34D43D` (1); `D75CC9A7-F9E2-4705-AE0A-5CC189E67568` (1); `D[7 hane]-184F-4C39-90E6-AEC7CEAD1AFD` (1); `57AC1EE5-8199-4A70-B3BE-DED06FF8DC98` (1); `1E807C11-45E8-4E22-91EE-D[10 hane]D` (1); `[8 hane]-B0CE-41BD-997D-51E3A34C2584` (1); `2FA541F7-6347-4699-B86E-C2070F076AAA` (1) |
    | Ürt·Elitra | 98.8% | 3893 | `[7 hane]D-385D-4983-B01F-C2B94FC87945` (1); `C367D359-DF90-4653-BC27-5EDF6085FBF5` (1); `C0F3FFC7-1C4C-453B-8BD4-F9C24541C2F6` (1); `994DA776-5798-4655-894D-1364BE26CBEE` (1); `5CCF8F5F-CD0A-4CD1-B2B2-4C00B2A9480C` (1); `D1A56141-F7D4-405F-B56F-E85F4F2051F6` (1); `9EE40561-12CC-4C95-8BAC-61DD2E60B694` (1); `AC967A58-E2AE-46A7-9757-29E978C95376` (1) |
    | Ürt·Zelmira | 96.5% | 303 | `[8 hane]-E3C9-4D5C-862F-C2E946320FE7` (1); `496413DD-084F-4AB5-9308-C370C160C8F9` (1); `B84B922A-65E6-4229-B5B6-47BC51B4DEA5` (1); `7FE840D4-6D12-4D70-BC5A-6CD61B604351` (1); `3FF8B58C-F671-4B15-8F45-EFC71C45C1DB` (1); `F293BA7B-37D0-4903-9D53-49CD43DE95B6` (1); `74E0B277-1520-4532-A74C-81E0B7199C76` (1); `978E5577-29C3-4698-A4C8-7E98ED95A079` (1) |
    | Ürt·Brango | 100.0% | 5000 | `EB031D96-5C9B-439A-BE9C-3E107DAEA1EA` (1); `2F087D35-2774-4272-9EB7-C20540ABF973` (1); `84DB9502-10D0-4DDA-A8BE-C3C[8 hane]A` (1); `EED2705F-7FC5-4D59-B666-C0FF0CF15A6E` (1); `32607FCA-B75C-4910-992A-1576AC9EB2A6` (1); `CC516781-A6C9-402E-A8F7-A8DFC29E1FFA` (1); `24BECBCE-F2D5-430C-8A28-C[8 hane]D54` (1); `527B6895-DDBC-4026-81D8-B27C4B3D7731` (1) |

??? abstract "Fatura_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 10.3% | 1561 | `F8E8015A-F4B4-4B24-B7BA-8D32E815F600` (5); `B2550A65-26FF-48C3-BA6A-E9336E4F1D11` (3); `FBFAFC96-79E8-436F-8B61-4F3A082AEB83` (2); `D38A64DE-C1F5-4C46-A501-944D[7 hane]F` (2); `9BB0431A-0C2A-4B3B-864D-4AF57CC64758` (2); `B5C1AB44-E4F8-4DD0-835E-F90B341AA81B` (2); `102EAD74-F0D0-4126-9E73-A69543AEAF53` (2); `5AA30482-862C-4A45-A5EE-E9A98D46F4BE` (2) |
    | Rest·Altın | 93.2% | 4597 | `5E142F7C-B62A-40E2-8952-821F6F3F08F1` (10); `[8 hane]-464B-4880-9E71-442529E386D6` (8); `4EA1B272-4206-40F7-82D0-343FF7291EF6` (8); `C69B6A36-9B2B-46E2-9059-F06D1CC26356` (7); `57E11D01-B703-4C84-8061-B2FB0C8AB364` (6); `6E44C0C5-1712-48DB-8D88-6D5D0702A0AE` (6); `F[7 hane]-D21D-4F19-B970-0F76AC60BE6C` (5); `8042D324-B764-4C8D-B7D9-79FDFB8CEE74` (5) |
    | eTic·Adım | 0.1% | 1 | `BF48D423-1146-44AF-B817-6E2726F9729C` (1) |
    | Ürt·Brango | 2.2% | 113 | `F9BAC048-7871-4892-A7C5-8DC750AFD735` (1); `44EF198B-F9C4-4467-BBEC-057CBCB1CA92` (1); `315216F3-79C3-4D52-B991-FE07E206ABCD` (1); `E8AFBE3A-679E-45F2-A268-2329D16F3418` (1); `DF16339D-4734-4020-BC16-445DE158709B` (1); `596DEE08-5E38-487C-B59D-702800E58771` (1); `A70D0377-6A55-4047-AEC0-C279E48A3650` (1); `0262D016-DD36-418D-9AED-94ED0689B61C` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 15.320 | 2026-10-20 07:36:17 |
| Rest·Altın | restoran | 8.966 | 2026-11-04 17:03:32 |
| Sip·V1 | siparis | 40 | 2026-10-13 12:28:59 |
| Rest·V2 | restoran | 15.819 | 2026-10-13 12:29:57 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 1.510 | 2026-10-13 12:32:24 |
| eTic·Adım | eticaret | 1.452 | 2026-10-17 12:37:54 |
| eTic·DBMob | eticaret | 125 | 2026-08-24 14:52:22 |
| Ürt·Elitra | uretim | 3.939 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | 314 | 2026-03-30 09:30:28 |
| Ürt·Brango | uretim | 5.033 | 2026-11-11 10:37:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BANKAISLEM.md`</small>
