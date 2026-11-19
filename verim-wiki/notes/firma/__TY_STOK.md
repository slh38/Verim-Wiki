---
ozet: "🟧 Trendyol'a gönderilecek ürün listesi ve eşleştirmesi — stok kartı başına başlık, Trendyol marka/kategori ID'si, kargo, aktif bayrağı. Satır eklenince/aktiflik değişince __AKTARIM'a 'TRENDYOL' işi düşer; gönderilen veri __TY görünümünden okunur."
durum: taslak
kolonlar:
  ID:
    genel: Birincil anahtar.
  StokKart_FID:
    genel: "Verim stok kartı. __TY görünümünde Trendyol'a **barcode, productMainId ve stockCode olarak aynı değer (stok ID'si)** gider."
  Title:
    genel: Trendyol ürün başlığı (STOKADI'ndan farklı olabilir; %90 dolu).
  MarkaID:
    genel: "Trendyol marka ID'si (__TY_BRAND.TYBrand_ID). -1 = eşleşmemiş."
  MarkaAdi:
    genel: Marka adı (kopya).
  KategoriID:
    genel: "Trendyol kategori ID'si (__TY_KATEGORI). -1 = eşleşmemiş."
  Kargo:
    genel: "Trendyol kargo firması ID'si ('7', '17'; metin)."
  Aktif:
    genel: "1 = Trendyol'da satışta. 1→0 geçişi de kuyruğa güncelleme işi düşürür (pasife alma)."
sorular:
  - "[veri karşılaştırması] Varyantlı ürünlerde barkod: __TY stok ID'sini barkod gönderiyor; varyant barkodları __TrendyolBarkodUret ile mi üretiliyor, entegrasyon servisi mi karar veriyor?"
  - "__TYSECENEKLER'de iki mağaza var; __TY_STOK mağaza ayrımı yapmıyor — ikinci mağazaya aynı ürünler mi gidiyor?"
kaynaklar:
  - __TY_STOKKART_INSERT, __TY_STOKKART_UPDATE, __TY (görünüm), __TrendyolBarkodUret
  - "profil: V21 11.545 satır; diğer müşterilerde boş"
---

## Gönderilen veri (`__TY` görünümü)

| Trendyol alanı | Kaynak |
|---|---|
| `barcode`, `productMainId`, `stockCode` | `StokKart_FID` (stok ID'si) |
| `title`, `brandId`, `categoryId`, `cargo` | bu tablo |
| `quantity` | `STOKKART.NetMiktar − MINSTOK` (negatifse 0); takım üründe bileşen mevcutlarının en küçük oranı |
| `salePrice` | FIYAT, fiyat grubu = `__FIYATGRUPLARI.ProFiyat = 'TrendyolFiyati'` |
| `listPrice` | **salePrice + 10** (sabit) |
| `vatRate` | `STOKKART.KDV` |
| `dimensionalWeight` | `__STOKKARTURUNDURUM.Desi` |
| `description` | `STOKNOT.NOTLAR` |

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `__TY_STOKKART_INSERT` 🟧 | Aktif=1 ve kuyrukta yoksa `__AKTARIM (Oncelik 0, 'insert', 'TRENDYOL')` |
| UPDATE | `__TY_STOKKART_UPDATE` 🟧 | Aktif=1 ya da 1→0: insert gönderilmişse 'update' işi ekler; ikisi de gönderilmişse update'i `Aktarim=0` ile yeniden kuyruğa alır |

Fiyat/stok değişiklikleri bu tablodan değil, STOKKART/FIYAT trigger'larından kuyruğa düşer (bkz. [Stok akışı](../../../akislar/stok.md)).

## Bilinen sorunlar

1. Liste fiyatı her zaman satış fiyatı + 10 TL (sabit kod).
2. Tek satır varsayan trigger'lar.
3. Stok ID'si barkod olarak gidiyor; Trendyol'daki ürün eşleşmesi Verim barkoduna değil stok ID'sine dayanıyor.
