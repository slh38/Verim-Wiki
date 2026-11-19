# Stok, fiyat ve pazar yeri senkronu

> Durum: ✏️ taslak — SQL tanımları ve 6 firma veritabanındaki veriden çıkarıldı.

## Veri modeli

```mermaid
graph TD
  SK[STOKKART] --> BT[BIRIMTANIM] --> BTD[BIRIMTANIMDT<br/>birim, çarpan, e-Fatura birimi]
  SK --> BK[BARKOD]
  SK --> F[FIYAT] --> FG[FIYATGRUBU]
  SK --> KAT[STOKKATEGORI<br/>ağaç]
  SK --> OZ[OZELLIST<br/>grup, marka, özel kodlar]
  SK --> ASB[ALTSTOKSABLONU] --> B1[ALTSTOKBOYUT1] & B2[ALTSTOKBOYUT2]
  SK --> RES[STOKRESIM]
  SK --> TU[TAKIMURUN<br/>set bileşenleri]
  SK --> PY["__TY_STOK, __HB_STOK, __N11_STOK…<br/>pazar yeri eşleştirmeleri"]
```

## Stok türleri (STOKKART.IslemKodu)

| Kod | Anlam |
|---|---|
| `ST_TicariMal` | Ticari mal (alıp satılan) — en yaygın |
| `ST_HamMadde` | Ham madde |
| `ST_YariMamul` | Yarı mamul |
| `ST_Mamul` | Mamul (üretilen) |
| `ST_TuketimMali` | Tüketim malzemesi |
| `ST_Demirbas` | Demirbaş |

## Stok miktarı

- **Hareket kaynakları:** `FATURADT` (fatura + irsaliye satırları) ve `STOKFISIDT` (sayım, fire, üretim, transfer, devir fişleri).
- **Kart toplamları** (`STOKKART.GIREN/CIKAN` → `MEVCUT`, `NetMiktar`) trigger'larla artımlı tutulur; tüm depoların toplamıdır.
- **Depo bazında**: `FN$StokMevcut(@stok, @depo)`, `View_STOKOZET`, `FN$StokHH(@depo)`, `FN$DepolarinStokMevcudu`.
- **Varyant bazında**: `ALTSTOK` → `FN$AltStokToplamlariniGetir`, `__AltStokMevcutlariniGetir`.
- **Tutarlılık**: `View_StokBakim` kart toplamıyla hareket toplamını karşılaştırır; düzeltme `SP$BakimStokKartToplamlari*`.

## Fiyat çözümleme

`FN$FiyatGetir(@stok, @cari, @birim, @fiyatGrubu, @birimUret)` — öncelik:

1. Cariye özel fiyat → 2. Cari grubuna özel fiyat → 3. Fiyat grubunun genel fiyatı (grup verilmezse carinin `FiyatGrubu_FID`'si, o da yoksa `SECENEK.FiyatGrubu_FID`) → 4. Başka birimden çarpanla üretilen fiyat.

Ardından cari / cari grubu / stok grubu indirimleri ayrı satırlar olarak eklenir. Ayrıntı: [FN$FiyatGetir](../ref/firma/fonksiyonlar/FN$FiyatGetir.md).

Fiyat geçmişi: `FIYAT_UPT` (eski değerler) + `FIYAT_DEL` (silinenler). Kanal fiyat listeleri `FIYATGRUBU`'nda ('Trendyol Fiyatı', 'IdefixFiyati'…), web eşlemesi `__FIYATGRUPLARI`.

## Pazar yeri / web senkron kuyruğu (`__AKTARIM`)

```mermaid
graph LR
  SK[STOKKART UPDATE<br/>stok miktarı dahil] --> Q[__AKTARIM]
  F[FIYAT UPDATE] --> Q
  M[OZELLIST marka] --> Q
  K[STOKKATEGORI] --> Q
  CF[Web carisi fiyatı] --> Q
  Q --> S[Entegrasyon servisi<br/>Ticimax, Woo, Trendyol, HB, N11, …]
```

| Kolon | Anlam |
|---|---|
| `Kart_Id` | StokKart_ID / OzelList_ID (marka) / StokKategori_ID / CariKart_ID |
| `Oncelik` | 9 = ürün (Ticimax/Woo), 1 = marka, 2 = kategori, 0 = pazar yeri ürün/stok/fiyat |
| `Durum` | 'insert' / 'update' / 'delete' |
| `Tur` | 'ticimax', 'woo', 'proticaret', 'TRENDYOL', 'HB', 'n11'/'N11', 'EPTT', 'CICEKSEPETI', 'MODANISA', 'SFMRV', 'PAZARAMA', 'IDEFIX', 'AMAZON' |
| `Aktarim` | 0 = bekliyor, 1 = gönderildi (değişiklik olursa 0'a çekilir) |

Kural: kayıt için 'insert' işi yoksa açılır; varsa 'update' açılır; gönderilmiş 'update' tekrar beklemeye alınır. E-ticaret DB'sinde (V21) ~75.000 kuyruk kaydı var. Hangi kanalda aktif olduğu ilgili `__<KANAL>_STOK` tablosundaki `Aktif` bayrağından okunur.

## Sektörlere göre farklar

| Konu | E-ticaret | Restoran | Sipariş/Toptan | Mezbaha |
|---|---|---|---|---|
| Varyant (ALTSTOK) | ✅ yoğun (renk/beden) | – | V1'de az | – |
| Resim | ✅ 84 bin | – | – | – |
| Kanal fiyat listeleri | ✅ (TY, HB, EPTT, İdefix, Amazon…) | Satış/Alış | KDV dahil/hariç, cariye özel (V8) | Satış |
| Kategori | Web kategorisi (3 seviye) | POS menü grubu | az | az |
| Barkod | EAN + varyant barkodu | neredeyse yok | EAN, koli | **Tartılı (terazi)** |
| Stok takibi | ✅ | çoğu ürün takipsiz, MEVCUT negatif | ✅ rezerv/bekleyen sipariş | kg bazlı |

## API için kurallar

1. Stok miktarı, maliyet ve bakiye alanlarını yazmayın; belge (fatura / stok fişi) oluşturun.
2. Fiyat için `FN$FiyatGetir` (ya da toplu ihtiyaçta `FN$YeniFiyatGetir` / `__TopluFiyatStokListesi`).
3. Silme: `__StokSil` / `__CariSil`. Kod/ad değişikliği: `SP$StokKoduVeyaAdiDegistir` + `__DigerTablolardaStokKoduVeAdiDegistir`.
4. STOKKART'a yapılan her UPDATE pazar yeri kuyruğu üretir — toplu güncellemelerden önce düşünün.
5. Lookup değerleri için `OZELLIST WHERE TURU = '<Tablo>_<Kolon>'`.

## Açık sorular

- [x] `STOKKART.OZELKOD3` ve `STOKKATEGORI.AnahtarKelime` → POS buton renkleri (proje sahibi: muhtemelen). Renk biçimi veriyle doğrulanacak.
- [ ] `FIYATA`–`FIYATH` hâlâ kullanılıyor mu?
- [ ] `FIYAT.Upt_Flg = -1` ne anlama geliyor?
- [ ] 🔍 `__AKTARIM` kuyruğunu hangi servis tüketiyor? (bilinmiyor) — iki yedek arasında `Aktarim` 0→1 olan kayıtların zamanına ve hangi kanalların işlendiğine bakılarak çıkarılacak.
