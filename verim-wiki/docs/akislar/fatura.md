# Fatura akışı

> Durum: ✏️ taslak — SQL tanımları ve 6 firma veritabanındaki veriden çıkarıldı; iş tarafının onayı bekleniyor.

## Özet

```mermaid
graph TD
  A[Uygulama<br/>masaüstü Verim / GeraPOS / GeraPOSWeb] -->|INSERT| F[FATURA]
  A -->|INSERT satır satır| D[FATURADT]
  F -. TGR_FATURA_After_Insert .-> C[CARIKART<br/>BORC/ALACAK]
  D -. TGR_FaturaDT_After_Insert .-> I[IRSALIYE<br/>otomatik açılır]
  D -. TGR_FaturaDT_After_Insert .-> S[STOKKART<br/>GIREN/CIKAN, fiyatlar]
  D -. trigger .-> M[INDMASHIZ / konsinye]
  A -->|ödeme| K[KASAISLEM / BANKAISLEM]
  A -->|e-Fatura gönderimi| E[UUID, EFatura* alanları]
```

1. **Başlık** `FATURA`'ya yazılır. Tür `ISLEMKODU` ile belirlenir. Cari bakiyesi trigger'la güncellenir.
2. **Satırlar** `FATURADT`'ye **tek tek** yazılır. İlk satırda trigger faturanın **irsaliyesini otomatik açar** ve satırı ona bağlar; her satır stok kartı toplamlarını günceller.
3. **Başlık toplamları** (TOPLAM, KDV, NETBORC…) uygulama ya da SP tarafından satırlardan hesaplanıp başlığa yazılır (trigger hesaplamaz).
4. **Tahsilat** (restoran/POS) `KASAISLEM` ya da `BANKAISLEM`'e `Fatura_FID` ile yazılır; `FATURA.KAPATMA` ödeme şeklini tutar.
5. **e-Fatura/e-Arşiv** gönderimi sonrası `UUID`, `EFaturaNO`, `EFaturaDurumu`, `EFaturaSenaryo`, `EFaturaTipi`… doldurulur.
6. **İptal** silmeden yapılır (`__FaturaIptal`); **silme** ise trigger zinciriyle satırları ve bağlı kayıtları temizler.

## İşlem kodları { #islem-kodlari }

Kaynak: `VerimSQL.dbo.ISLEMKODU` (Grubu = 'Fatura' / 'Irsaliye'). `FATURA.ISLEMTIPI` ve view'lardaki ISLEMTIPI bu tablonun `Aciklama` kolonundan gelir (25 karakterle sınırlı, kesilebilir).

| ISLEMKODU | Açıklama | GC_Tipi | Stok | Cari | Otomatik irsaliye |
|---|---|---|---|---|---|
| `FT_Satis` | Satış Faturası | 2 çıkış | CIKAN | Borç | `IR_Satis` |
| `FT_Alis` | Alış Faturası | 1 giriş | GIREN | Alacak | `IR_Alis` |
| `FT_SatisIade` | Satış İade Faturası | 1 giriş | GIREN | Alacak | `IR_SatisIade` |
| `FT_AlisIade` | Alış İade Faturası | 2 çıkış | CIKAN | Borç | `IR_AlisIade` |
| `FT_SatisIK` | İhraç Kayıtlı Satış Fatura(sı) | 2 | CIKAN | Borç | `IR_Satis` |
| `FT_AlisIK` | İhraç Kayıtlı Alış Fatura(sı) | 1 | GIREN | Alacak | ❗ eşleşmiyor (trigger hatası) |
| `FT_Ihracat` | İhracat Faturası | 2 | CIKAN | Borç | `IR_Satis` |
| `FT_Mustahsil` | Müstahsil Makbuzu | 1 | GIREN | Alacak | `IR_Mustahsil` |
| `FT_VerilenFF` | Verilen Fiyat Farkı Faturası | – | – | Borç | açılmaz |
| `FT_AlinanFF` | Alınan Fiyat Farkı Faturası | – | – | Alacak | açılmaz |

İrsaliye ve konsinye/emanet kodları (FATURADT satırlarında da görülür): `IR_Satis`, `IR_Alis`, `IR_SatisIade`, `IR_AlisIade`, `IR_Mustahsil`, `IR_KonsinyeGiris`, `IR_KonsinyeCikis`, `IR_KonsinyeGirisIade`, `IR_KonsinyeCikisIade`, `IR_EmanetGiris`, `IR_EmanetCikis`.

> `GC_Tipi` ve Stok/Cari yönleri trigger ve SP kodlarından çıkarılmıştır. `__FaturaWebIslemleri` satış faturasında da GC_Tipi = 1 yazar (tutarsızlık).

## Faturayı yazan yollar

| Yol | Kullanan | Satır yazımı | Not |
|---|---|---|---|
| [`__FaturaWebIslemleri`](../ref/firma/prosedurler/__FaturaWebIslemleri.md) | **GeraPOSWeb API** | TVP `__FaturaDetayWebType` | Masa, vardiya, fire fişi, opsiyon; hatalar yutuluyor |
| [`__FaturaIslemleri`](../ref/firma/prosedurler/__FaturaIslemleri.md) | GeraPOS masaüstü/POS | TVP `__GeraFaturaDT` | Vardiya, mutfak sıra no, hızlı üretim, kasa/banka tahsilatı |
| [`__FaturaInsert`](../ref/firma/prosedurler/__FaturaInsert.md) + [`__FaturaDTInsert`](../ref/firma/prosedurler/__FaturaDTInsert.md) / [`__FaturaDTIslemleri`](../ref/firma/prosedurler/__FaturaDTIslemleri.md) | Masaüstü | Tek tek / TVP | İnce sarmalayıcılar |
| [`__BAKIMONARIMFATURALANDIR`](../ref/firma/prosedurler/__BAKIMONARIMFATURALANDIR.md) | Servis modülü | İç | Bakım kaydından fatura |
| Doğrudan INSERT | Masaüstü Verim (Delphi) | Tek tek | Trigger'lar tüm yan etkileri yapar |

