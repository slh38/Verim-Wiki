# IRSALIYE

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

> İrsaliye başlığı — satırı ayrı tabloda değil FATURADT'dedir (FATURADT.Irsaliye_FID). Faturalı satışta fatura trigger'ı otomatik açar; tek başına irsaliye (IR_*) faturalanınca Fatura_FID ve DRM='F' dolar.

## Açıklama

## Ne işe yarar

Verim'de irsaliyenin **ayrı satır tablosu yoktur**: başlık IRSALIYE, satırlar FATURADT'dedir (`FATURADT.Irsaliye_FID`). İki kullanım:

1. **Faturadan otomatik irsaliye:** Faturanın ilk satırı yazılınca `TGR_FaturaDT_After_Insert` / `SP$FaturaIrsaliyesiOlustur` faturanın kopyası bir IRSALIYE açar ve satırları ona bağlar. `TGR_Fatura_After_Update` başlık alanlarını eşitler. Restoranda her adisyonun bir irsaliyesi vardır (Altın 13.985).
2. **Bağımsız irsaliye (`IR_*`):** Önce irsaliye kesilir (satırları `Fatura_FID` NULL FATURADT), sonra faturalanınca satırlar faturaya bağlanır, `Fatura_FID` ve `DRM='F'` dolar. Sipariş firmasında (V1) ve mezbahada kullanılıyor.

Veri (ISLEMKODU, faturalanınca da değişmez):

| | e-ticaret (V21) | restoran (Altın) |
|---|---|---|
| `IR_Satis` (önce irsaliye) | 54.510 — 220'si faturasız | 12 |
| `FT_Satis` (faturadan otomatik) | 17.181 | 13.973 |
| `IR_Alis` / `FT_SatisIade` / `IR_AlisIade` | 1.717 / 1.120 / 92 | — |
| `IR_KonsinyeCikis` | 90 — 89'u faturasız (konsinye) | — |

e-Ticarette ana akış **irsaliye → fatura**; restoranda **fatura (adisyon) → otomatik irsaliye**.

Stok hareketi FATURADT satırlarındadır; irsaliye ayrı stok hareketi üretmez (fatura + irsaliye çift sayılmaz).

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| DELETE | `TGR_Irsaliye_InsteadOf_Delete` 🟦 | Faturalanmış satırı yoksa FATURADT satırlarını siler; **irsaliyeyi her durumda siler**; SPSEVKIYAT bağını kaldırır |
| DELETE | `TGR_Irsaliye_After_Delete` 🟦 | IRSALIYE_DEL'e arşivler |
| DELETE | `__J_IRSALIYE_DELETE` 🟧 | İrsaliyeye bağlı stok fişlerini (STOKFISI/STOKFISIDT, takım ürün üretim giriş/çıkış fişleri) siler |

## Bilinen sorunlar

1. `TGR_Irsaliye_InsteadOf_Delete` faturalanmış satır varsa satırları korur ama irsaliyeyi yine siler → FATURADT.Irsaliye_FID var olmayan kayda bakar. Açıklama yorumu FATURA trigger'ından kopya.
2. `__J_IRSALIYE_DELETE` `WHILE (SELECT COUNT(*) …) > 0` döngüsünde `READPAST` ile siler; kilitli bir stok fişi atlanırsa sayaç düşmez → **sonsuz döngü** riski.
3. `TGR_Fatura_After_Delete` satırsız tüm irsaliyeleri siler (bkz. [FATURA](FATURA.md)).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Irsaliye_ID` 🔑 identity | int |  | Birincil anahtar. FATURADT.Irsaliye_FID, STOKFISI.Irsaliye_FID, SPSEVKIYAT.Irsaliye_FID buraya bakar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `Fatura_FID` | int | ✓ | Bağlı fatura. Faturadan otomatik açılan irsaliyede ve faturalanmış irsaliyede dolu; NULL = henüz faturalanmamış irsaliye (V1'de %45).<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **99.5** | **100.0** | **55.1** | **100.0** | **100.0** | **99.9** | **98.8** | **99.8** | **100.0** | **99.8** | **99.8** |
| 3 | `CariKart_FID` | int | ✓ | Cari.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | **93.7** | **98.4** | **98.6** | **99.5** | · | 9.3 | **76.1** | **74.9** | 15.8 | · | 2.1 |
| 5 | `Fason_FID` | int | ✓ | → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 6 | `SevkAdres_FID` | int | ✓ | Teslimat adresi → ADRES (yalnız e-ticarette dolu).<br>→ [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_ | **72.3** | · | · | · | · | · | **69.2** | **74.6** | · | · | · |
| 7 | `IRSALIYENO` | varchar(25) | ✓ | İrsaliye numarası. Faturadan açılanda faturanın seri/numarası (V21: 'TS…', 'YF…'; Altın: 'FTS000000/000003'). | **100.0** | **94.1** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 8 | `TARIH` | datetime | ✓ | İrsaliye tarihi. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 9 | `DONEM` | varchar(10) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **61.5** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 10 | `HESAPKODU` | varchar(20) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 11 | `BELGESERI` | varchar(5) | ✓ |  | · | · | · | · | 7.7 | · | · | · | · | · | · |
| 12 | `BELGENO` | varchar(20) | ✓ |  | 0.3 | 12.5 | **92.8** | 7.6 | 30.8 | 0.2 | 0.1 | · | · | · | 1.5 |
| 13 | `OZELKOD` | varchar(20) | ✓ | Özel kod.<br>**eticaret:** Pazar yeri (TRD, HB, N11, PZRM) — faturadan kopya. | **71.3** | · | · | · | 15.4 | 0.1 | **70.6** | **74.6** | 25.9 | · | · |
| 14 | `KDV` | decimal(18,6) | ✓ |  | **94.0** | **94.4** | **92.8** | **98.9** | **53.8** | **93.6** | **87.8** | **99.4** | 37.9 | 47.4 | 18.9 |
| 15 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama (faturadan kopya).<br>**eticaret:** Pazar yeri sipariş no. | **73.1** | 0.1 | 39.1 | **92.3** | 15.4 | 29.7 | **77.6** | **74.9** | 9.1 | 5.9 | 31.2 |
| 16 | `MASRAF` | decimal(18,6) | ✓ |  | 0.1 | · | · | · | · | · | · | · | · | · | · |
| 17 | `INDIRIM` | decimal(18,6) | ✓ |  | 15.8 | **78.9** | 21.7 | **59.8** | 7.7 | 0.1 | 0.9 | 0.5 | 23.8 | 33.1 | 0.3 |
| 18 | `TOPLAM` | decimal(18,6) | ✓ | KDV hariç toplam (faturadan kopya; irsaliye cari bakiyeyi etkilemez). | **99.8** | **100.0** | **98.6** | **100.0** | **76.9** | **99.7** | **99.5** | **100.0** | **99.0** | **99.8** | **99.3** |
| 19 | `NETBORC` | decimal(18,6) | ✓ | Bilgi amaçlı (cariye yazılmaz). Faturalanmamış irsaliye cari bakiyeyi etkilemez (proje sahibi teyidi). | **96.0** | **94.4** | **73.9** | **98.9** | **76.9** | **67.7** | **77.5** | **93.7** | 35.2 | 43.3 | 16.6 |
| 20 | `NETALACAK` | decimal(18,6) | ✓ |  | 3.8 | · | 24.6 | · | · | 32.0 | 21.9 | 6.2 | **63.8** | **56.4** | **82.7** |
| 21 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** | **100.0** | **100.0** |
| 22 | `ISLEMKURU` | decimal(18,6) | ✓ |  | 1.1 | · | · | · | 23.1 | 0.1 | **56.9** | 13.3 | 39.9 | 1.4 | 12.8 |
| 23 | `CARIKURU` | decimal(18,6) | ✓ |  | 1.1 | · | · | · | 15.4 | 0.1 | 24.9 | 13.3 | 29.2 | 1.3 | 10.5 |
| 24 | `TLBORC` | decimal(18,6) | ✓ |  | **96.0** | **94.4** | **73.9** | **98.9** | **69.2** | **67.7** | **77.5** | **93.7** | 35.2 | 43.3 | 16.6 |
| 25 | `TLALACAK` | decimal(18,6) | ✓ |  | 3.8 | · | 24.6 | · | · | 32.0 | 22.0 | 6.2 | **63.8** | **56.4** | **82.7** |
| 26 | `DOVIZBORC` | decimal(18,6) | ✓ |  | **96.0** | **94.4** | **73.9** | **98.9** | **69.2** | **67.7** | **77.5** | **93.7** | 35.2 | 43.3 | 16.6 |
| 27 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | 3.8 | · | 24.6 | · | · | 32.0 | 22.0 | 6.2 | **63.8** | **56.4** | **82.7** |
| 28 | `KDVDAHIL` | varchar(5) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 29 | `CARIDOVIZI` | varchar(5) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **84.6** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 30 | `DRM` | varchar(2) | ✓ | 'F' = faturalandı. Doluluğu Fatura_FID ile birebir aynı. | **99.5** | **100.0** | **55.1** | **100.0** | **100.0** | **99.9** | **98.8** | **99.8** | **100.0** | **99.8** | **99.8** |
| 31 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | 0.5 | · | · | · | 0.7 |
| 32 | `TEVKIFAT` | bit | ✓ |  | · | · | · | · | · | · | 0.5 | · | · | · | 0.7 |
| 33 | `ISLEMTIPI` | varchar(25) | ✓ | İşlem türü metni (faturadan kopya). | 24.7 | **100.0** | 44.9 | **94.6** | **69.2** | 1.2 | 44.6 | 0.7 | 26.9 | · | 0.2 |
| 34 | `HESAPADI` | varchar(75) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 35 | `SAAT` | time | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 36 | `SATICI` | varchar(30) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 37 | `ACIKLAMA2` | varchar(100) | ✓ |  | **72.0** | · | · | · | · | · | **67.7** | **74.0** | · | · | 0.2 |
| 38 | `ACIKLAMA3` | varchar(100) | ✓ | Kaynak etiketi (faturadan kopya).<br>**eticaret:** Kargo takip no / 'Hızlı Satış'.<br>**siparis:** 'Mobilden gelen irsaliye', 'Webden gelen irsaliye' (GeraPOSWeb).<br>**restoran:** 'AdisyonFisi'. | **96.0** | 46.7 | **92.8** | **63.5** | 46.2 | 0.6 | **65.1** | **74.5** | · | · | 0.2 |
| 39 | `ACIKLAMA4` | varchar(100) | ✓ | Belge etiketi — 'AdisyonFisi' (restoran), 'Fason' (mezbaha), 'BekletilenSatis' (toptan). | · | 46.5 | · | **63.5** | 46.2 | 0.1 | · | · | · | · | · |
| 40 | `OTV` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 41 | `SEVKTARIHI` | datetime | ✓ | Fiili sevk tarihi. | · | · | · | · | · | · | · | · | · | · | · |
| 42 | `Depolar_FID` | smallint | ✓ | Depo.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **99.5** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 43 | `VADESI` | datetime | ✓ |  | · | · | **84.1** | · | 7.7 | 16.3 | 1.1 | · | 3.2 | · | 0.1 |
| 44 | `HAREKETTURU` | smallint | ✓ |  | · | · | 31.9 | · | 30.8 | 0.6 | 7.4 | · | 26.9 | · | 0.2 |
| 45 | `ISLEMKODU` | varchar(25) | ✓ | Belge türü; faturalanınca değişmez. Bağımsız irsaliye: IR_Satis, IR_Alis, IR_SatisIade, IR_AlisIade, IR_Mustahsil, IR_KonsinyeGiris, IR_KonsinyeCikis (VerimSQL.ISLEMKODU, Grubu='Irsaliye'). Faturadan açılan irsaliyede faturanın kodu (FT_Satis…) kopyalanır. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 46 | `DONEMNO` | varchar(10) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **61.5** | **100.0** | **99.6** | **100.0** | **100.0** | **100.0** | **100.0** |
| 47 | `ONAY` | varchar(1) | ✓ |  | · | · | · | · | 15.4 | · | · | · | · | 0.2 | · |
| 48 | `KdvDurumKodu` | varchar(20) | ✓ |  | 29.3 | **100.0** | **95.7** | **96.8** | **92.3** | **72.5** | **52.9** | 0.8 | **64.6** | 31.4 | 23.9 |
| 49 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **72.5** | · | · | · | · | · | 44.2 | **73.9** | · | · | **99.8** |
| 50 | `ToplamMiktar` | decimal(18,6) | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **92.3** | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 51 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  | **99.9** | **100.0** | **100.0** | **100.0** | **76.9** | **99.9** | **91.3** | **100.0** | **70.7** | **81.4** | 37.9 |
| 52 | `GC_Tipi` | smallint | ✓ | 1 giriş / 2 çıkış. | **100.0** | **100.0** | **100.0** | **100.0** | **84.6** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 53 | `Upt_Flg` | smallint | ✓ |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **93.1** | **98.6** | **100.0** | **100.0** | **100.0** |
| 54 | `SECIM` | bit | ✓ |  | · | 11.4 | · | · | 30.8 | · | · | · | · | · | · |
| 55 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | 24.6 | **94.7** | · | 35.8 | 30.8 | 0.6 | 35.3 | 0.7 | · | · | · |
| 56 | `DipIsktOrani` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 57 | `Tevk_Payi` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 58 | `Tevk_Paydasi` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 59 | `ARATOPLAM` | decimal(18,6) | ✓ |  | 24.6 | **94.4** | 43.5 | **93.5** | **53.8** | 1.0 | 44.1 | 0.7 | 26.8 | · | 0.1 |
| 60 | `EkVergiler` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 61 | `Borc` | decimal(18,6) | ✓ |  | 23.0 | **94.4** | 29.0 | **93.5** | **53.8** | 1.0 | 36.8 | 0.7 | 26.8 | · | 0.1 |
| 62 | `Alacak` | decimal(18,6) | ✓ |  | 1.5 | · | 14.5 | · | · | 0.1 | 7.2 | · | · | · | · |
| 63 | `TevkifatKodu` | varchar(10) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 64 | `Iptal` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 65 | `EIrsaliyeNo` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 66 | `EIrsaliyeDurumu` | varchar(40) | ✓ | e-İrsaliye gönderim durumu ('Kuyrukta', "Gib'e gönderildi"). | 0.1 | · | 13.0 | · | · | · | 0.2 | · | · | · | · |
| 67 | `EIrsaliyeTipi` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 68 | `EIrsaliyeTuru` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 69 | `EIrsaliyeSenaryo` | varchar(10) | ✓ | e-İrsaliye senaryosu ('SEVK'). | 0.1 | · | 13.0 | · | · | · | 0.2 | · | · | · | · |
| 70 | `UUID` | varchar(50) | ✓ | e-İrsaliye ETTN. | 0.1 | · | 13.0 | · | · | · | 0.2 | · | · | · | · |
| 71 | `Aktarim` | bit | ✓ |  | · | · | · | · | · | · | · | · | 0.1 | · | · |
| 72 | `FaturaAdres_FID` | int | ✓ | → [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 73 | `SevkEdilebilir` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 74 | `Irsaliye_UUID` | varchar(36) | ✓ | İç benzersiz kimlik (ALTSTOK bağı için). | **95.9** | **100.0** | **100.0** | 36.3 | **84.6** | **100.0** | **74.4** | **98.3** | **78.2** | **100.0** | **100.0** |
| 75 | `IrsaliyeDT_Sayisi` | int | ✓ | Satır sayısı (seyrek dolu). | 0.1 | · | 4.3 | · | 38.5 | 0.2 | 25.2 | 0.4 | 26.9 | · | 0.2 |
| 76 | `SevkDurumu` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 77 | `IadeIrsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 78 | `MFIndirim` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |

