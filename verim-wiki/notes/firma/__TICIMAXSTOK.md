---
ozet: "🟧 Verim stok kartı / varyantı ↔ Ticimax (e-ticaret sitesi) ürün ve varyant ID'si eşleştirmesi. Siteye gönderilen veri __TICIMAX görünümünden okunur; WebteYayinla=1 kartlar __AKTARIM'a 'ticimax' işi olarak düşer."
durum: taslak
kolonlar:
  StokKart_FID:
    genel: Verim stok kartı.
  Ticimax_ID:
    genel: Ticimax ürün ID'si.
  TicimaxBoyut_ID:
    genel: Ticimax varyant ID'si.
  AltStokBoyut1_ID:
    genel: Verim varyant boyut 1 (ALTSTOKBOYUT1) — %93.
  AltStokBoyut2_ID:
    genel: Verim varyant boyut 2 (ALTSTOKBOYUT2) — %93.
kaynaklar:
  - __TICIMAX, __TICIMAXALTSTOK (görünümler), __STOKKART_Insert
  - "profil: V21 30.747 satır"
---

## Gönderilen veri (`__TICIMAX` görünümü, `WebteYayinla = 1`)

| Alan | Kaynak |
|---|---|
| `BARKODU` | `STOKKART.OZELKOD4 = 'XML'` ise `URETICIKODU` (tedarikçi kodu), değilse ilk BARKOD |
| `NetMiktar` | `OZELKOD4 = 'XML'` ise **`MAXSTOK`** (tedarikçi stoğu), değilse `NetMiktar` |
| `BirimFiyati` | fiyat grubu `'SatisFiyati1'` |
| `PiyasaFiyati` | `'PiyasaFiyati'` grubu; satış fiyatından küçükse ya da yoksa satış + 10 |
| `AkakceFiyati` | `'AkakceFiyati'` grubu |
| `AltKategori` | en derin STOKKATEGORI seviyesi |
| SEO alanları | `__STOKKARTSEO` |
| Rozetler | `__STOKKARTURUNDURUM` (YeniUrun, FirsatUrunu, HizliKargo → `UcretsizKargo`) |

`OZELKOD4 = 'XML'`: tedarikçi XML'inden gelen (stoksuz/dropship) ürün işareti, muhtemelen; bu ürünlerde stok `MAXSTOK`'tan okunuyor.

## Bilinen sorunlar

1. `HizliKargo` bayrağı siteye `UcretsizKargo` olarak gidiyor (anlam kayması).
2. Piyasa fiyatı yoksa satış + 10 TL sabit.