## Sonradan çalışan bakım/düzeltme SP'leri

| SP | Ne zaman |
|---|---|
| `SP$FisStokToplamlari(@id, 'F')` | Kayıttan sonra; otomatik irsaliye (`SP$FaturaIrsaliyesiOlustur`) ve alt stok (`SP$FaturaAltStokBilgileriniYaz`) |
| `SP$FaturaStokToplamlari(@id)` | Bir faturanın stok toplamlarını sıfırdan hesaplamak (V1, V8) |
| `SP$DegisenFaturaStokToplamlari` | `DEGISENSATIR` kuyruğundaki stokları toplu yeniden hesaplamak |
| `SP$FaturaAfterInsertTriggerYerine(@dtId)` | Trigger'lar `Context_Info 0x55555` ile kapatılarak yazılan satırları sonradan işlemek |
| `SP$BakimCariKartToplamlari*` | Cari bakiyelerini faturalardan yeniden hesaplamak |

## Sektörlere göre farklar

| Konu | Restoran | E-ticaret | Mezbaha | Toptan/üretim |
|---|---|---|---|---|
| Masa | `FATURA.PerFatura_FID` | – | (POS ekranından) | – |
| Vardiya | `FATURA.Rota` | `Rota` (hızlı satış) | – | – |
| Garson / satıcı | `FATURADT.OZELKOD3`, `OzelKod3_FID`, `Plasiyer_FID` | `OZELKOD3` (seyrek) | – | – |
| Mutfak sıra no | `FATURA.BELGENO` | – | – | – |
| Ödeme şekli | `FATURA.KAPATMA` (Pos Kart / Nakit / #Muhtelif) | `KAPATMA` (hızlı satış) | – | `KAPATMA` (Havale) |
| Pazar yeri | – | `FATURA.OZELKOD` / `OzelKod_FID`, `FATURADT.OZELKOD` | – | – |
| Sipariş/paket no | – | `ACIKLAMA`, `ACIKLAMA2`, `FATURADT.EKALAN1` | – | – |
| Satır işlemi | `FATURADT.EKALAN2` = 'Iade' / 'Ikram', `IND`=100 ikram | `EKALAN2` = pazar yeri satır kodu | – | – |
| Varyant | – | `FATURADT.EKACIKLAMA` ('Beden - 4yaş') | – | `STOKBOYUT` |
| Özel belge | `ACIKLAMA3/4` = 'AdisyonFisi' | `ACIKLAMA3` = 'Hızlı Satış' | `FT_Mustahsil`, 'Sakadat', 'Fason' | `FT_SatisIK`, dövizli, 'BekletilenSatis' |
| e-Belge | UniCloud / az | e-Arşiv yoğun | – | e-Fatura yoğun (ihraç kayıtlı, istisna) |

## API için kurallar (özet)

1. Faturayı **tek tek** ve **satırları tek tek** yazın; trigger'lar çok satırlı işlemi desteklemez.
2. ~~Mümkünse mevcut SP'yi (`__FaturaWebIslemleri` / `__FaturaIslemleri`) kullanın.~~ **Yazma API'si için değişti (K13):** program gibi doğrudan INSERT/UPDATE → [fatura yazma reçeteleri](../api/yazma-fatura.md). `__` SP'leri kullanan eski entegrasyonlarda hata dönüşü ayrıca denetlenmeli (`__SQLHATALARI`, dönüş ID'si).
3. FATURADT'de sonradan UPDATE edilemeyen kolonlar var (`TGR_FaturaDT_InsteadOf_Update`); bu değerleri INSERT'te verin.
4. Belge tipini `ISLEMTIPI` ile değil `ISLEMKODU` ile belirleyin.
5. Cari ve stok bakiyelerini elle güncellemeyin; bozulursa bakım SP'lerini çalıştırın.
6. Masaüstü kaydı açık tutuyorsa (`__KULLANILIYOR`) belgeyi değiştirmeyin.
7. Silmek yerine iptal (`__FaturaIptal`) tercih edin; silme global irsaliye temizliği dahil geniş yan etkiler yaratır. (Yazma API'si silmeyi program gibi yapar ve yan etkileri reçetede kayıtlıdır: [fatura silme](../api/yazma-fatura.md#fatura-silme-sats).)

## Açık sorular (iş tarafına)

- [ ] Restoranda `FATURA.BELGESERI`'deki sayısal değerler ne?
- [ ] `FATURA.RetailFatura_FID` (Altıntabak %23) neye bağlanıyor?
- [ ] E-ticarette `ACIKLAMA`, `ACIKLAMA2`, `ACIKLAMA3`, `FATURADT.EKALAN1/EKALAN2` hangi pazar yeri alanları?
- [ ] Mezbahada `FATURADT.LOKASYON` (WBKN…, OBBKK…) ve `Miktar3` ne tutuyor?
- [ ] `__AlisFaturasiGirisCikislariniYap` hangi senaryoda çağrılıyor (mezbaha ayrıştırma mı)?
- [ ] `FATURADT.DeleteDateTime` hangi uygulama tarafından, hangi anlamda dolduruluyor?