## İlişkiler

**Tanımlı foreign key'ler:**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md).`CariKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `Fason_FID` → [FASON](../tablolar/FASON.md) _(ad kuralından tahmin)_
- `SevkAdres_FID` → [ADRES](../tablolar/ADRES.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `FaturaAdres_FID` → [ADRES](../tablolar/ADRES.md) _(ad kuralından tahmin)_
- `IadeIrsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (23):**

- [ALTSTOK](../tablolar/ALTSTOK.md).`Irsaliye_FID`
- [BAGLIPROJE](../tablolar/BAGLIPROJE.md).`Irsaliye_FID`
- [BAKIMONARIM](../tablolar/BAKIMONARIM.md).`Irsaliye_FID`
- [BELGEKURU](../tablolar/BELGEKURU.md).`Irsaliye_FID`
- [BELGENOTU](../tablolar/BELGENOTU.md).`Irsaliye_FID`
- [BELGETEKNIKDETAY](../tablolar/BELGETEKNIKDETAY.md).`Irsaliye_FID`
- [DEGISENSATIR](../tablolar/DEGISENSATIR.md).`Irsaliye_FID`
- [EBELGEBILGISI](../tablolar/EBELGEBILGISI.md).`Irsaliye_FID`
- [EIRSALIYEBILGILERI](../tablolar/EIRSALIYEBILGILERI.md).`Irsaliye_FID`
- [FATURADT](../tablolar/FATURADT.md).`Irsaliye_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`Irsaliye_FID`
- [KALITEKONTROL](../tablolar/KALITEKONTROL.md).`Irsaliye_FID`
- [KALITEKONTROLHAREKET](../tablolar/KALITEKONTROLHAREKET.md).`Irsaliye_FID`
- [KALITEKONTROLRESIM](../tablolar/KALITEKONTROLRESIM.md).`Irsaliye_FID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md).`Irsaliye_FID`
- [SERIHRKT](../tablolar/SERIHRKT.md).`Irsaliye_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`Irsaliye_FID`
- [SEVKKONTROL](../tablolar/SEVKKONTROL.md).`Irsaliye_FID`
- [SIPARIS](../tablolar/SIPARIS.md).`IadeIrsaliye_FID`
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md).`Irsaliye_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`Irsaliye_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`Irsaliye_FID`
- [__FATURATAKIMDT](../tablolar/__FATURATAKIMDT.md).`Irsaliye_FID`

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_Irsaliye_After_Delete](../triggerlar/TGR_Irsaliye_After_Delete.md) | DELETE |  |
| [TGR_Irsaliye_InsteadOf_Delete](../triggerlar/TGR_Irsaliye_InsteadOf_Delete.md) | DELETE | ✓ |
| [__J_IRSALIYE_DELETE](../triggerlar/__J_IRSALIYE_DELETE.md) | DELETE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (1):** [__J_IRSALIYE_DELETE](../triggerlar/__J_IRSALIYE_DELETE.md)
- **Tabloya yazan `__` SP/fonksiyonlar (6):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__IrsaliyeInsert](../prosedurler/__IrsaliyeInsert.md), [__IrsaliyeUpdate](../prosedurler/__IrsaliyeUpdate.md), [__TabloSil](../prosedurler/__TabloSil.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (17):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [SP$FaturaIrsaliyesiOlustur](../prosedurler/SP$FaturaIrsaliyesiOlustur.md), [TGR_FaturaDT_After_Insert](../triggerlar/TGR_FaturaDT_After_Insert.md), [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md), [TGR_Fatura_After_Delete](../triggerlar/TGR_Fatura_After_Delete.md), [TGR_Fatura_After_Update](../triggerlar/TGR_Fatura_After_Update.md), [TGR_Irsaliye_InsteadOf_Delete](../triggerlar/TGR_Irsaliye_InsteadOf_Delete.md), [TGR_SevkKontrol_After_Delete](../triggerlar/TGR_SevkKontrol_After_Delete.md), [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__IrsaliyeInsert](../prosedurler/__IrsaliyeInsert.md), [__IrsaliyeUpdate](../prosedurler/__IrsaliyeUpdate.md), [__TabloSil](../prosedurler/__TabloSil.md)

**Okuyanlar (11):** [FN$AltStokHareketleri](../fonksiyonlar/FN$AltStokHareketleri.md), [FN$CarininIrsaliyeSevkToplami](../fonksiyonlar/FN$CarininIrsaliyeSevkToplami.md), [SP$IrsaliyeAltStokBilgileriniYaz](../prosedurler/SP$IrsaliyeAltStokBilgileriniYaz.md), [View_CariRiskToplamlari](../viewler/View_CariRiskToplamlari.md), [View_IRSALIYE](../viewler/View_IRSALIYE.md), [__BarkodlaAltStokKaydi](../prosedurler/__BarkodlaAltStokKaydi.md), [__CariSil](../prosedurler/__CariSil.md), [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md), [__FaturaDTIslemleri](../prosedurler/__FaturaDTIslemleri.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__SonSeriNoGetir](../prosedurler/__SonSeriNoGetir.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__IRSALIYE | CLUSTERED | ✓ | ✓ | Irsaliye_ID |  |
| PK_IRSALIYE_Fatura_FID | NONCLUSTERED |  |  | Fatura_FID |  |
| PK_IRSALIYE_Irsaliye_UUID | NONCLUSTERED |  |  | Irsaliye_UUID | Irsaliye_ID |
| PK_IRSALIYE_TARIH | NONCLUSTERED |  |  | TARIH |  |
| PK_IRSALIYE | CLUSTERED | ✓ | ✓ | Irsaliye_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Irsaliye_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `80424` |
    | Rest·Altın | 100.0% | 5000 | min `184780` · max `223304` |
    | Sip·V1 | 100.0% | 69 | min `18775` · max `18843` |
    | Rest·V2 | 100.0% | 5000 | min `206800` · max `226816` |
    | Mezb·V3 | 100.0% | 13 | min `4964` · max `4977` |
    | Topt·V8 | 100.0% | 3524 | min `1` · max `8717` |
    | eTic·Adım | 100.0% | 5000 | min `1` · max `17547` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `21129` |
    | Ürt·Elitra | 100.0% | 3973 | min `1` · max `4112` |
    | Ürt·Zelmira | 100.0% | 1756 | min `1` · max `4785` |
    | Ürt·Brango | 100.0% | 5000 | min `2` · max `6404` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.5% | 4995 | min `3` · max `80110` |
    | Rest·Altın | 100.0% | 4996 | min `186385` · max `225609` |
    | Sip·V1 | 55.1% | 38 | min `15397` · max `15434` |
    | Rest·V2 | 100.0% | 4998 | min `206802` · max `228003` |
    | Mezb·V3 | 100.0% | 13 | min `8084` · max `8097` |
    | Topt·V8 | 99.9% | 3521 | min `1` · max `8712` |
    | eTic·Adım | 98.8% | 4922 | min `1` · max `21407` |
    | eTic·DBMob | 99.8% | 4398 | min `19` · max `36261` |
    | Ürt·Elitra | 100.0% | 3895 | min `1` · max `4319` |
    | Ürt·Zelmira | 99.8% | 1752 | min `1` · max `4785` |
    | Ürt·Brango | 99.8% | 4997 | min `2` · max `6392` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 692 | min `2` · max `833542` |
    | Rest·Altın | 100.0% | 28 | min `1` · max `95` |
    | Sip·V1 | 100.0% | 20 | min `6` · max `4856` |
    | Rest·V2 | 100.0% | 1 | min `20` · max `20` |
    | Mezb·V3 | 100.0% | 6 | min `10` · max `70` |
    | Topt·V8 | 99.8% | 285 | min `1` · max `14859` |
    | eTic·Adım | 100.0% | 325 | min `1` · max `5124` |
    | eTic·DBMob | 100.0% | 86 | min `26` · max `68674` |
    | Ürt·Elitra | 100.0% | 385 | min `1` · max `13887` |
    | Ürt·Zelmira | 100.0% | 164 | min `1` · max `3681` |
    | Ürt·Brango | 100.0% | 365 | min `529` · max `3894` |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 93.7% | 9 | min `-1` · max `4061` |
    | Rest·Altın | 98.4% | 9 | min `1` · max `16` |
    | Sip·V1 | 98.6% | 4 | min `1` · max `12` |
    | Rest·V2 | 99.5% | 3 | min `3` · max `5` |
    | Topt·V8 | 9.3% | 2 | min `1` · max `2` |
    | eTic·Adım | 76.1% | 2 | min `-1` · max `1` |
    | eTic·DBMob | 74.9% | 2 | min `1` · max `6` |
    | Ürt·Elitra | 15.8% | 5 | min `1` · max `5` |
    | Ürt·Brango | 2.1% | 5 | min `5` · max `9` |

??? abstract "SevkAdres_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.3% | 3920 | min `1098155` · max `1218234` |
    | eTic·Adım | 69.2% | 2552 | min `14047` · max `308238` |
    | eTic·DBMob | 74.6% | 4056 | min `216130` · max `274382` |

??? abstract "IRSALIYENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4063 | `TS[14 hane]` (1988); `YF[14 hane]` (1573); `STF[13 hane]` (10); `ISI[13 hane]` (3); `FIS[7 hane]/14210` (1); `FIS[7 hane]/14209` (1); `FIS[7 hane]/14208` (1); `FIS[7 hane]/14207` (1) |
    | Rest·Altın | 94.1% | 12 | `FTS000000/000003` (4043); `[16 hane]` (476); `FTS000000/000004` (238); `FTS000000/000005` (26); `FİS[7 hane]/00001` (7) |
    | Sip·V1 | 100.0% | 47 | `ADI[13 hane]` (9); `FİS[7 hane]/00001` (5); `FİS[7 hane]/00003` (4); `FİS[7 hane]/00002` (4); `FİS[7 hane]/00015` (2); `FİS[7 hane]/00014` (2); `FİS[7 hane]/00013` (2); `FİS[7 hane]/00012` (2) |
    | Rest·V2 | 100.0% | 2546 | `FTS000000/004616` (35); `FTS000000/004619` (22); `FTS000000/004617` (22); `FTS000000/004618` (20); `FTS000000/002879` (20); `FTS000000/004620` (19); `FTS000000/004755` (18); `FTS000000/004121` (17) |
    | Mezb·V3 | 100.0% | 10 | `00002` (2); `00001` (2); `FTS000000/000001` (2); `FİS[7 hane]/00002` (1); `00003` (1); `121126-2` (1); `121126-1` (1); `FTS000000/000003` (1) |
    | Topt·V8 | 100.0% | 3487 | `[16 hane]` (18); `FTS000000/000003` (12); `FTS000000/000002` (6); `FTSI00000/000001` (3); `SMK00006` (2); `SMK00005` (2); `TRF00008` (2); `YRS00003` (2) |
    | eTic·Adım | 100.0% | 4898 | `BGF[13 hane]` (179); `SHZ[13 hane]` (86); `ARI[13 hane]` (83); `BRL[13 hane]` (62); `PLS[13 hane]` (54); `FBA[13 hane]` (50); `HD[14 hane]` (37); `BJM[13 hane]` (35) |
    | eTic·DBMob | 100.0% | 4991 | `OZA[13 hane]` (506); `FİS-MERKEZ/00791` (3); `FİS-MERKEZ/00104` (2); `FİS-MERKEZ/00103` (2); `FİS-MERKEZ/00102` (2); `FİS-MERKEZ/00101` (2); `FİS-MERKEZ/00100` (2); `FİS-MERKEZ/00099` (2) |
    | Ürt·Elitra | 100.0% | 2623 | `ELT-013-00/00022` (4); `ELT-013-00/00021` (4); `ELT-013-00/00020` (4); `ELT-013-00/00019` (4); `ELT-013-00/00018` (4); `ELT-013-00/00017` (4); `ELT-013-00/00016` (4); `ELT-013-00/00015` (4) |
    | Ürt·Zelmira | 100.0% | 1557 | `ZMF00001` (3); `HAS00099` (2); `HAS00098` (2); `HAS00097` (2); `00001` (2); `GHF00048` (2); `GHF00047` (2); `GHF00046` (2) |
    | Ürt·Brango | 100.0% | 4968 | `[15 hane].0000` (6); `FİS[7 hane]/00587` (2); `FİS[7 hane]/00586` (2); `FİS[7 hane]/00585` (2); `FİS[7 hane]/00584` (2); `FİS[7 hane]/00583` (2); `FİS[7 hane]/00582` (2); `FİS[7 hane]/00581` (2) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 19 | min `2025-12-17T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 100.0% | 49 | min `2026-08-02T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 100.0% | 9 | min `2026-09-14T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 100.0% | 68 | min `2025-12-12T00:00:00` · max `2026-06-08T00:00:00` |
    | Mezb·V3 | 100.0% | 4 | min `2026-11-10T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 100.0% | 323 | min `2024-01-02T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 100.0% | 149 | min `2025-12-30T00:00:00` · max `2026-11-17T00:00:00` |
    | eTic·DBMob | 100.0% | 82 | min `2025-12-21T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Elitra | 100.0% | 286 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Zelmira | 100.0% | 287 | min `2026-01-01T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 100.0% | 268 | min `2026-01-01T00:00:00` · max `2026-12-31T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Kasım` (4996); `Ekim` (3); `Eylül` (1) |
    | Rest·Altın | 100.0% | 3 | `Ekim` (3305); `Kasım` (1178); `Eylül` (517) |
    | Sip·V1 | 100.0% | 3 | `Kasım` (32); `Eylül` (32); `Ekim` (5) |
    | Rest·V2 | 100.0% | 4 | `Mayıs` (2797); `Nisan` (1801); `Mart` (384); `Haziran` (18) |
    | Mezb·V3 | 61.5% | 1 | `Kasım` (8) |
    | Topt·V8 | 100.0% | 12 | `Aralık` (374); `Mayıs` (360); `Ekim` (338); `Kasım` (313); `Ocak` (305); `Şubat` (302); `Ağustos` (299); `Eylül` (299) |
    | eTic·Adım | 100.0% | 8 | `Temmuz` (2105); `Ağustos` (905); `Eylül` (728); `Ekim` (648); `Kasım` (432); `Haziran` (179); `Mayıs` (2); `Nisan` (1) |
    | eTic·DBMob | 100.0% | 5 | `Ekim` (1982); `Eylül` (1766); `Kasım` (1077); `Ağustos` (173); `Temmuz` (2) |
    | Ürt·Elitra | 100.0% | 11 | `Mart` (433); `Ocak` (428); `Temmuz` (412); `Haziran` (412); `Ağustos` (408); `Nisan` (395); `Şubat` (392); `Eylül` (345) |
    | Ürt·Zelmira | 100.0% | 11 | `Ağustos` (209); `Temmuz` (204); `Eylül` (197); `Ekim` (182); `Haziran` (182); `Nisan` (168); `Ocak` (156); `Şubat` (135) |
    | Ürt·Brango | 100.0% | 11 | `Temmuz` (709); `Nisan` (670); `Ağustos` (640); `Eylül` (630); `Haziran` (612); `Ekim` (607); `Mayıs` (535); `Mart` (350) |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 692 | `TRENDYOL00001` (3054); `H01442` (837); `PR[14 hane]` (597); `AS[14 hane]` (194); `PM1` (113); `C0002` (45); `TICIMAX00001` (22); `770.00017` (18) |
    | Rest·Altın | 100.0% | 28 | `00001` (4881); `PR[14 hane]` (119) |
    | Sip·V1 | 100.0% | 20 | `120.01.008` (33); `120.01.015` (8); `120.01.011` (3); `120.01.003` (3); `120.01.002` (3); `120.42.154` (2); `120.01.019` (2); `120.01.022` (2) |
    | Rest·V2 | 100.0% | 1 | `00001` (5000) |
    | Mezb·V3 | 100.0% | 6 | `AS00003` (6); `AS00050` (2); `AS00024` (2); `AS00063` (1); `AS00027` (1); `AS00018` (1) |
    | Topt·V8 | 100.0% | 286 | `319` (335); `332` (181); `188` (98); `030` (79); `004` (78); `603` (76); `321` (74); `665` (72) |
    | eTic·Adım | 100.0% | 326 | `120.120.001` (2139); `335.01.05` (388); `TRENDYOL00005` (254); `120.34.20` (188); `320.38.82` (120); `335.80.900` (112); `330.38.157` (104); `12.70.008` (76) |
    | eTic·DBMob | 100.0% | 86 | `TRENDYOL00001` (2645); `120.HB.0001` (1185); `1` (525); `PAZARAMA00001` (216); `N00001` (58); `292` (46); `120.HB.02249` (44); `308` (27) |
    | Ürt·Elitra | 100.0% | 385 | `320.38.161` (256); `320.38.403` (149); `320.38.07` (144); `320.16.149` (138); `320.38.193` (111); `C-00064` (81); `320.16.104` (77); `320.38.337` (70) |
    | Ürt·Zelmira | 100.0% | 164 | `320.01.001` (146); `120.38.012` (106); `320.01.019` (88); `320.01.010` (70); `120.46.001` (68); `320.01.003` (58); `120.04.005` (55); `120.38.063` (54) |
    | Ürt·Brango | 100.0% | 365 | `136.01.004` (891); `320.04.001` (173); `335.02.013` (148); `335.02.009` (142); `335.02.010` (140); `335.02.017` (129); `320.04.002` (124); `320.01.184` (123) |

??? abstract "BELGESERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 7.7% | 1 | `1` (1) |

??? abstract "BELGENO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.3% | 2 | `275` (1); `511` (1) |
    | Rest·Altın | 12.5% | 115 | `86` (8); `57` (8); `77` (7); `99` (7); `73` (7); `78` (7); `21` (7); `81` (7) |
    | Sip·V1 | 92.8% | 15 | `4` (17); `12` (12); `1` (10); `15` (7); `3` (3); `2` (3); `14` (2); `13` (2) |
    | Rest·V2 | 7.6% | 141 | `26` (18); `24` (17); `43` (15); `66` (14); `35` (14); `27` (14); `34` (14); `62` (13) |
    | Mezb·V3 | 30.8% | 3 | `1` (2); `4` (1); `3` (1) |
    | Topt·V8 | 0.2% | 5 | `1` (2); `19` (1); `18` (1); `7` (1); `4` (1) |
    | Ürt·Brango | 1.5% | 93 | `BRF[13 hane]` (73); `BRF[14 hane]` (11); `01-02` (2); `07-08` (1); `29-30` (1); `13-15-16` (1); `18-26` (1); `17-23` (1) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 71.3% | 4 | `TRD` (3052); `HB` (831); `N11` (5); `PZRM` (1) |
    | Mezb·V3 | 15.4% | 1 | `1` (2) |
    | Topt·V8 | 0.1% | 1 | `1` (2) |
    | eTic·Adım | 70.6% | 7 | `TRD` (1840); `1` (571); `HB` (135); `EPTT` (59); `N11` (50); `IDEFIX` (30); `PZRM` (9) |
    | eTic·DBMob | 74.6% | 5 | `TRD` (2608); `HB` (1179); `PZRM` (214); `N11` (56); `1` (7) |
    | Ürt·Elitra | 25.9% | 1 | `1` (1030) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 94.0% | 1495 | `15.82` (668); `15.85` (310); `31.82` (114); `88.33` (114); `50` (59); `21.98` (56); `31.63` (53); `28.33` (51) |
    | Rest·Altın | 94.4% | 1238 | `17.27` (128); `29.09` (107); `19.54` (79); `31.36` (66); `58.18` (59); `31.82` (47); `134.54` (47); `59.09` (43) |
    | Sip·V1 | 92.8% | 24 | `180` (12); `202` (8); `283.2` (7); `200` (6); `328.7` (3); `163.64` (3); `315.5` (3); `578.4` (3) |
    | Rest·V2 | 98.9% | 1818 | `131.82` (62); `127.27` (52); `134.09` (48); `129.55` (43); `136.36` (43); `145.46` (42); `140.91` (38); `136.37` (38) |
    | Mezb·V3 | 53.8% | 6 | `0.18` (2); `252` (1); `0.08` (1); `4.95` (1); `7.92` (1); `168.22` (1) |
    | Topt·V8 | 93.6% | 2685 | `1933.33` (60); `3963.33` (28); `0.17` (18); `4253.33` (16); `300` (14); `1740` (14); `100` (13); `600` (12) |
    | eTic·Adım | 87.8% | 2332 | `108.64` (42); `166.67` (30); `500` (30); `102.82` (27); `454.36` (25); `627.09` (24); `781.64` (24); `227.09` (20) |
    | eTic·DBMob | 99.4% | 2267 | `14.85` (115); `14.83` (78); `14.02` (69); `16.5` (62); `12.61` (55); `10.29` (47); `7.77` (46); `6.88` (44) |
    | Ürt·Elitra | 37.9% | 1198 | `40` (43); `80` (27); `34` (25); `32` (19); `120` (15); `68` (11); `102` (10); `64` (9) |
    | Ürt·Zelmira | 47.4% | 752 | `277.2` (8); `295.45` (8); `13.83` (7); `534` (4); `45.41` (4); `548` (3); `1650` (3); `28333.33` (3) |
    | Ürt·Brango | 18.9% | 754 | `14166.67` (9); `6696` (9); `73125` (7); `390` (7); `28258.56` (7); `585` (5); `28333.2` (5); `600` (4) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 73.1% | 3934 | `[11 hane]` (3054); `[10 haneli numara]` (837); `AZ-[10 haneli numara]-[7 hane]` (21); `[kod]` (6); `[12 hane]` (5); `nakit tahsil` (2); `[9 hane]` (1); `K K İLE TAHSİL` (1) |
    | Rest·Altın | 0.1% | 3 | `MUSTAFA KARACA` (2); `18.05 DE HAZIR OLSUN` (1); `100 GRAM PASTIRMA` (1) |
    | Sip·V1 | 39.1% | 26 | `WEB TEST - silinebilir` (2); `WEB TEST - silinebilir (alis KDV dahil)` (1); `WEB TEST - silinebilir (satis irsaliye)` (1); `WEB TEST - silinebilir (alis stok yonu)` (1); `mobil alış irsaliye` (1); `mobil satış irsaliye` (1); `WEB TEST mobil-gibi siparisten fatura - silinebilir` (1); `WEB TEST mobil-gibi alis - silinebilir` (1) |
    | Rest·V2 | 92.3% | 108 | `Masa SALON - 2 siparişi - GARSON` (372); `Masa SALON - 4 siparişi - GARSON` (367); `Masa SALON - 3 siparişi - GARSON` (345); `Masa SALON - 8 siparişi - GARSON` (319); `Masa SALON - 7 siparişi - GARSON` (314); `Masa SALON - 6 siparişi - GARSON` (304); `Masa SALON - 1 siparişi - GARSON` (258); `Masa SALON - 5 siparişi - GARSON` (173) |
    | Mezb·V3 | 15.4% | 2 | `00002 nolu mustahsil için fason kesim hizmet faturası` (1); `00001 nolu mustahsil için fason kesim hizmet faturası` (1) |
    | Topt·V8 | 29.7% | 828 | `GÜRKAN` (18); `FORMET` (17); `BC` (16); `PALET DARASI:20 KG` (10); `bc` (10); `palet darası düşülmüştür.` (9); `ADANA` (7); `BURDUR` (7) |
    | eTic·Adım | 77.6% | 3143 | `[11 hane]` (2189); `[10 hane]` (188); `[12 hane]` (80); `[9 hane]` (9); `BERFİN HANIM BİLGİSİ DAHİLİNDE` (3); `SİP NO:[10 hane]` (3); `BERFİN HANIM BİLGİSİ` (3); `849 id li fason fişine ait` (3) |
    | eTic·DBMob | 74.9% | 4062 | `[11 hane]` (2611); `[10 hane]` (1181); `[9 hane]` (214); `[12 hane]` (58); `Mersin` (4); `MÜBERRA HANIM ALDI` (2); `mikrofon` (1); `5 sm 5 ipone` (1) |
    | Ürt·Elitra | 9.1% | 235 | `KONTROL ET` (27); `orçun-yunanistan-otoban` (16); `NUMUNE` (13); `FİYAT HATALI` (10); `KDV` (8); `kontrol et` (7); `orçun-yunanistan-yemek` (7); `orçun-yunanistan- yemek` (7) |
    | Ürt·Zelmira | 5.9% | 80 | `ELBİSTAN` (13); `MOBIL ASSISTANCE SERVİS HİZMETLERİ DENETİM DANIŞMANLIK TİCAR…` (7); `YÜCELLER` (4); `TEMPERLİ FÜME CAM` (2); `3 KAPAKLI DOLAP-KARYOLA-ÇALIŞMA-ŞİFONYER-KOMODİN-KİTAPLIK` (2); `RENGA TURİZM OTELCİLİK SANAYİ VE TİCARET LTD.ŞTİ.` (2); `VATAN BİLGİSAYAR SANAYİ VE TİCARET ANONİM ŞİRKETİ` (1); `KOMODİN EKSİK` (1) |
    | Ürt·Brango | 31.2% | 694 | `2026 YILI MART AYI MAAŞ TAHAKKUKU` (83); `2026 YILI ŞUBAT AYI MAAŞ TAHAKKUKU` (82); `2026 YILI TEMMUZ AYI MAAŞ TAHAKKUKU` (81); `2026 YILI EYLÜL AYI MAAŞ TAHAKKUKU` (80); `2026 YILI EKİM AYI MAAŞ TAHAKKUKU` (79); `2026 YILI HAZİRAN AYI MAAŞ TAHAKKUKU` (79); `2026 YILI MAYIS AYI MAAŞ TAHAKKUKU` (78); `2026 YILI NİSAN AYI MAAŞ TAHAKKUKU` (75) |

??? abstract "MASRAF"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 0 | min `0` · max `6300` |

??? abstract "INDIRIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 15.8% | 493 | `436.36` (26); `454.54` (11); `109.09` (9); `52.5` (7); `236.36` (7); `363.63` (7); `509.09` (7); `400` (6) |
    | Rest·Altın | 78.9% | 227 | `0.01` (1125); `22.74` (604); `45.47` (391); `22.73` (386); `45.46` (304); `54.56` (232); `54.55` (116); `27.74` (50) |
    | Sip·V1 | 21.7% | 2 | `200` (12); `181.82` (3) |
    | Rest·V2 | 59.8% | 172 | `22.73` (1074); `45.45` (847); `68.18` (364); `45.46` (338); `90.91` (167); `68.19` (85); `113.64` (50); `136.36` (37) |
    | Mezb·V3 | 7.7% | 1 | `242.47` (1) |
    | Topt·V8 | 0.1% | 5 | `2667.5` (1); `2008.86` (1); `1289.45` (1); `1005.74` (1); `271.47` (1) |
    | eTic·Adım | 0.9% | 88 | `900` (2); `5000` (2); `293.08` (2); `312.51` (2); `1240` (1); `7999.99` (1); `11600` (1); `3500` (1) |
    | eTic·DBMob | 0.5% | 1 | `8.3331` (1) |
    | Ürt·Elitra | 23.8% | 730 | `10455` (26); `9750` (15); `10650` (9); `9990` (8); `6300` (8); `7800` (8); `5400` (7); `6855` (6) |
    | Ürt·Zelmira | 33.1% | 500 | `22000` (10); `11155` (5); `7700` (5); `9350` (4); `28088.75` (4); `23000` (4); `13200` (4); `38830` (4) |
    | Ürt·Brango | 0.3% | 11 | `217.8` (1); `118.8` (1); `19540.5` (1); `11995.2` (1); `19.75` (1); `12.4` (1); `292590.25` (1); `20` (1) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 1772 | `158.17` (668); `158.55` (310); `318.17` (114); `441.66` (113); `1224.99` (59); `109.93` (56); `316.35` (53); `249.99` (48) |
    | Rest·Altın | 100.0% | 1406 | `195.46` (103); `313.64` (80); `172.73` (62); `313.65` (60); `1390.93` (52); `627.29` (45); `695.47` (42); `627.28` (42) |
    | Sip·V1 | 98.6% | 25 | `2000` (14); `1010` (8); `2832` (7); `1000` (4); `100` (4); `3287` (3); `1818.18` (3); `3155` (3) |
    | Rest·V2 | 100.0% | 1977 | `1318.18` (78); `1454.54` (44); `1363.64` (43); `1340.91` (38); `1363.63` (37); `1318.19` (35); `1418.18` (34); `1409.09` (33) |
    | Mezb·V3 | 76.9% | 9 | `1` (2); `2550` (1); `30` (1); `45` (1); `7.92` (1); `495.05` (1); `792.08` (1); `2374.25` (1) |
    | Topt·V8 | 99.7% | 2835 | `9666.67` (60); `19816.67` (28); `0.83` (18); `21266.67` (16); `1500` (15); `25520` (15); `8700` (14); `3000` (13) |
    | eTic·Adım | 99.5% | 2844 | `1086.35` (42); `150` (40); `833.33` (30); `2500` (30); `1028.17` (27); `600` (22); `6270.9` (21); `120` (20) |
    | eTic·DBMob | 100.0% | 2380 | `74.25` (115); `74.17` (78); `70.13` (69); `82.5` (61); `63.04` (55); `51.46` (47); `38.87` (46); `34.41` (43) |
    | Ürt·Elitra | 99.0% | 2815 | `200` (46); `400` (33); `800` (29); `600` (28); `65000` (27); `69700` (27); `170` (25); `2000` (21) |
    | Ürt·Zelmira | 99.8% | 1334 | `750` (23); `40000` (16); `1500` (14); `3000` (12); `4000` (10); `500` (9); `6000` (9); `1386` (8) |
    | Ürt·Brango | 99.3% | 3472 | `4000` (38); `3000` (33); `5000` (28); `35000` (26); `500` (25); `3480` (23); `10000` (23); `75000` (22) |

??? abstract "NETBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.0% | 1627 | `173.99` (668); `174.4` (310); `349.99` (143); `529.99` (113); `1224.99` (60); `131.91` (56); `347.98` (53); `959.99` (49) |
    | Rest·Altın | 94.4% | 676 | `190` (127); `320` (102); `215` (78); `345` (65); `640` (56); `380` (56); `1480` (53); `650` (46) |
    | Sip·V1 | 73.9% | 23 | `3115.2` (7); `1980` (7); `1212` (7); `3615.7` (3); `100` (3); `6362.4` (3); `6585.7` (2); `3470.5` (2) |
    | Rest·V2 | 98.9% | 873 | `1500` (89); `1450` (87); `1400` (80); `1425` (80); `1475` (77); `1550` (65); `1600` (58); `1525` (54) |
    | Mezb·V3 | 76.9% | 9 | `1.18` (2); `2802` (1); `30` (1); `45` (1); `8` (1); `500` (1); `800` (1); `2300` (1) |
    | Topt·V8 | 67.7% | 2094 | `1` (15); `1749.6` (8); `73200` (6); `27000` (6); `3780` (5); `3600` (5); `113088` (5); `24516` (5) |
    | eTic·Adım | 77.5% | 1688 | `1194.99` (42); `1130.99` (27); `6897.99` (21); `2497.99` (18); `975.99` (16); `4998` (16); `7632.64` (16); `1660.97` (16) |
    | eTic·DBMob | 93.7% | 2161 | `89.1` (115); `89` (78); `84.15` (69); `99` (61); `75.65` (55); `61.75` (47); `46.64` (46); `41.29` (43) |
    | Ürt·Elitra | 35.2% | 994 | `69700` (21); `65000` (20); `71000` (13); `36000` (13); `67200` (12); `52500` (11); `2000` (9); `2400` (9) |
    | Ürt·Zelmira | 43.3% | 634 | `3000` (12); `18000` (10); `1500` (8); `7500` (6); `6000` (6); `6300` (5); `8245` (4); `17000` (4) |
    | Ürt·Brango | 16.6% | 685 | `2280000` (9); `840000` (6); `1312698` (5); `900000` (5); `15000` (4); `10800` (4); `1080000` (4); `5000` (4) |

??? abstract "NETALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.8% | 111 | `1919.99` (4); `26.38` (3); `835.99` (2); `900` (2); `196.68` (2); `1759.99` (2); `499` (2); `9601.62` (2) |
    | Sip·V1 | 24.6% | 10 | `1980` (5); `1200` (2); `1800` (2); `2200` (2); `1000` (1); `1500` (1); `3470.5` (1); `1212` (1) |
    | Topt·V8 | 32.0% | 783 | `11600` (70); `25520` (31); `23780` (28); `12180` (21); `1800` (15); `10440` (13); `2400` (12); `600` (10) |
    | eTic·Adım | 21.9% | 1239 | `150` (39); `3000` (34); `1000` (31); `600` (22); `120` (20); `300` (12); `1200` (12); `4485` (12) |
    | eTic·DBMob | 6.2% | 128 | `15` (3); `4850` (2); `40` (2); `21` (2); `12` (2); `550` (2); `200` (2); `2000` (2) |
    | Ürt·Elitra | 63.8% | 2004 | `240` (43); `480` (28); `204` (25); `192` (19); `800` (17); `720` (15); `12000` (12); `1000` (11) |
    | Ürt·Zelmira | 56.4% | 799 | `750` (23); `4000` (10); `3000` (9); `1500` (9); `500` (9); `1663.2` (8); `350` (8); `2000` (7) |
    | Ürt·Brango | 82.7% | 2942 | `4000` (33); `3000` (30); `35000` (24); `3480` (23); `500` (23); `75000` (22); `5000` (21); `90000` (20) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (69) |
    | Rest·V2 | 100.0% | 1 | `TL` (5000) |
    | Mezb·V3 | 100.0% | 1 | `TL` (13) |
    | Topt·V8 | 100.0% | 2 | `TL` (3521); `$` (3) |
    | eTic·Adım | 99.7% | 3 | `TL` (4839); `$` (114); `€` (4) |
    | eTic·DBMob | 100.0% | 2 | `TL` (4679); `$` (321) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (3215); `$` (613); `€` (145) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (1732); `$` (14); `€` (10) |
    | Ürt·Brango | 100.0% | 3 | `TL` (4851); `$` (125); `€` (24) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.1% | 1 | `1` (23) |
    | Mezb·V3 | 23.1% | 1 | `1` (3) |
    | Topt·V8 | 0.1% | 4 | `1` (2); `34.2248` (1); `33.9473` (1); `34.15091` (1) |
    | eTic·Adım | 56.9% | 72 | `1` (2271); `47.9504` (8); `48.1157` (7); `46.8367` (6); `48.6654` (5); `47.5352` (5); `49.3929` (4); `48.2943` (3) |
    | eTic·DBMob | 13.3% | 54 | `1` (44); `48.4777` (43); `49.578` (28); `49.7892` (17); `48.878` (16); `48.5178` (13); `50.0724` (11); `48.3195` (11) |
    | Ürt·Elitra | 39.9% | 383 | `1` (827); `46.9966` (9); `50.283` (8); `49.6281` (8); `49.7892` (7); `48.6992` (7); `44.8908` (7); `50.0724` (6) |
    | Ürt·Zelmira | 1.4% | 24 | `50` (1); `56.182` (1); `49.6` (1); `45.5` (1); `43.1` (1); `55.56` (1); `49.2` (1); `49.3` (1) |
    | Ürt·Brango | 12.8% | 105 | `1` (456); `47.0517` (7); `47.9662` (4); `49.7892` (3); `55.7542` (3); `49.4463` (3); `49.4204` (3); `47.9329` (3) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.1% | 1 | `1` (23) |
    | Mezb·V3 | 15.4% | 1 | `1` (2) |
    | Topt·V8 | 0.1% | 1 | `1` (2) |
    | eTic·Adım | 24.9% | 30 | `1` (2271); `48.6654` (4); `46.8204` (2); `50.0743` (1); `49.4204` (1); `49.0623` (1); `48.9514` (1); `49.216` (1) |
    | eTic·DBMob | 13.3% | 54 | `1` (44); `48.4777` (43); `49.578` (28); `49.7892` (17); `48.878` (16); `48.5178` (13); `50.0724` (11); `48.3195` (11) |
    | Ürt·Elitra | 29.2% | 233 | `1` (836); `50.283` (8); `49.7892` (5); `49.6281` (5); `49.0348` (5); `48.878` (4); `52.9771` (4); `55.5676` (3) |
    | Ürt·Zelmira | 1.3% | 22 | `49.6` (1); `45.5` (1); `43.1` (1); `55.56` (1); `49.2` (1); `49.3` (1); `48.8` (1); `56.2` (1) |
    | Ürt·Brango | 10.5% | 33 | `1` (456); `48.0982` (2); `47.9329` (2); `47.9662` (2); `47.897` (2); `45.0661` (2); `55.7542` (1); `49.654` (1) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.0% | 1627 | `173.99` (668); `174.4` (310); `349.99` (143); `529.99` (113); `1224.99` (60); `131.91` (56); `347.98` (53); `959.99` (49) |
    | Rest·Altın | 94.4% | 676 | `190` (127); `320` (102); `215` (78); `345` (65); `640` (56); `380` (56); `1480` (53); `650` (46) |
    | Sip·V1 | 73.9% | 23 | `3115.2` (7); `1980` (7); `1212` (7); `3615.7` (3); `100` (3); `6362.4` (3); `6585.7` (2); `3470.5` (2) |
    | Rest·V2 | 98.9% | 873 | `1500` (89); `1450` (87); `1400` (80); `1425` (80); `1475` (77); `1550` (65); `1600` (58); `1525` (54) |
    | Mezb·V3 | 69.2% | 9 | `2802` (1); `30` (1); `45` (1); `1.18` (1); `8` (1); `500` (1); `800` (1); `2300` (1) |
    | Topt·V8 | 67.7% | 2094 | `1` (15); `1749.6` (8); `73200` (6); `27000` (6); `3780` (5); `3600` (5); `113088` (5); `24516` (5) |
    | eTic·Adım | 77.5% | 1694 | `1194.99` (42); `1130.99` (27); `6897.99` (21); `2497.99` (18); `975.99` (16); `4998` (16); `7632.64` (16); `1660.97` (16) |
    | eTic·DBMob | 93.7% | 2238 | `89.1` (115); `89` (78); `84.15` (69); `99` (61); `75.65` (55); `61.75` (47); `46.64` (46); `41.29` (43) |
    | Ürt·Elitra | 35.2% | 1116 | `59245` (22); `55250` (15); `30600` (10); `2000` (9); `60350` (9); `2400` (8); `56610` (8); `50000` (8) |
    | Ürt·Zelmira | 43.3% | 637 | `3000` (12); `18000` (10); `1500` (8); `7500` (6); `6000` (6); `6300` (5); `8245` (4); `17000` (4) |
    | Ürt·Brango | 16.6% | 691 | `2280000` (9); `840000` (6); `1312698` (5); `900000` (5); `15000` (4); `10800` (4); `1080000` (4); `6500` (3) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.8% | 111 | `1919.99` (4); `26.38` (3); `835.99` (2); `900` (2); `196.68` (2); `1759.99` (2); `499` (2); `9601.62` (2) |
    | Sip·V1 | 24.6% | 10 | `1980` (5); `1200` (2); `1800` (2); `2200` (2); `1000` (1); `1500` (1); `3470.5` (1); `1212` (1) |
    | Topt·V8 | 32.0% | 784 | `11600` (70); `25520` (31); `23780` (28); `12180` (21); `1800` (15); `10440` (13); `2400` (12); `600` (10) |
    | eTic·Adım | 22.0% | 1253 | `150` (39); `3000` (34); `1000` (31); `600` (22); `120` (20); `300` (12); `1200` (12); `4485` (12) |
    | eTic·DBMob | 6.2% | 135 | `4850` (2); `550` (2); `62.85` (1); `15350` (1); `14450` (1); `10500` (1); `9300` (1); `6831.04` (1) |
    | Ürt·Elitra | 63.8% | 2021 | `240` (43); `480` (27); `204` (25); `192` (19); `800` (17); `720` (15); `12000` (12); `1000` (11) |
    | Ürt·Zelmira | 56.4% | 799 | `750` (23); `4000` (10); `3000` (9); `1500` (9); `500` (9); `1663.2` (8); `350` (8); `2000` (7) |
    | Ürt·Brango | 82.7% | 2968 | `4000` (33); `3000` (29); `35000` (24); `3480` (23); `500` (23); `75000` (22); `90000` (20); `5000` (20) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.0% | 1627 | `173.99` (668); `174.4` (310); `349.99` (143); `529.99` (113); `1224.99` (60); `131.91` (56); `347.98` (53); `959.99` (49) |
    | Rest·Altın | 94.4% | 676 | `190` (127); `320` (102); `215` (78); `345` (65); `640` (56); `380` (56); `1480` (53); `650` (46) |
    | Sip·V1 | 73.9% | 23 | `3115.2` (7); `1980` (7); `1212` (7); `3615.7` (3); `100` (3); `6362.4` (3); `6585.7` (2); `3470.5` (2) |
    | Rest·V2 | 98.9% | 873 | `1500` (89); `1450` (87); `1400` (80); `1425` (80); `1475` (77); `1550` (65); `1600` (58); `1525` (54) |
    | Mezb·V3 | 69.2% | 9 | `2802` (1); `30` (1); `45` (1); `1.18` (1); `8` (1); `500` (1); `800` (1); `2300` (1) |
    | Topt·V8 | 67.7% | 2094 | `1` (15); `1749.6` (8); `73200` (6); `27000` (6); `3780` (5); `3600` (5); `113088` (5); `24516` (5) |
    | eTic·Adım | 77.5% | 1694 | `1194.99` (42); `1130.99` (27); `6897.99` (21); `2497.99` (18); `975.99` (16); `4998` (16); `7632.64` (16); `1660.97` (16) |
    | eTic·DBMob | 93.7% | 2161 | `89.1` (115); `89` (78); `84.15` (69); `99` (61); `75.65` (55); `61.75` (47); `46.64` (46); `41.29` (43) |
    | Ürt·Elitra | 35.2% | 1101 | `59245` (22); `55250` (15); `30600` (10); `60350` (9); `2000` (8); `2400` (8); `56610` (8); `50000` (8) |
    | Ürt·Zelmira | 43.3% | 634 | `3000` (12); `18000` (10); `1500` (8); `7500` (6); `6000` (6); `6300` (5); `8245` (4); `17000` (4) |
    | Ürt·Brango | 16.6% | 691 | `2280000` (9); `840000` (6); `1312698` (5); `900000` (5); `15000` (4); `10800` (4); `1080000` (4); `6500` (3) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.8% | 111 | `1919.99` (4); `26.38` (3); `835.99` (2); `900` (2); `196.68` (2); `1759.99` (2); `499` (2); `9601.62` (2) |
    | Sip·V1 | 24.6% | 10 | `1980` (5); `1200` (2); `1800` (2); `2200` (2); `1000` (1); `1500` (1); `3470.5` (1); `1212` (1) |
    | Topt·V8 | 32.0% | 784 | `11600` (70); `25520` (31); `23780` (28); `12180` (21); `1800` (15); `10440` (13); `2400` (12); `600` (10) |
    | eTic·Adım | 22.0% | 1253 | `150` (39); `3000` (34); `1000` (31); `600` (22); `120` (20); `300` (12); `1200` (12); `4485` (12) |
    | eTic·DBMob | 6.2% | 128 | `15` (3); `4850` (2); `40` (2); `21` (2); `12` (2); `550` (2); `200` (2); `2000` (2) |
    | Ürt·Elitra | 63.8% | 2019 | `240` (43); `480` (27); `204` (25); `192` (19); `800` (17); `720` (15); `12000` (12); `1000` (11) |
    | Ürt·Zelmira | 56.4% | 799 | `750` (23); `4000` (10); `3000` (9); `1500` (9); `500` (9); `1663.2` (8); `350` (8); `2000` (7) |
    | Ürt·Brango | 82.7% | 2967 | `4000` (33); `3000` (29); `35000` (24); `3480` (23); `500` (23); `75000` (22); `90000` (20); `5000` (20) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (5000) |
    | Sip·V1 | 100.0% | 1 | `TL` (69) |
    | Rest·V2 | 100.0% | 1 | `TL` (5000) |
    | Mezb·V3 | 84.6% | 1 | `TL` (11) |
    | Topt·V8 | 100.0% | 1 | `TL` (3524) |
    | eTic·Adım | 100.0% | 1 | `TL` (5000) |
    | eTic·DBMob | 100.0% | 2 | `TL` (4678); `$` (322) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (3644); `$` (198); `€` (131) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (1734); `$` (13); `€` (9) |
    | Ürt·Brango | 100.0% | 2 | `TL` (4964); `$` (36) |

??? abstract "DRM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.5% | 1 | `F` (4995) |
    | Rest·Altın | 100.0% | 1 | `F` (5000) |
    | Sip·V1 | 55.1% | 1 | `F` (38) |
    | Rest·V2 | 100.0% | 1 | `F` (5000) |
    | Mezb·V3 | 100.0% | 1 | `F` (13) |
    | Topt·V8 | 99.9% | 1 | `F` (3521) |
    | eTic·Adım | 98.8% | 1 | `F` (4922) |
    | eTic·DBMob | 99.8% | 1 | `F` (4995) |
    | Ürt·Elitra | 100.0% | 1 | `F` (3973) |
    | Ürt·Zelmira | 99.8% | 1 | `F` (1752) |
    | Ürt·Brango | 99.8% | 1 | `F` (4997) |

??? abstract "TEVKIFAT_KDVSI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `0` · max `956.36` |
    | eTic·Adım | 0.5% | 36 | `12380.72` (1); `322.04` (1); `1308.09` (1); `240.38` (1); `1784` (1); `213.38` (1); `238.36` (1); `243.8` (1) |
    | Ürt·Elitra | 0.0% | 1 | `315` (1) |
    | Ürt·Brango | 0.7% | 30 | `109360` (1); `118608` (1); `320812` (1); `215200` (1); `302528` (1); `323040` (1); `293312` (1); `304576` (1) |

??? abstract "TEVKIFAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.5% | 1 | `1` (36) |
    | Ürt·Elitra | 0.0% | 1 | `1` (1) |
    | Ürt·Brango | 0.7% | 1 | `1` (31) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 24.7% | 3 | `Satış Faturası` (940); `Satış İade Faturası` (64); `Konsinye Çıkış` (3) |
    | Rest·Altın | 100.0% | 1 | `Satış Faturası` (5000) |
    | Sip·V1 | 44.9% | 5 | `Satış` (18); `Alış` (10); `Satış Faturası` (1); `Alış İade` (1); `Satış İade` (1) |
    | Rest·V2 | 94.6% | 1 | `Satış Faturası` (4223) |
    | Mezb·V3 | 69.2% | 3 | `Satış Faturası` (4); `Satış` (3); `IR_Satis` (2) |
    | Topt·V8 | 1.2% | 5 | `Satış Faturası` (19); `Satış` (18); `Satış İade Faturası` (3); `Konsinye Çıkış` (1); `Alış` (1) |
    | eTic·Adım | 44.6% | 2 | `Alış` (655); `Satış` (550) |
    | eTic·DBMob | 0.7% | 1 | `Satış` (7) |
    | Ürt·Elitra | 26.9% | 1 | `Satış` (1070) |
    | Ürt·Brango | 0.2% | 1 | `Satış` (2) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 690 | `TR***` (3054); `HE***` (837); `ME*** NA*** SA***` (113); `YA*** PE*** NA*** SA***` (45); `TI***` (22); `DS*** Gr*** Da*** İl***` (18); `Sp*** Ay*** Sa*** ve***` (8); `ID***` (6) |
    | Rest·Altın | 100.0% | 28 | `PE*** SA***` (4881); `Mu*** Ka***` (28); `İh*** Sa***` (25); `Ke*** Al***` (11); `Ha*** He***` (6); `Ha*** Bi***` (5); `Mu*** Ah*** Ün***` (5); `Ha*** be***` (4) |
    | Sip·V1 | 100.0% | 20 | `Zİ*** EV*** GE***` (33); `KI*** MO*** -*** AD***` (8); `ÜÇ*** MO*** VE*** DA***` (3); `BA*** GI***` (3); `YI*** Tİ*** YI***` (3); `AB*** ÖR***` (2); `AB*** KE*** TE*** SA***` (2); `AB*** AY***` (2) |
    | Rest·V2 | 100.0% | 1 | `PE***` (5000) |
    | Mezb·V3 | 100.0% | 6 | `Sİ*** AY***` (6); `AH*** AÇ*** ET***` (2); `AL*** KA***` (2); `İB*** KO***` (1); `AH*** CA***` (1); `AR*** CA*** ER***` (1) |
    | Topt·V8 | 100.0% | 285 | `ŞE*** AR*** NA***` (335); `EN*** AM*** GI*** İN***` (181); `PL*** Kİ*** MA*** VE***` (98); `GL*** HI*** SA***` (79); `Sİ*** KA*** SA*** VE***` (78); `TÜ*** DI*** Tİ*** Lİ***` (76); `EM*** MA*** AM*** İM***` (74); `YA*** AM*** KA*** BO***` (72) |
    | eTic·Adım | 100.0% | 344 | `TR***` (2189); `TE*** YA*** US***` (388); `DS*** Gr*** Da*** İl***` (252); `HE***` (188); `SA*** ME***` (120); `BO*** SE*** SI*** FA***` (112); `BO*** GR*** MA*** PA***` (103); `EP***` (76) |
    | eTic·DBMob | 100.0% | 85 | `TR***` (2645); `HE***` (1186); `ME*** PE*** SA***` (525); `PA***` (216); `N1***` (58); `ER*** GI*** Bİ*** ME***` (46); `GÜ*** EL*** GS***` (46); `HA*** Bİ*** A.***` (27) |
    | Ürt·Elitra | 100.0% | 387 | `ÇO*** YA*** NA*** LO***` (256); `GÖ*** İH*** MA*** GI***` (149); `FE*** EL*** EN*** MO***` (144); `BY*** TE*** İN*** İT***` (138); `ŞA*** BE*** İS***` (111); `MA*** PA***` (81); `KA*** TE*** TU*** YA***` (77); `HA*** DO***` (70) |
    | Ürt·Zelmira | 100.0% | 164 | `LA*** OR*** A.***` (146); `Mİ*** BE*** MU*** BE***` (106); `İL*** Bİ***` (88); `PE*** AM*** KA*** OL***` (70); `Sİ*** DT*** LT***` (68); `GÜ*** HI*** GÜ***` (58); `AH*** Kİ***` (55); `MO*** HO*** /*** Ha***` (54) |
    | Ürt·Brango | 100.0% | 383 | `MU*** SA***` (891); `FA*** İŞ*** HA*** KA***` (361); `TA*** AH*** VE*** ÇE***` (173); `FA*** İŞ*** HA*** MO***` (152); `FA*** İŞ*** ME*** İB***` (142); `TA*** AH*** NA***` (124); `GÜ*** GÜ*** MÜ*** LT***` (123); `VE*** DA*** AL*** BR***` (91) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4235 | min `00:00:00` · max `23:59:59` |
    | Rest·Altın | 100.0% | 866 | min `05:42:00` · max `22:14:00` |
    | Sip·V1 | 100.0% | 64 | min `10:53:53` · max `20:17:52` |
    | Rest·V2 | 100.0% | 4527 | min `00:00:05` · max `23:59:32` |
    | Mezb·V3 | 100.0% | 9 | min `08:54:28` · max `18:11:28` |
    | Topt·V8 | 100.0% | 3346 | min `08:04:37` · max `21:58:44` |
    | eTic·Adım | 100.0% | 4465 | min `00:00:00` · max `23:59:59` |
    | eTic·DBMob | 100.0% | 3818 | min `00:00:00` · max `23:59:59` |
    | Ürt·Elitra | 100.0% | 3707 | min `07:33:47` · max `18:20:30` |
    | Ürt·Zelmira | 100.0% | 1702 | min `07:33:49` · max `17:30:11` |
    | Ürt·Brango | 100.0% | 4625 | min `00:07:15` · max `23:49:52` |

??? abstract "ACIKLAMA2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.0% | 3916 | `[10 haneli numara]` (3884); `19***` (22); `[8 haneli numara]` (6); `Ha*** Cö***` (1); `c7***` (1); `22*** /*** 16***` (1); `AB*** YI***` (1) |
    | Rest·V2 | 0.0% | 1 | `mo***` (1) |
    | eTic·Adım | 67.7% | 2390 | `[1*** ha***` (2189); `E-*** AV***` (76); `[8*** ha***` (38); `GÖ*** UL***` (5); `ca*** ka***` (2); `yb*** yb***` (2); `ha*** ge***` (2); `Oz*** At***` (2) |
    | eTic·DBMob | 74.0% | 3998 | `[1*** ha***` (3792); `d0***` (1); `83***` (1); `d8***` (1); `6f***` (1); `a2***` (1); `ea***` (1); `c2***` (1) |
    | Ürt·Brango | 0.2% | 2 | `Fe*** KA*** /*** [1***` (1); `FI*** KA*** /*** [1***` (1) |

??? abstract "ACIKLAMA3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 96.0% | 3891 | `[16 haneli numara]` (3053); `Hı*** Sa***` (1004); `[14 haneli numara]` (831); `[15 haneli numara]` (5); `PZ***` (1) |
    | Rest·Altın | 46.7% | 1 | `Ad***` (2497) |
    | Sip·V1 | 92.8% | 8 | `Mo*** ge*** fa***` (20); `Mo*** ge*** ir***` (13); `We*** ge*** ir***` (9); `We*** ge*** fa***` (9); `We*** ge*** al*** fa***` (6); `We*** ge*** al*** ir***` (3); `Mo*** ge*** al*** ir***` (3); `We*** ge*** ko***` (1) |
    | Rest·V2 | 63.5% | 1 | `Ad***` (3575) |
    | Mezb·V3 | 46.2% | 3 | `Ad***` (4); `Mo*** ge*** fa***` (1); `Sa***` (1) |
    | Topt·V8 | 0.6% | 2 | `Hı*** Sa***` (19); `Ad***` (2) |
    | eTic·Adım | 65.1% | 2253 | `[1*** ha***` (2192); `.***` (226); `PZ*** ha***` (9); `PT***` (3) |
    | eTic·DBMob | 74.5% | 4054 | `[1*** ha***` (3848); `PZ*** ha***` (214) |
    | Ürt·Brango | 0.2% | 2 | `38*** AL*** 27*** /***` (1); `17*** KN*** 48*** /***` (1) |

??? abstract "ACIKLAMA4"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 46.5% | 1 | `AdisyonFisi` (2469) |
    | Rest·V2 | 63.5% | 1 | `AdisyonFisi` (3575) |
    | Mezb·V3 | 46.2% | 2 | `AdisyonFisi` (4); `Fason` (2) |
    | Topt·V8 | 0.1% | 2 | `AdisyonFisi` (2); `BekletilenSatis` (1) |

??? abstract "OTV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.0% | 4 | `3858.14` (1); `134.44` (1); `46.04` (1); `759.78` (1) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 2 | min `1` · max `2` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 99.5% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `2` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 2 | min `1` · max `2` |

??? abstract "VADESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.0% | 0 | min `2026-09-08T00:00:00` · max `2026-09-08T00:00:00` |
    | Sip·V1 | 84.1% | 8 | min `2026-09-14T00:00:00` · max `2026-11-14T00:00:00` |
    | Rest·V2 | 0.0% | 1 | min `2026-04-03T00:00:00` · max `2026-04-03T00:00:00` |
    | Mezb·V3 | 7.7% | 1 | min `2026-11-14T00:00:00` · max `2026-11-14T00:00:00` |
    | Topt·V8 | 16.3% | 152 | min `2024-02-16T00:00:00` · max `2025-05-01T00:00:00` |
    | eTic·Adım | 1.1% | 49 | min `2026-02-01T00:00:00` · max `2027-01-11T00:00:00` |
    | Ürt·Elitra | 3.2% | 48 | min `2026-02-06T00:00:00` · max `2026-12-11T00:00:00` |
    | Ürt·Brango | 0.1% | 7 | min `2026-05-03T00:00:00` · max `2026-11-29T00:00:00` |

??? abstract "HAREKETTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 31.9% | 1 | `1` (22) |
    | Mezb·V3 | 30.8% | 1 | `1` (4) |
    | Topt·V8 | 0.6% | 1 | `1` (20) |
    | eTic·Adım | 7.4% | 1 | `1` (639) |
    | Ürt·Elitra | 26.9% | 1 | `1` (1069) |
    | Ürt·Brango | 0.2% | 1 | `1` (2) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 7 | `IR_Satis` (3935); `FT_Satis` (938); `FT_SatisIade` (64); `IR_Alis` (49); `IR_SatisIade` (9); `IR_KonsinyeCikis` (3); `IR_AlisIade` (2) |
    | Rest·Altın | 100.0% | 2 | `FT_Satis` (4993); `IR_Satis` (7) |
    | Sip·V1 | 100.0% | 5 | `IR_Satis` (47); `IR_Alis` (15); `IR_AlisIade` (3); `IR_SatisIade` (3); `IR_KonsinyeCikis` (1) |
    | Rest·V2 | 100.0% | 2 | `FT_Satis` (4116); `IR_Satis` (884) |
    | Mezb·V3 | 100.0% | 4 | `IR_Satis` (6); `IR_Mustahsil` (3); `Satış Irsaliyesi` (2); `FT_Satis` (2) |
    | Topt·V8 | 100.0% | 6 | `IR_Satis` (2367); `IR_Alis` (1126); `FT_Satis` (17); `IR_AlisIade` (10); `FT_SatisIade` (3); `IR_KonsinyeCikis` (1) |
    | eTic·Adım | 100.0% | 4 | `IR_Satis` (3156); `IR_Alis` (1834); `IR_SatisIade` (9); `IR_AlisIade` (1) |
    | eTic·DBMob | 100.0% | 4 | `IR_Satis` (4834); `IR_Alis` (95); `IR_SatisIade` (42); `IR_AlisIade` (29) |
    | Ürt·Elitra | 100.0% | 4 | `IR_Alis` (2543); `IR_Satis` (1365); `IR_AlisIade` (43); `IR_SatisIade` (22) |
    | Ürt·Zelmira | 100.0% | 4 | `IR_Alis` (991); `IR_Satis` (758); `IR_AlisIade` (6); `IR_SatisIade` (1) |
    | Ürt·Brango | 100.0% | 4 | `IR_Alis` (4154); `IR_Satis` (834); `IR_SatisIade` (7); `IR_AlisIade` (5) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `2026_11` (4996); `2026_10` (3); `2026_09` (1) |
    | Rest·Altın | 100.0% | 3 | `2026_10` (3305); `2026_11` (1178); `2026_09` (517) |
    | Sip·V1 | 100.0% | 3 | `2026_11` (32); `2026_09` (32); `2026_10` (5) |
    | Rest·V2 | 100.0% | 4 | `2026_05` (2797); `2026_04` (1801); `2026_03` (384); `2026_06` (18) |
    | Mezb·V3 | 61.5% | 1 | `2026_11` (8) |
    | Topt·V8 | 100.0% | 15 | `2024_12` (374); `2024_05` (340); `2024_10` (338); `2024_11` (313); `2024_01` (305); `2024_02` (302); `2024_08` (299); `2024_09` (299) |
    | eTic·Adım | 99.6% | 12 | `2026_07` (1861); `2026_08` (839); `2026_10` (689); `2026_09` (607); `2026_11` (389); `2026_06` (310); `2026_9` (104); `2026_7` (89) |
    | eTic·DBMob | 100.0% | 6 | `2026_10` (1987); `2026_09` (1760); `2026_11` (1063); `2026_08` (187); `2026_07` (2); `2026_9` (1) |
    | Ürt·Elitra | 100.0% | 11 | `2026_03` (433); `2026_01` (428); `2026_07` (412); `2026_06` (412); `2026_08` (408); `2026_04` (395); `2026_02` (392); `2026_09` (345) |
    | Ürt·Zelmira | 100.0% | 11 | `2026_08` (209); `2026_07` (204); `2026_09` (197); `2026_10` (182); `2026_06` (182); `2026_04` (168); `2026_01` (156); `2026_02` (135) |
    | Ürt·Brango | 100.0% | 11 | `2026_07` (709); `2026_04` (670); `2026_08` (640); `2026_09` (630); `2026_06` (612); `2026_10` (607); `2026_05` (535); `2026_03` (350) |

??? abstract "ONAY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 15.4% | 1 | `+` (2) |
    | Topt·V8 | 0.0% | 1 | `+` (1) |
    | Ürt·Zelmira | 0.2% | 1 | `+` (3) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 29.3% | 2 | `Kdv_Dahil` (1004); `Kdv_Haric` (3) |
    | Rest·Altın | 100.0% | 1 | `Kdv_Dahil` (5000) |
    | Sip·V1 | 95.7% | 2 | `Kdv_Dahil` (65); `Kdv_Haric` (1) |
    | Rest·V2 | 96.8% | 1 | `Kdv_Dahil` (4544) |
    | Mezb·V3 | 92.3% | 2 | `Kdv_Haric` (7); `Kdv_Dahil` (5) |
    | Topt·V8 | 72.5% | 2 | `Kdv_Haric` (2488); `Kdv_Dahil` (66) |
    | eTic·Adım | 52.9% | 2 | `Kdv_Haric` (637); `Kdv_Dahil` (568) |
    | eTic·DBMob | 0.8% | 1 | `Kdv_Dahil` (7) |
    | Ürt·Elitra | 64.6% | 2 | `Kdv_Haric` (2498); `Kdv_Dahil` (69) |
    | Ürt·Zelmira | 31.4% | 2 | `Kdv_Dahil` (509); `Kdv_Haric` (43) |
    | Ürt·Brango | 23.9% | 2 | `Kdv_Haric` (1023); `Kdv_Dahil` (1) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 72.5% | 9 | min `31796` · max `42300` |
    | eTic·Adım | 44.2% | 12 | min `146` · max `214` |
    | eTic·DBMob | 73.9% | 4 | min `201` · max `232` |
    | Ürt·Brango | 99.8% | 9 | min `574` · max `633` |

??? abstract "ToplamMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 30 | `1` (3833); `2` (706); `3` (203); `4` (94); `5` (47); `6` (43); `7` (16); `8` (9) |
    | Rest·Altın | 100.0% | 34 | `5` (768); `4` (731); `6` (568); `2` (567); `7` (528); `3` (500); `8` (357); `1` (279) |
    | Sip·V1 | 100.0% | 4 | `1` (55); `2` (9); `3` (4); `4` (1) |
    | Rest·V2 | 100.0% | 59 | `6` (1258); `9` (479); `7` (432); `8` (347); `5` (341); `12` (311); `4` (309); `10` (216) |
    | Mezb·V3 | 92.3% | 8 | `1` (4); `2` (2); `3` (1); `99` (1); `1081` (1); `0.01` (1); `4` (1); `8` (1) |
    | Topt·V8 | 99.9% | 1594 | `1` (686); `1000` (56); `500` (47); `3000` (42); `2000` (39); `5000` (37); `2500` (32); `2` (31) |
    | eTic·Adım | 100.0% | 707 | `1` (2965); `2` (291); `3` (86); `5` (83); `4` (78); `10` (59); `6` (41); `80` (24) |
    | eTic·DBMob | 100.0% | 195 | `1` (3262); `2` (568); `3` (183); `4` (133); `5` (128); `10` (101); `6` (66); `7` (59) |
    | Ürt·Elitra | 100.0% | 811 | `1` (1452); `2` (335); `3` (203); `4` (150); `5` (97); `6` (93); `10` (80); `8` (71) |
    | Ürt·Zelmira | 100.0% | 366 | `1` (498); `2` (167); `3` (107); `4` (98); `5` (68); `6` (46); `7` (29); `8` (29) |
    | Ürt·Brango | 100.0% | 879 | `1` (1890); `2` (535); `3` (81); `100` (74); `200` (51); `6` (47); `160` (45); `4` (41) |

??? abstract "ToplamReferansMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 30 | `1` (3833); `2` (706); `3` (203); `4` (94); `5` (47); `6` (42); `7` (16); `8` (9) |
    | Rest·Altın | 100.0% | 34 | `5` (768); `4` (731); `6` (568); `2` (567); `7` (528); `3` (500); `8` (357); `1` (279) |
    | Sip·V1 | 100.0% | 4 | `1` (55); `2` (9); `3` (4); `4` (1) |
    | Rest·V2 | 100.0% | 59 | `6` (1258); `9` (479); `7` (432); `8` (347); `5` (341); `12` (311); `4` (309); `10` (216) |
    | Mezb·V3 | 76.9% | 7 | `1` (4); `2` (1); `99` (1); `1081` (1); `0.01` (1); `4` (1); `8` (1) |
    | Topt·V8 | 99.9% | 1594 | `1` (686); `1000` (56); `500` (47); `3000` (42); `2000` (39); `5000` (37); `2500` (32); `2` (31) |
    | eTic·Adım | 91.3% | 225 | `1` (3107); `2` (354); `4` (122); `3` (122); `5` (59); `6` (42); `7` (34); `8` (16) |
    | eTic·DBMob | 100.0% | 195 | `1` (3262); `2` (568); `3` (183); `4` (133); `5` (128); `10` (101); `6` (66); `7` (59) |
    | Ürt·Elitra | 70.7% | 808 | `1` (498); `2` (271); `3` (167); `4` (124); `5` (82); `6` (77); `10` (75); `8` (59) |
    | Ürt·Zelmira | 81.4% | 339 | `1` (254); `2` (140); `3` (107); `4` (86); `5` (66); `6` (44); `8` (28); `7` (27) |
    | Ürt·Brango | 37.9% | 542 | `1` (220); `2` (75); `100` (57); `200` (41); `160` (36); `3` (35); `4` (28); `500` (26) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `2` (4878); `1` (122) |
    | Rest·Altın | 100.0% | 1 | `2` (5000) |
    | Sip·V1 | 100.0% | 2 | `1` (60); `2` (9) |
    | Rest·V2 | 100.0% | 1 | `2` (5000) |
    | Mezb·V3 | 84.6% | 2 | `2` (7); `1` (4) |
    | Topt·V8 | 100.0% | 2 | `2` (2395); `1` (1129) |
    | eTic·Adım | 100.0% | 2 | `2` (3791); `1` (1209) |
    | eTic·DBMob | 100.0% | 2 | `2` (4863); `1` (137) |
    | Ürt·Elitra | 100.0% | 2 | `1` (2565); `2` (1408) |
    | Ürt·Zelmira | 100.0% | 2 | `1` (992); `2` (764) |
    | Ürt·Brango | 100.0% | 2 | `1` (4161); `2` (839) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5000) |
    | Rest·Altın | 100.0% | 1 | `1` (5000) |
    | Sip·V1 | 100.0% | 1 | `1` (69) |
    | Rest·V2 | 100.0% | 1 | `1` (5000) |
    | Mezb·V3 | 100.0% | 1 | `1` (13) |
    | Topt·V8 | 100.0% | 1 | `1` (3524) |
    | eTic·Adım | 93.1% | 1 | `1` (4386) |
    | eTic·DBMob | 98.6% | 1 | `1` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `1` (3973) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (1756) |
    | Ürt·Brango | 100.0% | 1 | `1` (5000) |

??? abstract "SECIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 11.4% | 1 | `1` (282) |
    | Rest·V2 | 0.0% | 1 | `1` (1) |
    | Mezb·V3 | 30.8% | 1 | `1` (4) |

??? abstract "Sube_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 24.6% | 2 | min `1` · max `17` |
    | Rest·Altın | 94.7% | 1 | min `1` · max `1` |
    | Rest·V2 | 35.8% | 1 | min `2` · max `2` |
    | Mezb·V3 | 30.8% | 1 | min `1` · max `1` |
    | Topt·V8 | 0.6% | 3 | min `1` · max `3` |
    | eTic·Adım | 35.3% | 4 | min `2` · max `6` |
    | eTic·DBMob | 0.7% | 3 | min `1` · max `6` |

??? abstract "ARATOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 24.6% | 753 | `881.81` (23); `1745.45` (21); `454.55` (11); `772.27` (11); `453.64` (11); `909.08` (9); `817.27` (9); `1818.18` (8) |
    | Rest·Altın | 94.4% | 1385 | `172.73` (127); `290.91` (102); `195.46` (78); `313.64` (65); `581.82` (55); `1345.46` (46); `318.18` (42); `590.91` (41) |
    | Sip·V1 | 43.5% | 17 | `1800` (7); `2832` (3); `5784` (3); `1000` (2); `3287` (2); `2000` (2); `833.33` (1); `1250` (1) |
    | Rest·V2 | 93.5% | 1633 | `1318.18` (55); `1272.73` (49); `1295.45` (38); `1454.54` (37); `1363.63` (37); `1340.91` (36); `272.73` (33); `1363.64` (32) |
    | Mezb·V3 | 53.8% | 6 | `1` (2); `7.92` (1); `495.05` (1); `792.08` (1); `2131.78` (1); `10855` (1) |
    | Topt·V8 | 1.0% | 19 | `0.83` (18); `41.67` (2); `1.66` (1); `83.34` (1); `116823` (1); `50050` (1); `79321.2` (1); `84000` (1) |
    | eTic·Adım | 44.1% | 642 | `150` (37); `120` (20); `887.26` (16); `3839.09` (13); `1028.17` (12); `4485` (12); `2339.08` (10); `6555` (10) |
    | eTic·DBMob | 0.7% | 7 | `57.18` (1); `46.4` (1); `3507.17` (1); `74.17` (1); `3506.72` (1); `38.87` (1); `292.12` (1) |
    | Ürt·Elitra | 26.8% | 884 | `59245` (17); `55250` (10); `30600` (10); `60350` (9); `56610` (8); `57200` (8); `50000` (6); `57120` (6) |
    | Ürt·Brango | 0.1% | 0 | min `0` · max `1867500` |

??? abstract "Borc"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 23.0% | 697 | `969.99` (23); `1919.99` (17); `500` (17); `779.99` (11); `499` (9); `999.99` (9); `2000` (9); `899` (9) |
    | Rest·Altın | 94.4% | 674 | `190` (127); `320` (102); `215` (78); `345` (65); `640` (56); `380` (56); `1480` (53); `650` (46) |
    | Sip·V1 | 29.0% | 12 | `1980` (4); `3115.2` (3); `6362.4` (3); `3615.7` (2); `100` (1); `6537.3` (1); `3247.2` (1); `3422.1` (1) |
    | Rest·V2 | 93.5% | 818 | `1500` (77); `1450` (75); `1400` (73); `1425` (62); `1475` (62); `1600` (53); `1550` (53); `1525` (45) |
    | Mezb·V3 | 53.8% | 6 | `1.18` (2); `8` (1); `500` (1); `800` (1); `2300` (1); `10855` (1) |
    | Topt·V8 | 1.0% | 19 | `1` (15); `50` (2); `2` (1); `100` (1); `140187.6` (1); `60060` (1); `95185.44` (1); `100800` (1) |
    | eTic·Adım | 36.8% | 367 | `975.99` (16); `4223` (13); `1130.99` (12); `2572.99` (10); `2933.6` (8); `2497.99` (7); `7098` (7); `2033.28` (7) |
    | eTic·DBMob | 0.7% | 7 | `68.62` (1); `55.68` (1); `4208.6` (1); `89` (1); `4208.06` (1); `46.64` (1); `350.54` (1) |
    | Ürt·Elitra | 26.8% | 768 | `69700` (21); `65000` (20); `71000` (13); `36000` (13); `67200` (12); `52500` (12); `66600` (9); `50500` (9) |
    | Ürt·Brango | 0.1% | 0 | min `15600` · max `2241000` |

??? abstract "Alacak"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.5% | 57 | `1919.99` (4); `835.99` (2); `900` (2); `1759.99` (2); `499` (2); `559.99` (1); `1743.99` (1); `559` (1) |
    | Sip·V1 | 14.5% | 6 | `1980` (3); `1200` (2); `2200` (2); `1000` (1); `1500` (1); `2832` (1) |
    | Topt·V8 | 0.1% | 1 | `1` (3) |
    | eTic·Adım | 7.2% | 281 | `150` (37); `120` (20); `4485` (12); `6555` (10); `4025` (8); `6095` (8); `4140` (8); `1200` (8) |

??? abstract "EIrsaliyeDurumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 1 | `Kuyrukta` (3) |
    | Sip·V1 | 13.0% | 1 | `Kuyrukta` (9) |
    | eTic·Adım | 0.2% | 3 | `Kuyrukta` (7); `İşleniyor` (2); `Cari Bilgilerinde Eksik - MAIL - ULKE` (1) |

??? abstract "EIrsaliyeSenaryo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 1 | `SEVK` (3) |
    | Sip·V1 | 13.0% | 1 | `SEVK` (9) |
    | eTic·Adım | 0.2% | 1 | `SEVK` (9) |

??? abstract "UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 3 | `09ff945a-fe4a-495b-a6ed-1a9b2b1d7144` (1); `[8 hane]-6dbe-495b-ac3e-751af96b90ba` (1); `97f7e71f-6254-4cf6-96fe-aca84ffc6814` (1) |
    | Sip·V1 | 13.0% | 9 | `b045e343-0be5-469e-baff-9c46d397a733` (1); `cc0627ad-513e-4aa9-9e07-cc34dcec8d60` (1); `73d47dc1-72e4-4340-a394-b8a[7 hane]f1` (1); `ce7fccbc-4fbe-482f-9b63-62aca8e043a6` (1); `04970bdd-99de-4e07-895b-91b8dc7e9e44` (1); `94c8a266-8cc9-4978-b016-939b[7 hane]e` (1); `95f094df-d129-43ca-b806-fe232d997048` (1); `52474e69-f7cd-47ae-ad9f-a69195c74847` (1) |
    | eTic·Adım | 0.2% | 9 | `d9e8e747-977d-41b5-983f-4827cdaa5343` (1); `4df59c15-635c-44f0-87d2-9183c2e90bf5` (1); `4b082aa1-c207-4ffa-940a-48d[8 hane]c` (1); `b257c9ec-dfce-4385-ad13-67fa8f15ce6f` (1); `5dbe968a-472e-4ec3-929d-8cb0910b6357` (1); `78dae55a-a78f-4e65-8380-77d6fab80a96` (1); `395b255f-c1cf-4d58-a3f7-418de10b47d6` (1); `e[7 hane]-623b-437f-b39d-a971e282e988` (1) |

??? abstract "Aktarim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 1 | `1` (2) |

??? abstract "Irsaliye_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.9% | 5000 | `FCF6B0C3-208F-47C1-93CD-[8 hane]DF4B` (1); `8C15C70C-18C3-43B3-B959-B85938E7E16C` (1); `09AF59A7-B0A9-45A9-807F-0CB12035BF1B` (1); `4E425600-56A6-4A85-99D6-8660EFFBDA24` (1); `A488BC4F-884B-4F5A-817C-45E[7 hane]F7` (1); `2A289E84-6359-424F-A36A-E2CEC77E0B4E` (1); `F6B43D2E-82F3-42C5-97E1-B94D1C390142` (1); `AC17BE28-F20A-460E-8C64-0D30CFAED76D` (1) |
    | Rest·Altın | 100.0% | 5000 | `23FF90C7-CCF9-4FF9-A7A5-74A678E749F1` (1); `A8F5DA9E-4FCB-41AA-BC5D-2BB8D1415D49` (1); `7D09C9AB-BE0E-4DCB-A127-4E4A0B74D2FF` (1); `60DD1AAB-0ECF-4936-A83C-9B8E5D099194` (1); `[8 hane]-D817-4D16-B275-0F6CED93F94C` (1); `6E6CB3C9-93D1-4F82-B57C-AA0A8208C701` (1); `0D83B74C-07E2-4EFC-B65F-A500724A282F` (1); `178AC467-9066-4769-BC1D-8B01CCF528A5` (1) |
    | Sip·V1 | 100.0% | 69 | `A09FB350-E31B-4F33-979C-4F0D730C2D25` (1); `3F5EA42E-FF0B-41E0-8984-BCF1952EE53C` (1); `7839D87C-DCBA-431C-B045-59A54E74E265` (1); `DBFC965D-50D7-467B-9520-E49BC5E30EB7` (1); `BA6866DD-10A4-419F-990C-E8D2F89CF496` (1); `E19F712C-A266-422E-82D1-31CD8C3273A4` (1); `47E05E94-5AF7-4776-8CFB-DED6B93272E0` (1); `BC72747F-6FD8-4782-B71C-DE[8 hane]BD` (1) |
    | Rest·V2 | 36.3% | 4513 | `18403A6C-FD3D-4AC2-87F4-551C[8 hane]` (1); `805D7DF6-A01F-404C-8B31-2D1F2BC362F2` (1); `E7AF01F0-41AC-4520-BE4F-0964C8BE93E0` (1); `D0810DE6-DCF3-4B39-AEF2-3F68CD8D0C7D` (1); `AE960FC9-AC7B-471A-82C8-5CFE553E0CA3` (1); `EA30E4D7-7EB1-4F4F-86BF-FB810904CD6C` (1); `3F8148E4-C6A0-4E8A-B024-9419F6BAD29F` (1); `63571E8B-C02A-4DB7-96F8-6AA4FD2EA397` (1) |
    | Mezb·V3 | 84.6% | 11 | `0C194621-7A2D-4CAB-BB1C-A62B80CD8D18` (1); `5E8A0CF0-0DDC-4782-BBD4-2F6644F19A69` (1); `88135DB1-F087-4411-8AB7-7FAD[7 hane]B` (1); `B39AB9D4-B5E0-4B35-86ED-0BF9E55A50FB` (1); `e43c7fae-8eee-41e1-a691-2cb146ec14ab` (1); `f7ade6b4-7003-4787-b6e9-d9ce3fc10d85` (1); `CC0DB012-C153-47FA-AA00-6273E2DE7946` (1); `12058D69-DC3E-4291-A65E-B2F[9 hane]` (1) |
    | Topt·V8 | 100.0% | 3524 | `F0372D97-50FB-4AC8-B062-0B3E10DE63D5` (1); `B5795D65-C9CC-4CC6-8D90-E999567F8281` (1); `82A51DFE-61DD-4223-AFC9-0BB30D1058E3` (1); `1EA7B1A4-537E-4684-80F7-F11CA236A9EE` (1); `5E9EB061-B95A-4CEE-9A67-27C0729A0628` (1); `3F03A921-2801-4170-9A25-543B543AC78E` (1); `1A96093C-3425-476C-BF8C-CC16F[7 hane]` (1); `ECAAB07A-E434-4E85-8620-80E25B0993F2` (1) |
    | eTic·Adım | 74.4% | 4367 | `92a2fa7b-5414-47b3-957f-3fb[8 hane]c` (1); `640cb1f1-1aa4-4afa-939f-4c469403c923` (1); `61709a53-db99-4d40-b4e3-[7 hane]be02d` (1); `3d731e7c-a955-47dc-a4e8-07c0292d8f19` (1); `1da9dd35-741a-4c59-a275-b[11 hane]` (1); `9a8a6614-d027-4722-a740-7b0f17a90133` (1); `99b5fbd3-a7ea-4a22-9c69-9122ef310be1` (1); `9659c637-3a61-4bd9-9199-0060e566c45a` (1) |
    | eTic·DBMob | 98.3% | 5000 | `7226B1BC-AFD3-46D8-8030-C18E[8 hane]` (1); `BCD8BE83-6E21-4476-AB9C-A2E5A030E84A` (1); `89DC6E9E-2B8B-4965-A2D8-C0D839C6D281` (1); `B59AD72F-DE7D-47E6-AE71-371F2EFB7F3C` (1); `9DE615F2-80BE-4231-9459-28436BA9AB47` (1); `B140CA12-D959-48D8-BDDD-DAAE7D06D499` (1); `75D7E50F-259D-4A96-B362-C1F4CC3A495E` (1); `[8 hane]-3D02-4D82-B9D1-BC1E31924D2F` (1) |
    | Ürt·Elitra | 78.2% | 3107 | `e80fbb7f-8fa9-4de8-baa2-5841b4bd5b6f` (1); `e392ac39-c130-40b8-8960-3d034bdddf48` (1); `789d0916-297d-4ffa-aff7-ab92c2b0ecd6` (1); `ECEE7110-DA5A-4E93-BF91-730D[8 hane]` (1); `05d69796-4b73-4a70-90a6-1f35bf339d5d` (1); `D1E544C6-06DF-4883-B5E7-81B01A36189A` (1); `C3DBCF8F-2224-42DD-A8E6-[7 hane]BE76C` (1); `7AE821DB-12AB-428A-B330-AFC1482C0860` (1) |
    | Ürt·Zelmira | 100.0% | 1756 | `E1178B2B-9FA2-4A4A-BA83-4A5B61CB59BB` (1); `A5835D7A-731B-4627-87E8-319B[8 hane]` (1); `0FB6436C-55E2-4E6F-8CFC-C942DCEDF98A` (1); `03A0F4FD-D602-4F23-9B14-32CF819F9F81` (1); `AF1D5735-B886-4689-B375-[7 hane]D4675` (1); `DA950930-DAB7-47EA-A487-71AB251AE9CE` (1); `E2F10802-77E4-4701-8495-13DD40F9A768` (1); `6F48608E-D67B-4F4F-A0C0-DAC49D129D1C` (1) |
    | Ürt·Brango | 100.0% | 5000 | `1023EF5B-A41C-4E6D-B602-1C8534FC7AE8` (1); `C971543F-5F82-4DEA-AD29-4B19813B6669` (1); `B9D30485-E519-4F23-8838-[12 hane]` (1); `A50330AC-5DC6-488A-9641-[7 hane]D6F3A` (1); `59FD4576-681A-40CB-A71F-53B1DC4F1C2F` (1); `CF9B844E-6844-42C3-83AC-120BB9C9EBEF` (1); `CC8B72E2-140B-4628-8703-503022B66C8A` (1); `67869D88-200E-46A9-9070-FEB841871C2B` (1) |

??? abstract "IrsaliyeDT_Sayisi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 2 | `1` (2); `2` (1) |
    | Sip·V1 | 4.3% | 1 | `1` (3) |
    | Mezb·V3 | 38.5% | 4 | `1` (2); `2` (1); `3` (1); `4` (1) |
    | Topt·V8 | 0.2% | 3 | `1` (4); `2` (1); `27` (1) |
    | eTic·Adım | 25.2% | 11 | `1` (1083); `2` (65); `3` (23); `4` (10); `5` (9); `6` (5); `8` (4); `7` (3) |
    | eTic·DBMob | 0.4% | 1 | `1` (7) |
    | Ürt·Elitra | 26.9% | 24 | `1` (434); `2` (241); `3` (123); `4` (92); `5` (41); `6` (32); `8` (23); `7` (21) |
    | Ürt·Brango | 0.2% | 2 | `3` (1); `2` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 76.950 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 13.985 | 2026-11-04 17:03:26 |
| Sip·V1 | siparis | 69 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 14.345 | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | 13 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 3.524 | 2026-10-13 12:32:41 |
| eTic·Adım | eticaret | 17.190 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 10.101 | 2026-08-24 14:52:13 |
| Ürt·Elitra | uretim | 3.973 | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | 1.756 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 6.267 | 2026-11-11 10:37:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/IRSALIYE.md`</small>
